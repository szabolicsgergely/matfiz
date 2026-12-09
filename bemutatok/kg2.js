/* KG2 – A centripetális erő (fizika 11, IV. Körmozgás és gravitáció, 2026.12.10., 42–43. óra)
   A diák szövege, a jegyzetek és a szimulációk kezdőadatai. A motor: bemutato.html, a szimulációk: assets/szim/. */
(function(){
/* Összefoglaló ábra (KG1 4. állapota) + új elem: F_cp */
const OB=(x,y,w,tag,html,cls='')=>`<div class="obox ${cls}" style="left:${x}px;top:${y}px;width:${w}px"><span class="tag">${tag}</span>${html}</div>`;
const m=s=>`<span class="m" data-m="${s}"></span>`;
const cx=736,cy=370,R=150,ph=40*D,Px=cx+R*Math.cos(ph),Py=cy-R*Math.sin(ph);
const fcpAbra=`<svg viewBox="0 0 1472 790" xmlns="http://www.w3.org/2000/svg">${(()=>{const L=150,ux=-Math.cos(ph),uy=Math.sin(ph),nx=-uy,ny=ux,o=-30,ex=Px+ux*L+nx*o,ey=Py+uy*L+ny*o,w=13,hl=34,hw=26,bx=ex-ux*hl,by=ey-uy*hl,sx=Px+ux*18+nx*o,sy=Py+uy*18+ny*o;
 return `<path d="M${sx+nx*w/2} ${sy+ny*w/2}L${bx+nx*w/2} ${by+ny*w/2}L${bx+nx*hw/2} ${by+ny*hw/2}L${ex} ${ey}L${bx-nx*hw/2} ${by-ny*hw/2}L${bx-nx*w/2} ${by-ny*w/2}L${sx-nx*w/2} ${sy-ny*w/2}Z" fill="#EC8F86" stroke="#1C1C1C" stroke-width="2.4" stroke-linejoin="round"/>`+Q(ex-14,ey+40,'F_{cp}',C.a,{s:34,a:'end'})})()}</svg>`;
const osszefoglalo=`<div class="osszf"><div class="abr" data-rajz="osszefoglalo"></div>
 ${OB(0,0,470,'Definíció','<b>Egyenletes körmozgás:</b> a test körpályán mozog, és egyenlő időközök alatt egyenlő szögekkel fordul el.')}
 ${OB(0,150,470,'Mennyiség','<b>Periódusidő:</b> egy teljes kör ideje. Jele: '+m('T')+', mértékegysége: s')}
 ${OB(0,262,470,'Mennyiség','<b>Fordulatszám:</b> '+m('f=\\f{N}{Δt}=\\f{1}{T}'))}
 ${OB(0,385,470,'Mennyiség','<b>Szögsebesség:</b> '+m('ω=\\f{Δα}{Δt}')+' &nbsp;·&nbsp; 1/s<br>'+m('ω=\\f{2π}{T}=2πf'))}
 ${OB(1002,0,470,'Mennyiség','<b>Kerületi sebesség:</b> '+m('v=\\f{Δi}{Δt}')+', iránya a pálya <b>érintője</b>.<br>'+m('v=rω=\\f{2rπ}{T}'))}
 ${OB(1002,220,470,'Definíció','<b>Centripetális gyorsulás:</b> '+m('a=\\f{Δv}{Δt}')+' (kis Δt-re), iránya a kör <b>középpontja felé</b>.<br>'+m('a_{cp}=\\f{v^2}{r}=rω^2'))}
 ${OB(1002,470,470,'Tétel','A kör tetején a víz bent marad, ha '+m('a_{cp}≥g')+', azaz '+m('T≤2π\\sq{\\f{r}{g}}'))}
 <div class="fragabr frag">${fcpAbra}${OB(0,560,700,'Új · Definíció','<b>Centripetális erő:</b> a testre ható erők <b>eredője</b> egyenletes körmozgásnál – a kör középpontja felé mutat, nem újabb erő.<br>'+m('F_{cp}=m·a_{cp}=m\\f{v^2}{r}=m·r·ω^2'),'uj')}</div>
</div>`;

BEMUTATO({
 id:'kg2',
 cim:'KG2 · A centripetális erő',
 modulok:['vkor','porgettyu','kanyar','rotor','kupinga','repulo','dontott','vonatkoztatas'],
 diak:[
 /* 1 */ {fej:'Ismétlés és pótlás',tipus:'szim',szim:'vkor',cfg:{r:2,v:2,fix:'r'},lista:'v-kör: a = v²/r',
  jegyzet:`<p><b>5–8′.</b> „Múlt órán Δv-szerkesztéssel láttuk, hogy a gyorsulás a középpont felé mutat. De mekkora?”</p>
  <p>1. Bal oldal: a test az <i>r</i> sugarú körön jár, a sebessége <i>v</i> = <i>r</i>·<i>ω</i>.<br>
  2. <b>„v átvitele”</b>: a sebességvektort közös kezdőpontba toljuk. → <b>v-kör</b> gomb: a végpontja egy <i>v</i> sugarú körön jár, <b>ugyanazzal az ω-val</b>.<br>
  3. „Mi a sebességvektor végpontjának a sebessége?” → a gyorsulás! A „szabály” ugyanaz: <i>a</i> = <i>v</i>·<i>ω</i>.<br>
  4. <b>„a visszavitele”</b>: a v-kör érintője visszatolva a pályára a középpont felé mutat.</p>
  <p><b>Levezetés a táblán:</b> <i>a</i> = <i>v</i>·<i>ω</i>, <i>ω</i> = <i>v</i>/<i>r</i> ⇒ <i>a</i><sub>cp</sub> = <i>v</i>²/<i>r</i> = <i>r ω</i>² = 4π²<i>r</i>/<i>T</i>².</p>
  <p><b>Plickers (kártyákkal):</b> <i>r</i> kétszeresére nő, és 1) <i>v</i> állandó → <i>a</i> a felére csökken (A; tipikus hiba: <i>rω</i>²-tel kétszeres – de akkor <i>ω</i> is változik!) · 2) <i>ω</i> állandó → kétszeres (C) · 3) <i>T</i> állandó → kétszeres (C).</p>
  <p><b>Ellenőrzés a szimulációval:</b> „Állandó: v” mellett <i>r</i> duplázása → <i>a</i> fele; „Állandó: r” mellett <i>v</i> duplázása → <i>a</i> négyszeres.</p>`},
 /* 2 */ {fej:'Kísérlet',tipus:'szim',szim:'porgettyu',cfg:{w:9,M:60,m:15},lista:'A pörgettyű',
  jegyzet:`<p><b>7′.</b> Először a valódi pörgettyű. Kérdések: Mi tartja körpályán? (a zsinór; a zsinórerő = az alátétek súlya, mert azok nyugalomban lógnak) · Mi történik, ha elengedem? (érintő irányban elrepül)</p>
  <p>Szimuláció: <b>Erők</b> be. Több alátét (<i>M</i>↑), ugyanaz az <i>ω</i> → hosszabb a zsinór (<i>L</i> = <i>M g</i>/(<i>m ω</i>²)); gyorsabb pörgetés → szintén. Ellenőrizd a kiírt <i>K</i> = <i>M g</i> és <i>m ω</i>²<i>L</i> egyezését.</p>
  <p>A mérés (mérőlap: KG_2_porgettyu_meroLap): <i>m</i>, <i>M</i>, <i>L</i>, <i>t</i><sub>10</sub> → <i>F</i><sub>cp</sub> = <i>m</i>·4π²<i>L</i>/<i>T</i>² vs. <i>M g</i>. Miért <i>L</i> és nem a kör sugara? <i>K</i> sin <i>φ</i> = <i>m ω</i>² <i>L</i> sin <i>φ</i> ⇒ <i>K</i> = <i>m ω</i>² <i>L</i>.</p>`},
 /* 3 */ {fej:'Új fogalom',lista:'Összefoglaló ábra + F_cp',html:osszefoglalo,
  jegyzet:`<p>Az előző óra összefoglaló ábrája. <b>Tovább →</b> megjelenik az új elem: a centripetális erő.</p><p>Hangsúlyozd: <i>F</i><sub>cp</sub> = a középpont felé mutató <b>eredő</b>, nem újabb erő – az erőábrára nem rajzoljuk be külön. Kérdés a pörgettyűre: „Melyik erő a centripetális erő?” (a zsinórerő).</p>`},
 /* 4 */ {fej:'1. feladat · Órán',tipus:'feladat',kicker:'1. feladat',cim:'Esős kanyar',szim:'kanyar',cfg:{v:54,r:50,mu:.3},
  szoveg:'<p>Egy autó 54 km/h-val érkezik egy 50 m sugarú, vízszintes kanyarba. Esős úton μ = 0,3.</p>',kerdes:'Elég ez ahhoz, hogy az autó ne csússzon ki?',
  jegyzet:`<p><b>10′.</b> Először csak a szöveg: „Melyik erő tartja körpályán az autót?” (a tapadási súrlódás). <i>μ</i><sub>kell</sub> = <i>v</i>²/(<i>g r</i>) = 15²/(10·50) = <b>0,45 &gt; 0,3 → NEM elég, kicsúszik.</b> <i>v</i><sub>max</sub> = √(<i>μ g r</i>) ≈ 12,2 m/s ≈ <b>44 km/h</b>. A tömeg kiesik.</p>
  <p><b>Tovább → szimuláció:</b> Indítás ▶ – 54 km/h-val nagyobb ívre sodródik. Állítsd 44 km/h-ra vagy <i>μ</i> = 0,5-re.</p>`},
 /* 5 */ {fej:'Kitérő: vonatkoztatási rendszerek',tipus:'szim',szim:'fekezes',cfg:{a:5,mu:.3},lista:'Fékező platós autó',
  alatta:'Gyorsuló rendszerben kell egy <b>tehetetlenségi erő</b> is: <span class="m" data-m="F_{teh}=−m·a_{rendszer}"></span> – nincs okozója, nincs ellenereje.',
  jegyzet:`<p><b>4′.</b> Indítás ▶ <b>a földön állva</b>: az autó fékez; ha <i>a</i> &gt; <i>μ g</i>, a láda tovább csúszik (tehetetlenség), majd a fülke megállítja. <b>Erők</b>: vízszintesen csak a súrlódás (és a fülke fala) hat rá, hátrafelé.</p>
  <p>Ugyanez <b>az autón ülve</b>: a láda előre „gyorsul” – kell egy tehetetlenségi erő (<i>F</i><sub>teh</sub>, szaggatott). „Ki fejti ki?” (senki). Állíts kis fékezést (<i>a</i> &lt; <i>μ g</i>): a láda tapad – az autóból nézve <i>F</i><sub>s</sub> és <i>F</i><sub>teh</sub> egyensúlyban. → Tovább: a szöveg. Mindkét nézetben látszik a vonatkoztatási pont.</p>`},
 /* 6 */ {fej:'Kitérő: vonatkoztatási rendszerek',tipus:'szim',szim:'plato',cfg:{v:36,mu:.4},lista:'Láda a platón, kanyarban',
  jegyzet:`<p><b>5′.</b> Ugyanaz az autó, most kanyarban. <b>A földről</b>: a láda körpályán mozog → kell a középpont felé mutató erő = a tapadási súrlódás (<i>F</i><sub>s</sub>) = centripetális erő. <b>A platóról</b>: a láda áll → eredő nulla → a súrlódást a kifelé mutató <b>centrifugális erő</b> egyensúlyozza (tehetetlenségi erő, <i>m v</i>²/<i>r</i>).</p>
  <p>72 km/h: <i>μ</i><sub>kell</sub> = 1,0 &gt; 0,4 → a láda kicsúszik a plató széléig. Mindkét leírás helyes, de NE keverjük; feladatmegoldáskor a földnél (inerciarendszer) maradunk. (Bónusz: 12. feladat.)</p>`},
 /* 7 */ {fej:'A múlt órai rejtély',tipus:'szim',szim:'forgato',cfg:{w:10,L:.2},lista:'Golyós forgató',
  jegyzet:`<p><b>6′.</b> Felpörgetés ▶: a golyó csak egy küszöb fölött emelkedik fel. <b>A teremből</b>: csak <i>G</i> és <i>K</i>; az eredőjük vízszintes, befelé (<i>F</i><sub>cp</sub>) ⇒ cos <i>φ</i> = <i>g</i>/(<i>ω</i>²<i>L</i>). Ha <i>ω</i>² &lt; <i>g</i>/<i>L</i>, a golyó lent marad.</p>
  <p><b>A forgóval együtt</b>: a golyó áll; <i>G</i> + <i>K</i> + <i>F</i><sub>cf</sub> = 0. Ugyanaz az eredmény. A forgás 4× lassítva; a csúszka legfeljebb cos <i>φ</i> = 1/3-ig enged (<i>K</i> ≤ 3<i>G</i>). Kapcsolat: 3. feladat.</p>`},
 /* 8 */ {fej:'2. feladat · Órán',tipus:'video',youtube:'OznuvVGBcic',cim:'Óriáscentrifuga (Rotor)',lista:'Rotor – videó',
  jegyzet:`<p>Vetítsd le a videót (néhány perc). Kérdés közben: „Miért nem csúsznak le az utasok, amikor a padló lesüllyed?” Ne magyarázd el – a következő dián jön a feladat.</p><p>Ha a beágyazás nem indul: a dia alján lévő linkkel a YouTube-on nyílik meg.</p>`},
 /* 9 */ {fej:'2. feladat · Órán',tipus:'feladat',kicker:'2. feladat',cim:'Óriáscentrifuga (Rotor)',szim:'rotor',cfg:{n:40,mu:.2,r:2.5},kep:'bemutatok/kep/rotor.jpg',kepalt:'Rotor a vidámparkban: az utasok a falhoz tapadnak',
  szoveg:'<p>A Rotor 5 m átmérőjű, függőleges tengelyű henger. A ruha és a fal között μ = 0,2. A padló lesüllyed.</p>',kerdes:'40 fordulat/perc mellett fennmaradnak az utasok?',
  jegyzet:`<p><b>8′.</b> Erők: <i>G</i> lefelé, <i>F</i><sub>ny</sub> (a fal nyomóereje) befelé = centripetális erő, <i>F</i><sub>t</sub> (tapadási súrlódás) felfelé. <i>m g</i> ≤ <i>μ m r ω</i>² ⇒ <i>ω</i><sub>min</sub> = √(<i>g</i>/(<i>μ r</i>)) = √20 ≈ 4,47 1/s ⇒ <i>n</i><sub>min</sub> ≈ <b>42,7/perc &gt; 40/perc → NEM, lecsúsznak.</b> A tömeg kiesik.</p><p>Szimuláció: keresd meg a 43/percet; próbáld nagyobb átmérővel is.</p>`},
 /* 10 */ {fej:'4. feladat · Órán (ha nincs idő: otthon)',tipus:'feladat',kicker:'4. feladat · emelt érettségi, 2015. október',cim:'Kanyarodó repülőgép',szim:'repulo',cfg:{v:300,p:30,m:200},
  szoveg:'<p>Egy 200 t-s repülőgép 300 km/h-val, 30°-os dőléssel vízszintes kanyart ír le. A felhajtóerő a szárnyak síkjára merőleges (g = 9,8 m/s²).</p>',kerdes:'Legfeljebb 1,5 km sugarú íven kell befordulnia. Elég a 30°?',
  jegyzet:`<p><b>4–8′</b> (ha kevés az idő, csak a felállítás, a többi házi). tg <i>φ</i> = <i>v</i>²/(<i>g R</i>) ⇒ <i>R</i> = 83,3²/(9,8·0,577) ≈ <b>1227 m &lt; 1500 m → ELÉG.</b> <i>A</i> = <i>m g</i>/cos 30° ≈ 2,26·10⁶ N; <i>A</i>/<i>G</i> ≈ 1,15. Hivatalos pontozás a weboldalon.</p>`},
 /* 11 */ {fej:'5. feladat · Órán',tipus:'feladat',kicker:'5. feladat',cim:'Döntött versenypálya',szim:'dontott',cfg:{r:200,alpha:30,v:100,mu:0,vmax:200},
  szoveg:'<p>Egy versenypálya íve 200 m sugarú, az út 30°-kal dől befelé. Jeges úton (súrlódás nélkül) egy autó 100 km/h-val halad.</p>',kerdes:'Megtartja a pályát? Ha nem, merre csúszik?',
  jegyzet:`<p><b>8′.</b> Csak <i>G</i> és <i>F</i><sub>ny</sub>; eredőjük vízszintes ⇒ tg <i>α</i> = <i>v</i>²/(<i>g r</i>) ⇒ <i>v</i><sub>ideális</sub> ≈ 34 m/s ≈ <b>122 km/h</b>. 100 km/h kevesebb → <b>NEM, befelé (lefelé) csúszik.</b></p><p>Szimuláció: keresztmetszet + térbeli nézet (3× gyorsítva, felülnézetre váltható). <b>Komponensek</b>: <i>N</i> sin <i>α</i> adja a befelé mutató eredőt, <i>N</i> cos <i>α</i> = <i>m g</i>. Keresd meg a 122 km/h-t; adj súrlódást (<i>μ</i> = 0,3).</p>`},
 /* 12 */ {fej:'3. feladat · Órán (az óra végén)',tipus:'feladat',kicker:'3. feladat',cim:'Kúpinga a patak fölött',szim:'kupinga',cfg:{L:8,m:70,w:12,Kmax:1200},
  szoveg:'<p>Egy faágra 8 m-es kötelet rögzítettek egy 1,2 kN-t bíró karabínerrel. Egy 70 kg-os diák kúpingaként kering a 12 m széles patak fölött; a kör átmérője a patak szélessége.</p>',kerdes:'Bírja a karabíner?',
  jegyzet:`<p><b>8′.</b> <i>G</i> és <i>K</i> eredője vízszintes, befelé (= <i>F</i><sub>cp</sub>). sin <i>φ</i> = 6/8 ⇒ <i>φ</i> ≈ 48,6°. <i>K</i> cos <i>φ</i> = <i>m g</i> ⇒ <i>K</i> ≈ <b>1058 N &lt; 1200 N → IGEN, bírja.</b> <i>v</i> = √(<i>g r</i> tg <i>φ</i>) ≈ 8,2 m/s.</p><p>Szimuláció: milyen széles patak fölött bírja még? (cos <i>φ</i> = 700/1200 ⇒ <i>φ</i> = 54,3° ⇒ ≈ 13 m.) Mi van 90 kg-mal? <b>Erők</b> és <b>Komponensek</b>: <i>K</i> sin <i>φ</i> = eredő (befelé), <i>K</i> cos <i>φ</i> = <i>m g</i>.</p><p><b>Összegzés szóban:</b> kúpinga, repülő, döntött pálya – egy függőleges és egy ferde erő, tg <i>φ</i> = <i>v</i>²/(<i>g r</i>). <b>Házi:</b> KG2 6–10. a weboldalon, bónusz 11–16. (új: forgó csonkakúp), otthoni mérések.</p>`}

 ],
 rajz:{
  osszefoglalo(el){let h='';
   h+=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${C.ink}" stroke-width="2.6" filter="url(#ink)"/><circle cx="${cx}" cy="${cy}" r="5" fill="${C.ink}"/>`;
   h+=ln(cx,cy,cx+R,cy,C.len,2.4)+Q(cx+R/2,cy+32,'r',C.len,{s:28});
   h+=ln(cx,cy,Px,Py,C.ink2,1.6,'6 6')+`<path d="${iv(cx,cy,44,0,40)}" fill="none" stroke="${C.ang}" stroke-width="3"/>`+Q(cx+58,cy-12,'Δα',C.ang,{s:24,a:'start'});
   h+=`<path d="${iv(cx,cy,R,0,40)}" fill="none" stroke="${C.len}" stroke-width="7" opacity=".7"/>`+Q(cx+R+16,cy-52,'Δi',C.len,{s:26,a:'start'});
   const vx=-Math.sin(ph),vy=-Math.cos(ph);h+=ar(Px,Py,Px+vx*130,Py+vy*130,C.v,5)+Q(Px+vx*130-10,Py+vy*130-6,'v',C.v,{s:30,a:'end'});
   h+=ar(Px,Py,Px-Math.cos(ph)*95,Py+Math.sin(ph)*95,C.a,5)+Q(Px-Math.cos(ph)*95+6,Py+Math.sin(ph)*95+34,'a_{cp}',C.a,{s:28});
   h+=alak(kp(Px,Py,13),C.rosf)+Q(Px+18,Py-14,'m',C.ink,{s:26,a:'start'});
   h+=T(1472,700,'Összefoglaló ábra · Körmozgás',{s:18,a:'end',c:C.ink2,w:700});
   el.innerHTML=`<svg viewBox="0 0 1472 790" xmlns="http://www.w3.org/2000/svg">${DEFS}${h}</svg>`;}
 }
});
})();
