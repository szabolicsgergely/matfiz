/* =====================================================================
   MATEMATIKAI MAG – törtek, egytagúak, polinomok, elemző, megjelenítés
   ===================================================================== */
'use strict';
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1 };
const Q = (n, d = 1, dec = false) => { if (d < 0) { n = -n; d = -d } const g = gcd(n, d); return { n: n / g, d: d / g, dec } };
const qadd = (a, b) => Q(a.n * b.d + b.n * a.d, a.d * b.d, a.dec || b.dec);
const qmul = (a, b) => Q(a.n * b.n, a.d * b.d, a.dec || b.dec);
const qneg = a => Q(-a.n, a.d, a.dec);
const qabs = a => Q(Math.abs(a.n), a.d, a.dec);
const qeq = (a, b) => a.n === b.n && a.d === b.d;
const qzero = a => a.n === 0;
const qpow = (a, e) => { let r = Q(1); for (let i = 0; i < e; i++) r = qmul(r, a); return r };

/* egytagú: { c: Q, v: { a: 2, b: 1 } } */
const M = (c, v = {}) => ({ c: typeof c === 'number' ? Q(c) : c, v: { ...v } });
const mmul = (x, y) => { const v = { ...x.v }; for (const k in y.v) v[k] = (v[k] || 0) + y.v[k]; return { c: qmul(x.c, y.c), v } };
const mneg = x => ({ c: qneg(x.c), v: { ...x.v } });
const mscale = (x, k) => ({ c: qmul(x.c, typeof k === 'number' ? Q(k) : k), v: { ...x.v } });
const mkey = x => Object.keys(x.v).filter(k => x.v[k]).sort().map(k => k + (x.v[k] > 1 ? '^' + x.v[k] : '')).join('');
const mdeg = x => Object.values(x.v).reduce((a, b) => a + b, 0);

/* polinom: Map kulcs -> { c, v } */
function padd(P, m) { const k = mkey(m), o = P.get(k); if (o) { const c = qadd(o.c, m.c); if (qzero(c)) P.delete(k); else P.set(k, { c, v: o.v }) } else if (!qzero(m.c)) P.set(k, { c: m.c, v: { ...m.v } }); return P }
const pfrom = L => L.reduce((P, m) => padd(P, m), new Map());
const pplus = (A, B) => { const P = new Map(A); B.forEach(m => padd(P, m)); return P };
const pneg = A => { const P = new Map(); A.forEach(m => padd(P, mneg(m))); return P };
const ptimes = (A, B) => { const P = new Map(); A.forEach(x => B.forEach(y => padd(P, mmul(x, y)))); return P };
const ppow = (A, e) => { let P = pfrom([M(1)]); for (let i = 0; i < e; i++) P = ptimes(P, A); return P };
const peq = (A, B) => { if (A.size !== B.size) return false; for (const [k, m] of A) { const o = B.get(k); if (!o || !qeq(o.c, m.c)) return false } return true };
const pconst = A => { if (A.size === 0) return Q(0); if (A.size === 1 && A.has('')) return A.get('').c; return null };

/* elemző a MathLive lineáris kimenetére (tex2lin): számok, tizedesvessző, betűk, + − * / ^ ( ) */
function elemez(s) {
  s = String(s || '').replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/[·×]/g, '*').replace(/,/g, '.').replace(/²/g, '^2').replace(/³/g, '^3');
  if (!s) throw new Error('üres');
  let i = 0; const pk = () => s[i];
  const expr = () => { let p = term(); while (pk() === '+' || pk() === '-') { const op = s[i++]; const q = term(); p = op === '-' ? pplus(p, pneg(q)) : pplus(p, q) } return p };
  const term = () => { let p = unary(); for (;;) { const c = pk(); if (c === '*') { i++; p = ptimes(p, unary()) } else if (c === '/') { i++; const k = pconst(unary()); if (!k || qzero(k)) throw new Error('osztás'); p = ptimes(p, pfrom([M(Q(k.d, k.n))])) } else if (c && /[a-z0-9(.]/.test(c)) p = ptimes(p, unary()); else break } return p };
  const unary = () => { if (pk() === '-') { i++; return pneg(unary()) } if (pk() === '+') { i++; return unary() } return power() };
  const power = () => { let b = atom(); while (pk() === '^') { i++; let e; if (pk() === '(') { i++; e = pconst(expr()); if (s[i++] !== ')') throw new Error('zárójel') } else { const m = s.slice(i).match(/^\d+/); if (!m) throw new Error('kitevő'); i += m[0].length; e = Q(+m[0]) } if (!e || e.d !== 1 || e.n < 0 || e.n > 12) throw new Error('kitevő'); b = ppow(b, e.n) } return b };
  const atom = () => { const c = pk(); if (c === '(') { i++; const p = expr(); if (s[i++] !== ')') throw new Error('zárójel'); return p }
    const m = s.slice(i).match(/^\d+(\.\d+)?/); if (m) { i += m[0].length; const [e, t = ''] = m[0].split('.'); return pfrom([M(Q(+(e + t), 10 ** t.length))]) }
    if (c && /[a-z]/.test(c)) { i++; return pfrom([M(1, { [c]: 1 })]) } throw new Error('ismeretlen jel') };
  const p = expr(); if (i !== s.length) throw new Error('befejezetlen'); return p;
}
/* alakvizsgálat: legfelső szintű tagok száma, zárójel */
function felsoTagok(s) { s = String(s).replace(/\s+/g, ''); let d = 0, n = 0, elozo = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '(') d++; else if (c === ')') d--; else if ((c === '+' || c === '-') && d === 0 && i > 0 && !'*/^(+-'.includes(elozo)) n++; elozo = c } return n + 1 }
function alakja(s, P) {
  s = String(s).replace(/\s+/g, '');
  const zar = s.includes('('), tagok = felsoTagok(s);
  return { zarojeles: zar && tagok === 1, kifejtett: !zar && tagok === Math.max(1, P.size), tagok };
}

/* ---------- megjelenítés HTML-ben (a színsorrend szerint) ---------- */
const escH = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function qHTML(q) {
  const a = qabs(q);
  if (a.d === 1) return String(a.n);
  if (q.dec) { const v = a.n / a.d; return String(+v.toFixed(4)).replace('.', ',') }
  return `<span class="tort"><span>${a.n}</span><span>${a.d}</span></span>`;
}
function qLin(q) { const a = qabs(q); if (a.d === 1) return String(a.n); if (q.dec) return String(+(a.n / a.d).toFixed(4)).replace('.', ','); return a.n + '/' + a.d }
/* egytagú abszolút értéke HTML-ben; szin: 1..8 vagy 0 (tinta) */
function mHTML(m, szin = 0) {
  const a = qabs(m.c), vk = Object.keys(m.v).filter(k => m.v[k]).sort();
  let c = (a.n === 1 && a.d === 1 && vk.length) ? '' : qHTML(a);
  const v = vk.map(k => `<i>${k}</i>` + (m.v[k] > 1 ? `<sup>${m.v[k]}</sup>` : '')).join('');
  return `<span class="tag"${szin ? ` style="color:var(--c${szin})"` : ''}>${c}${v}</span>`;
}
function mLin(m, elojel = true) {
  const a = qabs(m.c), vk = Object.keys(m.v).filter(k => m.v[k]).sort();
  const c = (a.n === 1 && a.d === 1 && vk.length) ? '' : qLin(a);
  return (elojel && m.c.n < 0 ? '-' : '') + c + vk.map(k => k + (m.v[k] > 1 ? '^' + m.v[k] : '')).join('');
}
const OP = s => `<span class="op">${s}</span>`;
/* tagok listája: [{ m, szin }] -> HTML előjelekkel */
function tagokHTML(L) {
  return L.map((t, i) => { const neg = t.m.c.n < 0; return (i ? OP(neg ? '−' : '+') : (neg ? '−' : '')) + mHTML(t.m, t.szin) }).join('') || '0';
}
function tagokLin(L) { return L.map((t, i) => (i ? (t.m.c.n < 0 ? '-' : '+') : (t.m.c.n < 0 ? '-' : '')) + mLin(t.m, false)).join('') || '0' }
const mHTMLelojellel = (m, szin) => (m.c.n < 0 ? '−' : '') + mHTML(m, szin);

/* ---------- SVG-felirat egytagúból ---------- */
function mSVG(m, elojel = true) {
  const a = qabs(m.c), vk = Object.keys(m.v).filter(k => m.v[k]).sort();
  let c = (a.n === 1 && a.d === 1 && vk.length) ? '' : (a.d === 1 ? String(a.n) : m.c.dec ? String(+(a.n / a.d).toFixed(4)).replace('.', ',') : a.n + '/' + a.d);
  let s = (elojel && m.c.n < 0 ? '−' : '') + escH(c);
  vk.forEach(k => { s += `<tspan font-style="italic">${k}</tspan>`; if (m.v[k] > 1) s += `<tspan baseline-shift="super" font-size="70%">${m.v[k]}</tspan>` });
  return s;
}
function tex2lin(t){t=String(t||'');let prev;
  t=t.replace(/\\placeholder\{[^}]*\}/g,'').replace(/\\(m?left|m?right|bigl|bigr|Bigl|Bigr)\s*/g,'').replace(/\\(cdot|times|ast)/g,'*').replace(/\\[,;:! ]/g,'').replace(/~/g,'').replace(/\\\{/g,'(').replace(/\\\}/g,')').replace(/\{,\}/g,',');
  t=t.replace(/\\frac(\d)(\d)/g,'\\frac{$1}{$2}');
  do{prev=t;t=t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g,(_,a,b)=>{const num=/^[0-9,]+$/.test(b);const m=a.match(/^(\d*)([a-z](?:\^\d+)?(?:[a-z](?:\^\d+)?)*)$/);
      if(num&&/^[0-9,]+$/.test(a))return a+'/'+b;if(num&&m)return (m[1]||'1')+'/'+b+m[2];return '(('+a+')/'+(num?b:'('+b+')')+')'})}while(t!==prev);
  do{prev=t;t=t.replace(/\^\{([^{}]*)\}/g,(_,e)=>/^[0-9]+$/.test(e)?'^'+e:'^('+e+')')}while(t!==prev);
  return t.replace(/\\text\{[^}]*\}/g,'').replace(/[{}]/g,'').replace(/\s+/g,'').replace(/\u2212/g,'-').replace(/·/g,'*')}
function lin2tex(s){s=String(s??'').replace(/[·∗]/g,'*').replace(/−/g,'-').replace(/²/g,'^2').replace(/³/g,'^3');
  s=s.replace(/(\d+)\/(\d+)/g,'\\frac{$1}{$2}').replace(/\*/g,'\\cdot ');return s}
let KPVARS='';
function kpLayout(vars){const v=(vars&&vars.length?vars:['x']).slice(0,5);const key=v.join('');if(key===KPVARS)return;KPVARS=key;
  try{window.mathVirtualKeyboard.layouts=[{label:'Matek',tooltip:'',rows:[
    [...v.map(x=>({latex:x,label:x,class:'var'})),{latex:'(',label:'('},{latex:')',label:')'},{insert:'#@^{2}',label:'x²'},{insert:'#@^{#?}',label:'xⁿ'}],
    ['7','8','9',{latex:'+',label:'+'},{latex:'-',label:'−'},{insert:'\\frac{#@}{#?}',label:'a/b'}],
    ['4','5','6',{latex:'\\cdot',label:'·'},{latex:',',label:','},'[backspace]'],
    ['1','2','3','0','[left]','[right]']]}]}catch(e){}}
