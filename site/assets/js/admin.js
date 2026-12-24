/* Admin back-office (client-side demo) — password gate is NOT real security */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const PASS = 'akejj2026';
  const SESSION_KEY = 'ajh_admin_ok';
  const PROFILE_KEY = 'ajh_profile_v1';
  const WH_LABEL = { new: { th: 'ใหม่', en: 'New' }, contacted: { th: 'ติดต่อแล้ว', en: 'Contacted' }, quoted: { th: 'เสนอราคาแล้ว', en: 'Quoted' }, won: { th: 'ปิดการขาย', en: 'Won' }, lost: { th: 'ไม่ได้สั่ง', en: 'Lost' } };
  const state = { tab: (location.hash || '#overview').slice(1) || 'overview' };
  const TABS = [['overview', 'ภาพรวม', 'home'], ['orders', 'คำสั่งซื้อ', 'box'], ['payments', 'ตรวจสอบการชำระเงิน', 'card'], ['custom', 'งานสั่งทำ', 'pen'], ['production', 'งานผลิต & QC', 'layers'], ['wholesale', 'ขายส่ง', 'truck'], ['messages', 'ข้อความติดต่อ', 'chat'], ['products', 'สินค้า', 'bag'], ['settings', 'ตั้งค่าร้าน', 'settings'], ['data', 'ข้อมูล & สำรอง', 'download']];
  const CUSTOM_FLOW = D.customFlow;

  const authed = () => sessionStorage.getItem(SESSION_KEY) === '1';

  window.AJHAdmin = {
    login() {
      const el = document.getElementById('adPass'); const v = el ? el.value : '';
      if (v !== PASS) { A.toast('รหัสผ่านไม่ถูกต้อง (ค่าเริ่มต้น: akejj2026)', 'err'); if (el) { el.classList.add('invalid'); el.focus(); } return; }
      sessionStorage.setItem(SESSION_KEY, '1'); render();
    },
    logout() { sessionStorage.removeItem(SESSION_KEY); render(); },
    tab(t) { state.tab = t; try { history.replaceState(null, '', '#' + t); } catch (e) {} render(); window.scrollTo({ top: 0 }); },

    orderAction(no, action) {
      const o = A.orders.find(no); if (!o) return;
      const now = new Date().toISOString();
      if (action === 'verify') {
        o.payment = Object.assign(o.payment || {}, { status: 'verified', verifiedAt: now });
        if (!A.orders.setStatus(no, 'paid')) return;
        o.status = 'paid';
        const cur = A.orders.find(no); cur.payment = o.payment; A.orders.upsert(cur);
        A.toast(no + ' → ชำระเงินแล้ว', 'ok');
      } else if (action === 'reject') {
        const reason = prompt(L({ th: 'เหตุผลที่หลักฐานไม่ผ่าน:', en: 'Reason for rejecting the proof:' }) || '', 'ยอดเงินไม่ตรง / ภาพสลิปไม่ชัด');
        if (reason === null) return;
        const cur = A.orders.find(no); cur.payment = Object.assign(cur.payment || {}, { status: 'rejected', rejectionReason: reason }); cur.status = 'payment_rejected';
        cur.history = cur.history || []; cur.history.push({ status: 'payment_rejected', at: now, note: reason });
        A.orders.upsert(cur); A.toast(no + ' → หลักฐานไม่ผ่าน', 'err');
      } else if (action === 'prepare') A.orders.setStatus(no, 'processing');
      else if (action === 'ship') A.orders.setStatus(no, 'shipped');
      else if (action === 'complete') A.orders.setStatus(no, 'completed');
      else if (action === 'cancel') { if (!confirm('ยกเลิกคำสั่งซื้อ ' + no + ' ?')) return; A.orders.setStatus(no, 'cancelled'); }
      render();
    },

    customSet(id, status) {
      const r = A.custom.find(id); if (!r) return;
      r.status = status; r.history = r.history || []; r.history.push({ status, at: new Date().toISOString() });
      A.custom.update(id, r);
      if (status === 'production') A.jobs.createForCustom(r);
      A.toast(r.no + ' → ' + A.status('custom', status), 'ok'); render();
    },
    customNext(id) {
      const r = A.custom.find(id); if (!r) return;
      const i = CUSTOM_FLOW.indexOf(r.status); if (i < 0 || i >= CUSTOM_FLOW.length - 1) return;
      const next = CUSTOM_FLOW[i + 1];
      if (next === 'quoted' && !r.quotation) {
        const unit = 220, total = unit * r.qty; const d = new Date(Date.now() + 14 * 864e5);
        r.quotation = { no: 'QT-' + r.no.slice(4), items: [{ desc: { th: 'งานปักตามแบบ (ราคาเดโม)', en: 'Custom embroidery (demo price)' }, qty: r.qty, unit }], subtotal: total, discount: 0, shipping: 0, total, validUntil: d.toISOString().slice(0, 10) };
        A.custom.update(id, r);
      }
      if (next === 'production') { const cur = A.custom.find(id); cur.status = 'production'; cur.history = cur.history || []; cur.history.push({ status: 'production', at: new Date().toISOString() }); A.custom.update(id, cur); A.jobs.createForCustom(cur); A.toast(cur.no + ' → อยู่ระหว่างผลิต (สร้างงานผลิตแล้ว)', 'ok'); render(); return; }
      window.AJHAdmin.customSet(id, next);
    },

    wholesaleSet(id, status) { A.wholesale.update(id, { status }); render(); A.toast('อัปเดตสถานะแล้ว', 'ok'); },

    jobNext(id) {
      const j = A.jobs.find(id); if (!j) return;
      const cur = j.stages[j.stageIndex]; if (!cur) return;
      const notes = prompt(L({ th: 'บันทึกหมายเหตุสำหรับขั้น "' + A.status('stage', cur.key) + '" (เว้นว่างได้):', en: 'Note for "' + A.status('stage', cur.key) + '" (optional):' }) || '', '');
      if (notes === null) return;
      const updated = A.jobs.advance(id, notes);
      if (updated && updated.refType === 'custom') {
        const r = A.custom.find(updated.refId);
        if (r) {
          if (updated.stageIndex >= updated.stages.length) {
            r.status = 'ready_to_ship'; r.history = r.history || []; r.history.push({ status: 'ready_to_ship', at: new Date().toISOString(), note: 'ผลิตและ QC ครบทุกขั้นตอน' }); A.custom.update(r.id, r);
          } else if (updated.stageIndex >= updated.stages.length - 2 && r.status === 'production') {
            r.status = 'quality_check'; r.history = r.history || []; r.history.push({ status: 'quality_check', at: new Date().toISOString() }); A.custom.update(r.id, r);
          }
        }
      }
      A.toast('อัปเดตขั้นตอนการผลิตแล้ว', 'ok'); render();
    },

    saveSettings() {
      const g = id => { const el = document.getElementById(id); return el ? el.value.trim() : ''; };
      const cur = A.settings();
      const st = Object.assign({}, cur, {
        email: g('stEmail'), line: g('stLine'), facebook: g('stFb'), phone: g('stPhone'), promptpay: g('stPromptpay'),
        address: { th: g('stAddrTh'), en: g('stAddrEn') }, hours: { th: g('stHoursTh'), en: g('stHoursEn') },
        bank: { bank: g('stBank'), account: g('stAccount'), holder: g('stHolder') },
        shippingFee: Math.max(0, parseInt(g('stShipFee'), 10) || 0), freeShipMin: Math.max(0, parseInt(g('stFreeMin'), 10) || 0)
      });
      A.set(A.KEYS.settings, st); A.toast('บันทึกการตั้งค่าแล้ว', 'ok'); render();
    },
    exportText() {
      const out = {}; [A.KEYS.orders, A.KEYS.custom, A.KEYS.wholesale, A.KEYS.jobs, A.KEYS.msgs, A.KEYS.settings, A.KEYS.cart, PROFILE_KEY].forEach(k => { out[k] = A.get(k, null); });
      return JSON.stringify({ exportedAt: new Date().toISOString(), app: 'Ake.JJ.Hats demo', data: out }, null, 2);
    },
    copyExport() { A.copy(window.AJHAdmin.exportText(), 'คัดลอก JSON แล้ว'); },
    downloadExport() {
      const blob = new Blob([window.AJHAdmin.exportText()], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'akejjh-backup-' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); URL.revokeObjectURL(a.href);
    },
    importData() {
      const el = document.getElementById('importArea'); if (!el) return;
      try {
        const parsed = JSON.parse(el.value); const data = parsed.data || parsed;
        Object.keys(data).forEach(k => { if (k.indexOf('ajh_') === 0 || k === PROFILE_KEY) A.set(k, data[k]); });
        A.toast('นำเข้าข้อมูลแล้ว กำลังโหลดใหม่...', 'ok'); setTimeout(() => location.reload(), 700);
      } catch (e) { A.toast('JSON ไม่ถูกต้อง: ' + e.message, 'err'); }
    },
    reset() {
      if (!confirm('ล้างข้อมูลเดโมทั้งหมด (คำสั่งซื้อ คำขอ งานผลิต ข้อความ ตั้งค่า) และโหลดหน้าใหม่?')) return;
      Object.keys(localStorage).filter(k => k.indexOf('ajh_') === 0).forEach(k => localStorage.removeItem(k));
      localStorage.removeItem(PROFILE_KEY); sessionStorage.removeItem(SESSION_KEY); location.reload();
    },
    orderDetail(no) {
      const o = A.orders.find(no); if (!o) return;
      const c = o.customer || {};
      A.modal(`<div style="padding:28px">
        <div class="eyebrow">${L({ th: 'รายละเอียดคำสั่งซื้อ', en: 'Order detail' })}</div>
        <h3 style="font-size:24px;font-weight:900;margin:8px 0 4px">${A.esc(o.no)} ${A.statusBadge('order', o.status)}</h3>
        <p class="hint" style="margin-bottom:16px">${A.dt(o.createdAt)}</p>
        <div class="mini-items">${(o.items || []).map(it => { const p = A.product(it.id); const color = p ? (p.colors.find(x => x.id === it.colorId) || p.colors[0]) : null; return `<div class="mini-item"><span class="thumb" style="background:${p ? p.art.backdrop : '#eee'}">${p ? A.hatFor(p, color) : ''}</span><span><b>${A.esc(L(it.name))}</b><small>${it.colorName ? A.esc(L(it.colorName)) + ' · ' : ''}${A.esc(it.size)} × ${it.qty}${it.addon ? ' · +ปักชื่อ “' + A.esc(it.addonText || '') + '”' : ''}</small></span><span class="amt">${A.money(it.unitPrice * it.qty)}</span></div>`; }).join('')}</div>
        <div class="sum-row"><span>ยอดรวมสินค้า</span><span>${A.money(o.subtotal)}</span></div>
        <div class="sum-row"><span>ค่าจัดส่ง</span><span>${A.money(o.shipping)}</span></div>
        <div class="sum-row total" style="font-size:16px"><span>รวมทั้งสิ้น</span><span>${A.money(o.total)}</span></div>
        <div class="order-grid" style="grid-template-columns:1fr 1fr">
          <div class="order-box"><h4>ผู้สั่งซื้อ</h4><p style="font-size:13px;line-height:1.7">${A.esc(c.name || '')}<br>${A.esc(c.phone || '')}<br>${A.esc(c.email || '')}<br>${A.esc([c.address, c.subdistrict, c.district, c.province, c.postcode].filter(Boolean).join(' '))}</p></div>
          <div class="order-box"><h4>การชำระเงิน</h4><p style="font-size:13px;line-height:1.7">วิธี: ${(o.payment || {}).method === 'promptpay' ? 'PromptPay' : 'โอนผ่านธนาคาร'}<br>สถานะ: ${A.esc((o.payment || {}).status || '—')}<br>หลักฐาน: ${(o.proofs || []).length ? (o.proofs || []).map(p => A.esc(p.name) + ' (' + A.dt(p.at) + ')').join('<br>') : 'ยังไม่มี'}</p></div>
        </div>
        <h4 style="font-size:13px;font-weight:800;color:var(--muted);text-transform:uppercase;letter-spacing:.06em;margin:18px 0 8px">ประวัติสถานะ</h4>
        ${(o.history || []).map(h => `<div class="list-item"><span>${A.esc(A.status('order', h.status))}</span><small style="color:var(--muted)">${A.dt(h.at)}${h.note ? ' · ' + A.esc(h.note) : ''}</small></div>`).join('')}
      </div>`);
    }
  };

  /* ---------- views ---------- */
  function head(title, sub) {
    return `<div class="admin-top"><div><h1>${title}</h1><p>${sub}</p></div><div style="display:flex;gap:8px;flex-wrap:wrap"><a class="btn btn-ghost btn-sm" href="index.html" target="_blank" rel="noopener">ดูหน้าร้าน ${A.icon('arrowUp')}</a><button class="btn btn-ghost btn-sm" onclick="AJHAdmin.logout()">ออกจากระบบ</button></div></div>`;
  }
  function statusBadge(t, k) { return A.statusBadge(t, k); }

  function overview() {
    const orders = A.orders.all(), customs = A.custom.all(), leads = A.wholesale.all(), jobs = A.jobs.all(), msgs = A.messages.all();
    const pendingPay = orders.filter(o => o.status === 'payment_review').length;
    const revenue = orders.filter(o => ['paid', 'processing', 'shipped', 'completed'].includes(o.status)).reduce((s, o) => s + o.total, 0);
    const activeCustom = customs.filter(c => !['completed', 'rejected', 'cancelled'].includes(c.status)).length;
    const activeJobs = jobs.filter(j => j.stageIndex < j.stages.length).length;
    const counts = {}; customs.forEach(c => counts[c.status] = (counts[c.status] || 0) + 1);
    return head('ภาพรวมร้าน', 'ข้อมูลตัวอย่างจากเบราว์เซอร์นี้ · อัปเดตล่าสุดเมื่อเปิดหน้า') + `
      <div class="kpi-grid">
        <div class="kpi"><small>คำสั่งซื้อทั้งหมด</small><b>${orders.length}</b><span>ยอดขายที่ชำระแล้ว ${A.money(revenue)}</span></div>
        <div class="kpi"><small>รอตรวจสอบการชำระเงิน</small><b>${pendingPay}</b><span>${pendingPay ? 'ต้องตรวจสอบสลิป' : 'ไม่มีรายการค้าง'}</span></div>
        <div class="kpi"><small>งานสั่งทำที่ดำเนินอยู่</small><b>${activeCustom}</b><span>งานผลิตที่ยังไม่เสร็จ ${activeJobs}</span></div>
        <div class="kpi"><small>ข้อความ / คำขอขายส่ง</small><b>${msgs.length + leads.length}</b><span>ข้อความ ${msgs.length} · ขายส่ง ${leads.length}</span></div>
      </div>
      <div class="admin-flex">
        <div class="panel-box"><h3>คำสั่งซื้อล่าสุด <button class="btn btn-ghost btn-xs" onclick="AJHAdmin.tab('orders')">ดูทั้งหมด</button></h3>
          ${orders.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>เลขที่</th><th>ลูกค้า</th><th>ยอดรวม</th><th>สถานะ</th><th></th></tr></thead><tbody>${orders.slice(0, 6).map(o => `<tr><td><b>${A.esc(o.no)}</b><small>${A.dt(o.createdAt)}</small></td><td>${A.esc((o.customer || {}).name || '—')}</td><td>${A.money(o.total)}</td><td>${statusBadge('order', o.status)}</td><td><button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderDetail('${o.no}')">ดู</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state" style="padding:30px">ยังไม่มีคำสั่งซื้อ</div>`}
        </div>
        <div class="panel-box"><h3>คิวงานสั่งทำ</h3>
          ${customs.length ? customs.slice(0, 6).map(c => `<div class="list-item"><div><b>${A.esc(c.no)}</b><small>${A.esc(c.customer ? c.customer.name : '')} · ${c.qty} ใบ</small></div>${statusBadge('custom', c.status)}</div>`).join('') : `<div class="empty-state" style="padding:30px">ยังไม่มีคำขอสั่งทำ</div>`}
          <button class="btn btn-ghost btn-sm btn-block" style="margin-top:12px" onclick="AJHAdmin.tab('custom')">จัดการงานสั่งทำ</button>
        </div>
      </div>`;
  }

  function ordersView() {
    const orders = A.orders.all();
    const rows = orders.map(o => {
      let acts = '';
      if (o.status === 'payment_review') acts = `<button class="btn btn-xs" onclick="AJHAdmin.orderAction('${o.no}','verify')">ยืนยันชำระเงิน</button><button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderAction('${o.no}','reject')">ไม่ผ่าน</button>`;
      else if (o.status === 'pending_payment') acts = `<button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderAction('${o.no}','cancel')">ยกเลิก</button>`;
      else if (o.status === 'paid') acts = `<button class="btn btn-xs" onclick="AJHAdmin.orderAction('${o.no}','prepare')">เริ่มเตรียมสินค้า</button>`;
      else if (o.status === 'processing') acts = `<button class="btn btn-xs" onclick="AJHAdmin.orderAction('${o.no}','ship')">จัดส่งแล้ว</button>`;
      else if (o.status === 'shipped') acts = `<button class="btn btn-xs" onclick="AJHAdmin.orderAction('${o.no}','complete')">สำเร็จ</button>`;
      return `<tr><td><b>${A.esc(o.no)}</b><small>${A.dt(o.createdAt)}</small></td><td>${A.esc((o.customer || {}).name || '—')}<small>${A.esc((o.customer || {}).phone || '')}</small></td><td>${(o.items || []).length} รายการ<small>${A.money(o.total)}</small></td><td>${D.orderFlow.indexOf(o.status) >= 0 ? D.orderFlow.map((s, i) => i <= D.orderFlow.indexOf(o.status) ? '●' : '○').join(' ') : '—'}<small>${(o.payment || {}).method === 'promptpay' ? 'PromptPay' : 'โอนธนาคาร'}</small></td><td>${statusBadge('order', o.status)}</td><td><div class="tbl-actions"><button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderDetail('${o.no}')">รายละเอียด</button>${acts}</div></td></tr>`;
    }).join('');
    return head('คำสั่งซื้อ', 'ตรวจสอบสลิป ยืนยันการชำระเงิน และอัปเดตสถานะการจัดส่ง') + `<div class="panel-box"><h3>ทั้งหมด ${orders.length} รายการ</h3>${orders.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>เลขที่</th><th>ลูกค้า</th><th>รายการ</th><th>ความคืบหน้า</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<div class="empty-state">ยังไม่มีคำสั่งซื้อ</div>`}</div>`;
  }

  function paymentsView() {
    const all = A.orders.all();
    const review = all.filter(o => o.status === 'payment_review');
    const recent = all.filter(o => ['paid', 'processing', 'shipped', 'completed', 'payment_rejected'].includes(o.status)).slice(0, 8);
    return head('ตรวจสอบการชำระเงิน', 'หลักฐานการโอนจากลูกค้าต้องได้รับการยืนยันโดยเจ้าหน้าที่ก่อนถือว่าชำระแล้ว') + `
      <div class="panel-box"><h3>รอตรวจสอบ (${review.length})</h3>
        ${review.length ? review.map(o => `<div class="job-card"><h4><span>${A.esc(o.no)} · ${A.money(o.total)} · ${(o.payment || {}).method === 'promptpay' ? 'PromptPay' : 'โอนผ่านธนาคาร'}</span>${statusBadge('order', o.status)}</h4>
          <p style="font-size:13px;color:var(--muted);margin:6px 0 10px">ลูกค้า: ${A.esc((o.customer || {}).name || '—')} · ${A.esc((o.customer || {}).email || '')} · ${A.dt(o.createdAt)}</p>
          <div style="font-size:13px;margin-bottom:12px">หลักฐาน: ${(o.proofs || []).length ? (o.proofs || []).map(p => `<span class="badge muted">${A.esc(p.name)} · ${A.dt(p.at)}</span>`).join(' ') : '<span class="badge warn">ยังไม่แนบสลิป</span>'}</div>
          <div class="tbl-actions"><button class="btn btn-xs" onclick="AJHAdmin.orderAction('${o.no}','verify')">ยืนยันยอดและชำระแล้ว</button><button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderAction('${o.no}','reject')">หลักฐานไม่ผ่าน</button><button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderDetail('${o.no}')">ดูรายละเอียด</button></div></div>`).join('') : `<div class="empty-state" style="padding:34px">ไม่มีรายการรอตรวจสอบในขณะนี้${A.orders.find('AJH-261218-DEMO') ? '' : ''}</div>`}
      </div>
      <div class="panel-box"><h3>รายการล่าสุด</h3>
        ${recent.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>เลขที่</th><th>ยอดรวม</th><th>วิธี</th><th>สถานะการชำระเงิน</th><th></th></tr></thead><tbody>${recent.map(o => `<tr><td><b>${A.esc(o.no)}</b><small>${A.dt(o.createdAt)}</small></td><td>${A.money(o.total)}</td><td>${(o.payment || {}).method === 'promptpay' ? 'PromptPay' : 'โอนธนาคาร'}</td><td>${statusBadge('order', o.status)}</td><td><button class="btn btn-ghost btn-xs" onclick="AJHAdmin.orderDetail('${o.no}')">ดู</button></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state" style="padding:30px">ยังไม่มีประวัติ</div>`}
      </div>`;
  }

  function customView() {
    const list = A.custom.all();
    const rows = list.map(r => {
      const idx = CUSTOM_FLOW.indexOf(r.status);
      const next = idx >= 0 && idx < CUSTOM_FLOW.length - 1 ? CUSTOM_FLOW[idx + 1] : null;
      const job = A.jobs.all().find(j => j.refType === 'custom' && j.refId === r.id);
      return `<tr>
        <td><b>${A.esc(r.no)}</b><small>${A.dt(r.createdAt)}</small></td>
        <td>${A.esc(r.customer ? r.customer.name : '')}<small>${A.esc(r.customer ? r.customer.email : '')}</small></td>
        <td>${A.esc(r.hatTypeLabel ? L(r.hatTypeLabel) : r.hatType)} × ${r.qty}<small>${r.text ? '“' + A.esc(r.text) + '”' : 'ไม่มีข้อความ'}${r.artworkName ? ' · ไฟล์: ' + A.esc(r.artworkName) : ''}</small></td>
        <td>${r.quotation ? `${A.money(r.quotation.total)}<small>${A.esc(r.quotation.no || '')}</small>` : '<span class="hint">ยังไม่ออกใบเสนอราคา</span>'}</td>
        <td>${statusBadge('custom', r.status)}${job ? `<small>${A.esc(job.no)} · ${job.stageIndex >= job.stages.length ? 'เสร็จแล้ว' : A.esc(A.status('stage', job.stages[job.stageIndex].key))}</small>` : ''}</td>
        <td><div class="tbl-actions">${next ? `<button class="btn btn-xs" onclick="AJHAdmin.customNext('${r.id}')">ถัดไป: ${A.esc(A.status('custom', next))}</button>` : ''}${r.status === 'production' && !job ? `<button class="btn btn-xs" onclick="AJHAdmin.customNext('${r.id}')">สร้างงานผลิต</button>` : ''}${!['rejected', 'cancelled', 'completed'].includes(r.status) ? `<button class="btn btn-ghost btn-xs" onclick="AJHAdmin.customSet('${r.id}','rejected')">ไม่รับงาน</button>` : ''}</div></td>
      </tr>`;
    }).join('');
    return head('งานสั่งทำ & ใบเสนอราคา', 'ไล่สถานะ submitted → reviewing → quoted → awaiting_approval → approved → deposit_pending → production') + `<div class="panel-box"><h3>คำขอทั้งหมด ${list.length} รายการ <span class="hint" style="font-weight:500">ราคาในใบเสนอราคาที่สร้างอัตโนมัติเป็นราคาเดโม</span></h3>${list.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>เลขที่</th><th>ลูกค้า</th><th>รายละเอียด</th><th>ใบเสนอราคา</th><th>สถานะ</th><th>จัดการ</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<div class="empty-state">ยังไม่มีคำขอสั่งทำ</div>`}</div>`;
  }

  function productionView() {
    const jobs = A.jobs.all();
    return head('งานผลิต & ตรวจคุณภาพ (QC)', 'แต่ละงานมีขั้นตอน artwork_review → materials_preparation → embroidery → finishing → quality_check → packing พร้อมบันทึกเวลาและผู้ดำเนินการ') + `
      ${jobs.length ? jobs.map(j => {
        const pct = Math.round(j.stageIndex / j.stages.length * 100);
        return `<div class="job-card">
          <h4><span>${A.esc(j.no)} · ${A.esc(j.title)}</span>${j.stageIndex >= j.stages.length ? '<span class="badge ok">ผลิตเสร็จแล้ว</span>' : `<span class="badge info">ขั้นที่ ${j.stageIndex + 1}/${j.stages.length}</span>`}</h4>
          <p class="hint">อ้างอิง: ${A.esc(j.refId)} · สร้างเมื่อ ${A.dt(j.createdAt)} · ความคืบหน้า ${pct}%</p>
          <div class="stage-trail" style="margin:10px 0">${j.stages.map((s, i) => `<span class="stage-dot ${s.done ? 'done' : (i === j.stageIndex ? 'now' : '')}">${A.esc(A.status('stage', s.key))}</span>`).join('')}</div>
          <div class="job-stages">${j.stages.map((s, i) => `<div class="job-stage ${s.done ? 'done' : (i === j.stageIndex ? 'now' : '')}"><span class="sd">${s.done ? '✓' : ''}</span><span>${A.esc(A.status('stage', s.key))}</span>${s.done && s.at ? `<span class="hint">· ${A.dt(s.at)}${s.notes ? ' · ' + A.esc(s.notes) : ''}</span>` : ''}</div>`).join('')}</div>
          ${j.stageIndex < j.stages.length ? `<button class="btn btn-sm" onclick="AJHAdmin.jobNext('${j.id}')">ทำงานขั้น "${A.esc(A.status('stage', j.stages[j.stageIndex].key))}" เสร็จสิ้น ${A.icon('check')}</button>` : `<span class="badge ok">ครบทุกขั้นตอน — สินค้าพร้อมส่งมอบ</span>`}
        </div>`;
      }).join('') : `<div class="panel-box"><div class="empty-state">ยังไม่มีงานผลิต — เปิดงานผลิตได้จากแท็บ "งานสั่งทำ" เมื่อคำขออยู่ในขั้น production</div></div>`}`;
  }

  function wholesaleView() {
    const list = A.wholesale.all();
    return head('คำขอขายส่ง', 'ติดตามลูกค้าองค์กรและทีม พร้อมสถานะการเสนอราคา') + `<div class="panel-box"><h3>คำขอทั้งหมด ${list.length} รายการ</h3>
      ${list.length ? `<div class="table-wrap"><table class="tbl"><thead><tr><th>เลขที่</th><th>บริษัท / ผู้ติดต่อ</th><th>จำนวน</th><th>รายละเอียด</th><th>สถานะ</th></tr></thead><tbody>${list.map(w => `<tr><td><b>${A.esc(w.no)}</b><small>${A.dt(w.createdAt)}</small></td><td>${A.esc(w.company)}<small>${A.esc(w.contact)} · ${A.esc(w.email)} · ${A.esc(w.phone)}</small></td><td>${w.qty} ใบ</td><td style="max-width:280px;font-size:12.5px">${A.esc(w.requirements)}</td><td><select class="input" style="padding:7px 34px 7px 12px;font-size:12.5px;height:36px;width:auto" onchange="AJHAdmin.wholesaleSet('${w.id}',this.value)">${Object.keys(WH_LABEL).map(k => `<option value="${k}" ${k === w.status ? 'selected' : ''}>${A.esc(L(WH_LABEL[k]))}</option>`).join('')}</select></td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-state">ยังไม่มีคำขอขายส่ง</div>`}
    </div>`;
  }

  function messagesView() {
    const list = A.messages.all();
    const S = { general: 'สอบถามทั่วไป', product: 'สอบถามสินค้า', custom: 'งานสั่งทำ / ปักโลโก้', wholesale: 'ขายส่ง / องค์กร', order: 'เรื่องคำสั่งซื้อ' };
    return head('ข้อความติดต่อจากลูกค้า', 'ข้อความที่ส่งผ่านหน้าติดต่อของเว็บไซต์ (เดโม: เก็บในเบราว์เซอร์)') + `<div class="panel-box"><h3>ข้อความทั้งหมด ${list.length} รายการ</h3>
      ${list.length ? list.map(m => `<div class="job-card"><h4><span>${A.esc(m.name)} · <span style="font-weight:500;color:var(--muted);font-size:13px">${A.esc(m.email)}${m.phone ? ' · ' + A.esc(m.phone) : ''}</span></span><span class="badge soft">${A.esc(S[m.subject] || m.subject)}</span></h4><p style="font-size:13.5px;line-height:1.75;margin-top:10px;white-space:pre-wrap">${A.esc(m.message)}</p><p class="hint" style="margin-top:8px">${A.dt(m.createdAt)}</p></div>`).join('') : `<div class="empty-state">ยังไม่มีข้อความ</div>`}
    </div>`;
  }

  function productsView() {
    const rows = D.products.map(p => `<tr><td style="width:64px"><span style="display:grid;place-items:center;width:52px;height:52px;border-radius:12px;background:${p.art.backdrop};padding:4px">${A.hat(p.art)}</span></td><td><b>${A.esc(L(p.name))}</b><small>${A.esc(p.id)}</small></td><td>${A.esc(L(A.cat(p.cat).name))}</td><td>${A.t('kind.' + p.kind)}</td><td>${A.money(p.price)}${p.oldPrice ? `<small style="text-decoration:line-through">${A.money(p.oldPrice)}</small>` : ''}</td><td>${p.kind === 'ready' ? p.stock : '∞'}</td><td>${p.featured ? A.icon('star') : '—'}</td></tr>`).join('');
    return head('สินค้าในแคตตาล็อก', 'รายการสินค้าอ่านจากไฟล์ assets/js/data.js (แก้ไขราคา/สต็อก/ข้อความได้ที่ไฟล์นั้น)') + `<div class="panel-box"><h3>สินค้าทั้งหมด ${D.products.length} รุ่น <span class="hint" style="font-weight:500">แสดงตามภาษาไทย/อังกฤษที่เลือกไว้ (หน้านี้ใช้ไทย)</span></h3><div class="table-wrap"><table class="tbl"><thead><tr><th></th><th>สินค้า</th><th>หมวดหมู่</th><th>ประเภท</th><th>ราคา</th><th>สต็อก</th><th>แนะนำ</th></tr></thead><tbody>${rows}</tbody></table></div></div>`;
  }

  function settingsView() {
    const s = A.settings();
    const esc = A.esc;
    return head('ตั้งค่าร้าน & ช่องทางชำระเงิน', 'ค่าที่บันทึกจะถูกใช้ในหน้าเว็บทั้งหมดทันที (เก็บในเบราว์เซอร์เครื่องนี้)') + `
      <div class="panel-box"><h3>ช่องทางติดต่อ</h3><div class="form-grid">
        <div class="field"><label for="stEmail">อีเมล</label><input id="stEmail" class="input" value="${esc(s.email)}"></div>
        <div class="field"><label for="stLine">LINE Official</label><input id="stLine" class="input" value="${esc(s.line)}"></div>
        <div class="field"><label for="stFb">ลิงก์ Facebook</label><input id="stFb" class="input" value="${esc(s.facebook)}"></div>
        <div class="field"><label for="stPhone">เบอร์โทรศัพท์ (ถ้ามี)</label><input id="stPhone" class="input" value="${esc(s.phone)}"></div>
        <div class="field"><label for="stAddrTh">ที่อยู่ร้าน (ไทย)</label><input id="stAddrTh" class="input" value="${esc(s.address.th || '')}"></div>
        <div class="field"><label for="stAddrEn">ที่อยู่ร้าน (English)</label><input id="stAddrEn" class="input" value="${esc(s.address.en || '')}"></div>
        <div class="field"><label for="stHoursTh">เวลาทำการ (ไทย)</label><input id="stHoursTh" class="input" value="${esc(s.hours.th || '')}"></div>
        <div class="field"><label for="stHoursEn">เวลาทำการ (English)</label><input id="stHoursEn" class="input" value="${esc(s.hours.en || '')}"></div>
      </div></div>
      <div class="panel-box"><h3>การชำระเงิน (แสดงในหน้าชำระเงิน / ติดตามคำสั่งซื้อ)</h3><div class="form-grid">
        <div class="field"><label for="stBank">ธนาคาร</label><input id="stBank" class="input" value="${esc(s.bank.bank)}"></div>
        <div class="field"><label for="stAccount">เลขที่บัญชี</label><input id="stAccount" class="input" value="${esc(s.bank.account)}"></div>
        <div class="field"><label for="stHolder">ชื่อบัญชี</label><input id="stHolder" class="input" value="${esc(s.bank.holder)}"></div>
        <div class="field"><label for="stPromptpay">PromptPay ID</label><input id="stPromptpay" class="input" value="${esc(s.promptpay)}"></div>
        <p class="form-note" style="grid-column:1/-1">⚠️ ค่าเริ่มต้นเป็นข้อมูลตัวอย่าง ต้องเปลี่ยนเป็นบัญชีจริงและเชื่อมต่อผู้ให้บริการชำระเงินที่ได้รับใบอนุญาตก่อนเปิดใช้จริง</p>
      </div></div>
      <div class="panel-box"><h3>การจัดส่ง</h3><div class="form-grid">
        <div class="field"><label for="stShipFee">ค่าจัดส่งปกติ (บาท)</label><input id="stShipFee" type="number" min="0" class="input" value="${s.shippingFee}"></div>
        <div class="field"><label for="stFreeMin">ยอดขั้นต่ำส่งฟรี (บาท)</label><input id="stFreeMin" type="number" min="0" class="input" value="${s.freeShipMin}"></div>
      </div></div>
      <button class="btn" onclick="AJHAdmin.saveSettings()">บันทึกการตั้งค่า ${A.icon('check')}</button>`;
  }

  function dataView() {
    return head('ข้อมูลเดโม & สำรองข้อมูล', 'ข้อมูลทั้งหมดเก็บใน localStorage ของเบราว์เซอร์เครื่องนี้ — ส่งออก/นำเข้าเพื่อย้ายเครื่องหรือสำรองได้') + `
      <div class="panel-box"><h3>สำรองข้อมูล (Export)</h3><p class="hint" style="margin-bottom:12px">คัดลอก JSON ด้านล่างไปเก็บไว้ หรือดาวน์โหลดเป็นไฟล์ .json</p>
        <textarea id="exportArea" class="import-area" readonly>${A.esc(window.AJHAdmin.exportText())}</textarea>
        <div class="tbl-actions" style="margin-top:12px"><button class="btn btn-sm" onclick="AJHAdmin.copyExport()">คัดลอก JSON</button><button class="btn btn-ghost btn-sm" onclick="AJHAdmin.downloadExport()">ดาวน์โหลด .json</button></div>
      </div>
      <div class="panel-box"><h3>นำเข้าข้อมูล (Import)</h3><p class="hint" style="margin-bottom:12px">วาง JSON ที่สำรองไว้แล้วกดนำเข้า — ข้อมูลเดิมในคีย์ที่เกี่ยวข้องจะถูกเขียนทับ</p>
        <textarea id="importArea" class="import-area" placeholder='{"data":{"ajh_orders_v1":[...]}}'></textarea>
        <div class="tbl-actions" style="margin-top:12px"><button class="btn btn-sm" onclick="AJHAdmin.importData()">นำเข้าข้อมูล</button><button class="btn btn-ghost btn-sm" onclick="AJHAdmin.reset()">ล้างข้อมูลเดโมทั้งหมด</button></div>
      </div>
      <p class="form-note">🔒 หน้าหลังบ้านนี้เป็นเดโมฝั่งไคลเอนต์ (รหัสผ่านเริ่มต้น akejj2026 อยู่ในซอร์สโค้ด) ไม่ใช่ระบบยืนยันตัวตนจริง — ระบบจริงต้องมี Laravel auth, roles/permissions, CSRF, audit log และตรวจสิทธิ์ทุก action ฝั่งเซิร์ฟเวอร์</p>`;
  }

  /* ---------- shell ---------- */
  function loginView() {
    return `<div class="admin-login"><div class="card">
      <a class="brand" href="index.html"><span class="brand-mark">${A.icon('crown')}</span><span class="brand-word">AKE.JJ.HATS<small>ADMIN DEMO</small></span></a>
      <h1>เข้าสู่ระบบหลังบ้าน</h1>
      <p>เดโมสำหรับจัดการคำสั่งซื้อ งานสั่งทำ งานผลิต และการตั้งค่าร้าน</p>
      <div class="field" style="margin-bottom:14px"><label for="adPass">รหัสผ่าน</label><input id="adPass" type="password" class="input" placeholder="รหัสผ่าน..." onkeydown="if(event.key==='Enter')AJHAdmin.login()"></div>
      <button class="btn btn-block" onclick="AJHAdmin.login()">${A.icon('lock')} เข้าสู่ระบบ</button>
      <p class="hint" style="margin-top:14px;text-align:center">รหัสผ่านเดโม: <b>akejj2026</b> · <a href="index.html" style="text-decoration:underline">กลับไปหน้าร้าน</a></p>
    </div></div>`;
  }

  function render() {
    const root = document.getElementById('adminApp'); if (!root) return;
    if (!authed()) { root.innerHTML = loginView(); return; }
    if (!TABS.some(t => t[0] === state.tab)) state.tab = 'overview';
    const views = { overview, orders: ordersView, payments: paymentsView, custom: customView, production: productionView, wholesale: wholesaleView, messages: messagesView, products: productsView, settings: settingsView, data: dataView };
    const pendingPay = A.orders.all().filter(o => o.status === 'payment_review').length;
    const activeCustom = A.custom.all().filter(c => !['completed', 'rejected', 'cancelled'].includes(c.status)).length;
    const cnt = { payments: pendingPay, custom: activeCustom };
    root.innerHTML = `<div class="admin-shell">
      <aside class="admin-side">
        <a class="brand" href="index.html"><span class="brand-mark">${A.icon('crown')}</span><span class="brand-word">AKE.JJ.HATS<small>BACK-OFFICE DEMO</small></span></a>
        ${TABS.map(([id, label, ico]) => `<button type="button" class="admin-nav-btn ${state.tab === id ? 'on' : ''}" onclick="AJHAdmin.tab('${id}')">${A.icon(ico)}${label}${cnt[id] ? `<span class="cnt">${cnt[id]}</span>` : ''}</button>`).join('')}
        <div class="admin-side-foot">เดโมเท่านั้น · ข้อมูลอยู่ใน localStorage<br><a href="index.html">← กลับไปหน้าร้าน</a></div>
      </aside>
      <main class="admin-main">${views[state.tab]()}</main>
    </div>`;
  }

  window.AJH_ADMIN_BOOT = function () { render(); };
  window.AJH_ADMIN_REFRESH = function () { render(); };
})();
