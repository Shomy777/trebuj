"""
Trebuj: Periodični bezbednosni (pen-test) i QA regresioni testovi.
Pokretanje: python tests/test_security_and_quality_gate.py
"""

from __future__ import annotations

import http.server
import json
import os
import re
import socketserver
import sys
import threading
import urllib.parse
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
PRIKAZ_DIR = ROOT / "prikaz"
EXPECTED_FILES = [
    "icon.svg",
    "manifest.webmanifest",
    "data.js",
    "styles.css",
    "index.html",
    "app.js",
    "_headers",
    "sw.js",
]
EXPECTED_NICHES = ["ambalaza", "pekara", "kafa", "saloni", "zdrava-hrana", "cvece"]
REQUIRED_BUYER_KEYS = {
    "id",
    "name",
    "city",
    "address",
    "pib",
    "contactName",
    "phone",
    "paymentTerms",
    "deliveryNote",
    "minOrderRsd",
    "rebatePct",
    "lastOrderDate",
    "lastOrder",
}


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PRIKAZ_DIR), **kwargs)

    def log_message(self, format, *args):
        pass


def start_local_server():
    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    thread = threading.Thread(target=httpd.serve_forever, daemon=True)
    thread.start()
    return httpd, f"http://127.0.0.1:{port}"


def launch_browser(playwright):
    try:
        return playwright.chromium.launch(channel="msedge", headless=True)
    except Exception:
        return playwright.chromium.launch(headless=True)


def run_group_1_static_security_and_parity():
    for fname in EXPECTED_FILES:
        fpath = PRIKAZ_DIR / fname
        assert fpath.is_file() and fpath.stat().st_size > 0, f"Nedostaje ili je prazan fajl: {fname}"

    manifest = json.loads((PRIKAZ_DIR / "manifest.webmanifest").read_text(encoding="utf-8"))
    assert manifest.get("name") == "Trebuj", "Neispravan naziv u manifest.webmanifest"

    secret_patterns = [
        r"ghp_[A-Za-z0-9]{20,}",
        r"eyJhbGci[A-Za-z0-9_\-]{10,}",
        r"service_role",
        r"testSecret",
        r"https?://[^/\s:@]+:[^/\s@]+@",
    ]
    scan_targets = [PRIKAZ_DIR / f for f in EXPECTED_FILES]
    scan_targets.extend((ROOT / "tests").glob("*.py"))
    git_config = ROOT / ".git" / "config"
    if git_config.is_file():
        scan_targets.append(git_config)

    for target in scan_targets:
        txt = target.read_text(encoding="utf-8", errors="replace")
        for pat in secret_patterns:
            # Skip scanning the literal regex definitions inside this test file
            if target.resolve() == Path(__file__).resolve():
                continue
            assert not re.search(pat, txt), f"Pronađen osetljiv obrazac ({pat}) u {target}"

    for fname in EXPECTED_FILES:
        txt = (PRIKAZ_DIR / fname).read_text(encoding="utf-8")
        if fname != "icon.svg":
            assert "http://" not in txt and "https://" not in txt, f"Spoljni URL pronađen u {fname}"
        assert "supabase" not in txt.lower(), f"Supabase referenca pronađena u {fname}"
        assert not re.search(r"\bdemo\b", txt, re.I), f"Zabranjena reč u {fname}"
        assert ", ili" not in txt, f"Pravopisna greška (, ili) u {fname}"
        assert "\u2014" not in txt and "\u2013" not in txt, f"Nedozvoljena crta u {fname}"

    headers_txt = (PRIKAZ_DIR / "_headers").read_text(encoding="utf-8")
    for required_hdr in [
        "X-Robots-Tag: noindex, nofollow",
        "X-Content-Type-Options: nosniff",
        "X-Frame-Options: DENY",
        "default-src 'self'",
        "script-src 'self'",
        "object-src 'none'",
        "frame-ancestors 'none'",
    ]:
        assert required_hdr in headers_txt, f"Nedostaje bezbednosni header u _headers: {required_hdr}"

    html_txt = (PRIKAZ_DIR / "index.html").read_text(encoding="utf-8")
    sw_txt = (PRIKAZ_DIR / "sw.js").read_text(encoding="utf-8")
    app_txt = (PRIKAZ_DIR / "app.js").read_text(encoding="utf-8")
    assert "user-scalable=no" not in html_txt, "Viewport zabranjuje zumiranje (user-scalable=no)"
    assert "./styles.css?v=6" in html_txt and "./data.js?v=6" in html_txt and "./app.js?v=6" in html_txt
    assert 'CACHE_NAME = "trebuj-prikaz-v6"' in sw_txt
    assert "./styles.css?v=6" in sw_txt and "./data.js?v=6" in sw_txt and "./app.js?v=6" in sw_txt
    assert './sw.js?v=6' in app_txt

    data_txt = (PRIKAZ_DIR / "data.js").read_text(encoding="utf-8")
    json_part = data_txt.split("window.TREBUJ_NICHES = ", 1)[1].rstrip().rstrip(";")
    json_clean = re.sub(r"([\{\n,]\s*)([a-zA-Z0-9_]+)\s*:", r'\1"\2":', json_part)
    niches = json.loads(json_clean)
    assert list(niches.keys()) == EXPECTED_NICHES, "Neslaganje ključeva niša"
    for slug, niche in niches.items():
        assert len(niche["products"]) == 10, f"{slug}: očekivano 10 artikala"
        skus = {p["sku"] for p in niche["products"]}
        for buyer in niche["buyers"]:
            assert REQUIRED_BUYER_KEYS.issubset(set(buyer.keys())), f"{slug}/{buyer['id']} nedostaju polja"
            assert len(buyer["pib"]) == 9 and buyer["pib"].isdigit(), f"{slug}/{buyer['id']} neispravan PIB"
            for sku in buyer["lastOrder"].keys():
                assert sku in skus, f"{slug}/{buyer['id']} nepoznat SKU {sku}"
        for order in niche["initialOrders"]:
            for item in order["items"]:
                assert item["sku"] in skus, f"{slug}/{order['id']} nepoznat SKU {item['sku']}"

    print("[PASS] Grupa 1: Statička bezbednost, tajne, CSP, PWA v6 paritet i podaci svih 6 niša")


def run_group_2_pen_tests(browser, base_url):
    context = browser.new_context(accept_downloads=True, viewport={"width": 390, "height": 844})
    page = context.new_page()

    page_errors = []
    external_requests = []
    page.on("pageerror", lambda exc: page_errors.append(str(exc)))

    def on_request(req):
        url = req.url
        if url.startswith("http://") or url.startswith("https://"):
            parsed = urllib.parse.urlparse(url)
            if parsed.hostname not in ("127.0.0.1", "localhost"):
                external_requests.append(url)

    page.on("request", on_request)

    # 1. URL Parameter XSS & Tampering
    xss_url = (
        f"{base_url}/index.html"
        "?nisa=%3Cimg%20src=x%20onerror=window.__xss=1%3E"
        "&kupac=%22%3E%3Cscript%3Ewindow.__xss=2%3C/script%3E"
        "&pogled=dobavljac&tab=kupci"
    )
    page.goto(xss_url, wait_until="networkidle")
    assert page.evaluate("window.__xss === undefined"), "XSS pokrenut iz URL parametara"
    assert "BeoPak Veleprodaja" in page.locator("#supplier-name-header").inner_text()

    # 2. Invalid rebate validation + Stored DOM-XSS in Client CRUD
    page.locator("#open-client-modal-btn").click()
    page.locator("#client-name-input").fill('<img src=x onerror="window.__xss=10">')
    page.locator("#client-rebate-input").fill("99")
    page.locator("#save-client-btn").click()
    assert page.locator("#client-form-error").is_visible(), "Rabat 99% morao je biti odbijen"

    page.locator("#client-rebate-input").fill("-5")
    page.locator("#save-client-btn").click()
    assert page.locator("#client-form-error").is_visible(), "Rabat -5% morao je biti odbijen"

    page.locator("#client-rebate-input").fill("20")
    page.locator("#client-address-input").fill('"><svg onload="window.__xss=11">')
    page.locator("#client-note-input").fill("'><script>window.__xss=12</script>")
    page.locator("#save-client-btn").click()
    page.wait_for_timeout(150)

    assert page.evaluate("window.__xss === undefined"), "Stored DOM-XSS pokrenut u kartici kupaca"
    assert '<img src=x onerror="window.__xss=10">' in page.locator("#clients-list").inner_text()

    # Open as the newly created XSS-probe client and submit an order with XSS + CSV Formula payload
    page.locator('#clients-list [data-open-as-client]').first.click()
    assert "Ugovoreni rabat 20%" in page.locator("#buyer-rebate-badge").inner_text()
    page.locator('#catalog-list [data-action="inc"]').first.click()
    page.locator("#review-order-btn").click()
    formula_note = "=CMD|' /C calc'!A0 <img src=x onerror=window.__xss=13>"
    page.locator("#checkout-note").fill(formula_note)

    # Rapid double-click protection test
    page.evaluate("""() => {
      const btn = document.getElementById('submit-order-btn');
      btn.click();
      btn.click();
    }""")
    page.wait_for_timeout(150)
    assert page.evaluate("window.__xss === undefined"), "DOM-XSS pokrenut nakon slanja porudžbine"
    assert page.locator("#confirmation-state").is_visible(), "Potvrda porudžbine nije prikazana"

    page.locator("#confirm-to-supplier-btn").click()
    order_titles = page.locator("#orders-list .order-title").all_inner_texts()
    matching_orders = [t for t in order_titles if '<img src=x onerror="window.__xss=10">' in t]
    assert len(matching_orders) == 1, f"Dvoklik je napravio pogrešan broj porudžbina: {len(matching_orders)}"

    # Check monotonic unique order IDs
    order_metas = page.locator("#orders-list .order-meta").all_inner_texts()
    order_ids = [m.split("•")[0].strip() for m in order_metas]
    assert len(order_ids) == len(set(order_ids)), f"Duplirane šifre porudžbina: {order_ids}"
    assert order_ids[0] == "TRB-2451", f"Očekivan TRB-2451, dobijen {order_ids[0]}"

    # 3. CSV Formula Injection Protection
    with page.expect_download() as download_info:
        page.locator("#export-csv-btn").click()
    download = download_info.value
    csv_path = download.path()
    csv_bytes = Path(csv_path).read_bytes()
    assert csv_bytes.startswith(b"\xef\xbb\xbf"), "CSV mora imati UTF-8 BOM za Excel"
    csv_text = csv_bytes.decode("utf-8-sig")
    assert "'=CMD" in csv_text, "CSV formula injekcija nije neutralisana vodećim apostrofom"

    # 4. Tampered and Corrupted localStorage Resilience
    page.evaluate("""() => {
      localStorage.setItem('trebuj_prikaz_v1_ambalaza', JSON.stringify({
        buyerIndex: 99,
        buyers: [{ id: 'hack', name: 'Test Rabat', rebatePct: 999, minOrderRsd: -500 }],
        cart: { 'AMB-101': -10, 'NEPOSTOJI': 5 },
        orders: []
      }));
    }""")
    page.goto(f"{base_url}/index.html?nisa=ambalaza", wait_until="networkidle")
    assert "Ugovoreni rabat 60%" in page.locator("#buyer-rebate-badge").inner_text(), "Rabat iz localStorage nije ograničen na 60%"
    first_price_txt = page.locator("#catalog-list .price-net").first.inner_text()
    assert "NaN" not in first_price_txt and not first_price_txt.startswith("-"), f"Neispravna cena: {first_price_txt}"

    page.evaluate("() => localStorage.setItem('trebuj_prikaz_v1_ambalaza', '{pokvaren json')")
    page.goto(f"{base_url}/index.html?nisa=ambalaza", wait_until="networkidle")
    assert "BeoPak Veleprodaja" in page.locator("#supplier-name-header").inner_text()

    # Visit all 5 niches to confirm zero external requests and zero JS errors
    for slug in EXPECTED_NICHES:
        page.goto(f"{base_url}/index.html?nisa={slug}&cist=1", wait_until="networkidle")
        assert page.locator("#catalog-list .product-row").count() == 10

    assert len(external_requests) == 0, f"Otkriveni spoljni mrežni pozivi: {external_requests}"
    assert len(page_errors) == 0, f"JS runtime greške: {page_errors}"
    context.close()
    print("[PASS] Grupa 2: Pen-testovi (0 egress, XSS, validacija rabata, dvoklik, CSV formula zaštita, localStorage)")


def run_group_3_responsive_matrix(browser, base_url):
    viewports = [(360, 800), (390, 844), (768, 1024), (1280, 800)]
    page_errors = []

    for w, h in viewports:
        context = browser.new_context(viewport={"width": w, "height": h})
        page = context.new_page()
        page.on("pageerror", lambda exc: page_errors.append(f"{w}x{h}: {exc}"))

        # Buyer view with cart items + sales guide & CTA card
        page.goto(f"{base_url}/index.html?nisa=ambalaza", wait_until="networkidle")
        assert page.locator("#sales-guide-bar").is_visible(), "Vodič od 30 sekundi nije vidljiv"
        assert page.locator("#supplier-orders-badge").inner_text().strip() == "4"
        assert page.locator("#sales-cta-card").is_visible(), "Kartica za 60 dana probe nije vidljiva"
        page.locator("#repeat-order-btn").click()
        assert "done" in (page.locator("#guide-step-1").get_attribute("class") or "")
        overflow_buyer = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
        assert overflow_buyer <= 0, f"Horizontalni preliv ({overflow_buyer}px) u Kupac prikazu na {w}x{h}"

        if w <= 768:
            font_px = page.evaluate("parseFloat(getComputedStyle(document.getElementById('search-input')).fontSize)")
            assert font_px >= 16.0, f"Font pretrage na {w}x{h} je {font_px}px (< 16px izaziva iOS zoom)"

        if w in (360, 390):
            assert not page.locator("#copy-link-btn").is_visible(), "Dugme Kopiraj link treba da bude sakriveno na telefonu"
            pills_box = page.locator("#niche-pills").bounding_box()
            assert pills_box is not None and pills_box["width"] >= 220, f"Traka niša preuska na {w}x{h}: {pills_box}"
            cart_box = page.locator("#cart-bar").bounding_box()
            assert cart_box is not None and cart_box["height"] <= 105, f"Donja korpa previsoka na {w}x{h}: {cart_box}"
            page.locator("#review-order-btn").click()
            submit_box = page.locator("#submit-order-btn").bounding_box()
            assert submit_box is not None and (submit_box["y"] + submit_box["height"]) <= h, (
                f"Dugme Pošalji trebovanje izlazi van ekrana na {w}x{h}: {submit_box}"
            )
            page.locator("#close-checkout-btn").click()

        # Supplier tabs: Zbirna lista, Po kupcima, Kupci i rabati
        page.locator("#switch-supplier-btn").click()
        for tab_btn_id in ["#subtab-tally-btn", "#subtab-orders-btn", "#subtab-clients-btn"]:
            page.locator(tab_btn_id).click()
            overflow_sup = page.evaluate("document.documentElement.scrollWidth - window.innerWidth")
            assert overflow_sup <= 0, f"Horizontalni preliv ({overflow_sup}px) za {tab_btn_id} na {w}x{h}"

        if w == 360:
            page.locator("#open-client-modal-btn").click()
            box = page.locator("#client-modal .modal-sheet").bounding_box()
            assert box is not None and box["width"] <= 360.5, f"Modal prelazi 360px širinu: {box}"
            save_box = page.locator("#save-client-btn").bounding_box()
            assert save_box is not None and (save_box["y"] + save_box["height"]) <= h, (
                f"Dugme Sačuvaj kupca izlazi van ekrana na 360x800: {save_box}"
            )
            page.locator("#close-client-modal-btn").click()

        context.close()

    assert len(page_errors) == 0, f"JS greške u responzivnoj matrici: {page_errors}"
    print("[PASS] Grupa 3: Responzivna matrica (360px, 390px, 768px, 1280px bez horizontalnog preliva)")


def run_group_4_file_protocol(browser):
    context = browser.new_context(viewport={"width": 390, "height": 844})
    page = context.new_page()
    page_errors = []
    page.on("pageerror", lambda exc: page_errors.append(str(exc)))

    file_url = (PRIKAZ_DIR / "index.html").as_uri()
    page.goto(file_url, wait_until="load")
    assert "BeoPak Veleprodaja" in page.locator("#supplier-name-header").inner_text()
    assert page.locator("#catalog-list .product-row").count() == 10
    assert len(page_errors) == 0, f"JS greške pri file:// otvaranju: {page_errors}"
    context.close()
    print("[PASS] Grupa 4: Otvaranje bez servera direktno preko file://")


def main():
    run_group_1_static_security_and_parity()
    httpd, base_url = start_local_server()
    try:
        with sync_playwright() as p:
            browser = launch_browser(p)
            try:
                run_group_2_pen_tests(browser, base_url)
                run_group_3_responsive_matrix(browser, base_url)
                run_group_4_file_protocol(browser)
            finally:
                browser.close()
    finally:
        httpd.shutdown()

    print("ALL_SECURITY_AND_QUALITY_GATES_PASSED")


if __name__ == "__main__":
    try:
        main()
    except Exception as exc:
        print(f"[FAIL] {exc}", file=sys.stderr)
        sys.exit(1)
