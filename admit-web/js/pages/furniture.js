/* A2 เลือกดูตามหมวด และหน้าผลการค้นหา (#/search/คำค้น) */
const furniturePage = {
  title: 'Furniture',
  filters: null,

  enter() {
    this.filters = { min: '', max: '', hidden: new Set(), sort: 'low', page: 0 };
    $('#filter-min').value = '';
    $('#filter-max').value = '';
    $('#filter-sort').value = 'low';
  },

  search(query) {
    // ตัด s ท้ายคำอังกฤษ เพื่อให้ "sofas" เจอ "sofa"
    const words = query.toLowerCase().split(/\s+/).filter(Boolean).map((w) => w.replace(/([a-z]{3})s$/, '$1'));
    const matches = (facts) => {
      const text = facts.concat(facts.map((f) => TH[f] || '')).join(' ').toLowerCase();
      return words.length > 0 && words.every((w) => text.includes(w));
    };
    return {
      products: PRODUCTS.filter((p) => matches([p.name, p.size, ...p.material.split(', '), p.material, STORES[p.store].full,
        CATEGORIES.find((c) => c.id === p.category).name, p.type ? TYPES[p.type] : ''])),
      materials: MATERIALS.filter((m) => matches([m.name]))
    };
  },

  render(arg, route) {
    const f = this.filters, searching = route === 'search';
    const category = searching ? null : CATEGORIES.find((c) => c.id === arg) || CATEGORIES[0];
    const found = searching ? this.search(arg) : { products: productsInCategory(category.id), materials: [] };
    const pool = found.products;
    const heading = searching ? t('Results for “{q}”', { q: arg }) : t(category.name);

    setText('#furniture-title', heading);
    setText('#furniture-crumb', heading);

    setHTML('#category-tabs', CATEGORIES.map((c) => `
      <a class="category-tab" href="#/furniture/${c.id}" ${c === category ? 'aria-current="page"' : ''}>${icon(c.icon)}<span>${esc(t(c.name))}</span></a>`).join(''));

    setHTML('#filter-stores', [...new Set(pool.map((p) => p.store))].map((s) => `
      <label class="check"><input type="checkbox" data-action="filter-store" data-id="${s}" ${f.hidden.has(s) ? '' : 'checked'}>
        ${STORES[s].full} · ${pool.filter((p) => p.store === s).length}</label>`).join(''));

    const min = digits(f.min), max = digits(f.max);
    const list = pool.filter((p) => !f.hidden.has(p.store) && p.price >= min && (!max || p.price <= max))
      .sort((a, b) => (f.sort === 'low' ? a.price - b.price : b.price - a.price));

    const stores = new Set(list.map((p) => p.store)).size;
    const count = list.length === 1 ? '1 item from 1 store' : stores === 1 ? '{n} items from 1 store' : '{n} items from {s} stores';
    setText('#furniture-count', t(count, { n: list.length, s: stores }));

    const pages = Math.ceil(list.length / CONFIG.itemsPerPage);
    const page = Math.min(f.page, Math.max(0, pages - 1));
    const start = page * CONFIG.itemsPerPage;
    setHTML('#furniture-list', list.slice(start, start + CONFIG.itemsPerPage)
      .map((p) => productCard(p, { facts: tFacts(p.size + ' · ' + p.material), withStore: true })).join(''));
    show('#furniture-none', list.length === 0);

    setHTML('#furniture-pages', pages > 1 ? Array.from({ length: pages }, (_, i) => `
      <button type="button" class="page-number" data-action="page" data-id="${i}" aria-label="${esc(t('Page {n}', { n: i + 1 }))}"
        ${i === page ? 'aria-current="page"' : ''}>${i + 1}</button>`).join('') : '');
    show('#furniture-compare', !!category && category.id === 'living');

    show('#search-materials', found.materials.length > 0);
    setHTML('#search-materials-list', found.materials.map((m) =>
      `<a class="pill" href="#/materials/${m.groups[0]}">${esc(t(m.name))}</a>`).join(''));
  },

  actions: {
    page(id) { furniturePage.filters.page = Number(id); App.refresh(); $('#furniture-title').scrollIntoView({ block: 'nearest' }); },
    'filter-store'(id) {
      const { hidden } = furniturePage.filters;
      if (hidden.has(id)) hidden.delete(id); else hidden.add(id);
      furniturePage.filters.page = 0;
      App.refresh();
    },
    'clear-filters'() { furniturePage.enter(); App.refresh(); }
  },

  setup() {
    const bind = (selector, event, key) => $(selector).addEventListener(event, (e) => {
      this.filters[key] = e.target.value;
      this.filters.page = 0;
      App.refresh();
    });
    bind('#filter-min', 'input', 'min');
    bind('#filter-max', 'input', 'max');
    bind('#filter-sort', 'change', 'sort');
  }
};
