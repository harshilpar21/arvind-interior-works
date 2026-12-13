/* =========================================================
   Arvind Interior Works — 3D room scene illustrations
   Every scene is drawn on a 400 x 250 canvas (back wall).
   "back"  = things on / against the back wall
   "mid"   = furniture standing in the middle of the room
   "front" = foreground pieces close to the viewer
   ========================================================= */
(function () {
  const R = (x, y, w, h, f, rx = 0, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${ex}/>`;
  const C = (x, y, r, f, ex = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ex}/>`;
  const E = (x, y, rx, ry, f, ex = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${ex}/>`;
  const P = (d, f, ex = '') => `<path d="${d}" fill="${f}" ${ex}/>`;
  const L = (x1, y1, x2, y2, s, w = 2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const T = (x, y, t, s = 10, f = '#fff', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" fill="${f}" font-weight="${w}" text-anchor="middle" font-family="Poppins,Arial,sans-serif">${t}</text>`;
  const shadow = (x, w, y = 249) => E(x, y, w / 2, 4, 'rgba(0,0,0,.18)');

  /* ---------- reusable furniture ---------- */
  const plant = (x, s = 1, pot = '#c8a27a', b = 250) => {
    const h = 46 * s;
    return E(x, b - 1, 13 * s, 4, 'rgba(0,0,0,.18)') +
      P(`M${x} ${b - 22 * s} C${x - 26 * s} ${b - h - 10 * s} ${x - 6 * s} ${b - h - 30 * s} ${x} ${b - 22 * s}`, '#3f7d4f') +
      P(`M${x} ${b - 22 * s} C${x + 28 * s} ${b - h - 6 * s} ${x + 10 * s} ${b - h - 34 * s} ${x} ${b - 22 * s}`, '#4f9a61') +
      P(`M${x} ${b - 22 * s} C${x - 4 * s} ${b - h - 44 * s} ${x + 14 * s} ${b - h - 40 * s} ${x} ${b - 22 * s}`, '#2f6b40') +
      R(x - 10 * s, b - 24 * s, 20 * s, 24 * s, pot, 3 * s);
  };
  const frame = (x, y, w, h, a = '#d9a15b', b = '#2b5d8a') =>
    R(x - 3, y - 3, w + 6, h + 6, '#5b4330', 2) + R(x, y, w, h, '#f4ead9') +
    P(`M${x + 4} ${y + h - 4} C${x + w * .3} ${y + h * .2} ${x + w * .5} ${y + h * .9} ${x + w - 4} ${y + 8}`, 'none', `stroke="${a}" stroke-width="${Math.max(3, w / 10)}" stroke-linecap="round"`) +
    C(x + w * .7, y + h * .35, Math.min(w, h) * .14, b, 'opacity=".85"');
  const lamp = (x, h = 80, shade = '#f3e3c3') =>
    shadow(x, 22) + R(x - 1.5, 250 - h, 3, h, '#6b5444') + R(x - 9, 248, 18, 3, '#6b5444', 1) +
    P(`M${x - 13} ${250 - h} L${x + 13} ${250 - h} L${x + 9} ${250 - h - 20} L${x - 9} ${250 - h - 20}Z`, shade) +
    E(x, 250 - h + 12, 30, 26, 'rgba(255,214,140,.18)');
  const pendant = (x, y = 40, c = '#c9a15b') =>
    L(x, 0, x, y, '#555', 1.2) + P(`M${x - 12} ${y + 12} Q${x} ${y - 6} ${x + 12} ${y + 12}Z`, c) +
    E(x, y + 26, 22, 16, 'rgba(255,220,150,.25)');
  const windowW = (x, y, w, h, frameC = '#fff') =>
    R(x - 4, y - 4, w + 8, h + 8, frameC, 2) +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#sky)"/>` +
    R(x + w / 2 - 2, y, 4, h, frameC) + R(x, y + h * .45, w, 4, frameC) +
    P(`M${x + 6} ${y + h} L${x + w * .35} ${y + h * .6} L${x + w * .6} ${y + h} Z`, '#7fb08a', 'opacity=".6"');
  const curtain = (x, y, w, h, c) =>
    R(x - 6, y - 8, w + 12, 4, '#6b5444', 2) +
    P(`M${x - 4} ${y - 4} q6 ${h / 2} 0 ${h} h${w * .22} q-6 ${-h / 2} 0 ${-h}Z`, c) +
    P(`M${x + w + 4} ${y - 4} q-6 ${h / 2} 0 ${h} h${-w * .22} q6 ${-h / 2} 0 ${-h}Z`, c);
  const sofa = (x, w, c = '#e8dccb', cush = ['#c9a15b', '#1d3e6e', '#b8433a']) => {
    const y = 250;
    let s = shadow(x + w / 2, w + 10) +
      R(x, y - 58, w, 34, c, 8) + R(x - 8, y - 40, 16, 34, c, 6) + R(x + w - 8, y - 40, 16, 34, c, 6) +
      R(x + 4, y - 30, w - 8, 22, c, 5, 'filter="url(#dk)"') +
      R(x + 8, y - 8, 4, 8, '#5b4330') + R(x + w - 12, y - 8, 4, 8, '#5b4330');
    const n = Math.max(2, Math.round(w / 45));
    for (let i = 0; i < n; i++) s += R(x + 12 + i * ((w - 24) / n), y - 54, (w - 24) / n - 6, 22, cush[i % cush.length], 6, 'opacity=".9"');
    return s;
  };
  const tvUnit = (x, w = 150, wood = '#7a5232') =>
    R(x, 120, w, 70, '#e9e1d4', 4) + R(x + w * .18, 128, w * .64, 44, '#111', 3) + R(x + w * .2, 130, w * .6, 40, 'url(#scr)') +
    R(x - 10, 214, w + 20, 30, wood, 3) + R(x + 4, 222, w * .3, 14, '#00000022', 2) + R(x + w * .65, 222, w * .3, 14, '#00000022', 2) +
    shadow(x + w / 2, w + 20);
  const shelf = (x, y, w, books = true) => {
    let s = R(x, y, w, 5, '#7a5232', 1);
    if (books) {
      const cols = ['#1d3e6e', '#b8433a', '#c9a15b', '#3f7d4f', '#e8dccb'];
      let bx = x + 6;
      for (let i = 0; bx < x + w - 14; i++) { const bw = 6 + (i % 3) * 2, bh = 16 + (i * 7 % 10); s += R(bx, y - bh, bw, bh, cols[i % 5], 1); bx += bw + 2; }
    }
    return s;
  };
  const table = (x, w, h, top = '#7a5232', leg = '#5b4330') =>
    shadow(x + w / 2, w) + R(x, 250 - h, w, 6, top, 2) + R(x + 6, 250 - h + 6, 4, h - 6, leg) + R(x + w - 10, 250 - h + 6, 4, h - 6, leg);
  const chair = (x, c = '#1d3e6e', flip = false) => {
    const d = flip ? -1 : 1;
    return shadow(x + 10, 26) + R(x, 214, 22, 6, c, 2) + R(flip ? x + 18 : x, 184, 4, 32, c, 2) + R(x + 2, 220, 3, 30, '#444') + R(x + 17, 220, 3, 30, '#444');
  };
  const officeChair = (x, c = '#222') =>
    shadow(x, 28) + R(x - 13, 196, 26, 22, c, 6) + R(x - 14, 216, 28, 7, c, 3) + R(x - 1.5, 223, 3, 18, '#555') +
    P(`M${x - 14} 248 L${x} 240 L${x + 14} 248`, 'none', 'stroke="#555" stroke-width="3"');
  const desk = (x, w, c = '#e9e1d4', mon = true) =>
    shadow(x + w / 2, w) + R(x, 206, w, 7, c, 2) + R(x + 4, 213, 5, 37, '#666') + R(x + w - 9, 213, 5, 37, '#666') +
    (mon ? R(x + w / 2 - 22, 172, 44, 28, '#111', 2) + R(x + w / 2 - 20, 174, 40, 24, 'url(#scr)') + R(x + w / 2 - 2, 200, 4, 6, '#333') + R(x + w / 2 - 10, 204, 20, 2, '#333') : '');
  const bed = (x, w, sheet = '#f4ede2', head = '#1d3e6e', throwC = '#c9a15b') =>
    shadow(x + w / 2, w + 20) + R(x, 150, w, 70, head, 8) + R(x + 8, 158, w - 16, 54, '#00000018', 6) +
    R(x - 6, 205, w + 12, 30, sheet, 6) + R(x - 6, 218, w + 12, 16, throwC, 4) +
    R(x + 14, 190, w / 2 - 22, 20, '#fff', 8) + R(x + w / 2 + 8, 190, w / 2 - 22, 20, '#fff', 8) +
    R(x - 4, 234, 6, 16, '#5b4330') + R(x + w - 2, 234, 6, 16, '#5b4330');
  const sideTable = (x, c = '#7a5232') => shadow(x + 14, 30) + R(x, 216, 28, 34, c, 3) + R(x + 3, 226, 22, 3, '#00000033') + lampSmall(x + 14, 216);
  const lampSmall = (x, y) => R(x - 1, y - 18, 2, 18, '#6b5444') + P(`M${x - 9} ${y - 18} L${x + 9} ${y - 18} L${x + 6} ${y - 32} L${x - 6} ${y - 32}Z`, '#f3e3c3') + E(x, y - 22, 20, 14, 'rgba(255,214,140,.22)');
  const wardrobe = (x, w, c = '#e9e1d4', handle = '#c9a15b', glass = false) => {
    const n = Math.max(2, Math.round(w / 40));
    let s = shadow(x + w / 2, w) + R(x, 40, w, 210, c, 3);
    for (let i = 0; i < n; i++) {
      const dx = x + i * (w / n);
      s += R(dx + 3, 44, w / n - 6, 202, glass && i % 2 ? '#2c3e50' : c, 2, 'stroke="#00000022"');
      if (glass && i % 2) s += shelf(dx + 6, 110, w / n - 12, false) + R(dx + 10, 60, 3, 40, '#888') + R(dx + 18, 70, 10, 30, '#b8433a', 2) + R(dx + 30, 64, 10, 36, '#e8dccb', 2);
      s += R(dx + (i % 2 ? 8 : w / n - 12), 130, 3, 26, handle, 1);
    }
    return s;
  };
  const kitchen = (wood = '#1d3e6e', top = '#efe9e1', upper = '#f4ede2') => {
    let s = R(20, 60, 360, 4, '#00000022');
    for (let i = 0; i < 6; i++) s += R(24 + i * 60, 64, 56, 56, upper, 3, 'stroke="#00000018"') + R(48 + i * 60, 108, 10, 3, '#c9a15b');
    s += `<rect x="20" y="124" width="360" height="62" fill="url(#bsplash)"/>`;
    s += R(150, 120, 80, 6, '#333', 2) + P('M156 126 L224 126 L214 150 L166 150Z', '#4a4a4a') + E(190, 160, 34, 10, 'rgba(255,255,255,.08)');
    s += R(14, 186, 372, 8, top, 2);
    for (let i = 0; i < 6; i++) s += R(20 + i * 60, 194, 58, 54, wood, 2, 'stroke="#00000033"') + R(30 + i * 60, 202, 38, 3, '#c9a15b');
    s += R(162, 180, 56, 6, '#222', 2) + C(176, 183, 5, '#e0503a', 'opacity=".6"') + C(204, 183, 5, '#e0503a', 'opacity=".6"');
    s += R(290, 172, 34, 14, '#c0c0c0', 3) + R(305, 160, 3, 14, '#999') + plant(70, .45, '#fff', 186);
    return s;
  };
  const rug = (cx, w, c1 = '#c9a15b', c2 = '#1d3e6e') => E(cx, 246, w / 2, 7, c1, 'opacity=".55"') + E(cx, 246, w / 2 - 10, 4, c2, 'opacity=".35"');
  const coffee = (cx) => shadow(cx, 90) + R(cx - 45, 226, 90, 7, '#7a5232', 3) + R(cx - 40, 233, 4, 17, '#5b4330') + R(cx + 36, 233, 4, 17, '#5b4330') + R(cx - 10, 218, 14, 8, '#e8dccb', 2) + plant(cx + 22, .3, '#fff', 226);
  const bookcase = (x, w, h = 170) => {
    let s = shadow(x + w / 2, w) + R(x, 250 - h, w, h, '#7a5232', 3) + R(x + 5, 255 - h, w - 10, h - 10, '#5b4330');
    for (let y = 250 - h + 40; y < 245; y += 36) s += shelf(x + 5, y, w - 10);
    return s;
  };
  const whiteboard = (x, y, w, h, c = '#fff', t = '') =>
    R(x - 4, y - 4, w + 8, h + 8, '#8a8a8a', 3) + R(x, y, w, h, c, 2) +
    (c === '#2f5d46' ? L(x + 14, y + 20, x + w * .5, y + 20, '#ffffffcc') + L(x + 14, y + 34, x + w * .7, y + 34, '#ffffffaa') + L(x + 14, y + 48, x + w * .4, y + 48, '#ffffff88') + T(x + w * .78, y + h * .6, t, 13, '#fffde8')
      : L(x + 14, y + 20, x + w * .6, y + 20, '#1d3e6e') + P(`M${x + 14} ${y + h - 14} L${x + w * .3} ${y + h * .5} L${x + w * .5} ${y + h * .7} L${x + w * .8} ${y + 26}`, 'none', 'stroke="#b8433a" stroke-width="3"'));
  const counter = (x, w, c = '#1d3e6e', top = '#efe9e1', logo = true) =>
    shadow(x + w / 2, w + 10) + R(x, 196, w, 54, c, 4) + R(x - 6, 190, w + 12, 8, top, 3) +
    (logo ? `<image href="assets/logo-icon.png" x="${x + w / 2 - 14}" y="204" width="28" height="28"/>` : '') +
    R(x, 238, w, 3, '#c9a15b');
  const glassWall = (x, y, w, h) => {
    let s = R(x, y, w, h, 'rgba(180,215,235,.35)', 2, 'stroke="#9aa"');
    for (let i = 1; i < 4; i++) s += R(x + (w / 4) * i - 1, y, 2, h, '#9aa');
    return s + P(`M${x + 10} ${y + 10} L${x + 30} ${y + 10} L${x + 10} ${y + 40}Z`, '#fff', 'opacity=".35"');
  };
  const rack = (x, w, h = 180, box = '#c9935a') => {
    let s = shadow(x + w / 2, w) + R(x, 250 - h, 5, h, '#1f5fa8') + R(x + w - 5, 250 - h, 5, h, '#1f5fa8');
    for (let y = 250 - h + 10; y < 250; y += 44) {
      s += R(x, y + 32, w, 5, '#e0782f');
      for (let bx = x + 8; bx < x + w - 26; bx += 30) s += R(bx, y + 6 + (bx % 3) * 2, 26, 26 - (bx % 3) * 2, box, 1, 'stroke="#00000022"') + R(bx + 10, y + 6 + (bx % 3) * 2, 6, 8, '#e8dccb');
    }
    return s;
  };
  const machine = (x, w) =>
    shadow(x + w / 2, w + 10) + R(x, 160, w, 90, '#d7dde3', 6) + R(x + 8, 170, w * .5, 40, '#24313d', 3) + R(x + 12, 174, w * .5 - 8, 32, 'url(#scr)') +
    C(x + w * .75, 182, 7, '#3bb273') + C(x + w * .75, 200, 7, '#e0503a') + R(x, 236, w, 6, '#f2c230') +
    P(`M${x} 236 l10 6 h10 l-10 -6z M${x + 30} 236 l10 6 h10 l-10 -6z M${x + 60} 236 l10 6 h10 l-10 -6z`, '#222');
  const toilet = (x) => shadow(x + 18, 40) + R(x + 4, 170, 30, 34, '#fff', 4, 'stroke="#ddd"') + E(x + 19, 222, 22, 10, '#fff', 'stroke="#ddd"') + R(x + 10, 222, 18, 28, '#fff', 3);
  const vanity = (x, w, c = '#7a5232') =>
    R(x + w / 2 - 34, 92, 68, 74, '#d9e8ef', 34, 'stroke="#c9a15b" stroke-width="3"') + P(`M${x + w / 2 - 20} 108 l14 -8 l-14 26z`, '#fff', 'opacity=".5"') +
    shadow(x + w / 2, w) + R(x, 196, w, 40, c, 3) + R(x - 4, 190, w + 8, 8, '#efe9e1', 3) + E(x + w / 2, 191, 16, 4, '#fff', 'stroke="#ccc"') +
    R(x + w / 2 - 1, 178, 3, 12, '#aaa') + R(x + w / 2 - 1, 178, 10, 3, '#aaa');
  const shower = (x) => glassWall(x, 70, 70, 178) + R(x + 40, 72, 3, 30, '#aaa') + C(x + 41, 104, 9, '#bbb') + L(x + 36, 116, x + 32, 150, '#bfe3f2', 1) + L(x + 42, 116, x + 42, 154, '#bfe3f2', 1) + L(x + 48, 116, x + 52, 150, '#bfe3f2', 1);
  const mandir = (x) =>
    shadow(x + 60, 120) + R(x, 90, 120, 160, '#efe2c4', 4) + P(`M${x - 6} 94 L${x + 60} 46 L${x + 126} 94Z`, '#c9a15b') +
    P(`M${x + 20} 200 L${x + 20} 130 Q${x + 60} 96 ${x + 100} 130 L${x + 100} 200Z`, '#7a2b1e') +
    E(x + 60, 160, 16, 22, '#f2c230', 'opacity=".9"') + C(x + 60, 150, 7, '#e0782f') +
    R(x + 10, 204, 100, 10, '#7a5232', 2) + R(x + 10, 214, 100, 36, '#7a5232', 2, 'opacity=".8"') +
    C(x + 30, 200, 4, '#ffb347') + P(`M${x + 30} 190 q4 6 0 8 q-4 -2 0 -8z`, '#ffcf5a') + C(x + 90, 200, 4, '#ffb347') + P(`M${x + 90} 190 q4 6 0 8 q-4 -2 0 -8z`, '#ffcf5a') +
    P(`M${x - 6} 84 q16 16 32 0 q16 16 32 0 q16 16 32 0 q16 16 32 0`, 'none', 'stroke="#f29a2e" stroke-width="5"');
  const hospitalBed = (x, w) =>
    shadow(x + w / 2, w) + R(x, 196, w, 14, '#fff', 4, 'stroke="#ccd"') + R(x, 186, w, 12, '#7fc4d8', 4) + R(x + 6, 178, 40, 12, '#fff', 6) +
    R(x - 4, 160, 6, 90, '#9aa') + R(x + w - 2, 176, 6, 74, '#9aa') + R(x + 4, 212, w - 8, 4, '#9aa') + C(x + 10, 246, 4, '#555') + C(x + w - 10, 246, 4, '#555') +
    R(x + w + 20, 90, 3, 160, '#9aa') + R(x + w + 12, 92, 18, 26, '#d9eef5', 4, 'stroke="#9aa"');
  const sky = '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f2"/><stop offset="1" stop-color="#e8f5fb"/></linearGradient>' +
    '<linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b5d8a"/><stop offset=".6" stop-color="#1d3e6e"/><stop offset="1" stop-color="#b8433a"/></linearGradient>' +
    '<pattern id="bsplash" width="20" height="10" patternUnits="userSpaceOnUse"><rect width="20" height="10" fill="#f6f3ee"/><rect x=".5" y=".5" width="19" height="9" fill="none" stroke="#d8d2c8"/></pattern>' +
    '<filter id="dk"><feColorMatrix type="matrix" values=".9 0 0 0 0 0 .9 0 0 0 0 0 .9 0 0 0 0 0 1 0"/></filter></defs>';

  /* ---------- scenes ---------- */
  const S = {};
  S.empty = { wall: '#d8d2c8', floor: 'concrete', back: windowW(150, 60, 100, 90, '#cfc8bc') + R(30, 30, 30, 4, '#bbb') };
  S.living = {
    wall: '#efe6d8', floor: 'wood',
    back: R(28, 20, 8, 230, '#7a5232') + R(46, 20, 8, 230, '#7a5232') + R(346, 20, 8, 230, '#7a5232') + R(364, 20, 8, 230, '#7a5232') +
      frame(120, 46, 42, 54) + frame(176, 40, 46, 62, '#c9a15b', '#b8433a') + frame(236, 46, 42, 54, '#3f7d4f', '#c9a15b') +
      pendant(200, 18) + sofa(110, 180) + plant(78, 1.1) + lamp(318, 90),
    mid: rug(200, 230) + coffee(200)
  };
  S.kitchen = { wall: '#f6f1ea', floor: 'tile', back: kitchen('#1d3e6e'), mid: pendant(160, 20) + pendant(240, 20) };
  S.kitchen2 = { wall: '#f2ece4', floor: 'marble', back: kitchen('#8b2a24', '#f4f1ec', '#efe6d8'), mid: shadow(200, 150) + R(130, 206, 140, 44, '#e9e1d4', 3) + R(124, 200, 152, 8, '#2d2d2d', 2) + chair(136, '#1d3e6e') + chair(244, '#1d3e6e', true) };
  S.bedroom = {
    wall: '#e9e1f0', floor: 'wood',
    back: windowW(32, 50, 60, 90) + curtain(32, 50, 60, 120, '#c9a15b') + R(140, 40, 120, 100, '#d7c9e4', 4) + frame(176, 62, 48, 40) +
      bed(130, 140, '#f4ede2', '#3d2f5c', '#c9a15b') + sideTable(96) + sideTable(276) + pendant(340, 30, '#b8433a')
  };
  S.master = {
    wall: '#efe6d8', floor: 'carpet',
    back: R(120, 30, 160, 130, '#7a5232', 3) + R(126, 36, 148, 118, '#8d6440', 2) + frame(170, 60, 60, 44) +
      bed(120, 160, '#fbf7ef', '#1d3e6e', '#b8433a') + sideTable(84) + sideTable(288) + windowW(330, 60, 50, 80) + curtain(330, 60, 50, 110, '#1d3e6e')
  };
  S.kids = {
    wall: '#dff0f7', floor: 'carpet',
    back: C(70, 60, 22, '#f2c230') + P('M240 70 q20 -26 40 0 q24 -6 20 18 h-80 q-4 -22 20 -18z', '#fff') + P('M300 110 q14 -18 28 0 q16 -4 14 12 h-56 q-2 -14 14 -12z', '#fff', 'opacity=".8"') +
      bookcase(30, 70, 120) + bed(140, 120, '#fff', '#e0782f', '#3bb273') + R(290, 150, 70, 100, '#f2c230', 6) + R(296, 160, 58, 36, '#fff', 3) + R(296, 204, 58, 36, '#fff', 3) +
      C(326, 120, 10, '#e0503a') + C(344, 132, 8, '#1f5fa8')
  };
  S.dining = {
    wall: '#f1e8db', floor: 'marble',
    back: R(60, 120, 280, 70, '#7a5232', 3) + R(66, 126, 268, 58, '#5b4330') + shelf(70, 160, 260) + frame(150, 40, 100, 54) + pendant(170, 40) + pendant(230, 40),
    mid: table(110, 180, 44, '#3a2a1e', '#2a1d14') + chair(96, '#c9a15b') + chair(282, '#c9a15b', true) + C(170, 200, 6, '#fff') + C(230, 200, 6, '#fff') + R(196, 192, 8, 14, '#3f7d4f', 2)
  };
  S.washroom = { wall: '#e7eef0', floor: 'tile', back: shower(290) + vanity(110, 110) + toilet(40) + plant(250, .7, '#fff') };
  S.pooja = { wall: '#f6ecd6', floor: 'marble', back: mandir(140) + C(40, 50, 18, '#f29a2e', 'opacity=".3"') + plant(60, .9, '#b8433a') + plant(340, .9, '#b8433a') + pendant(80, 30, '#c9a15b') + pendant(320, 30, '#c9a15b') };
  S.balcony = {
    wall: '#dbeaf4', floor: 'wood',
    back: `<rect x="0" y="0" width="400" height="250" fill="url(#sky)"/>` + C(330, 50, 20, '#fff4c2') + P('M0 150 L60 110 L120 140 L200 90 L280 130 L340 100 L400 130 L400 180 L0 180Z', '#9cc3a8', 'opacity=".7"') +
      R(0, 170, 400, 4, '#555') + (() => { let s = ''; for (let x = 10; x < 400; x += 20) s += R(x, 174, 3, 76, '#666'); return s; })() +
      R(150, 20, 3, 140, '#7a5232') + R(230, 20, 3, 140, '#7a5232') + R(144, 160, 96, 14, '#c9a15b', 7) + R(150, 150, 84, 12, '#e8dccb', 6),
    mid: plant(60, 1.2, '#b8433a') + plant(340, 1, '#fff') + plant(300, .7, '#1d3e6e') + chair(90, '#3f7d4f')
  };
  S.wardrobe = { wall: '#efe9e1', floor: 'wood', back: wardrobe(20, 240, '#e9e1d4', '#c9a15b', true) + R(276, 60, 100, 120, '#d9e8ef', 4, 'stroke="#c9a15b" stroke-width="3"') + R(300, 200, 60, 50, '#7a5232', 3) + R(296, 196, 68, 6, '#c9a15b', 2) };
  S.study = { wall: '#e8efe9', floor: 'wood', back: bookcase(20, 90) + shelf(150, 80, 120) + shelf(150, 120, 120) + windowW(300, 50, 70, 80) + desk(140, 150, '#7a5232') + lampSmall(270, 206) + plant(350, .9), mid: officeChair(215, '#1d3e6e') };
  S.theatre = {
    wall: '#2a2230', floor: 'carpet',
    back: R(40, 30, 320, 150, '#111', 3) + R(46, 36, 308, 138, 'url(#scr)') + T(200, 112, 'NOW SHOWING', 16, '#fff') +
      R(10, 20, 24, 230, '#6b1e24') + R(366, 20, 24, 230, '#6b1e24') + C(30, 200, 3, '#ffcf5a') + C(370, 200, 3, '#ffcf5a'),
    mid: sofa(70, 260, '#6b1e24', ['#3d1216', '#8b2a24'])
  };
  S.reception = {
    wall: '#eef1f4', floor: 'marble',
    back: R(80, 40, 240, 120, '#1d3e6e', 4) + `<image href="assets/logo-icon.png" x="170" y="56" width="60" height="60"/>` + T(200, 140, 'WELCOME', 14, '#fff') +
      plant(40, 1.2, '#fff') + plant(360, 1.2, '#fff') + pendant(140, 20) + pendant(260, 20),
    mid: counter(120, 160, '#e9e1d4', '#1d3e6e', true)
  };
  S.workstation = {
    wall: '#eef1f4', floor: 'carpet',
    back: windowW(30, 40, 100, 90) + windowW(270, 40, 100, 90) + whiteboard(160, 50, 80, 60) + desk(20, 110) + desk(140, 120) + desk(270, 110) +
      R(130, 186, 4, 64, '#1d3e6e') + R(262, 186, 4, 64, '#1d3e6e'),
    mid: officeChair(75) + officeChair(200) + officeChair(325)
  };
  S.cabin = {
    wall: '#e9e3da', floor: 'wood',
    back: R(0, 0, 70, 250, '#7a5232') + R(330, 0, 70, 250, '#7a5232') + bookcase(250, 70, 160) + frame(150, 50, 100, 60, '#c9a15b', '#1d3e6e') +
      desk(110, 180, '#5b4330', true) + officeChair(200, '#1a1a1a') + plant(90, .9, '#fff'),
    mid: chair(160, '#1d3e6e') + chair(220, '#1d3e6e', true)
  };
  S.conference = {
    wall: '#eef1f4', floor: 'carpet',
    back: R(110, 40, 180, 100, '#111', 3) + R(114, 44, 172, 92, 'url(#scr)') + P('M130 120 L170 90 L200 104 L250 66 L270 76', 'none', 'stroke="#fff" stroke-width="3"') +
      glassWall(10, 20, 80, 230) + glassWall(310, 20, 80, 230),
    mid: (() => { let s = ''; for (let i = 0; i < 5; i++) s += officeChair(110 + i * 45); return s; })() + shadow(200, 260) + R(70, 220, 260, 10, '#5b4330', 4) + R(90, 230, 8, 20, '#333') + R(302, 230, 8, 20, '#333')
  };
  S.pantry = { wall: '#f4efe6', floor: 'tile', back: kitchen('#3f7d4f', '#efe9e1', '#f4ede2'), mid: table(130, 140, 40, '#e9e1d4', '#555') + chair(116, '#c9a15b') + chair(264, '#c9a15b', true) };
  S.lounge = { wall: '#e6ecef', floor: 'wood', back: windowW(40, 40, 320, 110, '#333') + plant(30, 1.1) + plant(372, 1.1), mid: sofa(70, 120, '#1d3e6e', ['#c9a15b', '#e8dccb']) + sofa(220, 120, '#b8433a', ['#e8dccb', '#c9a15b']) + coffee(200) };
  S.hall = {
    wall: '#efe8dc', floor: 'marble',
    back: R(20, 20, 360, 30, '#1d3e6e', 3) + T(200, 41, 'PUBLIC SERVICE COUNTER', 13, '#fff') + R(30, 70, 100, 80, '#fff', 3, 'stroke="#ccc"') + T(80, 110, 'TOKEN', 12, '#1d3e6e') + T(80, 132, 'A-07', 16, '#b8433a') +
      counter(160, 210, '#7a5232', '#efe9e1', false) + glassWall(170, 120, 190, 70) + pendant(200, 58, '#fff') + pendant(300, 58, '#fff'),
    mid: (() => { let s = ''; for (let i = 0; i < 4; i++) s += chair(60 + i * 32, '#1d3e6e'); return s; })() + plant(360, 1, '#fff')
  };
  S.chamber = {
    wall: '#f1ebe0', floor: 'wood',
    back: R(130, 30, 140, 90, '#7a5232', 3) + R(136, 36, 128, 78, '#efe2c4') + C(200, 75, 26, '#1d3e6e', 'opacity=".15"') + C(200, 75, 18, 'none', 'stroke="#1d3e6e" stroke-width="3"') +
      R(30, 20, 6, 120, '#555') + P('M36 24 h40 v24 h-40z', '#e0782f') + P('M36 48 h40 v24 h-40z', '#fff') + P('M36 72 h40 v24 h-40z', '#3bb273') +
      bookcase(310, 80, 170) + desk(110, 180, '#3a2a1e', false) + R(170, 196, 30, 10, '#fff') + R(220, 194, 20, 12, '#1d3e6e') + officeChair(200, '#3a2a1e'),
    mid: chair(150, '#7a2b1e') + chair(230, '#7a2b1e', true)
  };
  S.records = {
    wall: '#e9e9e4', floor: 'tile',
    back: (() => { let s = ''; for (let i = 0; i < 4; i++) { const x = 20 + i * 95; s += shadow(x + 40, 80) + R(x, 50, 80, 200, '#8a9099', 3); for (let j = 0; j < 4; j++) s += R(x + 6, 58 + j * 48, 68, 42, '#a5abb3', 2) + R(x + 30, 74 + j * 48, 20, 6, '#555', 2) + R(x + 34, 64 + j * 48, 12, 6, '#fff'); } return s; })()
  };
  S.factory = {
    wall: '#dfe3e6', floor: 'epoxy',
    back: (() => { let s = ''; for (let x = 0; x < 400; x += 50) s += R(x, 0, 2, 120, '#b8c0c8'); return s; })() + R(0, 100, 400, 8, '#f2c230') +
      windowW(30, 20, 80, 50, '#8a9099') + windowW(160, 20, 80, 50, '#8a9099') + windowW(290, 20, 80, 50, '#8a9099') +
      machine(20, 120) + machine(260, 120) + R(150, 200, 100, 30, '#222', 3) + R(150, 196, 100, 6, '#555') + R(160, 186, 20, 12, '#c9935a') + R(200, 186, 20, 12, '#c9935a') + C(160, 236, 7, '#444') + C(240, 236, 7, '#444')
  };
  S.warehouse = { wall: '#e3e6e9', floor: 'epoxy', back: rack(10, 120) + rack(140, 120) + rack(270, 120), mid: shadow(200, 70) + R(170, 210, 50, 30, '#f2c230', 3) + R(214, 160, 4, 80, '#333') + R(160, 236, 70, 6, '#333') + C(180, 244, 6, '#222') + C(212, 244, 6, '#222') + R(178, 196, 30, 16, '#333', 2) };
  S.canteen = {
    wall: '#f4ede2', floor: 'tile',
    back: R(30, 40, 340, 40, '#b8433a', 4) + T(200, 66, 'CANTEEN  •  MENU', 16, '#fff') + counter(40, 320, '#e9e1d4', '#c0c0c0', false) + R(60, 176, 40, 14, '#c0c0c0', 3) + R(120, 176, 40, 14, '#c0c0c0', 3) + R(180, 176, 40, 14, '#c0c0c0', 3),
    mid: table(60, 120, 40, '#e9e1d4', '#666') + table(220, 120, 40, '#e9e1d4', '#666') + chair(46, '#1f5fa8') + chair(186, '#1f5fa8', true) + chair(206, '#1f5fa8') + chair(346, '#1f5fa8', true)
  };
  S.control = {
    wall: '#1f2a36', floor: 'epoxy',
    back: (() => { let s = ''; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) s += R(40 + i * 110, 30 + j * 64, 100, 58, '#0e141b', 3) + R(44 + i * 110, 34 + j * 64, 92, 50, 'url(#scr)') + P(`M${50 + i * 110} ${70 + j * 64} l20 -14 l16 8 l24 -18 l20 10`, 'none', 'stroke="#3bb273" stroke-width="2"'); return s; })() +
      R(30, 196, 340, 54, '#2c3e50', 6) + R(24, 190, 352, 10, '#3d5368', 4) + (() => { let s = ''; for (let i = 0; i < 12; i++) s += C(50 + i * 28, 214, 4, ['#3bb273', '#f2c230', '#e0503a'][i % 3]); return s; })(),
    mid: officeChair(140) + officeChair(260)
  };
  S.showroom = {
    wall: '#f5f3ef', floor: 'marble',
    back: R(0, 0, 400, 30, '#1d3e6e') + T(200, 21, 'SHOWROOM', 14, '#fff') + glassWall(20, 50, 360, 140) +
      (() => { let s = ''; for (let i = 0; i < 3; i++) s += shadow(80 + i * 120, 70) + R(50 + i * 120, 200, 60, 50, '#fff', 3, 'stroke="#ddd"') + R(60 + i * 120, 160, 40, 40, ['#b8433a', '#c9a15b', '#1d3e6e'][i], 6); return s; })(),
    mid: pendant(120, 40) + pendant(280, 40)
  };
  S.retail = {
    wall: '#f3eee7', floor: 'wood',
    back: (() => { let s = ''; for (let i = 0; i < 3; i++) { s += R(20 + i * 128, 40, 4, 120, '#333') + R(20 + i * 128, 40, 110, 4, '#333'); for (let j = 0; j < 4; j++) s += P(`M${34 + i * 128 + j * 24} 46 l-8 10 v40 h20 v-40z`, ['#b8433a', '#1d3e6e', '#c9a15b', '#3f7d4f'][(i + j) % 4]); } return s; })() +
      counter(240, 140, '#1d3e6e', '#e9e1d4', true) + plant(40, 1, '#fff'),
    mid: shadow(110, 70) + R(80, 220, 60, 30, '#e9e1d4', 3) + R(90, 206, 14, 14, '#b8433a', 3) + R(110, 210, 20, 10, '#c9a15b', 3)
  };
  S.salon = {
    wall: '#f7eeee', floor: 'tile',
    back: (() => { let s = ''; for (let i = 0; i < 3; i++) s += R(40 + i * 120, 50, 80, 100, '#d9e8ef', 40, 'stroke="#c9a15b" stroke-width="3"') + R(30 + i * 120, 160, 100, 8, '#efe9e1') + R(60 + i * 120, 140, 6, 20, '#b8433a') + R(74 + i * 120, 146, 6, 14, '#1d3e6e'); return s; })(),
    mid: (() => { let s = ''; for (let i = 0; i < 3; i++) s += officeChair(80 + i * 120, '#3d2f5c'); return s; })()
  };
  S.cafe = {
    wall: '#f1e3cf', floor: 'wood',
    back: R(60, 30, 280, 60, '#2f3b2f', 4) + T(200, 56, 'COFFEE • SNACKS • MEALS', 13, '#f2e6c8') + T(200, 76, 'Fresh every day', 10, '#c9a15b', 400) +
      counter(90, 220, '#7a5232', '#2d2d2d', false) + R(110, 170, 22, 22, '#c0c0c0', 3) + R(140, 176, 30, 16, '#e8dccb', 2) + pendant(140, 100, '#2d2d2d') + pendant(260, 100, '#2d2d2d'),
    mid: table(40, 70, 46) + table(290, 70, 46) + chair(30, '#b8433a') + chair(96, '#b8433a', true) + chair(280, '#b8433a') + chair(346, '#b8433a', true)
  };
  S.hotelroom = {
    wall: '#ece4d6', floor: 'carpet',
    back: R(110, 40, 180, 110, '#3a2a1e', 4) + R(116, 46, 168, 98, '#5b4330', 3) + frame(170, 64, 60, 40, '#c9a15b', '#fff') +
      bed(110, 180, '#fff', '#3a2a1e', '#1d3e6e') + sideTable(74) + sideTable(298) + windowW(340, 50, 50, 90) + curtain(340, 50, 50, 120, '#c9a15b')
  };
  S.lobby = {
    wall: '#f1ebe0', floor: 'marble',
    back: R(150, 20, 100, 140, '#c9a15b', 50) + R(160, 30, 80, 120, '#1d3e6e', 40) + `<image href="assets/logo-icon.png" x="176" y="56" width="48" height="48"/>` +
      R(30, 20, 12, 230, '#c9a15b') + R(358, 20, 12, 230, '#c9a15b') + counter(120, 160, '#3a2a1e', '#efe9e1', false) + plant(80, 1.3, '#c9a15b') + plant(320, 1.3, '#c9a15b'),
    mid: P('M200 0 L200 24', 'none', 'stroke="#c9a15b"') + C(200, 34, 12, '#f2d38a') + C(186, 40, 6, '#f2d38a') + C(214, 40, 6, '#f2d38a') + E(200, 50, 50, 26, 'rgba(255,220,150,.22)')
  };
  S.banquet = {
    wall: '#f3ead9', floor: 'carpet',
    back: R(20, 30, 360, 120, '#6b1e24', 4) + (() => { let s = ''; for (let x = 30; x < 380; x += 40) s += P(`M${x} 30 q20 24 40 0`, 'none', 'stroke="#c9a15b" stroke-width="3"'); return s; })() + T(200, 100, 'CELEBRATIONS', 18, '#f2d38a') +
      pendant(100, 30, '#f2d38a') + pendant(200, 30, '#f2d38a') + pendant(300, 30, '#f2d38a'),
    mid: (() => { let s = ''; for (let i = 0; i < 3; i++) { const cx = 80 + i * 120; s += E(cx, 250, 40, 6, 'rgba(0,0,0,.15)') + R(cx - 40, 214, 80, 36, '#fff', 4) + R(cx - 44, 210, 88, 6, '#f4ede2', 3) + C(cx, 202, 6, '#b8433a'); } return s; })()
  };
  S.clinic = {
    wall: '#eaf4f6', floor: 'tile',
    back: R(20, 26, 120, 40, '#2b9aa8', 4) + T(80, 52, 'RECEPTION', 13, '#fff') + P('M330 40 h16 v16 h16 v16 h-16 v16 h-16 v-16 h-16 v-16 h16z', '#e0503a') +
      counter(40, 200, '#fff', '#2b9aa8', true) + plant(300, 1, '#fff'),
    mid: (() => { let s = ''; for (let i = 0; i < 3; i++) s += chair(260 + i * 34, '#2b9aa8'); return s; })()
  };
  S.doctor = {
    wall: '#eef6f6', floor: 'tile',
    back: R(30, 40, 90, 60, '#fff', 3, 'stroke="#ccc"') + P('M50 80 L66 60 L80 72 L100 52', 'none', 'stroke="#2b9aa8" stroke-width="3"') + bookcase(310, 70, 150) +
      desk(130, 160, '#fff', true) + officeChair(210, '#2b9aa8') + R(30, 150, 80, 22, '#7fc4d8', 6) + R(30, 170, 80, 8, '#fff') + R(36, 178, 4, 72, '#9aa') + R(100, 178, 4, 72, '#9aa'),
    mid: chair(170, '#2b9aa8') + chair(230, '#2b9aa8', true)
  };
  S.ward = { wall: '#eef6f6', floor: 'tile', back: windowW(40, 40, 80, 80) + hospitalBed(150, 140) + R(20, 140, 60, 110, '#fff', 3, 'stroke="#ccc"') + R(28, 160, 44, 30, '#eaf4f6', 2) + R(28, 200, 44, 30, '#eaf4f6', 2) + plant(370, .9, '#fff') };
  S.classroom = {
    wall: '#f3efe2', floor: 'wood',
    back: whiteboard(90, 40, 220, 110, '#2f5d46', 'A+B') + R(86, 154, 228, 6, '#8a8a8a') + windowW(330, 50, 50, 80) + frame(20, 60, 40, 50, '#3f7d4f', '#f2c230') + desk(30, 70, '#7a5232', false),
    mid: (() => { let s = ''; for (let i = 0; i < 4; i++) s += desk(30 + i * 90, 70, '#c9a15b', false) + chair(54 + i * 90, '#1f5fa8'); return s; })()
  };
  S.library = { wall: '#efe6d8', floor: 'wood', back: bookcase(10, 120, 220) + bookcase(140, 120, 220) + bookcase(270, 120, 220), mid: table(120, 160, 40) + chair(106, '#1d3e6e') + chair(266, '#1d3e6e', true) + lampSmall(200, 210) };
  S.staffroom = { wall: '#eef1f4', floor: 'carpet', back: windowW(30, 40, 90, 80) + whiteboard(160, 40, 120, 70) + bookcase(310, 80, 170) + plant(140, 1, '#fff'), mid: table(80, 240, 44, '#7a5232') + chair(70, '#b8433a') + chair(160, '#b8433a') + chair(230, '#b8433a', true) + chair(310, '#b8433a', true) };

  const svg = (inner, fit = 'meet') => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMax ${fit}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${sky.replace(/id="(\w+)"/g, 'id="$1"')}${inner}</svg>`;

  /* Build a full 3D room (5 faces + furniture layers) */
  function buildRoom(key, opts = {}) {
    const s = S[key] || S.living;
    const wall = opts.wall || s.wall;
    const floor = opts.floor || s.floor;
    const el = document.createElement('div');
    el.className = 'room';
    el.style.setProperty('--wall', wall);
    el.innerHTML =
      `<div class="face back">${svg(s.back || '')}<i class="glow"></i></div>` +
      `<div class="face left"><i class="win"></i></div>` +
      `<div class="face right"><i class="art"></i></div>` +
      `<div class="face floor floor-${floor}"></div>` +
      `<div class="face ceil"><i></i><i></i><i></i></div>` +
      (s.mid ? `<div class="face layer mid">${svg(s.mid)}</div>` : '') +
      (s.front ? `<div class="face layer front">${svg(s.front)}</div>` : '');
    return el;
  }

  /* Flat "peek" picture used behind each door */
  function peek(k) { const s = S[k] || S.living; return `<div style="position:absolute;inset:0;background:${s.wall}">${svg((s.back || '') + (s.mid || ''), 'slice')}</div>`; }
  window.AIW_SCENES = { buildRoom, peek, list: S };
})();
