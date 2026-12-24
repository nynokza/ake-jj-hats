/* Portfolio gallery with lightbox */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const state = { filter: 'all' };
  const FILTERS = [['all', { th: 'ทั้งหมด', en: 'All work' }], ['logo', { th: 'ปักโลโก้', en: 'Logo embroidery' }], ['custom', { th: 'งานสั่งทำ', en: 'Custom' }], ['wholesale', { th: 'ขายส่ง', en: 'Wholesale' }]];

  window.AJHPortfolio = {
    set(v) { state.filter = v; render(); },
    open(id) {
      const it = D.portfolio.find(x => x.id === id); if (!it) return false;
      const p = A.product(it.productId);
      A.modal(`<div class="modal-folio">
        <div class="art" style="background:${p.art.backdrop}">${A.hat(p.art)}</div>
        <div class="txt">
          <span class="badge soft">${A.esc(L(it.tag))}</span>
          <h3>${A.esc(L(it.title))}</h3>
          <p>${A.esc(L(it.blurb))}</p>
          <p style="margin-top:14px;font-size:13px;color:var(--muted)">${L({ th: 'สนใจงานสไตล์นี้? ส่งข้อความหรือโลโก้ของคุณมาให้ทีมงานประเมินได้เลย', en: 'Like this style? Send your text or logo and our team will assess it for you.' })}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:20px">
            <a class="btn btn-sm" href="custom-order.html">${L({ th: 'สั่งทำแบบนี้', en: 'Order something like this' })} ${A.icon('arrow')}</a>
            <a class="btn btn-ghost btn-sm" href="product.html?id=${p.id}">${L({ th: 'ดูสินค้าที่เกี่ยวข้อง', en: 'View related product' })}</a>
          </div>
        </div>
      </div>`);
      return false;
    }
  };

  function render() {
    const app = document.getElementById('app');
    const list = D.portfolio.filter(it => state.filter === 'all' || it.filter === state.filter);
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.portfolio')}</span></div>
      <h1 class="page-title">${L({ th: 'ผลงานของเรา', en: 'OUR WORK' })}</h1>
      <p class="section-sub" style="margin-top:12px;max-width:640px">${L({ th: 'ตัวอย่างงานปักโลโก้ งาน personalised และออเดอร์ขายส่งที่เราตั้งใจทำ คลิกที่ผลงานเพื่อดูรายละเอียด', en: 'A selection of logo embroidery, personalised pieces and wholesale runs. Click any piece for details.' })}</p>
      <div class="shop-toolbar" style="margin:24px 0 6px"><div class="chip-row">${FILTERS.map(([id, label]) => `<button type="button" class="chip ${state.filter === id ? 'active' : ''}" onclick="AJHPortfolio.set('${id}')">${A.esc(L(label))}</button>`).join('')}</div></div>
    </div></section>
    <section class="section" style="padding-top:26px;padding-bottom:84px">
      <div class="container"><div class="folio-grid">${list.map(it => {
        const p = A.product(it.productId);
        return `<a class="folio-card" href="#${it.id}" onclick="return AJHPortfolio.open('${it.id}')" style="background:${p.art.backdrop}">
          <span class="folio-top badge white">${A.esc(L(it.tag))}</span>
          ${A.hat(p.art)}
          <span class="folio-info"><span><b>${A.esc(L(it.title))}</b><small>${A.esc(L(it.tag))}</small></span><span class="go">${A.icon('arrowUp')}</span></span>
        </a>`;
      }).join('')}</div></div>
    </section>`;
  }

  A.page(function () {
    render();
    const id = decodeURIComponent((location.hash || '').replace('#', ''));
    if (id) setTimeout(() => AJHPortfolio.open(id), 60);
  });
})();
