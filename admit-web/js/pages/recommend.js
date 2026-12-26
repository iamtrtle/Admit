/* A6 แนะนำวัสดุและสินค้าตามพื้นที่ใช้งาน */
const recommendPage = {
  title: 'Recommended',

  render(arg) {
    const place = PLACES.find((p) => p.id === arg) || PLACES.find((p) => p.id === 'balcony');
    const kind = t(place.id === 'balcony' ? 'Outdoor' : 'Indoor');

    setHTML('#place-list', PLACES.map((p) => `
      <a class="place" href="#/recommend/${p.id}" ${p === place ? 'aria-current="page"' : ''}><strong>${esc(t(p.name))}</strong><span class="caption">${esc(t(p.sub))}</span></a>`).join(''));

    setText('#place-kind', kind);
    setText('#place-name', t(place.name));
    setText('#place-why', t(place.why));
    setText('#place-avoid', t(place.avoid));
    setText('#place-heading', t(place.heading));
    $('#place-all').href = '#/furniture/' + place.category;

    setHTML('#place-materials', place.mats.map(([id, why]) => {
      const m = MATERIAL_BY_ID[id];
      return `<article class="card place-material"><img src="${m.img}" alt="" loading="lazy">
        <div><h3>${esc(t(m.name))}</h3><p>${esc(t(why))}</p><a href="#/materials/${m.groups[0]}">${esc(t('See pros and cons →'))}</a></div></article>`;
    }).join(''));
    setHTML('#place-products', place.products.map((id) => PRODUCT_BY_ID[id])
      .map((p) => productCard(p, { facts: tFacts(p.material) + ' · ' + p.store, badge: kind })).join(''));
  }
};
