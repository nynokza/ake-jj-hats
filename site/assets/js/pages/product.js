/* Product detail */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const pid = new URLSearchParams(location.search).get('id');
  const state = { colorId: '', size: '', qty: 1, addon: false, addonText: '' };

  function product() { return A.product(pid) || null; }
  function ensure() {
    const p = product(); if (!p) return;
    if (!p.colors.some(c => c.id === state.colorId)) state.colorId = p.colors[0].id;
    if (!p.sizes.includes(state.size)) state.size = p.sizes[0];
  }

  window.AJHProduct = {
    setColor(id) { state.colorId = id; render(); },
    setSize(size) { state.size = size; render(); },
    step(d) { state.qty = Math.max(1, Math.min(99, state.qty + d)); render(); },
    setQty(v) { const n = parseInt(v, 10); if (n >= 1) { state.qty = Math.min(99, n); } },
    toggleAddon(on) { state.addon = !!on; render(); },
    text(v) { state.addonText = v; },
    add() {
      const p = product(); if (!p) return;
      if (state.addon && !state.addonText.trim()) {
        A.toast(L({ th: 'กรุณาระบุข้อความที่ต้องการปัก', en: 'Please enter the text to embroider' }), 'err');
        const el = document.getElementById('addonText'); if (el) { el.classList.add('invalid'); el.focus(); }
        return;
      }
      A.cart.add(p.id, { colorId: state.colorId, size: state.size, qty: state.qty, addon: state.addon, addonText: state.addonText });
    }
  };

  function render() {
    const app = document.getElementById('app');
    const p = product();
    if (!p) {
      app.innerHTML = `<section class="section"><div class="container"><div class="empty-state"><b>${L({ th: 'ไม่พบสินค้านี้', en: 'Product not found' })}</b><div style="margin-top:16px"><a class="btn btn-sm" href="shop.html">${A.t('act.backShop')}</a></div></div></div></section>`;
      return;
    }
    ensure();
    const cat = A.cat(p.cat);
    const color = p.colors.find(c => c.id === state.colorId) || p.colors[0];
    const isReady = p.kind === 'ready';
    const art = A.hatFor(p, color);
    const thumbs = p.colors.length > 1 ? `<div class="pd-thumbs">${p.colors.map(c => `<button type="button" class="pd-thumb ${c.id === state.colorId ? 'on' : ''}" style="background:${shadeHex(p.art.backdrop)}" onclick="AJHProduct.setColor('${c.id}')" aria-label="${A.esc(L(c.name))}">${A.hatFor(p, c)}</button>`).join('')}</div>` : '';
    const catLabel = { cap: { th: 'หมวกแก๊ป', en: 'Baseball cap' }, trucker: { th: 'หมวกทรัคเกอร์', en: 'Trucker cap' }, bucket: { th: 'หมวกบักเก็ต', en: 'Bucket hat' }, beanie: { th: 'หมวกบีนี่', en: 'Beanie' } }[p.art.style] || cat.name;
    const material = p.art.style === 'beanie' ? { th: 'ไหมพรมถักเนื้อนุ่ม (Cotton blend)', en: 'Soft ribbed knit (cotton blend)' } : p.art.style === 'bucket' ? { th: 'ผ้าฝ้ายทวิลเนื้อนุ่ม', en: 'Soft cotton twill' } : { th: 'ผ้าฝ้ายทวิล 6 แผง โครงหน้าเสริมทรง', en: '6-panel cotton twill with structured front' };
    const badges = [];
    if (p.badge) badges.push(A.badge('p', p.badge));
    if (p.oldPrice) badges.push(`<span class="badge white">-${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>`);
    const related = D.products.filter(x => x.cat === p.cat && x.id !== p.id).slice(0, 4);
    const fill = (related.length ? related : D.products.filter(x => x.id !== p.id)).slice(0, 4);

    app.innerHTML = `
    <section class="page-head" style="padding-bottom:0">
      <div class="container">
        <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><a href="shop.html">${A.t('nav.shop')}</a><span>/</span><a href="shop.html?cat=${p.cat}">${A.esc(L(cat.name))}</a><span>/</span><span>${A.esc(L(p.name))}</span></div>
      </div>
    </section>
    <section class="container pd-layout">
      <div class="pd-gallery">
        <div class="pd-main" style="background:${p.art.backdrop}">
          ${badges.length ? `<div class="prod-badges">${badges.join('')}</div>` : ''}
          ${art}
        </div>
        ${thumbs}
      </div>
      <div class="pd-info">
        <div class="eyebrow">${A.esc(L(cat.name))} · ${A.t('kind.' + p.kind)}</div>
        <h1 class="pd-title">${A.esc(L(p.name))}</h1>
        <div class="pd-price-row"><span class="pd-price">${A.money(p.price)}</span>${p.oldPrice ? `<span class="pd-old">${A.money(p.oldPrice)}</span>` : ''}${isReady && p.stock > 0 && p.stock <= 10 ? `<span class="badge warn">${L({ th: 'เหลือ ' + p.stock + ' ชิ้น', en: 'Only ' + p.stock + ' left' })}</span>` : ''}</div>
        <p class="pd-desc">${A.esc(L(p.desc))}</p>

        <div class="opt-group">
          <div class="field-label">${L({ th: 'สี', en: 'Colour' })} <span>${A.esc(L(color.name))}</span></div>
          <div class="swatch-row">${p.colors.map(c => `<button type="button" class="swatch ${c.id === state.colorId ? 'on' : ''}" onclick="AJHProduct.setColor('${c.id}')"><i style="background:${c.hex}"></i>${A.esc(L(c.name))}</button>`).join('')}</div>
        </div>

        ${p.sizes.length > 1 ? `<div class="opt-group">
          <div class="field-label">${L({ th: 'ขนาด', en: 'Size' })}</div>
          <div class="opt-row">${p.sizes.map(s => `<button type="button" class="chip ${s === state.size ? 'active' : ''}" onclick="AJHProduct.setSize('${A.esc(s)}')">${A.esc(s)}</button>`).join('')}</div>
        </div>` : ''}

        ${isReady ? `<label class="addon-box">
          <input type="checkbox" ${state.addon ? 'checked' : ''} onchange="AJHProduct.toggleAddon(this.checked)">
          <span><b>${A.t('cart.addonLabel')}</b><small>${A.t('cart.addonNote')}</small></span>
        </label>
        ${state.addon ? `<div class="opt-group"><input id="addonText" class="input" maxlength="60" value="${A.esc(state.addonText)}" placeholder="${A.t('cart.addonPlaceholder')}" oninput="AJHProduct.text(this.value)"></div>` : ''}` : `<div class="addon-box" style="cursor:default"><span style="color:var(--accent-deep)">${A.icon('pen')}</span><span><b>${L({ th: 'สินค้าสั่งทำ (Made to order)', en: 'Made to order' })}</b><small>${L({ th: 'ส่งคำขอเพื่อตรวจแบบและรับใบเสนอราคาก่อนเริ่มผลิต — ใช้เวลาประมาณ 5–10 วันทำการ', en: 'Send a request to review artwork and receive a quotation before production — approx. 5–10 business days.' })}</small></span></div>`}

        ${isReady ? `<div class="buy-row">
          <div class="qty-ctrl">
            <button type="button" onclick="AJHProduct.step(-1)" aria-label="−">−</button>
            <input type="number" min="1" max="99" value="${state.qty}" aria-label="${A.t('cart.qty')}" onchange="AJHProduct.setQty(this.value)">
            <button type="button" onclick="AJHProduct.step(1)" aria-label="+">+</button>
          </div>
          <button type="button" class="btn" style="flex:1" onclick="AJHProduct.add()">${A.icon('bag')} ${A.t('act.addCart')} · ${A.money((p.price + (state.addon ? D.embroideryAddonPrice : 0)) * state.qty)}</button>
        </div>` : `<div class="buy-row">
          <a class="btn" style="flex:1" href="custom-order.html?product=${p.id}">${A.icon('pen')} ${L({ th: 'ส่งคำขอสั่งทำ', en: 'Request this custom order' })} ${A.icon('arrow')}</a>
        </div>`}

        <ul class="pd-trust">
          ${isReady
            ? `<li>${A.icon('truck')}<span>${L({ th: 'พร้อมส่ง จัดส่งภายใน 1–2 วันทำการ · ฟรีค่าจัดส่งเมื่อครบ ฿' + A.settings().freeShipMin, en: 'Ready to ship in 1–2 business days · Free shipping over ฿' + A.settings().freeShipMin })}</span></li>
               <li>${A.icon('card')}<span>${L({ th: 'ชำระผ่านโอนเงินผ่านธนาคาร หรือ PromptPay พร้อมแนบสลิป', en: 'Pay by bank transfer or PromptPay, then upload your slip.' })}</span></li>`
            : `<li>${A.icon('sparkle')}<span>${L({ th: 'ทีมงานตรวจแบบและออกใบเสนอราคาก่อนเริ่มผลิตทุกครั้ง', en: 'We review artwork and issue a quotation before any production.' })}</span></li>
               <li>${A.icon('lock')}<span>${L({ th: 'ไฟล์แบบและข้อมูลลูกค้าถูกเก็บเป็นความลับ', en: 'Your artwork files and details are kept private.' })}</span></li>`}
          <li>${A.icon('shield')}<span>${L({ th: 'ตรวจสอบคุณภาพทุกชิ้นก่อนจัดส่ง', en: 'Every piece is quality-checked before dispatch.' })}</span></li>
        </ul>

        <div class="pd-tabs">
          <dl class="pd-spec">
            <dt>${L({ th: 'ประเภท', en: 'Type' })}</dt><dd>${A.esc(L(catLabel))}</dd>
            <dt>${L({ th: 'วัสดุ', en: 'Material' })}</dt><dd>${A.esc(L(material))}</dd>
            <dt>${L({ th: 'ขนาด', en: 'Size' })}</dt><dd>${A.esc(p.sizes.join(', '))}</dd>
            <dt>${L({ th: 'สี', en: 'Colours' })}</dt><dd>${A.esc(p.colors.map(c => L(c.name)).join(', '))}</dd>
            <dt>${L({ th: 'งานปัก', en: 'Embroidery' })}</dt><dd>${L({ th: 'ปักด้ายคุณภาพสูง 1 ตำแหน่งด้านหน้า', en: 'High-quality thread embroidery, front position' })}</dd>
            <dt>${L({ th: 'การดูแล', en: 'Care' })}</dt><dd>${L({ th: 'ซักมือหรือซักถุง ห้ามปั่นแห้ง', en: 'Hand wash or laundry bag. Do not tumble dry.' })}</dd>
          </dl>
        </div>
      </div>
    </section>

    <section class="section white" style="padding-top:52px;padding-bottom:70px">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">${L({ th: 'คุณอาจชอบ', en: 'You may also like' })}</div><h2 class="section-title">${L({ th: 'สินค้า<span class="accent">ใกล้เคียง</span>', en: 'More <span class="accent">to explore</span>' })}</h2></div><a class="link-arrow" href="shop.html">${A.t('act.viewAll')} ${A.icon('arrow')}</a></div>
        <div class="prod-grid">${fill.map(A.prodCard).join('')}</div>
      </div>
    </section>`;
    A.updateBadge();
  }

  function shadeHex(h) {
    h = String(h || '#cccccc').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join('');
    const f = v => Math.max(0, Math.min(255, parseInt(v, 16) - 14)).toString(16).padStart(2, '0');
    return '#' + f(h.slice(0, 2)) + f(h.slice(2, 4)) + f(h.slice(4, 6));
  }

  A.page(render);
})();
