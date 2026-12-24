/* ==========================================================================
   Ake.JJ.Hats — Core (storage, i18n, layout, cart, orders, SVG product art)
   Pure vanilla JS, no build step. Works from file:// or any static host.
   ========================================================================== */
(function () {
  'use strict';
  const D = window.AJH_DATA, I18N = window.AJH_I18N;
  const A = window.A = {};
  const K = A.KEYS = {
    cart: 'ajh_cart_v1', orders: 'ajh_orders_v1', custom: 'ajh_custom_v1', wholesale: 'ajh_wholesale_v1',
    msgs: 'ajh_messages_v1', jobs: 'ajh_jobs_v1', settings: 'ajh_settings_v1', lang: 'ajh_lang',
    seeded: 'ajh_seeded_v1', admin: 'ajh_admin_session'
  };

  /* ---------- tiny utils ---------- */
  const pad = (n, l = 2) => String(n).padStart(l, '0');
  A.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  A.get = (key, fb) => { try { const v = localStorage.getItem(key); return v == null ? fb : JSON.parse(v); } catch (e) { return fb; } };
  A.set = (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { A.toast('Storage is full', 'err'); } };
  A.money = n => '฿' + Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
  A.dt = iso => { if (!iso) return '—'; const d = new Date(iso); return d.toLocaleDateString(A.lang() === 'th' ? 'th-TH' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) + ' · ' + d.toLocaleTimeString(A.lang() === 'th' ? 'th-TH' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); };
  A.code = (prefix, len = 4) => { const d = new Date(); const ymd = String(d.getFullYear()).slice(2) + pad(d.getMonth() + 1) + pad(d.getDate()); const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let r = ''; for (let i = 0; i < len; i++) r += chars[Math.floor(Math.random() * chars.length)]; return prefix + '-' + ymd + '-' + r; };

  /* ---------- language ---------- */
  A.lang = () => localStorage.getItem(K.lang) || 'th';
  A.loc = function (o) { if (!o || typeof o !== 'object') return o == null ? '' : String(o); const l = A.lang(); return o[l] != null ? o[l] : (o.th != null ? o.th : (o.en != null ? o.en : '')); };
  A.t = function (key, vars) {
    const parts = String(key).split('.'); let v = I18N[A.lang()]; for (const p of parts) { v = v && v[p]; }
    if (typeof v !== 'string') { v = I18N.en; for (const p of parts) { v = v && v[p]; } }
    v = typeof v === 'string' ? v : key;
    if (vars) for (const k in vars) v = v.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
    return v;
  };
  A.switchLang = function (l) {
    if (l !== 'th' && l !== 'en') return;
    localStorage.setItem(K.lang, l); document.documentElement.lang = l;
    if (document.body.dataset.page === 'admin') return;
    renderLayout(); if (currentRender) currentRender();
  };

  /* ---------- icons ---------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
    user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
    bag: '<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M7 17 17 7M9 7h8v8"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3z"/><path d="m9 12 2 2 4-4"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13 7 4 4"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
    leaf: '<path d="M20 4C11 4 5 9 5 17c0 1 .2 2 .5 3C7 14 11 11 16 9c-4 3-7 6-8.5 11C15 20 20 14 20 4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 15-4z"/>',
    phone: '<path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
    pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2 0-1.5 1-2 2.5-2H19a3 3 0 0 0 3-3c0-6-4.5-11-10-11z"/><circle cx="7.5" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="11" r="1"/>',
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5zM3 13l9 5 9-5"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',
    download: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>',
    home: '<path d="m3 11 9-8 9 8v9H3z"/><path d="M9 20v-6h6v6"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 14h2M14 18h2v2M18 18h2v2"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    crown: '<path d="M3 18h18M4 16 3 7l5 4 4-7 4 7 5-4-1 9z"/>'
  };
  A.icon = (name, cls) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${ICONS[name] || ''}</svg>`;

  /* ---------- settings ---------- */
  A.settings = function () {
    const def = D.defaults.settings, st = A.get(K.settings, {});
    return Object.assign({}, def, st, { bank: Object.assign({}, def.bank, st.bank || {}) });
  };

  /* ---------- SVG hat artwork ---------- */
  function hexRgb(h) { h = String(h || '#171717').replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0]; }
  function lum(h) { const [r, g, b] = hexRgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }
  function isDark(h) { return lum(h) < .55; }
  function shade(h, amt) { const [r, g, b] = hexRgb(h); const f = v => Math.max(0, Math.min(255, Math.round(v + amt * 2.55))); return '#' + [f(r), f(g), f(b)].map(v => v.toString(16).padStart(2, '0')).join(''); }

  function motif(kind, a) {
    const ac = a.accent || '#C49A62';
    switch (kind) {
      case 'flame': return `<path d="M19 2c2 8 11 10 11 20a11 11 0 0 1-22 0c0-4 2-7 4-10 1 3 3 4 5 4-1-5 0-10 2-14z" transform="translate(-1 1)" fill="${ac}"/><path d="M19 20c2 3 4 5 4 8a4 4 0 0 1-8 0c0-3 2-5 4-8z" transform="translate(-1 1)" fill="#FFD166"/>`;
      case 'leaf': return `<path d="M31 5C15 5 5 14 5 31c17 0 26-10 26-26z" fill="${ac}"/><path d="M9 28C15 20 21 14 29 7" stroke="${shade(ac, -35)}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      case 'palm': return `<g stroke="${a.textColor}" stroke-width="2.4" fill="none" stroke-linecap="round"><path d="M18 34V15"/><path d="M18 15C13 7 7 7 3 10c5 1 8 3 11 7M18 15c5-8 11-8 15-5-5 1-8 3-11 7M18 15c-5-4-10-3-13 1 4-1 8 0 11 3M18 15c5-4 10-3 13 1-4-1-8 0-11 3M18 15c-1-6 1-10 4-12 0 5-1 8-2 12"/></g>`;
      case 'flower': return `<g fill="${ac}"><ellipse cx="18" cy="8" rx="5" ry="7"/><ellipse cx="18" cy="8" rx="5" ry="7" transform="rotate(72 18 18)"/><ellipse cx="18" cy="8" rx="5" ry="7" transform="rotate(144 18 18)"/><ellipse cx="18" cy="8" rx="5" ry="7" transform="rotate(216 18 18)"/><ellipse cx="18" cy="8" rx="5" ry="7" transform="rotate(288 18 18)"/></g><circle cx="18" cy="18" r="4.5" fill="#FFD166"/>`;
      case 'crown': return `<path d="M5 27 8 10l7 8 3-12 3 12 7-8 3 17z" fill="${ac}"/><rect x="5" y="28" width="26" height="4" rx="2" fill="${ac}"/>`;
      default: return '';
    }
  }

  function embroidery(cx, baseY, a, maxW, size) {
    const txt = String(a.text || '').toUpperCase();
    const hasMotif = a.motif && a.motif !== 'none';
    let out = '';
    if (hasMotif) out += `<g transform="translate(${cx - 18},${baseY - size - 32}) scale(0.96)">${motif(a.motif, a)}</g>`;
    if (txt) {
      const fs = Math.max(13, Math.min(size, (maxW / Math.max(1, txt.length)) * 1.66));
      out += `<text x="${cx}" y="${baseY}" text-anchor="middle" font-family="Inter, Prompt, Arial, sans-serif" font-weight="900" font-size="${fs.toFixed(1)}" letter-spacing="${Math.max(0.4, fs * 0.035).toFixed(1)}" fill="${a.textColor}">${A.esc(txt)}</text>`;
      if (a.sub) out += `<text x="${cx}" y="${baseY + 19}" text-anchor="middle" font-family="Inter, Prompt, Arial, sans-serif" font-weight="700" font-size="10.5" letter-spacing="2.8" fill="${a.accent}">${A.esc(String(a.sub).toUpperCase())}</text>`;
    }
    return out;
  }

  A.hat = function (art, opts) {
    opts = opts || {};
    const a = Object.assign({ style: 'cap', crown: '#171717', brim: '#171717', mesh: '#D9D2C5', cuff: '#171717', stitch: '#C49A62', textColor: '#F5F1E8', text: '', sub: '', motif: 'none', accent: '#C49A62', pom: false, camo: false }, art);
    if (opts.recolor) {
      a.crown = opts.recolor; a.brim = opts.recolor; a.camo = false;
      if (a.style === 'bucket') a.brim = shade(opts.recolor, -8);
      if (a.style === 'beanie') a.cuff = opts.cuff || shade(opts.recolor, -16);
      a.textColor = opts.textColor || (isDark(opts.recolor) ? '#F5F1E8' : '#171717');
    }
    const id = 'h' + Math.random().toString(36).slice(2, 9);
    const dark = isDark(a.crown);
    const seam = dark ? 'rgba(255,255,255,.17)' : 'rgba(0,0,0,.15)';
    const stitchC = lum(a.brim) > .55 ? 'rgba(0,0,0,.28)' : 'rgba(255,255,255,.3)';
    const defs = [], parts = [];
    let crownFill = a.crown;
    if (a.camo) {
      crownFill = `url(#${id}-camo)`;
      defs.push(`<pattern id="${id}-camo" width="52" height="52" patternUnits="userSpaceOnUse"><rect width="52" height="52" fill="${a.crown}"/><path d="M-8 12c9-9 20-9 27 0s16 9 25 0v11c-9 9-18 9-25 0s-18-9-27 0z" fill="${shade(a.crown, -14)}"/><path d="M8 38c7-7 16-7 23 2s11 7 18 0v10c-9 7-16 7-23-2s-14-7-18 4z" fill="${shade(a.crown, 16)}"/><ellipse cx="40" cy="9" rx="10" ry="6" fill="${shade(a.crown, -22)}"/></pattern>`);
    }
    const st = a.style;
    if (st === 'beanie') {
      const cuffDark = isDark(a.cuff);
      const rib = cuffDark ? 'rgba(255,255,255,.14)' : 'rgba(0,0,0,.12)';
      let ribs = '';
      for (let x = 96; x <= 304; x += 16) ribs += `<path d="M${x} 200V254" />`;
      parts.push(`<ellipse cx="200" cy="284" rx="124" ry="13" fill="rgba(0,0,0,.10)"/>`);
      parts.push(`<path d="M88 206C88 120 134 66 200 66s112 54 112 140z" fill="${a.crown}"/>`);
      parts.push(`<path d="M88 206C88 120 134 66 200 66" fill="none" stroke="${seam}" stroke-width="2" opacity=".6"/>`);
      if (a.pom) parts.push(`<circle cx="200" cy="58" r="24" fill="${a.pomColor || '#F2E7D5'}"/><circle cx="200" cy="58" r="24" fill="none" stroke="rgba(0,0,0,.08)" stroke-width="2"/>`);
      parts.push(`<rect x="78" y="186" width="244" height="84" rx="26" fill="${a.cuff}"/>`);
      parts.push(`<g stroke="${rib}" stroke-width="2.4" opacity=".8" fill="none">${ribs}</g>`);
      parts.push(embroidery(200, 238, a, 176, 30));
    } else if (st === 'bucket') {
      parts.push(`<ellipse cx="200" cy="288" rx="152" ry="13" fill="rgba(0,0,0,.10)"/>`);
      parts.push(`<path d="M98 196C44 200 22 232 26 254c58 26 290 26 348 0 4-22-18-54-72-58-62 20-142 20-204 0z" fill="${a.brim}"/>`);
      parts.push(`<path d="M48 232c42 24 262 24 304 0" stroke="${stitchC}" stroke-width="2" fill="none" stroke-dasharray="5 6" stroke-linecap="round"/>`);
      parts.push(`<path d="M104 200C104 120 144 70 200 70s96 50 96 130q-96 24-192 0z" fill="${crownFill}"/>`);
      parts.push(`<path d="M104 197q96 24 192 0" stroke="${a.accent}" stroke-width="9" fill="none" opacity=".85"/>`);
      parts.push(`<path d="M150 86c-8 32-12 70-12 104M250 86c8 32 12 70 12 104" stroke="${seam}" fill="none" stroke-width="2"/>`);
      parts.push(`<ellipse cx="200" cy="70" rx="13" ry="6" fill="${shade(lum(a.crown) > .5 ? a.crown : '#cccccc', 14)}"/>`);
      parts.push(embroidery(200, a.motif && a.motif !== 'none' ? 152 : 144, a, 150, 34));
    } else {
      const trucker = st === 'trucker';
      if (trucker) defs.push(`<pattern id="${id}-mesh" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="${a.mesh}"/><circle cx="3.5" cy="3.5" r="1.5" fill="rgba(0,0,0,.22)"/></pattern>`);
      parts.push(`<ellipse cx="200" cy="300" rx="138" ry="14" fill="rgba(0,0,0,.10)"/>`);
      parts.push(`<path d="M56 188C84 170 316 170 344 188c16 62-50 104-144 104S40 250 56 188z" fill="${a.brim}"/>`);
      parts.push(`<path d="M74 232c36 22 88 32 126 32s90-10 126-32" fill="none" stroke="${stitchC}" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 5"/>`);
      parts.push(`<path d="M74 190c40 14 88 20 126 20s86-6 126-20" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="1.5"/>`);
      if (trucker) {
        parts.push(`<path d="M74 198C74 112 128 52 200 52s126 60 126 146q-126 20-252 0z" fill="url(#${id}-mesh)"/>`);
        parts.push(`<path d="M122 200C122 118 156 60 200 52c44 8 78 66 78 148q-78 16-156 0z" fill="${crownFill}"/>`);
        parts.push(`<path d="M122 200C122 118 156 60 200 52" fill="none" stroke="${seam}" stroke-width="2"/>`);
        parts.push(`<path d="M278 200C278 118 244 60 200 52" fill="none" stroke="${seam}" stroke-width="2"/>`);
      } else {
        parts.push(`<path d="M74 198C74 110 128 52 200 52s126 58 126 146q-126 20-252 0z" fill="${crownFill}"/>`);
        parts.push(`<path d="M200 52V200" stroke="${seam}" stroke-width="2"/>`);
        parts.push(`<path d="M128 78c-10 34-16 76-16 120M272 78c10 34 16 76 16 120M164 60c-7 16-11 36-13 56M236 60c7 16 11 36 13 56" stroke="${seam}" stroke-width="2" fill="none"/>`);
        parts.push(`<circle cx="150" cy="96" r="4" fill="${shade(lum(a.crown) > .45 ? a.crown : '#dddddd', dark ? 18 : -18)}"/><circle cx="250" cy="96" r="4" fill="${shade(lum(a.crown) > .45 ? a.crown : '#dddddd', dark ? 18 : -18)}"/>`);
      }
      parts.push(`<ellipse cx="200" cy="52" rx="13" ry="6.5" fill="${shade(a.crown, dark ? 20 : -18)}"/>`);
      parts.push(embroidery(200, a.motif && a.motif !== 'none' ? 150 : 140, a, trucker ? 126 : 184, trucker ? 30 : 36));
    }
    return `<svg viewBox="0 0 400 340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${A.esc(a.text || 'hat')} design">${defs.length ? `<defs>${defs.join('')}</defs>` : ''}${parts.join('')}</svg>`;
  };

  A.hatFor = function (p, color, opts) {
    if (!p) return '';
    if (!color || color.id === (p.colors[0] && p.colors[0].id)) return A.hat(p.art, opts);
    return A.hat(p.art, Object.assign({ recolor: color.hex, textColor: color.text }, opts || {}));
  };

  /* ---------- catalog helpers ---------- */
  A.product = id => D.products.find(p => p.id === id);
  A.cat = id => D.categories.find(c => c.id === id);
  A.status = (type, key) => { const s = D.status[type] && D.status[type][key]; return s ? A.loc(s) : key; };
  A.badge = (type, key) => { const b = D.badge[key]; return b ? `<span class="badge ${b.cls}">${A.esc(A.loc(b))}</span>` : ''; };
  A.statusBadge = (type, key) => { const s = D.status[type] && D.status[type][key]; return s ? `<span class="badge ${s.cls}">${A.esc(A.loc(s))}</span>` : ''; };

  /* ---------- cart ---------- */
  A.cart = {
    all() { return A.get(K.cart, []); },
    save(items) { A.set(K.cart, items); A.updateBadge(); },
    count() { return A.cart.all().reduce((s, i) => s + i.qty, 0); },
    add(id, opts) {
      opts = opts || {};
      const p = A.product(id); if (!p) return;
      const color = (p.colors || []).find(c => c.id === opts.colorId) || (p.colors || [])[0] || { id: '', hex: p.art.crown, name: p.name };
      const size = opts.size || (p.sizes || ['Free Size'])[0];
      const qty = Math.max(1, Math.min(99, parseInt(opts.qty, 10) || 1));
      const addon = !!opts.addon && p.kind === 'ready';
      const addonText = addon ? String(opts.addonText || '').trim() : '';
      const items = A.cart.all();
      const hit = items.find(i => i.id === id && i.colorId === color.id && i.size === size && !!i.addon === addon && (i.addonText || '') === addonText);
      if (hit) hit.qty = Math.min(99, hit.qty + qty);
      else items.push({ id, colorId: color.id, size, qty, addon, addonText });
      A.cart.save(items);
      A.toast(A.t('cart.added') + ' · ' + A.loc(p.name), 'ok');
    },
    setQty(idx, qty) {
      const items = A.cart.all(); if (!items[idx]) return;
      qty = parseInt(qty, 10) || 0;
      if (qty < 1) { items.splice(idx, 1); A.toast(A.t('cart.removed')); }
      else { items[idx].qty = Math.min(99, qty); A.toast(A.t('cart.updated'), 'ok'); }
      A.cart.save(items);
    },
    remove(idx) { const items = A.cart.all(); if (!items[idx]) return; items.splice(idx, 1); A.cart.save(items); A.toast(A.t('cart.removed')); A.refresh(); },
    clear() { A.cart.save([]); },
    details() {
      const s = A.settings(); let subtotal = 0, count = 0;
      const items = A.cart.all().map((it, idx) => {
        const p = A.product(it.id); if (!p) return null;
        const unit = p.price + (it.addon ? D.embroideryAddonPrice : 0);
        const line = unit * it.qty; subtotal += line; count += it.qty;
        const color = (p.colors || []).find(c => c.id === it.colorId) || (p.colors || [])[0];
        return Object.assign({}, it, { idx, p, color, unit, line });
      }).filter(Boolean);
      const shipping = subtotal === 0 ? 0 : (subtotal >= s.freeShipMin ? 0 : s.shippingFee);
      return { items, subtotal, shipping, total: subtotal + shipping, count, freeShipMin: s.freeShipMin, remaining: Math.max(0, s.freeShipMin - subtotal) };
    }
  };
  A.quickAdd = function (id) { A.cart.add(id, {}); };

  /* ---------- stores ---------- */
  A.orders = {
    all() { return A.get(K.orders, []); },
    save(list) { A.set(K.orders, list); },
    find(no) { no = String(no || '').trim().toUpperCase(); return A.orders.all().find(o => String(o.no).toUpperCase() === no); },
    upsert(order) { const list = A.orders.all(); const i = list.findIndex(o => o.no === order.no); if (i >= 0) list[i] = order; else list.unshift(order); A.orders.save(list); },
    update(no, patch) { const o = A.orders.find(no); if (!o) return null; Object.assign(o, patch); A.orders.upsert(o); return o; },
    setStatus(no, status, extra) {
      const o = A.orders.find(no); if (!o) return null;
      o.status = status; o.history = o.history || []; o.history.push(Object.assign({ status, at: new Date().toISOString() }, extra || {}));
      A.orders.upsert(o); return o;
    }
  };
  A.custom = {
    all() { return A.get(K.custom, []); },
    find(id) { return A.custom.all().find(r => r.id === id); },
    create(data) { const list = A.custom.all(); const now = new Date().toISOString(); const rec = Object.assign({ id: 'cus-' + Date.now().toString(36), no: A.code('CUS', 6), createdAt: now, status: 'submitted' }, data, { history: [{ status: 'submitted', at: now }] }); list.unshift(rec); A.set(K.custom, list); return rec; },
    update(id, patch) { const list = A.custom.all(); const r = list.find(x => x.id === id); if (!r) return null; Object.assign(r, patch); A.set(K.custom, list); return r; },
    setStatus(id, status, meta) { const r = A.custom.find(id); if (!r) return null; r.status = status; r.history = r.history || []; r.history.push(Object.assign({ status, at: new Date().toISOString() }, meta || {})); A.custom.update(id, r); return r; }
  };
  A.wholesale = {
    all() { return A.get(K.wholesale, []); },
    find(id) { return A.wholesale.all().find(r => r.id === id); },
    create(data) { const list = A.wholesale.all(); const rec = Object.assign({ id: 'ws-' + Date.now().toString(36), no: A.code('WS', 4), createdAt: new Date().toISOString(), status: 'new' }, data); list.unshift(rec); A.set(K.wholesale, list); return rec; },
    update(id, patch) { const list = A.wholesale.all(); const r = list.find(x => x.id === id); if (!r) return null; Object.assign(r, patch); A.set(K.wholesale, list); return r; }
  };
  A.messages = {
    all() { return A.get(K.msgs, []); },
    create(data) { const list = A.messages.all(); const rec = Object.assign({ id: 'msg-' + Date.now().toString(36), createdAt: new Date().toISOString(), status: 'new' }, data); list.unshift(rec); A.set(K.msgs, list); return rec; }
  };
  A.jobs = {
    all() { return A.get(K.jobs, []); },
    find(id) { return A.jobs.all().find(j => j.id === id); },
    createForCustom(rec) {
      const existing = A.jobs.all().find(j => j.refType === 'custom' && j.refId === rec.id);
      if (existing) return existing;
      const job = { id: 'job-' + Date.now().toString(36), no: A.code('JB', 3), refType: 'custom', refId: rec.id, title: (rec.text || rec.hatType || 'Custom') + ' × ' + rec.qty, stageIndex: 0, stages: D.stages.map(k => ({ key: k, done: false, at: null, notes: '' })), createdAt: new Date().toISOString() };
      const list = A.jobs.all(); list.unshift(job); A.set(K.jobs, list); return job;
    },
    advance(id, notes) {
      const list = A.jobs.all(); const j = list.find(x => x.id === id); if (!j) return null;
      const cur = j.stages[j.stageIndex]; if (!cur) return j;
      cur.done = true; cur.at = new Date().toISOString(); cur.notes = notes || ''; j.stageIndex = Math.min(j.stages.length, j.stageIndex + 1);
      A.set(K.jobs, list); return j;
    }
  };

  /* ---------- demo seeds (so tracking + admin have something to show) ---------- */
  function seedDemo() {
    if (A.get(K.seeded, false)) return;
    const pName = id => ({ th: A.product(id).name.th, en: A.product(id).name.en });
    if (!A.get(K.orders, null)) {
      A.orders.save([{
        no: 'AJH-261218-DEMO', createdAt: '2026-12-18T09:40:00.000Z', status: 'shipped', demo: true,
        items: [
          { id: 'classic-ake-cap', name: pName('classic-ake-cap'), colorId: 'black', colorName: { th: 'ดำ', en: 'Black' }, size: 'Free Size', qty: 2, unitPrice: 490, addon: false, addonText: '' },
          { id: 'sky-bucket', name: pName('sky-bucket'), colorId: 'sky', colorName: { th: 'ฟ้า', en: 'Sky' }, size: 'Free Size', qty: 1, unitPrice: 450, addon: false, addonText: '' }
        ],
        subtotal: 1430, shipping: 0, total: 1430,
        customer: { name: 'Demo Customer', phone: '080-000-0000', email: 'demo@example.com', address: '123 Demo Road', subdistrict: 'อารีย์', district: 'พญาไท', province: 'กรุงเทพมหานคร', postcode: '10400', note: '' },
        payment: { method: 'bank', status: 'verified', ref: 'DEMO-TXN-001' },
        proofs: [{ name: 'slip-demo.jpg', at: '2026-12-18T10:12:00.000Z' }],
        history: [
          { status: 'pending_payment', at: '2026-12-18T09:40:00.000Z' }, { status: 'payment_review', at: '2026-12-18T10:12:00.000Z' },
          { status: 'paid', at: '2026-12-18T14:05:00.000Z' }, { status: 'processing', at: '2026-12-19T09:00:00.000Z' },
          { status: 'shipped', at: '2026-12-20T11:30:00.000Z' }
        ]
      }]);
    }
    if (!A.get(K.custom, null)) {
      A.custom.all(); // no-op
      A.set(K.custom, [{
        id: 'cus-demo', no: 'CUS-261217-DEMO01', createdAt: '2026-12-17T08:20:00.000Z', demo: true, status: 'production',
        customer: { name: 'Demo Brand', email: 'brand@example.com', phone: '080-000-0000' },
        hatType: 'Baseball Cap', hatColor: 'ดำ', qty: 30, text: 'DEMO CO.', position: 'ด้านหน้า', thread: 'ขาว', notes: 'ปักโลโก้ 1 ตำแหน่ง ด้ายขาว', artworkName: 'demo-logo.png',
        quotation: { no: 'QT-261218-0001', items: [{ desc: { th: 'หมวกแก๊ปปักโลโก้ 1 ตำแหน่ง', en: 'Embroidered cap, 1 position' }, qty: 30, unit: 240 }], subtotal: 7200, discount: 0, shipping: 0, total: 7200, validUntil: '2026-12-31' },
        history: [
          { status: 'submitted', at: '2026-12-17T08:20:00.000Z' }, { status: 'reviewing', at: '2026-12-17T11:00:00.000Z' },
          { status: 'quoted', at: '2026-12-18T09:10:00.000Z' }, { status: 'awaiting_approval', at: '2026-12-18T09:10:00.000Z' },
          { status: 'approved', at: '2026-12-18T13:00:00.000Z' }, { status: 'deposit_pending', at: '2026-12-18T13:00:00.000Z' },
          { status: 'production', at: '2026-12-19T10:00:00.000Z' }
        ]
      }]);
      A.set(K.jobs, [{
        id: 'job-demo', no: 'JB-261219-001', refType: 'custom', refId: 'cus-demo', title: 'DEMO CO. × 30', stageIndex: 2, createdAt: '2026-12-19T10:00:00.000Z',
        stages: [
          { key: 'artwork_review', done: true, at: '2026-12-19T10:00:00.000Z', notes: 'ตรวจแบบผ่าน' },
          { key: 'materials_preparation', done: true, at: '2026-12-20T09:00:00.000Z', notes: '' },
          { key: 'embroidery', done: false, at: null, notes: '' }, { key: 'finishing', done: false, at: null, notes: '' },
          { key: 'quality_check', done: false, at: null, notes: '' }, { key: 'packing', done: false, at: null, notes: '' }
        ]
      }]);
    }
    if (!A.get(K.wholesale, null)) {
      A.set(K.wholesale, [{ id: 'ws-demo', no: 'WS-261216-DEMO', createdAt: '2026-12-16T07:30:00.000Z', demo: true, status: 'quoted', company: 'Demo Football Club', contact: 'Coach A', email: 'coach@example.com', phone: '080-000-0000', qty: 120, requirements: 'หมวกทรัคเกอร์ 120 ใบ ปักโลโก้ทีม 1 ตำแหน่ง ด้ายขาว' }]);
    }
    A.set(K.seeded, true);
  }

  /* ---------- shared UI ---------- */
  A.toast = function (msg, type) {
    let root = document.getElementById('toast-root');
    if (!root) { root = document.createElement('div'); root.id = 'toast-root'; document.body.appendChild(root); }
    const el = document.createElement('div'); el.className = 'toast ' + (type || '');
    el.innerHTML = A.icon(type === 'err' ? 'close' : 'check') + '<span>' + A.esc(msg) + '</span>';
    root.appendChild(el);
    setTimeout(() => { el.style.transition = 'opacity .3s, transform .3s'; el.style.opacity = '0'; el.style.transform = 'translateY(8px)'; setTimeout(() => el.remove(), 320); }, 2800);
  };
  A.copy = function (text, msg) {
    const done = () => A.toast(msg || A.t('toast.copied'), 'ok');
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done)); }
    else fallbackCopy(text, done);
    function fallbackCopy(t, cb) { const ta = document.createElement('textarea'); ta.value = t; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); cb(); } catch (e) {} ta.remove(); }
  };
  A.modal = function (html) {
    A.closeModal();
    const b = document.createElement('div'); b.className = 'modal-backdrop'; b.id = 'modalRoot';
    b.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}<button class="modal-close" onclick="A.closeModal()" aria-label="Close">${A.icon('close')}</button></div>`;
    b.addEventListener('click', e => { if (e.target === b) A.closeModal(); });
    document.body.appendChild(b); document.body.style.overflow = 'hidden';
  };
  A.closeModal = function () { const m = document.getElementById('modalRoot'); if (m) m.remove(); document.body.style.overflow = ''; };
  A.toggleNav = function () { const n = document.getElementById('mobileNav'); if (n) n.classList.toggle('open'); };
  A.acc = function (btn) { const item = btn.closest('.acc'); if (item) item.classList.toggle('open'); };

  A.updateBadge = function () {
    const n = A.cart.count();
    document.querySelectorAll('.cart-btn .count').forEach(el => { el.textContent = n; el.classList.toggle('zero', !n); });
  };

  /* ---------- product card ---------- */
  A.prodCard = function (p) {
    const cat = A.cat(p.cat);
    const badges = [];
    if (p.badge) badges.push(A.badge('p', p.badge));
    if (p.oldPrice) badges.push(`<span class="badge white">-${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>`);
    const canQuick = p.kind === 'ready' && p.stock > 0;
    return `<article class="prod-card" data-id="${p.id}">
      <div class="prod-media" style="background:${p.art.backdrop}">
        <a class="prod-media-link" href="product.html?id=${p.id}" aria-label="${A.esc(A.loc(p.name))}"></a>
        ${badges.length ? `<div class="prod-badges">${badges.join('')}</div>` : ''}
        ${A.hat(p.art)}
        ${canQuick ? `<button type="button" class="prod-quick" onclick="A.quickAdd('${p.id}')">${A.icon('bag')}${A.t('act.quickAdd')}</button>` : ''}
      </div>
      <div class="prod-body">
        <div class="prod-meta"><span>${A.esc(A.loc(cat.name))}</span><span class="kind-${p.kind}">${A.t('kind.' + p.kind)}</span></div>
        <div class="prod-name"><a href="product.html?id=${p.id}">${A.esc(A.loc(p.name))}</a></div>
        <div class="prod-price-row"><span class="prod-price">${A.money(p.price)}</span>${p.oldPrice ? `<span class="prod-old">${A.money(p.oldPrice)}</span>` : ''}</div>
      </div>
    </article>`;
  };

  /* ---------- portfolio card + wholesale tier range (shared) ---------- */
  A.tierRange = function (t) {
    if (A.lang() === 'en') return t.max ? `${t.min}–${t.max} pcs` : `${t.min}+ pcs`;
    return t.max ? `${t.min}–${t.max} ชิ้น` : `${t.min}+ ชิ้น`;
  };
  A.folioCard = function (item, href) {
    const p = A.product(item.productId);
    return `<a class="folio-card" href="${href}" style="background:${p.art.backdrop}">
      <span class="folio-top badge white">${A.esc(A.loc(item.tag))}</span>
      ${A.hat(p.art)}
      <span class="folio-info"><span><b>${A.esc(A.loc(item.title))}</b><small>${A.esc(A.loc(item.tag))}</small></span><span class="go">${A.icon('arrowUp')}</span></span>
    </a>`;
  };

  /* ---------- layout (header + footer) ---------- */
  const NAV = [['home', 'index.html'], ['shop', 'shop.html'], ['custom', 'custom-order.html'], ['wholesale', 'wholesale.html'], ['portfolio', 'portfolio.html'], ['about', 'about.html'], ['contact', 'contact.html']];
  const ACTIVE_MAP = { home: 'home', shop: 'shop', product: 'shop', custom: 'custom', wholesale: 'wholesale', portfolio: 'portfolio', about: 'about', contact: 'contact', faq: 'contact', cart: 'cart', checkout: 'cart', track: 'shop', account: 'account' };

  function renderHeader() {
    const host = document.getElementById('site-header'); if (!host) return;
    const page = document.body.dataset.page, active = ACTIVE_MAP[page];
    const l = A.lang();
    const links = NAV.map(([k, href]) => `<a href="${href}" class="${active === k ? 'active' : ''}">${A.t('nav.' + k)}</a>`).join('');
    host.innerHTML = `
      <div class="announce"><div class="container">${A.t('announce')}</div></div>
      <header class="topbar">
        <div class="container topbar-in">
          <a class="brand" href="index.html" aria-label="Ake.JJ.Hats">
            <span class="brand-mark">${A.icon('crown')}</span>
            <span class="brand-word">AKE.JJ.HATS<small>${A.t('brandSub')}</small></span>
          </a>
          <nav class="nav" aria-label="Main">${links}</nav>
          <div class="top-actions">
            <a class="icon-btn hide-sm" href="shop.html" aria-label="Search" title="${A.esc(A.t('nav.shop'))}">${A.icon('search')}</a>
            <div class="lang-toggle" role="group" aria-label="Language">
              <button type="button" class="${l === 'th' ? 'on' : ''}" onclick="A.switchLang('th')" aria-pressed="${l === 'th'}">TH</button>
              <button type="button" class="${l === 'en' ? 'on' : ''}" onclick="A.switchLang('en')" aria-pressed="${l === 'en'}">EN</button>
            </div>
            <a class="icon-btn hide-sm" href="account.html" aria-label="${A.esc(A.t('nav.account'))}" title="${A.esc(A.t('nav.account'))}">${A.icon('user')}</a>
            <a class="cart-btn" href="cart.html" aria-label="${A.esc(A.t('nav.cart'))}">${A.icon('bag')}<span>${A.t('nav.cart')}</span><b class="count${A.cart.count() ? '' : ' zero'}">${A.cart.count()}</b></a>
            <button class="icon-btn menu-btn" type="button" onclick="A.toggleNav()" aria-label="Menu">${A.icon('menu')}</button>
          </div>
        </div>
        <div class="mobile-nav" id="mobileNav">
          ${NAV.map(([k, href]) => `<a href="${href}" class="${active === k ? 'active' : ''}">${A.t('nav.' + k)} ${A.icon('arrow')}</a>`).join('')}
          <a href="track-order.html">${A.t('nav.track')} ${A.icon('arrow')}</a>
          <a href="faq.html">${A.t('nav.faq')} ${A.icon('arrow')}</a>
          <a href="account.html">${A.t('nav.account')} ${A.icon('arrow')}</a>
        </div>
      </header>`;
  }

  function renderFooter() {
    const host = document.getElementById('site-footer'); if (!host) return;
    const s = A.settings(); const l = A.lang();
    const catLinks = D.categories.map(c => `<a href="shop.html?cat=${c.id}">${A.esc(A.loc(c.name))}</a>`).join('');
    host.innerHTML = `
      <footer class="footer">
        <div class="container">
          <div class="footer-cta">
            <div><div class="eyebrow light">AKE.JJ.HATS · CUSTOM EMBROIDERY</div><h2>${A.t('footer.ctaTitle')}</h2></div>
            <div style="display:flex;flex-direction:column;gap:14px;align-items:flex-start">
              <p style="color:rgba(245,241,232,.62);font-size:13.5px;max-width:320px">${A.t('footer.ctaText')}</p>
              <a class="btn btn-accent" href="custom-order.html">${A.t('footer.ctaBtn')} ${A.icon('arrow')}</a>
            </div>
          </div>
          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand" href="index.html" style="color:var(--chalk)">
                <span class="brand-mark" style="background:var(--accent);color:var(--ink)">${A.icon('crown')}</span>
                <span class="brand-word">AKE.JJ.HATS<small style="color:rgba(245,241,232,.5)">${A.t('brandSub')}</small></span>
              </a>
              <p>${A.t('footer.tagline')}</p>
            </div>
            <div class="footer-col"><h4>${A.t('footer.shopCol')}</h4>${catLinks}<a href="shop.html?kind=custom">${A.t('kind.custom')}</a></div>
            <div class="footer-col"><h4>${A.t('footer.serviceCol')}</h4>
              <a href="custom-order.html">${A.t('nav.custom')}</a><a href="wholesale.html">${A.t('nav.wholesale')}</a><a href="track-order.html">${A.t('nav.track')}</a><a href="faq.html">${A.t('nav.faq')}</a><a href="account.html">${A.t('nav.account')}</a>
            </div>
            <div class="footer-col"><h4>${A.t('footer.contactCol')}</h4>
              <ul class="footer-contact">
                <li>${A.icon('mail')}<a href="mailto:${A.esc(s.email)}">${A.esc(s.email)}</a></li>
                <li>${A.icon('chat')}<span>LINE: <b>${A.esc(s.line)}</b></span></li>
                <li>${A.icon('clock')}<span>${A.esc(A.loc(s.hours))}</span></li>
                <li>${A.icon('pin')}<span>${A.esc(A.loc(s.address))}</span></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>${A.t('footer.rights')}</span>
            <span style="display:flex;gap:16px;flex-wrap:wrap"><a href="about.html">${A.t('nav.about')}</a><a href="contact.html">${A.t('nav.contact')}</a><a href="admin.html">${A.t('nav.admin')}</a></span>
          </div>
        </div>
      </footer>`;
  }

  function renderLayout() { renderHeader(); renderFooter(); }

  /* ---------- page lifecycle ---------- */
  let currentRender = null;
  A.page = function (fn) { currentRender = fn; };
  A.refresh = function () {
    if (document.body.dataset.page === 'admin') { if (window.AJH_ADMIN_REFRESH) window.AJH_ADMIN_REFRESH(); return; }
    renderLayout(); if (currentRender) currentRender();
  };
  A.initPage = function () {
    const page = document.body.dataset.page;
    if (page === 'admin') { if (window.AJH_ADMIN_BOOT) window.AJH_ADMIN_BOOT(); return; }
    seedDemo(); renderLayout(); if (currentRender) currentRender();
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.documentElement.lang = A.lang();
    A.initPage();
  });
})();
