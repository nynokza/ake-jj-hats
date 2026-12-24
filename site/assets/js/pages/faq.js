/* FAQ page */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;
  let openIdx = 0;

  window.AJHFAQ = { toggle(i) { openIdx = openIdx === i ? -1 : i; render(); } };

  function render() {
    const app = document.getElementById('app');
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.faq')}</span></div>
      <h1 class="page-title">${L({ th: 'คำถามที่พบบ่อย', en: 'FREQUENTLY ASKED QUESTIONS' })}</h1>
      <p class="section-sub" style="margin-top:12px;max-width:640px">${L({ th: 'รวมคำตอบเกี่ยวกับการสั่งทำ งานปัก การชำระเงิน การจัดส่ง และขายส่ง หากยังไม่พบคำตอบ สามารถติดต่อทีมงานได้เลย', en: 'Answers on custom orders, embroidery, payment, shipping and wholesale. If you still need help, get in touch.' })}</p>
    </div></section>
    <section class="section" style="padding-top:34px;padding-bottom:40px">
      <div class="container faq-list">
        ${D.faq.map((x, i) => `<div class="acc ${openIdx === i ? 'open' : ''}"><button type="button" onclick="AJHFAQ.toggle(${i})" aria-expanded="${openIdx === i}"><span>${A.esc(L(x.q))}</span>${A.icon('plus')}</button><div class="acc-body">${A.esc(L(x.a))}</div></div>`).join('')}
      </div>
    </section>
    <section class="section" style="padding-top:10px;padding-bottom:84px">
      <div class="container">
        <div class="panel dark" style="flex-direction:row;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;min-height:0">
          <div><div class="eyebrow light">${L({ th: 'ยังมีคำถามอื่น?', en: 'Still have questions?' })}</div><h3 style="margin:10px 0 0">${L({ th: 'ทักหาทีมงานได้เลย', en: 'Talk to our team' })}</h3></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-accent" href="contact.html">${A.t('nav.contact')} ${A.icon('arrow')}</a><a class="btn btn-line-light" href="track-order.html">${A.t('nav.track')}</a></div>
        </div>
      </div>
    </section>`;
  }

  A.page(render);
})();
