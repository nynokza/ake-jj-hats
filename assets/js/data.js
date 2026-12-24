/* ==========================================================================
   Ake.JJ.Hats — Catalog & content data
   แก้ไขข้อมูลสินค้า/ราคา/ข้อความได้ในไฟล์นี้ (Prices are in THB, integer baht)
   ========================================================================== */
(function () {
  const D = {
    embroideryAddonPrice: 150,

    categories: [
      { id: 'baseball', name: { th: 'หมวกแก๊ป', en: 'Baseball Caps' }, desc: { th: 'แก๊ป 6 แผง ปักหน้าหมวก', en: '6-panel caps, front embroidery' }, color: '#E9DFCF', art: 'classic-ake-cap' },
      { id: 'bucket', name: { th: 'หมวกบักเก็ต', en: 'Bucket Hats' }, desc: { th: 'บักเก็ตผ้า สไตล์สตรีท', en: 'Streetwear bucket hats' }, color: '#DCE7E3', art: 'sky-bucket' },
      { id: 'snapback', name: { th: 'สแนปแบ็ก & ทรัคเกอร์', en: 'Snapback & Trucker' }, desc: { th: 'ทรงสแนปแบ็ก หลังตาข่าย', en: 'Snapbacks & trucker mesh' }, color: '#E4E0EE', art: 'palm-studio-trucker' },
      { id: 'beanie', name: { th: 'บีนี่', en: 'Beanies' }, desc: { th: 'บีนี่ไหมพรม ถักร้อน', en: 'Ribbed knit beanies' }, color: '#F0DEDC', art: 'signature-beanie' }
    ],

    products: [
      {
        id: 'classic-ake-cap', slug: 'classic-ake-cap', cat: 'baseball', kind: 'ready', price: 490, oldPrice: 590, badge: 'bestseller', stock: 24, featured: true,
        name: { th: 'หมวกแก๊ป Ake Classic Logo', en: 'Ake Classic Logo Cap' },
        desc: { th: 'หมวกแก๊ป 6 แผงผ้าฝ้ายทวิลเนื้อแน่น ปักโลโก้ AKE.JJ.HATS ด้ายคุณภาพสูง ปรับขนาดด้านหลังได้ ใส่ได้ทุกวัน', en: 'Structured 6-panel cotton twill cap with the signature AKE.JJ.HATS embroidery. Adjustable back strap for an everyday fit.' },
        colors: [{ id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }, { id: 'tan', hex: '#C49A62', name: { th: 'น้ำตาล', en: 'Tan' } }, { id: 'cream', hex: '#EDE4D3', name: { th: 'ครีม', en: 'Cream' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#171717', brim: '#171717', text: 'AKE', sub: 'JJ.HATS', textColor: '#F5F1E8', accent: '#C49A62', backdrop: '#E8DECD' }
      },
      {
        id: 'm-crest-snapback', slug: 'm-crest-snapback', cat: 'snapback', kind: 'ready', price: 590, badge: 'new', stock: 12, featured: true,
        name: { th: 'หมวกสแนปแบ็ก M Crest', en: 'M Crest Snapback' },
        desc: { th: 'สแนปแบ็กทรงสูง ปักมงกุฎและตัวอักษร M ด้ายนูน เอกลักษณ์สตรีทแบบวินเทจ', en: 'High-profile snapback with a raised crown-and-M crest. Vintage street attitude in every stitch.' },
        colors: [{ id: 'navy', hex: '#1F2A44', name: { th: 'กรมท่า', en: 'Navy' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#1F2A44', brim: '#1F2A44', text: 'M', sub: 'EST. AKE.JJ', motif: 'crown', textColor: '#F5F1E8', accent: '#C49A62', backdrop: '#DCE3EC' }
      },
      {
        id: 'dope-script-cap', slug: 'dope-script-cap', cat: 'baseball', kind: 'ready', price: 550, stock: 18, featured: true,
        name: { th: 'หมวกแก๊ป Dope Script', en: 'Dope Script Cap' },
        desc: { th: 'ปักตัวอักษร DOPE สีเหลืองสดบนหมวกดำ ตัดกับด้ายโทนเข้มอย่างลงตัว', en: 'Bold yellow DOPE lettering on a jet-black cap. A statement piece that pairs with everything.' },
        colors: [{ id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }, { id: 'olive', hex: '#4A4A33', name: { th: 'โอลีฟ', en: 'Olive' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#171717', brim: '#171717', text: 'DOPE', sub: 'STREET SERIES', textColor: '#F2C14E', accent: '#F2C14E', backdrop: '#EFE3C8' }
      },
      {
        id: 'jaisia-flame-cap', slug: 'jaisia-flame-cap', cat: 'snapback', kind: 'ready', price: 650, badge: 'limited', stock: 8, featured: true,
        name: { th: 'หมวกแก๊ป JaiSia Flame', en: 'JaiSia Flame Cap' },
        desc: { th: 'คอลเลกชันลิมิเต็ด ปักตัวอักษร JAISIA พร้อมเปลวไฟด้านข้าง ผลิตจำนวนจำกัด', en: 'Limited run. JAISIA wordmark with flame embroidery — numbered production, while stock lasts.' },
        colors: [{ id: 'royal', hex: '#2F5FD0', name: { th: 'น้ำเงินroyal', en: 'Royal Blue' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#2F5FD0', brim: '#2F5FD0', text: 'JAISIA', sub: 'LIMITED EDITION', motif: 'flame', textColor: '#FFFFFF', accent: '#FFB347', backdrop: '#DCE6F7' }
      },
      {
        id: 'palm-studio-trucker', slug: 'palm-studio-trucker', cat: 'snapback', kind: 'ready', price: 620, stock: 15, featured: true,
        name: { th: 'หมวกทรัคเกอร์ Palm Studio', en: 'Palm Studio Trucker' },
        desc: { th: 'ทรัคเกอร์หน้าโฟม หลังตาข่ายโปร่ง ปักต้นปาล์มและข้อความ PALM STUDIO สไตล์รีสอร์ทสตรีท', en: 'Foam-front trucker with breathable mesh back, palm motif and PALM STUDIO embroidery. Resort-street vibes.' },
        colors: [{ id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }, { id: 'sand', hex: '#D8C7A8', name: { th: 'แซนด์', en: 'Sand' }, text: '#171717' }],
        sizes: ['Free Size'],
        art: { style: 'trucker', crown: '#171717', brim: '#171717', mesh: '#D9D2C5', text: 'PALM STUDIO', sub: 'BANGKOK', motif: 'palm', textColor: '#F5F1E8', accent: '#C49A62', backdrop: '#E3DACB' }
      },
      {
        id: 'm8-navy-dad-cap', slug: 'm8-navy-dad-cap', cat: 'baseball', kind: 'ready', price: 520, stock: 20,
        name: { th: 'หมวกแก๊ป M8 Navy', en: 'M8 Navy Dad Cap' },
        desc: { th: 'ทรง dad cap โค้งกำลังดี ปักตัวอักษร M8 สีแดงตัดกับเนื้อผ้ากรมท่า', en: 'Relaxed dad-cap silhouette with red M8 embroidery on deep navy twill.' },
        colors: [{ id: 'navy', hex: '#1F2A44', name: { th: 'กรมท่า', en: 'Navy' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#1F2A44', brim: '#1F2A44', text: 'M8', sub: 'NAVY SERIES', textColor: '#E4573D', accent: '#F5F1E8', backdrop: '#DFE4EA' }
      },
      {
        id: 'purple-bloom-cap', slug: 'purple-bloom-cap', cat: 'baseball', kind: 'ready', price: 590, badge: 'new', stock: 10,
        name: { th: 'หมวกแก๊ป Purple Bloom', en: 'Purple Bloom Cap' },
        desc: { th: 'ปักดอกไม้หลากสีบนหมวกม่วง เป็นงานปักละเอียดที่ใช้ด้ายหลายเฉด', en: 'Multi-colour floral embroidery on a deep purple cap — a detailed stitch study in every petal.' },
        colors: [{ id: 'purple', hex: '#5B3FA8', name: { th: 'ม่วง', en: 'Purple' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#5B3FA8', brim: '#4A3290', text: 'BLOOM', motif: 'flower', textColor: '#F7C7E0', accent: '#7CE0B0', backdrop: '#E6DFF2' }
      },
      {
        id: 'bangkok-leaf-cap', slug: 'bangkok-leaf-cap', cat: 'baseball', kind: 'ready', price: 580, stock: 14,
        name: { th: 'หมวกแก๊ป Bangkok Leaf', en: 'Bangkok Leaf Cap' },
        desc: { th: 'หมวกแก๊ปสีเขียวขี้ม้า ปักข้อความ Bangkok พร้อมใบไม้สีเขียวสด สำหรับคนรักธรรมชาติUrban', en: 'Olive cap with Bangkok lettering and a fresh green leaf motif. Made for city explorers.' },
        colors: [{ id: 'olive', hex: '#3E4A34', name: { th: 'โอลีฟเข้ม', en: 'Dark Olive' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#3E4A34', brim: '#3E4A34', text: 'BANGKOK', motif: 'leaf', textColor: '#E8E2D0', accent: '#7CCB58', backdrop: '#E1E5D8' }
      },
      {
        id: 'straw-bucket', slug: 'straw-bucket', cat: 'bucket', kind: 'ready', price: 450, stock: 30, featured: true,
        name: { th: 'หมวกบักเก็ต Straw', en: 'Straw Bucket Hat' },
        desc: { th: 'บักเก็ตปีกตก สีธรรมชาติ ปักชื่อร้านที่ด้านหน้า น้ำหนักเบา พับเก็บง่าย เหมาะกับทุกทริป', en: 'Natural-tone bucket hat with front embroidery. Lightweight, packable and made for sunny days.' },
        colors: [{ id: 'natural', hex: '#E3C78F', name: { th: 'สีธรรมชาติ', en: 'Natural' } }],
        sizes: ['Free Size'],
        art: { style: 'bucket', crown: '#E3C78F', brim: '#D9BA7C', text: 'AKE.JJ', sub: '', textColor: '#6B4F22', accent: '#F5F1E8', backdrop: '#EDE4CF' }
      },
      {
        id: 'sky-bucket', slug: 'sky-bucket', cat: 'bucket', kind: 'ready', price: 450, stock: 22, featured: true,
        name: { th: 'หมวกบักเก็ต Sky Pastel', en: 'Sky Pastel Bucket' },
        desc: { th: 'บักเก็ตสีฟ้าพาสเทล ปัก JJ เล็ก ๆ ตรงกลาง สดใส เข้ากับลุคหน้าร้อน', en: 'Pastel blue bucket with a small JJ embroidery. A fresh pop of colour for summer fits.' },
        colors: [{ id: 'sky', hex: '#8FC3DE', name: { th: 'ฟ้า', en: 'Sky' } }, { id: 'cream', hex: '#F0E7D8', name: { th: 'ครีม', en: 'Cream' }, text: '#171717' }],
        sizes: ['Free Size'],
        art: { style: 'bucket', crown: '#8FC3DE', brim: '#7FB6D4', text: 'JJ', textColor: '#FFFFFF', accent: '#F5F1E8', backdrop: '#DCEAF2' }
      },
      {
        id: 'camo-custom-cap', slug: 'camo-custom-cap', cat: 'baseball', kind: 'custom', price: 690, badge: 'custom', stock: 99, featured: true,
        name: { th: 'หมวกแก๊ป Camo ปักชื่อ', en: 'Camo Custom Cap' },
        desc: { th: 'หมวกแก๊ปพรินต์ลายพราง ปักข้อความหรือโลโก้ตามสั่ง ผลิตเมื่อสั่งเท่านั้น ใช้เวลาประมาณ 5–10 วันทำการ', en: 'Camo-print cap with your custom text or logo embroidery. Made to order, approx. 5–10 business days.' },
        colors: [{ id: 'camo', hex: '#5A6142', name: { th: 'ลายพราง', en: 'Camo' } }],
        sizes: ['S/M', 'L/XL'],
        art: { style: 'cap', crown: '#5A6142', brim: '#4A5136', camo: true, text: 'YOUR TEXT', sub: 'CUSTOM ORDER', textColor: '#FF8A3D', accent: '#FFD166', backdrop: '#DDD8C4' }
      },
      {
        id: 'signature-beanie', slug: 'signature-beanie', cat: 'beanie', kind: 'ready', price: 390, stock: 40,
        name: { th: 'หมวกบีนี่ Signature Ribbed', en: 'Signature Ribbed Beanie' },
        desc: { th: 'บีนี่ถักริ้วเนื้อนุ่ม พับขอบ ปัก AKE ที่ข้างหมวก เก็บความอบอุ่นได้ดี', en: 'Soft ribbed knit beanie with folded cuff and AKE embroidery. Warm, simple, everyday.' },
        colors: [{ id: 'red', hex: '#B3272D', name: { th: 'แดง', en: 'Red' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'beanie', crown: '#B3272D', cuff: '#171717', text: 'AKE', textColor: '#F5F1E8', accent: '#C49A62', backdrop: '#EFDCDC' }
      },
      {
        id: 'cream-pom-beanie', slug: 'cream-pom-beanie', cat: 'beanie', kind: 'ready', price: 420, stock: 26,
        name: { th: 'หมวกบีนี่ Cream Pom', en: 'Cream Pom Beanie' },
        desc: { th: 'บีนี่สีครีมพับขอบ พร้อมปอมปอมนุ่มฟู ปัก JJ เล็ก ๆ น่ารัก', en: 'Cream knit beanie with fold-over cuff, fluffy pom and a small JJ embroidery.' },
        colors: [{ id: 'cream', hex: '#F2E7D5', name: { th: 'ครีม', en: 'Cream' } }, { id: 'pink', hex: '#E9B7C4', name: { th: 'ชมพู', en: 'Pink' } }],
        sizes: ['Free Size'],
        art: { style: 'beanie', crown: '#F2E7D5', cuff: '#E6D5BC', pom: true, pomColor: '#F7F0E4', text: 'JJ', textColor: '#6B5B46', accent: '#C49A62', backdrop: '#EFE8DA' }
      },
      {
        id: 'washed-olive-cap', slug: 'washed-olive-cap', cat: 'baseball', kind: 'ready', price: 520, stock: 16,
        name: { th: 'หมวกแก๊ป Washed Olive', en: 'Washed Olive Cap' },
        desc: { th: 'หมวกแก๊ปผ้าฟอกสีวินเทจ ปัก AKE พร้อมคำว่า VINTAGE ด้านล่าง', en: 'Vintage-washed cap with AKE embroidery and VINTAGE sub-mark. Soft, lived-in feel from day one.' },
        colors: [{ id: 'olive', hex: '#7A7C58', name: { th: 'โอลีฟวอช', en: 'Washed Olive' } }, { id: 'charcoal', hex: '#4B4B4B', name: { th: 'ชาร์โควอช', en: 'Washed Charcoal' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#7A7C58', brim: '#6B6D4C', text: 'AKE', sub: 'VINTAGE', textColor: '#F5F1E8', accent: '#D9C39A', backdrop: '#E6E2D1' }
      },
      {
        id: 'custom-embroidery-cap', slug: 'custom-embroidery-cap', cat: 'baseball', kind: 'custom', price: 590, badge: 'custom', stock: 99,
        name: { th: 'หมวกแก๊ปปักตามสั่ง', en: 'Custom Embroidery Cap' },
        desc: { th: 'เลือกสีหมวกและส่งข้อความ/โลโก้ที่ต้องการ เราปักให้ตามแบบ เริ่มต้น 1 ชิ้น ใช้เวลาประมาณ 5–10 วันทำการ', en: 'Pick your cap colour and send us your text or logo. From 1 piece, approx. 5–10 business days.' },
        colors: [{ id: 'cream', hex: '#F5F1E8', name: { th: 'ครีม', en: 'Cream' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }, { id: 'navy', hex: '#1F2A44', name: { th: 'กรมท่า', en: 'Navy' } }],
        sizes: ['Free Size'],
        art: { style: 'cap', crown: '#F5F1E8', brim: '#171717', text: 'YOUR LOGO', sub: 'MADE TO ORDER', textColor: '#171717', accent: '#C49A62', backdrop: '#EAE4D8' }
      },
      {
        id: 'team-trucker', slug: 'team-trucker', cat: 'snapback', kind: 'custom', price: 540, badge: 'wholesale', stock: 99,
        name: { th: 'หมวกทรัคเกอร์สำหรับทีม', en: 'Team Trucker Cap' },
        desc: { th: 'ทรัคเกอร์ปักโลโก้ทีม/องค์กร สำหรับสั่งผลิตจำนวนมาก เริ่มต้น 10 ใบ ราคาลดตามจำนวน', en: 'Trucker caps with your team or company embroidery. Bulk orders from 10 pcs with tier discounts.' },
        colors: [{ id: 'forest', hex: '#1E4C46', name: { th: 'เขียวฟอเรสต์', en: 'Forest' } }, { id: 'navy', hex: '#1F2A44', name: { th: 'กรมท่า', en: 'Navy' } }, { id: 'black', hex: '#171717', name: { th: 'ดำ', en: 'Black' } }],
        sizes: ['Free Size'],
        art: { style: 'trucker', crown: '#1E4C46', brim: '#1E4C46', mesh: '#F5F1E8', text: 'TEAM', sub: 'ORDER 10+', textColor: '#F5F1E8', accent: '#C49A62', backdrop: '#DCE8E5' }
      }
    ],

    portfolio: [
      { id: 'pf1', productId: 'm-crest-snapback', title: { th: 'M Crest Snapback', en: 'M Crest Snapback' }, tag: { th: 'ปักโลโก้', en: 'Logo embroidery' }, filter: 'logo', blurb: { th: 'ปักมงกุฎและตัวอักษร M ด้ายนูนสำหรับแบรนด์เสื้อผ้า', en: 'Raised crown & M crest embroidery for a clothing label.' } },
      { id: 'pf2', productId: 'jaisia-flame-cap', title: { th: 'JaiSia Flame', en: 'JaiSia Flame' }, tag: { th: 'ลิมิเต็ด', en: 'Limited run' }, filter: 'logo', blurb: { th: 'ตัวอักษร JAISIA พร้อมงานปักเปลวไฟหลายเฉดสี', en: 'JAISIA wordmark with multi-tone flame embroidery.' } },
      { id: 'pf3', productId: 'dope-script-cap', title: { th: 'Dope Script', en: 'Dope Script' }, tag: { th: 'ปักข้อความ', en: 'Text embroidery' }, filter: 'logo', blurb: { th: 'ปักตัวอักษรหนา สีเหลืองสด บนหมวกดำ', en: 'Bold yellow lettering on a jet-black cap.' } },
      { id: 'pf4', productId: 'palm-studio-trucker', title: { th: 'Palm Studio', en: 'Palm Studio' }, tag: { th: 'ปักโลโก้', en: 'Logo embroidery' }, filter: 'logo', blurb: { th: 'งานปักต้นปาล์มสำหรับแบรนด์รีสอร์ท', en: 'Palm motif embroidery for a resort-wear brand.' } },
      { id: 'pf5', productId: 'camo-custom-cap', title: { th: 'Camo × Your Text', en: 'Camo × Your Text' }, tag: { th: 'งานสั่งทำ', en: 'Custom order' }, filter: 'custom', blurb: { th: 'พรินต์ลายพรางพร้อมปักข้อความตามสั่ง', en: 'Camo print with made-to-order text embroidery.' } },
      { id: 'pf6', productId: 'custom-embroidery-cap', title: { th: 'Your Logo Cap', en: 'Your Logo Cap' }, tag: { th: 'งานสั่งทำ', en: 'Custom order' }, filter: 'custom', blurb: { th: 'หมวกครีมปักโลโก้ลูกค้า เริ่มต้น 1 ใบ', en: 'Cream cap with customer logo, from a single piece.' } },
      { id: 'pf7', productId: 'team-trucker', title: { th: 'Team Trucker ×30', en: 'Team Trucker ×30' }, tag: { th: 'ขายส่ง', en: 'Wholesale' }, filter: 'wholesale', blurb: { th: 'ผลิตให้ทีมกีฬา 30 ใบ ปักโลโก้ทีม 1 ตำแหน่ง', en: '30 caps for a sports team with one-position logo.' } },
      { id: 'pf8', productId: 'classic-ake-cap', title: { th: 'Ake Classic ×100', en: 'Ake Classic ×100' }, tag: { th: 'ขายส่ง', en: 'Wholesale' }, filter: 'wholesale', blurb: { th: 'ออเดอร์องค์กร 100 ใบ พร้อมแพ็กแยกขนาด', en: 'Corporate order of 100 caps, packed by size.' } },
      { id: 'pf9', productId: 'purple-bloom-cap', title: { th: 'Purple Bloom', en: 'Purple Bloom' }, tag: { th: 'ปักลาย', en: 'Art embroidery' }, filter: 'custom', blurb: { th: 'งานปักดอกไม้หลายเฉดบนหมวกม่วง', en: 'Multi-colour floral embroidery on purple.' } },
      { id: 'pf10', productId: 'straw-bucket', title: { th: 'Straw Bucket', en: 'Straw Bucket' }, tag: { th: 'ปักชื่อร้าน', en: 'Shop name' }, filter: 'logo', blurb: { th: 'บักเก็ตธรรมชาติ ปักชื่อร้านด้านหน้า', en: 'Natural bucket hat with front shop-name embroidery.' } },
      { id: 'pf11', productId: 'signature-beanie', title: { th: 'Signature Beanie', en: 'Signature Beanie' }, tag: { th: 'ปักข้อความ', en: 'Text embroidery' }, filter: 'custom', blurb: { th: 'บีนี่แดงพับขอบ ปัก AKE ด้านข้าง', en: 'Red cuffed beanie with side AKE embroidery.' } },
      { id: 'pf12', productId: 'washed-olive-cap', title: { th: 'Washed Olive', en: 'Washed Olive' }, tag: { th: 'วินเทจ', en: 'Vintage wash' }, filter: 'wholesale', blurb: { th: 'หมวกฟอกวอชสำหรับคอลเลกชันคาเฟ่', en: 'Washed caps for a café merch collection.' } }
    ],

    tiers: [
      { min: 10, max: 49, off: 10, lead: { th: '10–14 วันทำการ', en: '10–14 business days' } },
      { min: 50, max: 99, off: 18, lead: { th: '12–18 วันทำการ', en: '12–18 business days' } },
      { min: 100, max: 299, off: 25, lead: { th: '15–22 วันทำการ', en: '15–22 business days' } },
      { min: 300, max: null, off: null, lead: { th: '20–30 วันทำการ', en: '20–30 business days' } }
    ],

    faq: [
      { q: { th: 'สั่งงานปักขั้นต่ำกี่ชิ้น?', en: 'Is there a minimum order for embroidery?' }, a: { th: 'งานปักชื่อหรือข้อความเริ่มต้นที่ 1 ชิ้น งานปักโลโก้แนะนำ 6 ชิ้นขึ้นไป และงานขายส่งเริ่มต้นที่ 10 ชิ้น', en: 'Text/name embroidery starts from 1 piece. Logo embroidery is recommended from 6 pieces, and wholesale orders start from 10 pieces.' } },
      { q: { th: 'ใช้เวลาผลิตนานแค่ไหน?', en: 'How long does production take?' }, a: { th: 'สินค้าพร้อมส่งจัดส่งภายใน 1–2 วันทำการ งานปักตามสั่งใช้เวลาประมาณ 5–10 วันทำการ และงานผลิตจำนวนมาก 10–30 วันทำการ ขึ้นอยู่กับแบบและจำนวน (เป็นระยะเวลาโดยประมาณ)', en: 'Ready-to-ship items leave within 1–2 business days. Custom embroidery takes about 5–10 business days and bulk production 10–30 business days depending on design and quantity. These are estimates.' } },
      { q: { th: 'ชำระเงินได้ช่องทางไหน?', en: 'What payment methods are available?' }, a: { th: 'รองรับการโอนเงินผ่านธนาคาร และ PromptPay หลังสั่งซื้อระบบจะแสดงรายละเอียดบัญชีและ QR ให้ จากนั้นแนบสลิปเพื่อให้เจ้าหน้าที่ตรวจสอบ', en: 'Bank transfer and PromptPay. After checkout you will see the account details and QR, then upload your payment slip for staff verification.' } },
      { q: { th: 'แนบสลิปแล้วทำไมสถานะยังไม่เป็นชำระแล้ว?', en: 'Why is my order still awaiting payment review after uploading a slip?' }, a: { th: 'ระบบจะแสดงสถานะ "รอตรวจสอบการชำระเงิน" จนกว่าเจ้าหน้าที่จะตรวจสอบและยืนยันยอด ปกติภายใน 1 วันทำการ หลักฐานการโอนไม่ถือเป็นการชำระเงินที่ยืนยันแล้วจนกว่าจะผ่านการตรวจสอบ', en: 'The order stays in "Payment review" until a staff member verifies the transfer, normally within 1 business day. An uploaded slip is not treated as confirmed payment.' } },
      { q: { th: 'ส่งไฟล์แบบงานปักได้นามสกุลอะไร?', en: 'Which artwork file types can I send?' }, a: { th: 'รองรับ AI, EPS, SVG, PDF, PNG และ JPG ขนาดไม่เกิน 10 MB ต่อไฟล์ แนะนำไฟล์เวกเตอร์สำหรับงานปัก และไฟล์จะถูกเก็บเป็นความลับ', en: 'AI, EPS, SVG, PDF, PNG and JPG up to 10 MB per file. Vector files are recommended for embroidery. All artwork is kept private.' } },
      { q: { th: 'นโยบายเปลี่ยนหรือคืนสินค้าเป็นอย่างไร?', en: 'What is the return or exchange policy?' }, a: { th: 'สินค้าพร้อมส่งเปลี่ยนได้ภายใน 7 วันหากยังไม่ได้ใช้งานและป้ายยังอยู่ ส่วนงานสั่งทำหรือปักเฉพาะตัวไม่สามารถเปลี่ยนหรือคืนได้ เว้นแต่ชำรุดจากขั้นตอนการผลิต', en: 'Ready-to-ship items can be exchanged within 7 days if unused with tags attached. Custom or personalised items cannot be returned unless faulty from production.' } },
      { q: { th: 'ติดตามสถานะคำสั่งซื้อได้ที่ไหน?', en: 'Where can I track my order?' }, a: { th: 'ใช้เลขที่คำสั่งซื้อ (เช่น AJH-…) ที่หน้า "ติดตามคำสั่งซื้อ" หรือดูประวัติคำสั่งซื้อและคำขอสั่งทำได้ที่หน้า "บัญชีของฉัน"', en: 'Use your order number (e.g. AJH-…) on the Track Order page, or view your order and custom request history under My Account.' } },
      { q: { th: 'ต้องการสั่งขายส่งหรือทำหมวกให้องค์กร ต้องเริ่มอย่างไร?', en: 'How do I start a wholesale or corporate order?' }, a: { th: 'ส่งฟอร์มขอใบเสนอราคาที่หน้าขายส่ง ระบุจำนวนและรายละเอียดงาน ทีมขายจะตรวจสอบและส่งใบเสนอราคาพร้อมส่วนลดตามจำนวนให้ภายใน 1–2 วันทำการ', en: 'Submit the quote request form on the Wholesale page with quantity and requirements. Our sales team will review and send a tiered quotation within 1–2 business days.' } }
    ],

    orderFlow: ['pending_payment', 'payment_review', 'paid', 'processing', 'shipped', 'completed'],
    customFlow: ['submitted', 'reviewing', 'quoted', 'awaiting_approval', 'approved', 'deposit_pending', 'production', 'quality_check', 'ready_to_ship', 'shipped', 'completed'],
    stages: ['artwork_review', 'materials_preparation', 'embroidery', 'finishing', 'quality_check', 'packing'],

    status: {
      order: {
        pending_payment: { th: 'รอชำระเงิน', en: 'Pending payment', cls: 'warn' },
        payment_review: { th: 'รอตรวจสอบการชำระเงิน', en: 'Payment review', cls: 'info' },
        paid: { th: 'ชำระเงินแล้ว', en: 'Paid', cls: 'ok' },
        processing: { th: 'กำลังเตรียมสินค้า', en: 'Processing', cls: 'info' },
        shipped: { th: 'จัดส่งแล้ว', en: 'Shipped', cls: 'ok' },
        completed: { th: 'สำเร็จ', en: 'Completed', cls: 'ok' },
        cancelled: { th: 'ยกเลิก', en: 'Cancelled', cls: 'danger' },
        payment_rejected: { th: 'หลักฐานไม่ผ่าน', en: 'Payment rejected', cls: 'danger' },
        refunded: { th: 'คืนเงินแล้ว', en: 'Refunded', cls: 'muted' },
        on_hold: { th: 'พักรายการ', en: 'On hold', cls: 'muted' }
      },
      custom: {
        submitted: { th: 'ส่งคำขอแล้ว', en: 'Submitted', cls: 'warn' },
        reviewing: { th: 'กำลังตรวจสอบแบบ', en: 'Reviewing', cls: 'info' },
        quoted: { th: 'เสนอราคาแล้ว', en: 'Quoted', cls: 'info' },
        awaiting_approval: { th: 'รอลูกค้าอนุมัติ', en: 'Awaiting approval', cls: 'warn' },
        approved: { th: 'อนุมัติใบเสนอราคา', en: 'Approved', cls: 'ok' },
        deposit_pending: { th: 'รอมัดจำ', en: 'Deposit pending', cls: 'warn' },
        production: { th: 'อยู่ระหว่างผลิต', en: 'In production', cls: 'info' },
        quality_check: { th: 'ตรวจสอบคุณภาพ', en: 'Quality check', cls: 'info' },
        ready_to_ship: { th: 'พร้อมจัดส่ง', en: 'Ready to ship', cls: 'ok' },
        shipped: { th: 'จัดส่งแล้ว', en: 'Shipped', cls: 'ok' },
        completed: { th: 'สำเร็จ', en: 'Completed', cls: 'ok' },
        rejected: { th: 'ไม่รับงาน', en: 'Rejected', cls: 'danger' },
        cancelled: { th: 'ยกเลิก', en: 'Cancelled', cls: 'danger' },
        on_hold: { th: 'พักรายการ', en: 'On hold', cls: 'muted' }
      },
      stage: {
        artwork_review: { th: 'ตรวจแบบ', en: 'Artwork review' },
        materials_preparation: { th: 'เตรียมวัสดุ', en: 'Materials preparation' },
        embroidery: { th: 'ปัก', en: 'Embroidery' },
        finishing: { th: 'ตกแต่ง/เก็บงาน', en: 'Finishing' },
        quality_check: { th: 'ตรวจคุณภาพ', en: 'Quality check' },
        packing: { th: 'แพ็กสินค้า', en: 'Packing' }
      }
    },

    badge: {
      bestseller: { th: 'ขายดี', en: 'Bestseller', cls: 'ink' },
      new: { th: 'ใหม่', en: 'New', cls: 'accent' },
      limited: { th: 'ลิมิเต็ด', en: 'Limited', cls: 'ink' },
      custom: { th: 'สั่งทำ', en: 'Made to order', cls: 'soft' },
      wholesale: { th: 'ขายส่ง', en: 'Wholesale', cls: 'soft' },
      sale: { th: 'ลดราคา', en: 'Sale', cls: 'accent' }
    },

    defaults: {
      settings: {
        email: 'wonder.hat@hotmail.com',
        line: '@akejjhats',
        facebook: 'https://www.facebook.com/search/top/?q=Ake.JJ.Hats',
        phone: '',
        address: { th: 'กรุงเทพมหานคร (กรุณายืนยันที่อยู่หน้าร้าน)', en: 'Bangkok, Thailand (confirm shop address before launch)' },
        hours: { th: 'จ.–ส. 09:00–17:00 น. (โดยประมาณ)', en: 'Mon–Sat 09:00–17:00 (approx.)' },
        bank: { bank: 'ธนาคารกสิกรไทย', account: 'xxx-x-xxxxx-x', holder: 'Ake.JJ.Hats' },
        promptpay: '08x-xxx-xxxx',
        shippingFee: 60,
        freeShipMin: 1000
      }
    }
  };

  window.AJH_DATA = D;
})();
