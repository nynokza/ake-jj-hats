/* Custom order request page (live SVG mockup preview) */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;

  const TYPES = [
    { v: 'baseball', art: 'cap', name: { th: 'หมวกแก๊ป (Baseball Cap)', en: 'Baseball Cap' } },
    { v: 'snapback', art: 'cap', name: { th: 'สแนปแบ็ก (Snapback)', en: 'Snapback' } },
    { v: 'trucker', art: 'trucker', name: { th: 'หมวกทรัคเกอร์ (Trucker)', en: 'Trucker Cap' } },
    { v: 'bucket', art: 'bucket', name: { th: 'หมวกบักเก็ต (Bucket Hat)', en: 'Bucket Hat' } },
    { v: 'beanie', art: 'beanie', name: { th: 'หมวกบีนี่ (Beanie)', en: 'Beanie' } }
  ];
  const COLORS = [
    { hex: '#171717', name: { th: 'ดำ', en: 'Black' } }, { hex: '#F5F1E8', name: { th: 'ครีม', en: 'Cream' } },
    { hex: '#1F2A44', name: { th: 'กรมท่า', en: 'Navy' } }, { hex: '#2F5FD0', name: { th: 'น้ำเงิน', en: 'Blue' } },
    { hex: '#B3272D', name: { th: 'แดง', en: 'Red' } }, { hex: '#5B3FA8', name: { th: 'ม่วง', en: 'Purple' } },
    { hex: '#3E4A34', name: { th: 'โอลีฟ', en: 'Olive' } }, { hex: '#C49A62', name: { th: 'น้ำตาล', en: 'Tan' } },
    { hex: '#8FC3DE', name: { th: 'ฟ้า', en: 'Sky' } }
  ];
  const THREADS = [
    { v: 'auto', name: { th: 'อัตโนมัติ (ตัดสี)', en: 'Auto contrast' } },
    { v: '#FFFFFF', name: { th: 'ขาว', en: 'White' } }, { v: '#171717', name: { th: 'ดำ', en: 'Black' } },
    { v: '#C49A62', name: { th: 'ทอง', en: 'Gold' } }, { v: '#E4573D', name: { th: 'แดง', en: 'Red' } },
    { v: '#2F5FD0', name: { th: 'น้ำเงิน', en: 'Blue' } }, { v: '#7CCB58', name: { th: 'เขียว', en: 'Green' } },
    { v: '#F7C7E0', name: { th: 'ชมพู', en: 'Pink' } }
  ];
  const POSITIONS = [
    { v: 'front', name: { th: 'ด้านหน้า', en: 'Front centre' } }, { v: 'side', name: { th: 'ด้านข้าง', en: 'Side panel' } },
    { v: 'back', name: { th: 'ด้านหลัง', en: 'Back' } }, { v: 'all', name: { th: 'หลายตำแหน่ง', en: 'Multiple positions' } }
  ];

  function isDark(hex) { const h = hex.replace('#', ''); const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16); return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < .55; }
  function shade(hex, amt) { const h = hex.replace('#', ''); const f = v => Math.max(0, Math.min(255, parseInt(v, 16) + amt)).toString(16).padStart(2, '0'); return '#' + f(h.slice(0, 2)) + f(h.slice(2, 4)) + f(h.slice(4, 6)); }

  const state = {
    type: 'baseball', color: '#171717', thread: 'auto', fileOk: false,
    form: { customer_name: '', customer_email: '', customer_phone: '', quantity: '12', embroidery_text: '', embroidery_position: 'front', notes: '', artwork_name: '' },
    errors: {}, done: null
  };

  // Prefill when arriving from a custom product page
  (function prefill() {
    const pid = new URLSearchParams(location.search).get('product'); const p = pid ? A.product(pid) : null;
    if (!p || p.kind !== 'custom') return;
    const map = { cap: 'baseball', trucker: 'trucker', bucket: 'bucket', beanie: 'beanie' };
    state.type = map[p.art.style] || 'baseball';
    state.color = p.colors[0].hex || p.art.crown;
    if (!COLORS.some(c => c.hex === state.color)) COLORS.push({ hex: state.color, name: p.colors[0].name });
    if (p.art.text && !/YOUR/i.test(p.art.text)) state.form.embroidery_text = p.art.text;
  })();

  function typeObj() { return TYPES.find(t => t.v === state.type) || TYPES[0]; }
  function colorObj() { return COLORS.find(c => c.hex === state.color) || COLORS[0]; }
  function threadObj() { return THREADS.find(t => t.v === state.thread) || THREADS[0]; }

  function previewArt() {
    const t = typeObj();
    const text = (state.form.embroidery_text || (t.art === 'beanie' ? 'AKE' : 'YOUR TEXT')).toUpperCase().slice(0, 16);
    const txtColor = state.thread === 'auto' ? (isDark(state.color) ? '#F5F1E8' : '#171717') : state.thread;
    const a = { style: t.art, crown: state.color, brim: t.art === 'bucket' ? shade(state.color, -14) : state.color, mesh: '#D9D2C5', cuff: t.art === 'beanie' ? shade(state.color, 14) : state.color, text, textColor: txtColor, accent: '#C49A62' };
    return A.hat(a);
  }

  window.AJHCustom = {
    f(key, val) { state.form[key] = val; if (key === 'embroidery_text') { const st = document.getElementById('previewStage'); if (st) st.innerHTML = previewArt(); } },
    setType(v) { state.type = v; render(); },
    setColor(hex) { state.color = hex; render(); },
    setThread(v) { state.thread = v; render(); },
    pick(input) {
      const f = input.files && input.files[0]; if (!f) return;
      const okExt = /\.(jpe?g|png|pdf|svg|ai|eps)$/i.test(f.name);
      if (!okExt) { A.toast(L({ th: 'รองรับไฟล์ JPG, PNG, PDF, SVG, AI, EPS', en: 'Supported: JPG, PNG, PDF, SVG, AI, EPS' }), 'err'); input.value = ''; return; }
      if (f.size > 10 * 1024 * 1024) { A.toast(L({ th: 'ไฟล์ต้องมีขนาดไม่เกิน 10 MB', en: 'File must be 10 MB or smaller' }), 'err'); input.value = ''; return; }
      state.form.artwork_name = f.name; state.fileOk = true;
      const lab = document.getElementById('artName'); if (lab) lab.textContent = f.name + ' · ' + (f.size / 1024).toFixed(0) + ' KB';
    },
    submit() {
      const f = state.form, e = {};
      if (!f.customer_name.trim()) e.customer_name = A.t('err.required');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.customer_email.trim())) e.customer_email = A.t('err.email');
      const qty = parseInt(f.quantity, 10);
      if (!qty || qty < 1 || qty > 100000) e.quantity = L({ th: 'กรุณาระบุจำนวนตั้งแต่ 1 ชิ้นขึ้นไป', en: 'Enter a quantity of at least 1' });
      state.errors = e;
      if (Object.keys(e).length) { render(); A.toast(A.t('toast.error'), 'err'); return; }
      const type = typeObj(), color = colorObj();
      const rec = A.custom.create({
        customer: { name: f.customer_name.trim(), email: f.customer_email.trim(), phone: f.customer_phone.trim() },
        hatType: type.v, hatTypeLabel: { th: type.name.th, en: type.name.en }, hatColor: { th: color.name.th, en: color.name.en, hex: color.hex },
        qty, text: f.embroidery_text.trim(), position: f.embroidery_position, thread: threadObj().v, notes: f.notes.trim(), artworkName: f.artwork_name || ''
      });
      state.done = rec; state.errors = {}; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    again() {
      state.done = null; state.errors = {}; state.fileOk = false;
      state.form = { customer_name: '', customer_email: '', customer_phone: '', quantity: '12', embroidery_text: '', embroidery_position: 'front', notes: '', artwork_name: '' };
      render();
    }
  };

  function successRender(rec) {
    const colorSwatch = `<span style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${rec.hatColor.hex};vertical-align:-2px;margin-right:5px;border:1px solid rgba(23,23,23,.2)"></span>`;
    const t = TYPES.find(x => x.v === rec.hatType);
    const p = POSITIONS.find(x => x.v === rec.position);
    const th = THREADS.find(x => x.v === rec.thread);
    return `<div class="form-card" style="max-width:720px;margin:0 auto">
      <div class="success-box">
        <div class="success-ico">${A.icon('check')}</div>
        <h3>${L({ th: 'ได้รับคำขอสั่งทำแล้ว!', en: 'Custom request received!' })}</h3>
        <p>${L({ th: 'ทีมงานจะตรวจสอบแบบและติดต่อกลับพร้อมใบเสนอราคาภายใน 1–2 วันทำการ', en: 'Our team will review your artwork and get back with a quotation within 1–2 business days.' })}</p>
        <div class="ref-chip">${L({ th: 'เลขที่คำขอ', en: 'Request no.' })}: ${A.esc(rec.no)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(rec.no)}')">${A.t('act.copy')}</button></div>
      </div>
      <dl class="pd-spec" style="margin-top:8px">
        <dt>${L({ th: 'ประเภทหมวก', en: 'Hat type' })}</dt><dd>${A.esc(L(t ? t.name : rec.hatTypeLabel))} × ${rec.qty} ${L({ th: 'ใบ', en: 'pcs' })}</dd>
        <dt>${L({ th: 'สีหมวก', en: 'Colour' })}</dt><dd>${colorSwatch}${A.esc(L(rec.hatColor))}</dd>
        <dt>${L({ th: 'ข้อความ/แบบ', en: 'Artwork / text' })}</dt><dd>${A.esc(rec.text || '—')} ${rec.artworkName ? `<span class="badge muted">${A.esc(rec.artworkName)}</span>` : ''}</dd>
        <dt>${L({ th: 'ตำแหน่งปัก', en: 'Position' })}</dt><dd>${A.esc(L(p ? p.name : rec.position))}</dd>
        <dt>${L({ th: 'สีด้าย', en: 'Thread' })}</dt><dd>${A.esc(L(th ? th.name : rec.thread))}</dd>
        <dt>${L({ th: 'ผู้ติดต่อ', en: 'Contact' })}</dt><dd>${A.esc(rec.customer.name)} · ${A.esc(rec.customer.email)}${rec.customer.phone ? ' · ' + A.esc(rec.customer.phone) : ''}</dd>
      </dl>
      <div class="badge info" style="margin-top:22px">${L({ th: 'ขั้นตอนถัดไป: ตรวจสอบแบบ → เสนอราคา → อนุมัติ → ผลิต', en: 'Next: artwork review → quotation → approval → production' })}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px">
        <a class="btn" href="account.html">${L({ th: 'ดูคำขอของฉัน', en: 'View my requests' })} ${A.icon('arrow')}</a>
        <button type="button" class="btn btn-ghost" onclick="AJHCustom.again()">${L({ th: 'ส่งคำขอใหม่', en: 'Submit another request' })}</button>
      </div>
      <p class="form-note" style="margin-top:16px">${L({ th: 'นี่คือเว็บไซต์เดโม — คำขอถูกบันทึกไว้ในเบราว์เซอร์ของคุณเท่านั้น ยังไม่ได้ส่งถึงร้านจริง', en: 'This is a demo website — the request is stored in your browser only and is not sent to the shop.' })}</p>
    </div>`;
  }

  function render() {
    const app = document.getElementById('app');
    const f = state.form, er = state.errors;
    const t = typeObj(), col = colorObj();
    const err = k => er[k] ? `<span class="form-error">${A.esc(er[k])}</span>` : '';
    const inputCls = k => 'input' + (er[k] ? ' invalid' : '');
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.custom')}</span></div>
      <h1 class="page-title" style="max-width:820px">${L({ th: 'ส่งแบบงานสั่งทำ', en: 'CUSTOM ORDER REQUEST' })}</h1>
      <p class="section-sub" style="margin-top:12px;max-width:680px">${L({ th: 'เลือกทรงหมวก สี และใส่ข้อความหรืออัปโหลดโลโก้ที่อยากปัก ทีมงานจะตรวจสอบและส่งใบเสนอราคาให้อนุมัติก่อนเริ่มผลิตทุกครั้ง', en: 'Choose the hat style, colour and your text or logo. We check feasibility, send a quotation and only start production after you approve.' })}</p>
    </div></section>
    <div class="container custom-layout"${state.done ? ' style="grid-template-columns:1fr"' : ''}>
      ${state.done ? successRender(state.done) : `
      <div class="preview-panel" style="background:#E7DCC8">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><span class="eyebrow" style="color:var(--ink)">${L({ th: 'ตัวอย่างแบบ (Mockup)', en: 'Live mockup' })}</span><span class="badge ink">${A.esc(L(t.name))}</span></div>
        <div class="preview-stage" id="previewStage" style="background:#F1E8D8">${previewArt()}</div>
        <div class="preview-meta"><span><b>${L({ th: 'สีหมวก', en: 'Hat colour' })}:</b> ${A.esc(L(col.name))}</span><span><b>${L({ th: 'สีด้าย', en: 'Thread' })}:</b> ${A.esc(L(threadObj().name))}</span><span><b>${L({ th: 'ตำแหน่ง', en: 'Position' })}:</b> ${A.esc(L((POSITIONS.find(p => p.v === f.embroidery_position) || POSITIONS[0]).name))}</span></div>
        <p class="form-note" style="color:rgba(23,23,23,.6)">${L({ th: 'ภาพตัวอย่างนี้เป็นภาพประกอบเพื่อให้เห็นแนวทางเท่านั้น งานจริงจะถูกตรวจแบบและยืนยันรายละเอียดอีกครั้งก่อนผลิต', en: 'This mockup is an illustration only. Final artwork is reviewed and confirmed with you before production.' })}</p>
      </div>
      <form class="form-card" novalidate onsubmit="event.preventDefault();AJHCustom.submit()">
        <div class="form-section-title">${L({ th: '1 · ข้อมูลผู้ติดต่อ', en: '1 · Your details' })}</div>
        <div class="form-grid">
          <div class="field"><label for="cName">${L({ th: 'ชื่อ-นามสกุล', en: 'Full name' })} <span class="req">*</span></label><input id="cName" class="${inputCls('customer_name')}" value="${A.esc(f.customer_name)}" oninput="AJHCustom.f('customer_name',this.value)">${err('customer_name')}</div>
          <div class="field"><label for="cPhone">${L({ th: 'เบอร์โทรศัพท์', en: 'Phone' })}</label><input id="cPhone" class="input" inputmode="tel" value="${A.esc(f.customer_phone)}" oninput="AJHCustom.f('customer_phone',this.value)"></div>
          <div class="field full"><label for="cEmail">${L({ th: 'อีเมล', en: 'Email' })} <span class="req">*</span></label><input id="cEmail" type="email" class="${inputCls('customer_email')}" value="${A.esc(f.customer_email)}" oninput="AJHCustom.f('customer_email',this.value)">${err('customer_email')}</div>
        </div>

        <div class="form-section-title">${L({ th: '2 · รายละเอียดหมวก', en: '2 · Hat details' })}</div>
        <div class="form-grid">
          <div class="field"><label for="cType">${L({ th: 'ประเภทหมวก', en: 'Hat type' })} <span class="req">*</span></label>
            <select id="cType" class="input" onchange="AJHCustom.setType(this.value)">${TYPES.map(x => `<option value="${x.v}" ${x.v === state.type ? 'selected' : ''}>${A.esc(L(x.name))}</option>`).join('')}</select>
          </div>
          <div class="field"><label for="cQty">${L({ th: 'จำนวน (ใบ)', en: 'Quantity (pcs)' })} <span class="req">*</span></label><input id="cQty" class="${inputCls('quantity')}" type="number" min="1" max="100000" value="${A.esc(f.quantity)}" oninput="AJHCustom.f('quantity',this.value)">${err('quantity')}</div>
          <div class="field full"><span class="field-label">${L({ th: 'สีหมวก', en: 'Hat colour' })} <span style="color:var(--muted);font-weight:500">${A.esc(L(col.name))}</span></span>
            <div class="color-dots" style="gap:9px">${COLORS.map(c => `<button type="button" class="color-dot ${c.hex === state.color ? 'on' : ''}" style="width:32px;height:32px;background:${c.hex}" title="${A.esc(L(c.name))}" aria-label="${A.esc(L(c.name))}" onclick="AJHCustom.setColor('${c.hex}')"></button>`).join('')}</div>
          </div>
          <div class="field"><label for="cPos">${L({ th: 'ตำแหน่งที่ต้องการปัก', en: 'Embroidery position' })}</label>
            <select id="cPos" class="input" onchange="AJHCustom.f('embroidery_position',this.value)">${POSITIONS.map(p => `<option value="${p.v}" ${p.v === f.embroidery_position ? 'selected' : ''}>${A.esc(L(p.name))}</option>`).join('')}</select>
          </div>
          <div class="field"><label for="cThread">${L({ th: 'สีด้าย', en: 'Thread colour' })}</label>
            <select id="cThread" class="input" onchange="AJHCustom.setThread(this.value)">${THREADS.map(x => `<option value="${x.v}" ${x.v === state.thread ? 'selected' : ''}>${A.esc(L(x.name))}</option>`).join('')}</select>
          </div>
          <div class="field full"><label for="cText">${L({ th: 'ข้อความที่ต้องการปัก', en: 'Embroidery text' })} <span class="hint">(${L({ th: 'ไม่บังคับ', en: 'optional' })})</span></label>
            <input id="cText" class="input" maxlength="60" value="${A.esc(f.embroidery_text)}" placeholder="${L({ th: 'เช่น AKE 2026 หรือชื่อแบรนด์ของคุณ', en: 'e.g. AKE 2026 or your brand name' })}" oninput="AJHCustom.f('embroidery_text',this.value)">
            <span class="hint">${L({ th: 'พิมพ์แล้วดูตัวอย่างบนหมวกได้ทันที (สูงสุด 16 ตัวอักษรในภาพตัวอย่าง)', en: 'Type to preview on the cap instantly (mockup shows up to 16 characters).' })}</span></div>
          <div class="field full"><label>${L({ th: 'ไฟล์โลโก้ / แบบอ้างอิง', en: 'Logo / artwork file' })} <span class="hint">(${L({ th: 'ไม่บังคับ', en: 'optional' })})</span></label>
            <label class="proof-drop" style="display:block"><input type="file" accept=".jpg,.jpeg,.png,.pdf,.svg,.ai,.eps" style="display:none" onchange="AJHCustom.pick(this)"><b style="display:block;color:var(--ink)">${A.icon('upload')} ${L({ th: 'อัปโหลดไฟล์ (ไม่เกิน 10 MB)', en: 'Upload file (max 10 MB)' })}</b><span id="artName">${f.artwork_name ? A.esc(f.artwork_name) : L({ th: 'JPG, PNG, PDF, SVG, AI, EPS', en: 'JPG, PNG, PDF, SVG, AI, EPS' })}</span></label>
            <span class="hint">${L({ th: 'ในเดโมนี้ไฟล์จะไม่ถูกอัปโหลดขึ้นเซิร์ฟเวอร์ — ระบบจริงเก็บไฟล์งานลูกค้าไว้ใน private storage', en: 'In this demo the file is not uploaded — production must keep customer artwork in private storage.' })}</span></div>
          <div class="field full"><label for="cNotes">${L({ th: 'รายละเอียดเพิ่มเติม', en: 'Additional notes' })}</label><textarea id="cNotes" class="input" rows="4" placeholder="${L({ th: 'วันครบกำหนด งบประมาณ ตัวอย่างด้าย ฯลฯ', en: 'Deadline, budget, thread reference, etc.' })}" oninput="AJHCustom.f('notes',this.value)">${A.esc(f.notes)}</textarea></div>
        </div>
        <button class="btn btn-block" style="margin-top:22px" type="submit">${L({ th: 'ส่งคำขอสั่งทำ', en: 'Submit custom request' })} ${A.icon('arrow')}</button>
        <p class="form-note" style="margin-top:12px">${L({ th: 'การส่งคำขอไม่มีค่าใช้จ่าย และยังไม่ถือเป็นการสั่งซื้อจนกว่าคุณจะอนุมัติใบเสนอราคา', en: 'Submitting a request is free and is not an order until you approve the quotation.' })}</p>
      </form>`}
    </div>`;
  }

  A.page(render);
})();
