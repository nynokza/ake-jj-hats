/* About page */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;

  function render() {
    const app = document.getElementById('app');
    const s = A.settings();
    const values = [
      { icon: 'palette', t: L({ th: 'ฝีมืองานปัก', en: 'Craft in every stitch' }), d: L({ th: 'ใส่ใจรายละเอียดของเส้นด้าย สี และตำแหน่งปัก ให้งานออกมาคมชัดและทนทาน', en: 'We care about thread, colour and placement so every design is crisp and durable.' }) },
      { icon: 'layers', t: L({ th: 'ตรวจสอบได้ทุกขั้นตอน', en: 'Traceable steps' }), d: L({ th: 'ตั้งแต่ตรวจแบบ ผลิต ไปจนถึง QC ทุกสถานะถูกบันทึกเพื่อให้ตรวจสอบย้อนหลังได้', en: 'From artwork review to production and QC, every status is recorded for traceability.' }) },
      { icon: 'shield', t: L({ th: 'คุณภาพก่อนส่งทุกชิ้น', en: 'Checked before dispatch' }), d: L({ th: 'ตรวจงานปัก ความเรียบร้อย และการแพ็กก่อนส่งมอบทุกออเดอร์', en: 'Embroidery, finishing and packing are inspected before every handover.' }) },
      { icon: 'chat', t: L({ th: 'ดูแลหลังการขาย', en: 'After-sales care' }), d: L({ th: 'ทีมงานพร้อมตอบคำถามและช่วยเหลือเรื่องการสั่งซื้อทั้งก่อนและหลังการผลิต', en: 'Our team supports you before, during and after production.' }) }
    ];
    app.innerHTML = `
    <section class="page-head"><div class="container">
      <div class="crumbs"><a href="index.html">${A.t('nav.home')}</a><span>/</span><span>${A.t('nav.about')}</span></div>
      <div class="eyebrow" style="margin-bottom:12px">${L({ th: 'เรื่องราวของเรา', en: 'Our story' })}</div>
      <h1 class="page-title" style="max-width:900px">${L({ th: 'หมวกและงานปัก จากคนที่ใส่ใจทุกรายละเอียด', en: 'Hats and embroidery, made with care.' })}</h1>
    </div></section>

    <section class="section" style="padding-top:36px">
      <div class="container split-2">
        <div class="about-art" style="background:#E7DAC4">
          <div class="tile-grid" style="position:absolute;inset:0;background-image:linear-gradient(rgba(23,23,23,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(23,23,23,.05) 1px,transparent 1px);background-size:34px 34px"></div>
          ${A.hat({ style: 'cap', crown: '#171717', brim: '#171717', text: 'AKE', sub: 'JJ.HATS', textColor: '#F5F1E8', accent: '#C49A62', motif: 'crown' })}
        </div>
        <div>
          <div class="eyebrow">AKE.JJ.HATS</div>
          <h2 class="section-title" style="margin:10px 0 16px">${L({ th: 'ร้านหมวกและงานปัก <span class="accent">สำหรับทุกไอเดีย</span>', en: 'A hat & embroidery shop <span class="accent">for every idea</span>' })}</h2>
          <p class="section-sub" style="max-width:520px;margin:0 0 14px">${L({ th: 'Ake.JJ.Hats เริ่มจากความตั้งใจที่จะทำหมวกและงานปักที่มีเอกลักษณ์ ให้คนที่อยากได้หมวกที่ไม่เหมือนใคร และให้แบรนด์ที่ต้องการสินค้าคุณภาพ}', en: 'Ake.JJ.Hats began with a simple goal: distinctive hats and embroidery for people who want something personal, and reliable production for brands that care about quality.' })}</p>
          <p class="section-sub" style="max-width:520px;margin:0 0 14px">${L({ th: 'วันนี้เราทั้งขายหมวกพร้อมส่ง รับปักชื่อและโลโก้ตามสั่ง ไปจนถึงผลิตหมวกจำนวนมากให้กับทีม องค์กร และร้านค้า โดยยังคงทำงานทุกชิ้นด้วยความตั้งใจเหมือนเดิม', en: 'Today we sell ready-to-ship caps, embroider custom names and logos, and produce larger runs for teams, companies and shops — still treating every piece as if it were our own.' })}</p>
          <div class="hero-ctas"><a class="btn" href="shop.html">${L({ th: 'เลือกซื้อสินค้า', en: 'Shop caps' })} ${A.icon('arrow')}</a><a class="btn btn-ghost" href="contact.html">${L({ th: 'ติดต่อเรา', en: 'Talk to us' })}</a></div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:10px">
      <div class="container stat-grid">
        <div class="stat-card"><b>1+</b><span>${L({ th: 'ชิ้น ขั้นต่ำสำหรับงานปักชื่อ/ข้อความ', en: 'piece minimum for name/text embroidery' })}</span></div>
        <div class="stat-card"><b>5–10</b><span>${L({ th: 'วันทำการ ระยะเวลาผลิตงานสั่งทำ (โดยประมาณ)', en: 'business days for made-to-order pieces (estimate)' })}</span></div>
        <div class="stat-card"><b>10+</b><span>${L({ th: 'ใบ เริ่มต้นสำหรับงานขายส่งและองค์กร', en: 'pcs minimum for wholesale and teams' })}</span></div>
        <div class="stat-card"><b>100%</b><span>${L({ th: 'ของทุกออเดอร์ผ่านการตรวจ QC ก่อนจัดส่ง', en: 'of orders quality-checked before dispatch' })}</span></div>
      </div>
    </section>

    <section class="section" style="padding-top:16px">
      <div class="container">
        <div class="section-head center"><div><div class="eyebrow">${L({ th: 'สิ่งที่เรายึดถือ', en: 'What we stand for' })}</div><h2 class="section-title">${L({ th: 'ทำงานทุกชิ้น <span class="accent">อย่างตั้งใจ</span>', en: 'Work we are <span class="accent">proud to hand over</span>' })}</h2></div></div>
        <div class="steps-grid">${values.map((v, i) => `<div class="step-card"><div class="step-num">0${i + 1}</div><div class="step-ico">${A.icon(v.icon)}</div><h4>${v.t}</h4><p>${v.d}</p></div>`).join('')}</div>
      </div>
    </section>

    <section class="section" style="padding-top:10px;padding-bottom:84px">
      <div class="container">
        <div class="wholesale-banner">
          <div>
            <div class="eyebrow light">${L({ th: 'มาคุยกับเรา', en: 'Let’s talk' })}</div>
            <h2>${L({ th: 'มีแบบในใจ <span>เริ่มได้วันนี้</span>', en: 'Have a design? <span>Start today</span>' })}</h2>
            <p>${L({ th: 'ไม่ว่าจะเป็นหมวกใบเดียวหรือออเดอร์องค์กรหลายร้อยใบ ทีมงานพร้อมช่วยแนะนำและประเมินราคาให้คุณ', en: 'Whether it is one cap or a corporate order of hundreds, our team is ready to advise and quote.' })}</p>
            <div class="hero-ctas"><a class="btn btn-accent" href="custom-order.html">${L({ th: 'ส่งงานสั่งทำ', en: 'Start a custom order' })} ${A.icon('arrow')}</a><a class="btn btn-line-light" href="wholesale.html">${L({ th: 'ขอราคาขายส่ง', en: 'Get a wholesale quote' })}</a></div>
          </div>
          <div class="tier-list">
            <div class="tier-row"><div><b>${A.esc(s.email)}</b><small>${L({ th: 'อีเมลติดต่อ', en: 'Email' })}</small></div><span class="tier-off">${A.icon('mail')}</span></div>
            <div class="tier-row"><div><b>${A.esc(s.line)}</b><small>LINE Official</small></div><span class="tier-off">${A.icon('chat')}</span></div>
            <div class="tier-row"><div><b>${A.esc(L(s.hours))}</b><small>${L({ th: 'เวลาทำการ', en: 'Opening hours' })}</small></div><span class="tier-off">${A.icon('clock')}</span></div>
          </div>
        </div>
      </div>
    </section>`;
  }

  A.page(render);
})();
