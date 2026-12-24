/* Checkout + payment instructions */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const state = { customer: {}, errors: {}, placedNo: null, method: 'bank', proofName: '', proofDone: false, proofAt: null };

  function readForm() {
    const g = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
    state.customer = { name: g('coName'), phone: g('coPhone'), email: g('coEmail'), address: g('coAddress'), subdistrict: g('coSub'), district: g('coDistrict'), province: g('coProvince'), postcode: g('coPostcode'), note: g('coNote') };
    const m = document.querySelector('input[name="payMethod"]:checked'); if (m) state.method = m.value;
  }

  function validate() {
    const c = state.customer, e = {};
    if (!c.name) e.name = L({ th: 'กรุณากรอกชื่อผู้รับ', en: 'Recipient name is required' });
    if (!/^[0-9+\-\s()]{8,}$/.test(c.phone)) e.phone = A.t('err.phone');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) e.email = A.t('err.email');
    if (!c.address) e.address = L({ th: 'กรุณากรอกที่อยู่จัดส่ง', en: 'Shipping address is required' });
    if (!c.province) e.province = L({ th: 'กรุณากรอกจังหวัด', en: 'Province is required' });
    state.errors = e; return Object.keys(e).length === 0;
  }

  window.AJHCheckout = {
    submit() {
      readForm();
      if (!validate()) { render(); A.toast(A.t('toast.error'), 'err'); return; }
      const c = A.cart.details(); if (!c.items.length) { render(); return; }
      const now = new Date().toISOString();
      const order = {
        no: A.code('AJH', 4), createdAt: now, status: 'pending_payment',
        items: c.items.map(it => ({ id: it.p.id, name: { th: it.p.name.th, en: it.p.name.en }, colorId: it.color.id, colorName: it.color.name, size: it.size, qty: it.qty, unitPrice: it.unit, addon: !!it.addon, addonText: it.addonText || '' })),
        subtotal: c.subtotal, shipping: c.shipping, total: c.total,
        customer: Object.assign({}, state.customer),
        payment: { method: state.method, status: 'pending_review' }, proofs: [],
        history: [{ status: 'pending_payment', at: now }]
      };
      A.orders.upsert(order); A.cart.clear();
      state.placedNo = order.no; state.errors = {}; state.proofName = ''; state.proofDone = false; state.proofAt = null;
      render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    setMethod(v) { state.method = v; },
    proofPick(input) {
      const f = input.files && input.files[0];
      if (!f) return;
      if (f.size > 10 * 1024 * 1024) { A.toast(L({ th: 'ไฟล์ต้องมีขนาดไม่เกิน 10 MB', en: 'File must be 10 MB or smaller' }), 'err'); input.value = ''; return; }
      state.proofName = f.name; state.proofInput = input;
      const lab = document.getElementById('proofName'); if (lab) lab.textContent = f.name;
    },
    confirmProof() {
      if (!state.proofName) { A.toast(L({ th: 'กรุณาเลือกไฟล์สลิปก่อน', en: 'Please choose a slip file first' }), 'err'); return; }
      const order = A.orders.find(state.placedNo); if (!order) return;
      const now = new Date().toISOString();
      order.proofs = order.proofs || []; order.proofs.push({ name: state.proofName, at: now });
      order.status = 'payment_review'; order.history = order.history || []; order.history.push({ status: 'payment_review', at: now });
      if (order.payment) { order.payment.status = 'pending_review'; order.payment.ref = order.payment.ref || ''; }
      A.orders.upsert(order);
      state.proofDone = true; state.proofAt = now; render();
      A.toast(L({ th: 'แนบหลักฐานแล้ว — รอเจ้าหน้าที่ตรวจสอบ', en: 'Slip attached — awaiting staff verification' }), 'ok');
    },
    copy(t) { A.copy(t); }
  };

  function fakeQr(text) {
    let seed = 0; for (let i = 0; i < text.length; i++) seed = (seed * 31 + text.charCodeAt(i)) >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const n = 25, cell = 8; let rects = '';
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="${7 * cell}" height="${7 * cell}" fill="#171717"/><rect x="${x + cell}" y="${y + cell}" width="${5 * cell}" height="${5 * cell}" fill="#fff"/><rect x="${x + 2 * cell}" y="${y + 2 * cell}" width="${3 * cell}" height="${3 * cell}" fill="#171717"/>`;
    const inFinder = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { if (inFinder(x, y)) continue; if (rnd() > 0.52) rects += `<rect x="${x * cell}" y="${y * cell}" width="${cell}" height="${cell}" fill="#171717"/>`; }
    return `<svg viewBox="0 0 ${n * cell} ${n * cell}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sample PromptPay QR"><rect width="100%" height="100%" fill="#fff"/>${rects}${finder(0, 0)}${finder((n - 7) * cell, 0)}${finder(0, (n - 7) * cell)}</svg>`;
  }

  function successView(order) {
    const s = A.settings();
    const payMethods = {
      bank: { th: 'โอนเงินผ่านธนาคาร', en: 'Bank transfer' }, promptpay: { th: 'PromptPay', en: 'PromptPay' }
    };
    const instr = state.method === 'bank' ? `
      <div class="bank-row"><span>${L({ th: 'ธนาคาร', en: 'Bank' })}</span><b>${A.esc(s.bank.bank)}</b></div>
      <div class="bank-row"><span>${L({ th: 'เลขที่บัญชี', en: 'Account number' })}</span><b>${A.esc(s.bank.account)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(s.bank.account)}')">${A.t('act.copy')}</button></b></div>
      <div class="bank-row"><span>${L({ th: 'ชื่อบัญชี', en: 'Account name' })}</span><b>${A.esc(s.bank.holder)}</b></div>
      <div class="bank-row"><span>${L({ th: 'ยอดที่ต้องโอน', en: 'Amount due' })}</span><b>${A.money(order.total)}</b></div>`
      : `<div class="bank-row"><span>${L({ th: 'พร้อมเพย์', en: 'PromptPay ID' })}</span><b>${A.esc(s.promptpay)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(s.promptpay)}')">${A.t('act.copy')}</button></b></div>
         <div class="bank-row"><span>${L({ th: 'ยอดที่ต้องโอน', en: 'Amount due' })}</span><b>${A.money(order.total)}</b></div>
         <div style="display:flex;gap:16px;align-items:center;margin-top:12px;flex-wrap:wrap"><div class="qr-box" style="margin:0">${fakeQr(order.no + order.total)}</div><p class="form-note" style="flex:1;min-width:180px">${L({ th: 'QR นี้เป็นตัวอย่างสำหรับเดโมเท่านั้น — ระบบจริงต้องเชื่อมต่อผู้ให้บริการชำระเงินที่ได้รับใบอนุญาตก่อนใช้งาน', en: 'This QR is a sample for the demo only. A licensed Thai payment provider must be connected before real use.' })}</p></div>`;
    return `
      <div class="success-box">
        <div class="success-ico">${A.icon('check')}</div>
        <h3>${L({ th: 'สั่งซื้อสำเร็จ!', en: 'Order placed!' })}</h3>
        <p>${L({ th: 'กรุณาชำระเงินและแนบหลักฐานการโอนภายใน 24 ชั่วโมง', en: 'Please complete payment and attach your transfer slip within 24 hours.' })}</p>
        <div class="ref-chip">${L({ th: 'เลขที่คำสั่งซื้อ', en: 'Order number' })}: ${A.esc(order.no)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(order.no)}')">${A.t('act.copy')}</button></div>
      </div>
      <div class="pay-instructions">
        <h4>${L({ th: 'ช่องทางชำระเงิน', en: 'Payment details' })} · ${L(payMethods[state.method] || payMethods.bank)}</h4>
        ${instr}
      </div>
      ${state.proofDone
        ? `<div style="margin-top:18px;padding:16px 18px;border-radius:16px;background:rgba(31,94,168,.1);display:flex;gap:12px;align-items:flex-start"><span style="color:var(--info)">${A.icon('clock')}</span><div><b style="display:block;font-size:14px">${L({ th: 'ได้รับหลักฐานแล้ว — สถานะ: รอตรวจสอบการชำระเงิน', en: 'Slip received — status: Payment review' })}</b><small style="color:var(--muted);font-size:12.5px">${L({ th: 'หลักฐานการโอนไม่ถือเป็นการชำระเงินที่ยืนยันแล้ว จนกว่าเจ้าหน้าที่จะตรวจสอบและอนุมัติ (ปกติภายใน 1 วันทำการ)', en: 'An uploaded slip is not confirmed payment until a staff member verifies it (normally within 1 business day).' })}</small></div></div>
         <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px"><a class="btn" href="track-order.html?no=${encodeURIComponent(order.no)}">${A.t('nav.track')} ${A.icon('arrow')}</a><a class="btn btn-ghost" href="shop.html">${A.t('act.continue')}</a></div>`
        : `<div style="margin-top:18px">
            <h4 style="font-size:15px;font-weight:800;margin-bottom:10px">${L({ th: 'แนบหลักฐานการชำระเงิน', en: 'Attach payment proof' })}</h4>
            <label class="proof-drop" style="display:block">
              <input type="file" accept="image/*,application/pdf" style="display:none" onchange="AJHCheckout.proofPick(this)">
              <b style="display:block;color:var(--ink)">${A.icon('upload')} ${L({ th: 'คลิกเพื่อเลือกไฟล์สลิป', en: 'Click to choose a slip file' })}</b>
              <span id="proofName">${state.proofName ? A.esc(state.proofName) : L({ th: 'JPG, PNG หรือ PDF ไม่เกิน 10 MB', en: 'JPG, PNG or PDF, up to 10 MB' })}</span>
            </label>
            <button type="button" class="btn btn-block" style="margin-top:12px" onclick="AJHCheckout.confirmProof()">${L({ th: 'แนบสลิปและแจ้งชำระเงิน', en: 'Attach slip & notify payment' })} ${A.icon('arrow')}</button>
            <p class="form-note" style="margin-top:10px">${L({ th: 'ในเดโมนี้ไฟล์จะไม่ถูกอัปโหลดขึ้นเซิร์ฟเวอร์ — ระบบจริงต้องเก็บไฟล์ไว้ใน private disk และตรวจสอบ MIME/size', en: 'In this demo the file is not uploaded anywhere — production must store proofs on a private disk with MIME/size validation.' })}</p>
          </div>`}`;
  }

  function render() {
    const app = document.getElementById('app');
    let order = state.placedNo ? A.orders.find(state.placedNo) : null;
    if (order) { state.method = (order.payment && order.payment.method) || state.method; }
    const c = A.cart.details();
    if (!order && !c.items.length) {
      app.innerHTML = `<section class="section"><div class="container"><div class="empty-state"><b>${A.t('cart.empty')}</b>${A.t('cart.emptySub')}<div style="margin-top:18px"><a class="btn" href="shop.html">${A.t('act.backShop')} ${A.icon('arrow')}</a></div></div></div></section>`;
      return;
    }
    const s = A.settings();
    const summaryItems = order ? order.items.map(it => ({ p: A.product(it.id), name: it.name, color: (A.product(it.id) ? (A.product(it.id).colors.find(c2 => c2.id === it.colorId) || A.product(it.id).colors[0]) : null), size: it.size, qty: it.qty, unit: it.unitPrice, addon: it.addon, addonText: it.addonText })) : c.items.map(it => ({ p: it.p, name: it.p.name, color: it.color, size: it.size, qty: it.qty, unit: it.unit, addon: it.addon, addonText: it.addonText }));
    const subtotal = order ? order.subtotal : c.subtotal, shipping = order ? order.shipping : c.shipping, total = order ? order.total : c.total;
    const summary = `<aside class="summary">
      <h3>${order ? L({ th: 'รายการในคำสั่งซื้อ', en: 'Order items' }) : A.t('cart.summary')}</h3>
      <div class="mini-items">${summaryItems.map(it => `<div class="mini-item">
        <span class="thumb" style="background:${it.p ? it.p.art.backdrop : '#eee'}">${it.p ? A.hatFor(it.p, it.color) : ''}</span>
        <span><b>${A.esc(L(it.name))}</b><small>${it.color ? A.esc(L(it.color.name)) + ' · ' : ''}${A.esc(it.size)} × ${it.qty}${it.addon ? ` · +${L({ th: 'ปักชื่อ', en: 'Embroidery' })} “${A.esc(it.addonText)}”` : ''}</small></span>
        <span class="amt">${A.money(it.unit * it.qty)}</span>
      </div>`).join('')}</div>
      <div class="sum-row"><span>${A.t('cart.subtotal')}</span><span>${A.money(subtotal)}</span></div>
      <div class="sum-row"><span>${A.t('cart.shipping')}</span><span>${shipping === 0 ? `<span class="free">${A.t('cart.freeShip')}</span>` : A.money(shipping)}</span></div>
      <div class="sum-row total"><span>${A.t('cart.total')}</span><span>${A.money(total)}</span></div>
      ${order ? '' : `<p class="form-note" style="margin-top:12px">${L({ th: 'ราคาจะถูกคำนวณใหม่จากข้อมูลสินค้าล่าสุดบนเซิร์ฟเวอร์เมื่อสร้างคำสั่งซื้อ', en: 'Totals are recalculated from current product data when the order is created.' })}</p>`}
    </aside>`;

    if (order) {
      app.innerHTML = `
      <section class="page-head"><div class="container"><div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${L({ th: 'ชำระเงิน', en: 'Payment' })}</span></div><h1 class="page-title" style="font-size:clamp(30px,4vw,46px)">${L({ th: 'รายละเอียดการชำระเงิน', en: 'Payment' })}</h1></div></section>
      <div class="container checkout-layout">
        <div><div class="co-section">${successView(order)}</div></div>
        ${summary}
      </div>`;
      return;
    }

    const cst = state.customer, er = state.errors;
    const fieldCls = k => 'input' + (er[k] ? ' invalid' : '');
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><a href="cart.html">${A.t('nav.cart')}</a><span>/</span><span>${L({ th: 'ชำระเงิน', en: 'Checkout' })}</span></div>
      <h1 class="page-title">${L({ th: 'ชำระเงิน', en: 'CHECKOUT' })}</h1>
    </div></section>
    <div class="container checkout-layout">
      <form id="checkoutForm" novalidate onsubmit="event.preventDefault();AJHCheckout.submit()">
        <div class="co-section">
          <h3><span class="n">1</span>${L({ th: 'ข้อมูลผู้สั่งซื้อ', en: 'Contact details' })}</h3>
          <div class="form-grid">
            <div class="field"><label for="coName">${L({ th: 'ชื่อ-นามสกุล', en: 'Full name' })} <span class="req">*</span></label><input id="coName" class="${fieldCls('name')}" value="${A.esc(cst.name || '')}" placeholder="${L({ th: 'เช่น สมชาย ใจดี', en: 'e.g. Alex Carter' })}">${er.name ? `<span class="form-error">${A.esc(er.name)}</span>` : ''}</div>
            <div class="field"><label for="coPhone">${L({ th: 'เบอร์โทรศัพท์', en: 'Phone' })} <span class="req">*</span></label><input id="coPhone" class="${fieldCls('phone')}" value="${A.esc(cst.phone || '')}" inputmode="tel" placeholder="08x-xxx-xxxx">${er.phone ? `<span class="form-error">${A.esc(er.phone)}</span>` : ''}</div>
            <div class="field full"><label for="coEmail">${L({ th: 'อีเมล', en: 'Email' })} <span class="req">*</span></label><input id="coEmail" type="email" class="${fieldCls('email')}" value="${A.esc(cst.email || '')}" placeholder="you@example.com">${er.email ? `<span class="form-error">${A.esc(er.email)}</span>` : ''}</div>
          </div>
        </div>
        <div class="co-section">
          <h3><span class="n">2</span>${L({ th: 'ที่อยู่จัดส่ง', en: 'Shipping address' })}</h3>
          <div class="form-grid">
            <div class="field full"><label for="coAddress">${L({ th: 'บ้านเลขที่ / ถนน / อาคาร', en: 'Address line' })} <span class="req">*</span></label><input id="coAddress" class="${fieldCls('address')}" value="${A.esc(cst.address || '')}" placeholder="${L({ th: 'เช่น 42/1 ซอย…', en: 'e.g. 42/1 Soi…' })}">${er.address ? `<span class="form-error">${A.esc(er.address)}</span>` : ''}</div>
            <div class="field"><label for="coSub">${L({ th: 'ตำบล / แขวง', en: 'Subdistrict' })}</label><input id="coSub" class="input" value="${A.esc(cst.subdistrict || '')}"></div>
            <div class="field"><label for="coDistrict">${L({ th: 'อำเภอ / เขต', en: 'District' })}</label><input id="coDistrict" class="input" value="${A.esc(cst.district || '')}"></div>
            <div class="field"><label for="coProvince">${L({ th: 'จังหวัด', en: 'Province' })} <span class="req">*</span></label><input id="coProvince" class="${fieldCls('province')}" value="${A.esc(cst.province || '')}">${er.province ? `<span class="form-error">${A.esc(er.province)}</span>` : ''}</div>
            <div class="field"><label for="coPostcode">${L({ th: 'รหัสไปรษณีย์', en: 'Postcode' })}</label><input id="coPostcode" class="input" inputmode="numeric" value="${A.esc(cst.postcode || '')}"></div>
            <div class="field full"><label for="coNote">${L({ th: 'หมายเหตุการจัดส่ง', en: 'Delivery note' })}</label><input id="coNote" class="input" value="${A.esc(cst.note || '')}" placeholder="${L({ th: 'ไม่บังคับ', en: 'Optional' })}"></div>
          </div>
        </div>
        <div class="co-section">
          <h3><span class="n">3</span>${L({ th: 'วิธีชำระเงิน', en: 'Payment method' })}</h3>
          <div class="pay-options">
            <label class="pay-opt"><input type="radio" name="payMethod" value="bank" ${state.method === 'bank' ? 'checked' : ''} onchange="AJHCheckout.setMethod('bank')"><span class="pay-ico">${A.icon('card')}</span><span><b>${L({ th: 'โอนเงินผ่านธนาคาร', en: 'Bank transfer' })}</b><small>${L({ th: 'โอนเข้าบัญชีร้าน แล้วแนบสลิปให้เจ้าหน้าที่ตรวจสอบ', en: 'Transfer to our account and attach the slip for staff verification.' })}</small></span></label>
            <label class="pay-opt"><input type="radio" name="payMethod" value="promptpay" ${state.method === 'promptpay' ? 'checked' : ''} onchange="AJHCheckout.setMethod('promptpay')"><span class="pay-ico">${A.icon('qr')}</span><span><b>PromptPay</b><small>${L({ th: 'สแกน QR พร้อมเพย์เพื่อชำระเงิน แล้วแนบหลักฐานการโอน', en: 'Scan the PromptPay QR to pay, then attach your proof of transfer.' })}</small></span></label>
          </div>
          <p class="form-note" style="margin-top:14px">${L({ th: 'คำสั่งซื้อจะอยู่ในสถานะ "รอชำระเงิน" จนกว่าคุณจะแนบสลิป และจะเปลี่ยนเป็น "ชำระแล้ว" หลังจากเจ้าหน้าที่ตรวจสอบยืนยันเท่านั้น', en: 'Your order stays "Pending payment" until you attach a slip, and only becomes "Paid" after staff verification.' })}</p>
        </div>
        <button class="btn btn-block" type="submit" style="height:56px;font-size:15px">${L({ th: 'ยืนยันคำสั่งซื้อ', en: 'Place order' })} · ${A.money(total)} ${A.icon('arrow')}</button>
      </form>
      ${summary}
    </div>`;
  }

  A.page(render);
})();
