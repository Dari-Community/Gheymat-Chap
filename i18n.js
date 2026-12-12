/* قیمت‌چاپ — ترجمه‌ها (دری و پښتو) */
(() => {
  "use strict";
  const STRINGS = {
    prs: {
      htmlLang: "prs", numberLocale: "fa-AF",
      title: "قیمت‌چاپ | برچسب قیمت، آماده چاپ",
      skip: "رفتن به فورم",
      appName: "قیمت‌چاپ", tagline: "برچسب قیمت، آماده چاپ.",
      offline: "آفلاین", install: "نصب برنامه",
      bannerTitle: "قیمت‌چاپ را روی دستگاه خود نصب کنید",
      bannerCopy: "باز شدن سریع از صفحهٔ اصلی و کار کامل بدون انترنت.",
      heroStart: "شروع ساخت برچسب", heroInstall: "نصب رایگان برنامه",
      dismiss: "بستن", themeToggle: "تغییر حالت روشن و تاریک",
      iosTitle: "نصب روی آیفون", iosSteps: "دکمهٔ «اشتراک‌گذاری» را بزنید و سپس «Add to Home Screen» را انتخاب کنید.", gotIt: "فهمیدم",
      eyebrow: "ابزار رایگان برای دکان‌ها",
      heroTitle1: "برچسب قیمت کالاهایت را", heroTitle2: "به‌سادگی آماده چاپ کن.",
      heroCopy: "کالاها را اضافه کن، پیش‌نمایش بگیر و برچسب‌ها را روی کاغذ A4 چاپ کن.",
      chipFree: "رایگان، بدون ثبت‌نام", chipOffline: "بدون انترنت کار می‌کند", chipBarcode: "با بارکد",
      sampleName: "چای سبز", sampleName2: "برنج",
      addTitle: "افزودن کالا", editTitle: "ویرایش کالا", addHint: "معلومات کالا را وارد کنید.",
      nameLabel: "نام کالا", namePh: "مثلاً روغن خوراکی",
      priceLabel: "قیمت",
      barcodeLabel: "بارکد کالا (اختیاری)", barcodePh: "مثلاً 6261234567890",
      qtyLabel: "شمار برچسب‌ها", currencyLabel: "واحد پول",
      cur_AFN: "افغانی", cur_USD: "دالر", cur_IRR: "تومان",
      addButton: "افزودن کالا", saveButton: "ذخیره تغییرات", cancelEdit: "لغو تغییرات",
      listTitle: "کالاها",
      emptyTitle: "هنوز کالایی اضافه نشده است", emptyHint: "نخستین کالا را از فورم بالا اضافه کنید.",
      clearAll: "حذف همه کالاها",
      previewTitle: "پیش‌نمایش برچسب‌های قیمت",
      previewMetaEmpty: "برچسب‌ها در صفحه A4 تنظیم می‌شوند.",
      previewMeta: "{n} برچسب · در صفحه A4 تنظیم می‌شوند.",
      print: "چاپ برچسب‌ها",
      templateLabel: "طرح برچسب",
      tpl_brand: "رنگی", tpl_classic: "ساده", tpl_amber: "زعفرانی", tpl_dark: "سیاه", tpl_soft: "مینیمال",
      showCurrency: "نمایش واحد پول",
      sizeNote: "اندازه: ۶۰ × ۴۰ میلی‌متر",
      previewEmptyTitle: "پیش‌نمایش برچسب‌ها در این‌جا نمایش داده می‌شود",
      previewEmptyHint: "پس از افزودن کالا، برچسب‌های آن در این‌جا نمایش داده می‌شوند.",
      printHint: "برای چاپ با اندازه درست، مقیاس چاپ را روی ۱۰۰٪ تنظیم کنید.",
      madeBy: "یک پروژهٔ متن‌باز از", community: "دری کامیونیتی",
      footer1: "قیمت‌چاپ · رایگان و بدون نیاز به ثبت‌نام",
      footer2: "معلومات فقط در مرورگر شما ذخیره می‌شود.",
      labelsCount: "{n} برچسب",
      edit: "ویرایش", remove: "حذف",
      tSaveFailed: "معلومات در مرورگر ذخیره نشد.",
      tPreviewLimit: "پیش‌نمایش حداکثر ۵۰۰ برچسب را نشان می‌دهد؛ اما همه برچسب‌ها چاپ می‌شوند.",
      tDeleted: "کالا حذف شد.",
      tBarcode: "بارکد باید شامل حروف و اعداد انگلیسی باشد.",
      tName: "لطفاً نام کالا را وارد کنید.",
      tPrice: "لطفاً قیمت درست وارد کنید.",
      tQty: "شمار برچسب‌ها باید بین ۱ تا ۲۰۰ باشد.",
      tSaved: "تغییرات ذخیره شد.",
      tAdded: "کالا اضافه شد.",
      confirmClear: "آیا می‌خواهید همه کالاها و برچسب‌ها حذف شوند؟",
      tCleared: "فهرست کالاها حذف شد."
    },
    ps: {
      htmlLang: "ps", numberLocale: "fa-AF",
      title: "قیمت‌چاپ | د بیې لیبل، د چاپ لپاره چمتو",
      skip: "فورمې ته ورشئ",
      appName: "قیمت‌چاپ", tagline: "د بیې لیبل، د چاپ لپاره چمتو.",
      offline: "آفلاین", install: "اپ نصب کړئ",
      bannerTitle: "قیمت‌چاپ په خپله وسیله کې نصب کړئ",
      bannerCopy: "له کور پاڼې ژر پرانیستل کېږي او پرته له انټرنېټه بشپړ کار کوي.",
      heroStart: "د لیبل جوړول پیل کړئ", heroInstall: "اپ وړیا نصب کړئ",
      dismiss: "بندول", themeToggle: "د رڼا او تیاره حالت بدلول",
      iosTitle: "په آیفون کې نصب", iosSteps: "د «شریکول» تڼۍ کېکاږئ او بیا «Add to Home Screen» وټاکئ.", gotIt: "پوه شوم",
      eyebrow: "د دوکانونو لپاره وړیا وسیله",
      heroTitle1: "د خپلو توکو د بیې لیبلونه", heroTitle2: "په اسانۍ سره چاپ ته چمتو کړه.",
      heroCopy: "توکي ور اضافه کړه، مخکتنه یې وګوره او لیبلونه په A4 کاغذ چاپ کړه.",
      chipFree: "وړیا، پرته له نوم لیکنې", chipOffline: "پرته له انټرنېټه کار کوي", chipBarcode: "له بارکوډ سره",
      sampleName: "شنه چای", sampleName2: "وريجې",
      addTitle: "توکی اضافه کړئ", editTitle: "توکی سم کړئ", addHint: "د توکي معلومات ولیکئ.",
      nameLabel: "د توکي نوم", namePh: "لکه خوراکي غوړي",
      priceLabel: "بیه",
      barcodeLabel: "د توکي بارکوډ (اختیاري)", barcodePh: "لکه 6261234567890",
      qtyLabel: "د لیبلونو شمېر", currencyLabel: "د پیسو واحد",
      cur_AFN: "افغانۍ", cur_USD: "ډالر", cur_IRR: "تومان",
      addButton: "توکی اضافه کړئ", saveButton: "بدلونونه خوندي کړئ", cancelEdit: "بدلونونه لغوه کړئ",
      listTitle: "توکي",
      emptyTitle: "تر اوسه کوم توکی نه دی اضافه شوی", emptyHint: "لومړی توکی له پورته فورمې اضافه کړئ.",
      clearAll: "ټول توکي ړنګ کړئ",
      previewTitle: "د بیې لیبلونو مخکتنه",
      previewMetaEmpty: "لیبلونه په A4 پاڼه برابرېږي.",
      previewMeta: "{n} لیبل · په A4 پاڼه برابرېږي.",
      print: "لیبلونه چاپ کړئ",
      templateLabel: "د لیبل ډیزاین",
      tpl_brand: "رنګین", tpl_classic: "ساده", tpl_amber: "زعفراني", tpl_dark: "تور", tpl_soft: "مینیمال",
      showCurrency: "د پیسو واحد ښکاره کړئ",
      sizeNote: "اندازه: ۶۰ × ۴۰ ملي‌متره",
      previewEmptyTitle: "د لیبلونو مخکتنه دلته ښکاري",
      previewEmptyHint: "د توکي له اضافه کولو وروسته یې لیبلونه دلته ښکاري.",
      printHint: "د سمې اندازې د چاپ لپاره، د چاپ کچه ۱۰۰٪ ته واړوئ.",
      madeBy: "یوه پرانیستې سرچینه پروژه د", community: "دري کمیونټي",
      footer1: "قیمت‌چاپ · وړیا او پرته له نوم لیکنې",
      footer2: "معلومات یوازې ستاسو په براوزر کې ساتل کېږي.",
      labelsCount: "{n} لیبل",
      edit: "سمول", remove: "ړنګول",
      tSaveFailed: "معلومات په براوزر کې خوندي نه شول.",
      tPreviewLimit: "مخکتنه تر ۵۰۰ لیبلونو پورې ښيي؛ خو ټول لیبلونه چاپ کېږي.",
      tDeleted: "توکی ړنګ شو.",
      tBarcode: "بارکوډ باید انګلیسي توري او عددونه ولري.",
      tName: "مهرباني وکړئ د توکي نوم ولیکئ.",
      tPrice: "مهرباني وکړئ سمه بیه ولیکئ.",
      tQty: "د لیبلونو شمېر باید له ۱ تر ۲۰۰ پورې وي.",
      tSaved: "بدلونونه خوندي شول.",
      tAdded: "توکی اضافه شو.",
      confirmClear: "ایا غواړئ ټول توکي او لیبلونه ړنګ شي؟",
      tCleared: "د توکو لېست ړنګ شو."
    }
  };

  const LANG_KEY = "gheymat-chap-lang";
  let current = "prs";
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && STRINGS[saved]) current = saved;
    else if ((navigator.language || "").toLowerCase().startsWith("ps")) current = "ps";
  } catch (_) {}

  const listeners = [];

  function t(key, vars) {
    let s = (STRINGS[current] && STRINGS[current][key]) ?? STRINGS.prs[key] ?? key;
    if (vars) for (const k in vars) s = s.replace(`{${k}}`, vars[k]);
    return s;
  }

  function apply() {
    document.documentElement.lang = t("htmlLang");
    document.documentElement.dir = "rtl";
    document.title = t("title");
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
    document.querySelectorAll("[data-lang]").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.lang === current)));
  }

  function setLang(lang) {
    if (!STRINGS[lang] || lang === current) return;
    current = lang;
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    apply();
    listeners.forEach(fn => fn(lang));
  }

  document.querySelectorAll("[data-lang]").forEach(btn => btn.addEventListener("click", () => setLang(btn.dataset.lang)));

  window.I18N = {
    t, apply, setLang,
    get lang() { return current; },
    onChange(fn) { listeners.push(fn); },
    formatNumber(n) {
      try { return new Intl.NumberFormat(t("numberLocale")).format(n); }
      catch (_) { return new Intl.NumberFormat("fa-IR").format(n); }
    }
  };
  apply();
})();
