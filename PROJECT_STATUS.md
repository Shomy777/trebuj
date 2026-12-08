# Trebuj: PROJECT_STATUS

**Ažurirano:** 2026-12-08

> **Trenutni status (`FAZA 0` · Projekat `Trebuj` · Klikabilni prikaz za `6` niša spreman i zaštićen bezbednosnim i QA testovima · Bez produkcionog koda i baze):**
> - **Zvanični naziv brenda:** Izabran je naziv **`Trebuj`** (planirani domeni `trebuj.rs` / `trebuj.app`), a radni folder je preimenovan iz `B2B_Portal` u `Trebuj`.
> - **Strateški fokus:** Zvanično izabran **B2B portal za male veleprodaje, proizvođače i HoReCa dobavljače bez ERP sistema** (ciljni ARPU `29` do `89 €` mesečno, nizak odliv klijenata, oko `100` aktivnih dobavljača za `5.000 €` mesečnog prihoda i direktno širenje na Hrvatsku, BiH i Crnu Goru bez zakonskih izmena).
> - **Odbačeni pravci:** Zvanično odbačeni dvostrani marketplace modeli i P2P platforme (Grupa 2 i Grupa 3 iz uvodnog istraživanja), kao i ideja *Digitalni vodič + eTurista* za apartmane zbog oštre i jeftine domaće konkurencije (`Smart Scan` od `599 RSD/mes`, `Prijava Gosta` `8` do `15 RSD` po gostu, `Check-in Assist`), nedokumentovanog državnog API-ja i ZZPL rizika obrade pasoša i JMBG podataka.
> - **Sledeći korak:** Provera i zakup domena (`trebuj.rs` / `trebuj.app`), eventualno kačenje foldera `prikaz/` na javni link za pozive i početak validacije sa `15` do `20` stvarnih dobavljača sa spiska u `README.md`.

---

## 0.1. Inicijalizacija projekta i rezultati istraživanja (`2026-12-07`)

**Status: `FAZA 0 U TOKU` · `ISTRAŽIVANJE TRŽIŠTA ZAVRŠENO` · `20 PROVERENIH DOBAVLJAČA PRIPREMLJENO` · `KLIKABILNI PRIKAZ SPREMAN`**

1. **Analiza tržišta i konkurencije u Srbiji:**
   - U užoj oblasti trgovine na veliko u Srbiji radi `115.000` do `125.000` radnika (RZS `2025/2026`), unutar više od `136.000` privrednih društava i `360.000` preduzetnika (APR).
   - Postojeći igrači u Srbiji dele se na skupe ERP/custom portale (`B2Bee`, `Selltico B2B`, `NaručiPortal`, `BizCore`, agencije od `3.500` do `10.000+ €`) i HoReCa multi-vendor aplikacije (`Deestr` od `49 €/mes`, `Sirvis`), dok veliki distributeri (`SCB`, `WFC`, `Maxi Frutta`, `Corp JVJV`, `Alexandar Cosmetics`) već imaju sopstvene sisteme.
   - Jasna tržišna rupa potvrđena je za **privatni mini B2B portal bez ERP integracije** namenjen malim i srednjim dobavljačima sa `10` do `150` stalnih kupaca, koji katalog vode u Excelu, a trebovanja primaju telefonom, Viberom i emailom.
2. **Definisana polazna dokumentacija projekta `Trebuj`:**
   - Zvanično izabran naziv brenda **`Trebuj`**, a radni folder preimenovan iz `B2B_Portal` u `Trebuj` (potpuno odvojeno od `Scheday` projekta).
   - Kreirani i usklađeni `AGENTS.md`, `PROJECT_STATUS.md` i `README.md`.
   - Pripremljena lista od `20` proverenih dobavljača u `5` niša (HoReCa ambalaža, pekare/kolači, kafa/piće/voće, saloni lepote i stomatologija, cvećarski repromaterijal) sa kontakt podacima i skriptom za validaciju.
3. **Priprema Faze 1 email kampanje i kontrolne table (`2026-12-07`):**
   - Proširena baza na `42` proverena B2B dobavljača sa javnim email adresama u svih `5` niša (`marketing/b2b_email_lista_dobavljaca.md`, `A: 8`, `B: 8`, `C: 9`, `D: 10`, `E: 7`, uz A/B podelu `21` Kratka + `21` Direktna; `K&H Dental` ostavljen za telefonski talas jer nema javni email).
   - Kreirana lokalna email outreach kontrolna tabla (`marketing/Trebuj_Outreach.html`) sa KPI karticama, GO praćenjem (`0 / 4`), filterima po nišama i statusima, slanjem na 1 klik (`Gmail` / `Mail`), `2. Email (Follow-up)` podsetnicima, dnevnikom aktivnosti, potpisom, CSV/JSON izvozom i uvozom i modalom za dodavanje novih firmi (`Playwright` headless Edge E2E + pravopisna provera bez grešaka).
4. **Izrađen i lokalno verifikovan klikabilni PWA prikaz (`prikaz/`, bez baze):**
   - Kreirano `8` statičkih fajlova (`prikaz/index.html`, `prikaz/styles.css`, `prikaz/app.js`, `prikaz/data.js`, `prikaz/manifest.webmanifest`, `prikaz/icon.svg`, `prikaz/_headers`, `prikaz/sw.js`) sa nultom zavisnošću od spoljnih servisa i baza podataka.
   - Pokriveno svih `5` prioritetnih niša preko URL parametra `?nisa=`: `ambalaza` (podrazumevano), `pekara`, `kafa`, `saloni`, `zdrava-hrana`, uz `?pogled=dobavljac` i `?cist=1` za slanje čistog linka tokom poziva.
   - Ugrađene svetske B2B prakse (Choco, REKKI, Ordermentum, Fresho): rok za sutrašnju dostavu sa odbrojavanjem i pragom za minimalni iznos, privatni rabat po kupcu, „Ponovi prošlu porudžbinu“ sa `Poništi` opcijom, kompaktni redovi sa inline `+`/`−` dugmićima, jutarnja zbirna lista za magacin, brzi telefonski unos, štampa otpremnice (`@media print`) i CSV izvoz (`UTF-8` sa BOM za Excel).
   - Dodat kartica i tok **`Kupci i rabati`** u ekranu dobavljača: pretraga kupaca, evidencija novog i izmena postojećeg kupca (naziv, ugovoreni rabat `0` do `60%`, poseban minimum porudžbine, grad, PIB, adresa, kontakt osoba, telefon, uslovi plaćanja, stalna napomena), kopiranje privatnog linka (`?nisa=<niša>&kupac=<id>&cist=1`) i trenutni pregled portala tog kupca (`Otvori kao kupac`).
   - Otvaranje bez ikakvog servera (`file://`) i Cloudflare Pages spremnost: dodati `prikaz/_headers` (`noindex, nofollow`), `prikaz/sw.js` (`trebuj-prikaz-v2`, aktivira se samo na `https://` i `localhost`) i meta `noindex` oznake.
   - Lokalna verifikacija: Python provera strukture svih `8` fajlova, obogaćenih polja kupaca za svih `5` niša, `0` spoljnih URL-ova, plus headless Microsoft Edge DOM render direktno preko `file://` za `?nisa=ambalaza&pogled=dobavljac&tab=kupci` i `?nisa=ambalaza&kupac=krug`.
5. **Generisani nišni PDF prikazi i screenshot-ovi (`marketing/prikaz_pdf/`, `2026-12-07`):**
   - Skripta `marketing/build_prikaz_pdfs.py` automatski je snimila `20` čistih PNG screenshot-ova (`4` ekrana: `Kupac`, `Zbirna lista`, `Po kupcima`, `Kupci i rabati` za svaku od `5` niša) i generisala `5` dvostranih A4 PDF prikaza spremnih za slanje na odgovor u email kampanji: `Trebuj_Prikaz_Ambalaza.pdf` (`799.8 KB`), `Trebuj_Prikaz_Pekara.pdf` (`778.3 KB`), `Trebuj_Prikaz_Kafa_Pice.pdf` (`786.6 KB`), `Trebuj_Prikaz_Saloni_Ordinacije.pdf` (`807.8 KB`) i `Trebuj_Prikaz_Zdrava_Hrana.pdf` (`790.2 KB`).
   - U tekst PDF-ova jasno je ugrađena napomena da sistem podržava i osnovni rabat kupca i posebne rabate ili fiksne neto cene po kategoriji i pojedinačnom artiklu, uz `0` pravopisnih grešaka i `pypdf` potvrdu tačno `2` strane po fajlu.
6. **Izabran i ugrađen zvanični logo brenda (`Koncept 1: Paket + T`, `2026-12-07`):**
   - Izabrani logo (`marketing/logo/trebuj_v1_icon.svg` i `trebuj_v1_gmail_512.png` za `trebuj.rs@gmail.com`) ugrađen je u `prikaz/icon.svg`, zaglavlje `marketing/Trebuj_Outreach.html` i svih `6` PDF prikaza (`marketing/prikaz_pdf/*.pdf`, bez dugmadi `Kupac / Dobavljač` na snimcima i sa potpisom `Mišo Aleksić • Trebuj • trebuj.rs@gmail.com` bez telefona).
7. **Dodata niša za cvećare u `prikaz/` i PDF prikaze (`2026-12-07`):**
   - U `prikaz/data.js` dodat `6.` sektor (`cvece`: `FloraReprom Veleprodaja`, `10` artikala, `2` kupca i `4` porudžbine), a u `marketing/prikaz_pdf/` generisan `Trebuj_Prikaz_Cvece.pdf` (`2` strane, `788.7 KB`) sa `4` nova screenshot-a (`24` ukupno), uz vizuelnu proveru i `0` pravopisnih grešaka.
8. **Ugrađen `NEW_PROJECT_PLAYBOOK.md` i kreirani periodični pen i QA testovi (`2026-12-08`):**
   - U `AGENTS.md` (sekcija `10`) ugrađena sva obavezna pravila bezbednosti, PostgreSQL/RLS discipline, ugovornih testova i mobilnog UX-a iz `NEW_PROJECT_PLAYBOOK.md`.
   - Ojačan `prikaz/` (`v3`): dodati `CSP`, `X-Frame-Options: DENY` i `Permissions-Policy` u `prikaz/_headers`; sinhronizovan keš `v3` u `index.html`, `sw.js` i `app.js`; uvedeni monotoni `TRB-XXXX` brojači umesto `orders.length + 1`, ograničenje rabata (`0` do `60%`) i sanitizacija `localStorage` podataka, zaštita od CSV formula injekcije (`'=...`), mobilna polja unosa od `16px` protiv iOS zumiranja i fiksna pozicija greške forme `#client-form-error` iznad dugmadi modala.
   - Kreiran i potvrđen automatski paket testova `tests/test_security_and_quality_gate.py` (`4` grupe: statička provera tajni/CSP/`v3`/podataka svih `6` niša, Playwright pen-testovi za `0` spoljnih zahteva, XSS, dvoklik, CSV formula zaštitu i oštećen `localStorage`, responzivna matrica `360px`/`390px`/`768px`/`1280px` sa `0px` preliva i `0` JS grešaka, kao i `file://` provera bez servera, sve prošlo `100% PASS`).

---

## Planirane faze realizacije

| Faza | Cilj | Kriterijum prelaza (Gate) | Status |
| :--- | :--- | :--- | :--- |
| **Faza 0** | Izbor domena (`trebuj.rs` / `trebuj.app`) i jednodnevni klikabilni prikaz za telefon (bez baze) | Vlasnik zakupio domen i preuzeo prikaz za slanje dobavljačima | `U TOKU` |
| **Faza 1** | Validacija tržišta: pozivi i emailovi ka `15` do `20` dobavljača iz `README.md` (`7` dana) | Najmanje `3` do `4` dobavljača traže probu i šalju svoj Excel cenovnik | `NA ČEKANJU` |
| **Faza 2** | Izrada MVP aplikacije (`2` do `3` nedelje na Supabase `TEST` + `PROD`, Cloudflare Pages, PWA) | `TEST PASS` (RLS, idempotentno poručivanje, zbirna lista, `localhost` štit) | `NA ČEKANJU` |
| **Faza 3** | Pilot rad `30` dana sa stvarnim kupcima prvih dobavljača i prelazak na mesečnu naplatu | Prvi aktivni plaćeni pretplatnici (NBS IPS QR / faktura) | `NA ČEKANJU` |

---

## Status infrastrukture i okruženja

- **Git repozitorijum:** Inicijalizovan izolovani lokalni repo (`main` i `release/prikaz`, bez povezanog udaljenog repozitorijuma za sada).
- **Domen i hosting (Cloudflare Pages):** Folder `prikaz/` spreman za direktnu objavu (`_headers`, `sw.js`, `noindex`); čeka se eventualno povezivanje GitHub/Cloudflare naloga i zakup domena `trebuj.rs` / `trebuj.app`.
- **Supabase `TEST` i `PROD` projekti:** Nisu još kreirani (od prvog dana biće strogo odvojeni).
- **Naplata (NBS IPS QR / faktura):** Planirano u Fazi 3 (Stripe zvanično ne podržava firme registrovane u Srbiji).

---

## Otvorene odluke za vlasnika

1. **Provera i zakup domena (`trebuj.rs` / `trebuj.app`)** u RNIDS registru.
2. **Objava prikaza (`prikaz/`) na javni URL (Cloudflare Pages)** ako je potreban link za slanje na mobilni telefon tokom poziva.
3. **Ručna provera aktuelnih FB/IG oglasa** preko Incognito linkova u `README.md` i početak telefonskih razgovora sa prvih `10` dobavljača.
