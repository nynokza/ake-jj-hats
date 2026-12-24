/* Track order */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const qno = new URLSearchParams(location.search).get('no') || '';
  const state = { no: qno, searched: !!qno, proofName: '' };
  const EXCEPTIONAL = ['cancelled', 'payment_rejected', 'refunded', 'on_hold'];

  window.AJHTrack = {
    demo() { state.no = 'AJH-261218-DEMO'; state.searched = true; render(); },
    submit() { const el = document.getElementById('trackNo'); state.no = el ? el.value.trim() : state.no; state.searched = true; state.proofName = ''; render(); },
    pick(input) { const f = input.files && input.files[0]; if (!f) return; if (f.size > 10 * 1024 * 1024) { A.toast(L({ th: 'ไฟล์ต้องมีขนาดไม่เกิน 10 MB', en: 'File must be 10 MB or smaller' }), 'err'); input.value = ''; return; } state.proofName = f.name; const lab = document.getElementById('trProofName'); if (lab) lab.textContent = f.name; },
    confirmProof() {
      if (!state.proofName) { A.toast(L({ th: 'กรุณาเลือกไฟล์สลิปก่อน', en: 'Please choose a slip file first' }), 'err'); return; }
      const o = A.orders.find(state.no); if (!o) return;
      const now = new Date().toISOString();
      o.proofs = o.proofs || []; o.proofs.push({ name: state.proofName, at: now });
      o.history = o.history || []; o.history.push({ status: 'payment_review', at: now });
      o.status = 'payment_review'; o.payment = Object.assign(o.payment || {}, { status: 'pending_review' });
      A.orders.upsert(o); state.proofName = ''; render();
      A.toast(L({ th: 'แนบหลักฐานแล้ว — เจ้าหน้าที่จะตรวจสอบภายใน 1 วันทำการ', en: 'Slip attached — staff will verify within 1 business day.' }), 'ok');
    }
  };

  function timeline(o) {
    const flow = D.orderFlow;
    const cur = o.status, curIdx = flow.indexOf(cur);
    const hist = o.history || [];
    const exceptional = EXCEPTIONAL.includes(cur);
    const lastNormal = hist.reduce((m, h) => Math.max(m, flow.indexOf(h.status)), -1);
    return `<div class="timeline">${flow.map((st, i) => {
      let cls = 'done';
      if (exceptional) cls = i <= lastNormal ? 'done' : '';
      else if (i < curIdx || cur === 'completed') cls = 'done';
      else if (i === curIdx) cls = 'now';
      else cls = '';
      const hit = cls === 'done' ? [...hist].reverse().find(h => h.status === st) : (cls === 'now' ? [...hist].reverse().find(h => h.status === st) : null);
      return `<div class="tl-step ${cls}">
        <span class="tl-dot">${cls === 'done' ? A.icon('check') : `<span style="font-size:12px;font-weight:800">${i + 1}</span>`}</span>
        <div><b>${A.esc(A.status('order', st))}</b><small>${hit ? A.dt(hit.at) : (cls === 'now' ? L({ th: 'สถานะปัจจุบัน', en: 'Current status' }) : '')}</small></div>
      </div>`;
    }).join('')}</div>
    ${exceptional ? `<div style="margin-top:14px;padding:14px 16px;border-radius:14px;background:rgba(179,38,30,.08);display:flex;gap:10px;align-items:flex-start"><span style="color:var(--danger)">${A.icon('close')}</span><div><b style="font-size:13.5px">${A.esc(A.status('order', cur))}</b><small style="display:block;color:var(--muted);font-size:12.5px">${A.esc((hist[hist.length - 1] || {}).note || L({ th: 'กรุณาติดต่อร้านเพื่อสอบถามรายละเอียดเพิ่มเติม', en: 'Please contact the shop for more details.' }))}</small></div></div>` : ''}`;
  }

  function render() {
    const app = document.getElementById('app');
    const s = A.settings();
    let result = '';
    if (state.searched) {
      const o = A.orders.find(state.no);
      if (!o) {
        result = `<div class="empty-state" style="margin-top:20px"><b>${L({ th: 'ไม่พบคำสั่งซื้อนี้', en: 'Order not found' })}</b>${L({ th: 'ตรวจสอบเลขที่คำสั่งซื้ออีกครั้ง (ตัวอย่าง: AJH-261218-DEMO)', en: 'Check the order number and try again (demo: AJH-261218-DEMO).' })}</div>`;
      } else {
        const c = o.customer || {};
        const items = (o.items || []).map(it => {
          const p = A.product(it.id); const color = p ? (p.colors.find(x => x.id === it.colorId) || p.colors[0]) : null;
          return `<div class="mini-item"><span class="thumb" style="background:${p ? p.art.backdrop : '#eee'}">${p ? A.hatFor(p, color) : ''}</span><span><b>${A.esc(L(it.name))}</b><small>${it.colorName ? A.esc(L(it.colorName)) + ' · ' : ''}${A.esc(it.size)} × ${it.qty}${it.addon ? ` · +${L({ th: 'ปักชื่อ', en: 'Embroidery' })} “${A.esc(it.addonText || '')}”` : ''}</small></span><span class="amt">${A.money(it.unitPrice * it.qty)}</span></div>`;
        }).join('');
        const pm = { bank: { th: 'โอนเงินผ่านธนาคาร', en: 'Bank transfer' }, promptpay: { th: 'PromptPay', en: 'PromptPay' } }[(o.payment || {}).method] || { th: '—', en: '—' };
        const proofs = (o.proofs || []).map(pr => `<div class="list-item"><span>${A.icon('copy')} ${A.esc(pr.name)}</span><small style="color:var(--muted)">${A.dt(pr.at)}</small></div>`).join('');
        const payBlock = o.status === 'pending_payment' ? `
          <div class="pay-instructions" style="margin-top:16px">
            <h4>${L({ th: 'ชำระเงิน', en: 'Complete payment' })} · ${A.esc(L(pm))} · ${A.money(o.total)}</h4>
            ${(o.payment || {}).method === 'bank'
              ? `<div class="bank-row"><span>${L({ th: 'ธนาคาร', en: 'Bank' })}</span><b>${A.esc(s.bank.bank)}</b></div><div class="bank-row"><span>${L({ th: 'เลขที่บัญชี', en: 'Account' })}</span><b>${A.esc(s.bank.account)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(s.bank.account)}')">${A.t('act.copy')}</button></b></div><div class="bank-row"><span>${L({ th: 'ชื่อบัญชี', en: 'Account name' })}</span><b>${A.esc(s.bank.holder)}</b></div>`
              : `<div class="bank-row"><span>PromptPay</span><b>${A.esc(s.promptpay)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(s.promptpay)}')">${A.t('act.copy')}</button></b></div>`}
            <label class="proof-drop" style="display:block;margin-top:12px"><input type="file" accept="image/*,application/pdf" style="display:none" onchange="AJHTrack.pick(this)"><b style="display:block;color:var(--ink)">${A.icon('upload')} ${L({ th: 'เลือกไฟล์สลิป (ไม่เกิน 10 MB)', en: 'Choose slip file (max 10 MB)' })}</b><span id="trProofName">${state.proofName ? A.esc(state.proofName) : L({ th: 'ยังไม่ได้เลือกไฟล์', en: 'No file selected' })}</span></label>
            <button type="button" class="btn btn-block" style="margin-top:12px" onclick="AJHTrack.confirmProof()">${L({ th: 'แนบสลิปและแจ้งชำระเงิน', en: 'Attach slip & notify payment' })} ${A.icon('arrow')}</button>
          </div>`
          : (o.status === 'payment_review' ? `<div style="margin-top:16px;padding:14px 16px;border-radius:14px;background:rgba(31,94,168,.08);font-size:13px;line-height:1.7"><b style="display:block">${L({ th: 'รอเจ้าหน้าที่ตรวจสอบการชำระเงิน', en: 'Awaiting staff payment verification' })}</b>${L({ th: 'เราได้รับหลักฐานการโอนแล้ว ปกติใช้เวลาตรวจสอบภายใน 1 วันทำการ', en: 'We have received your proof of transfer. Verification normally takes up to 1 business day.' })}</div>` : '');
        result = `
        <div class="order-card">
          <div class="order-head">
            <div><h3>${A.esc(o.no)}</h3><small>${L({ th: 'สั่งซื้อเมื่อ', en: 'Placed on' })} ${A.dt(o.createdAt)}</small></div>
            <div>${A.statusBadge('order', o.status)}</div>
          </div>
          ${timeline(o)}
          <div class="order-grid">
            <div class="order-box">
              <h4>${L({ th: 'รายการสินค้า', en: 'Items' })}</h4>
              <div class="mini-items">${items}</div>
              <div class="sum-row"><span>${A.t('cart.subtotal')}</span><span>${A.money(o.subtotal)}</span></div>
              <div class="sum-row"><span>${A.t('cart.shipping')}</span><span>${o.shipping === 0 ? `<span class="free">${A.t('cart.freeShip')}</span>` : A.money(o.shipping)}</span></div>
              <div class="sum-row total" style="font-size:16px"><span>${A.t('cart.total')}</span><span>${A.money(o.total)}</span></div>
            </div>
            <div class="order-box">
              <h4>${L({ th: 'ที่อยู่จัดส่ง', en: 'Shipping address' })}</h4>
              <p style="font-size:13.5px;line-height:1.75">${A.esc(c.name || '')}<br>${A.esc(c.phone || '')}<br>${A.esc([c.address, c.subdistrict, c.district, c.province, c.postcode].filter(Boolean).join(' '))}${c.note ? `<br><span style="color:var(--muted)">${L({ th: 'หมายเหตุ', en: 'Note' })}: ${A.esc(c.note)}</span>` : ''}</p>
              <h4 style="margin-top:16px">${L({ th: 'การชำระเงิน', en: 'Payment' })}</h4>
              <p style="font-size:13.5px">${A.esc(L(pm))} · ${A.statusBadge('order', (o.payment || {}).status === 'verified' ? 'paid' : (o.status === 'payment_rejected' ? 'payment_rejected' : ((o.payment || {}).status === 'rejected' ? 'payment_rejected' : ((o.payment || {}).status === 'pending_review' && o.status !== 'pending_payment' ? 'payment_review' : (o.status === 'pending_payment' ? 'pending_payment' : o.status)))))}</p>
              ${proofs ? `<div style="margin-top:8px">${proofs}</div>` : ''}
              ${payBlock}
            </div>
          </div>
        </div>`;
      }
    }
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.track')}</span></div>
      <h1 class="page-title" style="max-width:760px">${L({ th: 'ติดตามคำสั่งซื้อ', en: 'TRACK YOUR ORDER' })}</h1>
      <p class="section-sub" style="margin-top:12px">${L({ th: 'กรอกเลขที่คำสั่งซื้อเพื่อดูสถานะการชำระเงินและการจัดส่ง', en: 'Enter your order number to see payment and delivery status.' })}</p>
    </div></section>
    <div class="container track-layout">
      <div class="track-search">
        <input id="trackNo" class="input" value="${A.esc(state.no)}" placeholder="${L({ th: 'เช่น AJH-261218-DEMO', en: 'e.g. AJH-261218-DEMO' })}" aria-label="Order number" onkeydown="if(event.key==='Enter')AJHTrack.submit()">
        <button type="button" class="btn" onclick="AJHTrack.submit()">${A.icon('search')} ${L({ th: 'ติดตาม', en: 'Track' })}</button>
        <button type="button" class="btn btn-ghost" onclick="AJHTrack.demo()">${L({ th: 'ลองเลขเดโม', en: 'Try demo order' })}</button>
      </div>
      ${result}
      <p class="form-note" style="margin-top:18px">${L({ th: 'สถานะการชำระเงินจะเปลี่ยนเป็น "ชำระเงินแล้ว" หลังจากเจ้าหน้าที่ตรวจสอบหลักฐานการโอนเท่านั้น', en: 'Payment only becomes "Paid" after a staff member has verified your proof of transfer.' })}</p>
    </div>`;
  }

  A.page(render);
})();
