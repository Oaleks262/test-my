/* ZhKPaper — спільні компоненти (header, footer, mobile menu, cart drawer, cart store)
   Підключати в кінці <body>. Активна сторінка: <body data-page="home|catalog|about|contact|cart|checkout|account|search">
*/
(function () {
  "use strict";

  /* ================= КОНФІГ (єдине місце для контактів) ================= */
  var CONFIG = {
    brand: "ZhKPaper",
    brandFull: "Жидачівський целюлозно-паперовий комбінат",
    slogan: "«Якщо Ви з нами — Ви запаковані!»",
    address: "вул. Фабрична, 4, м. Жидачів, Львівська обл., 81700, Україна",
    phone: "+38 (03239) 24-211",
    phoneHref: "tel:+380323924211",
    email: "office@jsc-zhk.com",
    edrpou: "00278801",
    year: new Date().getFullYear()
  };

  /* ================= КАТАЛОГ ТОВАРІВ (для кошика) ================= */
  var PRODUCTS = {
    "fluting-e": { name: "Папір для гофрування марки Е", spec: "80 г/м² · 800 мм", price: 4200, unit: "т", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCptrfY84USd6CZyDWfLdeKyGfBmOdy-g97wEcJ0oZ0q0JkfbyiL4q3hJfyDpsEQTUTdaJsSsjL7XB446DFX4rG_G_KmZ6p0i91Vl9LQN5vhAAxntpkBawG2XmdQoC5lmUmT-C0XMKnrIyiSmuxUgP-JIZKv3bur3Q-8rNezxpMlgyudewus-mjdwiE7z5FVecN2iaorU8PS2JlpFPlS8AzRjvxwlTJLKgV3YlpNo9wBvK-Zrt3lQsh9zRBRPpS7aFKxjRqdgi3" },
    "testliner-kl2": { name: "Тест-лайнер КЛ-2 (білий)", spec: "125 г/м² · 1050 мм", price: 5850, unit: "т", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAExvlIIrugfDJnPXOsjmeGpCjGtnOf87_plNX9Yx9XSS54NhtpvkFMweNHtukBbEspqLzBXooAD3AgJQOhPVYKkle34rk01ucd5cWeKwEJtXPu8KXNvWh0dT8omAvlLfVRcW831XGKtfXXwNicfUXz9pmzrx_Xxgrj4930xkrDDCt4DBE8B4Zm58tjM1QVa3HxWeVWV4WYP8ChE0zjPDuM-2zjpiF9dAb0FJ1zKeJCpaPccJn6UsDn6C_-RsQTFEHrCBvjV7Dr" },
    "wrap-v": { name: "Обгортковий папір марки В", spec: "100 г/м² · 900 мм", price: 3900, unit: "т", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0D68gCLv8N2-bK-SPhbFoB5wk_gGl0b2zYRzZmNhbtnBFYTulxSSbbWnZlPLyj9jX4MaQplaGexEmEG3Vrgu3JHxIEDcFCn6k4ggj5Darf0-DvX0uAlJP-SYsgLxl-9XDaYdSOQRyrlOxmsZa1691yFHWLA8Jc3JoUe_7u0o53lcasH2r6RqQb8vffCfcawiOLso896JGDsEJZ-9qkUaE4gR3hPPy_XyuLlwb-fj-T6fO95bGUEmvHTFAVzmq3mVhUJUkaU5g" },
    "fluting-b": { name: "Флютинг марки Б", spec: "112 г/м² · 1200 мм", price: 4650, unit: "т", img: "" },
    "bag-nm": { name: "Папір мішковий НМ", spec: "70 г/м² · 840 мм", price: 7100, unit: "т", img: "" },
    "liner-flat": { name: "Картон для плоских шарів", spec: "140 г/м² · 2100 мм", price: 6300, unit: "т", img: "" },
    "carton-box": { name: "Картон коробочний", spec: "200 г/м²", price: 5500, unit: "т", img: "https://lh3.googleusercontent.com/aida/AP1WRLsPgjz_iB3S9TPze_W_ifXkZ4HPoaSaClBnRUuSzdgffGCKdDB1S81coR760dDhcMIN0EbG8t6UqAzmkv37VV-yhjTXZnKr5wW1OxxVFvpmxyLXfN3pXUejyXuAPl58sXxDbR7sF0AoxodCwv5NTbSONLhHuoa3k7fG6ZSErRj_UamxHsv1PV76oPI9cZAnS6jimcO-sssLkye3LuzTcEm05ma3P13F8GL2TNUQOtr6o6jUGTqOiFBo" },
    "corrugated-3": { name: "Гофрокартон 3-шаровий", spec: "Профіль В, С", price: 4650, unit: "т", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCaXX2IOitN4Zcn5ZLcKwOYormtZGQ6A21v4T6jn3CKkAhJhrzqmW9HRj0167geSd_J01Wd1tbTsltDoDHG7KVuCbYszHIa01nX9Bj5in-BBfThjMJtKp7409nEQgCPreAx5mgrsEhXDDadXcN6aUUWorhDQWX5mhf49ulVINwRnA4hWUA_NtSLctSTkRN6YqPZNXcnkeuSRWDz0f2uTNN7wvS4I4cxps1rljC-A4Y2H2FvlRxY4lMhtX4uIrE0hEmSIvq248Yt" },
    "egg-tray-30": { name: "Лоток для яєць (30 шт)", spec: "В упаковці: 100 шт", price: 320, unit: "уп.", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-Csy2T1usBJRaGyaY8euGySQaTq4sHz2_2JKyiIUHQfWiKZ8LqyKh0PwbiPB0xE_RMITIrjTGR4TeOViwbAeAt8stHJ0T-LaWoOtHIp_FpUclSxcrEUo92tNb8YbPvVYxxPOWKXLfrsgWPp7KxaWea5e3ANoOUFJFUVuYSYeB3qsBqWVOxkvRVp0PueG-Jb7nCv-uONqbtds5kG_j80fnY-4hUjjzVQLOMVhDOAtRZcFVwGqWzQMk9dRC20QPFcdM2cCEXeii" }
  };

  var NAV = [
    { page: "home", href: "index.html", label: "Головна" },
    { page: "catalog", href: "catalog.html", label: "Каталог" },
    { page: "about", href: "about.html", label: "Про нас" },
    { page: "contact", href: "contact.html", label: "Контакти" }
  ];

  /* ================= КОШИК (localStorage) ================= */
  var CART_KEY = "zhk_cart";

  function readCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function writeCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateBadges();
    renderDrawerItems();
    document.dispatchEvent(new CustomEvent("zhk:cart-changed"));
  }
  function cartCount() {
    var c = readCart(), n = 0;
    for (var k in c) n += c[k];
    return n;
  }
  function cartTotal() {
    var c = readCart(), sum = 0;
    for (var k in c) if (PRODUCTS[k]) sum += PRODUCTS[k].price * c[k];
    return sum;
  }
  function fmt(n) { return n.toLocaleString("uk-UA").replace(/,/g, " ") + " грн"; }

  var Cart = {
    items: function () {
      var c = readCart(), out = [];
      for (var k in c) if (PRODUCTS[k]) out.push({ id: k, qty: c[k], product: PRODUCTS[k], sum: PRODUCTS[k].price * c[k] });
      return out;
    },
    add: function (id, qty) {
      if (!PRODUCTS[id]) return;
      var c = readCart();
      c[id] = (c[id] || 0) + (qty || 1);
      writeCart(c);
      openDrawer();
    },
    setQty: function (id, qty) {
      var c = readCart();
      if (qty <= 0) delete c[id]; else c[id] = qty;
      writeCart(c);
    },
    remove: function (id) { var c = readCart(); delete c[id]; writeCart(c); },
    clear: function () { writeCart({}); },
    count: cartCount,
    total: cartTotal,
    fmt: fmt
  };

  /* ================= HEADER ================= */
  function navLinks(page, cls, activeCls) {
    return NAV.map(function (n) {
      var active = n.page === page;
      return '<a href="' + n.href + '" class="' + (active ? activeCls : cls) + '">' + n.label + "</a>";
    }).join("");
  }

  function headerHTML(page) {
    return '' +
    '<header class="fixed top-0 w-full z-50 bg-primary shadow-md h-20">' +
      '<div class="flex justify-between items-center h-full px-gutter max-w-container-max mx-auto gap-md">' +
        '<div class="flex items-center gap-md">' +
          '<button id="zhk-burger" class="md:hidden text-on-primary p-1 -ml-2" aria-label="Меню">' +
            '<span class="material-symbols-outlined">menu</span></button>' +
          '<a href="index.html" class="font-headline-sm text-headline-sm font-bold text-on-primary">' + CONFIG.brand + '</a>' +
        '</div>' +
        '<nav class="hidden md:flex gap-lg items-center">' +
          navLinks(page,
            'font-body-md text-body-md text-on-primary opacity-80 hover:text-industrial-orange transition-colors duration-200',
            'font-body-md text-body-md text-on-primary border-b-2 border-industrial-orange pb-1') +
        '</nav>' +
        '<div class="flex items-center gap-md text-on-primary">' +
          '<form action="search.html" method="get" class="hidden lg:flex items-center bg-white/10 rounded-full px-md py-xs border border-white/20">' +
            '<span class="material-symbols-outlined text-sm">search</span>' +
            '<input name="q" type="text" placeholder="Пошук..." class="bg-transparent border-none focus:ring-0 text-sm w-32 placeholder:text-white/50 text-white"/>' +
          '</form>' +
          '<a href="search.html" class="lg:hidden hover:text-industrial-orange" aria-label="Пошук">' +
            '<span class="material-symbols-outlined">search</span></a>' +
          '<a href="account.html" class="hidden sm:inline-flex hover:text-industrial-orange" aria-label="Кабінет">' +
            '<span class="material-symbols-outlined">account_circle</span></a>' +
          '<button id="zhk-cart-btn" class="relative hover:text-industrial-orange" aria-label="Кошик">' +
            '<span class="material-symbols-outlined">shopping_cart</span>' +
            '<span data-cart-badge class="absolute -top-2 -right-2 bg-industrial-orange text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 hidden items-center justify-center rounded-full">0</span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</header>' +
    /* мобільне меню */
    '<div id="zhk-mobile-backdrop" class="fixed inset-0 bg-on-surface/50 z-[59] opacity-0 pointer-events-none transition-opacity md:hidden"></div>' +
    '<aside id="zhk-mobile-menu" class="fixed top-0 left-0 h-full w-[280px] bg-primary z-[60] flex flex-col md:hidden shadow-2xl">' +
      '<div class="flex items-center justify-between p-md border-b border-white/10">' +
        '<span class="font-headline-sm text-white font-bold">' + CONFIG.brand + '</span>' +
        '<button id="zhk-mobile-close" class="text-white p-1" aria-label="Закрити"><span class="material-symbols-outlined">close</span></button>' +
      '</div>' +
      '<nav class="flex flex-col p-md gap-xs">' +
        navLinks(page,
          'px-md py-3 rounded-lg text-white/80 hover:bg-white/10 font-label-md',
          'px-md py-3 rounded-lg text-white bg-white/10 border-l-4 border-industrial-orange font-label-md') +
        '<a href="account.html" class="px-md py-3 rounded-lg text-white/80 hover:bg-white/10 font-label-md">Особистий кабінет</a>' +
        '<a href="cart.html" class="px-md py-3 rounded-lg text-white/80 hover:bg-white/10 font-label-md">Кошик</a>' +
      '</nav>' +
      '<div class="mt-auto p-md border-t border-white/10 text-white/60 text-body-sm">' +
        '<p>' + CONFIG.phone + '</p><p>' + CONFIG.email + '</p>' +
      '</div>' +
    '</aside>';
  }

  /* ================= FOOTER ================= */
  function footerHTML() {
    return '' +
    '<footer class="bg-[#0f172a] text-white pt-xxl pb-md border-t border-white/5 mt-xxl">' +
      '<div class="max-w-container-max mx-auto px-gutter">' +
        '<div class="grid grid-cols-1 md:grid-cols-4 gap-xl mb-xl">' +
          '<div class="space-y-md">' +
            '<div class="font-headline-sm text-headline-sm font-bold">' + CONFIG.brand + '</div>' +
            '<p class="font-body-sm text-body-sm text-white/60 leading-relaxed">' + CONFIG.brandFull + ' — лідер українського ринку з виробництва паперу та картону. Якість, перевірена десятиліттями.</p>' +
            '<p class="font-label-md italic text-industrial-orange">' + CONFIG.slogan + '</p>' +
          '</div>' +
          '<div class="space-y-md">' +
            '<h4 class="font-label-md text-label-md border-b border-white/10 pb-sm uppercase tracking-wider">Компанія</h4>' +
            '<ul class="space-y-sm font-body-sm text-body-sm text-white/70">' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="about.html">Про комбінат</a></li>' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="about.html#history">Історія</a></li>' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="contact.html">Контакти</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="space-y-md">' +
            '<h4 class="font-label-md text-label-md border-b border-white/10 pb-sm uppercase tracking-wider">Продукція</h4>' +
            '<ul class="space-y-sm font-body-sm text-body-sm text-white/70">' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="catalog.html">Папір для гофрування</a></li>' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="catalog.html">Картон</a></li>' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="catalog.html">Гофропродукція</a></li>' +
              '<li><a class="hover:text-industrial-orange transition-colors" href="catalog.html">Лотки для яєць</a></li>' +
            '</ul>' +
          '</div>' +
          '<div class="space-y-md">' +
            '<h4 class="font-label-md text-label-md border-b border-white/10 pb-sm uppercase tracking-wider">Контакти</h4>' +
            '<ul class="space-y-sm font-body-sm text-body-sm text-white/70">' +
              '<li class="flex gap-sm"><span class="material-symbols-outlined text-industrial-orange">location_on</span><span>' + CONFIG.address + '</span></li>' +
              '<li class="flex gap-sm"><span class="material-symbols-outlined text-industrial-orange">call</span><a class="hover:text-industrial-orange" href="' + CONFIG.phoneHref + '">' + CONFIG.phone + '</a></li>' +
              '<li class="flex gap-sm"><span class="material-symbols-outlined text-industrial-orange">mail</span><a class="hover:text-industrial-orange" href="mailto:' + CONFIG.email + '">' + CONFIG.email + '</a></li>' +
              '<li class="flex gap-sm text-white/50"><span class="material-symbols-outlined text-industrial-orange">receipt_long</span><span>ЄДРПОУ: ' + CONFIG.edrpou + '</span></li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="border-t border-white/10 pt-md flex flex-col md:flex-row justify-between items-center gap-md">' +
          '<p class="font-body-sm text-body-sm text-white/40">© ' + CONFIG.year + ' ' + CONFIG.brandFull + '. Всі права захищені.</p>' +
          '<div class="flex flex-wrap justify-center gap-lg font-body-sm text-white/40">' +
            '<a class="hover:text-white/70 transition-colors" href="#">Політика конфіденційності</a>' +
            '<a class="hover:text-white/70 transition-colors" href="#">Умови надання послуг</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</footer>';
  }

  /* ================= КОШИК-DRAWER ================= */
  function drawerHTML() {
    return '' +
    '<div id="zhk-cart-backdrop" class="fixed inset-0 bg-on-surface/50 z-[70]"></div>' +
    '<aside id="zhk-cart-drawer" class="fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-[71] shadow-[-12px_0_24px_rgba(30,58,95,0.15)] flex flex-col">' +
      '<header class="bg-primary-container p-md flex items-center justify-between">' +
        '<h2 class="font-headline-sm text-white" id="zhk-drawer-title">Ваш кошик</h2>' +
        '<button id="zhk-cart-close" class="p-xs hover:bg-white/10 rounded transition-colors text-white" aria-label="Закрити">' +
          '<span class="material-symbols-outlined">close</span></button>' +
      '</header>' +
      '<div id="zhk-drawer-items" class="flex-1 overflow-y-auto custom-scrollbar p-md space-y-md"></div>' +
      '<div class="p-md bg-surface-container-lowest shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">' +
        '<div class="flex items-center justify-between mb-lg">' +
          '<span class="font-body-lg text-primary">Разом</span>' +
          '<span class="font-headline-md text-primary-container" data-cart-total>0 грн</span>' +
        '</div>' +
        '<div class="space-y-sm">' +
          '<a href="checkout.html" class="w-full bg-industrial-orange text-white py-4 rounded-lg font-label-md flex items-center justify-center gap-sm hover:brightness-110 transition-all">Оформити замовлення<span class="material-symbols-outlined">arrow_forward</span></a>' +
          '<button id="zhk-cart-continue" class="w-full border-2 border-primary-container text-primary-container py-3 rounded-lg font-label-md hover:bg-primary-container/5 transition-all">Продовжити покупки</button>' +
        '</div>' +
        '<div class="mt-md flex items-center justify-center gap-2 text-secondary/80">' +
          '<span class="material-symbols-outlined text-[18px] icon-fill">lock</span>' +
          '<span class="font-label-sm font-medium uppercase tracking-widest">Безпечна оплата</span>' +
        '</div>' +
      '</div>' +
    '</aside>';
  }

  function drawerItemHTML(item) {
    var p = item.product;
    var img = p.img
      ? '<img alt="' + p.name + '" class="w-full h-full object-cover" src="' + p.img + '"/>'
      : '<div class="w-full h-full flex items-center justify-center text-outline"><span class="material-symbols-outlined">inventory_2</span></div>';
    return '' +
    '<div class="flex gap-md pb-md border-b border-outline-variant" data-cart-item="' + item.id + '">' +
      '<div class="w-[60px] h-[60px] flex-shrink-0 bg-surface-container rounded overflow-hidden">' + img + '</div>' +
      '<div class="flex-1 min-w-0">' +
        '<h3 class="font-label-md text-primary truncate">' + p.name + '</h3>' +
        '<p class="font-body-sm text-outline mb-sm">' + p.spec + '</p>' +
        '<div class="flex items-center justify-between">' +
          '<div class="flex items-center border border-outline-variant rounded-lg">' +
            '<button class="px-sm py-1 hover:bg-surface-container" data-qty-minus aria-label="Менше"><span class="material-symbols-outlined text-sm">remove</span></button>' +
            '<span class="px-md font-label-md">' + item.qty + '</span>' +
            '<button class="px-sm py-1 hover:bg-surface-container" data-qty-plus aria-label="Більше"><span class="material-symbols-outlined text-sm">add</span></button>' +
          '</div>' +
          '<span class="font-headline-sm text-primary-container text-[18px]">' + fmt(item.sum) + '</span>' +
        '</div>' +
      '</div>' +
      '<button class="text-outline hover:text-error transition-colors self-start" data-remove aria-label="Видалити"><span class="material-symbols-outlined">delete</span></button>' +
    '</div>';
  }

  function renderDrawerItems() {
    var box = document.getElementById("zhk-drawer-items");
    if (!box) return;
    var items = Cart.items();
    var title = document.getElementById("zhk-drawer-title");
    if (title) title.textContent = items.length ? "Ваш кошик (" + cartCount() + ")" : "Ваш кошик";
    if (!items.length) {
      box.innerHTML = '<div class="h-full flex flex-col items-center justify-center text-center gap-md py-xl">' +
        '<span class="material-symbols-outlined text-[64px] text-outline-variant">shopping_cart</span>' +
        '<p class="text-on-surface-variant font-body-md">Кошик порожній.</p>' +
        '<a href="catalog.html" class="text-industrial-orange font-label-md hover:underline">Перейти до каталогу</a></div>';
    } else {
      box.innerHTML = items.map(drawerItemHTML).join("");
    }
    document.querySelectorAll("[data-cart-total]").forEach(function (el) { el.textContent = fmt(cartTotal()); });
  }

  function updateBadges() {
    var n = cartCount();
    document.querySelectorAll("[data-cart-badge]").forEach(function (b) {
      b.textContent = n;
      b.classList.toggle("hidden", n === 0);
      b.classList.toggle("flex", n > 0);
    });
  }

  function openDrawer() {
    var d = document.getElementById("zhk-cart-drawer"), b = document.getElementById("zhk-cart-backdrop");
    if (d && b) { renderDrawerItems(); d.classList.add("open"); b.classList.add("open"); document.body.style.overflow = "hidden"; }
  }
  function closeDrawer() {
    var d = document.getElementById("zhk-cart-drawer"), b = document.getElementById("zhk-cart-backdrop");
    if (d && b) { d.classList.remove("open"); b.classList.remove("open"); document.body.style.overflow = ""; }
  }

  /* ================= МОНТУВАННЯ ================= */
  function mount() {
    var page = document.body.getAttribute("data-page") || "";

    var h = document.getElementById("site-header");
    if (h) h.outerHTML = headerHTML(page);
    var f = document.getElementById("site-footer");
    if (f) f.outerHTML = footerHTML();
    document.body.insertAdjacentHTML("beforeend", drawerHTML());

    /* мобільне меню */
    var mm = document.getElementById("zhk-mobile-menu"),
        mb = document.getElementById("zhk-mobile-backdrop");
    function openMenu() { mm.classList.add("open"); mb.classList.remove("opacity-0", "pointer-events-none"); }
    function closeMenu() { mm.classList.remove("open"); mb.classList.add("opacity-0", "pointer-events-none"); }
    var burger = document.getElementById("zhk-burger");
    if (burger) burger.addEventListener("click", openMenu);
    var mClose = document.getElementById("zhk-mobile-close");
    if (mClose) mClose.addEventListener("click", closeMenu);
    if (mb) mb.addEventListener("click", closeMenu);

    /* кошик */
    var cb = document.getElementById("zhk-cart-btn");
    if (cb) cb.addEventListener("click", function () {
      if (page === "cart" || page === "checkout") { window.location.href = "cart.html"; return; }
      openDrawer();
    });
    var cc = document.getElementById("zhk-cart-close");
    if (cc) cc.addEventListener("click", closeDrawer);
    var cbk = document.getElementById("zhk-cart-backdrop");
    if (cbk) cbk.addEventListener("click", closeDrawer);
    var cont = document.getElementById("zhk-cart-continue");
    if (cont) cont.addEventListener("click", closeDrawer);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeDrawer(); closeMenu(); } });

    /* кнопки "До кошика": <button data-add="fluting-e"> */
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-add]");
      if (btn) { e.preventDefault(); Cart.add(btn.getAttribute("data-add"), 1); return; }
      var row = e.target.closest("[data-cart-item]");
      if (row) {
        var id = row.getAttribute("data-cart-item");
        var qty = (readCart()[id] || 0);
        if (e.target.closest("[data-qty-plus]")) Cart.setQty(id, qty + 1);
        else if (e.target.closest("[data-qty-minus]")) Cart.setQty(id, qty - 1);
        else if (e.target.closest("[data-remove]")) Cart.remove(id);
      }
    });

    updateBadges();
    renderDrawerItems();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  /* публічний API */
  window.ZHK = { config: CONFIG, products: PRODUCTS, cart: Cart, fmt: fmt, openCart: openDrawer };
})();
