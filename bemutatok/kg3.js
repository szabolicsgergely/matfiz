/* KG3 – A gravitációs erő (fizika 11, IV. Körmozgás és gravitáció, 2026.12.15., 44–45. óra)
   A diák szövege, a jegyzetek és a szimulációk kezdőadatai. A motor: bemutato.html, a szimulációk: assets/szim/gravitacio.js.
   Rugalmas terv: 5 feladat; ha csak 3 jön össze, az is rendben van – a többi a feladatlapon marad. */
(function(){
const m=s=>`<span class="m" data-m="${s}"></span>`;
const torveny=`<div class="cols half" style="align-items:center">
 <div><p class="kicker">Új összefüggés</p><h2>Newton gravitációs törvénye</h2>
  <div class="eq">${m('F=γ\\f{m_1·m_2}{r^2}')}</div>
  <div class="big frag"><p>Bármely két test vonzza egymást; az erő a tömegek szorzatával egyenesen, a középpontjaik távolságának négyzetével fordítottan arányos.</p></div>
  <div class="big frag"><p><b>γ = ?</b> Newton nem tudta megmérni. → Cavendish, 1798: ${m('γ=6,67·10^{−11}\\f{N·m^2}{kg^2}')}</p></div></div>
 <div class="abr" data-rajz="ketgolyo"></div></div>`;

BEMUTATO({
 id:'kg3',
 cim:'KG3 · A gravitációs erő',
 modulok:['gravitacio','vonatkoztatas','erotorveny'],
 diak:[
 /* 0 */ {fej:'Plickers · 3. kérdés',tipus:'szim',szim:'plato',cfg:{v:72,mu:.4},lista:'Láda a platón (Plickers 3.)',
  jegyzet:`<p><b>0–8′ Plickers</b> (a Plickers saját vetítésével, 3 kérdés): 1) jojó függőleges körben, állandó sebességgel – hol a legnagyobb a kötélerő? → <b>B, a legalsó ponton</b> (ott <i>K</i> = <i>mg</i> + <i>mv</i>²/<i>r</i>) · 2) kétszeres sebesség ugyanabban a kanyarban → <b>D, négyszeres</b> erő (<i>F</i> ∼ <i>v</i>²) · 3) a platós autó balra kanyarodik, a láda megcsúszik – merre mozdul a földről nézve? → <b>C, egyenesen halad tovább</b>, az autó „kifordul alóla”.</p>\n  <p><b>A 3. kérdés után ez a szimuláció</b> (72 km/h, μ = 0,4: a láda megcsúszik). Előbb <b>a földről</b>: a láda közel egyenesen halad tovább, a súrlódás nem elég a körpályához. Aztán <b>a platóról</b>: innen nézve „kifelé lökődik” – ez a B válasz tévképzete; ehhez a forgó rendszerben a tehetetlenségi (centrifugális) erőt kellene bevezetni. Feladatmegoldáskor a földnél maradunk.</p>`},
 /* 1 */ {fej:'1. feladat',tipus:'feladat',kicker:'1. feladat',cim:'Newton almája és a Hold',szim:'holdalma',cfg:{rR:60.3,T:27.3},
  szoveg:'<p>A Hold 384 000 km sugarú pályán 27,3 nap alatt kerüli meg a Földet. A Föld sugara 6370 km.</p>',kerdes:'Mekkora a Hold gyorsulása? Igazolja, hogy a vonzás a távolság négyzetével csökken?',
  jegyzet:`<p><b>8–18′ Bevezetés.</b> „Ugyanaz az erő ejti le az almát, mint ami a Holdat pályán tartja?” <i>a</i> = 4π²<i>r</i>/<i>T</i>² = <b>2,72·10⁻³ m/s²</b>; <i>g</i>/<i>a</i> ≈ <b>3600</b>; <i>r</i>/<i>R</i> = 60,3, 60,3² ≈ 3630 → <b>igen, 1/r².</b> A Hold 1 s alatt 1,36 mm-t „esik” a Föld felé – az alma 4,9 m-t.</p>
  <p><b>Szimuláció:</b> a pályasugár csúszkájával a két oszlop csak 60 R körül egyezik (a <i>T</i>-t is változtatva Kepler-gondolat – a KG4-ben jön).</p>`},
 /* 2 */ {fej:'Új összefüggés',lista:'F = γ m₁m₂/r²',html:torveny,
  jegyzet:`<p>A táblán: az erő arányos mindkét tömeggel (az alma és a Hold tömege kiesik a gyorsulásból!) és 1/r²-tel → <i>F</i> = γ·<i>m</i>₁<i>m</i>₂/<i>r</i>². Kölcsönhatás: a két erő egyenlő nagyságú, ellentétes (Newton III.). <b>Tovább →</b> „Mekkora γ?” – Newton nem tudta, mert két ismert tömegű test vonzását kellett volna megmérni.</p>`},
 /* 3 */ {fej:'Kísérlet',tipus:'video',youtube:'Mcg2h--JDv4',cim:'Cavendish-kísérlet házilag (gyorsított felvétel)',lista:'Cavendish – videó',
  jegyzet:`<p><b>18–22′.</b> Egy házi építésű torziós inga gyorsított felvétele (a teljes videó kb. 15 perc – elég egy részlet, ahol a gömbök áthelyezése után a rúd elfordul). Kérdés: „Miért kell ilyen hosszú ideig várni?” (nagyon kicsi az erő, lassú a lengés).</p>`},
 /* 4 */ {fej:'Kísérlet',tipus:'szim',szim:'torzio',cfg:{M:158,d:23},lista:'Torziós inga – szimuláció',
  jegyzet:`<p><b>22–26′.</b> Körbeállják a szertári Leybold-ingát (huzal, tükör, kis és nagy gömbök) – mérni nem fogunk vele, a mérést ez a szimuláció mutatja (tükör, fénymutató, a nagy gömbök átfordítása).</p>
  <p>Kezelés: <b>Indítás</b> → a rúd lassan elfordul a gömbök felé, és lengeni kezd (1 perc = 1 s). <b>Gömbök átfordítása</b> → az egyensúlyi helyzet a másik oldalra kerül; a két szélső helyzet különbsége a mért mennyiség. A fényfolt mutatja, miért kell a tükör: a rúd csak 0,06°-ot fordul.</p>`},
 /* 5 */ {fej:'2. feladat',tipus:'feladat',kicker:'2. feladat',cim:'Cavendish torziós ingája',szim:'torzio',cfg:{M:158,d:23},
  szoveg:'<p>Egy 0,73 kg-os kis ólomgolyó és egy 158 kg-os nagy ólomgömb középpontja 23 cm-re van egymástól.</p>',kerdes:'Mekkora erővel vonzzák egymást? Kimutatható 0,1 mg pontosságú mérleggel?',
  jegyzet:`<p><b>26–30′.</b> <i>F</i> = γ·0,73·158/0,23² = <b>1,45·10⁻⁷ N</b>; a kis golyó súlyának 2·10⁻⁸ része. 0,1 mg súlya 9,8·10⁻⁷ N &gt; <i>F</i> → <b>NEM mutatható ki</b> (kb. 15 μg-nak felel meg). Ezért kell a torziós inga. (Bónusz: 11. feladat – a fényfolt elmozdulása 6 m-en ≈ 1,2 cm.)</p>`},
 /* 5b */ {fej:'Összefoglalás',tipus:'szim',szim:'erotorveny',cfg:{mod:'ket',r:3,m:1},lista:'A gravitációs erőtörvény',
  jegyzet:`<p><b>30–36′. A gravitációs erőtörvény – összefoglaló szimuláció.</b> <b>Két test:</b> a Föld és a Hold – a két erő egyenlő nagyságú, ellentétes (Newton III.), pedig a tömegük 81-szeres arányú. A távolság csúszkáját 3 R-ről 6 R-re húzva: a nyíl és a grafikon pontja a <b>negyedére</b> csökken. Kérdés előtte: „Hányszorosára változik az erő, ha kétszer olyan messze visszük?”</p>\n  <p><b>Erőtér:</b> centrális tér, a nyilak hossza arányos a térerősséggel, a zöld szaggatott körök egyenlő energialépcsőket jelölnek (kifelé egyre ritkábbak). <b>Ugrás a felszínre:</b> a nagyítással a látómező néhány km-re szűkül – a nyilak párhuzamosak és egyformák, a szintvonalak egyenlő közűek: <b>a felszín közelében a tér homogén</b>, ezért számolhattunk eddig állandó <i>g</i>-vel és <i>mgh</i>-val.</p>`},
 /* 6 */ {fej:'3. feladat',tipus:'feladat',kicker:'3. feladat',cim:'Megmérjük a Földet',szim:'fold',cfg:{g:9.81,R:6370},
  szoveg:'<p>A felszínen g = 9,81 m/s², a Föld sugara 6370 km, γ = 6,67·10⁻¹¹ N·m²/kg². A felszíni kőzetek sűrűsége kb. 2700 kg/m³.</p>',kerdes:'Mekkora a Föld tömege és átlagsűrűsége? Lehet a belseje is kőzet?',
  jegyzet:`<p><b>36–46′.</b> <i>mg</i> = γ<i>mM</i>/<i>R</i>² ⇒ <i>M</i> = <i>gR</i>²/γ = <b>5,97·10²⁴ kg</b>; <i>V</i> = 1,08·10²¹ m³ ⇒ <i>ρ</i> ≈ <b>5510 kg/m³</b> ≈ a kőzetek kétszerese → <b>NEM, sűrűbb (vas) mag kell.</b> Cavendish: „a Föld lemérése”.</p>`},
 /* 7 */ {fej:'4. feladat',tipus:'feladat',kicker:'4. feladat',cim:'A Nemzetközi Űrállomás',szim:'muhold',cfg:{h:420},
  szoveg:'<p>Az ISS 420 km magasan, körpályán kering a Föld körül.</p>',kerdes:'Mekkora a sebessége és a keringési ideje? Elhaladhat kétszer felettünk egy 3 órás este alatt?',
  jegyzet:`<p><b>46–62′ (ha belefér).</b> A centripetális erőt a gravitáció adja: <i>mv</i>²/<i>r</i> = γ<i>mM</i>/<i>r</i>² ⇒ <i>v</i> = √(γ<i>M</i>/<i>r</i>) = <b>7,66 km/s</b> (<i>r</i> = 6790 km; a műhold tömege kiesik!). <i>T</i> = 2π<i>r</i>/<i>v</i> ≈ <b>92,9 perc</b>, naponta 15,5 kör; 3 óra alatt 1,9 kör → <b>IGEN.</b></p><p>Szimuláció: GPS és geostacionárius gomb – a geostacionárius műhold együtt fordul Budapesttel (KG4 előkészítése).</p>`},
 /* 8 */ {fej:'5. feladat',tipus:'feladat',kicker:'5. feladat · ha belefér',cim:'A Föld–Hold semleges pont',szim:'semleges',cfg:{x:192},
  szoveg:'<p>Egy űrhajó a Föld és a Hold középpontját összekötő egyenesen halad (a Föld–Hold távolság 384 000 km, a Hold tömege 7,35·10²² kg).</p>',kerdes:'Hol egyenlő a két vonzás? Az út felénél már a Hold felé gyorsult az Apollo?',
  jegyzet:`<p><b>62–74′ (ha belefér).</b> γ<i>M</i><sub>F</sub>/<i>x</i>² = γ<i>M</i><sub>H</sub>/(<i>D</i>−<i>x</i>)² ⇒ (<i>D</i>−<i>x</i>)/<i>x</i> = √(<i>M</i><sub>H</sub>/<i>M</i><sub>F</sub>) = 1/9,01 ⇒ <i>x</i> ≈ <b>346 000 km</b>, az út 90%-a → <b>NEM</b>, a felénél a Föld vonzása még 81-szeres.</p><p>A szimuláció görbéje a térerősség előjeles eredője (logaritmikus skálán).</p>`},
 /* 9 */ {fej:'Kitekintés',tipus:'szim',szim:'newton',cfg:{v:6},lista:'Newton ágyúja',
  jegyzet:`<p><b>74–78′ (ha belefér).</b> „Mi történik, ha egyre gyorsabban lövünk vízszintesen?” 6 km/s → becsapódik; 7,73 km/s (300 km magasan) → körpálya; nagyobb → ellipszis; √2-szeres → elhagyja a Földet. A műhold „körbeesik” a Föld körül. (Kozmikus sebességek: KG5.)</p><p><b>78–80′ Házi:</b> a feladatlap hátralévő feladatai (1–10. kötelező, 11–15. ★ bónusz), a weboldalon a KG3 lecke.</p>`}
 ],
 rajz:{
  ketgolyo(el){let h='';const y=240,x1=210,x2=700;
   h+=alak(kp(x1,y,110),C.vf)+alak(kp(x2,y,70),C.rosf);
   h+=Q(x1-22,y+12,'m_1',C.ink,{s:44})+Q(x2-26,y+12,'m_2',C.ink,{s:40});
   h+=ar(x1+110,y,x1+260,y,C.a,7)+Q(x1+250,y-26,'F',C.a,{s:40,a:'end'})+ar(x2-70,y,x2-220,y,C.a,7)+Q(x2-210,y-26,'F',C.a,{s:40,a:'start'});
   h+=ln(x1,y+170,x2,y+170,C.len,3)+ln(x1,y+150,x1,y+190,C.len,3)+ln(x2,y+150,x2,y+190,C.len,3)+Q((x1+x2)/2,y+225,'r',C.len,{s:40});
   el.innerHTML=`<svg viewBox="0 0 900 500" xmlns="http://www.w3.org/2000/svg">${DEFS}${h}</svg>`;}
 }
});
})();
