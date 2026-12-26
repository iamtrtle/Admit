/* เชื่อมทุกหน้าเข้าด้วยกัน: เส้นทาง เมนู ภาษา และปุ่มทั้งหมด */
const PAGES = {
  // ชื่อใน URL: [ไฟล์ที่ดูแล, id ของ section, เมนูที่ไฮไลต์]
  home: [homePage, 'page-home', ''],
  furniture: [furniturePage, 'page-furniture', 'furniture'],
  search: [furniturePage, 'page-furniture', 'furniture'],
  product: [productPage, 'page-product', 'furniture'],
  prices: [pricesPage, 'page-prices', 'compare'],
  materials: [materialsPage, 'page-materials', 'compare'],
  recommend: [recommendPage, 'page-recommend', 'recommend'],
  budget: [budgetPage, 'page-budget', ''],
  wishlist: [wishlistPage, 'page-wishlist', '']
};

const App = {
  // '#/product/kivik' -> ['product', 'kivik']
  route() {
    const [name, ...rest] = location.hash.replace(/^#\/?/, '').split('/');
    let arg = rest.join('/');
    try { arg = decodeURIComponent(arg); } catch (e) { /* ใช้ตามที่พิมพ์มา */ }
    return [Object.hasOwn(PAGES, name) ? name : 'home', arg];
  },

  // เปิดหน้าใหม่
  open() {
    const [name, arg] = this.route(), [page, section] = PAGES[name];
    $$('.page').forEach((el) => { el.hidden = el.id !== section; });
    document.body.dataset.page = name;
    this.closeMenu();
    $('#search-input').value = name === 'search' ? arg : '';
    if (page.enter) page.enter();
    this.refresh();
    scrollTo(0, 0);
  },

  // วาดหน้าปัจจุบันใหม่ เรียกทุกครั้งที่ข้อมูลหรือภาษาเปลี่ยน
  refresh() {
    const [name, arg] = this.route(), [page, , menu] = PAGES[name];
    this.translate();
    setText('#wishlist-number', Object.keys(state.wishlist).length);
    $$('[data-menu]').forEach((el) => el.classList.toggle('is-active', el.dataset.menu === menu));
    $$('[data-action="lang"]').forEach((el) => el.setAttribute('aria-pressed', el.dataset.id === state.lang));
    page.render(arg, name);
    document.title = name === 'home' ? 'Admit' : ((name === 'product' && PRODUCT_BY_ID[arg] ? t(PRODUCT_BY_ID[arg].name) : t(page.title)) + ' · Admit');
  },

  // แปลข้อความที่เขียนไว้ใน index.html  (data-t = เนื้อหา, data-t-attr = แอตทริบิวต์)
  translate() {
    document.documentElement.lang = state.lang;
    $$('[data-t]').forEach((el) => {
      el.dataset.t = el.dataset.t || el.textContent.trim().replace(/\s+/g, ' ');
      el.textContent = t(el.dataset.t);
    });
    $$('[data-t-attr]').forEach((el) => {
      const originals = (el.originals = el.originals || {});
      for (const name of el.dataset.tAttr.split(' ')) {
        originals[name] = originals[name] || el.getAttribute(name);
        el.setAttribute(name, t(originals[name]));
      }
    });
  },

  /* ---------- ป๊อปอัปเลือกหมวด ---------- */
  openMenu() {
    setHTML('#menu-list', CATEGORIES.map((c) => `
      <a class="menu-item" href="#/furniture/${c.id}"><span class="menu-item__icon">${icon(c.icon)}</span>
        <strong>${esc(t(c.name))}</strong><span class="caption">${esc(t(c.sub))}</span>
        <span class="tag">${esc(t('{n} items', { n: productsInCategory(c.id).length }))}</span></a>`).join(''));
    show('#menu', true);
    $('#menu-button').setAttribute('aria-expanded', 'true');
  },
  closeMenu() {
    show('#menu', false);
    $('#menu-button').setAttribute('aria-expanded', 'false');
  },

  actions: {
    wish: toggleWish,
    'skip-to-content'() { $('#main').focus(); },
    lang(id) { save({ lang: id }); },
    'flip-lang'() { save({ lang: state.lang === 'th' ? 'en' : 'th' }); },
    menu() { if ($('#menu').hidden) App.openMenu(); else App.closeMenu(); },
    'close-menu'() { App.closeMenu(); $('#menu-button').focus(); },
    // กดสองครั้งเพื่อยืนยัน กันลบโดยไม่ตั้งใจ
    clear() {
      const button = $('#clear-data');
      if (button.dataset.armed) {
        delete button.dataset.armed;
        button.dataset.t = 'Clear my saved data';
        clearSaved();
        App.open();
        return;
      }
      button.dataset.armed = '1';
      button.dataset.t = 'Press again to delete your budget and wishlist';
      App.translate();
      setTimeout(() => {
        if (!button.dataset.armed) return;
        delete button.dataset.armed;
        button.dataset.t = 'Clear my saved data';
        App.translate();
      }, 5000);
    }
  },

  start() {
    // ทุกปุ่มใช้ data-action  ช่องติ๊กใช้ event change แยกต่างหาก
    const run = (el) => {
      const page = PAGES[this.route()[0]][0], { action, id } = el.dataset;
      const fn = (page.actions && page.actions[action]) || this.actions[action];
      if (fn) fn(id);
    };
    document.addEventListener('click', (e) => {
      const el = e.target.closest('[data-action]');
      if (el) { if (el.type !== 'checkbox' && el.getAttribute('aria-disabled') !== 'true') run(el); }
      if (!e.target.closest('#menu, #menu-button') || e.target.closest('#menu a')) this.closeMenu();
    });
    document.addEventListener('change', (e) => { if (e.target.matches('input[type=checkbox][data-action]')) run(e.target); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#menu').hidden) this.actions['close-menu'](); });

    $$('form.search').forEach((form) => form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.elements.q.value.trim();
      if (q) location.hash = '#/search/' + encodeURIComponent(q);
    }));

    new Set(Object.values(PAGES).map(([page]) => page)).forEach((page) => page.setup && page.setup());
    onChange(() => { this.refresh(); if (!$('#menu').hidden) this.openMenu(); });
    addEventListener('hashchange', () => { this.open(); $('#main').focus({ preventScroll: true }); });
    this.open();
    Landing.start();
  }
};

App.start();
