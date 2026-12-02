/* =====================================================================
   FELADATGENERÁTOROK – 10 szint, 5 feladattípus
   ===================================================================== */
'use strict';
function rng(seed) { let a = seed >>> 0 || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const egesz = (R, a, b) => a + Math.floor(R() * (b - a + 1));
const valaszt = (R, L) => L[Math.floor(R() * L.length)];
const kever = (R, L) => { const A = L.slice(); for (let i = A.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [A[i], A[j]] = [A[j], A[i]] } return A };
const BETUPAROK = [['a', 'b'], ['x', 'y'], ['r', 't'], ['m', 'n'], ['p', 'q'], ['u', 'v'], ['k', 's']];

/* két tag (u, v) a szint szerint; u és v pozitív együtthatójú, különböző egytagúak */
function tagpar(L, R) {
  const [p, q] = valaszt(R, BETUPAROK);
  const TORT = [Q(1, 2), Q(1, 3), Q(1, 4), Q(2, 3), Q(3, 4), Q(3, 2)], TIZ = [Q(5, 10, true), Q(15, 10, true), Q(2, 10, true), Q(25, 10, true), Q(4, 10, true)];
  let u, v;
  switch (L) {
    case 1: u = M(1, { [p]: 1 }); v = M(egesz(R, 1, 6)); break;
    case 2: u = M(1, { [p]: 1 }); v = M(egesz(R, 2, 10)); break;
    case 3: u = M(egesz(R, 2, 3), { [p]: 1 }); v = M(egesz(R, 1, 7)); break;
    case 4: u = M(egesz(R, 2, 6), { [p]: 1 }); v = M(egesz(R, 2, 9)); break;
    case 5: u = M(egesz(R, 1, 4), { [p]: 1 }); v = M(egesz(R, 1, 4), { [q]: 1 }); if (qeq(u.c, Q(1)) && qeq(v.c, Q(1))) v = M(2, { [q]: 1 }); break;
    case 6: u = M(egesz(R, 2, 6), R() < .35 ? { [p]: 2 } : { [p]: 1 }); v = M(egesz(R, 2, 7), { [q]: 1 }); if (qeq(u.c, v.c)) v = M(v.c.n + 1, v.v); break;
    case 7: u = M(valaszt(R, TORT), { [p]: R() < .4 ? 2 : 1 }); v = M(egesz(R, 2, 8), R() < .5 ? { [q]: 1 } : {}); break;
    case 8: u = M(valaszt(R, TIZ), { [p]: 1 }); v = M(egesz(R, 2, 6), { [q]: R() < .5 ? 2 : 1 }); break;
    case 9: u = M(egesz(R, 2, 5), { [p]: 2, [q]: 1 }); v = M(valaszt(R, TORT), { [p]: 1, [q]: 2 }); break;
    default: u = M(valaszt(R, TORT), { [p]: 3 }); v = M(valaszt(R, TORT.filter(x => !qeq(x, Q(1, 2)))), { [p]: 1, [q]: 2 }); break;
  }
  return { u, v, betuk: [p, q] };
}
const FAJTAK = ['ossz', 'kul', 'szor'];
/* azonosság: { k, u, v } – zárójeles és kifejtett alak, színekkel (u: 1, v: 2, vegyes: 3) */
function azon(k, u, v, csere = false) { return { k, u, v, csere } }
function zarHTML(A) {
  const U = mHTML(A.u, 1), V = mHTML(A.v, 2);
  if (A.k === 'ossz') return `<span class="kp-m">(${U}${OP('+')}${V})<sup>2</sup></span>`;
  if (A.k === 'kul') return `<span class="kp-m">(${U}${OP('−')}${V})<sup>2</sup></span>`;
  const a = `(${U}${OP('+')}${V})`, b = `(${U}${OP('−')}${V})`;
  return `<span class="kp-m">${A.csere ? b + a : a + b}</span>`;
}
function zarLin(A) { const U = mLin(A.u), V = mLin(A.v); if (A.k === 'ossz') return `(${U}+${V})^2`; if (A.k === 'kul') return `(${U}-${V})^2`; return A.csere ? `(${U}-${V})(${U}+${V})` : `(${U}+${V})(${U}-${V})` }
function kifTagok(A) {
  const uu = mmul(A.u, A.u), vv = mmul(A.v, A.v), uv = mscale(mmul(A.u, A.v), 2);
  if (A.k === 'ossz') return [{ m: uu, szin: 1 }, { m: uv, szin: 3 }, { m: vv, szin: 2 }];
  if (A.k === 'kul') return [{ m: uu, szin: 1 }, { m: mneg(uv), szin: 3 }, { m: vv, szin: 2 }];
  return [{ m: uu, szin: 1 }, { m: mneg(vv), szin: 2 }];
}
const kifHTML = A => `<span class="kp-m">${tagokHTML(kifTagok(A))}</span>`;
const kifPoly = A => pfrom(kifTagok(A).map(t => t.m));
/* területmodell-rács adatai: oszlop- és sorfeliratok, cellák */
function racsAdat(A) {
  const vO = A.k === 'kul' ? mneg(A.v) : A.v, vS = A.k === 'ossz' ? A.v : mneg(A.v);
  const fel = [{ m: A.u, szin: 1 }, { m: vO, szin: 2 }], bal = [{ m: A.u, szin: 1 }, { m: vS, szin: 2 }];
  const sz = (i, j) => i === 0 && j === 0 ? 1 : i === 1 && j === 1 ? 2 : 3;
  const cel = bal.map((b, i) => fel.map((f, j) => ({ m: mmul(b.m, f.m), szin: sz(i, j) })));
  return { fel, bal, cel };
}
function racsHTML(A, rejt = {}, mezok = {}) {
  const D = racsAdat(A);
  const doboz = (kulcs, t, cls) => rejt[kulcs] ? `<td class="${cls} ures" data-mezo="${kulcs}">${mezok[kulcs] || ''}</td>` : `<td class="${cls}" style="--cc:var(--c${t.szin});--cch:var(--c${t.szin}h)"><span class="kp-m">${mHTMLelojellel(t.m, t.szin)}</span></td>`;
  return `<table class="racs-m" aria-label="Területmodell"><tr><td class="sarok"></td>${D.fel.map((t, j) => doboz('f' + j, t, 'fel')).join('')}</tr>` +
    D.bal.map((b, i) => `<tr>${doboz('b' + i, b, 'bal')}${D.cel[i].map((c, j) => doboz('c' + i + j, c, 'cella')).join('')}</tr>`).join('') + '</table>';
}

/* ---------- 1. Összekötögetős ---------- */
function genOssze(L, R) {
  const { u, v } = tagpar(L, R), m = tagpar(L, R);
  let u2 = m.u, v2 = m.v; if (mkey(u2) === mkey(u) && qeq(u2.c, u.c)) u2 = mscale(u2, 2);
  const bal = kever(R, [azon('ossz', u, v), azon('kul', u, v), azon('szor', u, v, R() < .5), azon(valaszt(R, FAJTAK), u2, v2, R() < .5)]);
  const fals = { tagok: [{ m: mmul(u, u), szin: 1 }, { m: mmul(v, v), szin: 2 }] };
  const jobb = kever(R, [...bal.map((A, i) => ({ html: kifHTML(A), i })), { html: `<span class="kp-m">${tagokHTML(fals.tagok)}</span>`, i: -1 }]);
  return { tipus: 'ossze', L, bal, jobb, betuk: [] };
}
/* ---------- 2. 3 × 3 hármasok ---------- */
function genHarmas(L, R) {
  const { u, v } = tagpar(L, R);
  const A = [azon('ossz', u, v), azon('kul', u, v), azon('szor', u, v, R() < .5)];
  const kartyak = kever(R, A.flatMap((a, i) => [{ fajta: 'zar', i, html: zarHTML(a) }, { fajta: 'kif', i, html: kifHTML(a) }, { fajta: 'ter', i, html: racsHTML(a) }]));
  return { tipus: 'harmas', L, A, kartyak };
}
/* ---------- 3. Valós alkalmazás ---------- */
const KORNYEZET = ['keret', 'jarda', 'levag', 'levagt', 'kert', 'gyep'];
function genValos(L, R, kotott) {
  let tp = tagpar(L, R); for (let i = 0; i < 20 && tp.betuk.includes('m'); i++) tp = tagpar(L, R);
  const { u, v, betuk } = tp, k = kotott || valaszt(R, KORNYEZET);
  const v2 = mscale(v, 2), egyseg = k === 'keret' || k === 'levag' || k === 'levagt' ? 'cm' : 'm';
  const P = (lin) => elemez(lin);
  let szoveg, abra, reszek, fajta = k;
  const ML = mLin, sq = x => mmul(x, x);
  if (k === 'keret' || k === 'jarda') {
    const kulso = azon('ossz', u, v2), ossz = kifPoly(kulso), belso = pfrom([sq(u)]), kulonb = pplus(ossz, pneg(belso));
    szoveg = k === 'keret' ? `Egy négyzet alakú festmény oldala ${mHTML(u, 1)} ${egyseg}. Körülötte mindenhol ${mHTML(v, 2)} ${egyseg} széles keret van.`
      : `Egy négyzet alakú medence oldala ${mHTML(u, 1)} ${egyseg}. Körülötte mindenhol ${mHTML(v, 2)} ${egyseg} széles járda fut.`;
    abra = { tip: 'keret', u, v, belsoNev: k === 'keret' ? 'kép' : 'medence', kulsoNev: k === 'keret' ? 'keret' : 'járda' };
    reszek = [
      { cim: k === 'keret' ? 'A kép és a keret együtt (zárójeles alakban)' : 'A medence és a járda együtt (zárójeles alakban)', P: ossz, alak: 'zar', mo: zarLin(kulso) },
      { cim: 'Ugyanez kifejtve', P: ossz, alak: 'kif', mo: tagokLin(kifTagok(kulso)) },
      { cim: k === 'keret' ? 'A keret területe (összevonva)' : 'A járda területe (összevonva)', P: kulonb, alak: 'kif', mo: polyLin(kulonb, kifTagok(kulso)) }];
  } else if (k === 'levag') {
    const marad = azon('kul', u, v2), ossz = kifPoly(marad), egesz0 = pfrom([sq(u)]), le = pplus(egesz0, pneg(ossz));
    szoveg = `Egy négyzet alakú kartonlap oldala ${mHTML(u, 1)} ${egyseg}. Minden oldalából ${mHTML(v, 2)} ${egyseg} széles csíkot levágunk.`;
    abra = { tip: 'levag', u, w: u, v };
    reszek = [
      { cim: 'A megmaradó lap területe (zárójeles alakban)', P: ossz, alak: 'zar', mo: zarLin(marad) },
      { cim: 'Ugyanez kifejtve', P: ossz, alak: 'kif', mo: tagokLin(kifTagok(marad)) },
      { cim: 'A levágott csíkok területe (összevonva)', P: le, alak: 'kif', mo: polyLin(le) }];
  } else if (k === 'levagt') {
    /* téglalap a × b, minden oldalról k levágás – a kért „bevágásos” változat */
    const [p, q] = betuk, ca = L <= 4 ? 1 : egesz(R, 1, 4), cb = L <= 4 ? 1 : egesz(R, 1, 4);
    const A = M(ca, { [p]: 1 }), B = M(cb, { [q]: 1 }), kk = L <= 6 ? M(egesz(R, 1, 6)) : M(egesz(R, 1, 3), { [valaszt(R, ['x', 'z'].filter(z => z !== p && z !== q))]: 1 });
    const A2 = pfrom([A, mneg(mscale(kk, 2))]), B2 = pfrom([B, mneg(mscale(kk, 2))]), marad = ptimes(A2, B2), le = pplus(pfrom([mmul(A, B)]), pneg(marad));
    szoveg = `Egy téglalap alakú lemez mérete ${mHTML(A, 1)} × ${mHTML(B, 2)} ${egyseg}. Mind a négy oldalából ${mHTML(kk, 3)} ${egyseg} széles csíkot levágunk.`;
    abra = { tip: 'levag', u: A, w: B, v: kk };
    reszek = [
      { cim: 'A megmaradó lap területe (zárójeles alakban)', P: marad, alak: 'zar', mo: `(${mLin(A)}-${mLin(mscale(kk, 2))})(${mLin(B)}-${mLin(mscale(kk, 2))})` },
      { cim: 'Ugyanez kifejtve', P: marad, alak: 'kif', mo: polyLin(marad) },
      { cim: 'A levágott csíkok területe (összevonva)', P: le, alak: 'kif', mo: polyLin(le) }];
  } else if (k === 'kert') {
    const uj = azon('ossz', u, v), ossz = kifPoly(uj), nov = pplus(ossz, pneg(pfrom([sq(u)])));
    szoveg = `Egy négyzet alakú kert oldala ${mHTML(u, 1)} m. A kertet az egyik irányban is, a másikban is ${mHTML(v, 2)} m-rel megnöveljük, így újra négyzet lesz.`;
    abra = { tip: 'kert', u, v };
    reszek = [
      { cim: 'Az új kert területe (zárójeles alakban)', P: ossz, alak: 'zar', mo: zarLin(uj) },
      { cim: 'Ugyanez kifejtve', P: ossz, alak: 'kif', mo: tagokLin(kifTagok(uj)) },
      { cim: 'Mennyivel nőtt a terület? (összevonva)', P: nov, alak: 'kif', mo: polyLin(nov, kifTagok(uj)) }];
  } else {
    const uj = azon('szor', u, v), ossz = kifPoly(uj), valt = pplus(ossz, pneg(pfrom([sq(u)])));
    szoveg = `Egy négyzet alakú gyep oldala ${mHTML(u, 1)} m. Átalakításkor az egyik oldalát ${mHTML(v, 2)} m-rel megnöveljük, a másikat ugyanennyivel csökkentjük.`;
    abra = { tip: 'gyep', u, v };
    reszek = [
      { cim: 'Az új gyep területe (zárójeles alakban)', P: ossz, alak: 'zar', mo: zarLin(uj) },
      { cim: 'Ugyanez kifejtve', P: ossz, alak: 'kif', mo: tagokLin(kifTagok(uj)) },
      { cim: 'Mennyivel változott a terület? (csökkenésnél negatív)', P: valt, alak: 'kif', mo: polyLin(valt) }];
  }
  const vars = [...new Set(reszek.flatMap(r => [...r.P.values()].flatMap(m => Object.keys(m.v))))].sort();
  return { tipus: 'valos', L, fajta, szoveg, abra, reszek, vars };
}
/* polinom kiírása lineárisan, a megadott sorrend szerint (ha van) */
function polyLin(P, sorrend) {
  const L = [...P.values()]; const idx = m => { if (!sorrend) return 0; const i = sorrend.findIndex(t => mkey(t.m) === mkey(m)); return i < 0 ? 99 : i };
  L.sort((a, b) => idx(a) - idx(b) || mdeg(b) - mdeg(a) || (mkey(a) < mkey(b) ? -1 : 1));
  return tagokLin(L.map(m => ({ m })));
}
/* ---------- 4. Hiányos területmodell ---------- */
function genHianyos(L, R) {
  const { u, v } = tagpar(L, R), A = azon(valaszt(R, FAJTAK), u, v, R() < .5), D = racsAdat(A), kif = kifTagok(A);
  const n = L <= 3 ? 2 : L <= 6 ? 4 : 5;
  /* jelölt rejtések: fejléc, cella, egyenlet-tag; mindegyik kitalálható maradjon */
  const jel = kever(R, ['f1', 'b0', 'c01', 'c11', 'e0', 'e1', 'e2'].filter(x => !(A.k === 'szor' && x === 'e2')));
  const rejt = {}; let db = 0;
  for (const x of jel) { if (db >= n) break; if (x === 'f1' && rejt.b1) continue; if (x === 'c11' && (rejt.e2 || rejt.e1 && A.k === 'szor')) continue; if ((x === 'e2' && rejt.c11) || (x === 'e1' && A.k === 'szor' && rejt.c11)) continue; rejt[x] = 1; db++ }
  const vart = {};
  D.fel.forEach((t, j) => vart['f' + j] = t.m); D.bal.forEach((t, i) => vart['b' + i] = t.m);
  D.cel.forEach((r, i) => r.forEach((c, j) => vart['c' + i + j] = c.m));
  kif.forEach((t, i) => vart['e' + i] = qabs(t.m.c).n === t.m.c.n ? t.m : mneg(t.m));
  const vars = [...new Set([u, v].flatMap(m => Object.keys(m.v)))].sort();
  return { tipus: 'hianyos', L, A, rejt, vart, kif, vars };
}
/* ---------- 5. Melyik sor rossz? ---------- */
function genHibas(L, R) {
  const { u, v } = tagpar(L, R); let w = tagpar(Math.max(1, L - 1), R).v;
  if (mkey(w) === mkey(v)) w = mscale(w, 2);
  const minta = valaszt(R, [
    [azon('kul', u, v), -1, azon('szor', u, w)],
    [azon('ossz', u, v), 1, azon('kul', u, v)],
    [azon('ossz', u, v), -1, azon('kul', u, v)],
    [azon('szor', u, v), -1, azon('kul', u, v)],
    [azon('kul', u, w), 1, azon('szor', u, v)]]);
  const [A, s, B] = minta;
  const ea = kifTagok(A), eb = kifTagok(B);
  const hiba = valaszt(R, [1, 1, 2, 3]);
  let sor1a = ea.map(t => ({ ...t })), sor1b = eb.map(t => ({ ...t })), magy = '';
  const hibasKif = T => {
    const kevert = T.find(t => t.szin === 3), elso = T[0];
    if (kevert && R() < .5) { kevert.m = mscale(kevert.m, Q(1, 2)); return 'A vegyes tag kétszerese hiányzik: a középső tag 2·(első tag)·(második tag).' }
    if (!qeq(elso.m.c, Q(1)) && !qeq(elso.m.c, Q(-1))) { const z = A.u.c, ket = qmul(z, Q(2)); if (!qeq(ket, elso.m.c)) { elso.m = { c: ket, v: elso.m.v }; return 'Az első tag négyzetre emelésekor az együtthatót négyzetre emelés helyett megkétszerezték.' } elso.m = { c: z, v: elso.m.v }; return 'Az első tag négyzetre emelésekor az együtthatót nem emelték négyzetre.' }
    const ut = T[T.length - 1]; ut.m = mneg(ut.m); return 'Az utolsó tag előjele hibás.';
  };
  if (hiba === 1) { if (R() < .5) magy = hibasKif(sor1a); else magy = hibasKif(sor1b) }
  /* 2. sor: zárójelbontás */
  let sor2 = [...sor1a.map(t => ({ ...t })), ...sor1b.map(t => ({ ...t, m: s < 0 ? mneg(t.m) : t.m }))];
  if (hiba === 2) {
    if (s < 0) { const kezd = sor1a.length; for (let i = kezd + 1; i < sor2.length; i++) sor2[i] = { ...sor2[i], m: mneg(sor2[i].m) }; magy = 'A kivonás miatt a zárójel minden tagjának előjele megfordul, itt csak az elsőé fordult meg.' }
    else { const i = sor1a.length + sor1b.length - 1; sor2[i] = { ...sor2[i], m: mneg(sor2[i].m) }; magy = 'Az összeadásnál a zárójel bontásakor az előjelek nem változnak, itt az utolsó tag előjele megfordult.' }
  }
  /* 3. sor: összevonás */
  const P = pfrom(sor2.map(t => t.m)); let sor3 = [...P.values()].map(m => ({ m }));
  const szinek = {}; let sz = 0; const sz0 = t => { const k = Object.keys(t.m.v).filter(x => t.m.v[x]).sort().join(''); if (!k) return 0; if (!(k in szinek)) szinek[k] = (sz++ % 8) + 1; return szinek[k] };
  if (hiba === 3) {
    if (sor3.length >= 2) { const i = Math.floor(R() * sor3.length); const t = sor3[i]; sor3[i] = { m: { c: qadd(t.m.c, t.m.c.n > 0 ? Q(1) : Q(-1)), v: t.m.v } }; magy = 'Az összevonásnál az egynemű tagok együtthatóit rosszul adták össze.' }
    else { sor3 = sor3.map(t => ({ m: mneg(t.m) })); magy = 'Az összevonásnál előjelhiba történt.' }
  }
  if (!sor3.length) sor3 = [];
  const szinez = L => L.map(t => ({ ...t, szin: sz0(t) }));
  const s0 = `${zarHTMLsz(A, sz0)}${OP(s < 0 ? '−' : '+')}${zarHTMLsz(B, sz0)}`;
  const s1 = `(${tagokHTML(szinez(sor1a))})${OP(s < 0 ? '−' : '+')}(${tagokHTML(szinez(sor1b))})`;
  const s2 = tagokHTML(szinez(sor2)), s3 = tagokHTML(szinez(sor3));
  /* helyes sor a hibás helyére */
  const jo1 = `(${tagokHTML(szinez(ea))})${OP(s < 0 ? '−' : '+')}(${tagokHTML(szinez(eb))})`;
  const jo2 = tagokHTML(szinez([...ea, ...eb.map(t => ({ ...t, m: s < 0 ? mneg(t.m) : t.m }))]));
  const jo3 = tagokHTML(szinez([...pfrom(sor2.map(t => t.m)).values()].map(m => ({ m }))));
  return { tipus: 'hibas', L, sorok: [s0, s1, s2, s3], hiba, magy, helyes: [null, jo1, jo2, jo3] };
}
function zarHTMLsz(A, szf) {
  const U = mHTML(A.u, szf({ m: A.u })), V = mHTML(A.v, szf({ m: A.v }));
  if (A.k === 'ossz') return `(${U}${OP('+')}${V})<sup>2</sup>`;
  if (A.k === 'kul') return `(${U}${OP('−')}${V})<sup>2</sup>`;
  return `(${U}${OP('+')}${V})(${U}${OP('−')}${V})`;
}
const TIPUSOK = {
  ossze: { nev: 'Összekötögetős', gen: genOssze },
  harmas: { nev: 'Zárójeles, kifejtett, területmodell: 3 × 3', gen: genHarmas },
  valos: { nev: 'Valós alkalmazás', gen: genValos },
  hianyos: { nev: 'Hiányos területmodell', gen: genHianyos },
  hibas: { nev: 'Melyik sor rossz?', gen: genHibas }
};
