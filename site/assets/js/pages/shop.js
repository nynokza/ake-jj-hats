/* Shop listing */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const qs = new URLSearchParams(location.search);
  const state = {
    cat: qs.get('cat') || 'all',
    kind: qs.get('kind') || 'all',
    q: qs.get('q') || '',
    sort: qs.get('sort') || 'featured'
  };

  function filtered() {
    let list = D.products.slice();
    if (state.cat !== 'all') list = list.filter(p => p.cat === state.cat);
    if (state.kind !== 'all') list = list.filter(p => p.kind === state.kind);
    if (state.q.trim()) {
      const q = state.q.trim().toLowerCase();
      list = list.filter(p => (p.name.th + ' ' + p.name.en + ' ' + p.desc.th + ' ' + p.desc.en).toLowerCase().includes(q));
    }
    if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (state.sort === 'name') list.sort((a, b) => L(a.name).localeCompare(L(b.name), A.lang()));
    else list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    return list;
  }

  function syncUrl() {
    const p = new URLSearchParams();
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.kind !== 'all') p.set('kind', state.kind);
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.sort !== 'featured') p.set('sort', state.sort);
    const s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }

  function paint() {
    const list = filtered();
    const grid = document.getElementById('shopGrid');
    const count = document.getElementById('shopCount');
    if (count) count.textContent = A.lang() === 'th' ? `พบ ${list.length} รายการ` : `${list.length} products`;
    if (grid) grid.innerHTML = list.length ? list.map(A.prodCard).join('') : `<div class="empty-state" style="grid-column:1/-1"><b>${L({ th: 'ไม่พบสินค้าที่ตรงกับเงื่อนไข', en: 'No products match your filters' })}</b>${L({ th: 'ลองเปลี่ยนหมวดหมู่ คำค้นหา หรือล้างตัวกรอง', en: 'Try another category, keyword or reset the filters.' })}<div style="margin-top:16px"><button class="btn btn-ghost btn-sm" onclick="AJHShop.reset()">${L({ th: 'ล้างตัวกรองทั้งหมด', en: 'Reset filters' })}</button></div></div>`;
  }

  window.AJHShop = {
    set(k, v) { state[k] = v; syncUrl(); if (k === 'q') paint(); else render(); },
    reset() { state.cat = 'all'; state.kind = 'all'; state.q = ''; state.sort = 'featured'; syncUrl(); render(); },
    search(v) { state.q = v; syncUrl(); paint(); }
  };

  function render() {
    const app = document.getElementById('app');
    const cats = [['all', L({ th: 'ทั้งหมด', en: 'All' })], ...D.categories.map(c => [c.id, L(c.name)])];
    const kinds = [['all', L({ th: 'ทุกประเภท', en: 'All types' })], ['ready', A.t('kind.ready')], ['custom', A.t('kind.custom')]];
    app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.shop')}</span></div>
        <h1 class="page-title">${L({ th: 'สินค้าทั้งหมด', en: 'SHOP ALL HATS' })}</h1>
        <p class="section-sub" style="margin-top:12px">${L({ th: 'หมวกพร้อมส่งและงานสั่งทำ เลือกตามหมวดหมู่หรือค้นหาด้วยชื่อสินค้า', en: 'Ready-to-ship caps and made-to-order pieces. Filter by category or search by name.' })}</p>
        <div class="shop-toolbar">
          <div class="chip-row">${cats.map(([id, label]) => `<button type="button" class="chip ${state.cat === id ? 'active' : ''}" onclick="AJHShop.set('cat','${id}')">${A.esc(label)}</button>`).join('')}</div>
          <label class="shop-search">${A.icon('search')}<input id="shopSearch" type="search" value="${A.esc(state.q)}" placeholder="${L({ th: 'ค้นหาสินค้า...', en: 'Search products...' })}" aria-label="Search"></label>
        </div>
        <div class="shop-toolbar" style="margin-top:0">
          <div class="chip-row">${kinds.map(([id, label]) => `<button type="button" class="chip ${state.kind === id ? 'active' : ''}" onclick="AJHShop.set('kind','${id}')">${A.esc(label)}</button>`).join('')}</div>
          <div style="display:flex;align-items:center;gap:10px"><span class="hint" id="shopCount"></span>
            <select class="input" aria-label="Sort" onchange="AJHShop.set('sort',this.value)">
              <option value="featured" ${state.sort === 'featured' ? 'selected' : ''}>${L({ th: 'แนะนำ', en: 'Featured' })}</option>
              <option value="price-asc" ${state.sort === 'price-asc' ? 'selected' : ''}>${L({ th: 'ราคา: น้อย → มาก', en: 'Price: low → high' })}</option>
              <option value="price-desc" ${state.sort === 'price-desc' ? 'selected' : ''}>${L({ th: 'ราคา: มาก → น้อย', en: 'Price: high → low' })}</option>
              <option value="name" ${state.sort === 'name' ? 'selected' : ''}>${L({ th: 'ชื่อสินค้า', en: 'Name' })}</option>
            </select>
          </div>
        </div>
      </div>
    </section>
    <section class="section" style="padding-top:26px;padding-bottom:80px">
      <div class="container"><div class="prod-grid" id="shopGrid"></div></div>
    </section>`;
    const inp = document.getElementById('shopSearch');
    if (inp) inp.addEventListener('input', e => AJHShop.search(e.target.value));
    paint();
  }

  A.page(render);
})();
