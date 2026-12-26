/* A5 เทียบวัสดุ: ข้อดี ข้อเสีย วิธีดูแล ใช้ในร่มหรือกลางแจ้ง */
const materialsPage = {
  title: 'Compare materials',
  added: [],

  enter() { this.added = []; },

  render(arg) {
    const group = MATERIAL_GROUPS[arg] ? arg : 'up';
    const base = MATERIALS.filter((m) => m.groups.includes(group));
    const list = [...base, ...this.added.map((id) => MATERIAL_BY_ID[id])];

    setHTML('#material-groups', Object.entries(MATERIAL_GROUPS).map(([id, name]) =>
      `<a class="pill" href="#/materials/${id}" ${id === group ? 'aria-current="page"' : ''}>${esc(t(name))}</a>`).join(''));
    setHTML('#material-add', `<option value="">${esc(t('+ Add a material to compare'))}</option>` +
      MATERIALS.filter((m) => !list.includes(m)).map((m) => `<option value="${m.id}">${esc(t(m.name))}</option>`).join(''));

    const use = (ok, label) => `<span class="badge ${ok ? 'badge--green' : 'badge--muted'}">${ok ? '✓' : '✕'} ${esc(t(label))}</span>`;
    const points = (items) => `<ul>${items.map((x) => `<li>${esc(t(x))}</li>`).join('')}</ul>`;
    setHTML('#material-list', list.map((m) => `
      <article class="card material-card">
        <img class="material-card__photo" src="${m.img}" alt="" loading="lazy">
        ${this.added.includes(m.id) ? `<button type="button" class="round material-card__remove" data-action="drop-material" data-id="${m.id}" aria-label="${esc(t('Remove {m}', { m: t(m.name) }))}">✕</button>` : ''}
        <div class="material-card__body">
          <span class="caption">${esc(t(m.photo))}</span>
          <div class="split"><h2 class="heading-medium">${esc(t(m.name))}</h2><span class="caption">${esc(t(m.level))}</span></div>
          <div class="badges">${use(m.indoor, 'Indoor')}${use(m.outdoor, 'Outdoor')}</div>
          <div><h3 class="is-good">${esc(t('Pros'))}</h3>${points(m.pros)}</div>
          <div><h3 class="is-bad">${esc(t('Cons'))}</h3>${points(m.cons)}</div>
          <div class="care"><h3>${esc(t('Care'))}</h3>${m.care.map((x) => `<p>${esc(t(x))}</p>`).join('')}</div>
          <span class="caption">${esc(t(m.example))}</span>
          ${m.search ? `<a href="#/search/${encodeURIComponent(m.search)}">${esc(t('See products in this material →'))}</a>` : ''}
        </div>
      </article>`).join(''));
  },

  actions: {
    'drop-material'(id) { materialsPage.added = materialsPage.added.filter((x) => x !== id); App.refresh(); $('#material-add').focus(); }
  },

  setup() {
    $('#material-add').addEventListener('change', (e) => { if (e.target.value) { this.added.push(e.target.value); App.refresh(); } });
  }
};
