/* Home page */
(function () {
  'use strict';
  const L = o => A.loc(o);
  const D = window.AJH_DATA;

  function render() {
    const app = document.getElementById('app');
    const featured = D.products.filter(p => p.featured).slice(0, 8);
    const heroArt = A.hat({ style: 'cap', crown: '#171717', brim: '#171717', text: 'AKE', sub: 'JJ.HATS', textColor: '#F5F1E8', accent: '#C49A62' });
    const marqueeItems = [
      L({ th: 'งานปักเฉพาะตัว', en: 'Custom embroidery' }), L({ th: 'ผลิตตามสั่ง', en: 'Made to order' }),
      L({ th: 'ขายส่ง & องค์กร', en: 'Wholesale & teams' }), L({ th: 'ปักละเอียดทุกชิ้น', en: 'Stitched with care' })
    ].map(x => `<span>${x} <i>✦</i></span>`).join('');
    const cats = D.categories.map(c => {
      const count = D.products.filter(p => p.cat === c.id).length;
      return `<a class="cat-tile" href="shop.html?cat=${c.id}" style="background:${c.color}">
        <span class="cat-art">${A.hat(A.product(c.art).art)}</span>
        <div><h3>${A.esc(L(c.name))}</h3><small>${A.esc(L(c.desc))} · ${count} ${L({ th: 'รุ่น', en: 'styles' })}</small></div>
        <span class="cat-go">${A.icon('arrow')}</span>
      </a>`;
    }).join('');
    const tiers = D.tiers.map(t => `<div class="tier-row"><div><b>${A.tierRange(t)}</b><small>${A.esc(L(t.lead))}</small></div><span class="tier-off">${t.off ? '−' + t.off + '%' : L({ th: 'ราคาพิเศษ', en: 'Custom quote' })}</span></div>`).join('');
    const steps = [
      { n: '01', icon: 'pen', t: L({ th: 'ส่งไอเดียของคุณ', en: 'Share your idea' }), d: L({ th: 'เลือกทรงหมวก สี และอัปโหลดโลโก้หรือข้อความที่อยากปัก', en: 'Pick the hat style and colour, then upload your logo or text.' }) },
      { n: '02', icon: 'sparkle', t: L({ th: 'ตรวจแบบ & ใบเสนอราคา', en: 'Review & quotation' }), d: L({ th: 'ทีมงานตรวจสอบความเป็นไปได้และส่งใบเสนอราคาให้อนุมัติ', en: 'We check feasibility and send a quotation for your approval.' }) },
      { n: '03', icon: 'layers', t: L({ th: 'ผลิตงานปัก', en: 'Production & embroidery' }), d: L({ th: 'เริ่มงานปักตามแบบพร้อมอัปเดตขั้นตอนการผลิตให้ทราบ', en: 'We embroider your design and keep you posted on progress.' }) },
      { n: '04', icon: 'shield', t: L({ th: 'ตรวจ QC & จัดส่ง', en: 'QC & delivery' }), d: L({ th: 'ตรวจสอบคุณภาพทุกชิ้นก่อนแพ็กและจัดส่งถึงมือคุณ', en: 'Every piece is quality-checked before packing and shipping.' }) }
    ].map(s => `<div class="step-card"><div class="step-num">${s.n}</div><div class="step-ico">${A.icon(s.icon)}</div><h4>${s.t}</h4><p>${s.d}</p></div>`).join('');

    app.innerHTML = `
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow">${L({ th: 'หมวกและงานปักเฉพาะตัว · กรุงเทพฯ', en: 'Custom hats & embroidery · Bangkok' })}</div>
          <h1 class="display">MAKE YOUR<br><span class="outline">OWN</span> STYLE<span class="accent">.</span></h1>
          <p class="hero-lead">${L({ th: 'หมวกแฟชั่น งานปักเฉพาะตัว และบริการผลิตสำหรับแบรนด์และองค์กร เริ่มจากไอเดียของคุณ — เราปักให้เป็นชิ้นงานจริง', en: 'Streetwear caps, custom embroidery and production for brands and teams. It starts with your idea — we stitch it into something real.' })}</p>
          <div class="hero-ctas">
            <a class="btn" href="shop.html">${L({ th: 'ช้อปคอลเลกชัน', en: 'Shop the collection' })} ${A.icon('arrow')}</a>
            <a class="btn btn-ghost" href="custom-order.html">${A.icon('pen')}${L({ th: 'ส่งแบบงานปัก', en: 'Start a custom order' })}</a>
          </div>
          <div class="hero-stats">
            <div><b>1+</b><span>${L({ th: 'ชิ้น เริ่มต้นปัก', en: 'piece minimum' })}</span></div>
            <div><b>5–10</b><span>${L({ th: 'วันทำการ งานสั่งทำ', en: 'days, made to order' })}</span></div>
            <div><b>100%</b><span>${L({ th: 'ตรวจ QC ก่อนส่ง', en: 'QC before shipping' })}</span></div>
          </div>
        </div>
        <div class="hero-art">
          <div class="hero-tile" style="background:#E7DAC4">
            <div class="tile-grid"></div>
            ${heroArt}
            <svg class="sticker" viewBox="0 0 112 112" aria-hidden="true">
              <defs><path id="stickPath" d="M56,56 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"/></defs>
              <text><textPath href="#stickPath" startOffset="0">MADE TO ORDER · CUSTOM EMBROIDERY · </textPath></text>
            </svg>
            <div class="sticker-center" aria-hidden="true"><span>EST.<br>JJ</span></div>
            <div class="hero-float f1"><span class="dot">${A.icon('truck')}</span><span>${L({ th: 'พร้อมส่ง 1–2 วัน', en: 'Ships in 1–2 days' })}<small>${L({ th: 'สินค้าพร้อมส่ง', en: 'Ready-to-ship items' })}</small></span></div>
            <div class="hero-float f2"><span class="dot">${A.icon('pen')}</span><span>${L({ th: 'ปักตามสั่ง', en: 'Custom embroidery' })}<small>${L({ th: 'เริ่มต้น 1 ชิ้น', en: 'From a single piece' })}</small></span></div>
          </div>
        </div>
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">${marqueeItems}${marqueeItems}</div></div>

    <section class="section">
      <div class="container">
        <div class="section-head">
          <div><div class="eyebrow">${L({ th: 'เลือกตามสไตล์', en: 'Find your shape' })}</div><h2 class="section-title">${L({ th: 'หมวกทุกทรง <span class="accent">ในที่เดียว</span>', en: 'Every shape in <span class="accent">one place</span>' })}</h2></div>
          <a class="link-arrow" href="shop.html">${A.t('act.viewAll')} ${A.icon('arrow')}</a>
        </div>
        <div class="cat-grid">${cats}</div>
      </div>
    </section>

    <section class="section" style="padding-top:10px">
      <div class="container">
        <div class="section-head">
          <div><div class="eyebrow">${L({ th: 'คัดมาเพื่อคุณ', en: 'Curated for you' })}</div><h2 class="section-title">${L({ th: 'สินค้า<span class="accent">แนะนำ</span>', en: 'Featured <span class="accent">pieces</span>' })}</h2></div>
          <a class="link-arrow" href="shop.html">${A.t('act.viewAll')} ${A.icon('arrow')}</a>
        </div>
        <div class="prod-grid">${featured.map(A.prodCard).join('')}</div>
      </div>
    </section>

    <section class="section" style="padding-top:16px">
      <div class="container split-two">
        <div class="panel white">
          <span class="badge ok" style="align-self:flex-start">${A.t('kind.ready')}</span>
          <h3>${L({ th: 'พร้อมส่ง — สั่งวันนี้ ได้ไว', en: 'Ready to ship — fast & easy' })}</h3>
          <p>${L({ th: 'หมวกที่ปักลายสำเร็จรูปแล้ว พร้อมจัดส่งภายใน 1–2 วันทำการ เลือกสี ขนาด และเพิ่มงานปักชื่อด้านหน้าได้', en: 'Pre-embroidered caps in stock, dispatched within 1–2 business days. Pick a colour and size, or add name embroidery on top.' })}</p>
          <ul class="panel-list">
            <li>${A.icon('check')}${L({ th: 'มีสินค้าพร้อมส่ง ไม่ต้องรอผลิต', en: 'In stock now — no production wait' })}</li>
            <li>${A.icon('check')}${L({ th: 'เพิ่มงานปักชื่อเฉพาะตัวได้ +฿150', en: 'Optional name embroidery +฿150' })}</li>
            <li>${A.icon('check')}${L({ th: 'ชำระผ่านโอนธนาคารหรือ PromptPay', en: 'Pay by bank transfer or PromptPay' })}</li>
          </ul>
          <div class="panel-cta"><a class="btn btn-ghost" href="shop.html?kind=ready">${L({ th: 'ช้อปสินค้าพร้อมส่ง', en: 'Shop ready-to-ship' })} ${A.icon('arrow')}</a></div>
          <span class="panel-art">${A.hat(A.product('signature-beanie').art)}</span>
        </div>
        <div class="panel dark">
          <span class="badge accent" style="align-self:flex-start">${A.t('kind.custom')}</span>
          <h3>${L({ th: 'สั่งทำ — ใส่ไอเดียของคุณเอง', en: 'Made to order — your idea, our stitch' })}</h3>
          <p>${L({ th: 'ส่งข้อความ โลโก้ หรือแบบงานมาให้ทีมงาน ทีมขายจะตรวจสอบและเสนอราคา ก่อนเริ่มผลิตจริงทุกครั้ง', en: 'Send your text, logo or artwork. Our team reviews it, quotes you, and only starts production after your approval.' })}</p>
          <ul class="panel-list">
            <li>${A.icon('check')}${L({ th: 'เริ่มต้นที่ 1 ชิ้นสำหรับงานปักข้อความ', en: 'From 1 piece for text embroidery' })}</li>
            <li>${A.icon('check')}${L({ th: 'ตรวจแบบและอนุมัติใบเสนอราคาก่อนผลิต', en: 'Artwork review and quote approval first' })}</li>
            <li>${A.icon('check')}${L({ th: 'ติดตามขั้นตอนการผลิตได้ทุกช่วง', en: 'Traceable production stages' })}</li>
          </ul>
          <div class="panel-cta"><a class="btn btn-accent" href="custom-order.html">${L({ th: 'เริ่มงานสั่งทำ', en: 'Start a custom order' })} ${A.icon('arrow')}</a></div>
          <span class="panel-art">${A.hat(A.product('custom-embroidery-cap').art)}</span>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:22px">
      <div class="container">
        <div class="section-head">
          <div><div class="eyebrow">${L({ th: 'ขั้นตอนการสั่งทำ', en: 'How custom orders work' })}</div><h2 class="section-title">${L({ th: 'จากไอเดีย <span class="accent">สู่หมวกจริง</span>', en: 'From idea to <span class="accent">finished cap</span>' })}</h2></div>
          <a class="link-arrow" href="custom-order.html">${L({ th: 'ส่งแบบของคุณ', en: 'Submit your design' })} ${A.icon('arrow')}</a>
        </div>
        <div class="steps-grid">${steps}</div>
      </div>
    </section>

    <section class="section" style="padding-top:12px">
      <div class="container">
        <div class="wholesale-banner">
          <div>
            <div class="eyebrow light">WHOLESALE & BULK PRODUCTION</div>
            <h2>${L({ th: 'สั่งผลิตให้<span>ทีมและแบรนด์</span>ของคุณ', en: 'Built for your <span>team & brand</span>' })}</h2>
            <p>${L({ th: 'หมวกปักโลโก้สำหรับองค์กร ทีมกีฬา ร้านค้า และงานอีเวนต์ ยิ่งสั่งมาก ราคายิ่งคุ้ม พร้อมใบเสนอราคาอย่างเป็นทางการ', en: 'Logo caps for companies, sports teams, shops and events. The more you order, the better the price — with a formal quotation.' })}</p>
            <div class="hero-ctas">
              <a class="btn btn-accent" href="wholesale.html">${L({ th: 'ขอใบเสนอราคาขายส่ง', en: 'Request a wholesale quote' })} ${A.icon('arrow')}</a>
              <a class="btn btn-line-light" href="wholesale.html#tiers">${L({ th: 'ดูส่วนลดตามจำนวน', en: 'View volume tiers' })}</a>
            </div>
          </div>
          <div class="tier-list">${tiers}</div>
        </div>
      </div>
    </section>

    <section class="section" style="padding-top:20px">
      <div class="container">
        <div class="section-head">
          <div><div class="eyebrow">PORTFOLIO</div><h2 class="section-title">${L({ th: 'ผลงาน<span class="accent">ล่าสุด</span>', en: 'Recent <span class="accent">work</span>' })}</h2><p class="section-sub">${L({ th: 'ตัวอย่างงานปักที่เราตั้งใจทำ ทั้งงาน personalised และออเดอร์ขายส่ง', en: 'A selection of personalised pieces and wholesale runs we have stitched.' })}</p></div>
          <a class="link-arrow" href="portfolio.html">${L({ th: 'ดูผลงานทั้งหมด', en: 'View full portfolio' })} ${A.icon('arrow')}</a>
        </div>
        <div class="folio-grid">${D.portfolio.slice(0, 6).map(it => A.folioCard(it, 'portfolio.html#' + it.id)).join('')}</div>
      </div>
    </section>

    <section class="section" style="padding-top:10px;padding-bottom:80px">
      <div class="container usp-grid">
        <div class="usp"><span class="dot">${A.icon('truck')}</span><div><b>${L({ th: 'พร้อมส่งไว', en: 'Fast dispatch' })}</b><small>${L({ th: 'สินค้าพร้อมส่งจัดส่งภายใน 1–2 วันทำการ', en: 'Ready-to-ship items leave within 1–2 business days.' })}</small></div></div>
        <div class="usp"><span class="dot">${A.icon('shield')}</span><div><b>${L({ th: 'ตรวจคุณภาพทุกชิ้น', en: 'Quality checked' })}</b><small>${L({ th: 'ตรวจงานปักและแพ็กอย่างดีก่อนส่งทุกออเดอร์', en: 'Every embroidery and packing step is checked before dispatch.' })}</small></div></div>
        <div class="usp"><span class="dot">${A.icon('pen')}</span><div><b>${L({ th: 'เริ่มต้น 1 ชิ้น', en: 'From one piece' })}</b><small>${L({ th: 'งานปักชื่อหรือข้อความไม่ต้องสั่งจำนวนมาก', en: 'Text and name embroidery with no bulk minimum.' })}</small></div></div>
        <div class="usp"><span class="dot">${A.icon('layers')}</span><div><b>${L({ th: 'ขายส่งและองค์กร', en: 'Wholesale & teams' })}</b><small>${L({ th: 'ส่วนลดตามจำนวนสูงสุด 25%+ พร้อมทีมดูแลเฉพาะ', en: 'Volume discounts up to 25%+ with dedicated support.' })}</small></div></div>
      </div>
    </section>`;
    A.updateBadge();
  }

  A.page(render);
})();
