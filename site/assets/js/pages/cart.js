/* Cart page */
(function () {
  'use strict';
  const L = o => A.loc(o);

  window.AJHCart = {
    step(idx, d) { const items = A.cart.all(); if (!items[idx]) return; A.cart.setQty(idx, items[idx].qty + d); render(); },
    set(idx, v) { A.cart.setQty(idx, v); render(); },
    remove(idx) { A.cart.remove(idx); },
    clear() { if (confirm(L({ th: 'ล้างตะกร้าทั้งหมด?', en: 'Clear the whole cart?' }))) { A.cart.clear(); render(); } }
  };

  function render() {
    const app = document.getElementById('app');
    const c = A.cart.details();
    const s = A.settings();
    let itemsHtml;
    if (!c.items.length) {
      itemsHtml = `<div class="empty-state"><b>${A.t('cart.empty')}</b>${A.t('cart.emptySub')}<div style="margin-top:18px"><a class="btn" href="shop.html">${A.t('act.backShop')} ${A.icon('arrow')}</a></div></div>`;
    } else {
      itemsHtml = `<div class="cart-items">${c.items.map(it => `
        <div class="cart-item">
          <a class="cart-thumb" href="product.html?id=${it.p.id}" style="background:${it.p.art.backdrop}">${A.hatFor(it.p, it.color)}</a>
          <div class="cart-info">
            <b><a href="product.html?id=${it.p.id}">${A.esc(L(it.p.name))}</a></b>
            <small>${A.esc(L(it.color.name))} · ${A.esc(it.size)} · ${A.t('kind.' + it.p.kind)}</small>
            ${it.addon ? `<small style="color:var(--accent-deep);font-weight:600">+ ${L({ th: 'ปักชื่อ', en: 'Name embroidery' })}: “${A.esc(it.addonText)}”</small>` : ''}
            <span class="ci-price">${A.money(it.unit)} × ${it.qty} = <b style="color:var(--ink)">${A.money(it.line)}</b></span>
          </div>
          <div class="cart-actions">
            <div class="qty-ctrl sm">
              <button type="button" onclick="AJHCart.step(${it.idx},-1)" aria-label="−">−</button>
              <input type="number" min="1" max="99" value="${it.qty}" aria-label="${A.t('cart.qty')}" onchange="AJHCart.set(${it.idx},this.value)">
              <button type="button" onclick="AJHCart.step(${it.idx},1)" aria-label="+">+</button>
            </div>
            <button type="button" class="cart-remove" onclick="AJHCart.remove(${it.idx})">${A.icon('trash')}${A.t('cart.remove')}</button>
          </div>
        </div>`).join('')}</div>
        <div style="margin-top:8px"><button type="button" class="cart-remove" onclick="AJHCart.clear()">${A.icon('trash')}${L({ th: 'ล้างตะกร้า', en: 'Clear cart' })}</button></div>`;
    }
    const pct = Math.min(100, Math.round(c.subtotal / c.freeShipMin * 100));
    app.innerHTML = `
    <section class="page-head">
      <div class="container">
        <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('cart.title')}</span></div>
        <h1 class="page-title">${A.t('cart.title')}</h1>
      </div>
    </section>
    <div class="container cart-layout">
      <div>${itemsHtml}</div>
      ${c.items.length ? `<aside class="summary">
        <h3>${A.t('cart.summary')}</h3>
        <div class="ship-bar">${c.remaining > 0 ? A.t('cart.shipLeft', { n: A.money(c.remaining) }) : A.t('cart.shipFree')}<div class="bar"><i style="width:${pct}%"></i></div></div>
        <div class="sum-row"><span>${A.t('cart.subtotal')} (${c.count})</span><span>${A.money(c.subtotal)}</span></div>
        <div class="sum-row"><span>${A.t('cart.shipping')}</span><span>${c.shipping === 0 ? `<span class="free">${A.t('cart.freeShip')}</span>` : A.money(c.shipping)}</span></div>
        <div class="sum-row total"><span>${A.t('cart.total')}</span><span>${A.money(c.total)}</span></div>
        <a class="btn btn-block" style="margin-top:16px" href="checkout.html">${A.t('cart.checkout')} ${A.icon('arrow')}</a>
        <a class="btn btn-ghost btn-block btn-sm" style="margin-top:10px" href="shop.html">${A.t('act.continue')}</a>
        <p class="form-note" style="margin-top:14px">${L({ th: 'ราคาทั้งหมดคำนวณจากข้อมูลสินค้าล่าสุดในระบบ และจะได้รับการยืนยันอีกครั้งก่อนชำระเงิน', en: 'Totals are recalculated from current product data and confirmed again before payment.' })}</p>
      </aside>` : ''}
    </div>`;
    A.updateBadge();
  }

  A.page(render);
})();
