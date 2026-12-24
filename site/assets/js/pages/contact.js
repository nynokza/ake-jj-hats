/* Contact page */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  const state = { form: { name: '', email: '', phone: '', subject: 'general', message: '' }, errors: {}, done: false };
  const SUBJECTS = [['general', { th: 'สอบถามทั่วไป', en: 'General enquiry' }], ['product', { th: 'สอบถามสินค้า', en: 'Product question' }], ['custom', { th: 'งานสั่งทำ / ปักโลโก้', en: 'Custom / embroidery' }], ['wholesale', { th: 'ขายส่ง / องค์กร', en: 'Wholesale / corporate' }], ['order', { th: 'เรื่องคำสั่งซื้อ', en: 'Existing order' }]];

  window.AJHContact = {
    f(k, v) { state.form[k] = v; },
    submit() {
      const f = state.form, e = {};
      if (!f.name.trim()) e.name = A.t('err.required');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = A.t('err.email');
      if (!f.message.trim()) e.message = A.t('err.required');
      state.errors = e;
      if (Object.keys(e).length) { render(); A.toast(A.t('toast.error'), 'err'); return; }
      A.messages.create({ name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), subject: f.subject, message: f.message.trim() });
      state.done = true; state.errors = {}; render();
    },
    again() { state.done = false; state.form = { name: '', email: '', phone: '', subject: 'general', message: '' }; render(); }
  };

  function render() {
    const app = document.getElementById('app');
    const s = A.settings();
    const f = state.form, er = state.errors;
    const err = k => er[k] ? `<span class="form-error">${A.esc(er[k])}</span>` : '';
    const cls = k => 'input' + (er[k] ? ' invalid' : '');
    const fb = s.facebook || '#';
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.contact')}</span></div>
      <h1 class="page-title">${L({ th: 'ติดต่อเรา', en: 'CONTACT US' })}</h1>
      <p class="section-sub" style="margin-top:12px;max-width:640px">${L({ th: 'มีคำถามเรื่องสินค้า งานปัก หรือการสั่งผลิตจำนวนมาก ทักหาทีมงานได้ผ่านช่องทางด้านล่างหรือส่งข้อความจากฟอร์มนี้', en: 'Questions about products, embroidery or bulk production? Reach us through any channel below or send the form.' })}</p>
    </div></section>

    <section class="section" style="padding-top:34px">
      <div class="container contact-cards" style="grid-template-columns:repeat(3,1fr)">
        <a class="contact-card" href="mailto:${A.esc(s.email)}"><span class="dot">${A.icon('mail')}</span><div><b>${L({ th: 'อีเมล', en: 'Email' })}</b><span>${A.esc(s.email)}</span></div></a>
        <a class="contact-card" href="#" onclick="A.copy('${A.esc(s.line)}');return false"><span class="dot">${A.icon('chat')}</span><div><b>LINE Official</b><span>${A.esc(s.line)} · ${L({ th: 'คลิกเพื่อคัดลอก', en: 'click to copy' })}</span></div></a>
        <a class="contact-card" href="${A.esc(fb)}" target="_blank" rel="noopener"><span class="dot">${A.icon('star')}</span><div><b>Facebook</b><span>Ake.JJ.Hats</span></div></a>
        <div class="contact-card"><span class="dot">${A.icon('clock')}</span><div><b>${L({ th: 'เวลาทำการ', en: 'Opening hours' })}</b><span>${A.esc(L(s.hours))}</span></div></div>
        <div class="contact-card"><span class="dot">${A.icon('pin')}</span><div><b>${L({ th: 'ที่ตั้งร้าน', en: 'Location' })}</b><span>${A.esc(L(s.address))}</span></div></div>
        <a class="contact-card" href="faq.html"><span class="dot">${A.icon('sparkle')}</span><div><b>${A.t('nav.faq')}</b><span>${L({ th: 'รวมคำตอบเรื่องการสั่งทำ การชำระเงิน และการจัดส่ง', en: 'Answers on custom orders, payment and delivery.' })}</span></div></a>
      </div>
    </section>

    <section class="section" style="padding-top:16px;padding-bottom:84px">
      <div class="container split-2" style="align-items:start">
        <div class="form-card">
          ${state.done ? `<div class="success-box"><div class="success-ico">${A.icon('check')}</div><h3>${L({ th: 'ส่งข้อความแล้ว!', en: 'Message sent!' })}</h3><p>${L({ th: 'ขอบคุณที่ติดต่อเรา ทีมงานจะตอบกลับภายใน 1 วันทำการ (ในเดโมนี้ข้อความถูกเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น)', en: 'Thanks for reaching out. We usually reply within 1 business day. (In this demo the message is stored in your browser only.)' })}</p><div style="margin-top:18px"><button type="button" class="btn btn-ghost" onclick="AJHContact.again()">${L({ th: 'ส่งข้อความใหม่', en: 'Send another message' })}</button></div></div>`
          : `<h3 style="font-size:20px;font-weight:800;margin-bottom:16px">${L({ th: 'ส่งข้อความถึงเรา', en: 'Send us a message' })}</h3>
            <form novalidate onsubmit="event.preventDefault();AJHContact.submit()">
              <div class="form-grid">
                <div class="field"><label for="mName">${L({ th: 'ชื่อ-นามสกุล', en: 'Your name' })} <span class="req">*</span></label><input id="mName" class="${cls('name')}" value="${A.esc(f.name)}" oninput="AJHContact.f('name',this.value)">${err('name')}</div>
                <div class="field"><label for="mEmail">${L({ th: 'อีเมล', en: 'Email' })} <span class="req">*</span></label><input id="mEmail" type="email" class="${cls('email')}" value="${A.esc(f.email)}" oninput="AJHContact.f('email',this.value)">${err('email')}</div>
                <div class="field"><label for="mPhone">${L({ th: 'เบอร์โทรศัพท์', en: 'Phone' })} <span class="hint">(${L({ th: 'ไม่บังคับ', en: 'optional' })})</span></label><input id="mPhone" class="input" inputmode="tel" value="${A.esc(f.phone)}" oninput="AJHContact.f('phone',this.value)"></div>
                <div class="field"><label for="mSubject">${L({ th: 'เรื่องที่ต้องการติดต่อ', en: 'Subject' })}</label><select id="mSubject" class="input" onchange="AJHContact.f('subject',this.value)">${SUBJECTS.map(([v, n]) => `<option value="${v}" ${v === f.subject ? 'selected' : ''}>${A.esc(L(n))}</option>`).join('')}</select></div>
                <div class="field full"><label for="mMsg">${L({ th: 'ข้อความ', en: 'Message' })} <span class="req">*</span></label><textarea id="mMsg" class="input" rows="6" placeholder="${L({ th: 'รายละเอียดที่ต้องการสอบถาม…', en: 'Tell us how we can help…' })}" oninput="AJHContact.f('message',this.value)">${A.esc(f.message)}</textarea>${err('message')}</div>
              </div>
              <button class="btn btn-block" style="margin-top:20px" type="submit">${L({ th: 'ส่งข้อความ', en: 'Send message' })} ${A.icon('arrow')}</button>
            </form>`}
        </div>
        <div>
          <div class="eyebrow">${L({ th: 'คำถามที่พบบ่อย', en: 'Quick answers' })}</div>
          <h2 class="section-title" style="margin:10px 0 18px;font-size:30px">${L({ th: 'คำถามที่เจอบ่อย', en: 'Frequently asked' })}</h2>
          <div class="faq-list" style="margin:0">${D.faq.slice(0, 4).map((x, i) => `<div class="acc ${i === 0 ? 'open' : ''}"><button type="button" onclick="A.acc(this)"><span>${A.esc(L(x.q))}</span>${A.icon('plus')}</button><div class="acc-body">${A.esc(L(x.a))}</div></div>`).join('')}</div>
          <div style="margin-top:18px"><a class="link-arrow" href="faq.html">${L({ th: 'ดูคำถามทั้งหมด', en: 'See all FAQs' })} ${A.icon('arrow')}</a></div>
        </div>
      </div>
    </section>`;
  }

  A.page(render);
})();
