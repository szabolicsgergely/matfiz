/* =====================================================================
   ÁLLOMÁS-SABLON – kötelező feladatok + szintezett gyakorlás
   Beállítás az állomás HTML-jében: window.ALLOMAS = { id, cim, tema, tarolo, szint, kotelezo: [[tipus, mag], ...] }
   A feladattípusokat (TIPUSOK) a témához tartozó generátorfájl adja (pl. nevaz.js).
   ===================================================================== */
'use strict';
{
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const tar = (() => { try { return localStorage } catch (e) { return null } })();
const olvas = (k, d) => { try { const v = JSON.parse(tar.getItem(k)); return v ?? d } catch (e) { return d } };
const ir = (k, v) => { try { tar.setItem(k, JSON.stringify(v)) } catch (e) {} };
const A = window.ALLOMAS;
const S = Object.assign({ kesz: [], pont: 0, magok: [], gyakDb: 0 }, olvas(A.tarolo, {}));
const ment = () => ir(A.tarolo, S);
/* közös napló a saját haladás statisztikáihoz */
function naplo(tip, all, L) {
  const ered = all.megoldas ? 'megoldas' : !all.hibak && !all.tipp ? 'elso' : all.hibak >= 2 ? 'tobb' : 'tipp';
  const p = ered === 'elso' ? L : ered === 'megoldas' ? 0 : Math.ceil(L / 2);
  try { const N = JSON.parse(tar.getItem('rf-naplo') || '[]'); N.push({ t: Date.now(), a: A.id, tip, ered, p, lv: L }); tar.setItem('rf-naplo', JSON.stringify(N.slice(-5000))) } catch (e) {}
  S.pont += p; ment(); pontFrissit(); return ered;
}
function pontFrissit() { const e = $('#pont'); if (e) e.innerHTML = `<span class="hn" aria-label="${S.kesz.filter(Boolean).length} / ${A.kotelezo.length} kész">${A.kotelezo.map((_, i) => `<i class="${S.kesz[i] ? 'k' : ''}"></i>`).join('')}</span> ${S.pont} pont`; mostFrissit() }
/* csendes UI: képernyőnként egy sárga – csak az első, még meg nem oldott feladat Ellenőrzés gombja */
function mostFrissit() { const L = $$('.feladat[data-kot]'); let m = null; L.forEach(f => { f.classList.remove('most'); const k = $('[data-kesz]', f); if (!m && k && k.hidden) m = f }); if (m) m.classList.add('most') }

/* ---------- MathLive-mezők és képernyő-billentyűzet ---------- */
const KP = { on: !!olvas('rf-kp', false) };
let AKTIV = null;
function kbFrissit() { $('#bKp').setAttribute('aria-pressed', String(KP.on)); try { if (KP.on && AKTIV) window.mathVirtualKeyboard.show(); else window.mathVirtualKeyboard.hide() } catch (e) {} }
$('#bKp').onclick = () => { KP.on = !KP.on; ir('rf-kp', KP.on); kbFrissit(); if (KP.on && AKTIV) AKTIV.focus() };
class Mezo {
  constructor(el, vars, ph, onEnter, kicsi) {
    this.el = el; this.vars = vars || ['x']; el.classList.add('fv'); if (kicsi) el.classList.add('kicsi'); el.innerHTML = '';
    const mf = document.createElement('math-field'); this.mf = mf;
    try { mf.mathVirtualKeyboardPolicy = 'manual'; mf.inlineShortcuts = {}; mf.smartFence = true; mf.smartMode = false; mf.menuItems = []; mf.popoverPolicy = 'off' } catch (e) {}
    mf.setAttribute('math-virtual-keyboard-policy', 'manual'); mf.setAttribute('aria-label', ph || 'kifejezés');
    el.appendChild(mf);
    mf.addEventListener('focusin', () => { AKTIV = this; $$('.fv.on').forEach(x => x.classList.remove('on')); el.classList.add('on'); kpLayout(this.vars); if (KP.on) try { window.mathVirtualKeyboard.show() } catch (e) {} });
    mf.addEventListener('focusout', () => el.classList.remove('on'));
    mf.addEventListener('input', () => el.classList.remove('ok', 'bad'));
    mf.addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); ev.stopPropagation(); onEnter && onEnter() } }, { capture: true });
    el.addEventListener('pointerdown', e => { if (e.target === el) setTimeout(() => mf.focus(), 0) });
  }
  val() { try { return tex2lin(this.mf.value) } catch (e) { return '' } }
  set(v) { try { this.mf.value = lin2tex(v) } catch (e) {} this.el.classList.remove('ok', 'bad') }
  jelol(ok) { this.el.classList.remove('ok', 'bad'); if (ok !== null) this.el.classList.add(ok ? 'ok' : 'bad') }
  focus() { try { this.mf.focus() } catch (e) {} }
}

/* ---------- feladat-futtatók ---------- */
const TIPP = {
  ossze: ['Figyeld a tagok számát: az összeg és a különbség szorzata kifejtve csak kéttagú.', 'A középső tag előjele ugyanaz, mint a zárójelben; nagysága 2 · (első tag) · (második tag). Az egyik jobb oldali kifejezés csapda: hiányzik belőle a vegyes tag.'],
  harmas: ['Kezdd a területmodellekkel: az átló két cellája a két négyzet, a másik két cella a vegyes tagok.', 'Ahol a két vegyes cella ellentett előjelű, ott kiejtik egymást: az a (u + v)(u − v) hármasa.'],
  valos: ['Rajzold le, és írd rá a méreteket: mekkora az egész alakzat egy oldala?', 'A különbség-részhez: (egész terület) − (eredeti vagy megmaradó rész).'],
  hianyos: ['Minden cellában a sor- és az oszlopfelirat szorzata áll (előjellel együtt).', 'A kifejtett alakban a két vegyes cella összevonva szerepel; a zárójeles alak a felirataikból áll össze.'],
  hibas: ['Haladj soronként: mit csináltunk az előző sorhoz képest, és jól csináltuk-e?', 'Figyeld a négyzetre emelt együtthatókat, a vegyes tag kétszeresét és a kivonás utáni előjeleket.']
};
const UTAS = {
  ossze: 'Kösd össze a zárójeles alakokat a kifejtett alakjukkal! Kattints egy bal oldali kifejezésre, majd a párjára (vagy húzd át). Egy jobb oldali kifejezés felesleges.',
  harmas: 'Három azonosság kártyái keveredtek össze. Rendezd hármasokba: zárójeles alak, kifejtett alak és területmodell! Kattints egy kártyára: 1. hármas → 2. → 3. → vissza.',
  valos: '',
  hianyos: 'Töltsd ki a területmodell és a kifejtett alak hiányzó részeit!',
  hibas: 'Az egyik sorban hiba van. Kattints arra a sorra, ahol a hiba először előfordul!'
};
/* hosszú képletsor tördelhetővé tétele: csak a zárójelen kívüli + és − jeleknél törhet, a folytatás beljebb kezdődik */
function torheto(el) {
  if (!el || el.dataset.tor) return; el.dataset.tor = 1;
  const reszek = []; let akt = [], m = 0, elso = true;
  [...el.childNodes].forEach(n => {
    const op = n.nodeType === 1 && n.classList.contains('op') && /^[+−]$/.test(n.textContent.trim());
    if (op && m === 0 && !elso && akt.length) { reszek.push(akt); akt = [] }
    akt.push(n); const t = n.textContent; m += (t.match(/\(/g) || []).length - (t.match(/\)/g) || []).length;
    if (!(n.nodeType === 1 && n.classList.contains('op') && n.textContent.trim() === '=')) elso = false;
  });
  if (akt.length) reszek.push(akt);
  if (reszek.length < 2) return;
  el.textContent = '';
  reszek.forEach((r, i) => { if (i) el.appendChild(document.createTextNode('\u200b')); const sp = document.createElement('span'); sp.className = 'tor'; r.forEach(n => sp.appendChild(n)); el.appendChild(sp) });
  el.classList.add('torheto');
}
function futtato(F, test, ellenorizGomb) {
  const enter = () => ellenorizGomb.click();
  if (F.tipus === 'ossze') {
    test.innerHTML = `<div class="ossze"><svg aria-hidden="true"></svg><div class="oszlop bal">${F.bal.map((A, i) => `<button class="elem" data-b="${i}" aria-label="Bal ${i + 1}">${zarHTML(A)}</button>`).join('')}</div>
      <div class="oszlop jobb">${F.jobb.map((J, j) => `<button class="elem" data-j="${j}" aria-label="Jobb ${j + 1}">${J.html}</button>`).join('')}</div></div>`;
    const doboz = $('.ossze', test), svg = $('svg', doboz), par = F.bal.map(() => null); let kij = null, huz = null, eredm = null;
    const rajz = () => {
      const r = doboz.getBoundingClientRect(); let s = '';
      par.forEach((j, i) => { if (j === null) return; const a = $(`[data-b="${i}"]`, doboz).getBoundingClientRect(), b = $(`[data-j="${j}"]`, doboz).getBoundingClientRect();
        const x1 = a.right - r.left, y1 = a.top + a.height / 2 - r.top, x2 = b.left - r.left, y2 = b.top + b.height / 2 - r.top, mx = (x1 + x2) / 2;
        const allapot = eredm ? (eredm[i] ? 'var(--helyes)' : 'var(--hibas)') : 'var(--tinta)';
        s += `<path d="M${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}" fill="none" stroke="${allapot}" stroke-width="2.5" ${eredm && !eredm[i] ? 'stroke-dasharray="6 5"' : ''}/><circle cx="${x1}" cy="${y1}" r="4" fill="${allapot}"/><circle cx="${x2}" cy="${y2}" r="4" fill="${allapot}"/>` });
      if (huz) s += `<path d="M${huz.x1} ${huz.y1} L${huz.x2} ${huz.y2}" stroke="var(--kiemelo)" stroke-width="3" stroke-dasharray="4 4"/>`;
      svg.innerHTML = s;
      $$('[data-b]', doboz).forEach(e => { const i = +e.dataset.b; e.classList.toggle('kij', kij === i); e.classList.toggle('kotve', par[i] !== null); e.classList.remove('ok', 'bad'); if (eredm && par[i] !== null) e.classList.add(eredm[i] ? 'ok' : 'bad') });
      $$('[data-j]', doboz).forEach(e => e.classList.toggle('kotve', par.includes(+e.dataset.j)));
    };
    const kot = (i, j) => { par.forEach((x, k) => { if (x === j) par[k] = null }); par[i] = j; kij = null; eredm = null; rajz() };
    $$('[data-b]', doboz).forEach(e => {
      e.onclick = () => { const i = +e.dataset.b; kij = kij === i ? null : i; eredm = null; rajz() };
      e.onpointerdown = ev => { if (ev.pointerType === 'mouse' && ev.button) return; const i = +e.dataset.b, r = doboz.getBoundingClientRect(), a = e.getBoundingClientRect(); huz = { i, x1: a.right - r.left, y1: a.top + a.height / 2 - r.top, x2: a.right - r.left, y2: a.top + a.height / 2 - r.top, mozog: false };
        const mozg = m => { huz.x2 = m.clientX - r.left; huz.y2 = m.clientY - r.top; huz.mozog = true; rajz() };
        const fel = m => { document.removeEventListener('pointermove', mozg); document.removeEventListener('pointerup', fel); const cel = document.elementFromPoint(m.clientX, m.clientY), jb = cel && cel.closest('[data-j]'); const volt = huz.mozog; huz = null; if (volt && jb && doboz.contains(jb)) { kot(i, +jb.dataset.j); e.blur() } else rajz() };
        document.addEventListener('pointermove', mozg); document.addEventListener('pointerup', fel) };
    });
    $$('[data-j]', doboz).forEach(e => e.onclick = () => { const j = +e.dataset.j; if (kij !== null) kot(kij, j); else { const i = par.indexOf(j); if (i >= 0) { par[i] = null; eredm = null; rajz() } } });
    const ro = new ResizeObserver(rajz); ro.observe(doboz); rajz();
    return {
      ell() { if (par.some(x => x === null)) return { ok: false, uzenet: 'Még nem kötöttél össze minden bal oldali kifejezést.', hiba: false };
        eredm = par.map((j, i) => F.jobb[j].i === i); rajz(); const db = eredm.filter(Boolean).length;
        return db === par.length ? { ok: true, uzenet: 'Mind a négy pár helyes!' } : { ok: false, uzenet: `${db} / ${par.length} pár helyes. A pirossal jelölteket kösd újra!`, hiba: true } },
      megold() { F.bal.forEach((A, i) => par[i] = F.jobb.findIndex(J => J.i === i)); eredm = par.map(() => true); rajz() }
    };
  }
  if (F.tipus === 'harmas') {
    test.innerHTML = `<div class="csoportjel"><span><i style="background:var(--c1h)"></i>1. hármas</span><span><i style="background:var(--papir2)"></i>2. hármas</span><span><i style="background:var(--ko);border-style:dashed"></i>3. hármas</span></div>
      <div class="kartyak">${F.kartyak.map((K, n) => `<button class="kartya" data-k="${n}" data-g="0" aria-label="Kártya ${n + 1}, nincs hármasban"><span class="jel"></span>${K.html}</button>`).join('')}</div>`;
    const g = F.kartyak.map(() => 0);
    const rajz = (jel) => $$('[data-k]', test).forEach(e => { const n = +e.dataset.k; e.dataset.g = g[n]; $('.jel', e).textContent = g[n] ? g[n] + '.' : ''; e.setAttribute('aria-label', `Kártya ${n + 1}, ${g[n] ? g[n] + '. hármas' : 'nincs hármasban'}`); e.classList.remove('ok', 'bad'); if (jel) e.classList.add(jel[n] ? 'ok' : 'bad') });
    $$('[data-k]', test).forEach(e => e.onclick = () => { const n = +e.dataset.k; g[n] = (g[n] + 1) % 4; rajz() });
    rajz();
    return {
      ell() {
        for (let c = 1; c <= 3; c++) if (g.filter(x => x === c).length !== 3) return { ok: false, uzenet: 'Mindhárom hármasba pontosan három kártya kell.', hiba: false };
        const jel = g.map((c, n) => { const tag = F.kartyak.map((K, m) => ({ K, m })).filter(o => g[o.m] === c); const id = F.kartyak[n].i; return tag.every(o => o.K.i === id) && new Set(tag.map(o => o.K.fajta)).size === 3 });
        rajz(jel); const ok = jel.every(Boolean);
        return ok ? { ok: true, uzenet: 'Mindhárom hármas helyes!' } : { ok: false, uzenet: 'Van hibás hármas: a pirossal keretezett kártyák nem illenek a társaikhoz.', hiba: true } },
      megold() { const sor = [...new Set(F.kartyak.map(K => K.i))]; F.kartyak.forEach((K, n) => g[n] = sor.indexOf(K.i) + 1); rajz(g.map(() => true)) }
    };
  }
  if (F.tipus === 'valos') {
    test.innerHTML = `<p class="utas">${F.szoveg}</p><p class="papir">Rajzold le a füzetedbe, írd rá a méreteket, és ott számolj! Ha kész, kattints a gombra.</p>
      <div><button class="gomb" data-abra>Kész az ábra</button></div><div class="abra" hidden>${abraSVG(F.abra)}<div class="reszek">${F.reszek.map((r, i) => `<div class="resz"><label for="m${i}">${r.cim}</label><div id="m${i}"></div></div>`).join('')}</div></div>`;
    const mezok = F.reszek.map((r, i) => new Mezo($(`#m${i}`, test), F.vars, r.cim, enter));
    $('[data-abra]', test).onclick = e => { e.target.closest('div').remove(); $('.abra', test).hidden = false; mezok[0].focus() };
    return {
      ell() {
        if ($('.abra', test).hidden) return { ok: false, uzenet: 'Előbb rajzold le, majd kattints a „Kész az ábra” gombra.', hiba: false };
        let mind = true, uz = [];
        F.reszek.forEach((r, i) => { const s = mezok[i].val(); if (!s) { mezok[i].jelol(false); mind = false; uz.push(`${i + 1}. rész: üres.`); return }
          let P; try { P = elemez(s) } catch (e) { mezok[i].jelol(false); mind = false; uz.push(`${i + 1}. rész: nem értelmezhető kifejezés.`); return }
          const jo = peq(P, r.P), al = alakja(s, P), alakJo = r.alak === 'zar' ? al.zarojeles : al.kifejtett;
          mezok[i].jelol(jo && alakJo); if (!(jo && alakJo)) mind = false;
          if (jo && !alakJo) uz.push(`${i + 1}. rész: az érték jó, de ${r.alak === 'zar' ? 'zárójeles (szorzat) alakban' : 'zárójel nélkül, összevonva'} kérjük.`);
          else if (!jo) uz.push(`${i + 1}. rész: nem jó.`) });
        return mind ? { ok: true, uzenet: 'Minden rész helyes!' } : { ok: false, uzenet: uz.join(' '), hiba: true } },
      megold() { $('.abra', test).hidden = false; const g = $('[data-abra]', test); if (g) g.closest('div').remove(); F.reszek.forEach((r, i) => { mezok[i].set(r.mo); mezok[i].jelol(true) }) }
    };
  }
  if (F.tipus === 'hianyos') {
    const rejt = { ...F.rejt }; if (F.L >= 4) rejt.z = 1;
    const kifT = F.kif.map((t, i) => (i ? `<span class="op">${t.m.c.n < 0 ? '−' : '+'}</span>` : (t.m.c.n < 0 ? '−' : '')) + (rejt['e' + i] ? `<span data-mezo="e${i}"></span>` : `<span class="kp-m">${mHTML(t.m, t.szin)}</span>`)).join('');
    test.innerHTML = `<div class="abra"><div>${racsHTML(F.A, rejt)}</div><div class="reszek"><div class="resz"><span style="font-weight:600;font-size:15px">A terület kifejtve</span><div class="egyenlet">${kifT}</div></div>
      <div class="resz"><span style="font-weight:600;font-size:15px">A terület zárójeles alakban</span><div class="egyenlet">${rejt.z ? '<span data-mezo="z"></span>' : zarHTML(F.A)}</div></div></div></div>`;
    const mezok = {}; $$('[data-mezo]', test).forEach(el => { const k = el.dataset.mezo; const d = document.createElement('div'); el.innerHTML = ''; el.appendChild(d); mezok[k] = new Mezo(d, F.vars, 'hiányzó rész', enter, k !== 'z') });
    return {
      ell() { let mind = true, ures = false;
        for (const k in mezok) { const s = mezok[k].val(); if (!s) { ures = true; mezok[k].jelol(false); mind = false; continue }
          let P; try { P = elemez(s) } catch (e) { mezok[k].jelol(false); mind = false; continue }
          const jo = k === 'z' ? peq(P, kifPoly(F.A)) && alakja(s, P).zarojeles : peq(P, pfrom([F.vart[k]])); mezok[k].jelol(jo); if (!jo) mind = false }
        return mind ? { ok: true, uzenet: 'Minden hiányzó rész helyes!' } : { ok: false, uzenet: ures ? 'Van még üres mező.' : 'A pirossal jelölt mezők nem jók.', hiba: !ures } },
      megold() { for (const k in mezok) { mezok[k].set(k === 'z' ? zarLin(F.A) : mLin(F.vart[k])); mezok[k].jelol(true) } }
    };
  }
  if (F.tipus === 'hibas') {
    test.innerHTML = `<div class="sorok">${F.sorok.map((s, i) => `<button class="sor" data-s="${i}" ${i === 0 ? 'disabled' : ''}><span class="ssz">${i ? i + '.' : ''}</span><span class="kp-m">${i ? '<span class="op">=</span>' : ''}${s}</span></button><div class="javitas" data-jav="${i}" hidden></div>`).join('')}</div>`;
    $$('.sor .kp-m', test).forEach(torheto);
    let kij = null;
    $$('[data-s]', test).forEach(e => e.onclick = () => { kij = +e.dataset.s; $$('[data-s]', test).forEach(x => { x.classList.toggle('kij', +x.dataset.s === kij); x.classList.remove('ok', 'bad') }) });
    const mutat = () => { const j = $(`[data-jav="${F.hiba}"]`, test); j.hidden = false; j.innerHTML = `Helyesen: <span class="kp-m"><span class="op">=</span>${F.helyes[F.hiba]}</span><br>${escH(F.magy)}`; torheto($('.kp-m', j)); $(`[data-s="${F.hiba}"]`, test).classList.add('ok') };
    return {
      ell() { if (kij === null) return { ok: false, uzenet: 'Kattints arra a sorra, amelyikben a hiba van.', hiba: false };
        const e = $(`[data-s="${kij}"]`, test); e.classList.remove('kij');
        if (kij === F.hiba) { mutat(); return { ok: true, uzenet: `Igen, a ${kij}. sor hibás.` } }
        e.classList.add('bad'); return { ok: false, uzenet: kij > F.hiba ? 'Ez a sor az előzőből helyesen következik; a hiba korábban van.' : 'Ez a sor helyes. Nézd a következőket!', hiba: true } },
      megold() { kij = F.hiba; mutat() }
    };
  }
}
/* ---------- ábrák a valós feladatokhoz ---------- */
function abraSVG(A) {
  const T = (x, y, s, sz, h = 'middle') => `<text x="${x}" y="${y}" text-anchor="${h}" font-family="STIX Two Text,serif" font-size="19" fill="${sz ? `var(--c${sz})` : 'var(--tinta)'}">${s}</text>`;
  const W = 340, H = 340;
  if (A.tip === 'keret') {
    const o = 30, k = 210, f = 40;
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Négyzet alakú ${A.belsoNev}, körülötte egyforma széles ${A.kulsoNev}">
      <rect x="${o}" y="${o}" width="${k + 2 * f}" height="${k + 2 * f}" fill="var(--c2h)" stroke="var(--c2)" stroke-width="2"/><rect x="${o + f}" y="${o + f}" width="${k}" height="${k}" fill="var(--c1h)" stroke="var(--c1)" stroke-width="2"/>
      ${T(o + f + k / 2, o + f + k - 12, mSVG(A.u), 1)}${T(o + f - 8, o + f + k / 2, mSVG(A.u), 1, 'end')}
      <path d="M${o} ${o + f + k / 3} H${o + f}" stroke="var(--c2)" stroke-width="1.5" stroke-dasharray="3 3"/>${T(o + f / 2, o + f + k / 3 - 6, mSVG(A.v), 2)}
      <path d="M${o + f + k / 3} ${o} V${o + f}" stroke="var(--c2)" stroke-width="1.5" stroke-dasharray="3 3"/>${T(o + f + k / 3 + 6, o + f / 2 + 6, mSVG(A.v), 2, 'start')}
      ${T(o + f + k / 2, o + f + k / 2, A.belsoNev, 0)}</svg>`;
  }
  if (A.tip === 'levag') {
    const ar = mkey(A.u) === mkey(A.w) && qeq(A.u.c, A.w.c) ? 1 : .72, o = 34, w = 240, h = Math.round(240 * ar), f = 32;
    return `<svg width="${W}" height="${h + 2 * o}" viewBox="0 0 ${W} ${h + 2 * o}" role="img" aria-label="Lap, minden oldalából egyforma széles csíkot levágunk">
      <defs><pattern id="vonalk" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V8" stroke="var(--tinta2)" stroke-width="1"/></pattern></defs>
      <rect x="${o}" y="${o}" width="${w}" height="${h}" fill="url(#vonalk)" stroke="var(--tinta)" stroke-width="2"/>
      <rect x="${o + f}" y="${o + f}" width="${w - 2 * f}" height="${h - 2 * f}" fill="var(--mezo)" stroke="var(--tinta)" stroke-width="1.5" stroke-dasharray="7 5"/>
      ${T(o + w / 2, o + h + 22, mSVG(A.u), 1)}${T(o - 8, o + h / 2 + 6, mSVG(A.w), ar === 1 ? 1 : 2, 'end')}
      ${T(o + w - f / 2, o + f + 30, mSVG(A.v), ar === 1 ? 2 : 3)}${T(o + w / 2, o + h / 2 + 6, 'marad', 0)}</svg>`;
  }
  if (A.tip === 'kert') {
    const o = 30, k = 180, f = 60;
    return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Négyzet alakú kert, két irányban megnövelve">
      <rect x="${o}" y="${o}" width="${k + f}" height="${k + f}" fill="var(--c2h)" stroke="var(--c2)" stroke-width="2"/><rect x="${o}" y="${o + f}" width="${k}" height="${k}" fill="var(--c1h)" stroke="var(--c1)" stroke-width="2"/>
      ${T(o + k / 2, o + f + k + 22, mSVG(A.u), 1)}${T(o + k + f / 2, o + f + k + 22, mSVG(A.v), 2)}${T(o + k / 2, o + f + k / 2 + 6, 'régi kert', 0)}</svg>`;
  }
  const o = 30, k = 180, f = 50;
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Négyzet alakú gyep átalakítása téglalappá">
    <rect x="${o}" y="${o + f}" width="${k + f}" height="${k - f}" fill="var(--c1h)" stroke="var(--c1)" stroke-width="2"/><rect x="${o}" y="${o}" width="${k}" height="${k}" fill="none" stroke="var(--tinta)" stroke-width="1.5" stroke-dasharray="7 5"/>
    ${T(o + k / 2, o + k + 24, mSVG(A.u), 1)}${T(o + k + f / 2, o + k - f + 22, '+' + mSVG(A.v), 2)}${T(o + k + 12, o + f / 2 + 6, '−' + mSVG(A.v), 2, 'start')}${T(o + (k + f) / 2, o + f + (k - f) / 2 + 6, 'új gyep', 0)}</svg>`;
}

/* ---------- egy feladat blokkja ---------- */
function blokk(hely, F, o) {
  const id = 'f' + Math.random().toString(36).slice(2, 8);
  hely.innerHTML = `<section class="feladat"${o.szam ? ' data-kot' : ''} aria-labelledby="${id}">
    <div class="ffej">${o.szam ? `<span class="fsz" aria-hidden="true">${o.szam}.</span>` : ''}<h3 id="${id}">${o.szam ? `<span class="sr">${o.szam}. feladat: </span>` : ''}${escH(TIPUSOK[F.tipus].nev)}<span class="fszint"> · ${F.L}. szint</span></h3><span class="cimke kesz" data-kesz ${o.voltKesz ? '' : 'hidden'}>kész</span></div>
    ${UTAS[F.tipus] ? `<p class="utas">${UTAS[F.tipus]}</p>` : ''}
    <div data-test></div>
    <div class="tipp" data-tipp hidden></div>
    <div class="vj" data-vj role="status"></div>
    <div class="vez"><button class="gomb halk" data-seg>Segítség</button><button class="gomb halk" data-mo>Kérem a megoldást</button><span class="ter"></span>
      <button class="gomb teendo" data-ell>Ellenőrzés</button>${o.kovetkezo ? '<button class="gomb fo" data-kov hidden>Következő feladat</button>' : ''}</div>
    ${o.gyakLink ? `<a class="gyak" href="#gyak-${F.tipus}">Gyakorlás: több ilyen feladat, szintezve <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></svg></a>` : ''}
  </section>`;
  const s = $('section', hely), vj = $('[data-vj]', s), ell = $('[data-ell]', s);
  const R = futtato(F, $('[data-test]', s), ell);
  const all = { hibak: 0, tipp: 0, megoldas: false, kesz: false };
  const uz = (t, cls) => { vj.className = 'vj lat ' + cls; vj.textContent = t };
  const zar = () => { all.kesz = true; ell.disabled = true; $('[data-mo]', s).disabled = true; $('[data-seg]', s).disabled = true; $('[data-kesz]', s).hidden = false; mostFrissit(); const k = $('[data-kov]', s); if (k) { k.hidden = false; k.focus() } o.kesz && o.kesz(all) };
  ell.onclick = () => { if (all.kesz) return; const e = R.ell(); if (e.ok) { uz(e.uzenet + (all.hibak || all.tipp ? '' : ' Elsőre sikerült!'), 'jo'); zar() } else { if (e.hiba) all.hibak++; uz(e.uzenet, e.hiba ? 'rossz' : 'info') } };
  $('[data-seg]', s).onclick = () => { const t = TIPP[F.tipus]; const d = $('[data-tipp]', s); d.hidden = false; d.textContent = t[Math.min(all.tipp, t.length - 1)]; all.tipp++ };
  $('[data-mo]', s).onclick = () => { R.megold(); all.megoldas = true; uz('Itt a megoldás. Nézd át, és próbáld ki a következőt!', 'info'); zar() };
  const k = $('[data-kov]', s); if (k) k.onclick = o.kovetkezo;
  return s;
}

/* ---------- nézetek ---------- */
function feladatok() {
  const t = $('#tart'), FO = A.kotelezo;
  const d = olvas('rf-diak', null);
  t.innerHTML = `<a class="vissza" href="index.html#tema-${A.tema}"><svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12h-15M10.5 6l-6 6 6 6"/></svg>Vissza a térképre</a>
    <section><h2>${escH(A.cim)}</h2><details class="hogyan"${olvas('rf-hogyan-' + A.id, null) ? '' : ' open'}><summary>${FO.length} feladat · ${A.szint}. szint · füzetben dolgozz <span>Hogyan működik?</span></summary><p class="alc">Vegyél elő füzetet: ott dolgozz, ide csak az eredményt írd. Ha mind kész, a térképen megnyílik a következő lecke; gyakorolni utána is lehet.${d ? '' : ' <a href="index.html#haladas">Jelentkezz be</a>, hogy a pontjaid a saját haladásodban is látsszanak.'}</p></details>
    <div class="vj" data-allkesz role="status"></div></section>${FO.map((_, i) => `<div data-hely="${i}"></div>`).join('')}`;
  const allKesz = () => { const e = $('[data-allkesz]', t); if (S.kesz.filter(Boolean).length >= FO.length) { e.className = 'vj lat jo'; e.textContent = 'Az állomás kötelező része kész! A térképen megnyílt a következő lecke. A Gyakorlás menüben tovább gyakorolhatsz.' } };
  const egy = i => {
    const [tip, mag0] = FO[i], mag = S.magok[i] || mag0, R = rng(mag);
    const F = tip === 'valos' ? TIPUSOK.valos.gen(A.szint, R, R() < .5 ? 'keret' : 'jarda') : TIPUSOK[tip].gen(A.szint, R);
    const sec = blokk($(`[data-hely="${i}"]`, t), F, { szam: i + 1, gyakLink: true, voltKesz: !!S.kesz[i], kesz: all => {
      naplo('kot', all, A.szint);
      if (!all.megoldas) { S.kesz[i] = true; ment(); pontFrissit(); allKesz() }
      else { const b = document.createElement('button'); b.className = 'gomb fo'; b.textContent = 'Új változat'; b.onclick = () => { S.magok[i] = (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0; ment(); egy(i) }; $('.vez', sec).appendChild(b); b.focus() }
    } });
  };
  FO.forEach((_, i) => egy(i)); allKesz(); mostFrissit(); try { tar.setItem('rf-hogyan-' + A.id, '1') } catch (e) {}
}
function gyakLista() {
  const t = $('#tart'), sz = olvas(A.id + '-szint', {});
  t.innerHTML = `<a class="vissza" href="index.html#tema-${A.tema}"><svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12h-15M10.5 6l-6 6 6 6"/></svg>Vissza a térképre</a><section><h2>Gyakorlás</h2><p class="alc">Válassz feladattípust. A szint 1-től 10-ig a megoldásaidhoz igazodik: elsőre, segítség nélkül jó megoldásért egy szintet lépsz előre, két hibánál egyet vissza.</p></section>
    <section class="feladat" style="gap:6px"><div class="ffej"><span class="cimke">${sz.vegyes || A.szint}. szint</span><h3>Vegyes gyakorlás</h3></div><p class="papir" style="font-size:15px">Mind az öt feladattípus váltakozva, két egyforma sosem jön egymás után.</p><a class="gyak" href="#gyak-vegyes">Vegyes gyakorlás indítása <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></svg></a></section>
    ${Object.entries(TIPUSOK).map(([k, T]) => `<section class="feladat" style="gap:6px"><div class="ffej"><span class="cimke">${sz[k] || A.szint}. szint</span><h3>${escH(T.nev)}</h3></div><a class="gyak" href="#gyak-${k}">Gyakorlás indítása <svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12h15M13.5 6l6 6-6 6"/></svg></a></section>`).join('')}`;
}
function gyakorlas(tip) {
  const t = $('#tart'), szintek = olvas(A.id + '-szint', {}), stat = olvas(A.id + '-stat', {});
  let L = szintek[tip] || A.szint; const S = stat[tip] || { db: 0, elso: 0, sor: 0 }, S0 = window.__ALL;
  t.innerHTML = `<a class="vissza" href="#gyakorlas"><svg class="ikon" viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12h-15M10.5 6l-6 6 6 6"/></svg>Gyakorlás</a>
    <section><h2>${tip === 'vegyes' ? 'Vegyes gyakorlás' : escH(TIPUSOK[tip].nev)}</h2><p class="alc">${tip === 'vegyes' ? 'Mind az öt feladattípus váltakozva, véletlen sorrendben – két egyforma típus sosem jön egymás után.' : 'Végtelen sok feladat, mindig új számokkal és betűkkel.'} A szintet magad is átállíthatod.</p>
    <div class="szintsor" role="group" aria-label="Szint">${Array.from({ length: 10 }, (_, i) => `<button data-sz="${i + 1}" aria-pressed="${i + 1 === L}" aria-label="${i + 1}. szint">${i + 1}</button>`).join('')}</div>
    <div class="stat" style="margin-top:12px"><span><b data-db>${S.db}</b>megoldott</span><span><b data-el>${S.elso}</b>elsőre jó</span><span><b data-sor>${S.sor}</b>jó sorozat</span></div></section><div data-hely></div>`;
  let elozo = null;
  const uj = () => {
    $$('[data-sz]', t).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.sz === L)));
    let tp = tip;
    if (tip === 'vegyes') { const L2 = Object.keys(TIPUSOK).filter(k => k !== elozo); tp = L2[Math.floor(Math.random() * L2.length)]; elozo = tp }
    const F = TIPUSOK[tp].gen(L, rng((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0));
    blokk($('[data-hely]', t), F, { kovetkezo: uj, kesz: a => {
      naplo('gyak', a, L); S0.gyakDb++; ment();
      S.db++; const elso = !a.hibak && !a.tipp && !a.megoldas; if (elso) { S.elso++; S.sor++ } else if (!a.megoldas) S.sor = a.hibak >= 2 ? 0 : S.sor; else S.sor = 0;
      if (elso) L = Math.min(10, L + 1); else if (!a.megoldas && a.hibak >= 2) L = Math.max(1, L - 1);
      szintek[tip] = L; stat[tip] = S; ir(A.id + '-szint', szintek); ir(A.id + '-stat', stat);
      $('[data-db]', t).textContent = S.db; $('[data-el]', t).textContent = S.elso; $('[data-sor]', t).textContent = S.sor;
      const k = $('[data-kov]', t); if (k) k.textContent = `Következő feladat (${L}. szint)`;
    } });
  };
  $$('[data-sz]', t).forEach(b => b.onclick = () => { L = +b.dataset.sz; szintek[tip] = L; ir(A.id + '-szint', szintek); uj() });
  uj();
}
function ut() {
  const h = (location.hash || '#feladatok').slice(1);
  AKTIV = null; try { window.mathVirtualKeyboard.hide() } catch (e) {}
  if (h.startsWith('gyak-') && (TIPUSOK[h.slice(5)] || h === 'gyak-vegyes')) gyakorlas(h.slice(5));
  else if (h === 'gyakorlas') gyakLista();
  else feladatok();
  $$('.fej nav a').forEach(a => a.classList.toggle('akt', a.dataset.r === (h.startsWith('gyak') ? 'gyak' : 'feladatok')));
  window.scrollTo(0, 0);
}
const sotet = () => { const d = !!olvas('rf-sotet', false); document.documentElement.dataset.theme = d ? 'dark' : 'light'; $('#bSotet').setAttribute('aria-pressed', String(d)) };
$('#bSotet').onclick = () => { ir('rf-sotet', !olvas('rf-sotet', false)); sotet() };
window.__ALL = S; sotet(); kbFrissit(); pontFrissit();
/* telefonon a fejléc lefelé görgetéskor felcsúszik, felfelé görgetéskor visszajön */
{ let y0 = scrollY; addEventListener('scroll', () => { const y = scrollY, f = $('.fej'); if (!f) return; if (innerWidth > 600) { f.classList.remove('rejt'); y0 = y; return } if (y > y0 + 6 && y > 90) f.classList.add('rejt'); else if (y < y0 - 6 || y < 40) f.classList.remove('rejt'); if (Math.abs(y - y0) > 6) y0 = y }, { passive: true }) }
window.NV = { futtato, TIPUSOK, rng, elemez, peq, alakja };
window.addEventListener('hashchange', ut);
ut();
}
