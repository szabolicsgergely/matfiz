/* KG3 – A gravitációs erő (fizika 11, IV. Körmozgás és gravitáció, 2026.12.15., 44–45. óra)
   4. változat (2026.12.14. éjjel): Plickers → a Hold-probléma (mg = m·a_cp hamis) → arányosság: F ∼ mM/r² (γ még nincs)
   → γ: Cavendish → összegzés: Newton gravitációs törvénye γ-val → 2., 3. feladat (forgás: γmM/R² = mg + mRω²)
   → erőtér (térerősség, 3D: miért 1/r², ráközelítés a felszínre) → 5. f. (térerősség, semleges pont) → 6. f. → összefoglaló ábra.
   Minden diának saját táblaképe van (tabla): a 2 m × 1,5 m-es tábla két fele, egy feladat = egy fél tábla, ábrával.
   A motor: bemutato.html; szimulációk: assets/szim/gravitacio.js, gravitacio3d.js, cavendish.js, erotorveny.js, vonatkoztatas.js. */
(function(){
const m=s=>`<span class="m" data-m="${s}"></span>`;
const fr=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const e=t=>`<div class="e">${t}</div>`;
const i=t=>`<i>${t}</i>`;

/* ---- krétarajzok a táblaképhez (viewBox 300×130) ---- */
const W='#F4F3EC',Y='#EDE168',R='#F5A99F',B='#9CC7EA',Z='#A9DDA0';
const sv=s=>`<svg viewBox="0 0 300 130" xmlns="http://www.w3.org/2000/svg" font-family="STIX Two Text,serif" font-style="italic">${s}</svg>`;
const L=(x1,y1,x2,y2,c=W,w=1.6,d='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const K=(x,y,r,c=W,w=1.6,f='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const N=(x1,y1,x2,y2,c=R,w=2.2)=>{const l=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/l,uy=(y2-y1)/l,h=Math.min(9,l*.45),bx=x2-ux*h,by=y2-uy*h;
 return L(x1,y1,bx,by,c,w)+`<path d="M${x2} ${y2}L${bx-uy*4.5} ${by+ux*4.5}L${bx+uy*4.5} ${by-ux*4.5}Z" fill="${c}"/>`;};
const Tx=(x,y,t,c=W,s=15,a='middle')=>`<text x="${x}" y="${y}" fill="${c}" font-size="${s}" text-anchor="${a}">${t}</text>`;
const RAJZ={
 hold:sv(K(60,72,26)+Tx(60,77,'Föld',W,12)+L(60,46,60,30,Z,2)+K(60,26,5,Z)+N(72,22,72,44,R,1.8)+Tx(80,38,'g',R,14,'start')
  +`<path d="M60 8 A120 64 0 0 1 252 72" fill="none" stroke="${W}" stroke-width="1.2" stroke-dasharray="5 4"/>`+K(252,72,9)+N(240,72,200,72,R)+Tx(215,64,'a',R,15)+Tx(222,68,'cp',R,10)
  +L(86,108,243,108,W,1.2)+Tx(165,124,'r = 60 R',W,14)),
 foldalma:sv(K(80,70,46)+Tx(80,75,'M',W,18)+K(220,70,12,R)+Tx(220,100,'m',W,16)+N(206,70,140,70,R,2.4)+Tx(170,60,'F',R,16)+N(126,82,192,82,R,2.4)+Tx(160,104,'F',R,16)+L(80,122,220,122,W,1.2)+Tx(150,118,'r',W,14)),
 cav:sv(L(150,8,150,64,W,1.2)+Tx(158,16,'szál',W,11,'start')+L(70,64,230,64,W,3)+K(70,64,6,W,1.4,'#2E4A3C')+K(230,64,6,W,1.4,'#2E4A3C')+K(70,92,17)+K(230,36,17)+Tx(46,98,'M',W,14,'end')+Tx(240,70,'m',W,13,'start')
  +N(70,70,70,82,R,1.8)+N(230,58,230,46,R,1.8)+`<rect x="143" y="58" width="14" height="10" fill="none" stroke="${B}" stroke-width="1.4"/>`+L(150,63,282,104,Y,1.3)+L(270,92,292,116,W,2.2)+Tx(286,128,'skála',W,11,'end')),
 ketgolyo:sv(K(60,64,10)+Tx(60,96,'0,73 kg',W,13)+K(200,64,34)+Tx(200,118,'158 kg',W,13)+N(72,58,118,58,R)+N(164,70,120,70,R)+Tx(96,50,'F',R,15)+Tx(140,90,'F',R,15)+L(60,124,200,124,W,1)+Tx(130,120,'0,23 m',W,12)),
 forgas:sv(K(100,68,52)+L(100,6,100,128,W,1.2,'5 4')+Tx(108,14,'ω',Y,15,'start')+L(48,68,152,68,W,.8,'3 3')+K(152,68,4,W,1.4,'#2E4A3C')+N(152,68,108,68,R,2.4)+Tx(130,60,'F',R,14)+Tx(138,64,'grav',R,9,'start')
  +N(152,76,118,76,Z,2.2)+Tx(126,94,'mg',Z,14)+N(118,84,108,84,B,1.8)+Tx(232,40,'Egyenlítő:',W,13)+Tx(232,62,'F = mg + mRω²',W,14)+Tx(232,84,'sarkon: F = mg',W,13)),
 ter:sv(K(150,66,24)+Tx(150,71,'Föld',W,11)+[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4,c=Math.cos(a),s=Math.sin(a);return N(150+c*44,66-s*44,150+c*30,66-s*30,R,2)+N(150+c*80,66-s*80,150+c*70,66-s*70,R,1.6)+(Math.abs(s)<.8?N(150+c*112,66-s*112,150+c*104,66-s*104,R,1.3):'');}).join('')
  +Tx(270,30,'közel: erős',W,11)+Tx(270,46,'messze: gyenge',W,11)),
 semleges:sv(K(30,60,22)+Tx(30,98,'Föld',W,12)+K(280,60,7)+Tx(280,86,'Hold',W,12)+L(52,60,273,60,W,1)+K(244,60,3,Y,2,Y)+Tx(244,48,'S',Y,14)+`<polygon points="140,53 152,60 140,67" fill="${B}"/>`+Tx(146,84,'Apollo',B,11)
  +L(30,112,244,112,W,1)+Tx(137,108,'x',W,15)+L(244,112,280,112,W,1)+Tx(262,126,'D − x',W,12)),
 konyv:sv(K(70,26,12)+`<rect x="54" y="40" width="32" height="70" rx="8" fill="none" stroke="${W}" stroke-width="1.6"/>`+`<rect x="150" y="44" width="30" height="40" fill="none" stroke="${W}" stroke-width="1.6"/>`+Tx(165,68,'FIZ',W,11)
  +N(148,58,104,58,R)+N(90,74,134,74,R)+Tx(122,50,'F',R,14)+Tx(110,92,'F',R,14)+Tx(70,124,'70 kg',W,12)+Tx(165,104,'1,2 kg',W,12)+L(70,116,165,116,W,1)+Tx(235,60,'r = 0,15 m',W,13)),
 ossz:sv(K(90,70,34)+Tx(90,75,'Föld',W,12)+K(90,30,4,Z,2,Z)+N(90,30,90,48,Z,2)+Tx(100,44,'mg',Z,13,'start')+`<path d="M90 4 A120 66 0 0 1 222 70" fill="none" stroke="${W}" stroke-width="1.1" stroke-dasharray="5 4"/>`+K(222,70,8)+N(212,70,166,70,R)+Tx(186,62,'F',R,14)+Tx(193,66,'cp',R,9,'start')+Tx(270,60,'= F',W,13)+Tx(285,64,'grav',W,9,'start'))
};
/* ---- a tábla fél-tartalmai ---- */
const F={
 H:`<h4>1. f. A Hold-probléma</h4>${RAJZ.hold}
  ${e(i('mg')+' = '+i('m')+'·'+i('a')+'<sub>cp</sub> ?')}
  ${e(i('a')+'<sub>cp</sub> = '+fr('4π²'+i('r'),i('T')+'²')+' = <span class="p">2,72·10⁻³ m/s²</span>')}
  ${e('≠ 9,81 m/s² → <span class="p">hamis!</span>')}
  ${e(fr(i('g'),i('a')+'<sub>cp</sub>')+' ≈ 3600 = 60²')}
  ${e('<span class="k">'+i('F')+' ∼ '+fr('1',i('r')+'²')+'</span>')}`,
 A:`<h4>Newton gravitációs törvénye</h4>${RAJZ.foldalma}
  ${e('alma: '+i('F')+' ∼ '+i('m'))}${e('Newton III.: '+i('F')+' ∼ '+i('M'))}
  ${e('Hold: '+i('F')+' ∼ '+fr('1',i('r')+'²'))}
  ${e(i('F')+' ∼ '+fr(i('m')+'·'+i('M'),i('r')+'²')+'  ⇒  <span class="k">'+i('F')+' = γ·'+fr(i('m')+'·'+i('M'),i('r')+'²')+'</span>')}
  ${e('γ = <span class="s">?</span>')}`,
 A2:`<h4>Newton gravitációs törvénye</h4>${RAJZ.foldalma}
  ${e('alma: '+i('F')+' ∼ '+i('m'))}${e('Newton III.: '+i('F')+' ∼ '+i('M'))}
  ${e('Hold: '+i('F')+' ∼ '+fr('1',i('r')+'²'))}
  ${e('<span class="k">'+i('F')+' = γ·'+fr(i('m')+'·'+i('M'),i('r')+'²')+'</span>')}
  ${e('γ = <span class="s">6,67·10⁻¹¹ '+fr('N·m²','kg²')+'</span>')}`,
 C:`<h4>γ mérése: Cavendish (1798)</h4>${RAJZ.cav}
  ${e('nyugalomban: '+i('D')+'·φ = '+i('F')+'·'+i('L'))}
  ${e(i('D')+' a lengésidőből: '+i('T')+' = 2π√('+i('I')+'/'+i('D')+')')}
  ${e(i('F')+' = '+fr(i('D')+'φ',i('L'))+'  ⇒  γ = '+fr(i('F')+'·'+i('r')+'²',i('m')+'·'+i('M')))}
  ${e('<span class="k">γ = 6,67·10⁻¹¹ '+fr('N·m²','kg²')+'</span>')}`,
 K2:`<h4>2. f. Cavendish golyói</h4>${RAJZ.ketgolyo}
  ${e(i('F')+' = 6,67·10⁻¹¹·'+fr('0,73·158','0,23²')+' N')}
  ${e(i('F')+' = <span class="p">1,45·10⁻⁷ N</span>')}
  ${e('0,1 mg súlya: 10⁻⁷ kg·9,81 = 9,8·10⁻⁷ N')}
  ${e(i('F')+' &lt; 9,8·10⁻⁷ N → <span class="p">nem mutatható ki</span>')}`,
 F3:`<h4>3. f. Megmérjük a Földet</h4>${RAJZ.forgas}
  ${e(i('mg')+' ≈ γ'+fr(i('mM'),i('R')+'²')+' ⇒ '+i('M')+' = '+fr(i('gR')+'²','γ'))}
  ${e(i('M')+' = <span class="p">5,97·10²⁴ kg</span>')}
  ${e('ρ = '+fr(i('M'),'⁴⁄₃π'+i('R')+'³')+' = <span class="p">5510 kg/m³</span>')}
  ${e('5510 &gt; 2700 → <span class="p">vasmag</span>')}
  ${e('forgás: γ'+fr(i('mM'),i('R')+'²')+' = '+i('mg')+' + '+i('mR')+'ω²')}
  ${e(i('R')+'ω² = 0,034 m/s² = 0,35%')}${e('→ <span class="z">elhanyagolható</span>')}`,
 E:`<h4>A gravitációs erőtér</h4>${RAJZ.ter}
  ${e('térerősség: <span class="k">'+i('g')+' = '+fr(i('F'),i('m'))+'</span>  [N/kg]')}
  ${e(i('g')+'('+i('r')+') = γ'+fr(i('M'),i('r')+'²')+' = '+i('g')+'·('+fr(i('R'),i('r'))+')²')}
  ${e('gömbfelület 4π'+i('r')+'² → '+fr('1',i('r')+'²'))}
  ${e('a felszín közelében: homogén, '+i('g')+' ≈ áll.')}`,
 S:`<h4>5. f. Semleges pont (Apollo-11)</h4>${RAJZ.semleges}
  ${e('γ'+fr(i('M')+'<sub>F</sub>',i('x')+'²')+' = γ'+fr(i('M')+'<sub>H</sub>','('+i('D')+'−'+i('x')+')²')+'  (a két térerősség)')}
  ${e(fr(i('D')+'−'+i('x'),i('x'))+' = √'+fr(i('M')+'<sub>H</sub>',i('M')+'<sub>F</sub>')+' = '+fr('1','9'))}
  ${e(i('x')+' = 0,9·'+i('D')+' ≈ <span class="p">346 000 km</span>')}
  ${e('félúton '+i('g')+'<sub>F</sub> 81-szeres → <span class="p">nem</span>')}`,
 K6:`<h4>6. f. Az ember és a tankönyv</h4>${RAJZ.konyv}
  ${e(i('F')+' = 6,67·10⁻¹¹·'+fr('70·1,2','0,15²')+' N')}
  ${e(i('F')+' = <span class="p">2,5·10⁻⁷ N</span> ≪ 10⁻³ N')}
  ${e('<span class="p">nem érezhető</span> · a könyv súlya 11,8 N')}`,
 O:`<h4>Összefoglalás: F<sub>cp</sub>, g és a gravitációs erő</h4>${RAJZ.ossz}<div>
  ${e('<span class="k">'+i('F')+'<sub>grav</sub> = γ'+fr(i('m')+'·'+i('M'),i('r')+'²')+'</span>  (γ = 6,67·10⁻¹¹ N·m²/kg²)')}
  ${e('felszínen: γ'+fr(i('mM'),i('R')+'²')+' = '+i('mg')+' + '+i('mR')+'ω² ≈ '+i('mg')+'  ⇒  '+i('g')+' = γ'+fr(i('M'),i('R')+'²'))}
  ${e('körpályán: γ'+fr(i('mM'),i('r')+'²')+' = '+i('m')+fr(i('v')+'²',i('r'))+'  ⇒  '+i('a')+'<sub>cp</sub> = γ'+fr(i('M'),i('r')+'²'))}
  ${e('<span class="k">'+i('g')+'('+i('r')+') = '+fr(i('F'),i('m'))+' = γ'+fr(i('M'),i('r')+'²')+' = '+i('g')+'·('+fr(i('R'),i('r'))+')²</span>')}</div>`
};
/* tábla(bal, jobb, melyik most): 'L' | 'R' | 'T' (teljes) */
const tabla=(bal,jobb,most)=>most==='T'?`<div class="tb"><div class="fe teli most">${F[bal]}</div></div>`:
 `<div class="tb"><div class="fe${most==='L'?' most':''}">${bal?F[bal]:'<span class="ures">(üres)</span>'}</div><div class="fe${most==='R'?' most':''}">${jobb?F[jobb]:'<span class="ures">(üres)</span>'}</div></div>`;

const aranyos=`<div class="cols half" style="align-items:center">
 <div><p class="kicker">A gravitációs törvény · 1. lépés: arányosság</p>
  <div class="big"><p>A Hold: ${m('F∼\\f{1}{r^2}')}</p></div>
  <div class="big frag"><p>Az alma: minden test g-vel esik, ezért ${m('F∼m')}</p></div>
  <div class="big frag"><p>Newton III.: az alma ugyanakkora erővel vonzza a Földet, ezért ${m('F∼M')} is.</p></div>
  <div class="eq frag">${m('F∼\\f{m·M}{r^2}')} ⇒ ${m('F=γ\\f{m·M}{r^2}')}</div>
  <div class="big frag"><p>Mekkora a <b>γ</b>? Ehhez két ismert tömegű test vonzását kell megmérni.</p></div></div>
 <div class="szimdoboz" data-szim="aranyos"></div></div>`;
const torveny=`<div class="cols half" style="align-items:center">
 <div><p class="kicker">Newton gravitációs törvénye</p>
  <div class="eq">${m('F=γ\\f{m_1·m_2}{r^2}')}</div>
  <div class="big frag"><p>${m('γ=6,67·10^{−11}')} ${fr('N·m²','kg²')}</p><p>(Cavendish mérése, 1798)</p></div>
  <div class="big frag"><p>Bármely két test vonzza egymást, a két erő egyenlő nagyságú és ellentétes irányú (Newton III.).</p></div></div>
 <div class="abr" data-rajz="ketgolyo"></div></div>`;
const cavendish=`<div style="display:flex;gap:26px;align-items:flex-start">
 <figure style="flex:0 0 250px;margin:56px 0 0"><img src="bemutatok/kep/cavendish.jpg" alt="Henry Cavendish" style="display:block;width:100%;border:1.25px solid #1C1C1C" onerror="this.parentNode.remove()">
 <figcaption style="font:400 17px Tinos,serif;margin-top:6px"><b>Henry Cavendish</b> (1731–1810)<br>1798: γ mérése, „a Föld lemérése”</figcaption></figure>
 <div class="szimdoboz teljes" style="flex:1;min-width:0" data-szim="cav3d" data-cfg='{"M":158,"d":23}'></div></div>`;

BEMUTATO({
 id:'kg3',
 cim:'KG3 · A gravitációs erő',
 modulok:['gravitacio','vonatkoztatas','erotorveny','cavendish','gravitacio3d'],
 diak:[
/* QR */ {fej:'A mai feladatok',tipus:'html',lista:'QR-kód a feladatokhoz',tabla:tabla('','',''),
 html:`<div style="display:flex;align-items:center;justify-content:center;gap:5vw;height:100%"><svg viewBox="0 0 41 41" style="width:min(62vh,46vw);height:auto;display:block;background:#fff" shape-rendering="crispEdges"><path d="M2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM5 2h1v1h-1zM6 2h1v1h-1zM7 2h1v1h-1zM8 2h1v1h-1zM10 2h1v1h-1zM11 2h1v1h-1zM16 2h1v1h-1zM17 2h1v1h-1zM19 2h1v1h-1zM20 2h1v1h-1zM21 2h1v1h-1zM23 2h1v1h-1zM24 2h1v1h-1zM26 2h1v1h-1zM27 2h1v1h-1zM28 2h1v1h-1zM29 2h1v1h-1zM30 2h1v1h-1zM32 2h1v1h-1zM33 2h1v1h-1zM34 2h1v1h-1zM35 2h1v1h-1zM36 2h1v1h-1zM37 2h1v1h-1zM38 2h1v1h-1zM2 3h1v1h-1zM8 3h1v1h-1zM14 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM19 3h1v1h-1zM22 3h1v1h-1zM23 3h1v1h-1zM24 3h1v1h-1zM28 3h1v1h-1zM30 3h1v1h-1zM32 3h1v1h-1zM38 3h1v1h-1zM2 4h1v1h-1zM4 4h1v1h-1zM5 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM11 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM19 4h1v1h-1zM20 4h1v1h-1zM21 4h1v1h-1zM22 4h1v1h-1zM23 4h1v1h-1zM24 4h1v1h-1zM25 4h1v1h-1zM28 4h1v1h-1zM29 4h1v1h-1zM32 4h1v1h-1zM34 4h1v1h-1zM35 4h1v1h-1zM36 4h1v1h-1zM38 4h1v1h-1zM2 5h1v1h-1zM4 5h1v1h-1zM5 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM12 5h1v1h-1zM13 5h1v1h-1zM14 5h1v1h-1zM15 5h1v1h-1zM17 5h1v1h-1zM21 5h1v1h-1zM25 5h1v1h-1zM27 5h1v1h-1zM28 5h1v1h-1zM30 5h1v1h-1zM32 5h1v1h-1zM34 5h1v1h-1zM35 5h1v1h-1zM36 5h1v1h-1zM38 5h1v1h-1zM2 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM8 6h1v1h-1zM10 6h1v1h-1zM11 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM23 6h1v1h-1zM25 6h1v1h-1zM26 6h1v1h-1zM29 6h1v1h-1zM30 6h1v1h-1zM32 6h1v1h-1zM34 6h1v1h-1zM35 6h1v1h-1zM36 6h1v1h-1zM38 6h1v1h-1zM2 7h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h1v1h-1zM17 7h1v1h-1zM20 7h1v1h-1zM21 7h1v1h-1zM23 7h1v1h-1zM24 7h1v1h-1zM28 7h1v1h-1zM30 7h1v1h-1zM32 7h1v1h-1zM38 7h1v1h-1zM2 8h1v1h-1zM3 8h1v1h-1zM4 8h1v1h-1zM5 8h1v1h-1zM6 8h1v1h-1zM7 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h1v1h-1zM18 8h1v1h-1zM20 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM26 8h1v1h-1zM28 8h1v1h-1zM30 8h1v1h-1zM32 8h1v1h-1zM33 8h1v1h-1zM34 8h1v1h-1zM35 8h1v1h-1zM36 8h1v1h-1zM37 8h1v1h-1zM38 8h1v1h-1zM10 9h1v1h-1zM12 9h1v1h-1zM13 9h1v1h-1zM14 9h1v1h-1zM16 9h1v1h-1zM17 9h1v1h-1zM18 9h1v1h-1zM19 9h1v1h-1zM20 9h1v1h-1zM24 9h1v1h-1zM25 9h1v1h-1zM28 9h1v1h-1zM29 9h1v1h-1zM30 9h1v1h-1zM2 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM10 10h1v1h-1zM11 10h1v1h-1zM14 10h1v1h-1zM15 10h1v1h-1zM16 10h1v1h-1zM17 10h1v1h-1zM20 10h1v1h-1zM24 10h1v1h-1zM25 10h1v1h-1zM26 10h1v1h-1zM28 10h1v1h-1zM29 10h1v1h-1zM31 10h1v1h-1zM32 10h1v1h-1zM33 10h1v1h-1zM34 10h1v1h-1zM35 10h1v1h-1zM38 10h1v1h-1zM3 11h1v1h-1zM4 11h1v1h-1zM5 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM14 11h1v1h-1zM15 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM21 11h1v1h-1zM22 11h1v1h-1zM27 11h1v1h-1zM29 11h1v1h-1zM34 11h1v1h-1zM35 11h1v1h-1zM36 11h1v1h-1zM37 11h1v1h-1zM2 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM8 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM15 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM20 12h1v1h-1zM22 12h1v1h-1zM27 12h1v1h-1zM29 12h1v1h-1zM30 12h1v1h-1zM31 12h1v1h-1zM34 12h1v1h-1zM35 12h1v1h-1zM36 12h1v1h-1zM3 13h1v1h-1zM4 13h1v1h-1zM6 13h1v1h-1zM9 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM23 13h1v1h-1zM26 13h1v1h-1zM28 13h1v1h-1zM29 13h1v1h-1zM32 13h1v1h-1zM33 13h1v1h-1zM36 13h1v1h-1zM37 13h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM8 14h1v1h-1zM10 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM17 14h1v1h-1zM19 14h1v1h-1zM21 14h1v1h-1zM22 14h1v1h-1zM23 14h1v1h-1zM24 14h1v1h-1zM25 14h1v1h-1zM31 14h1v1h-1zM32 14h1v1h-1zM36 14h1v1h-1zM37 14h1v1h-1zM38 14h1v1h-1zM3 15h1v1h-1zM6 15h1v1h-1zM9 15h1v1h-1zM15 15h1v1h-1zM16 15h1v1h-1zM17 15h1v1h-1zM19 15h1v1h-1zM20 15h1v1h-1zM25 15h1v1h-1zM27 15h1v1h-1zM28 15h1v1h-1zM29 15h1v1h-1zM30 15h1v1h-1zM31 15h1v1h-1zM34 15h1v1h-1zM35 15h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM13 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM18 16h1v1h-1zM20 16h1v1h-1zM23 16h1v1h-1zM24 16h1v1h-1zM25 16h1v1h-1zM27 16h1v1h-1zM29 16h1v1h-1zM30 16h1v1h-1zM31 16h1v1h-1zM32 16h1v1h-1zM33 16h1v1h-1zM34 16h1v1h-1zM35 16h1v1h-1zM36 16h1v1h-1zM4 17h1v1h-1zM6 17h1v1h-1zM9 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM15 17h1v1h-1zM18 17h1v1h-1zM21 17h1v1h-1zM22 17h1v1h-1zM23 17h1v1h-1zM25 17h1v1h-1zM26 17h1v1h-1zM28 17h1v1h-1zM29 17h1v1h-1zM33 17h1v1h-1zM34 17h1v1h-1zM36 17h1v1h-1zM37 17h1v1h-1zM4 18h1v1h-1zM8 18h1v1h-1zM9 18h1v1h-1zM10 18h1v1h-1zM11 18h1v1h-1zM12 18h1v1h-1zM14 18h1v1h-1zM15 18h1v1h-1zM17 18h1v1h-1zM18 18h1v1h-1zM22 18h1v1h-1zM25 18h1v1h-1zM26 18h1v1h-1zM28 18h1v1h-1zM29 18h1v1h-1zM30 18h1v1h-1zM31 18h1v1h-1zM32 18h1v1h-1zM33 18h1v1h-1zM35 18h1v1h-1zM36 18h1v1h-1zM37 18h1v1h-1zM2 19h1v1h-1zM7 19h1v1h-1zM11 19h1v1h-1zM12 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM19 19h1v1h-1zM20 19h1v1h-1zM21 19h1v1h-1zM23 19h1v1h-1zM24 19h1v1h-1zM26 19h1v1h-1zM27 19h1v1h-1zM28 19h1v1h-1zM29 19h1v1h-1zM31 19h1v1h-1zM34 19h1v1h-1zM35 19h1v1h-1zM36 19h1v1h-1zM37 19h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM7 20h1v1h-1zM8 20h1v1h-1zM11 20h1v1h-1zM13 20h1v1h-1zM15 20h1v1h-1zM17 20h1v1h-1zM19 20h1v1h-1zM20 20h1v1h-1zM21 20h1v1h-1zM23 20h1v1h-1zM24 20h1v1h-1zM25 20h1v1h-1zM27 20h1v1h-1zM28 20h1v1h-1zM29 20h1v1h-1zM31 20h1v1h-1zM32 20h1v1h-1zM33 20h1v1h-1zM2 21h1v1h-1zM3 21h1v1h-1zM6 21h1v1h-1zM10 21h1v1h-1zM12 21h1v1h-1zM13 21h1v1h-1zM16 21h1v1h-1zM17 21h1v1h-1zM18 21h1v1h-1zM19 21h1v1h-1zM20 21h1v1h-1zM21 21h1v1h-1zM22 21h1v1h-1zM23 21h1v1h-1zM25 21h1v1h-1zM26 21h1v1h-1zM28 21h1v1h-1zM29 21h1v1h-1zM31 21h1v1h-1zM32 21h1v1h-1zM33 21h1v1h-1zM34 21h1v1h-1zM36 21h1v1h-1zM37 21h1v1h-1zM2 22h1v1h-1zM3 22h1v1h-1zM5 22h1v1h-1zM6 22h1v1h-1zM7 22h1v1h-1zM8 22h1v1h-1zM10 22h1v1h-1zM18 22h1v1h-1zM19 22h1v1h-1zM22 22h1v1h-1zM23 22h1v1h-1zM24 22h1v1h-1zM25 22h1v1h-1zM26 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM32 22h1v1h-1zM33 22h1v1h-1zM36 22h1v1h-1zM2 23h1v1h-1zM4 23h1v1h-1zM5 23h1v1h-1zM9 23h1v1h-1zM10 23h1v1h-1zM13 23h1v1h-1zM14 23h1v1h-1zM15 23h1v1h-1zM17 23h1v1h-1zM18 23h1v1h-1zM20 23h1v1h-1zM22 23h1v1h-1zM23 23h1v1h-1zM24 23h1v1h-1zM25 23h1v1h-1zM28 23h1v1h-1zM29 23h1v1h-1zM30 23h1v1h-1zM33 23h1v1h-1zM34 23h1v1h-1zM5 24h1v1h-1zM7 24h1v1h-1zM8 24h1v1h-1zM10 24h1v1h-1zM11 24h1v1h-1zM12 24h1v1h-1zM15 24h1v1h-1zM16 24h1v1h-1zM17 24h1v1h-1zM19 24h1v1h-1zM25 24h1v1h-1zM26 24h1v1h-1zM27 24h1v1h-1zM28 24h1v1h-1zM29 24h1v1h-1zM31 24h1v1h-1zM32 24h1v1h-1zM33 24h1v1h-1zM34 24h1v1h-1zM35 24h1v1h-1zM36 24h1v1h-1zM2 25h1v1h-1zM5 25h1v1h-1zM9 25h1v1h-1zM10 25h1v1h-1zM11 25h1v1h-1zM12 25h1v1h-1zM13 25h1v1h-1zM17 25h1v1h-1zM18 25h1v1h-1zM19 25h1v1h-1zM20 25h1v1h-1zM21 25h1v1h-1zM24 25h1v1h-1zM25 25h1v1h-1zM26 25h1v1h-1zM31 25h1v1h-1zM32 25h1v1h-1zM33 25h1v1h-1zM34 25h1v1h-1zM36 25h1v1h-1zM5 26h1v1h-1zM6 26h1v1h-1zM7 26h1v1h-1zM8 26h1v1h-1zM9 26h1v1h-1zM12 26h1v1h-1zM14 26h1v1h-1zM15 26h1v1h-1zM17 26h1v1h-1zM20 26h1v1h-1zM21 26h1v1h-1zM24 26h1v1h-1zM26 26h1v1h-1zM29 26h1v1h-1zM32 26h1v1h-1zM33 26h1v1h-1zM35 26h1v1h-1zM36 26h1v1h-1zM38 26h1v1h-1zM2 27h1v1h-1zM7 27h1v1h-1zM10 27h1v1h-1zM12 27h1v1h-1zM16 27h1v1h-1zM18 27h1v1h-1zM21 27h1v1h-1zM22 27h1v1h-1zM25 27h1v1h-1zM27 27h1v1h-1zM28 27h1v1h-1zM29 27h1v1h-1zM31 27h1v1h-1zM33 27h1v1h-1zM34 27h1v1h-1zM35 27h1v1h-1zM36 27h1v1h-1zM4 28h1v1h-1zM5 28h1v1h-1zM6 28h1v1h-1zM7 28h1v1h-1zM8 28h1v1h-1zM12 28h1v1h-1zM14 28h1v1h-1zM16 28h1v1h-1zM18 28h1v1h-1zM19 28h1v1h-1zM22 28h1v1h-1zM23 28h1v1h-1zM25 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1zM29 28h1v1h-1zM31 28h1v1h-1zM33 28h1v1h-1zM34 28h1v1h-1zM36 28h1v1h-1zM7 29h1v1h-1zM9 29h1v1h-1zM10 29h1v1h-1zM11 29h1v1h-1zM12 29h1v1h-1zM13 29h1v1h-1zM14 29h1v1h-1zM15 29h1v1h-1zM16 29h1v1h-1zM19 29h1v1h-1zM20 29h1v1h-1zM23 29h1v1h-1zM24 29h1v1h-1zM25 29h1v1h-1zM26 29h1v1h-1zM28 29h1v1h-1zM29 29h1v1h-1zM30 29h1v1h-1zM36 29h1v1h-1zM2 30h1v1h-1zM3 30h1v1h-1zM6 30h1v1h-1zM8 30h1v1h-1zM10 30h1v1h-1zM14 30h1v1h-1zM16 30h1v1h-1zM17 30h1v1h-1zM19 30h1v1h-1zM21 30h1v1h-1zM22 30h1v1h-1zM23 30h1v1h-1zM24 30h1v1h-1zM25 30h1v1h-1zM26 30h1v1h-1zM30 30h1v1h-1zM31 30h1v1h-1zM32 30h1v1h-1zM33 30h1v1h-1zM34 30h1v1h-1zM36 30h1v1h-1zM38 30h1v1h-1zM10 31h1v1h-1zM11 31h1v1h-1zM12 31h1v1h-1zM14 31h1v1h-1zM17 31h1v1h-1zM18 31h1v1h-1zM19 31h1v1h-1zM25 31h1v1h-1zM30 31h1v1h-1zM34 31h1v1h-1zM2 32h1v1h-1zM3 32h1v1h-1zM4 32h1v1h-1zM5 32h1v1h-1zM6 32h1v1h-1zM7 32h1v1h-1zM8 32h1v1h-1zM10 32h1v1h-1zM11 32h1v1h-1zM12 32h1v1h-1zM15 32h1v1h-1zM17 32h1v1h-1zM18 32h1v1h-1zM20 32h1v1h-1zM22 32h1v1h-1zM23 32h1v1h-1zM24 32h1v1h-1zM25 32h1v1h-1zM26 32h1v1h-1zM30 32h1v1h-1zM32 32h1v1h-1zM34 32h1v1h-1zM2 33h1v1h-1zM8 33h1v1h-1zM11 33h1v1h-1zM13 33h1v1h-1zM16 33h1v1h-1zM22 33h1v1h-1zM23 33h1v1h-1zM26 33h1v1h-1zM30 33h1v1h-1zM34 33h1v1h-1zM35 33h1v1h-1zM36 33h1v1h-1zM38 33h1v1h-1zM2 34h1v1h-1zM4 34h1v1h-1zM5 34h1v1h-1zM6 34h1v1h-1zM8 34h1v1h-1zM10 34h1v1h-1zM11 34h1v1h-1zM13 34h1v1h-1zM18 34h1v1h-1zM21 34h1v1h-1zM22 34h1v1h-1zM26 34h1v1h-1zM30 34h1v1h-1zM31 34h1v1h-1zM32 34h1v1h-1zM33 34h1v1h-1zM34 34h1v1h-1zM35 34h1v1h-1zM36 34h1v1h-1zM37 34h1v1h-1zM2 35h1v1h-1zM4 35h1v1h-1zM5 35h1v1h-1zM6 35h1v1h-1zM8 35h1v1h-1zM11 35h1v1h-1zM12 35h1v1h-1zM13 35h1v1h-1zM15 35h1v1h-1zM16 35h1v1h-1zM20 35h1v1h-1zM21 35h1v1h-1zM23 35h1v1h-1zM24 35h1v1h-1zM25 35h1v1h-1zM27 35h1v1h-1zM30 35h1v1h-1zM31 35h1v1h-1zM32 35h1v1h-1zM33 35h1v1h-1zM38 35h1v1h-1zM2 36h1v1h-1zM4 36h1v1h-1zM5 36h1v1h-1zM6 36h1v1h-1zM8 36h1v1h-1zM11 36h1v1h-1zM12 36h1v1h-1zM13 36h1v1h-1zM14 36h1v1h-1zM15 36h1v1h-1zM17 36h1v1h-1zM19 36h1v1h-1zM20 36h1v1h-1zM21 36h1v1h-1zM23 36h1v1h-1zM24 36h1v1h-1zM25 36h1v1h-1zM27 36h1v1h-1zM29 36h1v1h-1zM30 36h1v1h-1zM31 36h1v1h-1zM32 36h1v1h-1zM36 36h1v1h-1zM2 37h1v1h-1zM8 37h1v1h-1zM13 37h1v1h-1zM15 37h1v1h-1zM16 37h1v1h-1zM17 37h1v1h-1zM18 37h1v1h-1zM19 37h1v1h-1zM21 37h1v1h-1zM22 37h1v1h-1zM23 37h1v1h-1zM24 37h1v1h-1zM25 37h1v1h-1zM26 37h1v1h-1zM31 37h1v1h-1zM34 37h1v1h-1zM36 37h1v1h-1zM37 37h1v1h-1zM2 38h1v1h-1zM3 38h1v1h-1zM4 38h1v1h-1zM5 38h1v1h-1zM6 38h1v1h-1zM7 38h1v1h-1zM8 38h1v1h-1zM10 38h1v1h-1zM11 38h1v1h-1zM12 38h1v1h-1zM14 38h1v1h-1zM15 38h1v1h-1zM19 38h1v1h-1zM23 38h1v1h-1zM24 38h1v1h-1zM26 38h1v1h-1zM31 38h1v1h-1zM32 38h1v1h-1zM33 38h1v1h-1zM35 38h1v1h-1zM36 38h1v1h-1zM37 38h1v1h-1zM38 38h1v1h-1z" fill="#141414"/></svg><div><p class="kicker">KG3 · A gravitációs erő</p><p style="font-size:3.2vw;line-height:1.25;margin:.4em 0">A mai feladatok a telefonon:<br>olvasd be a QR-kódot!</p><p style="font-size:1.5vw;color:#555">szabolicsgergely.github.io/matfiz<br>→ IV. Körmozgás és gravitáció → KG3</p><p style="font-size:1.5vw;color:#555">Fektesd el a telefont!</p></div></div>`,
  jegyzet:`<p><b>Óra eleje:</b> amíg a Plickers-kártyákat kiosztod, a diákok beolvassák a QR-kódot (a KG3 lecke a weboldalon). A Plickers után ide nem kell visszajönni.</p>`},
 /* 0a */ {fej:'Plickers · 3. kérdés előtt',tipus:'szim',szim:'fekezes',cfg:{a:5,mu:.3},lista:'Egyenes úton gyorsuló (fékező) platós autó',tabla:tabla('','',''),
  alatta:'Gyorsuló rendszerben kell egy <b>tehetetlenségi erő</b> is: <span class="m" data-m="F_{teh}=−m·a_{rendszer}"></span> – nincs okozója, nincs ellenereje.',
  jegyzet:`<p><b>Felidézés (KG2).</b> Indítás ▶ <b>a földön állva</b>: az autó gyorsul (fékez); ha <i>a</i> &gt; <i>μ g</i>, a láda tovább csúszik (tehetetlenség), majd a fülke megállítja. Vízszintesen csak a súrlódás (és a fülke fala) hat rá.</p>
  <p><b>Az autón ülve</b>: a láda előre „gyorsul” – kell egy tehetetlenségi erő (<i>F</i><sub>teh</sub>, szaggatott). „Ki fejti ki?” (senki). Kis gyorsulásnál (<i>a</i> &lt; <i>μ g</i>) a láda tapad. → Utána a kanyarodó platós autó (3. Plickers-kérdés).</p>`},
 /* 0 */ {fej:'Plickers · 3. kérdés',tipus:'szim',szim:'plato',cfg:{v:72,mu:.4},lista:'Láda a platón (Plickers 3.)',tabla:tabla('','',''),
  jegyzet:`<p><b>0–8′ Plickers</b> (a Plickers saját vetítésével, 3 kérdés): 1) jojó függőleges körben, állandó sebességgel – hol a legnagyobb a kötélerő? → <b>B, a legalsó ponton</b> (ott <i>K</i> = <i>mg</i> + <i>mv</i>²/<i>r</i>) · 2) kétszeres sebesség ugyanabban a kanyarban → <b>D, négyszeres</b> erő (<i>F</i> ∼ <i>v</i>²) · 3) a platós autó balra kanyarodik, a láda megcsúszik – merre mozdul a földről nézve? → <b>C, egyenesen halad tovább</b>, az autó „kifordul alóla”.</p>
  <p><b>A 3. kérdés után ez a szimuláció</b> (72 km/h, μ = 0,4: a láda megcsúszik). Előbb <b>a földről</b>: a láda közel egyenesen halad tovább, a súrlódás nem elég a körpályához. Aztán <b>a platóról</b>: innen nézve „kifelé lökődik” – ez a B válasz tévképzete; ehhez a forgó rendszerben a tehetetlenségi (centrifugális) erőt kellene bevezetni. Feladatmegoldáskor a földnél maradunk.</p>`},
 /* 1 */ {fej:'1. feladat',tipus:'feladat',kicker:'1. feladat',cim:'Newton almája és a Hold',szim:'holdalma2',cfg:{rR:60.3,T:27.3,f:0},tabla:tabla('H','','L'),
  szoveg:'<p>Az alma g = 9,81 m/s² gyorsulással esik le. A Hold 384&nbsp;000 km sugarú pályán (a Föld sugarának 60,3-szorosa) 27,3 nap alatt kerüli meg a Földet. Newton kérdése: ugyanaz a vonzás tartja pályán a Holdat, amelyik leejti az almát?</p>',kerdes:'Ha a Holdra is mg hatna, teljesülne a keringésére az mg = m·a<sub>cp</sub>?',
  jegyzet:`<p><b>8–17′. A nyitó probléma.</b> Feltevés: a Holdra is <i>mg</i> hat (a vonzás nem gyengül a távolsággal). Akkor a körpályán <i>mg</i> = <i>m</i>·<i>a</i><sub>cp</sub>, vagyis <i>a</i><sub>cp</sub> = 9,81 m/s² kellene. Számoljuk ki: <i>a</i><sub>cp</sub> = 4π²<i>r</i>/<i>T</i>² = <b>2,72·10⁻³ m/s²</b> → <b>a feltevés hamis</b>, a gravitáció gyengül a távolsággal.</p>
  <p>Mennyire? <i>g</i>/<i>a</i><sub>cp</sub> ≈ <b>3600 = 60²</b>, a távolság 60-szoros → <b>F ∼ 1/r²</b>. A szimuláció gombjai: „a Holdra is mg hat” → „g ∼ 1/r” (60-szor túl nagy) → „g ∼ 1/r²” (egyezik ✓). Hogy miért éppen négyzetes, azt az erőtérnél, 3D-ben látjuk.</p>`},
 /* 2 */ {fej:'A gravitációs törvény: arányosság',lista:'F ∼ mM/r² (γ még nincs)',html:aranyos,tabla:tabla('H','A','R'),
  jegyzet:`<p><b>17–21′. Csak arányosság, γ még nincs!</b> Három lépés: a Holdból <i>F</i> ∼ 1/<i>r</i>² · az almából <i>F</i> ∼ <i>m</i> (minden test ugyanúgy esik) · Newton III.: „Az almát a Föld vonzza – és az alma a Földet?” Igen, ugyanakkora erővel, ezért a vonzó test tömegével is arányos: <i>F</i> ∼ <i>M</i>. Együtt: <i>F</i> ∼ <i>mM</i>/<i>r</i>², szimmetrikus a két testben → <i>F</i> = γ·<i>mM</i>/<i>r</i>².</p>
  <p>„Mekkora a γ? Hogyan mérnénk meg?” Newton nem tudta: két ismert tömegű test vonzása kell, az pedig parányi. → Cavendish.</p>`},
 /* 3 */ {fej:'Az arányossági tényező: γ',lista:'Cavendish torziós ingája (3D)',html:cavendish,tabla:tabla('C','A','L'),
  jegyzet:`<p><b>21–28′.</b> <b>Körbeállják a szertári Leybold-ingát</b> (huzal, tükör, kis és nagy gömbök) – mérni nem fogunk vele.</p>
  <p>A 3D szimuláció (húzással forgatható; <b>Felülnézet</b> gomb: felülről, a fénysugár jobbra, a grafikon felé megy): <b>Indítás</b> → a rúd lassan elfordul a nagy gömbök felé és lengeni kezd (1 s = 1 perc, lengésidő 7 perc). <b>Gömbök átfordítása</b> → az egyensúly átbillen. A fényfolt a skálán ~1,2 cm-t mozdul (a rúd csak 0,06°-ot fordul).</p>
  <p><b>γ:</b> nyugalomban (a lengés középhelyzetében) a szál visszatérítő nyomatéka egyensúlyt tart a két vonzóerő nyomatékával: <i>D</i>·φ = <i>F</i>·<i>L</i>. <i>D</i>-t a szabad lengés idejéből kapjuk: <i>T</i> = 2π√(<i>I</i>/<i>D</i>). Így <i>F</i> = <i>D</i>φ/<i>L</i>, és γ = <i>F</i><i>r</i>²/(<i>mM</i>). (Az átfordítás kétszeres kitérést ad, és kiejti a szál ismeretlen nullhelyzetét – 11.★.)</p>`},
 /* 4 */ {fej:'Newton gravitációs törvénye',lista:'F = γ mM/r²',html:torveny,tabla:tabla('C','A2','R'),
  jegyzet:`<p><b>28–31′. Összegzés.</b> Visszatérünk a törvényhez, most már γ értékével: <b>F = γ·m₁m₂/r²</b>, γ = 6,67·10⁻¹¹ N·m²/kg². Bármely két test vonzza egymást; a két erő egyenlő és ellentétes (Newton III.). A táblán a jobb oldali „γ = ?” helyére kerül az érték.</p>`},
 /* 5 */ {fej:'2. feladat',tipus:'feladat',kicker:'2. feladat',cim:'Cavendish golyói',szim:'vonzas',cfg:{m1:.73,m2:158,r:.23},tabla:tabla('K2','A2','L'),
  szoveg:'<p>Cavendish ingáján egy 0,73 kg-os kis ólomgolyó és egy 158 kg-os nagy ólomgömb középpontja 23 cm-re van egymástól.</p>',kerdes:'Mekkora erővel vonzzák egymást? Kimutatható 0,1 mg pontosságú mérleggel?',
  jegyzet:`<p><b>31–35′.</b> <i>F</i> = γ·0,73·158/0,23² = <b>1,45·10⁻⁷ N</b>; 0,1 mg súlya 9,8·10⁻⁷ N &gt; <i>F</i> → <b>NEM mutatható ki</b>. Ezért kellett a torziós inga. (Bónusz: 11. feladat – a fényfolt elmozdulása 6 m-en ≈ 1,2 cm.)</p>`},
 /* 6 */ {fej:'3. feladat',tipus:'feladat',kicker:'3. feladat',cim:'Megmérjük a Földet',szim:'fold',cfg:{phi:0,T:24},tabla:tabla('F3','A2','L'),
  szoveg:'<p>A felszínen g = 9,81 m/s², a Föld sugara 6370 km. A felszíni kőzetek sűrűsége kb. 2700 kg/m³. A Föld 24 óra alatt fordul meg a tengelye körül.</p>',kerdes:'Mekkora a Föld tömege és átlagsűrűsége? Lehet a belseje is kőzet? Mekkora erő hat egy 70 kg-os emberre az Egyenlítőn?',
  jegyzet:`<p><b>35–43′.</b> <i>mg</i> ≈ γ<i>mM</i>/<i>R</i>² ⇒ <i>M</i> = <i>gR</i>²/γ = <b>5,97·10²⁴ kg</b>; <i>V</i> = 1,08·10²¹ m³ ⇒ <i>ρ</i> ≈ <b>5510 kg/m³</b> ≈ a kőzetek kétszerese → <b>NEM, sűrűbb (vas) mag kell.</b> Ezért nevezték Cavendish mérését „a Föld lemérésének”.</p>
  <p><b>Forgás (d):</b> a gravitációs erő adja a nehézségi erőt <b>és</b> a forgáshoz szükséges centripetális erőt: az Egyenlítőn γ<i>mM</i>/<i>R</i>² = <i>mg</i> + <i>mR</i>ω², a sarkon γ<i>mM</i>/<i>R</i>² = <i>mg</i>. ω = 2π/86&nbsp;400 s = 7,27·10⁻⁵ 1/s, <i>R</i>ω² = <b>0,034 m/s²</b> = 0,35% → <b>elhanyagolható</b> (1%-nál kisebb). <b>A 70 kg-os ember az Egyenlítőn:</b> a gravitációs erő γ<i>mM</i>/<i>R</i>² = <b>686,7 N</b>; ebből <i>mR</i>ω² = 2,4 N a körpályán tartja, a mérleg (nehézségi erő) 684,3 N-t mutat. Kérdezd: „Egyetlen erő hat rá? Mit mutat a mérleg?” – így jön ki az egyenlet, nem a diáról. A szimulációban a szélesség és a nap hossza állítható; 1,4 órás napnál az Egyenlítőn súlytalanok lennénk (13.★).</p>`},
 /* 7 */ {fej:'A gravitációs erőtér',tipus:'szim',szim:'erotorveny',cfg:{mod:'ter',r:3,m:1,mp:10},lista:'A gravitációs erőtér',tabla:tabla('F3','E','R'),
  jegyzet:`<p><b>43–52′. Erőtér és térerősség (a tankönyv szerint).</b> A Föld körül <b>gravitációs erőtér</b> van: minden pontjában erő hat a testre. A szürke <b>próbatest (m)</b> húzható; a piros nyíl és a grafikon pontja a rá ható erő newtonban. Közel a Földhöz hosszabbak a nyilak.</p>
  <p><b>Térerősség:</b> „Ha a próbatest tömegét kétszerezzük (csúszka), mi változik?” Az erő kétszeres – de <i>F</i>/<i>m</i> nem! Ez a tér jellemzője: <b><i>g</i> = <i>F</i>/<i>m</i></b>, mértékegysége N/kg (= m/s²). A grafikon jobb tengelye ezt mutatja; a felszínen 9,81 N/kg. <i>g</i>(<i>r</i>) = γ<i>M</i>/<i>r</i>².</p>
  <p><b>3D: miért 1/r²?</b> (a korábbi 1/r²-ábra mintájára) A Föld középpontjából induló gúlában ugyanazok az erővonalak <b>r</b>-nél 1, <b>2r</b>-nél 4, <b>3r</b>-nél 9 négyzetnyi felületen oszlanak el (csúszka: a sárga felület távolsága) → egységnyi felületre 1, ¼, ⅑ jut: <b><i>F</i> ∼ 1/<i>r</i>²</b>. Húzással a gúla forgatható, a Föld áll. (Ugyanígy gyengül a fény és a hang.)</p>
  <p><b>Ráközelítés a felszínre</b> gomb: folyamatos nagyítás, a grafikon ugyanaz marad (sárga sáv: amit látunk). A felszín közelében a nyilak párhuzamosak és egyformák: <b>homogén tér</b> – ezért számolhattunk eddig állandó <i>g</i>-vel.</p>
  <p><b>Erő / Térerősség / Helyzeti energia</b> gombok: a próbatest felirata és a grafikon ezt mutatja. <b>Energiaszintek</b> (ki-be): zöld szaggatott vonalak egyenlő Δ<i>E</i> lépcsőkkel – a Föld körül sűrűsödő körök, a felszín közelében egyenlő közű párhuzamos vonalak (homogén tér: Δ<i>E</i> = <i>mg</i>Δ<i>h</i>). Energia módban <i>E</i> = −γ<i>Mm</i>/<i>r</i> (nulla a végtelenben); alul a felszínhez mért Δ<i>E</i> ≈ <i>mgh</i>. Ez csak kitekintés, a helyzeti energia részletesen később jön.</p>`},
 /* 8 */ {fej:'5. feladat',tipus:'feladat',kicker:'5. feladat',cim:'A Föld–Hold semleges pont',szim:'semleges',cfg:{x:192},tabla:tabla('S','E','L'),
  szoveg:'<p>Az Apollo-11 űrhajó a Föld és a Hold középpontját összekötő egyenesen halad a Hold felé (a Föld–Hold távolság 384&nbsp;000 km, a Hold tömege 7,35·10²² kg).</p>',kerdes:'Hol egyenlő a Föld és a Hold gravitációs térerőssége? Az út felénél, hajtómű nélkül már a Hold felé gyorsult az Apollo?',
  jegyzet:`<p><b>52–62′. A térerősséggel:</b> a semleges pontban a két térerősség egyenlő (az űrhajó tömege nem kell!): γ<i>M</i><sub>F</sub>/<i>x</i>² = γ<i>M</i><sub>H</sub>/(<i>D</i>−<i>x</i>)² ⇒ (<i>D</i>−<i>x</i>)/<i>x</i> = √(<i>M</i><sub>H</sub>/<i>M</i><sub>F</sub>) = 1/9,01 ⇒ <i>x</i> ≈ <b>346 000 km</b>, az út 90%-a → <b>NEM</b>: félúton a Föld tere 81-szer erősebb.</p>
  <p>A szimuláció: a két térerősség nyíllal (N/kg), alatta az eredő térerősség a távolság függvényében (függőleges tengely: fel a Hold felé, le a Föld felé; log skála). A csúszka pontosan megáll a semleges pontban (345,6 ezer km): ott az eredő 0.</p>`},
 /* 9 */ {fej:'6. feladat',tipus:'feladat',kicker:'6. feladat',cim:'Az ember és a tankönyv',lista:'Az ember és a tankönyv',szim:'vonzas',cfg:{mod:'konyv',m1:70,m2:1.2,r:.15},tabla:tabla('S','K6','R'),
  szoveg:'<p>Egy 70 kg-os diák a mellkasához szorít egy vaskos, 1,2 kg-os fizikatankönyvet; a két tömegközéppont kb. 15 cm-re van egymástól. A bőrünkön kb. 1 mN-nál (egy 0,1 g-os morzsa súlyánál) kisebb erőt már nem érzünk.</p>',kerdes:'Mekkora erővel vonzzák egymást? Érezhető ez a vonzás?',
  jegyzet:`<p><b>62–68′.</b> <i>F</i> = 6,67·10⁻¹¹·70·1,2/0,15² = <b>2,5·10⁻⁷ N</b>, kb. 4000-szer kisebb annál a legkisebb erőnél, amit a bőrünk még érez (≈ 1 mN) → <b>NEM érezhető.</b> Összevetés: a könyvet a Föld 11,8 N-nal vonzza (a súlya). „Mindenki vonz mindenkit, de γ nagyon kicsi.” (Pontszerűnek tekintve – csak becslés.)</p>`},
 /* 10 */ {fej:'Összefoglalás',lista:'F_cp, g és a gravitáció',tabla:tabla('O','','T'),html:`<p class="kicker">Összefoglaló ábra</p><h2>A centripetális erő, a <i>g</i> és a gravitációs erő</h2>
 <div class="eq">${m('F_{grav}=γ\\f{m·M}{r^2}')}</div>
 <div class="cols half">
  <div class="big frag"><p><b>A felszínen</b> a gravitációs erő adja a nehézségi erőt és a forgáshoz kellő centripetális erőt:</p><div class="eq">${m('γ\\f{m·M}{R^2}=mg+mRω^2')}</div><p>A forgás csak 0,35%: ${m('g≈γ\\f{M}{R^2}')}. Ebből „mértük le” a Földet.</p></div>
  <div class="big frag"><p><b>Körpályán</b> a gravitáció adja a centripetális erőt:</p><div class="eq">${m('m\\f{v^2}{r}=γ\\f{m·M}{r^2}')} ⇒ ${m('a_{cp}=γ\\f{M}{r^2}')}</div><p>A Hold gyorsulása: ${m('g·(R/r)^2')} = 2,72·10⁻³ m/s² – az 1. feladat!</p></div></div>
 <div class="big frag"><p><b>A kapcsolat:</b> a térerősség ${m('g(r)=\\f{F}{m}=γ\\f{M}{r^2}=g·(R/r)^2')} – a felszínen ez a <i>g</i>, a pályán a centripetális gyorsulás. Csütörtökön: ${m('v=\\sq{γM/r}')} – műholdak, ISS.</p></div>`,
  jegyzet:`<p><b>68–78′. Az óra lényege</b> – a teljes táblára egy ábrába: felszín (γ<i>mM</i>/<i>R</i>² = <i>mg</i> + <i>mR</i>ω² ≈ <i>mg</i> ⇒ <i>g</i> = γ<i>M</i>/<i>R</i>²), körpálya (<i>F</i><sub>cp</sub> = <i>F</i><sub>grav</sub> ⇒ <i>a</i><sub>cp</sub> = γ<i>M</i>/<i>r</i>²), a kapocs: <i>g</i>(<i>r</i>) = <i>g</i>·(<i>R</i>/<i>r</i>)². Kérdés: „Mekkora a <i>g</i> a Hold pályáján, és mekkora a Hold gyorsulása?” (ugyanannyi).</p>
  <p><b>78–80′ Házi:</b> a weboldalon a KG3 lecke (1–10. kötelező, 11–15. ★ bónusz, köztük a Nap–Föld L1 Lagrange-pont). Az ISS (4. feladat) és Newton ágyúja csütörtökön.</p>`}
 ],
 rajz:{
  ketgolyo(el){let h='';const y=240,x1=210,x2=700;
   h+=alak(kp(x1,y,110),C.vf)+alak(kp(x2,y,70),C.rosf);
   h+=Q(x1-22,y+12,'m_1',C.ink,{s:44})+Q(x2-26,y+12,'m_2',C.ink,{s:40});
   h+=ar(x1+110,y,x1+260,y,C.a,7)+Q(x1+250,y-26,'F',C.a,{s:40,a:'end'})+ar(x2-70,y,x2-220,y,C.a,7)+Q(x2-210,y-26,'F',C.a,{s:40,a:'start'});
   h+=ln(x1,y+170,x2,y+170,C.len,3)+ln(x1,y+150,x1,y+190,C.len,3)+ln(x2,y+150,x2,y+190,C.len,3)+Q((x1+x2)/2,y+225,'r',C.len,{s:40});
   el.innerHTML=`<svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg">${DEFS}${h}</svg>`;},
  foldalma(el){let h='';const y=240,x1=230,x2=720;
   h+=alak(kp(x1,y,150),C.wf)+Q(x1-20,y+14,'M',C.ink,{s:48})+alak(kp(x2,y,34),C.rosf)+ln(x2,y-34,x2+8,y-56,C.G,4)+Q(x2-12,y+82,'m',C.ink,{s:42});
   h+=ar(x2-34,y-20,x2-220,y-20,C.a,7)+Q(x2-150,y-46,'F',C.a,{s:40})+ar(x1+150,y+24,x1+336,y+24,C.a,7)+Q(x1+250,y+76,'F',C.a,{s:40});
   h+=ln(x1,y+190,x2,y+190,C.len,3)+ln(x1,y+172,x1,y+208,C.len,3)+ln(x2,y+172,x2,y+208,C.len,3)+Q((x1+x2)/2,y+240,'r',C.len,{s:40});
   el.innerHTML=`<svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg">${DEFS}${h}</svg>`;}
 }
});
})();
