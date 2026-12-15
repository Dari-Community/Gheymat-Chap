(() => {
  "use strict";
  const STORAGE_KEY = "gheymat-chap-v0.1.0";
  const { t } = window.I18N;
  const CURRENCIES = ["AFN", "USD", "IRR"];
  const TEMPLATES = ["brand", "classic", "amber", "dark", "soft"];
  // Values saved by v0.1.0 used the Dari currency name.
  const LEGACY_CURRENCY = { "افغانی": "AFN", "دالر": "USD", "تومان": "IRR" };

  const state = { products: [], currency: "AFN", template: "brand", editingId: null, showCurrency: true };

  const $ = (selector) => document.querySelector(selector);
  const form = $("#product-form");
  const nameInput = $("#product-name");
  const priceInput = $("#product-price");
  const quantityInput = $("#product-quantity");
  const barcodeInput = $("#product-barcode");
  const currencySelect = $("#currency");
  const templatePicker = $("#template-picker");
  const productList = $("#product-list");
  const previewGrid = $("#preview-grid");
  const emptyList = $("#empty-list");
  const previewEmpty = $("#preview-empty");
  const submitButton = $("#submit-button");
  const submitText = $("#submit-text");
  const formTitle = $("#form-title");
  const cancelEdit = $("#cancel-edit");
  const clearAll = $("#clear-all");
  const printButton = $("#print-button");
  const mobileBar = $("#mobile-print-bar");
  const mobileCount = $("#mobile-count");
  const currencyToggle = $("#show-currency");
  const toast = $("#toast");
  let toastTimer;

  const digitsMap = {"۰":"0","۱":"1","۲":"2","۳":"3","۴":"4","۵":"5","۶":"6","۷":"7","۸":"8","۹":"9","٠":"0","١":"1","٢":"2","٣":"3","٤":"4","٥":"5","٦":"6","٧":"7","٨":"8","٩":"9"};
  const normalizeDigits = (value) => String(value).replace(/[۰-۹٠-٩]/g, d => digitsMap[d]);
  function parsePrice(value) {
    const normalized = normalizeDigits(value).replace(/[٬,\s]/g, "");
    if (!/^\d+$/.test(normalized)) return null;
    const number = Number(normalized);
    return Number.isSafeInteger(number) && number >= 0 ? number : null;
  }
  const fmt = (n) => window.I18N.formatNumber(n);
  const currencyName = () => t("cur_" + state.currency);
  const totalLabels = () => state.products.reduce((sum, p) => sum + p.quantity, 0);

  function showToast(message) {
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("show");
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        products: state.products, currency: state.currency, template: state.template, showCurrency: state.showCurrency
      }));
    } catch (_) { showToast(t("tSaveFailed")); }
  }
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved) return;
      if (Array.isArray(saved.products)) {
        state.products = saved.products.filter(p => p && typeof p.name === "string" && Number.isSafeInteger(p.price) && Number.isSafeInteger(p.quantity));
      }
      const cur = LEGACY_CURRENCY[saved.currency] || saved.currency;
      state.currency = CURRENCIES.includes(cur) ? cur : "AFN";
      state.template = TEMPLATES.includes(saved.template) ? saved.template : "brand";
      state.showCurrency = saved.showCurrency !== false;
    } catch (_) { state.products = []; }
  }

  function renderProducts() {
    productList.innerHTML = "";
    emptyList.classList.toggle("hidden", state.products.length > 0);
    clearAll.classList.toggle("hidden", state.products.length === 0);
    $("#product-count").textContent = fmt(totalLabels());
    state.products.forEach(product => {
      const item = document.createElement("article");
      item.className = "product-item" + (state.editingId === product.id ? " is-editing" : "");
      const badge = document.createElement("span");
      badge.className = "product-qty";
      badge.textContent = "×" + fmt(product.quantity);
      const info = document.createElement("div");
      info.className = "product-info";
      const title = document.createElement("strong");
      title.textContent = product.name;
      const detail = document.createElement("small");
      detail.textContent = `${fmt(product.price)} ${currencyName()}` + (product.barcode ? " · ▥ " + product.barcode : "");
      info.append(title, detail);
      const actions = document.createElement("div");
      actions.className = "product-actions";
      const edit = document.createElement("button");
      edit.className = "icon-button";
      edit.type = "button";
      edit.title = t("edit");
      edit.setAttribute("aria-label", t("edit") + " " + product.name);
      edit.textContent = "✎";
      edit.addEventListener("click", () => startEdit(product.id));
      const remove = document.createElement("button");
      remove.className = "icon-button delete";
      remove.type = "button";
      remove.title = t("remove");
      remove.setAttribute("aria-label", t("remove") + " " + product.name);
      remove.textContent = "×";
      remove.addEventListener("click", () => deleteProduct(product.id));
      actions.append(edit, remove);
      item.append(badge, info, actions);
      productList.append(item);
    });
  }

  function createLabel(product) {
    const label = document.createElement("article");
    label.className = `price-label template-${state.template}` + (product.barcode ? " has-barcode" : "");

    const name = document.createElement("div");
    name.className = "label-name";
    name.textContent = product.name;

    const priceRow = document.createElement("div");
    priceRow.className = "label-price-row";
    const price = document.createElement("div");
    price.className = "label-price";
    price.textContent = fmt(product.price);
    priceRow.append(price);
    if (state.showCurrency) {
      const currency = document.createElement("span");
      currency.className = "label-currency";
      currency.textContent = currencyName();
      priceRow.append(currency);
    }
    label.append(name, priceRow);

    // لوگوی واترمارک لعل کامیونیتی
    const watermark = document.createElement("img");
    watermark.className = "label-watermark";
    watermark.src = "assets/laal-community-mark.png";
    watermark.alt = "";
    watermark.setAttribute("aria-hidden", "true");
    label.append(watermark);

    if (product.barcode) {
      const box = document.createElement("div");
      box.className = "label-barcode";
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      box.appendChild(svg);
      if (typeof JsBarcode === "function") {
        try {
          JsBarcode(svg, product.barcode, {
            format: "CODE128", width: 1.2, height: 25, displayValue: true, fontSize: 10,
            margin: 0, textMargin: 2, background: "#ffffff", lineColor: "#0f172a"
          });
        } catch (_) { box.textContent = product.barcode; }
      } else {
        box.textContent = product.barcode;
      }
      label.append(box);
    }
    return label;
  }

  function renderPreview() {
    previewGrid.innerHTML = "";
    const total = totalLabels();
    previewEmpty.classList.toggle("hidden", total > 0);
    previewGrid.classList.toggle("hidden", total === 0);
    printButton.disabled = total === 0;
    mobileBar.classList.toggle("hidden", total === 0);
    document.body.classList.toggle("has-print-bar", total !== 0);
    mobileCount.textContent = t("labelsCount", { n: fmt(total) });
    $("#preview-meta").textContent = total ? t("previewMeta", { n: fmt(total) }) : t("previewMetaEmpty");
    // نمایش پیش‌نمایش تا ۵۰۰ برچسب؛ مقدار اصلی برای چاپ محفوظ است.
    let rendered = 0;
    for (const product of state.products) {
      for (let i = 0; i < product.quantity && rendered < 500; i++, rendered++) previewGrid.append(createLabel(product));
    }
    if (total > 500) showToast(t("tPreviewLimit"));
  }

  function renderTemplatePicker() {
    templatePicker.querySelectorAll("[data-template]").forEach(btn => {
      btn.setAttribute("aria-checked", String(btn.dataset.template === state.template));
    });
  }
  function renderFormMode() {
    const editing = Boolean(state.editingId);
    submitText.textContent = editing ? t("saveButton") : t("addButton");
    formTitle.textContent = editing ? t("editTitle") : t("addTitle");
    cancelEdit.classList.toggle("hidden", !editing);
    $("#currency-suffix").textContent = currencyName();
  }
  function render() { renderProducts(); renderPreview(); renderTemplatePicker(); renderFormMode(); }

  function resetForm() {
    form.reset();
    quantityInput.value = "1";
    currencySelect.value = state.currency;
    state.editingId = null;
    renderFormMode();
    renderProducts();
  }
  function startEdit(id) {
    const product = state.products.find(p => p.id === id);
    if (!product) return;
    state.editingId = id;
    nameInput.value = product.name;
    priceInput.value = String(product.price);
    quantityInput.value = product.quantity;
    barcodeInput.value = product.barcode || "";
    renderFormMode();
    renderProducts();
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    nameInput.focus({ preventScroll: true });
  }
  function deleteProduct(id) {
    state.products = state.products.filter(p => p.id !== id);
    if (state.editingId === id) state.editingId = null;
    saveState(); render();
    if (!state.editingId) resetForm();
    showToast(t("tDeleted"));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const barcode = barcodeInput.value.trim();
    const price = parsePrice(priceInput.value);
    const quantity = Number(normalizeDigits(quantityInput.value));
    if (!name) { showToast(t("tName")); nameInput.focus(); return; }
    if (price === null) { showToast(t("tPrice")); priceInput.focus(); return; }
    if (barcode && !/^[\x20-\x7E]{1,80}$/.test(barcode)) { showToast(t("tBarcode")); barcodeInput.focus(); return; }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 200) { showToast(t("tQty")); quantityInput.focus(); return; }
    if (state.editingId) {
      const product = state.products.find(p => p.id === state.editingId);
      if (product) Object.assign(product, { name, price, quantity, barcode });
      showToast(t("tSaved"));
    } else {
      const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random();
      state.products.push({ id, name, price, quantity, barcode });
      showToast(t("tAdded"));
    }
    state.editingId = null;
    saveState(); render(); resetForm(); nameInput.focus();
  });

  document.querySelectorAll(".stepper-btn").forEach(btn => btn.addEventListener("click", () => {
    const current = Number(normalizeDigits(quantityInput.value)) || 1;
    quantityInput.value = String(Math.min(200, Math.max(1, current + Number(btn.dataset.step))));
  }));

  cancelEdit.addEventListener("click", resetForm);
  currencySelect.addEventListener("change", () => {
    state.currency = currencySelect.value;
    saveState(); render();
  });
  templatePicker.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-template]");
    if (!btn) return;
    state.template = btn.dataset.template;
    saveState(); renderTemplatePicker(); renderPreview();
  });
  currencyToggle.addEventListener("change", () => {
    state.showCurrency = currencyToggle.checked;
    saveState(); renderPreview();
  });
  clearAll.addEventListener("click", () => {
    if (!state.products.length) return;
    if (!confirm(t("confirmClear"))) return;
    state.products = []; saveState(); render(); resetForm(); showToast(t("tCleared"));
  });
  printButton.addEventListener("click", () => window.print());
  $("#print-button-mobile").addEventListener("click", () => window.print());

  window.I18N.onChange(() => render());

  loadState();
  currencySelect.value = state.currency;
  currencyToggle.checked = state.showCurrency;
  render();
})();
