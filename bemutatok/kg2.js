/* KG2 – A centripetális erő (fizika 11, IV. Körmozgás és gravitáció, 2026.12.10., 42–43. óra)
   A diák szövege, a jegyzetek és a szimulációk kezdőadatai. A motor: bemutato.html, a szimulációk: assets/szim/. */
BEMUTATO({
 id:'kg2',
 cim:'KG2 · A centripetális erő',
 modulok:['vkor','kanyar','rotor','kupinga','repulo','dontott','vonatkoztatas'],
 diak:[
 /* 1 */ {fej:'Ismétlés és pótlás',tipus:'szim',szim:'vkor',cfg:{r:2,v:2,fix:'r'},lista:'v-kör: a = v²/r',
  jegyzet:`<p><b>5–8′.</b> „Múlt órán Δv-szerkesztéssel láttuk, hogy a gyorsulás a középpont felé mutat. De mekkora?”</p>
  <p>1. Bal oldal: a test az <i>r</i> sugarú körön jár, a sebessége <i>v</i> = <i>r</i>·<i>ω</i> (ezt már tudjuk).<br>
  2. <b>„v átvitele”</b>: a sebességvektort közös kezdőpontba toljuk. → <b>v-kör</b> gomb: a végpontja egy <i>v</i> sugarú körön jár, <b>ugyanazzal az ω-val</b>.<br>
  3. Kérdés: „Mi a sebességvektor végpontjának a sebessége?” → a gyorsulás! A „szabály” ugyanaz: <i>a</i> = <i>v</i>·<i>ω</i>.<br>
  4. <b>„a visszavitele”</b>: a v-kör érintője visszatolva a pályára a középpont felé mutat.</p>
  <p><b>Levezetés a táblán:</b> <i>a</i> = <i>v</i>·<i>ω</i>, és <i>ω</i> = <i>v</i>/<i>r</i> ⇒ <i>a</i><sub>cp</sub> = <i>v</i>²/<i>r</i> = <i>r</i>·<i>ω</i>² = 4π²<i>r</i>/<i>T</i>². Melyik alakot mikor? (<i>v</i> adott → <i>v</i>²/<i>r</i>; fordulatszám vagy <i>T</i> adott → <i>rω</i>² vagy 4π²<i>r</i>/<i>T</i>²)</p>
  <p><b>Plickers (3 kérdés, a táblán / kártyákkal):</b> <i>r</i> kétszeresére nő, és<br>
  1) <i>v</i> állandó → <i>a</i> a felére csökken (helyes: A; tipikus hiba: <i>rω</i>²-tel kétszeres – de akkor <i>ω</i> is változik!)<br>
  2) <i>ω</i> állandó → <i>a</i> kétszeres (C) · 3) <i>T</i> állandó → ugyanaz, kétszeres (C) – csapda: aki a 2.-ra és a 3.-ra mást mondott, miért?</p>
  <p><b>A szimulációval ellenőrizd:</b> „Állandó: v” mellett húzd az <i>r</i>-t kétszeresére – <i>a</i> a felére esik; „Állandó: r”-nél <i>v</i> duplázása → <i>a</i> négyszeres.</p>`},
 /* 2 */ {fej:'Kísérlet',lista:'A pörgettyű',html:`<div class="cols"><div><p class="kicker">Kísérlet</p><h2>A pörgettyű</h2>
   <div class="big"><p>Egy csövön átvezetett zsinór egyik végén kis test kering, a másik végén csavaralátétek lógnak.</p><p class="q">Mi tartja körpályán a kis testet?</p>
   <p class="frag">Mi történik, ha több alátétet akasztunk rá – és ugyanolyan gyorsan pörgetjük?</p></div></div>
   <div><div class="lap" data-rajz="porgettyu"></div><p class="cap">A zsinórerő (K) végig a cső felé, a kör középpontja felé húzza a testet.</p></div></div>`,
  jegyzet:`<p><b>7′.</b> Bemutatás: pörgesd egyenletesen. Kérdések: Mi tartja körpályán? (a zsinór; a zsinórerő = az alátétek súlya, mert azok nyugalomban lógnak) · Mi történik, ha elengedem a zsinórt? (érintő irányban elrepül) · Több alátét, ugyanolyan gyors pörgetés → a sugár csökken; ugyanakkora sugárhoz gyorsabban kell pörgetni.</p><p>→ Kell egy középpont felé mutató erő: ez a centripetális erő.</p>`},
 /* 3 */ {fej:'Új fogalom',lista:'A centripetális erő',html:`<p class="kicker">Definíció</p><h2>A centripetális erő</h2>
   <p class="lep">Newton II. törvénye: <span class="m" data-m="ΣF=m·a"></span></p>
   <p class="lep frag">Egyenletes körmozgásnál a gyorsulás a középpont felé mutat, nagysága <span class="m" data-m="a_{cp}=\\f{v^2}{r}"></span></p>
   <p class="eq kozep frag"><span class="kiemel"><span class="m" data-m="F_{cp}=m·\\f{v^2}{r}=m·r·ω^2=m·\\f{4π^2r}{T^2}"></span></span></p>
   <div class="box frag" style="margin-top:24px"><p class="lep" style="margin:0"><b>A centripetális erő nem egy újabb erő!</b> Mindig a testre ható valódi erők (kötélerő, súrlódás, nyomóerő, nehézségi erő …) <b>eredője</b>, amely a kör középpontja felé mutat. Az erőábrára <u>nem</u> rajzoljuk be külön.</p></div>`,
  jegyzet:`<p>A legfontosabb dia. Hangsúlyozd: <i>F</i><sub>cp</sub> = a középpont felé mutató <b>eredő</b>. Kérdés a pörgettyűre: „Melyik erő a centripetális erő?” (a zsinórerő). Előre: a feladatokban mindig megkérdezzük, melyik valódi erő (vagy erők eredője) adja.</p>`},
 /* 4 */ {fej:'Mérés',lista:'A pörgettyű: mérés',html:`<p class="kicker">Ellenőrizzük méréssel!</p><h2>Valóban <span class="m" data-m="m·\\f{4π^2L}{T^2}=M·g"></span> ?</h2>
   <div class="cols half" data-rajz="meres"><div><table class="mer"><tr><th>Mért adat</th><th>Érték</th></tr>
    <tr><td>a kis test tömege <span class="m" data-m="m"></span> (g)</td><td><input data-k="m" value="20"></td></tr>
    <tr><td>az alátétek tömege <span class="m" data-m="M"></span> (g)</td><td><input data-k="M" value="50"></td></tr>
    <tr><td>zsinórhossz a cső tetejétől <span class="m" data-m="L"></span> (cm)</td><td><input data-k="L" value="50"></td></tr>
    <tr><td>10 kör ideje <span class="m" data-m="t_{10}"></span> (s)</td><td><input data-k="t" value="9"></td></tr></table>
    <p class="lap" style="font:16px Arimo,Arial,sans-serif;padding:8px 12px;margin-top:12px;border-width:1px">A beírt értékek csak minták – a mért értékeket írd be!</p></div>
    <div class="box" data-eredmeny style="font-size:32px;line-height:1.6"></div></div>`,
  jegyzet:`<p><b>8′.</b> Két diák mér: egyikük pörget (egyenletesen, a zsinóron jelölt pontot – pl. csipesszel – a cső alatt közel állandó helyen tartva), a másik 10 kört stopperrel mér. Írd be: <i>m</i>, <i>M</i>, <i>L</i>, <i>t</i><sub>10</sub> → <i>T</i> = <i>t</i><sub>10</sub>/10. Számolt <i>F</i><sub>cp</sub> = <i>m</i>·4π²<i>L</i>/<i>T</i>²; mért: <i>M</i>·<i>g</i>.</p>
  <p><b>Miért L és nem a kör sugara?</b> A ferde zsinór ereje <i>K</i>; vízszintes összetevője <i>K</i>·sin <i>φ</i> = <i>m</i>·<i>ω</i>²·<i>L</i>·sin <i>φ</i> ⇒ <i>K</i> = <i>m</i>·<i>ω</i>²·<i>L</i> – a sin <i>φ</i> kiesik! Eltérés: súrlódás a cső szélén, nem egyenletes pörgetés, a <i>T</i> mérési hibája (reakcióidő). A mérőlap: KG_2_porgettyu_meroLap.</p>`},
 /* 5 */ {fej:'1. feladat · Órán',tipus:'feladat',kicker:'1. feladat',cim:'Esős kanyar',szim:'kanyar',cfg:{v:54,r:50,mu:.3},
  szoveg:'<p>Egy autó 54 km/h-val érkezik egy 50 m sugarú, vízszintes kanyarba. Esős úton a gumi és az aszfalt közti tapadási súrlódási együttható μ = 0,3.</p>',kerdes:'Elég ez ahhoz, hogy az autó ne csússzon ki a kanyarból?',
  jegyzet:`<p><b>10′.</b> Először csak a szöveg: „Melyik erő tartja körpályán az autót?” (a tapadási súrlódás – ez a centripetális erő). Szükséges: <i>m v</i>²/<i>r</i> ≤ <i>μ m g</i> ⇒ <i>μ</i><sub>kell</sub> = <i>v</i>²/(<i>g r</i>) = 15²/(10·50) = <b>0,45 &gt; 0,3 → NEM elég, kicsúszik.</b> <i>v</i><sub>max</sub> = √(<i>μ g r</i>) = √150 ≈ 12,2 m/s ≈ <b>44 km/h</b>. A tömeg kiesik.</p>
  <p><b>Tovább → szimuláció:</b> Indítás ▶: 54 km/h-val az autó nagyobb ívre sodródik (szaggatott). Állítsd 44 km/h-ra, vagy <i>μ</i> = 0,5-re (száraz út). A weboldalon ugyanez a szimuláció van (1. feladat).</p>`},
 /* 6 */ {fej:'Kitérő: vonatkoztatási rendszerek',tipus:'szim',szim:'busz',cfg:{a:4},lista:'Fékező busz',
  alatta:'Gyorsuló rendszerben Newton törvényei csak akkor „működnek”, ha minden testre egy <b>tehetetlenségi erőt</b> is felveszünk: <span class="m" data-m="F_{teh}=−m·a_{rendszer}"></span> – ennek nincs okozója, nincs ellenereje.',
  jegyzet:`<p><b>4′.</b> Indítás ▶ <b>a földön állva</b>: a táska tovább halad (tehetetlenség), a busz fékez alatta, majd a fal megállítja (<i>F</i><sub>fal</sub>). Kapcsold be az <b>Erők</b>-et: vízszintesen csak a fal hat rá.</p>
  <p>Ugyanez <b>a buszban ülve</b>: a táska előre „gyorsul”, pedig nem hat rá vízszintes erő – kell egy tehetetlenségi erő (<i>F</i><sub>teh</sub>, szaggatott). Kérdés: „Ki fejti ki?” (senki). → A szöveg (Tovább).</p>`},
 /* 7 */ {fej:'Kitérő: vonatkoztatási rendszerek',tipus:'szim',szim:'plato',cfg:{v:36,mu:.4},cim:'Láda a platón, kanyarban – centripetális vagy centrifugális?',lista:'Láda a platón',
  jegyzet:`<p><b>5′.</b> <b>A földről</b>: a láda körpályán mozog → kell a középpont felé mutató erő = a tapadási súrlódás (<i>F</i><sub>s</sub>), ez a centripetális erő. <b>A platóról</b>: a láda áll → az erők eredője nulla → a súrlódást egy kifelé mutató erő egyensúlyozza: a <b>centrifugális erő</b> (tehetetlenségi erő, nagysága <i>m v</i>²/<i>r</i>).</p>
  <p>Állítsd a sebességet 72 km/h-ra: a szükséges <i>μ</i> = 1,0 &gt; 0,4 → a láda kicsúszik a plató széléig (földről: egyenesebb pályán megy; platóról: kifelé gyorsul). Mindkét leírás helyes, de NE keverjük! Feladatmegoldáskor maradjunk a földnél (inerciarendszer). (Bónusz: 12. feladat.)</p>`},
 /* 8 */ {fej:'A múlt órai rejtély',tipus:'szim',szim:'forgato',cfg:{w:10,L:.2},cim:'A golyós forgató – kétféle magyarázat',lista:'Golyós forgató',
  jegyzet:`<p><b>6′.</b> Felpörgetés ▶: a golyó csak egy küszöb fölött emelkedik fel. <b>A teremből</b>: csak <i>G</i> és <i>K</i> hat; körpályához az eredőjüknek vízszintesen befelé kell mutatnia (<i>F</i><sub>cp</sub>, szaggatott) ⇒ a zsinórnak ki kell lendülnie: <i>K</i> sin <i>φ</i> = <i>m ω</i>² <i>L</i> sin <i>φ</i> és <i>K</i> cos <i>φ</i> = <i>m g</i> ⇒ cos <i>φ</i> = <i>g</i>/(<i>ω</i>²<i>L</i>). Ha <i>ω</i>² &lt; <i>g</i>/<i>L</i>, a golyó lent marad.</p>
  <p><b>A forgóval együtt</b>: a golyó áll; <i>G</i> + <i>K</i> + <i>F</i><sub>cf</sub> = 0, ahol <i>F</i><sub>cf</sub> = <i>m ω</i>² <i>r</i> kifelé. Ugyanaz az eredmény. A forgás a képen 4× lassítva. Kapcsolat: 3. feladat (kúpinga).</p>`},
 /* 9 */ {fej:'2. feladat · Órán',tipus:'feladat',kicker:'2. feladat',cim:'Óriáscentrifuga (Rotor)',szim:'rotor',cfg:{n:40,mu:.2,r:2.5},
  szoveg:'<p>A vidámparki Rotor 5 m átmérőjű, függőleges tengelyű henger. Az utasok a falnak dőlnek, a henger forogni kezd, majd a padló lesüllyed. A ruha és a fal között μ = 0,2.</p>',kerdes:'A gépész 40 fordulat/perc fordulatszámot állít be. Fennmaradnak az utasok a falon?',
  jegyzet:`<p><b>8′.</b> Erők: <i>G</i> lefelé, <i>F</i><sub>ny</sub> (a fal nyomóereje) vízszintesen befelé = centripetális erő, <i>F</i><sub>t</sub> (tapadási súrlódás) felfelé. Feltétel: <i>m g</i> ≤ <i>μ F</i><sub>ny</sub> = <i>μ m r ω</i>² ⇒ <i>ω</i><sub>min</sub> = √(<i>g</i>/(<i>μ r</i>)) = √20 ≈ 4,47 1/s ⇒ <i>n</i><sub>min</sub> ≈ <b>42,7/perc &gt; 40/perc → NEM, lecsúsznak.</b> A tömeg kiesik. 43/percnél <i>F</i><sub>ny</sub>/<i>G</i> = 1/<i>μ</i> = 5.</p><p>Szimuláció: keresd meg a 43/percet; próbáld nagyobb átmérővel is.</p>`},
 /* 10 */ {fej:'3. feladat · Órán',tipus:'feladat',kicker:'3. feladat',cim:'Kúpinga a patak fölött',szim:'kupinga',cfg:{L:8,m:70,phi:48.6,Kmax:1200},
  szoveg:'<p>Egy fa ágához 8 m-es kötelet rögzítettek egy karabínerrel, amely legfeljebb 1,2 kN-t bír. Egy 70 kg-os diák kúpingaként kering a 12 m széles patak fölött; a kör átmérője éppen a patak szélessége.</p>',kerdes:'Bírja a karabíner?',
  jegyzet:`<p><b>8′.</b> <i>G</i> lefelé, <i>K</i> a kötél mentén; eredőjük vízszintes, a kör középpontja felé (= <i>F</i><sub>cp</sub>). sin <i>φ</i> = <i>r</i>/<i>L</i> = 6/8 ⇒ <i>φ</i> ≈ 48,6°. Függőlegesen: <i>K</i> cos <i>φ</i> = <i>m g</i> ⇒ <i>K</i> = 700/cos 48,6° ≈ <b>1058 N &lt; 1200 N → IGEN, bírja.</b> <i>v</i> = √(<i>g r</i> tg <i>φ</i>) ≈ 8,2 m/s. <i>φ</i><sub>max</sub>: cos <i>φ</i> = 700/1200 ⇒ 54,3°.</p><p>Szimuláció: keresd meg a legnagyobb szöget; mi van 90 kg-mal? Kapcsolat: golyós forgató.</p>`},
 /* 11 */ {fej:'4. feladat · Órán (ha nincs idő: otthon)',tipus:'feladat',kicker:'4. feladat · emelt érettségi, 2015. október alapján',cim:'Kanyarodó repülőgép',szim:'repulo',cfg:{v:300,p:30,m:200},
  szoveg:'<p>Egy 200 tonnás repülőgép 300 km/h sebességgel, 30°-os dőléssel vízszintes síkú kanyart ír le. A felhajtóerő a szárnyak síkjára merőleges (g = 9,8 m/s²).</p>',kerdes:'A gépnek legfeljebb 1,5 km sugarú íven kell befordulnia. Elég a 30°-os dőlés?',
  jegyzet:`<p><b>4–8′</b> (ha kevés az idő, csak a felállítás, a többi házi). <i>A</i> és <i>G</i> eredője vízszintes, befelé: tg <i>φ</i> = <i>v</i>²/(<i>g R</i>) ⇒ <i>R</i> = 83,3²/(9,8·0,577) ≈ <b>1227 m &lt; 1500 m → ELÉG.</b> <i>A</i> = <i>m g</i>/cos 30° ≈ 2,26·10⁶ N; <i>A</i>/<i>G</i> ≈ 1,15 &lt; 1,2. Hivatalos pontozás a weboldalon. Kapcsolat: kúpinga (a kötélerő helyett a felhajtóerő).</p>`},
 /* 12 */ {fej:'5. feladat · Órán',tipus:'feladat',kicker:'5. feladat',cim:'Döntött versenypálya',szim:'dontott',cfg:{r:200,alpha:30,v:100,mu:0,vmax:200},
  szoveg:'<p>Egy versenypálya íve 200 m sugarú, az út 30°-kal dől a kör középpontja felé. Jeges úton (súrlódás nélkül) egy autó 100 km/h-val halad.</p>',kerdes:'Megtartja a pályát? Ha nem, merre csúszik?',
  jegyzet:`<p><b>8′.</b> Súrlódás nélkül csak <i>G</i> és <i>F</i><sub>ny</sub>; eredőjük vízszintes, befelé ⇒ tg <i>α</i> = <i>v</i>²/(<i>g r</i>) ⇒ <i>v</i><sub>ideális</sub> = √(10·200·0,577) ≈ 34 m/s ≈ <b>122 km/h</b>. 100 km/h &lt; 122 km/h → <b>NEM, befelé (lefelé) csúszik.</b> Gyorsabban kifelé csúszna.</p><p>Szimuláció: keresd meg a 122 km/h-t; adj súrlódást (μ = 0,3), és nézd meg, milyen sávban marad a pályán.</p>`},
 /* 13 */ {fej:'Összegzés',lista:'Kúpinga · repülő · döntött pálya',html:`<p class="kicker">Mi a közös a három ábrában?</p><h2>Kúpinga · repülőgép · döntött pálya</h2><div class="lap" data-rajz="szintezis"></div>
   <p class="eq kozep frag"><span class="kiemel"><span class="m" data-m="tg φ=\\f{F_{cp}}{G}=\\f{v^2}{g·r}"></span></span></p>
   <p class="lep frag" style="text-align:center">Két erő, az eredőjük vízszintes és a középpont felé mutat – csak a „ferde” erő neve más: kötélerő, felhajtóerő, nyomóerő.</p>`,
  jegyzet:`<p><b>3′.</b> „Mi a közös?” Mindhárom: egy függőleges <i>G</i> és egy ferde erő; a ferde erő függőleges összetevője egyensúlyozza <i>G</i>-t, vízszintes összetevője a centripetális erő. Ezért mindháromra tg <i>φ</i> = <i>v</i>²/(<i>g r</i>). (A golyós forgató is ide tartozik.)</p>`},
 /* 14 */ {fej:'Házi feladat',lista:'Házi feladat',html:`<p class="kicker">Otthon</p><h2>Házi feladat és következő óra</h2><ul class="lista">
   <li><b>Kötelező:</b> KG2 6–10. feladat a weboldalon (matfiz · IV. Körmozgás · KG2).</li>
   <li><b>Bónusz ★:</b> 11–15. feladat (döntött kanyar súrlódással, platós autó, gyöngy a karikán, tölcsér, kerékpáros).</li>
   <li><b>Ha órán kimaradt:</b> 4. feladat (repülőgép) – a weboldalon az érettségi pontozásával.</li>
   <li><b>Otthoni mérés</b> (választható): <i>Érme a forgó tálcán</i> vagy <i>Kulcscsomó-kúpinga</i>; projekt: <i>A Jupiter holdjai</i>, <i>Gravitációs tölcsér</i>.</li>
   <li><b>Következő óra (12.15.):</b> a gravitációs erő és a gravitációs mező.</li></ul>`,
  jegyzet:`<p><b>2′.</b> A mérési feladatlapok a Teams/Classroom felületen; a telefonos gyorsulásmérős mérés is választható.</p>`}
 ],
 rajz:{
  porgettyu(el){let h='';
   h+=alak(rp(380,160,26,200),'#C6C7C1')+T(440,330,'cső',{a:'start',c:C.ink,w:700});
   h+=`<ellipse cx="393" cy="150" rx="300" ry="62" fill="none" stroke="${C.ink2}" stroke-width="2" stroke-dasharray="8 6"/>`;
   h+=ln(393,152,640,128,C.ink,2.2)+alak(kp(650,126,16),C.rosf)+Q(682,112,'m',C.ink,{a:'start'});
   h+=ar(640,128,520,140,C.F,5)+Q(560,170,'K',C.F)+ar(650,104,610,60,C.v,4)+Q(596,60,'v',C.v,{a:'end'});
   h+=ln(393,360,393,440,C.ink,2.2);[0,1,2,3,4].forEach(k=>{h+=alak(`M${373} ${444+k*12}h40v8h-40Z`,'#C6C7C1')});h+=T(430,480,'csavaralátétek: M',{a:'start',c:C.ink,w:700})+ar(393,510,393,560,C.G,5)+Q(405,555,'Mg',C.G,{a:'start'});
   h+=T(393,600,'K = M·g (az alátétek nyugalomban lógnak)',{c:C.ink2,i:1});
   el.innerHTML=svg(860,620,h);},
  meres(el){const out=el.querySelector('[data-eredmeny]'),P={};const sz=()=>{el.querySelectorAll('input[data-k]').forEach(i=>P[i.dataset.k]=parseFloat(String(i.value).replace(',','.')));
   const m=P.m/1000,Mm=P.M/1000,L=P.L/100,T_=P.t/10,g=9.81,Fcp=m*4*Math.PI*Math.PI*L/(T_*T_),Fm=Mm*g,elt=(Fcp-Fm)/Fm*100;
   if(![m,Mm,L,T_].every(x=>x>0)){out.innerHTML='<p>Írd be a mért értékeket!</p>';return}
   out.innerHTML=`<div><span class="m">${M('T=\\f{t_{10}}{10}')}</span> = <b>${hu(T_,3)} s</b></div><div><span class="m">${M('F_{cp}=m·\\f{4π^2L}{T^2}')}</span> = <b>${hu(Fcp,3)} N</b></div><div><span class="m">${M('M·g')}</span> = <b>${hu(Fm,3)} N</b></div><div style="margin-top:10px">eltérés: <b>${hu(elt,1)} %</b></div>`};
   el.querySelectorAll('input[data-k]').forEach(i=>i.oninput=sz);sz();},
  szintezis(el){let h='';const G=80,a=35*D;
   const panel=(x,cim,ferde,rajzol)=>{let s=T(x,40,cim,{c:C.ink,w:700,s:22})+rajzol(x);const cx=x,cy=230;s+=ar(cx,cy,cx,cy+G,C.G,5)+Q(cx+10,cy+G,'G',C.G,{a:'start'})+ar(cx,cy,cx-G*Math.tan(a),cy-G,C.F,5)+Q(cx-G*Math.tan(a)-8,cy-G,ferde,C.F,{a:'end'})+ar(cx,cy+40,cx-G*Math.tan(a),cy+40,C.a,4,'8 5')+Q(cx-G*Math.tan(a)/2,cy+72,'F_{cp}',C.a)+`<path d="${iv(cx,cy,60,90,90+35)}" fill="none" stroke="${C.ang}" stroke-width="2.5"/>`+Q(cx-24,cy-66,'φ',C.ang);return s};
   h+=panel(260,'kúpinga','K',x=>ln(x-80*Math.tan(a)*2.2,60,x,230,C.ink,2.5)+alak(kp(x,230,14),C.rosf));
   h+=panel(780,'repülőgép','A',x=>`<g transform="translate(${x} 230) rotate(-35)">`+alak('M-150 0L150 0L150 8L-150 8Z',C.vf)+`</g>`);
   h+=panel(1300,'döntött pálya','F_{ny}',x=>alak(pp([[x-200,330],[x+60,330],[x+60,330-260*Math.tan(a)]]),C.road)+`<g transform="translate(${x} 230) rotate(-35)">`+alak(rp(-36,-10,72,34),C.vf)+`</g>`);
   h+=ln(520,30,520,350,C.hair,2)+ln(1040,30,1040,350,C.hair,2);el.innerHTML=svg(1560,360,h);}
 }
});
