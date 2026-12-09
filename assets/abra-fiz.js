/* ================================================================
   ÁBRAKÖNYVTÁR – Fizika 11. (Könyv arculat)
   window.ABRA.rajz(cfg) → {svg, keys}   ·   window.ABRA.szinez(elem, keys)
   cfg.tip: sablon neve, a többi mező a sablon paramétere. A keys azoknak a
   mennyiségeknek a listája, amelyek az ábrán színesek; a szinez() a képletekben
   (.eqi, .eq, .m, i) ugyanezeket a betűket színezi.
   Színek: v kék · a, F_cp piros · mg zöld · N, K, F, A narancs · F_s türkiz ·
   szög, ω lila · hossz (r, h, s, L) barna · I lila · E_mozg narancs, E_h kék, E_rug sárga, Q piros.
   ================================================================ */
(function () {
  const C = { v: '#1F4E8C', vf: '#8FC3E3', a: '#B3302A', af: '#EC8F86', G: '#2C6B37', Gf: '#9DCB8C', N: '#94480C', Nf: '#F2B15E',
    Fs: '#1C6A60', Fsf: '#9FD4C6', ang: '#773B70', angf: '#C998C6', len: '#6A4536', w: '#1A6990', wf: '#AAD8EC',
    ink: '#1C1C1C', ink2: '#585A55', road: '#E2E1DD', hair: '#D6D5D1', body: '#FBFAF8', y: '#EDE168', ok: '#D6B866', ros: '#F0A9B4' };
  const KC = { v: C.v, a: C.a, G: C.G, N: C.N, K: C.N, F: C.N, A: C.N, Fs: C.Fs, ang: C.ang, w: C.ang, len: C.len, I: C.ang, Em: C.N, Eh: C.v, Er: '#6E6010', Q: C.a };
  const D = Math.PI / 180, f1 = x => Math.round(x * 10) / 10;

  /* ---------- alapelemek ---------- */
  function lab(x, y, s, col, o = {}) {
    if (!s) return '';
    let open = 0;
    const sp = s.indexOf(' '), head = sp < 0 ? s : s.slice(0, sp), rest = sp < 0 ? '' : s.slice(sp);
    const sub = t => t.replace(/_\{([^}]*)\}|_([A-Za-z0-9áéíóöőúüű]+)/g, (_, a, b) => { open++; return `<tspan dy="4" font-size="${(o.s || 15) * .72}">${a || b}</tspan><tspan dy="-4">`; });
    const body = `<tspan font-style="${o.up ? 'normal' : 'italic'}">${sub(head)}</tspan>` + sub(rest.replace(/&/g, '&amp;'));
    return `<text x="${f1(x)}" y="${f1(y)}" font-family="STIX Two Text,Cambria Math,serif" font-size="${o.s || 15}" fill="${col || C.ink}" text-anchor="${o.a || 'middle'}" font-weight="${o.w || 600}">${body}${'</tspan>'.repeat(open)}</text>`;
  }
  const txt = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-family="Arimo,Arial,sans-serif" font-size="${o.s || 11}" fill="${o.c || C.ink2}" text-anchor="${o.a || 'middle'}" font-weight="${o.w || 400}"${o.rot ? ` transform="rotate(${o.rot} ${f1(x)} ${f1(y)})"` : ''}>${s}</text>`;
  function arrow(x1, y1, x2, y2, col, w = 2.4, dash) {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 2) return '';
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L, hl = Math.min(11, L * .45), hw = 4.6;
    const bx = x2 - ux * hl, by = y2 - uy * hl;
    return `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(bx + ux)}" y2="${f1(by + uy)}" stroke="${col}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linecap="butt"/>` +
      `<path d="M${f1(x2)} ${f1(y2)} L${f1(bx - uy * hw)} ${f1(by + ux * hw)} L${f1(bx + uy * hw)} ${f1(by - ux * hw)}Z" fill="${col}"/>`;
  }
  /* vektor: kezdőpont, irány (fok, képernyőn: 0 = jobbra, 90 = fel), hossz, kulcs, felirat */
  function vec(x, y, deg, len, key, s, lo = 14, dash) {
    const ex = x + len * Math.cos(deg * D), ey = y - len * Math.sin(deg * D), col = KC[key] || C.ink;
    const [lx, ly] = Array.isArray(lo) ? [ex + lo[0], ey + lo[1]] : [ex + lo * Math.cos(deg * D), ey - lo * Math.sin(deg * D) + 5];
    return arrow(x, y, ex, ey, col, 2.4, dash) + lab(lx, ly, s, col, Array.isArray(lo) && lo[2] ? { a: lo[2] } : {});
  }
  function dim(x1, y1, x2, y2, s, off = 12, o = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, nx = -(y2 - y1) / L, ny = (x2 - x1) / L;
    const a1x = x1 + nx * off, a1y = y1 + ny * off, a2x = x2 + nx * off, a2y = y2 + ny * off, t = 5;
    return `<g stroke="${C.len}" stroke-width="1.2" fill="none"><line x1="${f1(a1x)}" y1="${f1(a1y)}" x2="${f1(a2x)}" y2="${f1(a2y)}"/>` +
      `<line x1="${f1(a1x - nx * t)}" y1="${f1(a1y - ny * t)}" x2="${f1(a1x + nx * t)}" y2="${f1(a1y + ny * t)}"/><line x1="${f1(a2x - nx * t)}" y1="${f1(a2y - ny * t)}" x2="${f1(a2x + nx * t)}" y2="${f1(a2y + ny * t)}"/></g>` +
      lab((a1x + a2x) / 2 + nx * (o.lo || 11), (a1y + a2y) / 2 + ny * (o.lo || 11) + 5, s, C.len, { s: 14 });
  }
  function arc(cx, cy, r, a1, a2, s, o = {}) {
    const p = a => [cx + r * Math.cos(a * D), cy - r * Math.sin(a * D)], [x1, y1] = p(a1), [x2, y2] = p(a2), big = Math.abs(a2 - a1) > 180 ? 1 : 0, sw = a2 > a1 ? 0 : 1;
    const m = (a1 + a2) / 2, [lx, ly] = [cx + (r + (o.lo || 12)) * Math.cos(m * D), cy - (r + (o.lo || 12)) * Math.sin(m * D)];
    return `<path d="M${f1(x1)} ${f1(y1)} A${r} ${r} 0 ${big} ${sw} ${f1(x2)} ${f1(y2)}" fill="none" stroke="${o.col || C.ang}" stroke-width="1.6"/>` + (o.arrow ? arrowHead(x2, y2, a2 + (a2 > a1 ? 90 : -90), o.col || C.ang) : '') + lab(lx, ly + 5, s, o.col || C.ang, { s: 14 });
  }
  function arrowHead(x, y, deg, col) { const ux = Math.cos(deg * D), uy = -Math.sin(deg * D), hl = 9, hw = 4.5, bx = x - ux * hl, by = y - uy * hl; return `<path d="M${f1(x)} ${f1(y)} L${f1(bx - uy * hw)} ${f1(by + ux * hw)} L${f1(bx + uy * hw)} ${f1(by - ux * hw)}Z" fill="${col}"/>`; }
  function ground(x1, x2, y, o = {}) {
    let s = `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${C.ink}" stroke-width="1.6"/>`;
    if (!o.nohatch) for (let x = x1 + 4; x < x2; x += 9) s += `<line x1="${x}" y1="${y + 1}" x2="${x - 7}" y2="${y + 8}" stroke="${C.ink2}" stroke-width="1"/>`;
    return s;
  }
  const rect = (x, y, w, h, fill = C.body, rot = 0, cx, cy) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${fill}" stroke="${C.ink}" stroke-width="1.4"${rot ? ` transform="rotate(${-rot} ${f1(cx)} ${f1(cy)})"` : ''}/>`;
  const circ = (x, y, r, fill = C.body, sw = 1.4) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${fill}" stroke="${C.ink}" stroke-width="${sw}"/>`;
  const dot = (x, y, r = 3) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${C.ink}"/>`;
  const line = (x1, y1, x2, y2, o = {}) => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${o.c || C.ink}" stroke-width="${o.w || 1.4}" ${o.d ? `stroke-dasharray="${o.d}"` : ''}/>`;
  function car(cx, by, w = 70, fill = C.vf, flip = false) {
    const h = w * .28, x = cx - w / 2, cab = flip ? x + w * .12 : x + w * .38;
    return `<path d="M${f1(cab)} ${f1(by - h)} l${f1(w * .1)} ${f1(-h * .75)} h${f1(w * .3)} l${f1(w * .1)} ${f1(h * .75)}Z" fill="${C.body}" stroke="${C.ink}" stroke-width="1.3"/>` + rect(x, by - h - 6, w, h, fill) + circ(x + w * .22, by - 6, w * .1, '#585A55', 1.2) + circ(x + w * .78, by - 6, w * .1, '#585A55', 1.2);
  }
  function person(cx, by, s = 1) { const h = 46 * s; return circ(cx, by - h + 7 * s, 7 * s, C.ros) + `<path d="M${cx} ${f1(by - h + 14 * s)} v${f1(18 * s)} M${f1(cx - 9 * s)} ${f1(by - h + 20 * s)} h${f1(18 * s)} M${cx} ${f1(by - h + 32 * s)} l${f1(-7 * s)} ${f1(14 * s)} M${cx} ${f1(by - h + 32 * s)} l${f1(7 * s)} ${f1(14 * s)}" stroke="${C.ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`; }
  function spring(x1, y1, x2, y2, n = 9, amp = 7) {
    const L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, nx = -uy, ny = ux; let d = `M${f1(x1)} ${f1(y1)}`;
    const a = L * .1; d += ` L${f1(x1 + ux * a)} ${f1(y1 + uy * a)}`;
    for (let i = 0; i < n; i++) { const t = a + (L - 2 * a) * (i + .5) / n, s = i % 2 ? -1 : 1; d += ` L${f1(x1 + ux * t + nx * amp * s)} ${f1(y1 + uy * t + ny * amp * s)}`; }
    d += ` L${f1(x2 - ux * a)} ${f1(y2 - uy * a)} L${f1(x2)} ${f1(y2)}`; return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  }
  const wall = (x, y1, y2, side = -1) => { let s = line(x, y1, x, y2, { w: 1.8 }); for (let y = y1 + 4; y < y2; y += 9) s += line(x, y, x + side * 7, y + 7, { c: C.ink2, w: 1 }); return s; };
  const K = (...a) => a.filter(Boolean);

  /* ---------- sablonok ---------- */
  const T = {};
  /* vízszintes kanyar felülről: F: 's' súrlódás | 'K' kötélerő | 'cp' */
  T.kanyar = c => {
    const O = [64, 196], R = 150, a = 48, p = [O[0] + R * Math.cos(a * D), O[1] - R * Math.sin(a * D)];
    let s = `<path d="M${O[0] + R} ${O[1]} A${R} ${R} 0 0 0 ${O[0]} ${O[1] - R}" fill="none" stroke="${C.road}" stroke-width="30"/><path d="M${O[0] + R} ${O[1]} A${R} ${R} 0 0 0 ${O[0]} ${O[1] - R}" fill="none" stroke="#FFF" stroke-width="1.5" stroke-dasharray="8 8"/>`;
    s += dot(...O) + txt(O[0] - 4, O[1] + 16, 'a kör középpontja', { a: 'start' }) + line(O[0], O[1], p[0], p[1], { c: C.len, d: '5 4', w: 1.2 }) + lab((O[0] + p[0]) / 2 - 14, (O[1] + p[1]) / 2 + 4, 'r', C.len, { s: 14 });
    s += `<g transform="rotate(${-a + 90} ${p[0]} ${p[1]})">${rect(p[0] - 11, p[1] - 20, 22, 40, c.fill || C.vf)}${c.box ? rect(p[0] - 7, p[1] - 4, 14, 14, C.ok) : ''}</g>`;
    const tang = a + 90, inw = a + 180, F = c.F || 's';
    s += vec(p[0] + 22 * Math.cos(tang * D), p[1] - 22 * Math.sin(tang * D), tang, 56, 'v', c.lv || 'v');
    const fk = F === 's' ? 'Fs' : F === 'K' ? 'K' : 'a', fl = F === 's' ? 'F_{s}' : F === 'K' ? 'K' : 'F_{cp}';
    s += vec(p[0], p[1], inw, 62, fk, c.lf || fl, [14, 6, 'start']);
    if (c.note !== false) s += txt(350, 20, c.note || 'felülnézet', { a: 'end' });
    return [s, K('v', 'len', fk, F !== 'cp' && 'a')];
  };
  /* egyenletes körmozgás felülről (opcionálisan központi égitest, érintő irányú gyorsulás, ω) */
  T.kor = c => {
    const cx = 170, cy = 112, R = c.R || 78, a = c.a == null ? 35 : c.a, p = [cx + R * Math.cos(a * D), cy - R * Math.sin(a * D)];
    let s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.ink2}" stroke-width="1.3" stroke-dasharray="6 5"/>`;
    s += c.center ? circ(cx, cy, c.cr || 22, c.cfill || C.wf) + txt(cx, cy + 4, c.center, { c: C.ink, w: 700 }) : dot(cx, cy);
    { const ra = a - 180; s += line(cx, cy, p[0], p[1], { c: C.len, d: '5 4', w: 1.2 }); const mx = (cx + p[0]) / 2, my = (cy + p[1]) / 2; s += lab(mx + 14 * Math.cos((a - 90) * D), my - 14 * Math.sin((a - 90) * D) + 5, c.lr || 'r', C.len, { s: 14 }); }
    s += c.disk ? '' : '';
    s += c.body === 'kocka' ? rect(p[0] - 9, p[1] - 9, 18, 18, c.fill || C.ok) : circ(p[0], p[1], c.br || 9, c.fill || C.ok);
    const tang = a + 90, inw = a + 180;
    s += vec(p[0], p[1], tang, c.lvlen || 58, 'v', c.lv || 'v');
    let k = ['v', 'len'];
    if (c.F) { const fk = c.F === 's' ? 'Fs' : c.F === 'K' ? 'K' : c.F === 'G' ? 'G' : 'a'; s += vec(p[0], p[1], inw, 46, fk, c.lf || (c.F === 's' ? 'F_{s}' : c.F === 'K' ? 'K' : c.F === 'G' ? 'F_{g}' : 'F_{cp}'), [-4, -12]); k.push(fk); }
    else { s += vec(p[0], p[1], inw, 46, 'a', c.la || 'a_{cp}', [-4, -12]); k.push('a'); }
    if (c.at) { s += vec(p[0], p[1], tang, 30, 'a', 'a_{t}', 14, '4 3'); const ex = p[0] + 30 * Math.cos(tang * D) + 50 * Math.cos(inw * D), ey = p[1] - 30 * Math.sin(tang * D) - 50 * Math.sin(inw * D); s += arrow(p[0], p[1], ex, ey, C.a, 2.4) + lab(ex - 10, ey - 6, 'a', C.a); }
    if (c.w) { s += arc(cx, cy, 30, 200, 300, 'ω', { arrow: 1, lo: 10 }); k.push('w'); }
    if (c.wedge) { const b = a - c.wedge; s += line(cx, cy, cx + R * Math.cos(b * D), cy - R * Math.sin(b * D), { c: C.ink2, d: '3 3' }) + arc(cx, cy, 26, b, a, c.lw || 'φ', { lo: 10 }); k.push('ang'); }
    if (c.note) s += txt(350, 20, c.note, { a: 'end' });
    return [s, k];
  };
  /* gördülő kerék: v a tengelyen, 2v fent, 0 a talajon; opcionálisan belső pont (macskaszem) */
  T.kerek = c => {
    const cx = 160, cy = 102, R = 72; let s = ground(20, 340, cy + R) + circ(cx, cy, R, 'none', 2) + circ(cx, cy, 6, C.ink2);
    for (let i = 0; i < 8; i++) s += line(cx, cy, cx + R * Math.cos(i * 45 * D), cy - R * Math.sin(i * 45 * D), { c: C.hair, w: 1 });
    s += (c.pt ? '' : vec(cx, cy, 0, 48, 'v', 'v')) + vec(cx, cy - R, 0, 96, 'v', c.ltop || '2v') + dot(cx, cy + R) + txt(cx + 8, cy + R - 6, 'v = 0', { a: 'start', c: C.v });
    s += dim(cx - R - 4, cy, cx - R - 4, cy + R, 'R', 10, { lo: 10 });
    let k = ['v', 'len'];
    if (c.pt) { const r = R * c.pt, px = cx - r, py = cy; s += circ(px, py, 6, C.y) + dim(px, cy + 10, cx, cy + 10, 'r', 0, { lo: 12 }) + arrow(px, py, px, py - 34, C.v, 2, '4 3') + lab(px - 12, py - 30, "v'", C.v) + arrow(px, py, px + 54, py, C.v, 2, '4 3') + lab(px + 54, py - 6, 'v', C.v) + arrow(px, py, px + 54, py - 34, C.v, 2.6) + lab(px + 64, py - 40, 'v_{e}', C.v); }
    return [s, k];
  };
  /* lánckerék-áttétel (váltó) */
  T.lanc = c => {
    const A = [100, 120], B = [250, 120], r1 = 44, r2 = 16, R = 70;
    let s = circ(B[0], B[1], R, 'none', 2) + ground(20, 340, B[1] + R);
    s += circ(...A, r1, C.af) + circ(...B, r2, C.af) + line(A[0], A[1] - r1, B[0], B[1] - r2) + line(A[0], A[1] + r1, B[0], B[1] + r2);
    s += txt(A[0], A[1] + 4, `${c.z1 || 48} fog`, { c: C.ink, w: 700 }) + txt(B[0], B[1] - 22, `${c.z2 || 16} fog`, { c: C.ink, w: 700 });
    s += arc(A[0], A[1], r1 + 12, 120, 60, 'f_{1}', { arrow: 1, col: C.ang, lo: 12 }) + arc(B[0], B[1], R - 14, 120, 60, 'f_{2}', { arrow: 1, col: C.ang, lo: 8 });
    s += dim(B[0], B[1], B[0] + R, B[1], 'R', -10) + vec(B[0], B[1] - R, 0, 50, 'v', 'v');
    return [s, ['v', 'len', 'w']];
  };
  /* kúpinga / láncos körhinta / két fonal */
  T.kupinga = c => {
    const phi = c.phi || 40, d = c.d || 0, L = c.Lpx || 130, ax = 130, top = 28, sx = ax + d, bx = sx + L * Math.sin(phi * D), by = top + L * Math.cos(phi * D);
    let s = line(ax - 70, top, ax + d + 40, top, { w: 2.2 }) + line(ax, top, ax, by + 40, { c: C.ink2, d: '9 4 2 4' });
    if (d) s += line(ax, top, sx, top, { w: 4 }) + dim(ax, top - 8, sx, top - 8, 'd', 0, { lo: -10 });
    s += `<ellipse cx="${ax}" cy="${f1(by)}" rx="${f1(bx - ax)}" ry="${f1((bx - ax) * .22)}" fill="none" stroke="${C.ink2}" stroke-dasharray="5 4"/>`;
    if (c.two) { const b2 = [sx, top + L * 2 * Math.cos(phi * D)]; s += line(sx, top, bx, by, { w: 1.6 }) + line(b2[0], b2[1], bx, by, { w: 1.6, d: '6 3' }) + dot(...b2); }
    else s += line(sx, top, bx, by, { w: 1.6 });
    s += arc(sx, top, 42, 270, 270 + phi, c.lphi || 'φ', { lo: 10 });
    s += circ(bx, by, 11, C.ok);
    s += vec(bx, by, 90 + phi, 64, 'K', c.lK || 'K', [12, 10, 'start']) + vec(bx, by, 270, 58, 'G', 'mg', [12, 4, 'start']) + vec(bx, by, 180, 52, 'a', 'F_{cp}', [-4, -8, 'end'], '5 3');
    s += dim(ax, by + 22, bx, by + 22, c.lr || 'r', 0, { lo: 12 }) + lab((sx + bx) / 2 + 14, (top + by) / 2, c.lL || 'L', C.len, { s: 14 });
    return [s, ['K', 'G', 'a', 'ang', 'len']];
  };
  /* döntött pálya keresztmetszete; mod: 'auto' | 'bicikli' */
  T.dontott = c => {
    const al = c.al || 25; let s = '', k = ['N', 'G', 'a', 'ang'];
    if (c.mod === 'bicikli') {
      const P = [220, 196], L = 170, top = [P[0] - L * Math.sin(al * D), P[1] - L * Math.cos(al * D)], cm = [P[0] - 105 * Math.sin(al * D), P[1] - 105 * Math.cos(al * D)];
      s += ground(20, 346, P[1]) + line(P[0], P[1], P[0], P[1] - 180, { c: C.ink2, d: '5 4' }) + line(P[0], P[1], top[0], top[1], { w: 6, c: C.vf }) + circ(cm[0], cm[1], 10, C.ros) + arc(P[0], P[1], 60, 90, 90 + al, 'α', { lo: 10 });
      s += vec(P[0] + 4, P[1], 90, 92, 'N', 'F_{ny}', [8, 4, 'start']) + vec(P[0], P[1] - 4, 180, 60, 'Fs', 'F_{s}', [-6, 5, 'end']) + vec(cm[0], cm[1], 270, 56, 'G', 'mg', [-10, 4, 'end']) + arrow(P[0], P[1], P[0] - 60, P[1] - 92, C.ink2, 1.6, '4 3');
      s += txt(16, 226, '← a kör középpontja felé', { a: 'start' }); return [s, ['N', 'Fs', 'G', 'ang']];
    }
    const x0 = 40, y0 = 190, len = 290, x1 = x0 + len * Math.cos(al * D), y1 = y0 - len * Math.sin(al * D);
    s += `<path d="M${x0} ${y0} L${f1(x1)} ${f1(y1)} L${f1(x1)} ${y0}Z" fill="${C.road}" stroke="${C.ink}" stroke-width="1.4"/>` + arc(x0, y0, 46, 0, al, 'α', { lo: 12 });
    const t = .55, P = [x0 + len * t * Math.cos(al * D), y0 - len * t * Math.sin(al * D)], nrm = 90 + al;
    const B = [P[0] + 15 * Math.cos(nrm * D), P[1] - 15 * Math.sin(nrm * D)];
    s += `<g transform="rotate(${-al} ${f1(B[0])} ${f1(B[1])})">${rect(B[0] - 30, B[1] - 14, 60, 28, C.vf)}</g>`;
    s += vec(B[0], B[1], nrm, 62, 'N', c.lN || 'F_{ny}', [10, 4, 'start']) + vec(B[0], B[1], 270, 54, 'G', 'mg', [10, 2, 'start']) + vec(B[0], B[1], 180, 60, 'a', 'F_{cp}', [-4, -8, 'end'], '5 3');
    if (c.fs) { s += vec(P[0] - 14 * Math.cos(al * D), P[1] + 14 * Math.sin(al * D), c.fs === 'le' ? 180 + al : al, 44, 'Fs', 'F_{s}', [-2, 16, 'end']); k.push('Fs'); }
    s += txt(16, 226, '← a kör középpontja felé', { a: 'start' });
    return [s, k];
  };
  /* függőleges kör: mod 'kotel' | 'palya' | 'domb' | 'volgy'; pts: ['fent','lent'] */
  T.fuggkor = c => {
    const cx = 175, cy = 112, R = 78, mod = c.mod || 'kotel', pts = c.pts || ['fent', 'lent']; let s = '', k = ['v', 'G', 'len'];
    if (mod === 'domb' || mod === 'volgy') {
      const up = mod === 'domb', Y = up ? 190 : 30, cyy = up ? 190 + 40 : -40, Rb = 175;
      s += `<path d="M10 ${up ? 190 : 40} Q 175 ${up ? 20 : 210} 340 ${up ? 190 : 40}" fill="none" stroke="${C.road}" stroke-width="16"/>`;
      const P = [175, up ? 98 : 128]; s += car(P[0], P[1] - (up ? 0 : 0), 64, C.vf);
      const cg = [P[0], P[1] - 14];
      s += vec(cg[0] + 34, cg[1], 0, 46, 'v', 'v') + vec(cg[0], cg[1], 270, up ? 64 : 56, 'G', 'mg', 16) + vec(cg[0] - 12, cg[1] + 4, 90, up ? 34 : 80, 'N', 'F_{ny}', 14);
      s += line(175, up ? 98 : 128, 175, up ? 205 : 20, { c: C.ink2, d: '4 4' }) + lab(188, up ? 200 : 30, 'R', C.len, { s: 14 }) + txt(345, up ? 210 : 214, up ? 'a kör középpontja lent' : 'a kör középpontja fent', { a: 'end' });
      return [s, ['v', 'G', 'N', 'len']];
    }
    s += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${mod === 'palya' ? C.road : C.ink2}" stroke-width="${mod === 'palya' ? 12 : 1.3}" ${mod === 'palya' ? '' : 'stroke-dasharray="6 5"'}/>` + dot(cx, cy);
    const P = { fent: [cx, cy - R, 90], lent: [cx, cy + R, 270], oldal: [cx + R, cy, 0] };
    pts.forEach(n => {
      const [x, y, a] = P[n], inw = a + 180, rr = mod === 'palya' ? 0 : 0, bx = x - (mod === 'palya' ? 12 * Math.cos(a * D) : 0), by = y + (mod === 'palya' ? 12 * Math.sin(a * D) : 0);
      if (mod === 'kotel' || mod === 'vodor') s += line(cx, cy, x, y, { w: 1.4 });
      s += mod === 'vodor' ? rect(x - 10, y - 10, 20, 20, C.wf) : circ(bx, by, 10, C.ok);
      s += vec(bx, by, a - 90, 46, 'v', 'v', 13);
      const nk = mod === 'kotel' || mod === 'vodor' ? 'K' : 'N', nl = nk === 'K' ? 'K' : 'F_{ny}';
      if (n === 'fent') { s += vec(bx + 9, by, 270, 44, 'G', 'mg', [6, 6, 'start']) + vec(bx - 9, by, 270, 30, nk, nl, [-6, 6, 'end']); }
      else if (n === 'lent') { s += vec(bx + 9, by, 270, 36, 'G', 'mg', [6, 4, 'start']) + vec(bx - 9, by, 90, 62, nk, nl, [-6, 8, 'end']); }
      else { s += vec(bx, by, 270, 40, 'G', 'mg', [8, 4, 'start']) + vec(bx, by, inw, 44, nk, nl, [0, -8]); }
      if (!k.includes(nk)) k.push(nk);
    });
    s += dim(cx, cy, cx - R * .7, cy + R * .7, 'R', 0, { lo: -12 });
    return [s, k];
  };
  /* Rotor: függőleges henger keresztmetszete, utas a falon; mod 'henger' (kis test a forgó henger belső falán) */
  T.rotor = c => {
    const ax = 175, xw = 285, top = 26, bot = 190;
    let s = line(65, top, 65, bot, { w: 2.4 }) + line(xw, top, xw, bot, { w: 2.4 }) + line(ax, top - 6, ax, bot + 10, { c: C.ink2, d: '9 4 2 4' }) + line(65, bot, xw, bot, { c: C.ink2, d: '6 4' }) + txt(ax, bot + 22 > 214 ? 212 : bot + 20, c.mod === 'henger' ? '' : 'a padló lesüllyedt', {});
    const P = [xw - 12, 110];
    s += c.mod === 'henger' ? rect(xw - 18, 100, 16, 20, C.ok) : person(xw - 12, 140, 1.25);
    s += vec(P[0] - 2, P[1], 270, 44, 'G', 'mg', [-8, 4, 'end']) + vec(xw - 5, P[1] - 6, 90, 56, 'Fs', 'F_{s}', [-8, 4, 'end']) + vec(P[0] - 12, P[1] + 8, 180, 70, 'N', 'F_{ny}', [0, -8]);
    s += dim(ax, 176, xw, 176, 'r', 0, { lo: 12 }) + arc(ax, 40, 22, 200, 340, 'ω', { arrow: 1, lo: 8 });
    return [s, ['G', 'Fs', 'N', 'len', 'w']];
  };
  /* gömbhéj belseje / forgó karika / kúp alakú tölcsér */
  T.felgomb = c => {
    const mod = c.mod || 'gomb'; let s = '', k = ['N', 'G', 'len', 'ang'];
    if (mod === 'kup') {
      const al = c.al || 30, Ax = 175, Ay = 200, w = 160, y = Ay - w * Math.tan(al * D);
      s += `<path d="M${Ax - w} ${f1(y)} L${Ax} ${Ay} L${Ax + w} ${f1(y)}" fill="none" stroke="${C.ink}" stroke-width="2"/>` + line(Ax, 10, Ax, Ay, { c: C.ink2, d: '9 4 2 4' }) + arc(Ax + w, y, 30, 180, 180 + al, 'α', { lo: 10 });
      const t = .55, P = [Ax + w * t, Ay - w * t * Math.tan(al * D)], n = 90 + al;
      const B = [P[0] - 6 * Math.sin(al * D), P[1] - 6 * Math.cos(al * D)];
      s += `<g transform="rotate(${-al} ${f1(B[0])} ${f1(B[1])})">${rect(B[0] - 10, B[1] - 4, 20, 8, C.ok)}</g>`;
      s += vec(B[0], B[1], n, 66, 'N', 'F_{ny}', [-6, 0, 'end']) + vec(B[0], B[1], 270, 46, 'G', 'mg', [8, 4, 'start']) + vec(B[0], B[1], 180, 50, 'a', 'F_{cp}', [-4, -8, 'end'], '5 3') + dim(Ax, B[1] + 34, B[0], B[1] + 34, 'r', 0, { lo: 12 });
      return [s, k.concat('a')];
    }
    const O = mod === 'karika' ? [175, 112] : [175, 30], R = mod === 'karika' ? 84 : 160, th = c.th || 40;
    if (mod === 'karika') s += circ(...O, R, 'none', 2) + line(O[0], 14, O[0], 210, { c: C.ink2, d: '9 4 2 4' }) + arc(O[0], 24, 18, 200, 340, 'ω', { arrow: 1, lo: 8 });
    else s += `<path d="M${O[0] - R} ${O[1]} A${R} ${R} 0 0 0 ${O[0] + R} ${O[1]}" fill="${C.wf}" fill-opacity=".25" stroke="${C.ink}" stroke-width="2"/>` + line(O[0], O[1], O[0], O[1] + R + 6, { c: C.ink2, d: '9 4 2 4' });
    const P = [O[0] + R * Math.sin(th * D), O[1] + R * Math.cos(th * D)];
    s += line(O[0], O[1], P[0], P[1], { c: C.ink2, d: '3 3' }) + dot(...O) + arc(O[0], O[1], 34, 270, 270 + th, 'θ', { lo: 10 });
    s += circ(P[0], P[1], 8, C.ok) + vec(P[0], P[1], 90 + th, 70, 'N', 'F_{ny}', [10, 2, 'start']) + vec(P[0], P[1], 270, 46, 'G', 'mg', [8, 4, 'start']) + vec(P[0], P[1], 180, 52, 'a', 'F_{cp}', [-4, -8, 'end'], '5 3');
    s += dim(O[0], P[1] + 22, P[0], P[1] + 22, 'r', 0, { lo: 12 });
    if (c.h) s += dim(O[0] + R + 8, P[1], O[0] + R + 8, O[1] + R, 'h', 0, { lo: 10 });
    if (mod === 'karika') k.push('w'); return [s, k.concat('a')];
  };
  /* lejtő: F húzóerő, fs 'fel'|'le' súrlódás, a 'fel'|'le'|'viz' gyorsulás, v, h, L */
  T.lejto = c => {
    const al = c.al || 30, base = al > 32 ? 150 / Math.tan(al * D) : 260, H = base * Math.tan(al * D), x0 = 50, y0 = 192, x1 = x0 + base, y1 = y0 - H;
    let s = `<path d="M${x0} ${y0} L${f1(x1)} ${y0} L${f1(x1)} ${f1(y1)}Z" fill="${C.road}" stroke="${C.ink}" stroke-width="1.4"/>` + ground(20, 340, y0 + 0.5, { nohatch: !!c.gyorsul }) + arc(x0, y0, 40, 0, al, 'α', { lo: 12 });
    const t = c.t || .55, P = [x0 + base * t, y0 - H * t], n = 90 + al, B = [P[0] + 16 * Math.cos(n * D), P[1] - 16 * Math.sin(n * D)];
    s += `<g transform="rotate(${-al} ${f1(B[0])} ${f1(B[1])})">${rect(B[0] - 22, B[1] - 16, 44, 32, c.fill || C.ok)}</g>`;
    let k = ['G', 'N', 'ang'];
    s += vec(B[0], B[1], 270, 54, 'G', 'mg', [8, 4, 'start']) + vec(B[0], B[1], n, 56, 'N', 'F_{ny}', [-6, 0, 'end']);
    if (c.komp) { const g1 = 62 * Math.sin(al * D), g2 = 62 * Math.cos(al * D); s += arrow(B[0], B[1], B[0] - g1 * Math.cos(al * D), B[1] + g1 * Math.sin(al * D), C.G, 1.6, '4 3') + arrow(B[0], B[1], B[0] + g2 * Math.sin(al * D), B[1] + g2 * Math.cos(al * D), C.G, 1.6, '4 3'); }
    const ux = Math.cos(al * D), uy = -Math.sin(al * D), nx = -Math.sin(al * D), ny = -Math.cos(al * D);
    if (c.fs) { const sg = c.fs === 'le' ? -1 : 1, sx = P[0] - sg * 26 * ux + nx * 2, sy = P[1] - sg * 26 * uy + ny * 2; s += vec(sx, sy, c.fs === 'le' ? 180 + al : al, 40, 'Fs', 'F_{s}', sg > 0 ? [-4, 18, 'end'] : [-10, 4, 'end']); k.push('Fs'); }
    if (c.F) { s += vec(B[0] + 24 * ux, B[1] + 24 * uy, al, 50, 'F', 'F', 14); k.push('F'); }
    const ix = P[0] - nx * 26, iy = P[1] - ny * 26;
    if (c.a) { const dir = c.a === 'fel' ? al : 180 + al, sh = c.a === 'le' ? -16 : 16; s += vec(ix + sh * ux, iy + sh * uy, dir, 38, 'a', 'a', [0, 18]); k.push('a'); }
    if (c.gyorsul) { s += vec(230, 214, 0, 60, 'a', 'a', 14); k.push('a'); }
    if (c.v) { s += vec(ix, iy + 18, c.v === 'fel' ? al : 180 + al, 40, 'v', 'v', [0, 18]); k.push('v'); }
    if (c.h !== false) { s += dim(x1, y0, x1, y1, c.lh || 'h', -14, { lo: -12 }); k.push('len'); }
    if (c.L) s += dim(x0, y0, x1, y1, c.L === true ? 'L' : c.L, -8, { lo: -14 });
    return [s, k];
  };
  /* vízszintes talaj, test (vagy autó), erők */
  T.test = c => {
    const gy = 168, bx = c.x || 170, w = c.mod === 'auto' ? 90 : 64, h = 44, cyy = gy - h / 2; let s = ground(14, 346, gy), k = ['G', 'N'];
    if (c.F2) { s += rect(bx - 150, gy - 34, 50, 34, C.ok) + line(bx - 100, gy - 17, bx - w / 2, gy - 17, { w: 1.8 }) + txt(bx - 125, gy - 13, c.F2, { c: C.ink, w: 700 }); }
    s += c.mod === 'auto' ? car(bx, gy, w, C.vf) : c.mod === 'ember' ? person(bx, gy, 1.3) : rect(bx - w / 2, gy - h, w, h, c.fill || C.ok) + (c.obj ? txt(bx, gy - h / 2 + 4, c.obj, { c: C.ink, w: 700 }) : '');
    s += vec(bx + 8, cyy, 270, 42, 'G', 'mg', [8, 6, 'start']) + vec(bx - 8, cyy, 90, c.N || 60, 'N', 'F_{ny}', [-6, 4, 'end']);
    if (c.F != null) { const fa = c.F; s += vec(bx + w / 2, cyy, fa, 70, 'F', c.lF || 'F', 14); if (fa) s += arc(bx + w / 2, cyy, 26, 0, fa, 'α', { lo: 10 }); k.push('F'); if (fa) k.push('ang'); }
    if (c.press) { s += vec(bx + 12, gy - h - 50, 270, 46, 'F', "F'", 12); k.push('F'); }
    if (c.fs) { s += vec(bx - (c.fs === 'jobb' ? -w / 2 + 4 : w / 2 - 4), gy - 3, c.fs === 'jobb' ? 0 : 180, 50, 'Fs', 'F_{s}', [0, -8]); k.push('Fs'); }
    if (c.a) { s += c.a === 'bal' ? vec(bx + 72, gy - h - 34, 180, 40, 'a', 'a', 12) : vec(bx + 26, gy - h - 34, 0, 40, 'a', 'a', 14); k.push('a'); }
    if (c.v) { s += c.v === 'bal' ? vec(bx + 72, gy - h - 62, 180, 40, 'v', c.lv || 'v', 12) : vec(bx + 26, gy - h - 62, 0, 40, 'v', c.lv || 'v', 14); k.push('v'); }
    if (c.s) { s += dim(bx - 120, gy + 26, bx + 120, gy + 26, c.s, 0, { lo: 12 }); k.push('len'); }
    return [s, k];
  };
  /* lift vagy függő rugó */
  T.lift = c => {
    let s = '', k = ['G'];
    if (c.mod === 'rugo') {
      s += line(110, 20, 250, 20, { w: 2.4 }) + spring(180, 20, 180, 120, 10, 9) + rect(160, 120, 40, 36, C.ok) + dim(250, 60, 250, 120, 'Δl', 0, { lo: 14 }) + line(176, 60, 260, 60, { c: C.ink2, d: '3 3' }) + txt(270, 58, 'nyújtatlan', { a: 'start' });
      s += vec(186, 138, 270, 50, 'G', 'mg', [8, 6, 'start']) + vec(170, 120, 90, 44, 'F', 'F_{rug}', [-8, 10, 'end']); return [s, ['G', 'F', 'len']];
    }
    s += rect(120, 40, 120, 150, C.body) + line(180, 4, 180, 40, { w: 2 }) + (c.kabel ? vec(186, 40, 90, 30, 'K', 'K', [8, 8, 'start']) : '');
    if (c.mod === 'teher') s += rect(150, 140, 60, 50, C.ok); else s += rect(158, 184, 44, 6, C.ink2) + person(180, 184, 1.7);
    s += vec(c.mod === 'teher' ? 190 : 188, c.mod === 'teher' ? 165 : 130, 270, 40, 'G', 'mg', [8, 6, 'start']) + vec(c.mod === 'teher' ? 166 : 168, c.mod === 'teher' ? 190 : 184, 90, c.N || 74, 'N', 'F_{ny}', [-6, 6, 'end']) + (c.a === false ? '' : vec(272, 120, c.a === 'le' ? 270 : 90, 50, 'a', 'a', 14));
    if (c.kabel) k.push('K'); k.push('N'); if (c.a !== false) k.push('a');
    return [s, k];
  };
  /* asztal + csiga + lógó test */
  T.csiga = c => {
    const ty = 96, px = 284; let s = rect(20, ty, px - 14 - 20, 10, C.road) + line(40, ty + 10, 40, 214, { w: 3 }) + line(px - 30, ty + 10, px - 30, 214, { w: 3 });
    s += circ(px, ty - 2, 14, C.body) + dot(px, ty - 2, 2.5);
    const bx = 150; s += rect(bx - 34, ty - 40, 68, 40, C.ok) + txt(bx, ty - 16, c.m2 || 'm₂', { c: C.ink, w: 700 });
    s += line(bx + 34, ty - 16, px, ty - 16, { w: 1.6 }) + line(px + 14, ty - 2, px + 14, 160, { w: 1.6 }) + rect(px - 4, 160, 36, 36, C.vf) + txt(px + 14, 183, c.m1 || 'm₁', { c: C.ink, w: 700 });
    s += vec(bx + 34, ty - 24, 0, 50, 'K', 'K', 12) + vec(px + 14, 160, 90, 36, 'K', 'K', 14) + vec(px + 14, 196, 270, 22, 'G', 'm_{1}g', 18) + vec(bx - 60, ty - 56, 0, 36, 'a', 'a', 14) + vec(px + 40, 160, 270, 30, 'a', 'a', 12);
    let k = ['K', 'G', 'a']; if (c.fs) { s += vec(bx - 34, ty - 4, 180, 44, 'Fs', 'F_{s}', 20); k.push('Fs'); }
    return [s, k];
  };
  /* függőleges mozgás: torony / szakadék / ballon / ernyő / rugós lövő */
  T.fugg = c => {
    const gy = 200; let s = ground(14, 346, gy), k = ['v', 'len'];
    const H = c.Hpx || 160, top = gy - H;
    if (c.mod === 'torony' || !c.mod) s += rect(60, top, 46, H, C.road) + rect(54, top - 6, 58, 6, C.ink2);
    if (c.mod === 'haz') s += `<path d="M50 ${top} L82 ${top - 24} L114 ${top}Z" fill="${C.af}" stroke="${C.ink}" stroke-width="1.4"/>` + rect(50, top, 64, H, C.body);
    if (c.mod === 'szakadek') s += `<path d="M14 40 H140 V${gy}" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` + person(120, 40, .9);
    if (c.mod === 'ballon') s += `<ellipse cx="190" cy="${top - 26}" rx="30" ry="34" fill="${C.af}" stroke="${C.ink}" stroke-width="1.4"/>` + rect(180, top + 8, 20, 14, C.ok) + line(170, top - 2, 182, top + 8) + line(210, top - 2, 198, top + 8);
    if (c.mod === 'ernyo') s += `<path d="M150 ${top - 30} Q190 ${top - 74} 230 ${top - 30}Z" fill="${C.Nf}" stroke="${C.ink}" stroke-width="1.4"/>` + line(152, top - 30, 190, top + 6) + line(228, top - 30, 190, top + 6);
    if (c.mod === 'rugo') s += spring(190, gy, 190, gy - 44, 6, 8) + rect(170, gy - 4, 40, 4, C.ink2);
    if (c.mod === 'kut') s += `<path d="M14 60 H150 V${gy} M200 ${gy} V60 H346" fill="none" stroke="${C.ink}" stroke-width="1.8"/>` + rect(152, gy - 40, 46, 40, C.wf) + rect(230, 40, 100, 20, C.wf) + line(175, gy - 30, 175, 50, { w: 3, c: C.ink2 }) + line(175, 50, 260, 50, { w: 3, c: C.ink2 }) + rect(160, 30, 30, 20, C.ok) + txt(175, 24, 'szivattyú', {});
    if (c.mod === 'asztal') s += rect(60, top, 260, 8, C.ok) + line(80, top + 8, 80, gy, { w: 3 }) + line(300, top + 8, 300, gy, { w: 3 });
    (c.obj || [{ y: top, v: 0 }]).forEach(o => {
      const x = o.x || 190, y = o.y != null ? o.y : top; s += circ(x, y, o.r || 8, o.fill || C.ok);
      if (o.v) s += vec(x + 16, y, o.v > 0 ? 90 : 270, Math.abs(o.v), 'v', o.lv || 'v', 14);
      if (o.lab) s += txt(x - 14, y + 4, o.lab, { a: 'end', c: C.ink });
    });
    (c.dims || [[top, gy, 'h']]).forEach(([y1, y2, l], i) => s += dim(272 + i * 32, y1, 272 + i * 32, y2, l, 0, { lo: 12 }));
    if (c.g !== false) { s += vec(338, 30, 270, 30, 'a', 'g', [-10, -2, 'end']); k.push('a'); }
    return [s, k];
  };
  /* hajítás: vízszintes (al = 0) vagy ferde; from: 'asztal' | 'szikla' | 'repulo' | 'talaj' */
  T.hajitas = c => {
    const gy = 196, al = c.al || 0, from = c.from || 'asztal', h = from === 'talaj' ? 0 : (c.hpx || 100), x0 = 46, y0 = gy - h;
    let s = ground(14, 346, gy), k = ['v', 'len'];
    if (from === 'asztal') s += rect(14, y0, 34, 6, C.ok) + line(24, y0 + 6, 24, gy, { w: 3 }) + line(42, y0 + 6, 42, gy, { w: 3 });
    if (from === 'szikla') s += `<path d="M14 ${y0} H${x0} V${gy} H14Z" fill="${C.road}" stroke="${C.ink}" stroke-width="1.6"/>`;
    if (from === 'repulo') s += `<path d="M${x0 - 30} ${y0 - 6} h44 l10 6 l-10 6 h-44z" fill="${C.vf}" stroke="${C.ink}" stroke-width="1.3"/>`;
    const X = c.Xpx || 260; let d = '';
    for (let i = 0; i <= 40; i++) {
      const t = i / 40; let x, y;
      if (al) { x = x0 + X * t; y = y0 - (c.Hpx || 90) * 4 * t * (1 - t) * (h ? 1 : 1); if (h) y = y0 - (c.Hpx || 60) * 4 * t * (1 - t) + h * t * t; }
      else { x = x0 + X * t; y = y0 + h * t * t; }
      d += (i ? 'L' : 'M') + f1(x) + ' ' + f1(y);
    }
    s += `<path d="${d}" fill="none" stroke="${C.ink2}" stroke-width="1.4" stroke-dasharray="6 4"/>` + circ(x0, y0, 7, C.ok);
    s += vec(x0, y0, al, 62, 'v', 'v_{0}', 16);
    if (al) { s += arc(x0, y0, 30, 0, al, 'α', { lo: 10 }) + line(x0, y0, x0 + 60, y0, { c: C.ink2, d: '3 3' }); k.push('ang'); }
    if (h) s += dim(x0 - 2, y0, x0 - 2, gy, 'h', 22, { lo: 10 });
    s += dim(x0, gy + 14, x0 + X, gy + 14, c.lx || 'x', 0, { lo: 10 });
    if (al && c.lH) s += dim(x0 + X / 2, y0, x0 + X / 2, y0 - (c.Hpx || 90), c.lH, 0, { lo: 12 });
    return [s, k];
  };
  /* v–t grafikon */
  T.vt = c => {
    const ox = 46, oy = c.neg ? 112 : 186, W = 286, Hh = c.neg ? 86 : 160, tm = c.tmax, vm = c.vmax, X = t => ox + W * t / tm, Y = v => oy - Hh * v / vm;
    let s = arrow(ox, oy, ox + W + 16, oy, C.ink, 1.4) + arrow(ox, c.neg ? 206 : oy, ox, 14, C.ink, 1.4) + lab(ox + W + 12, oy + 18, 't', C.ink, { s: 14 }) + txt(ox + W + 12, oy + 30, c.tu || '(s)', {}) + lab(ox - 12, 16, 'v', C.v, { s: 14 }) + txt(ox + 22, 14, c.vu || '(m/s)', { a: 'start' });
    const pts = c.pts, poly = pts.map(p => f1(X(p[0])) + ',' + f1(Y(p[1]))).join(' ');
    if (c.area !== false) s += `<polygon points="${f1(X(pts[0][0]))},${oy} ${poly} ${f1(X(pts[pts.length - 1][0]))},${oy}" fill="${C.vf}" fill-opacity=".45" stroke="none"/>`;
    if (c.pts2) s += `<polyline points="${c.pts2.map(p => f1(X(p[0])) + ',' + f1(Y(p[1]))).join(' ')}" fill="none" stroke="${C.a}" stroke-width="2.4"/>`;
    s += `<polyline points="${poly}" fill="none" stroke="${C.v}" stroke-width="2.6"/>`;
    (c.tt || []).forEach(t => s += line(X(t), oy - 3, X(t), oy + 3) + txt(X(t), oy + 15, String(t).replace('.', ','), { c: C.ink }));
    (c.vv || []).forEach(v => s += line(ox - 3, Y(v), ox + 3, Y(v)) + txt(ox - 6, Y(v) + 4, String(v).replace('.', ','), { a: 'end', c: C.ink }) + line(ox, Y(v), ox + W, Y(v), { c: C.hair, w: .8, d: '2 3' }));
    if (c.area !== false) s += lab(c.sx ? X(c.sx) : ox + W * .35, c.sy ? Y(c.sy) : oy - Hh * .22, c.ls || 's', C.len, { s: 15 });
    /* meredekségi háromszög: Δt, Δv, a = Δv/Δt */
    if (c.tri !== false) {
      let seg = null; for (let i = 1; i < pts.length; i++) if (Math.abs(pts[i][1] - pts[i - 1][1]) > 1e-9 && pts[i][0] > pts[i - 1][0]) { seg = [pts[i - 1], pts[i]]; break; }
      if (seg) {
        const [p0, p1] = seg, x0 = X(p0[0]), x1 = X(p1[0]), y0 = Y(p0[1]), y1 = Y(p1[1]);
        s += line(x0, y0, x1, y0, { c: C.ink, w: 1.3, d: '5 3' }) + line(x1, y0, x1, y1, { c: C.N, w: 2 });
        s += lab((x0 + x1) / 2, y0 + (y1 > y0 ? -6 : 16), 'Δt', C.ink, { s: 14 }) + lab(x1 + 8, (y0 + y1) / 2 + 5, 'Δv', C.N, { s: 14, a: 'start' });
        const ax = x0 + (x1 - x0) * .68, ay = y0 + (y1 - y0) * .3 + (y1 > y0 ? 4 : -4); if (Math.abs(y1 - y0) > 26 && x1 - x0 > 60) s += lab(ax, ay + 5, 'a = Δv/Δt', C.a, { s: 13 });
      }
    }
    if (c.l2) s += txt(X(c.l2[0]), Y(c.l2[1]), c.l2[2], { c: C.a, w: 700 });
    if (c.l1) s += txt(X(c.l1[0]), Y(c.l1[1]), c.l1[2], { c: C.v, w: 700 });
    return [s, ['v', 'len', 'a']];
  };
  /* egyenes vonalú mozgás: út, testek, szakaszok */
  T.ut = c => {
    const y = 120; let s = `<rect x="14" y="${y - 14}" width="332" height="28" fill="${C.road}"/>` + line(14, y, 346, y, { c: '#FFF', d: '10 8', w: 1.5 });
    (c.obj || []).forEach(o => {
      const x = 14 + 332 * o.x; s += o.kind === 'pont' ? dot(x, y, 4) : o.kind === 'ember' ? person(x, y + 12, .9) : car(x, y + 12, 52, o.fill || (o.k === 2 ? C.af : C.vf), o.v < 0);
      if (o.v) s += vec(x + (o.v > 0 ? 6 : -6), y - 34, o.v > 0 ? 0 : 180, Math.min(80, Math.abs(o.v)), 'v', o.lv || 'v', 16);
      if (o.lab) s += txt(x, y + 32, o.lab, { c: C.ink, w: 700 });
    });
    (c.seg || []).forEach(([a, b, l], i) => s += dim(14 + 332 * a, y + 44 + (i % 2) * 0, 14 + 332 * b, y + 44, l, 0, { lo: 12 }));
    (c.marks || []).forEach(([a, l]) => s += line(14 + 332 * a, y - 18, 14 + 332 * a, y + 18, { w: 1.6 }) + txt(14 + 332 * a, y - 22, l, { c: C.ink }));
    return [s, ['v', 'len']];
  };
  /* folyó / átlőtt vagon: vektorösszeadás */
  T.folyo = c => {
    let s = '';
    if (c.mod === 'kocsi') {
      s += rect(60, 40, 200, 130, C.body) + txt(160, 32, 'a vagon felülnézete', {}) + vec(270, 104, 0, 44, 'v', 'v_{kocsi}', [0, -10]);
      s += line(150, 40, 150, 170, { c: C.a, d: '4 3', w: 1.6 }) + circ(150, 40, 4, C.a) + circ(140, 170, 4, C.a) + dim(140, 186, 150, 186, '5 cm', 0, { lo: 14 }) + dim(48, 40, 48, 170, 'd', 0, { lo: -12 }) + vec(170, 60, 270, 60, 'v', 'v_{lövedék}', [6, 10, 'start']);
      return [s, ['v', 'len']];
    }
    s += `<rect x="14" y="40" width="332" height="150" fill="${C.wf}" fill-opacity=".35"/>` + line(14, 40, 346, 40, { w: 2 }) + line(14, 190, 346, 190, { w: 2 });
    for (let x = 40; x < 340; x += 70) s += arrow(x, 112, x + 26, 112, C.w, 1.4);
    const P = [90, 190]; s += `<ellipse cx="${P[0]}" cy="${P[1] - 8}" rx="9" ry="16" fill="${C.ok}" stroke="${C.ink}"/>`;
    if (c.mod === 'rovid') { const a = Math.acos(3 / 4) / D; s += vec(P[0], P[1], 180 - a, 100, 'v', 'v_{cs}', 16) + arrow(P[0] - 75, P[1] - 66, P[0], P[1] - 66, C.w, 2.2) + vec(P[0], P[1], 90, 66, 'v', 'v', 14) + lab(P[0] - 40, P[1] - 74, 'v_{víz}', C.w); }
    else { s += vec(P[0], P[1], 90, 100, 'v', 'v_{cs}', 14) + arrow(P[0], P[1] - 100, P[0] + 75, P[1] - 100, C.w, 2.2) + lab(P[0] + 40, P[1] - 108, 'v_{víz}', C.w) + arrow(P[0], P[1], P[0] + 75, P[1] - 100, C.ink, 2.6) + line(P[0], P[1], P[0] + 112, 40, { c: C.ink2, d: '5 4' }) + dim(P[0], 30, P[0] + 112, 30, 'x', 0, { lo: -10 }); }
    s += dim(352 - 10, 40, 352 - 10, 190, 'd', 0, { lo: -12 });
    return [s, ['v', 'len']];
  };
  /* ütközés / szétlökődés: előtte – utána */
  T.utkozes = c => {
    const rows = [['előtte', 74, c.v0, c.egy0], ['utána', 172, c.v1, c.ossze]];
    let s = '', k = ['v']; const vm = c.vmax || Math.max(...[...c.v0, ...c.v1].map(Math.abs), 1);
    rows.forEach(([t, y, vs, one], r) => {
      s += ground(14, 346, y + 20, { nohatch: true }) + txt(18, y - 48, t, { a: 'start', w: 700, c: C.ink });
      const xs = c.x || [120, 240], fills = [C.angf, C.vf, C.Gf];
      if (one) { const w = 80 + (c.m.length - 1) * 20; s += rect(180 - w / 2, y - 18, w, 38, fills[0]) + txt(180, y + 6, c.m.join(' + '), { c: C.ink, w: 700 }); const v = vs[0]; if (v) s += vec(180, y - 30, v > 0 ? 0 : 180, 16 + 44 * Math.abs(v) / vm, 'v', (c.lv || [])[r * 3] || 'v', 14); else s += txt(180, y - 26, 'v = 0', { c: C.v }); return; }
      c.m.forEach((m, i) => {
        const x = xs[i] + (r && c.dx ? c.dx[i] : 0); s += rect(x - 34, y - 18, 68, 38, fills[i % 3]) + txt(x, y + 6, m, { c: C.ink, w: 700 });
        if (c.rugo && i === 0) s += spring(x + 34, y, x + 60, y, 4, 6);
        const v = vs[i]; if (v) s += vec(x, y - 30, v > 0 ? 0 : 180, 16 + 44 * Math.abs(v) / vm, 'v', (c.lv || [])[r * 3 + i] || 'v_{' + (i + 1) + '}' + (r ? "'" : ''), 14); else s += txt(x, y - 26, 'v = 0', { c: C.v });
      });
    });
    return [s, k];
  };
  /* rugó: vízszintes (falnál) vagy függőleges kilövő */
  T.rugo = c => {
    let s = '';
    if (c.mod === 'fugg') { s += ground(80, 280, 196) + spring(180, 196, 180, 136, 8, 10) + rect(150, 132, 60, 6, C.ink2) + circ(180, 124, 8, C.ok) + dim(230, 136, 230, 196, 'x', 0, { lo: 12 }) + vec(196, 124, 90, 50, 'v', 'v', 14) + line(170, 106, 300, 106, { c: C.ink2, d: '3 3' }); return [s, ['v', 'len']]; }
    s += wall(30, 70, 170, -1) + ground(30, 346, 170) + spring(30, 140, 150, 140, 9, 9) + rect(150, 118, 60, 52, C.vf) + txt(180, 149, c.m || 'm', { c: C.ink, w: 700 });
    s += dim(150, 186, 200, 186, c.lx || 'x', 0, { lo: 12 }) + line(200, 110, 200, 170, { c: C.ink2, d: '3 3' }) + txt(204, 112, 'nyújtatlan', { a: 'start' });
    s += (c.vdir === 'jobb' ? vec(214, 92, 0, 46, 'v', 'v', 14) : vec(232, 92, 180, 46, 'v', 'v', [-6, 5, 'end']));
    s += vec(150, 160, 180, 46, 'F', 'F_{rug}', 22);
    return [s, ['v', 'len', 'F']];
  };
  /* magassági profil (hullámvasút, sánc, lejtő + rugós ütköző) */
  T.palya = c => {
    const gy = 200, P = c.p.map(([x, y]) => [14 + 332 * x, gy - 170 * y]);
    let s = ground(10, 350, gy) + `<path d="M${P.map(p => f1(p[0]) + ' ' + f1(p[1])).join(' L')}" fill="none" stroke="${C.ink}" stroke-width="2.4" stroke-linejoin="round"/>`;
    if (c.loop) { const [lx, r] = c.loop; s += circ(14 + 332 * lx, gy - 170 * r, 170 * r, 'none', 2.4); }
    if (c.rugo) { const [x, y] = P[P.length - 1]; s += wall(x + 8, y - 40, y, 1) + spring(x - 40, y - 14, x + 8, y - 14, 6, 7); }
    (c.pts || []).forEach(([i, l, opt]) => { const [x, y] = typeof i === 'number' ? P[i] : [14 + 332 * i[0], gy - 170 * i[1]]; s += dot(x, y, 3.2) + txt(Math.min(330, Math.max(30, x)), y - 12, l, { c: C.ink, w: 700 }); if (opt === 'h' && y < gy - 4) s += dim(x, gy, x, y, 'h', 0, { lo: 10 }).replace('>h<', '>h<'); });
    (c.hs || []).forEach(([i, l]) => { const [x, y] = P[i]; s += dim(x, gy, x, y, l, x < 60 ? -12 : -10, { lo: x < 60 ? -12 : -12 }); });
    if (c.body != null) { const [x, y] = P[c.body]; s += circ(x, y - 9, 9, C.ok); if (c.v) s += vec(x + 12, y - 20, c.vdeg || 0, 44, 'v', c.lv || 'v', 14); }
    return [s, ['len', 'v']];
  };
  /* rakéta: kiáramló gáz, tolóerő, nehézségi erő */
  T.raketa = c => {
    let s = ground(14, 346, 204) + `<path d="M160 40 Q180 4 200 40 V150 H160Z" fill="${C.body}" stroke="${C.ink}" stroke-width="1.6"/>` + `<path d="M160 150 L146 176 H160Z M200 150 L214 176 H200Z" fill="${C.road}" stroke="${C.ink}" stroke-width="1.3"/>`;
    s += `<path d="M168 152 L180 196 L192 152Z" fill="${C.Nf}" stroke="${C.ink}" stroke-width="1.2"/>` + arrow(230, 160, 230, 206, C.w, 2.4) + lab(250, 196, 'v_{gáz}', C.w) + vec(180, 100, 90, 64, 'F', 'F_{toló}', [10, 14, 'start']) + vec(210, 100, 270, 52, 'G', 'mg', [8, 6, 'start']);
    return [s, ['F', 'G']];
  };
  /* forgó papírhenger és a lövedék */
  T.henger = c => {
    let s = rect(60, 60, 200, 80, C.body) + `<ellipse cx="60" cy="100" rx="14" ry="40" fill="${C.body}" stroke="${C.ink}" stroke-width="1.4"/><ellipse cx="260" cy="100" rx="14" ry="40" fill="${C.road}" stroke="${C.ink}" stroke-width="1.4"/>`;
    s += line(10, 82, 330, 82, { c: C.a, d: '5 4', w: 1.4 }) + vec(10, 82, 0, 30, 'v', 'v', 12) + dot(60, 82) + dot(260, 82);
    s += dim(60, 156, 260, 156, 'L', 0, { lo: 12 }) + arc(260, 100, 54, 60, 120, 'ω', { arrow: 1, lo: 10 });
    s += circ(310, 170, 30, 'none') + line(310, 170, 310, 140, { c: C.ink2 }) + line(310, 170, 310 + 30 * Math.sin(30 * D), 170 - 30 * Math.cos(30 * D), { c: C.ink2 }) + arc(310, 170, 16, 60, 90, 'φ', { lo: 8 }) + txt(310, 214, 'szemből', {});
    return [s, ['v', 'len', 'w', 'ang']];
  };
  /* Föld keresztmetszete, földrajzi szélesség */
  T.fold = c => {
    const O = [150, 112], R = 86, ph = c.phi || 47.5, P = [O[0] + R * Math.cos(ph * D), O[1] - R * Math.sin(ph * D)];
    let s = circ(...O, R, C.wf) + line(O[0], 10, O[0], 214, { c: C.ink2, d: '9 4 2 4' }) + line(O[0] - R - 10, O[1], O[0] + R + 10, O[1], { c: C.ink2, d: '4 4' }) + txt(O[0] + R + 12, O[1] - 4, 'Egyenlítő', { a: 'start' });
    s += line(...O, ...P, { c: C.ink2 }) + arc(...O, 34, 0, ph, 'φ', { lo: 10 }) + dot(...P, 4) + txt(P[0] + 8, P[1] - 8, c.hely || 'Budapest', { a: 'start', c: C.ink, w: 700 });
    s += line(O[0], P[1], P[0], P[1], { c: C.len, w: 1.2, d: '5 4' }) + lab(O[0] + 16, P[1] + 16, 'r', C.len, { s: 14 }) + line(O[0], O[1], O[0] + R * Math.cos(-30 * D), O[1] + R * Math.sin(30 * D), { c: C.len, w: 1.2 }) + lab(O[0] + 40, O[1] + 36, 'R', C.len, { s: 14 });
    s += vec(P[0], P[1], 180, 40, 'a', 'a_{cp}', [0, -8]) + arc(O[0], 214, 12, 200, 340, 'ω', { arrow: 1, lo: 6 });
    return [s, ['a', 'len', 'ang', 'w']];
  };

  /* ---------- színezés: a képletek betűi ---------- */
  const UNIT = /^(N|s|h|m|g|J|W|l|t|K)$/;
  function kulcs(word, sub) {
    sub = (sub || '').trim();
    if (word === 'v') return 'v';
    if (word === 'a') return 'a';
    if (word === 'mg' || word === 'G') return 'G';
    if (word === 'F') { if (/^cp/.test(sub)) return 'a'; if (/^(s|súrl|t|sx)$/.test(sub)) return 'Fs'; if (/^(ny|fel|rug|k|húzó|x|y)?$/.test(sub)) return sub === 'ny' ? 'N' : 'F'; return 'F'; }
    if (word === 'N' || word === 'K' || word === 'A') return word;
    if (/^[αφθβ]$/.test(word)) return 'ang';
    if (word === 'ω') return 'w';
    if (/^(r|R|h|H|L|l|s|d|x)$/.test(word)) return 'len';
    if (word === 'I') return 'I';
    if (word === 'E') { if (/mozg|kin/.test(sub)) return 'Em'; if (/^h$/.test(sub)) return 'Eh'; if (/rug/.test(sub)) return 'Er'; }
    if (word === 'Q') return 'Q';
    return null;
  }
  function szinez(root, keys) {
    if (!root || !keys || !keys.length) return;
    const has = k => keys.includes(k) || (k === 'K' && keys.includes('N')) || (k === 'N' && keys.includes('K')) || (k === 'A' && (keys.includes('N') || keys.includes('F')));
    const boxes = root.querySelectorAll('.eqi, .eq, .m, i');
    const seen = new Set();
    boxes.forEach(b => {
      if ([...seen].some(x => x.contains(b))) return; seen.add(b);
      const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), nodes = []; let n;
      while ((n = walker.nextNode())) nodes.push(n);
      nodes.forEach(tn => {
        if (tn.parentNode.closest('sub, sup')) return;
        const s = tn.nodeValue, re = /[A-Za-zαβγδθλμνπρσφωΩ]+/g; let m, last = 0, out = [], changed = false;
        while ((m = re.exec(s))) {
          const w = m[0], st = m.index, en = st + w.length, prev = s.slice(Math.max(0, st - 2), st);
          let sub = '', subEl = null;
          if (en === s.length) { let sib = tn.nextSibling; if (!sib && tn.parentNode.tagName === 'I') sib = tn.parentNode.nextSibling; if (sib && sib.nodeType === 1 && sib.tagName === 'SUB') { sub = sib.textContent; subEl = sib; } }
          let k = kulcs(w, sub);
          if (k && UNIT.test(w)) { let before = s.slice(0, st); if (/^[\s\u00a0]*$/.test(before)) { const ps = tn.previousSibling || (tn.parentNode.tagName === 'I' ? tn.parentNode.previousSibling : null); before = ps ? (ps.nodeType === 1 && ps.tagName === 'SUP' ? '0' : ps.textContent) + before : before; } if (/[\d²³][\s\u00a0]*$/.test(before) || /\/[\s\u00a0]*$/.test(before)) k = null; }
          if (k && /\/$/.test(prev)) k = null;
          if (k && !has(k)) k = null;
          if (!k) continue;
          out.push(document.createTextNode(s.slice(last, st)));
          const sp = document.createElement('span'); sp.style.color = KC[k]; sp.textContent = w; sp.className = 'szin'; out.push(sp); last = en; changed = true;
          if (subEl) subEl.style.color = KC[k];
        }
        if (!changed) return; out.push(document.createTextNode(s.slice(last)));
        const p = tn.parentNode; out.forEach(x => p.insertBefore(x, tn)); p.removeChild(tn);
      });
    });
  }

  function rajz(cfg) {
    if (!cfg || !T[cfg.tip]) return null;
    const [inner, keys] = T[cfg.tip](cfg), H = cfg.H || 234;
    return { keys, svg: `<svg viewBox="0 0 360 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${(cfg.cap || 'ábra').replace(/"/g, '')}">${inner}</svg>` };
  }
  function abraHTML(cfg) { const r = rajz(cfg); if (!r) return ''; return `<figure class="abra"><div class="abra-lap">${r.svg}</div>${cfg.cap ? `<figcaption>${cfg.cap}</figcaption>` : ''}</figure>`; }
  window.ABRA = { rajz, html: abraHTML, szinez, sablonok: Object.keys(T), C };
})();
