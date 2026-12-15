(function () {
  "use strict";

  var STORAGE_PREFIX = "trebuj_prikaz_v1_";
  var niches = window.TREBUJ_NICHES || {};
  var nicheKeys = Object.keys(niches);
  if (!nicheKeys.length) {
    return;
  }

  var state = {
    nicheSlug: "ambalaza",
    viewMode: "buyer",
    supplierTab: "tally",
    buyerIndex: 0,
    buyers: [],
    clientsSearch: "",
    editingBuyerId: null,
    pendingBuyerParam: null,
    searchQuery: "",
    activeCategory: "Sve",
    deliveryLabel: "Sutra ujutru",
    cleanMode: false,
    cart: {},
    orders: [],
    nextOrderSeq: 2450,
    pickedSkus: {},
    guideDismissed: false,
    hasSubmittedOrder: false,
    hasVisitedSupplier: false,
    isSubmitting: false
  };

  var undoCartSnapshot = null;
  var toastTimer = null;

  var els = {};

  function cacheElements() {
    els.nicheBar = document.getElementById("niche-bar");
    els.nichePills = document.getElementById("niche-pills");
    els.copyLinkBtn = document.getElementById("copy-link-btn");
    els.appShell = document.getElementById("app-shell");
    els.supplierNameHeader = document.getElementById("supplier-name-header");
    els.nicheSubtitle = document.getElementById("niche-subtitle");
    els.switchBuyerBtn = document.getElementById("switch-buyer-btn");
    els.switchSupplierBtn = document.getElementById("switch-supplier-btn");
    els.supplierOrdersBadge = document.getElementById("supplier-orders-badge");
    els.salesGuideBar = document.getElementById("sales-guide-bar");
    els.dismissGuideBtn = document.getElementById("dismiss-guide-btn");
    els.guideStep1 = document.getElementById("guide-step-1");
    els.guideStep2 = document.getElementById("guide-step-2");
    els.guideStep3 = document.getElementById("guide-step-3");
    els.copySalesEmailBtn = document.getElementById("copy-sales-email-btn");
    els.buyerView = document.getElementById("buyer-view");
    els.supplierView = document.getElementById("supplier-view");
    els.cutoffBanner = document.getElementById("cutoff-banner");
    els.cutoffMain = document.getElementById("cutoff-main");
    els.cutoffSub = document.getElementById("cutoff-sub");
    els.cutoffBadge = document.getElementById("cutoff-badge");
    els.buyerName = document.getElementById("buyer-name");
    els.buyerRebateBadge = document.getElementById("buyer-rebate-badge");
    els.buyerCity = document.getElementById("buyer-city");
    els.switchBuyerProfileBtn = document.getElementById("switch-buyer-profile-btn");
    els.repeatCard = document.getElementById("repeat-card");
    els.repeatInfoMeta = document.getElementById("repeat-info-meta");
    els.repeatOrderBtn = document.getElementById("repeat-order-btn");
    els.searchInput = document.getElementById("search-input");
    els.searchClearBtn = document.getElementById("search-clear-btn");
    els.categoryChips = document.getElementById("category-chips");
    els.catalogList = document.getElementById("catalog-list");
    els.cartBar = document.getElementById("cart-bar");
    els.minProgressText = document.getElementById("min-progress-text");
    els.minProgressMsg = document.getElementById("min-progress-msg");
    els.minProgressTarget = document.getElementById("min-progress-target");
    els.minProgressFill = document.getElementById("min-progress-fill");
    els.cartTotalDisplay = document.getElementById("cart-total-display");
    els.cartSubDisplay = document.getElementById("cart-sub-display");
    els.reviewOrderBtn = document.getElementById("review-order-btn");

    els.kpiOrders = document.getElementById("kpi-orders");
    els.kpiRevenue = document.getElementById("kpi-revenue");
    els.kpiUnits = document.getElementById("kpi-units");
    els.subtabTallyBtn = document.getElementById("subtab-tally-btn");
    els.subtabOrdersBtn = document.getElementById("subtab-orders-btn");
    els.subtabClientsBtn = document.getElementById("subtab-clients-btn");
    els.supplierTallyPanel = document.getElementById("supplier-tally-panel");
    els.supplierOrdersPanel = document.getElementById("supplier-orders-panel");
    els.supplierClientsPanel = document.getElementById("supplier-clients-panel");
    els.clientsSearchInput = document.getElementById("clients-search-input");
    els.openClientModalBtn = document.getElementById("open-client-modal-btn");
    els.clientsList = document.getElementById("clients-list");
    els.pickProgressLabel = document.getElementById("pick-progress-label");
    els.pickProgressFill = document.getElementById("pick-progress-fill");
    els.pickList = document.getElementById("pick-list");
    els.ordersList = document.getElementById("orders-list");
    els.openPhoneOrderBtn = document.getElementById("open-phone-order-btn");
    els.exportCsvBtn = document.getElementById("export-csv-btn");
    els.printTallyBtn = document.getElementById("print-tally-btn");
    els.resetSampleBtn = document.getElementById("reset-sample-btn");

    els.checkoutModal = document.getElementById("checkout-modal");
    els.closeCheckoutBtn = document.getElementById("close-checkout-btn");
    els.checkoutFormState = document.getElementById("checkout-form-state");
    els.confirmationState = document.getElementById("confirmation-state");
    els.checkoutLines = document.getElementById("checkout-lines");
    els.checkoutNote = document.getElementById("checkout-note");
    els.checkoutTotals = document.getElementById("checkout-totals");
    els.submitOrderBtn = document.getElementById("submit-order-btn");
    els.confirmRef = document.getElementById("confirm-ref");
    els.confirmDesc = document.getElementById("confirm-desc");
    els.confirmToSupplierBtn = document.getElementById("confirm-to-supplier-btn");
    els.confirmCloseBtn = document.getElementById("confirm-close-btn");

    els.phoneOrderModal = document.getElementById("phone-order-modal");
    els.closePhoneModalBtn = document.getElementById("close-phone-modal-btn");
    els.phoneBuyerSelect = document.getElementById("phone-buyer-select");
    els.phoneProductSelect = document.getElementById("phone-product-select");
    els.phoneQtyInput = document.getElementById("phone-qty-input");
    els.phoneNoteInput = document.getElementById("phone-note-input");
    els.savePhoneOrderBtn = document.getElementById("save-phone-order-btn");

    els.clientModal = document.getElementById("client-modal");
    els.clientModalTitle = document.getElementById("client-modal-title");
    els.closeClientModalBtn = document.getElementById("close-client-modal-btn");
    els.clientNameInput = document.getElementById("client-name-input");
    els.clientRebateInput = document.getElementById("client-rebate-input");
    els.clientMinOrderInput = document.getElementById("client-min-order-input");
    els.clientCityInput = document.getElementById("client-city-input");
    els.clientPibInput = document.getElementById("client-pib-input");
    els.clientAddressInput = document.getElementById("client-address-input");
    els.clientContactInput = document.getElementById("client-contact-input");
    els.clientPhoneInput = document.getElementById("client-phone-input");
    els.clientPaymentSelect = document.getElementById("client-payment-select");
    els.clientNoteInput = document.getElementById("client-note-input");
    els.clientFormError = document.getElementById("client-form-error");
    els.saveClientBtn = document.getElementById("save-client-btn");
    els.deleteClientBtn = document.getElementById("delete-client-btn");

    els.toast = document.getElementById("toast");
    els.toastMessage = document.getElementById("toast-message");
    els.toastUndoBtn = document.getElementById("toast-undo-btn");
    els.printSheet = document.getElementById("print-sheet");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeSerbian(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/č/g, "c")
      .replace(/ć/g, "c")
      .replace(/š/g, "s")
      .replace(/đ/g, "dj")
      .replace(/ž/g, "z");
  }

  function formatRsd(amount) {
    var rounded = Math.round(Number(amount) || 0);
    return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " RSD";
  }

  function getCustomerPrice(basePrice, rebatePct) {
    var safeBase = Math.max(0, Number(basePrice) || 0);
    var safeRebate = Math.max(0, Math.min(60, Number(rebatePct) || 0));
    return Math.max(0, Math.round(safeBase * (1 - safeRebate / 100)));
  }

  function computeMaxOrderSeq(ordersList) {
    var maxSeq = 2450;
    if (!Array.isArray(ordersList)) {
      return maxSeq;
    }
    for (var i = 0; i < ordersList.length; i++) {
      var ord = ordersList[i];
      if (ord && typeof ord.id === "string") {
        var m = /^TRB-(\d+)$/.exec(ord.id);
        if (m) {
          var num = parseInt(m[1], 10);
          if (!isNaN(num) && num > maxSeq) {
            maxSeq = num;
          }
        }
      }
    }
    return maxSeq;
  }

  function getNextOrderCode() {
    state.nextOrderSeq = Math.max(state.nextOrderSeq, computeMaxOrderSeq(state.orders)) + 1;
    return "TRB-" + state.nextOrderSeq;
  }

  function sanitizeBuyers(rawBuyers, fallbackBuyers) {
    if (!Array.isArray(rawBuyers) || rawBuyers.length === 0) {
      return JSON.parse(JSON.stringify(fallbackBuyers));
    }
    var cleaned = [];
    for (var i = 0; i < rawBuyers.length; i++) {
      var b = rawBuyers[i];
      if (!b || typeof b !== "object" || typeof b.name !== "string" || !b.name.trim()) {
        continue;
      }
      var safeRebate = Math.max(0, Math.min(60, Math.round(Number(b.rebatePct) || 0)));
      var minVal = (b.minOrderRsd !== null && b.minOrderRsd !== undefined && Number(b.minOrderRsd) > 0)
        ? Math.round(Number(b.minOrderRsd))
        : null;
      cleaned.push({
        id: (typeof b.id === "string" && b.id.trim()) ? b.id.trim() : ("kupac-" + (i + 1)),
        name: b.name.trim(),
        city: typeof b.city === "string" ? b.city : "",
        address: typeof b.address === "string" ? b.address : "",
        pib: typeof b.pib === "string" ? b.pib.replace(/[^0-9]/g, "").slice(0, 9) : "",
        contactName: typeof b.contactName === "string" ? b.contactName : "",
        phone: typeof b.phone === "string" ? b.phone : "",
        paymentTerms: typeof b.paymentTerms === "string" ? b.paymentTerms : "Po fakturi (7 dana)",
        deliveryNote: typeof b.deliveryNote === "string" ? b.deliveryNote : "",
        minOrderRsd: minVal,
        rebatePct: safeRebate,
        lastOrderDate: typeof b.lastOrderDate === "string" ? b.lastOrderDate : "",
        lastOrder: (b.lastOrder && typeof b.lastOrder === "object") ? b.lastOrder : {}
      });
    }
    return cleaned.length > 0 ? cleaned : JSON.parse(JSON.stringify(fallbackBuyers));
  }

  function sanitizeCart(rawCart) {
    var cleaned = {};
    if (!rawCart || typeof rawCart !== "object") {
      return cleaned;
    }
    var keys = Object.keys(rawCart);
    for (var i = 0; i < keys.length; i++) {
      var sku = keys[i];
      if (!findProduct(sku)) {
        continue;
      }
      var qty = Math.max(0, Math.min(999, Math.round(Number(rawCart[sku]) || 0)));
      if (qty > 0) {
        cleaned[sku] = qty;
      }
    }
    return cleaned;
  }

  function sanitizeOrders(rawOrders, fallbackOrders) {
    if (!Array.isArray(rawOrders)) {
      return JSON.parse(JSON.stringify(fallbackOrders));
    }
    var cleaned = [];
    for (var i = 0; i < rawOrders.length; i++) {
      var o = rawOrders[i];
      if (!o || typeof o !== "object" || typeof o.id !== "string" || typeof o.buyerName !== "string" || !Array.isArray(o.items)) {
        continue;
      }
      var items = [];
      for (var j = 0; j < o.items.length; j++) {
        var it = o.items[j];
        if (!it || typeof it.sku !== "string" || !findProduct(it.sku)) {
          continue;
        }
        var qty = Math.max(1, Math.min(999, Math.round(Number(it.qty) || 0)));
        items.push({ sku: it.sku, qty: qty });
      }
      if (!items.length) {
        continue;
      }
      cleaned.push({
        id: o.id,
        buyerName: o.buyerName,
        rebatePct: Math.max(0, Math.min(60, Math.round(Number(o.rebatePct) || 0))),
        time: typeof o.time === "string" ? o.time : "08:00",
        deliveryLabel: typeof o.deliveryLabel === "string" ? o.deliveryLabel : "Sutra ujutru",
        note: typeof o.note === "string" ? o.note : "",
        source: typeof o.source === "string" ? o.source : "Portal kupca",
        isNew: Boolean(o.isNew),
        items: items
      });
    }
    return cleaned;
  }

  function getNiche() {
    return niches[state.nicheSlug] || niches[nicheKeys[0]];
  }

  function getActiveBuyer() {
    return state.buyers[state.buyerIndex] || state.buyers[0];
  }

  function getEffectiveMinOrder() {
    var niche = getNiche();
    var buyer = getActiveBuyer();
    if (buyer && buyer.minOrderRsd && Number(buyer.minOrderRsd) > 0) {
      return Number(buyer.minOrderRsd);
    }
    return niche.minOrderRsd;
  }

  function findProduct(sku) {
    var niche = getNiche();
    for (var i = 0; i < niche.products.length; i++) {
      if (niche.products[i].sku === sku) {
        return niche.products[i];
      }
    }
    return null;
  }

  function storageKey(slug) {
    return STORAGE_PREFIX + (slug || state.nicheSlug);
  }

  function loadNicheState(slug) {
    var niche = niches[slug] || niches[nicheKeys[0]];
    state.nicheSlug = niche.slug;
    state.buyerIndex = 0;
    state.buyers = JSON.parse(JSON.stringify(niche.buyers));
    state.clientsSearch = "";
    state.editingBuyerId = null;
    state.searchQuery = "";
    state.activeCategory = "Sve";
    state.deliveryLabel = "Sutra ujutru";
    state.cart = {};
    state.pickedSkus = {};
    state.orders = JSON.parse(JSON.stringify(niche.initialOrders));
    state.nextOrderSeq = computeMaxOrderSeq(state.orders);

    try {
      var raw = window.localStorage.getItem(storageKey(niche.slug));
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          state.buyers = sanitizeBuyers(parsed.buyers, niche.buyers);
          if (typeof parsed.buyerIndex === "number" && parsed.buyerIndex >= 0 && parsed.buyerIndex < state.buyers.length) {
            state.buyerIndex = parsed.buyerIndex;
          }
          state.cart = sanitizeCart(parsed.cart);
          state.orders = sanitizeOrders(parsed.orders, niche.initialOrders);
          var parsedSeq = Number(parsed.nextOrderSeq) || 0;
          state.nextOrderSeq = Math.max(computeMaxOrderSeq(state.orders), parsedSeq);
          if (parsed.pickedSkus && typeof parsed.pickedSkus === "object") {
            state.pickedSkus = parsed.pickedSkus;
          }
        }
      }
    } catch (err) {
      /* Ignore storage restriction in private browser contexts */
    }

    if (state.pendingBuyerParam) {
      for (var i = 0; i < state.buyers.length; i++) {
        if (state.buyers[i].id === state.pendingBuyerParam) {
          state.buyerIndex = i;
          break;
        }
      }
      state.pendingBuyerParam = null;
    }
  }

  function saveNicheState() {
    try {
      var payload = {
        buyerIndex: state.buyerIndex,
        buyers: state.buyers,
        cart: state.cart,
        orders: state.orders,
        nextOrderSeq: state.nextOrderSeq,
        pickedSkus: state.pickedSkus
      };
      window.localStorage.setItem(storageKey(), JSON.stringify(payload));
    } catch (err) {
      /* Ignore storage restriction in private browser contexts */
    }
  }

  function parseQueryParams() {
    var params = new URLSearchParams(window.location.search);
    var nisa = params.get("nisa");
    var pogled = params.get("pogled");
    var tab = params.get("tab");
    var kupac = params.get("kupac");
    var cist = params.get("cist");

    if (nisa && niches[nisa]) {
      state.nicheSlug = nisa;
    }
    if (pogled === "dobavljac") {
      state.viewMode = "supplier";
      if (tab === "kupci") {
        state.supplierTab = "clients";
      } else if (tab === "porudzbine") {
        state.supplierTab = "orders";
      }
    } else {
      state.viewMode = "buyer";
    }
    state.pendingBuyerParam = kupac || null;
    state.cleanMode = cist === "1";
  }

  function syncUrlParams() {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("nisa", state.nicheSlug);
      if (state.viewMode === "supplier") {
        url.searchParams.set("pogled", "dobavljac");
        if (state.supplierTab === "clients") {
          url.searchParams.set("tab", "kupci");
        } else if (state.supplierTab === "orders") {
          url.searchParams.set("tab", "porudzbine");
        } else {
          url.searchParams.delete("tab");
        }
      } else {
        url.searchParams.delete("pogled");
        url.searchParams.delete("tab");
      }
      if (state.cleanMode) {
        url.searchParams.set("cist", "1");
      } else {
        url.searchParams.delete("cist");
      }
      window.history.replaceState({}, "", url.toString());
    } catch (err) {
      /* Ignore URL update error for file:// origins */
    }
  }

  function pad2(n) {
    return n < 10 ? "0" + n : String(n);
  }

  function updateCutoffBanner() {
    var niche = getNiche();
    var minOrder = getEffectiveMinOrder();
    var now = new Date();
    var cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate(), niche.cutoffHour, niche.cutoffMinute, 0, 0);
    var diffMs = cutoff.getTime() - now.getTime();
    var cutoffFormatted = pad2(niche.cutoffHour) + ":" + pad2(niche.cutoffMinute) + "h";

    if (diffMs > 0) {
      var totalMins = Math.floor(diffMs / 60000);
      var hours = Math.floor(totalMins / 60);
      var mins = totalMins % 60;
      els.cutoffBanner.classList.remove("is-next-window");
      els.cutoffMain.textContent = "Rok za sutrašnju dostavu je danas do " + cutoffFormatted;
      els.cutoffSub.textContent = "Minimalni iznos porudžbine: " + formatRsd(minOrder);
      els.cutoffBadge.textContent = "Preostalo " + hours + "h " + pad2(mins) + "m";
    } else {
      els.cutoffBanner.classList.add("is-next-window");
      els.cutoffMain.textContent = "Današnji rok (" + cutoffFormatted + ") je istekao: porudžbina ide u sledeću turu";
      els.cutoffSub.textContent = "Minimalni iznos porudžbine: " + formatRsd(minOrder);
      els.cutoffBadge.textContent = "Sledeća tura";
    }
  }

  function getCartTotals() {
    var buyer = getActiveBuyer();
    var niche = getNiche();
    var skuCount = 0;
    var unitCount = 0;
    var baseTotal = 0;
    var netTotal = 0;

    for (var i = 0; i < niche.products.length; i++) {
      var prod = niche.products[i];
      var qty = Number(state.cart[prod.sku]) || 0;
      if (qty > 0) {
        skuCount += 1;
        unitCount += qty;
        baseTotal += prod.basePrice * qty;
        netTotal += getCustomerPrice(prod.basePrice, buyer.rebatePct) * qty;
      }
    }

    return {
      skuCount: skuCount,
      unitCount: unitCount,
      baseTotal: baseTotal,
      netTotal: netTotal,
      savings: Math.max(0, baseTotal - netTotal)
    };
  }

  function renderNicheBar() {
    if (state.cleanMode) {
      els.nicheBar.classList.add("hidden");
      return;
    }
    els.nicheBar.classList.remove("hidden");

    var html = "";
    for (var i = 0; i < nicheKeys.length; i++) {
      var slug = nicheKeys[i];
      var niche = niches[slug];
      var activeClass = slug === state.nicheSlug ? " active" : "";
      html += '<button type="button" class="niche-pill' + activeClass + '" data-niche="' + escapeHtml(slug) + '">' + escapeHtml(niche.shortLabel) + "</button>";
    }
    els.nichePills.innerHTML = html;
  }

  function renderHeader() {
    var niche = getNiche();
    els.supplierNameHeader.textContent = niche.supplierName;
    els.nicheSubtitle.textContent = niche.nicheTitle;

    var isBuyer = state.viewMode === "buyer";
    els.appShell.classList.toggle("mode-buyer", isBuyer);
    els.appShell.classList.toggle("mode-supplier", !isBuyer);
    els.buyerView.classList.toggle("hidden", !isBuyer);
    els.cartBar.classList.toggle("hidden", !isBuyer);
    els.supplierView.classList.toggle("hidden", isBuyer);

    els.switchBuyerBtn.classList.toggle("active", isBuyer);
    els.switchBuyerBtn.setAttribute("aria-selected", isBuyer ? "true" : "false");
    els.switchSupplierBtn.classList.toggle("active", !isBuyer);
    els.switchSupplierBtn.setAttribute("aria-selected", !isBuyer ? "true" : "false");

    if (els.supplierOrdersBadge) {
      var hasNewOrder = false;
      for (var i = 0; i < state.orders.length; i++) {
        if (state.orders[i] && state.orders[i].isNew) {
          hasNewOrder = true;
          break;
        }
      }
      els.supplierOrdersBadge.textContent = String(state.orders.length);
      els.supplierOrdersBadge.classList.toggle("has-new", hasNewOrder);
    }
  }

  function renderSalesGuide() {
    if (!els.salesGuideBar) {
      return;
    }
    els.salesGuideBar.classList.toggle("hidden", state.guideDismissed);
    if (state.guideDismissed) {
      return;
    }
    var totals = getCartTotals();
    var step1Done = totals.unitCount > 0 || state.hasSubmittedOrder;
    var step2Done = state.hasSubmittedOrder;
    var step3Done = state.hasVisitedSupplier;

    els.guideStep1.classList.toggle("done", step1Done);
    els.guideStep2.classList.toggle("done", step2Done);
    els.guideStep3.classList.toggle("done", step3Done);
  }

  function renderBuyerInfoAndRepeat() {
    var buyer = getActiveBuyer();
    els.buyerName.textContent = buyer.name;
    els.buyerRebateBadge.textContent = "Ugovoreni rabat " + buyer.rebatePct + "%";
    var locationText = buyer.address ? (buyer.address + (buyer.city ? " • " + buyer.city : "")) : (buyer.city || "");
    els.buyerCity.textContent = locationText;

    var lastKeys = Object.keys(buyer.lastOrder || {});
    if (lastKeys.length === 0) {
      els.repeatCard.classList.add("hidden");
      return;
    }
    els.repeatCard.classList.remove("hidden");

    var lastTotal = 0;
    for (var i = 0; i < lastKeys.length; i++) {
      var sku = lastKeys[i];
      var prod = findProduct(sku);
      if (prod) {
        lastTotal += getCustomerPrice(prod.basePrice, buyer.rebatePct) * buyer.lastOrder[sku];
      }
    }
    els.repeatInfoMeta.textContent = buyer.lastOrderDate + " • " + lastKeys.length + " artikala • " + formatRsd(lastTotal);
  }

  function renderCategories() {
    var niche = getNiche();
    var html = "";
    for (var i = 0; i < niche.categories.length; i++) {
      var cat = niche.categories[i];
      var activeClass = state.activeCategory === cat ? " active" : "";
      html += '<button type="button" class="cat-chip' + activeClass + '" data-cat="' + escapeHtml(cat) + '">' + escapeHtml(cat) + "</button>";
    }
    els.categoryChips.innerHTML = html;
  }

  function renderCatalog() {
    var niche = getNiche();
    var buyer = getActiveBuyer();
    var q = normalizeSerbian(state.searchQuery.trim());
    els.searchClearBtn.classList.toggle("hidden", state.searchQuery.length === 0);

    var filtered = [];
    for (var i = 0; i < niche.products.length; i++) {
      var p = niche.products[i];
      var matchesCat =
        state.activeCategory === "Sve" ||
        (state.activeCategory === "Često naručivano" && p.frequent) ||
        p.category === state.activeCategory;
      if (!matchesCat) {
        continue;
      }
      if (q) {
        var haystack = normalizeSerbian(p.name + " " + p.pack + " " + p.sku + " " + p.category);
        if (haystack.indexOf(q) === -1) {
          continue;
        }
      }
      filtered.push(p);
    }

    if (!filtered.length) {
      els.catalogList.innerHTML = '<div class="empty-state">Nema artikala za zadatu pretragu.</div>';
      return;
    }

    var html = "";
    for (var j = 0; j < filtered.length; j++) {
      var item = filtered[j];
      var qty = Number(state.cart[item.sku]) || 0;
      var netPrice = getCustomerPrice(item.basePrice, buyer.rebatePct);
      var rowClass = qty > 0 ? "product-row in-cart" : "product-row";

      html += '<div class="' + rowClass + '" data-sku="' + escapeHtml(item.sku) + '">';
      html += '  <div class="product-info">';
      html += '    <div class="product-name">' + escapeHtml(item.name) + "</div>";
      html += '    <div class="product-meta">' + escapeHtml(item.pack) + ' • <span class="product-sku">' + escapeHtml(item.sku) + "</span></div>";
      html += '    <div class="product-prices tabular">';
      if (buyer.rebatePct > 0) {
        html += '      <span class="price-base">' + escapeHtml(formatRsd(item.basePrice)) + "</span>";
      }
      html += '      <span class="price-net">' + escapeHtml(formatRsd(netPrice)) + "</span>";
      html += "    </div>";
      html += "  </div>";
      html += '  <div class="stepper">';
      if (qty > 0) {
        html += '    <button type="button" class="stepper-btn" data-action="dec" data-sku="' + escapeHtml(item.sku) + '" aria-label="Smanji količinu">−</button>';
        html += '    <input type="text" inputmode="numeric" pattern="[0-9]*" class="stepper-input tabular" data-sku="' + escapeHtml(item.sku) + '" value="' + qty + '" aria-label="Količina za ' + escapeHtml(item.name) + '">';
        html += '    <button type="button" class="stepper-btn" data-action="inc" data-sku="' + escapeHtml(item.sku) + '" aria-label="Povećaj količinu">+</button>';
      } else {
        html += '    <button type="button" class="stepper-btn is-add-only" data-action="inc" data-sku="' + escapeHtml(item.sku) + '" aria-label="Dodaj ' + escapeHtml(item.name) + '">+</button>';
      }
      html += "  </div>";
      html += "</div>";
    }
    els.catalogList.innerHTML = html;
  }

  function renderCartBar() {
    var totals = getCartTotals();
    var minOrder = getEffectiveMinOrder();
    var pct = minOrder > 0 ? Math.min(100, Math.round((totals.netTotal / minOrder) * 100)) : 100;
    var isMet = totals.netTotal >= minOrder;

    els.minProgressFill.style.width = pct + "%";
    els.minProgressFill.classList.toggle("met", isMet);
    els.minProgressText.classList.toggle("met", isMet);

    if (totals.netTotal === 0) {
      els.minProgressMsg.textContent = "Minimalna porudžbina: " + formatRsd(minOrder);
      els.minProgressTarget.textContent = "";
    } else if (!isMet) {
      els.minProgressMsg.textContent = "Dodajte još " + formatRsd(minOrder - totals.netTotal) + " do minimuma";
      els.minProgressTarget.textContent = pct + "%";
    } else {
      els.minProgressMsg.textContent = "Ispunjen minimum za dostavu";
      els.minProgressTarget.textContent = "Ušteda rabatom: " + formatRsd(totals.savings);
    }

    els.cartTotalDisplay.textContent = formatRsd(totals.netTotal);
    els.cartSubDisplay.textContent = totals.skuCount + " artikala (" + totals.unitCount + " pak.)";
    els.reviewOrderBtn.disabled = totals.unitCount === 0;
  }

  function computeOrderTotals(order) {
    var totalRsd = 0;
    var totalUnits = 0;
    for (var i = 0; i < order.items.length; i++) {
      var line = order.items[i];
      var prod = findProduct(line.sku);
      if (prod) {
        var unitPrice = getCustomerPrice(prod.basePrice, order.rebatePct);
        totalRsd += unitPrice * line.qty;
        totalUnits += line.qty;
      }
    }
    return { totalRsd: totalRsd, totalUnits: totalUnits };
  }

  function renderSupplierView() {
    var totalRevenue = 0;
    var totalUnits = 0;
    var tallyMap = {};

    for (var i = 0; i < state.orders.length; i++) {
      var ord = state.orders[i];
      var ordTotals = computeOrderTotals(ord);
      totalRevenue += ordTotals.totalRsd;
      totalUnits += ordTotals.totalUnits;

      for (var j = 0; j < ord.items.length; j++) {
        var line = ord.items[j];
        if (!tallyMap[line.sku]) {
          tallyMap[line.sku] = 0;
        }
        tallyMap[line.sku] += line.qty;
      }
    }

    els.kpiOrders.textContent = String(state.orders.length);
    els.kpiRevenue.textContent = formatRsd(totalRevenue);
    els.kpiUnits.textContent = String(totalUnits);

    var isTally = state.supplierTab === "tally";
    var isOrders = state.supplierTab === "orders";
    var isClients = state.supplierTab === "clients";

    els.subtabTallyBtn.classList.toggle("active", isTally);
    els.subtabTallyBtn.setAttribute("aria-selected", isTally ? "true" : "false");
    els.subtabOrdersBtn.classList.toggle("active", isOrders);
    els.subtabOrdersBtn.setAttribute("aria-selected", isOrders ? "true" : "false");
    els.subtabClientsBtn.classList.toggle("active", isClients);
    els.subtabClientsBtn.setAttribute("aria-selected", isClients ? "true" : "false");
    els.subtabClientsBtn.textContent = "Kupci i rabati (" + state.buyers.length + ")";

    els.supplierTallyPanel.classList.toggle("hidden", !isTally);
    els.supplierOrdersPanel.classList.toggle("hidden", !isOrders);
    els.supplierClientsPanel.classList.toggle("hidden", !isClients);

    /* Render Master Picking Tally */
    var niche = getNiche();
    var tallyRows = [];
    var pickedCount = 0;
    for (var k = 0; k < niche.products.length; k++) {
      var prod = niche.products[k];
      var qty = tallyMap[prod.sku] || 0;
      if (qty > 0) {
        var isPicked = Boolean(state.pickedSkus[prod.sku]);
        if (isPicked) {
          pickedCount += 1;
        }
        tallyRows.push({ prod: prod, qty: qty, isPicked: isPicked });
      }
    }

    var pickPct = tallyRows.length > 0 ? Math.round((pickedCount / tallyRows.length) * 100) : 0;
    els.pickProgressLabel.textContent = "Spakovano " + pickedCount + " od " + tallyRows.length + " artikala";
    els.pickProgressFill.style.width = pickPct + "%";

    if (!tallyRows.length) {
      els.pickList.innerHTML = '<div class="empty-state">Trenutno nema artikala za pakovanje.</div>';
    } else {
      var tallyHtml = "";
      for (var m = 0; m < tallyRows.length; m++) {
        var row = tallyRows[m];
        var pickedClass = row.isPicked ? " picked" : "";
        tallyHtml += '<label class="pick-row' + pickedClass + '">';
        tallyHtml += '  <div class="pick-left">';
        tallyHtml += '    <input type="checkbox" class="pick-checkbox" data-pick-sku="' + escapeHtml(row.prod.sku) + '"' + (row.isPicked ? " checked" : "") + ">";
        tallyHtml += '    <div>';
        tallyHtml += '      <div class="pick-title">' + escapeHtml(row.prod.name) + "</div>";
        tallyHtml += '      <div class="pick-sub">' + escapeHtml(row.prod.pack) + " • " + escapeHtml(row.prod.sku) + "</div>";
        tallyHtml += "    </div>";
        tallyHtml += "  </div>";
        tallyHtml += '  <div class="pick-qty-badge tabular">' + row.qty + " kom</div>";
        tallyHtml += "</label>";
      }
      els.pickList.innerHTML = tallyHtml;
    }

    /* Render Per-Customer Orders */
    if (!state.orders.length) {
      els.ordersList.innerHTML = '<div class="card empty-state">Nema pristiglih porudžbina.</div>';
    } else {
      var ordersHtml = "";
      for (var n = 0; n < state.orders.length; n++) {
        var order = state.orders[n];
        var totals = computeOrderTotals(order);
        var isNewClass = order.isNew ? " is-new" : "";

        ordersHtml += '<div class="order-card">';
        ordersHtml += '  <div class="order-card-head">';
        ordersHtml += '    <div>';
        ordersHtml += '      <div class="order-title">' + escapeHtml(order.buyerName) + "</div>";
        ordersHtml += '      <div class="order-meta tabular">' + escapeHtml(order.id) + " • " + escapeHtml(order.time) + " • " + escapeHtml(order.deliveryLabel) + " • Rabat " + order.rebatePct + "%</div>";
        ordersHtml += "    </div>";
        ordersHtml += '    <div class="order-total-pill tabular">' + escapeHtml(formatRsd(totals.totalRsd)) + "</div>";
        ordersHtml += "  </div>";

        ordersHtml += '  <ul class="order-items-mini">';
        for (var x = 0; x < order.items.length; x++) {
          var it = order.items[x];
          var itemProd = findProduct(it.sku);
          if (!itemProd) {
            continue;
          }
          var linePrice = getCustomerPrice(itemProd.basePrice, order.rebatePct) * it.qty;
          ordersHtml += "<li><span>" + it.qty + " × " + escapeHtml(itemProd.name) + " (" + escapeHtml(itemProd.pack) + ')</span><span class="tabular">' + escapeHtml(formatRsd(linePrice)) + "</span></li>";
        }
        ordersHtml += "  </ul>";

        if (order.note) {
          ordersHtml += '<div class="order-note-box">Napomena: ' + escapeHtml(order.note) + "</div>";
        }

        ordersHtml += '  <div class="order-card-foot">';
        ordersHtml += '    <span class="source-tag' + isNewClass + '">' + escapeHtml(order.source || "Portal kupca") + "</span>";
        ordersHtml += '    <button type="button" class="btn-outline-sm" data-print-order="' + escapeHtml(order.id) + '">Štampaj / PDF otpremnica</button>';
        ordersHtml += "  </div>";
        ordersHtml += "</div>";
      }
      els.ordersList.innerHTML = ordersHtml;
    }

    renderClientsList();
  }

  function getClientPrivateUrl(buyerId) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("nisa", state.nicheSlug);
      url.searchParams.set("kupac", buyerId);
      url.searchParams.set("cist", "1");
      url.searchParams.delete("pogled");
      url.searchParams.delete("tab");
      return url.toString();
    } catch (err) {
      return "?nisa=" + state.nicheSlug + "&kupac=" + encodeURIComponent(buyerId) + "&cist=1";
    }
  }

  function renderClientsList() {
    var niche = getNiche();
    var q = normalizeSerbian(state.clientsSearch.trim());
    var filtered = [];

    for (var i = 0; i < state.buyers.length; i++) {
      var b = state.buyers[i];
      if (q) {
        var hay = normalizeSerbian(
          (b.name || "") + " " +
          (b.city || "") + " " +
          (b.address || "") + " " +
          (b.pib || "") + " " +
          (b.contactName || "") + " " +
          (b.phone || "")
        );
        if (hay.indexOf(q) === -1) {
          continue;
        }
      }
      filtered.push(b);
    }

    if (!filtered.length) {
      els.clientsList.innerHTML = '<div class="card empty-state">Nema evidentiranih kupaca za zadatu pretragu.</div>';
      return;
    }

    var html = "";
    for (var j = 0; j < filtered.length; j++) {
      var client = filtered[j];
      var minDisplay = (client.minOrderRsd && Number(client.minOrderRsd) > 0)
        ? formatRsd(client.minOrderRsd) + " (poseban)"
        : formatRsd(niche.minOrderRsd) + " (osnovni)";
      var shortLink = "?nisa=" + state.nicheSlug + "&kupac=" + client.id + "&cist=1";

      html += '<div class="client-card">';
      html += '  <div class="client-card-head">';
      html += '    <div>';
      html += '      <div class="order-title">' + escapeHtml(client.name) + "</div>";
      html += '      <div class="order-meta">' + escapeHtml(client.address || "Adresa nije uneta") + (client.city ? " • " + escapeHtml(client.city) : "") + "</div>";
      html += "    </div>";
      html += '    <span class="rebate-badge tabular">Rabat ' + Number(client.rebatePct || 0) + "%</span>";
      html += "  </div>";

      html += '  <div class="client-meta-grid tabular">';
      html += '    <div class="client-meta-item"><strong>PIB:</strong> ' + escapeHtml(client.pib || "Nije unet") + "</div>";
      html += '    <div class="client-meta-item"><strong>Kontakt:</strong> ' + escapeHtml(client.contactName || "Nije unet") + (client.phone ? " (" + escapeHtml(client.phone) + ")" : "") + "</div>";
      html += '    <div class="client-meta-item"><strong>Plaćanje:</strong> ' + escapeHtml(client.paymentTerms || "Po fakturi (7 dana)") + "</div>";
      html += '    <div class="client-meta-item"><strong>Minimum:</strong> ' + escapeHtml(minDisplay) + "</div>";
      html += "  </div>";

      if (client.deliveryNote) {
        html += '<div class="order-note-box">Stalna napomena: ' + escapeHtml(client.deliveryNote) + "</div>";
      }

      html += '  <div class="client-link-row">';
      html += '    <span class="client-link-code">Privatni link: ' + escapeHtml(shortLink) + "</span>";
      html += '    <button type="button" class="btn-outline-sm" data-copy-client-link="' + escapeHtml(client.id) + '">Kopiraj link</button>';
      html += "  </div>";

      html += '  <div class="client-actions">';
      html += '    <button type="button" class="btn-outline-sm" data-edit-client="' + escapeHtml(client.id) + '">Izmeni podatke i rabat</button>';
      html += '    <button type="button" class="btn-primary-sm" data-open-as-client="' + escapeHtml(client.id) + '">Otvori kao kupac</button>';
      html += "  </div>";
      html += "</div>";
    }
    els.clientsList.innerHTML = html;
  }

  function renderAll() {
    renderNicheBar();
    renderHeader();
    updateCutoffBanner();
    renderBuyerInfoAndRepeat();
    renderCategories();
    renderCatalog();
    renderCartBar();
    renderSupplierView();
    renderSalesGuide();
  }

  function setCartQuantity(sku, nextQty) {
    var clamped = Math.max(0, Math.min(999, Number(nextQty) || 0));
    if (clamped === 0) {
      delete state.cart[sku];
    } else {
      state.cart[sku] = clamped;
    }
    saveNicheState();
    renderCatalog();
    renderCartBar();
    renderSalesGuide();
  }

  function showToast(message, allowUndo) {
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    els.toastMessage.textContent = message;
    els.toastUndoBtn.classList.toggle("hidden", !allowUndo);
    els.toast.classList.remove("hidden");

    toastTimer = setTimeout(function () {
      els.toast.classList.add("hidden");
      undoCartSnapshot = null;
    }, 5500);
  }

  function repeatLastOrder() {
    var buyer = getActiveBuyer();
    undoCartSnapshot = JSON.parse(JSON.stringify(state.cart));

    var nextCart = {};
    var last = buyer.lastOrder || {};
    var keys = Object.keys(last);
    for (var i = 0; i < keys.length; i++) {
      var sku = keys[i];
      if (findProduct(sku)) {
        nextCart[sku] = last[sku];
      }
    }
    state.cart = nextCart;
    saveNicheState();
    renderCatalog();
    renderCartBar();
    renderSalesGuide();
    showToast("Učitana prošla porudžbina za " + buyer.name, true);
  }

  function openCheckoutModal() {
    var niche = getNiche();
    var buyer = getActiveBuyer();
    var totals = getCartTotals();
    if (totals.unitCount === 0) {
      return;
    }

    els.checkoutFormState.classList.remove("hidden");
    els.confirmationState.classList.add("hidden");
    els.submitOrderBtn.disabled = false;
    els.submitOrderBtn.textContent = "Pošalji trebovanje";
    state.isSubmitting = false;

    var linesHtml = "";
    for (var i = 0; i < niche.products.length; i++) {
      var prod = niche.products[i];
      var qty = Number(state.cart[prod.sku]) || 0;
      if (qty > 0) {
        var unitNet = getCustomerPrice(prod.basePrice, buyer.rebatePct);
        var lineTotal = unitNet * qty;
        linesHtml += '<div class="review-line">';
        linesHtml += '  <div style="min-width:0;">';
        linesHtml += '    <div style="font-size:13px;font-weight:600;">' + escapeHtml(prod.name) + "</div>";
        linesHtml += '    <div style="font-size:12px;color:var(--text-secondary);">' + qty + " × " + escapeHtml(formatRsd(unitNet)) + " (" + escapeHtml(prod.pack) + ")</div>";
        linesHtml += "  </div>";
        linesHtml += '  <div class="tabular" style="font-size:13px;font-weight:700;white-space:nowrap;">' + escapeHtml(formatRsd(lineTotal)) + "</div>";
        linesHtml += "</div>";
      }
    }
    els.checkoutLines.innerHTML = linesHtml;

    var minOrder = getEffectiveMinOrder();
    var minWarning = "";
    if (totals.netTotal < minOrder) {
      minWarning = '<div style="margin-top:8px;padding:7px 9px;border-radius:6px;background:var(--amber-bg);color:var(--amber-text);font-size:12px;font-weight:600;">Napomena: iznos je ispod uobičajenog minimuma (' + escapeHtml(formatRsd(minOrder)) + "), ali u prikazu možete poslati porudžbinu.</div>";
    }

    els.checkoutTotals.innerHTML =
      '<div class="totals-row"><span>Redovna vrednost</span><span>' + escapeHtml(formatRsd(totals.baseTotal)) + "</span></div>" +
      '<div class="totals-row"><span>Ugovoreni rabat (' + buyer.rebatePct + '%)</span><span>−' + escapeHtml(formatRsd(totals.savings)) + "</span></div>" +
      '<div class="totals-row grand"><span>Ukupno za uplatu</span><span>' + escapeHtml(formatRsd(totals.netTotal)) + "</span></div>" +
      minWarning;

    els.checkoutModal.classList.remove("hidden");
  }

  function closeCheckoutModal() {
    els.checkoutModal.classList.add("hidden");
    state.isSubmitting = false;
  }

  function submitBuyerOrder() {
    if (state.isSubmitting) {
      return;
    }
    var niche = getNiche();
    var buyer = getActiveBuyer();
    var items = [];
    for (var i = 0; i < niche.products.length; i++) {
      var prod = niche.products[i];
      var qty = Number(state.cart[prod.sku]) || 0;
      if (qty > 0) {
        items.push({ sku: prod.sku, qty: qty });
      }
    }
    if (!items.length) {
      return;
    }

    state.isSubmitting = true;
    els.submitOrderBtn.disabled = true;
    els.submitOrderBtn.textContent = "Šaljem trebovanje...";

    var now = new Date();
    var timeStr = pad2(now.getHours()) + ":" + pad2(now.getMinutes());
    var refCode = getNextOrderCode();
    var note = els.checkoutNote.value.trim();

    var newOrder = {
      id: refCode,
      buyerName: buyer.name,
      rebatePct: buyer.rebatePct,
      time: timeStr,
      deliveryLabel: state.deliveryLabel,
      note: note,
      source: "Novo sa portala",
      isNew: true,
      items: items
    };

    state.orders.unshift(newOrder);
    state.cart = {};
    state.hasSubmittedOrder = true;
    els.checkoutNote.value = "";
    saveNicheState();

    renderHeader();
    renderCatalog();
    renderCartBar();
    renderSupplierView();
    renderSalesGuide();

    els.confirmRef.textContent = "Šifra trebovanja: " + refCode;
    els.confirmDesc.textContent = "Porudžbina za „" + buyer.name + "“ (" + state.deliveryLabel.toLowerCase() + ") odmah je upisana u jutarnju zbirnu listu dobavljača.";
    els.checkoutFormState.classList.add("hidden");
    els.confirmationState.classList.remove("hidden");
    state.isSubmitting = false;
  }

  function openPhoneOrderModal() {
    var niche = getNiche();
    var buyerOptions = "";
    for (var i = 0; i < state.buyers.length; i++) {
      var b = state.buyers[i];
      buyerOptions += '<option value="' + i + '">' + escapeHtml(b.name) + " (rabat " + b.rebatePct + "%)</option>";
    }
    els.phoneBuyerSelect.innerHTML = buyerOptions;

    var prodOptions = "";
    for (var j = 0; j < niche.products.length; j++) {
      var p = niche.products[j];
      prodOptions += '<option value="' + escapeHtml(p.sku) + '">' + escapeHtml(p.name) + " (" + escapeHtml(p.pack) + ")</option>";
    }
    els.phoneProductSelect.innerHTML = prodOptions;
    els.phoneQtyInput.value = "2";
    els.phoneNoteInput.value = "";
    els.phoneOrderModal.classList.remove("hidden");
  }

  function closePhoneOrderModal() {
    els.phoneOrderModal.classList.add("hidden");
  }

  function savePhoneOrder() {
    var buyerIdx = Number(els.phoneBuyerSelect.value) || 0;
    var buyer = state.buyers[buyerIdx] || state.buyers[0];
    var sku = els.phoneProductSelect.value;
    var qty = Math.max(1, Math.min(999, Number(els.phoneQtyInput.value) || 1));
    var note = els.phoneNoteInput.value.trim();

    if (!findProduct(sku)) {
      return;
    }

    var now = new Date();
    var timeStr = pad2(now.getHours()) + ":" + pad2(now.getMinutes());
    var refCode = getNextOrderCode();

    state.orders.unshift({
      id: refCode,
      buyerName: buyer.name,
      rebatePct: buyer.rebatePct,
      time: timeStr,
      deliveryLabel: "Sutra ujutru",
      note: note || "Uneto tokom telefonskog poziva",
      source: "Telefonski unos",
      isNew: true,
      items: [{ sku: sku, qty: qty }]
    });

    saveNicheState();
    renderSupplierView();
    closePhoneOrderModal();
    showToast("Dodata telefonska porudžbina " + refCode, false);
  }

  function csvEscape(val) {
    var str = String(val === null || val === undefined ? "" : val);
    if (/^[=+\-@\t\r]/.test(str) && !/^-?\d+(\.\d+)?$/.test(str)) {
      str = "'" + str;
    }
    if (/[;"\n\r]/.test(str)) {
      return '"' + str.replace(/"/g, '""') + '"';
    }
    return str;
  }

  function exportCsv() {
    var niche = getNiche();
    var rows = [
      ["Šifra porudžbine", "Vreme", "Kupac", "Isporuka", "Rabat %", "Šifra artikla", "Artikal", "Pakovanje", "Količina", "Jedinična cena (RSD)", "Ukupno stavka (RSD)", "Napomena"]
    ];

    for (var i = 0; i < state.orders.length; i++) {
      var ord = state.orders[i];
      for (var j = 0; j < ord.items.length; j++) {
        var line = ord.items[j];
        var prod = findProduct(line.sku);
        if (!prod) {
          continue;
        }
        var unitPrice = getCustomerPrice(prod.basePrice, ord.rebatePct);
        var lineTotal = unitPrice * line.qty;
        rows.push([
          ord.id,
          ord.time,
          ord.buyerName,
          ord.deliveryLabel,
          ord.rebatePct,
          prod.sku,
          prod.name,
          prod.pack,
          line.qty,
          unitPrice,
          lineTotal,
          ord.note || ""
        ]);
      }
    }

    var csvLines = [];
    for (var r = 0; r < rows.length; r++) {
      var escaped = [];
      for (var c = 0; c < rows[r].length; c++) {
        escaped.push(csvEscape(rows[r][c]));
      }
      csvLines.push(escaped.join(";"));
    }

    var csvContent = "\uFEFF" + csvLines.join("\r\n");
    var blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    var now = new Date();
    var dateStamp = now.getFullYear() + "-" + pad2(now.getMonth() + 1) + "-" + pad2(now.getDate());
    var fileName = "trebuj-porudzbine-" + niche.slug + "-" + dateStamp + ".csv";

    var link = document.createElement("a");
    var url = URL.createObjectURL(blob);
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);

    showToast("Preuzet CSV izvoz: " + fileName, false);
  }

  function printDeliveryNote(orderId) {
    var niche = getNiche();
    var target = null;
    for (var i = 0; i < state.orders.length; i++) {
      if (state.orders[i].id === orderId) {
        target = state.orders[i];
        break;
      }
    }
    if (!target) {
      return;
    }

    var now = new Date();
    var todayStr = pad2(now.getDate()) + "." + pad2(now.getMonth() + 1) + "." + now.getFullYear() + ".";
    var totalRsd = 0;
    var rowsHtml = "";

    for (var j = 0; j < target.items.length; j++) {
      var line = target.items[j];
      var prod = findProduct(line.sku);
      if (!prod) {
        continue;
      }
      var unitNet = getCustomerPrice(prod.basePrice, target.rebatePct);
      var lineSum = unitNet * line.qty;
      totalRsd += lineSum;

      rowsHtml += "<tr>";
      rowsHtml += "<td>" + (j + 1) + "</td>";
      rowsHtml += "<td>" + escapeHtml(prod.sku) + "</td>";
      rowsHtml += "<td>" + escapeHtml(prod.name) + " (" + escapeHtml(prod.pack) + ")</td>";
      rowsHtml += '<td class="num tabular">' + line.qty + "</td>";
      rowsHtml += '<td class="num tabular">' + escapeHtml(formatRsd(unitNet)) + "</td>";
      rowsHtml += '<td class="num tabular">' + escapeHtml(formatRsd(lineSum)) + "</td>";
      rowsHtml += "</tr>";
    }

    var html = "";
    html += '<div class="print-head">';
    html += "  <div>";
    html += '    <div style="font-size:18px;font-weight:700;">' + escapeHtml(niche.supplierName) + "</div>";
    html += "    <div>" + escapeHtml(niche.supplierAddress) + "</div>";
    html += "    <div>PIB: " + escapeHtml(niche.supplierPib) + "</div>";
    html += "  </div>";
    html += '  <div style="text-align:right;">';
    html += '    <div style="font-size:18px;font-weight:700;">OTPREMNICA ' + escapeHtml(target.id) + "</div>";
    html += "    <div>Datum: " + todayStr + "</div>";
    html += "    <div>Isporuka: " + escapeHtml(target.deliveryLabel) + "</div>";
    html += "  </div>";
    html += "</div>";
    html += '<div style="margin-bottom:10px;"><strong>Kupac:</strong> ' + escapeHtml(target.buyerName) + " (ugovoreni rabat " + target.rebatePct + "%)</div>";
    if (target.note) {
      html += '<div style="margin-bottom:10px;"><strong>Napomena:</strong> ' + escapeHtml(target.note) + "</div>";
    }
    html += '<table class="print-table">';
    html += '  <thead><tr><th>R. br.</th><th>Šifra</th><th>Naziv artikla i pakovanje</th><th class="num">Kol.</th><th class="num">Cena sa rabatom</th><th class="num">Iznos</th></tr></thead>';
    html += "  <tbody>" + rowsHtml + "</tbody>";
    html += '  <tfoot><tr><th colspan="5" class="num">UKUPNO ZA NAPLATU</th><th class="num tabular">' + escapeHtml(formatRsd(totalRsd)) + "</th></tr></tfoot>";
    html += "</table>";
    html += '<div class="print-signatures">';
    html += '  <div class="print-sig-box">Robu izdao (magacin / vozač)</div>';
    html += '  <div class="print-sig-box">Robu primio (kupac)</div>';
    html += "</div>";

    els.printSheet.innerHTML = html;
    window.print();
  }

  function printPickingList() {
    var niche = getNiche();
    var tallyMap = {};
    for (var i = 0; i < state.orders.length; i++) {
      var ord = state.orders[i];
      for (var j = 0; j < ord.items.length; j++) {
        var line = ord.items[j];
        tallyMap[line.sku] = (tallyMap[line.sku] || 0) + line.qty;
      }
    }

    var now = new Date();
    var todayStr = pad2(now.getDate()) + "." + pad2(now.getMonth() + 1) + "." + now.getFullYear() + ".";
    var rowsHtml = "";
    var idx = 0;

    for (var k = 0; k < niche.products.length; k++) {
      var prod = niche.products[k];
      var qty = tallyMap[prod.sku] || 0;
      if (qty > 0) {
        idx += 1;
        rowsHtml += "<tr>";
        rowsHtml += "<td>" + idx + "</td>";
        rowsHtml += "<td>" + escapeHtml(prod.sku) + "</td>";
        rowsHtml += "<td>" + escapeHtml(prod.name) + "</td>";
        rowsHtml += "<td>" + escapeHtml(prod.pack) + "</td>";
        rowsHtml += '<td class="num tabular"><strong>' + qty + " kom</strong></td>";
        rowsHtml += "</tr>";
      }
    }

    var html = "";
    html += '<div class="print-head">';
    html += "  <div>";
    html += '    <div style="font-size:18px;font-weight:700;">ZBIRNA LISTA ZA MAGACIN I PROIZVODNJU</div>';
    html += "    <div>" + escapeHtml(niche.supplierName) + " • " + escapeHtml(niche.nicheTitle) + "</div>";
    html += "  </div>";
    html += '  <div style="text-align:right;">';
    html += "    <div>Datum: " + todayStr + "</div>";
    html += "    <div>Ukupno porudžbina: " + state.orders.length + "</div>";
    html += "  </div>";
    html += "</div>";
    html += '<table class="print-table">';
    html += '  <thead><tr><th>R. br.</th><th>Šifra</th><th>Artikal</th><th>Pakovanje</th><th class="num">Ukupna količina</th></tr></thead>';
    html += "  <tbody>" + rowsHtml + "</tbody>";
    html += "</table>";

    els.printSheet.innerHTML = html;
    window.print();
  }

  function findBuyerIndexById(buyerId) {
    for (var i = 0; i < state.buyers.length; i++) {
      if (state.buyers[i].id === buyerId) {
        return i;
      }
    }
    return -1;
  }

  function generateBuyerSlug(name) {
    var base = normalizeSerbian(name)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 18);
    if (!base) {
      base = "kupac";
    }
    var candidate = base;
    var suffix = 2;
    while (findBuyerIndexById(candidate) !== -1) {
      candidate = base + "-" + suffix;
      suffix += 1;
    }
    return candidate;
  }

  function copyClientPrivateLink(buyerId) {
    var shareUrl = getClientPrivateUrl(buyerId);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(function () {
        showToast("Privatni link kupca je kopiran", false);
      }).catch(function () {
        showToast("Link: " + shareUrl, false);
      });
    } else {
      showToast("Link: " + shareUrl, false);
    }
  }

  function openClientModal(buyerId) {
    els.clientFormError.classList.add("hidden");
    els.clientFormError.textContent = "";

    if (buyerId) {
      var idx = findBuyerIndexById(buyerId);
      if (idx === -1) {
        return;
      }
      var b = state.buyers[idx];
      state.editingBuyerId = b.id;
      els.clientModalTitle.textContent = "Izmena kupca i rabata";
      els.clientNameInput.value = b.name || "";
      els.clientRebateInput.value = String(Number(b.rebatePct) || 0);
      els.clientMinOrderInput.value = (b.minOrderRsd && Number(b.minOrderRsd) > 0) ? String(b.minOrderRsd) : "";
      els.clientCityInput.value = b.city || "";
      els.clientPibInput.value = b.pib || "";
      els.clientAddressInput.value = b.address || "";
      els.clientContactInput.value = b.contactName || "";
      els.clientPhoneInput.value = b.phone || "";
      els.clientPaymentSelect.value = b.paymentTerms || "Po fakturi (7 dana)";
      els.clientNoteInput.value = b.deliveryNote || "";
      els.deleteClientBtn.classList.toggle("hidden", state.buyers.length <= 1);
    } else {
      state.editingBuyerId = null;
      els.clientModalTitle.textContent = "Novi kupac";
      els.clientNameInput.value = "";
      els.clientRebateInput.value = "10";
      els.clientMinOrderInput.value = "";
      els.clientCityInput.value = "";
      els.clientPibInput.value = "";
      els.clientAddressInput.value = "";
      els.clientContactInput.value = "";
      els.clientPhoneInput.value = "";
      els.clientPaymentSelect.value = "Po fakturi (7 dana)";
      els.clientNoteInput.value = "";
      els.deleteClientBtn.classList.add("hidden");
    }

    els.clientModal.classList.remove("hidden");
    setTimeout(function () {
      els.clientNameInput.focus();
    }, 30);
  }

  function closeClientModal() {
    els.clientModal.classList.add("hidden");
    state.editingBuyerId = null;
  }

  function saveClientForm() {
    var name = els.clientNameInput.value.trim();
    var rebateRaw = els.clientRebateInput.value.trim();
    var rebate = rebateRaw === "" ? NaN : Number(rebateRaw);
    var minRaw = els.clientMinOrderInput.value.trim();
    var minOrder = minRaw ? Math.max(0, Math.round(Number(minRaw) || 0)) : null;

    if (!name) {
      els.clientFormError.textContent = "Unesite naziv firme ili lokala.";
      els.clientFormError.classList.remove("hidden");
      els.clientNameInput.focus();
      return;
    }
    if (isNaN(rebate) || rebate < 0 || rebate > 60) {
      els.clientFormError.textContent = "Ugovoreni rabat mora biti broj od 0 do 60%.";
      els.clientFormError.classList.remove("hidden");
      els.clientRebateInput.focus();
      return;
    }

    var pibClean = els.clientPibInput.value.replace(/[^0-9]/g, "").slice(0, 9);
    var clientData = {
      name: name,
      rebatePct: Math.round(rebate),
      minOrderRsd: (minOrder && minOrder > 0) ? minOrder : null,
      city: els.clientCityInput.value.trim(),
      pib: pibClean,
      address: els.clientAddressInput.value.trim(),
      contactName: els.clientContactInput.value.trim(),
      phone: els.clientPhoneInput.value.trim(),
      paymentTerms: els.clientPaymentSelect.value,
      deliveryNote: els.clientNoteInput.value.trim()
    };

    if (state.editingBuyerId) {
      var idx = findBuyerIndexById(state.editingBuyerId);
      if (idx !== -1) {
        var existing = state.buyers[idx];
        state.buyers[idx] = {
          id: existing.id,
          name: clientData.name,
          city: clientData.city,
          address: clientData.address,
          pib: clientData.pib,
          contactName: clientData.contactName,
          phone: clientData.phone,
          paymentTerms: clientData.paymentTerms,
          deliveryNote: clientData.deliveryNote,
          minOrderRsd: clientData.minOrderRsd,
          rebatePct: clientData.rebatePct,
          lastOrderDate: existing.lastOrderDate || "",
          lastOrder: existing.lastOrder || {}
        };
      }
      saveNicheState();
      renderAll();
      closeClientModal();
      showToast("Sačuvane izmene za: " + clientData.name, false);
    } else {
      var newId = generateBuyerSlug(clientData.name);
      state.buyers.unshift({
        id: newId,
        name: clientData.name,
        city: clientData.city,
        address: clientData.address,
        pib: clientData.pib,
        contactName: clientData.contactName,
        phone: clientData.phone,
        paymentTerms: clientData.paymentTerms,
        deliveryNote: clientData.deliveryNote,
        minOrderRsd: clientData.minOrderRsd,
        rebatePct: clientData.rebatePct,
        lastOrderDate: "",
        lastOrder: {}
      });
      state.buyerIndex = 0;
      saveNicheState();
      renderAll();
      closeClientModal();
      showToast("Dodat kupac: " + clientData.name + " (rabat " + clientData.rebatePct + "%)", false);
    }
  }

  function deleteEditingClient() {
    if (!state.editingBuyerId || state.buyers.length <= 1) {
      return;
    }
    var idx = findBuyerIndexById(state.editingBuyerId);
    if (idx === -1) {
      return;
    }
    var removedName = state.buyers[idx].name;
    state.buyers.splice(idx, 1);
    if (state.buyerIndex >= state.buyers.length) {
      state.buyerIndex = 0;
    }
    saveNicheState();
    renderAll();
    closeClientModal();
    showToast("Obrisan kupac: " + removedName, false);
  }

  function copyShareLink() {
    var shareUrl = "";
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("nisa", state.nicheSlug);
      url.searchParams.set("cist", "1");
      url.searchParams.delete("pogled");
      shareUrl = url.toString();
    } catch (err) {
      shareUrl = "?nisa=" + state.nicheSlug + "&cist=1";
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareUrl).then(function () {
        showToast("Link za ovu nišu je kopiran", false);
      }).catch(function () {
        showToast("Link: " + shareUrl, false);
      });
    } else {
      showToast("Link: " + shareUrl, false);
    }
  }

  function bindEvents() {
    els.nichePills.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-niche]");
      if (!btn) {
        return;
      }
      var slug = btn.getAttribute("data-niche");
      if (slug && niches[slug] && slug !== state.nicheSlug) {
        loadNicheState(slug);
        syncUrlParams();
        renderAll();
      }
    });

    els.copyLinkBtn.addEventListener("click", copyShareLink);

    els.switchBuyerBtn.addEventListener("click", function () {
      state.viewMode = "buyer";
      syncUrlParams();
      renderHeader();
      renderSalesGuide();
    });

    els.switchSupplierBtn.addEventListener("click", function () {
      state.viewMode = "supplier";
      state.hasVisitedSupplier = true;
      syncUrlParams();
      renderHeader();
      renderSupplierView();
      renderSalesGuide();
    });

    if (els.dismissGuideBtn) {
      els.dismissGuideBtn.addEventListener("click", function () {
        state.guideDismissed = true;
        renderSalesGuide();
      });
    }

    if (els.guideStep1) {
      els.guideStep1.addEventListener("click", function () {
        state.viewMode = "buyer";
        syncUrlParams();
        renderHeader();
        if (getCartTotals().unitCount === 0) {
          repeatLastOrder();
        } else {
          renderSalesGuide();
          showToast("Korpa je već napunjena", false);
        }
      });
    }

    if (els.guideStep2) {
      els.guideStep2.addEventListener("click", function () {
        state.viewMode = "buyer";
        syncUrlParams();
        renderHeader();
        if (getCartTotals().unitCount === 0) {
          var buyer = getActiveBuyer();
          var last = buyer.lastOrder || {};
          var keys = Object.keys(last);
          var nextCart = {};
          for (var i = 0; i < keys.length; i++) {
            if (findProduct(keys[i])) {
              nextCart[keys[i]] = last[keys[i]];
            }
          }
          if (Object.keys(nextCart).length === 0 && getNiche().products.length > 0) {
            nextCart[getNiche().products[0].sku] = 1;
          }
          state.cart = nextCart;
          saveNicheState();
          renderCatalog();
          renderCartBar();
          renderSalesGuide();
        }
        openCheckoutModal();
      });
    }

    if (els.guideStep3) {
      els.guideStep3.addEventListener("click", function () {
        state.viewMode = "supplier";
        state.supplierTab = "tally";
        state.hasVisitedSupplier = true;
        syncUrlParams();
        renderHeader();
        renderSupplierView();
        renderSalesGuide();
      });
    }

    if (els.copySalesEmailBtn) {
      els.copySalesEmailBtn.addEventListener("click", function () {
        var email = "trebuj.rs@gmail.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(email).then(function () {
            showToast("Email trebuj.rs@gmail.com je kopiran", false);
          }).catch(function () {
            showToast("Email: " + email, false);
          });
        } else {
          showToast("Email: " + email, false);
        }
      });
    }

    els.switchBuyerProfileBtn.addEventListener("click", function () {
      state.buyerIndex = (state.buyerIndex + 1) % state.buyers.length;
      saveNicheState();
      updateCutoffBanner();
      renderBuyerInfoAndRepeat();
      renderCatalog();
      renderCartBar();
      showToast("Prikazan cenovnik za: " + getActiveBuyer().name, false);
    });

    els.repeatOrderBtn.addEventListener("click", repeatLastOrder);

    els.searchInput.addEventListener("input", function () {
      state.searchQuery = els.searchInput.value;
      renderCatalog();
    });

    els.searchClearBtn.addEventListener("click", function () {
      state.searchQuery = "";
      els.searchInput.value = "";
      renderCatalog();
      els.searchInput.focus();
    });

    els.categoryChips.addEventListener("click", function (ev) {
      var chip = ev.target.closest("[data-cat]");
      if (!chip) {
        return;
      }
      state.activeCategory = chip.getAttribute("data-cat");
      renderCategories();
      renderCatalog();
    });

    els.catalogList.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-action]");
      if (!btn) {
        return;
      }
      var sku = btn.getAttribute("data-sku");
      var action = btn.getAttribute("data-action");
      var current = Number(state.cart[sku]) || 0;
      if (action === "inc") {
        setCartQuantity(sku, current + 1);
      } else if (action === "dec") {
        setCartQuantity(sku, current - 1);
      }
    });

    els.catalogList.addEventListener("change", function (ev) {
      var input = ev.target.closest(".stepper-input");
      if (!input) {
        return;
      }
      var sku = input.getAttribute("data-sku");
      var parsed = parseInt(input.value.replace(/[^0-9]/g, ""), 10);
      setCartQuantity(sku, isNaN(parsed) ? 0 : parsed);
    });

    els.reviewOrderBtn.addEventListener("click", openCheckoutModal);
    els.closeCheckoutBtn.addEventListener("click", closeCheckoutModal);

    els.checkoutModal.addEventListener("click", function (ev) {
      if (ev.target === els.checkoutModal) {
        closeCheckoutModal();
        return;
      }
      var choice = ev.target.closest("[data-delivery]");
      if (choice) {
        state.deliveryLabel = choice.getAttribute("data-delivery");
        var allChoices = els.checkoutModal.querySelectorAll("[data-delivery]");
        for (var i = 0; i < allChoices.length; i++) {
          allChoices[i].classList.toggle("active", allChoices[i] === choice);
        }
      }
    });

    els.submitOrderBtn.addEventListener("click", submitBuyerOrder);

    els.confirmToSupplierBtn.addEventListener("click", function () {
      closeCheckoutModal();
      state.viewMode = "supplier";
      state.supplierTab = "orders";
      state.hasVisitedSupplier = true;
      syncUrlParams();
      renderHeader();
      renderSupplierView();
      renderSalesGuide();
    });

    els.confirmCloseBtn.addEventListener("click", closeCheckoutModal);

    els.subtabTallyBtn.addEventListener("click", function () {
      state.supplierTab = "tally";
      syncUrlParams();
      renderSupplierView();
    });

    els.subtabOrdersBtn.addEventListener("click", function () {
      state.supplierTab = "orders";
      syncUrlParams();
      renderSupplierView();
    });

    els.subtabClientsBtn.addEventListener("click", function () {
      state.supplierTab = "clients";
      syncUrlParams();
      renderSupplierView();
    });

    els.clientsSearchInput.addEventListener("input", function () {
      state.clientsSearch = els.clientsSearchInput.value;
      renderClientsList();
    });

    els.openClientModalBtn.addEventListener("click", function () {
      openClientModal(null);
    });

    els.clientsList.addEventListener("click", function (ev) {
      var editBtn = ev.target.closest("[data-edit-client]");
      if (editBtn) {
        openClientModal(editBtn.getAttribute("data-edit-client"));
        return;
      }
      var copyBtn = ev.target.closest("[data-copy-client-link]");
      if (copyBtn) {
        copyClientPrivateLink(copyBtn.getAttribute("data-copy-client-link"));
        return;
      }
      var openBtn = ev.target.closest("[data-open-as-client]");
      if (openBtn) {
        var idx = findBuyerIndexById(openBtn.getAttribute("data-open-as-client"));
        if (idx !== -1) {
          state.buyerIndex = idx;
          state.viewMode = "buyer";
          saveNicheState();
          syncUrlParams();
          renderAll();
          showToast("Prikazan portal za kupca: " + getActiveBuyer().name + " (rabat " + getActiveBuyer().rebatePct + "%)", false);
        }
      }
    });

    els.closeClientModalBtn.addEventListener("click", closeClientModal);
    els.clientModal.addEventListener("click", function (ev) {
      if (ev.target === els.clientModal) {
        closeClientModal();
      }
    });
    els.saveClientBtn.addEventListener("click", saveClientForm);
    els.deleteClientBtn.addEventListener("click", deleteEditingClient);

    els.pickList.addEventListener("change", function (ev) {
      var box = ev.target.closest("[data-pick-sku]");
      if (!box) {
        return;
      }
      var sku = box.getAttribute("data-pick-sku");
      state.pickedSkus[sku] = box.checked;
      saveNicheState();
      renderSupplierView();
    });

    els.ordersList.addEventListener("click", function (ev) {
      var btn = ev.target.closest("[data-print-order]");
      if (!btn) {
        return;
      }
      printDeliveryNote(btn.getAttribute("data-print-order"));
    });

    els.openPhoneOrderBtn.addEventListener("click", openPhoneOrderModal);
    els.closePhoneModalBtn.addEventListener("click", closePhoneOrderModal);
    els.phoneOrderModal.addEventListener("click", function (ev) {
      if (ev.target === els.phoneOrderModal) {
        closePhoneOrderModal();
      }
    });
    els.savePhoneOrderBtn.addEventListener("click", savePhoneOrder);

    els.exportCsvBtn.addEventListener("click", exportCsv);
    els.printTallyBtn.addEventListener("click", printPickingList);

    els.resetSampleBtn.addEventListener("click", function () {
      try {
        window.localStorage.removeItem(storageKey());
      } catch (err) {
        /* Ignore storage error */
      }
      state.hasSubmittedOrder = false;
      state.hasVisitedSupplier = false;
      loadNicheState(state.nicheSlug);
      renderAll();
      showToast("Podaci za ovu nišu vraćeni su na početni primer", false);
    });

    els.toastUndoBtn.addEventListener("click", function () {
      if (undoCartSnapshot !== null) {
        state.cart = undoCartSnapshot;
        undoCartSnapshot = null;
        saveNicheState();
        renderCatalog();
        renderCartBar();
      }
      els.toast.classList.add("hidden");
    });
  }

  function registerServiceWorker() {
    var proto = window.location.protocol;
    var host = window.location.hostname;
    if ((proto === "https:" || host === "localhost" || host === "127.0.0.1") && "serviceWorker" in navigator) {
      try {
        navigator.serviceWorker.register("./sw.js?v=4").catch(function () {});
      } catch (err) {
        /* Ignore registration errors on restricted contexts */
      }
    }
  }

  function init() {
    cacheElements();
    parseQueryParams();
    loadNicheState(state.nicheSlug);
    bindEvents();
    renderAll();
    registerServiceWorker();
    setInterval(updateCutoffBanner, 30000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
