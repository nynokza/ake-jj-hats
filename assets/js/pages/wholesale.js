/* Wholesale / B2B request page */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const state = {
    form: { company: '', contact: '', email: '', phone: '', qty: '', product_type: 'baseball', requirements: '' },
    errors: {}, done: null
  };
  const TYPES = [
    { v: 'baseball', name: { th: 'หมวกแก๊ป (Baseball Cap)', en: 'Baseball Cap' } },
    { v: 'snapback', name: { th: 'สแนปแบ็ก / ทรัคเกอร์', en: 'Snapback / Trucker' } },
    { v: 'bucket', name: { th: 'หมวกบักเก็ต', en: 'Bucket Hat' } },
    { v: 'beanie', name: { th: 'หมวกบีนี่', en: 'Beanie' } },
    { v: 'mix', name: { th: 'หลายแบบรวมกัน', en: 'Mixed styles' } }
  ];

  window.AJHWholesale = {
    f(k, v) { state.form[k] = v; },
    submit() {
      const f = state.form, e = {};
      if (!f.company.trim()) e.company = A.t('err.required');
      if (!f.contact.trim()) e.contact = A.t('err.required');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = A.t('err.email');
      if (!/^[0-9+\-\s()]{8,}$/.test(f.phone.trim())) e.phone = A.t('err.phone');
      const qty = parseInt(f.qty, 10);
      if (!qty || qty < 10) e.qty = L({ th: 'ขั้นต่ำสำหรับขายส่งคือ 10 ใบ (สำหรับจำนวนน้อยกว่า กรุณาสั่งผ่านหน้าสั่งทำ)', en: 'Wholesale minimum is 10 pcs (for smaller runs, use the custom order page).' });
      if (!f.requirements.trim()) e.requirements = A.t('err.required');
      state.errors = e;
      if (Object.keys(e).length) { render(); A.toast(A.t('toast.error'), 'err'); return; }
      const rec = A.wholesale.create({ company: f.company.trim(), contact: f.contact.trim(), email: f.email.trim(), phone: f.phone.trim(), qty, product_type: f.product_type, requirements: f.requirements.trim() });
      state.done = rec; state.errors = {}; render(); window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    again() { state.done = null; state.form = { company: '', contact: '', email: '', phone: '', qty: '', product_type: 'baseball', requirements: '' }; render(); }
  };

  function render() {
    const app = document.getElementById('app');
    const s = A.settings();
    const f = state.form, er = state.errors;
    const err = k => er[k] ? `<span class="form-error">${A.esc(er[k])}</span>` : '';
    const cls = k => 'input' + (er[k] ? ' invalid' : '');
    const tiers = D.tiers.map((t, i) => `<div class="step-card"><div class="step-num">${t.max ? 'TIER 0' + (i + 1) : 'TIER 04'}</div><div style="font-size:34px;font-weight:900;letter-spacing:-.03em;line-height:1;color:var(--accent-deep)">${t.off ? '−' + t.off + '%' : L({ th: 'พิเศษ', en: 'Custom' })}</div><h4 style="margin-top:12px">${A.tierRange(t)}</h4><p>${L({ th: 'ระยะเวลาผลิตโดยประมาณ', en: 'Estimated lead time' })}: <b>${A.esc(L(t.lead))}</b></p></div>`).join('');
    const typeLabel = (TYPES.find(t => t.v === (state.done ? state.done.product_type : f.product_type)) || TYPES[0]);
    const done = state.done;

    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.wholesale')}</span></div>
      <h1 class="page-title" style="max-width:900px">${L({ th: 'ขายส่ง & ผลิตสำหรับองค์กร', en: 'WHOLESALE & BULK PRODUCTION' })}</h1>
      <p class="section-sub" style="margin-top:14px;max-width:680px">${L({ th: 'หมวกปักโลโก้สำหรับบริษัท ทีมกีฬา ร้านค้า และงานอีเวนต์ เริ่มต้น 10 ใบ พร้อมส่วนลดตามจำนวนและใบเสนอราคาอย่างเป็นทางการ', en: 'Logo caps for companies, sports teams, shops and events. From 10 pieces with volume discounts and a formal quotation.' })}</p>
    </div></section>

    <section class="section" style="padding-top:34px">
      <div class="container split-2">
        <div>
          <div class="eyebrow">${L({ th: 'ทำไมต้องผลิตกับเรา', en: 'Why produce with us' })}</div>
          <h2 class="section-title" style="margin:10px 0 16px">${L({ th: 'หมวกหนึ่งใบ <span class="accent">ถือแบรนด์ของคุณ</span>', en: 'One cap that <span class="accent">carries your brand</span>' })}</h2>
          <p class="section-sub" style="margin-bottom:22px">${L({ th: 'เราดูแลตั้งแต่ตรวจแบบ ปักตัวอย่าง การผลิต ไปจนถึงการแพ็กแยกขนาด พร้อมอัปเดตสถานะทุกขั้นตอน', en: 'We handle artwork review, sampling, production and size-sorted packing, with status updates at every stage.' })}</p>
          <ul class="pd-trust" style="border-top:0;padding-top:0;margin-top:0">
            <li>${A.icon('palette')}<span>${L({ th: 'เลือกทรงและสีหมวกได้หลากหลาย พร้อมปักโลโก้ 1–3 ตำแหน่ง', en: 'Many cap styles and colours with logo embroidery in 1–3 positions.' })}</span></li>
            <li>${A.icon('sparkle')}<span>${L({ th: 'ปักตัวอย่างก่อนผลิตจริงสำหรับออเดอร์ขึ้นไป (ตามเงื่อนไขที่ตกลง)', en: 'Pre-production sample for qualifying orders (as agreed in the quotation).' })}</span></li>
            <li>${A.icon('box')}<span>${L({ th: 'แพ็กแยกขนาดและติดป้ายแบรนด์ของคุณได้ตามต้องการ', en: 'Size-sorted packing and your own branding labels on request.' })}</span></li>
            <li>${A.icon('shield')}<span>${L({ th: 'ตรวจคุณภาพทุกใบก่อนส่งมอบ พร้อมเอกสารส่งของ', en: 'Every cap is checked before handover, with delivery documents.' })}</span></li>
          </ul>
          <div class="hero-ctas"><a class="btn" href="#quote">${L({ th: 'ขอใบเสนอราคา', en: 'Request a quote' })} ${A.icon('arrow')}</a><a class="btn btn-ghost" href="#tiers">${L({ th: 'ดูส่วนลดตามจำนวน', en: 'View volume tiers' })}</a></div>
        </div>
        <div class="about-art" style="background:#DCE8E5">
          ${A.hat(A.product('team-trucker').art, { recolor: '#1E4C46', textColor: '#F5F1E8' })}
        </div>
      </div>
    </section>

    <section class="section" id="tiers" style="padding-top:20px">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">${L({ th: 'ส่วนลดตามจำนวน', en: 'Volume pricing' })}</div><h2 class="section-title">${L({ th: 'ยิ่งสั่งมาก <span class="accent">ยิ่งคุ้ม</span>', en: 'Order more, <span class="accent">save more</span>' })}</h2><p class="section-sub">${L({ th: 'ราคาอ้างอิงสำหรับหมวกแก๊ปปักโลโก้ 1 ตำแหน่ง ราคาสุดท้ายขึ้นอยู่กับแบบ จำนวนสีด้าย และตำแหน่งปัก', en: 'Indicative discounts for caps with 1-position logo embroidery. Final pricing depends on design, thread colours and positions.' })}</p></div></div>
        <div class="steps-grid">${tiers}</div>
        <p class="form-note" style="margin-top:18px">* ${L({ th: 'ระยะเวลาผลิตเป็นค่าประมาณ ไม่รวมเวลาจัดส่ง และเริ่มนับหลังอนุมัติแบบและชำระมัดจำแล้ว', en: 'Lead times are estimates, exclude shipping, and start after artwork approval and deposit payment.' })}</p>
      </div>
    </section>

    <section class="section" id="quote" style="padding-top:24px;padding-bottom:84px">
      <div class="container">
        <div class="section-head"><div><div class="eyebrow">${L({ th: 'ขอใบเสนอราคา', en: 'Request a quotation' })}</div><h2 class="section-title">${L({ th: 'บอกความต้องการ<span class="accent">ของทีมคุณ</span>', en: 'Tell us about <span class="accent">your project</span>' })}</h2><p class="section-sub">${L({ th: 'ทีมขายจะตรวจสอบและส่งใบเสนอราคาพร้อมกำหนดการผลิตให้ภายใน 1–2 วันทำการ', en: 'Our sales team reviews your request and sends a quotation with a production schedule within 1–2 business days.' })}</p></div></div>
        <div class="split-2" style="align-items:start">
          <div>
            <div class="contact-cards" style="grid-template-columns:1fr">
              <a class="contact-card" href="mailto:${A.esc(s.email)}"><span class="dot">${A.icon('mail')}</span><div><b>${L({ th: 'อีเมลฝ่ายขาย', en: 'Sales email' })}</b><span>${A.esc(s.email)}</span></div></a>
              <a class="contact-card" href="#" onclick="A.copy('${A.esc(s.line)}');return false"><span class="dot">${A.icon('chat')}</span><div><b>LINE Official</b><span>${A.esc(s.line)} (${L({ th: 'คลิกเพื่อคัดลอก', en: 'click to copy' })})</span></div></a>
            </div>
            <div class="panel white" style="margin-top:14px;min-height:0;padding:26px">
              <span class="badge soft" style="align-self:flex-start">${L({ th: 'ขั้นตอนหลังจากส่งฟอร์ม', en: 'What happens next' })}</span>
              <ul class="panel-list" style="margin-bottom:0">
                <li>${A.icon('check')}${L({ th: 'ทีมขายตรวจสอบความต้องการและจำนวน', en: 'Sales reviews your requirements and quantities.' })}</li>
                <li>${A.icon('check')}${L({ th: 'ออกใบเสนอราคาพร้อมส่วนลดและกำหนดการผลิต', en: 'We issue a quotation with discounts and a production schedule.' })}</li>
                <li>${A.icon('check')}${L({ th: 'เมื่ออนุมัติและชำระมัดจำ เริ่มตรวจแบบและผลิตทันที', en: 'Once approved with deposit paid, artwork review and production begin.' })}</li>
              </ul>
            </div>
          </div>
          <div class="form-card">
            ${done ? `<div class="success-box">
                <div class="success-ico">${A.icon('check')}</div>
                <h3>${L({ th: 'ส่งคำขอขายส่งแล้ว!', en: 'Wholesale request received!' })}</h3>
                <p>${L({ th: 'ทีมขายจะติดต่อกลับพร้อมใบเสนอราคาภายใน 1–2 วันทำการ', en: 'Our sales team will contact you with a quotation within 1–2 business days.' })}</p>
                <div class="ref-chip">${L({ th: 'เลขที่คำขอ', en: 'Request no.' })}: ${A.esc(done.no)} <button type="button" class="btn btn-xs btn-ghost" onclick="A.copy('${A.esc(done.no)}')">${A.t('act.copy')}</button></div>
              </div>
              <dl class="pd-spec">
                <dt>${L({ th: 'บริษัท/ทีม', en: 'Company / team' })}</dt><dd>${A.esc(done.company)} · ${A.esc(done.contact)}</dd>
                <dt>${L({ th: 'ติดต่อ', en: 'Contact' })}</dt><dd>${A.esc(done.email)} · ${A.esc(done.phone)}</dd>
                <dt>${L({ th: 'ประเภทสินค้า', en: 'Product type' })}</dt><dd>${A.esc(L(typeLabel.name))}</dd>
                <dt>${L({ th: 'จำนวน', en: 'Quantity' })}</dt><dd>${done.qty} ${L({ th: 'ใบ', en: 'pcs' })}</dd>
                <dt>${L({ th: 'รายละเอียด', en: 'Requirements' })}</dt><dd>${A.esc(done.requirements)}</dd>
              </dl>
              <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:22px"><a class="btn" href="index.html">${A.t('nav.home')} ${A.icon('arrow')}</a><button type="button" class="btn btn-ghost" onclick="AJHWholesale.again()">${L({ th: 'ส่งคำขอใหม่', en: 'Send another request' })}</button></div>
              <p class="form-note" style="margin-top:14px">${L({ th: 'นี่คือเว็บไซต์เดโม — คำขอถูกบันทึกไว้ในเบราว์เซอร์ของคุณเท่านั้น', en: 'This is a demo website — the request is stored in your browser only.' })}</p>`
            : `<form novalidate onsubmit="event.preventDefault();AJHWholesale.submit()">
                <div class="form-grid">
                  <div class="field"><label for="wCompany">${L({ th: 'ชื่อบริษัท / ทีม / แบรนด์', en: 'Company / team / brand' })} <span class="req">*</span></label><input id="wCompany" class="${cls('company')}" value="${A.esc(f.company)}" oninput="AJHWholesale.f('company',this.value)">${err('company')}</div>
                  <div class="field"><label for="wContact">${L({ th: 'ชื่อผู้ติดต่อ', en: 'Contact name' })} <span class="req">*</span></label><input id="wContact" class="${cls('contact')}" value="${A.esc(f.contact)}" oninput="AJHWholesale.f('contact',this.value)">${err('contact')}</div>
                  <div class="field"><label for="wEmail">${L({ th: 'อีเมล', en: 'Email' })} <span class="req">*</span></label><input id="wEmail" type="email" class="${cls('email')}" value="${A.esc(f.email)}" oninput="AJHWholesale.f('email',this.value)">${err('email')}</div>
                  <div class="field"><label for="wPhone">${L({ th: 'เบอร์โทรศัพท์', en: 'Phone' })} <span class="req">*</span></label><input id="wPhone" class="${cls('phone')}" inputmode="tel" value="${A.esc(f.phone)}" oninput="AJHWholesale.f('phone',this.value)">${err('phone')}</div>
                  <div class="field"><label for="wQty">${L({ th: 'จำนวนที่ต้องการ (ขั้นต่ำ 10 ใบ)', en: 'Quantity (min. 10 pcs)' })} <span class="req">*</span></label><input id="wQty" type="number" min="10" max="100000" class="${cls('qty')}" value="${A.esc(f.qty)}" oninput="AJHWholesale.f('qty',this.value)">${err('qty')}</div>
                  <div class="field"><label for="wType">${L({ th: 'ประเภทสินค้า', en: 'Product type' })}</label><select id="wType" class="input" onchange="AJHWholesale.f('product_type',this.value)">${TYPES.map(t => `<option value="${t.v}" ${t.v === f.product_type ? 'selected' : ''}>${A.esc(L(t.name))}</option>`).join('')}</select></div>
                  <div class="field full"><label for="wReq">${L({ th: 'รายละเอียดงาน', en: 'Requirements' })} <span class="req">*</span></label><textarea id="wReq" class="input" rows="5" placeholder="${L({ th: 'เช่น หมวกแก๊ป 120 ใบ ปักโลโก้ด้านหน้า 1 ตำแหน่ง ด้ายขาว ต้องการภายในวันที่…', en: 'e.g. 120 caps, front logo embroidery (1 position), white thread, needed by…' })}" oninput="AJHWholesale.f('requirements',this.value)">${A.esc(f.requirements)}</textarea>${err('requirements')}</div>
                </div>
                <button class="btn btn-block" style="margin-top:22px" type="submit">${L({ th: 'ส่งคำขอใบเสนอราคา', en: 'Request a quotation' })} ${A.icon('arrow')}</button>
                <p class="form-note" style="margin-top:12px">${L({ th: 'การส่งฟอร์มยังไม่ถือเป็นการสั่งซื้อ — ราคาและเงื่อนไขจะยืนยันอีกครั้งในใบเสนอราคา', en: 'Submitting this form is not an order — pricing and terms are confirmed in the quotation.' })}</p>
              </form>`}
          </div>
        </div>
      </div>
    </section>`;
  }

  A.page(render);
})();
