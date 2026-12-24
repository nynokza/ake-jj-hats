/* Account (client-side demo: orders, custom requests, wholesale leads, profile) */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const PROFILE_KEY = 'ajh_profile_v1';

  window.AJHAccount = {
    saveProfile() {
      const g = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
      const p = { name: g('pfName'), email: g('pfEmail'), phone: g('pfPhone') };
      if (p.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) { A.toast(A.t('err.email'), 'err'); return; }
      A.set(PROFILE_KEY, p); A.toast(A.t('toast.saved'), 'ok');
    }
  };

  function render() {
    const app = document.getElementById('app');
    const orders = A.orders.all();
    const customs = A.custom.all();
    const leads = A.wholesale.all();
    const profile = A.get(PROFILE_KEY, { name: '', email: '', phone: '' });

    const orderRows = orders.length ? orders.map(o => `<div class="list-item">
        <div><b>${A.esc(o.no)}</b><small>${A.dt(o.createdAt)} · ${(o.items || []).length} ${L({ th: 'รายการ', en: 'items' })}</small></div>
        <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span style="font-weight:800">${A.money(o.total)}</span><div style="display:flex;gap:8px;align-items:center">${A.statusBadge('order', o.status)}<a class="btn btn-xs btn-ghost" href="track-order.html?no=${encodeURIComponent(o.no)}">${L({ th: 'ติดตาม', en: 'Track' })}</a></div></div>
      </div>`).join('') : `<div class="empty-state" style="padding:32px 16px"><b>${L({ th: 'ยังไม่มีคำสั่งซื้อ', en: 'No orders yet' })}</b><div style="margin-top:12px"><a class="btn btn-sm" href="shop.html">${A.t('act.backShop')}</a></div></div>`;

    const customRows = customs.length ? customs.map(r => `<div class="list-item">
        <div><b>${A.esc(r.no)}</b><small>${A.dt(r.createdAt)} · ${A.esc(r.hatTypeLabel ? L(r.hatTypeLabel) : r.hatType)} × ${r.qty}${r.text ? ' · “' + A.esc(r.text) + '”' : ''}</small>${r.quotation ? `<small style="color:var(--accent-deep);font-weight:600">${L({ th: 'ใบเสนอราคา', en: 'Quote' })} ${A.esc(r.quotation.no || '')} · ${A.money(r.quotation.total)}</small>` : ''}</div>
        <div>${A.statusBadge('custom', r.status)}</div>
      </div>`).join('') : `<div class="empty-state" style="padding:32px 16px"><b>${L({ th: 'ยังไม่มีคำขอสั่งทำ', en: 'No custom requests yet' })}</b><div style="margin-top:12px"><a class="btn btn-sm" href="custom-order.html">${L({ th: 'ส่งคำขอสั่งทำ', en: 'Start a custom order' })}</a></div></div>`;

    const leadRows = leads.length ? leads.map(r => `<div class="list-item"><div><b>${A.esc(r.no)} · ${A.esc(r.company)}</b><small>${A.dt(r.createdAt)} · ${r.qty} ${L({ th: 'ใบ', en: 'pcs' })}</small></div><div><span class="badge ${r.status === 'won' ? 'ok' : r.status === 'lost' ? 'danger' : 'info'}">${A.esc(L({ new: { th: 'ใหม่', en: 'New' }, contacted: { th: 'ติดต่อแล้ว', en: 'Contacted' }, quoted: { th: 'เสนอราคาแล้ว', en: 'Quoted' }, won: { th: 'ปิดการขาย', en: 'Won' }, lost: { th: 'ไม่ได้สั่ง', en: 'Lost' } }[r.status] || r.status))}</span></div></div>`).join('') : `<div class="empty-state" style="padding:32px 16px"><b>${L({ th: 'ยังไม่มีคำขอขายส่ง', en: 'No wholesale requests yet' })}</b><div style="margin-top:12px"><a class="btn btn-sm" href="wholesale.html">${L({ th: 'ขอใบเสนอราคาขายส่ง', en: 'Request a quote' })}</a></div></div>`;

    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.account')}</span></div>
      <h1 class="page-title">${L({ th: 'บัญชีของฉัน', en: 'MY ACCOUNT' })}</h1>
      <p class="section-sub" style="margin-top:12px;max-width:680px">${L({ th: 'ดูคำสั่งซื้อ คำขอสั่งทำ และคำขอขายส่งของคุณ (โหมดเดโม: ข้อมูลถูกเก็บไว้ในเบราว์เซอร์เครื่องนี้ ยังไม่มีระบบล็อกอินจริง)', en: 'View your orders, custom requests and wholesale enquiries. (Demo mode: data lives in this browser only — no real login yet.)' })}</p>
    </div></section>
    <section class="container acct-grid">
      <div class="acct-card" style="grid-column:1/-1">
        <h3>${L({ th: 'คำสั่งซื้อของฉัน', en: 'My orders' })} <span class="hint">${orders.length} ${L({ th: 'รายการ', en: 'orders' })}</span></h3>
        ${orderRows}
      </div>
      <div class="acct-card">
        <h3>${L({ th: 'คำขอสั่งทำ', en: 'Custom requests' })} <span class="hint">${customs.length}</span></h3>
        ${customRows}
      </div>
      <div class="acct-card">
        <h3>${L({ th: 'คำขอขายส่ง', en: 'Wholesale enquiries' })} <span class="hint">${leads.length}</span></h3>
        ${leadRows}
      </div>
      <div class="acct-card" style="grid-column:1/-1">
        <h3>${L({ th: 'ข้อมูลติดต่อของฉัน', en: 'My contact details' })} <span class="hint">${L({ th: 'ใช้กรอกอัตโนมัติในฟอร์ม (เดโม)', en: 'For form prefill (demo)' })}</span></h3>
        <div class="form-grid">
          <div class="field"><label for="pfName">${L({ th: 'ชื่อ-นามสกุล', en: 'Full name' })}</label><input id="pfName" class="input" value="${A.esc(profile.name || '')}"></div>
          <div class="field"><label for="pfEmail">${L({ th: 'อีเมล', en: 'Email' })}</label><input id="pfEmail" type="email" class="input" value="${A.esc(profile.email || '')}"></div>
          <div class="field"><label for="pfPhone">${L({ th: 'เบอร์โทรศัพท์', en: 'Phone' })}</label><input id="pfPhone" class="input" value="${A.esc(profile.phone || '')}"></div>
          <div class="field" style="justify-content:flex-end"><button type="button" class="btn" onclick="AJHAccount.saveProfile()">${A.t('act.save')} ${A.icon('check')}</button></div>
        </div>
      </div>
    </section>`;
  }

  A.page(render);
})();
