/* A1 หน้าหลัก + ป๊อปอัปเลือกหมวด + เตือนเมื่อเกินงบ */
const homePage = {
  title: 'Home',
  slide: 0,

  render() {
    const m = summary();
    show('#home-alert', m.over);
    if (m.over) {
      setText('#home-alert-gap', t('Over budget by {gap}', { gap: baht(m.gap) }));
      setText('#home-alert-text', t('Your wishlist totals {total} against a budget of {budget}', { total: baht(m.total), budget: baht(m.budget) }));
    }

    const b = BANNERS[this.slide], p = PRODUCT_BY_ID[b.product];
    $('#banner').style.background = b.color;
    setHTML('#banner', `
      <div class="banner__text">
        <span class="badge badge--white">${esc(t('Store promotion'))} · ${p.store}</span>
        <h2 class="banner__title">${esc(t(p.name))}</h2>
        <span class="banner__line">${esc(t(b.line))}</span>
        <div class="banner__buy">
          <span class="price price--large">${baht(p.price)}</span><s class="caption">${baht(b.was)}</s>
          <a class="button button--small" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(t('View at {store} ↗', { store: p.store }))}</a>
        </div>
      </div>
      <img class="banner__photo" src="${p.img}" alt="">
      <div class="banner__dots">${BANNERS.map((_, i) => `<button type="button" class="dot" data-action="banner" data-id="${i}"
        aria-label="${esc(t('Banner'))} ${i + 1}" aria-current="${i === this.slide}"><span></span></button>`).join('')}</div>`);

    setHTML('#home-products', CONFIG.homeProducts.map((id) => PRODUCT_BY_ID[id])
      .map((x) => productCard(x, { facts: tFacts(x.size) + ' · ' + x.store })).join(''));
  },

  actions: {
    banner(id) { homePage.slide = Number(id); homePage.render(); }
  }
};
