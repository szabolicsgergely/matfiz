/* KG3 – A gravitációs erő (fizika 11, IV. Körmozgás és gravitáció, 2026.12.15., 44–45. óra)
   2. változat (2026.12.14. este): az óra a gravitációs törvény felfedezésének útját járja:
   Plickers → a Hold-probléma (mg = m·a_cp hamis) → miért 1/r²? → γ: Cavendish → a törvény kimondása (Newton III.) → 2., 3. feladat → erőtér → 5., 6. feladat → összefoglaló ábra. (3. változat, 2026.12.14. késő este)
   Minden jegyzet végén a táblakép (2 m × 1,5 m): halványan a később felkerülő részek, sárga kerettel ami most kerül fel.
   A motor: bemutato.html; szimulációk: assets/szim/gravitacio.js, gravitacio3d.js, cavendish.js, erotorveny.js, vonatkoztatas.js. */
(function(){
const m=s=>`<span class="m" data-m="${s}"></span>`;
const fr=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const e=(t,mg)=>`<div class="e">${t}</div>`+(mg?`<div class="mg">${mg}</div>`:'');
/* ---- a táblakép: négy oszlop, régiók ---- */
const TR={
 a2:[1,1,24,60,`<h4>1. f. A Hold-probléma (Newton almája)</h4>
  ${e('<i>mg</i> = <i>m</i>·<i>a</i><sub>cp</sub> ?','feltevés: a Holdra is mg hat (a vonzás nem gyengül)')}
  ${e('<i>a</i><sub>cp</sub> = '+fr('4π²<i>r</i>','<i>T</i>²')+' = '+fr('4π²·3,84·10⁸ m','(2,36·10⁶ s)²'),'T = 27,3 nap = 2,36·10⁶ s')}
  ${e('<i>a</i><sub>cp</sub> = <span class="p">2,72·10⁻³ m/s²</span> ≠ 9,81 m/s²','<span class="p">hamis!</span> a gravitáció a távolsággal gyengül')}
  ${e(fr('<i>g</i>','<i>a</i><sub>cp</sub>')+' ≈ 3600 = 60²   és   '+fr('<i>r</i>','<i>R</i>')+' = 60,3','60-szor messzebb → 3600-szor gyengébb')}
  ${e('<span class="kiem"><i>F</i> ∼ '+fr('<i>m</i>','<i>r</i>²')+'</span>','minden test ugyanúgy esik → F ∼ m')}`],
 a1:[1,62,24,37,`<h4>Miért éppen 1/r²?</h4>
  ${e('<i>A</i> = 4π<i>r</i>²','gömbfelület: 2-szer messzebb → 4-szer nagyobb')}
  ${e('<i>F</i> ∼ '+fr('1','<i>r</i>²'),'ugyanannyi „erővonal” r²-szer nagyobb felületen (síkban 1/r volna)')}`],
 b1:[26,1,24,19,`<h4>2. Az arányossági tényező: γ</h4>
  ${e('<i>D</i>·φ = <i>F</i>·<i>L</i>','nyugalomban: a szál nyomatéka = a vonzóerők nyomatéka')}
  ${e('<i>D</i> = '+fr('4π²<i>I</i>','<i>T</i>²'),'D a lengésidőből → F → γ = 6,67·10⁻¹¹ N·m²/kg²')}`],
 c1:[26,21,24,30,`<h4>Newton gravitációs törvénye</h4>
  ${e('<i>F</i><sub>Föld→alma</sub> = <i>F</i><sub>alma→Föld</sub>','Newton III.: F ∼ m és F ∼ M')}
  ${e('<span class="kiem"><i>F</i> = γ·'+fr('<i>m</i>₁·<i>m</i>₂','<i>r</i>²')+'</span>','bármely két test vonzza egymást')}
  ${e('γ = 6,67·10⁻¹¹ '+fr('N·m²','kg²'),'Cavendish, 1798')}`],
 b2:[26,52,24,47,`<h4>2. f. Cavendish golyói</h4>
  ${e('<i>F</i> = 6,67·10⁻¹¹·'+fr('0,73·158','0,23²')+' N','m₁ = 0,73 kg, m₂ = 158 kg, r = 0,23 m')}
  ${e('<i>F</i> = <span class="p">1,45·10⁻⁷ N</span>')}
  ${e('<i>G</i><sub>0,1 mg</sub> = 10⁻⁷ kg·9,81 = 9,8·10⁻⁷ N','a mérleg pontossága erőben')}
  ${e('<i>F</i> &lt; 9,8·10⁻⁷ N → <span class="p">nem mutatható ki</span>','ezért kell a torziós inga')}`],
 b3:[51,1,24,36,`<h4>3. f. Megmérjük a Földet</h4>
  ${e('<i>mg</i> = γ'+fr('<i>m</i>·<i>M</i>','<i>R</i>²')+' ⇒ <i>M</i> = '+fr('<i>gR</i>²','γ'),'a felszínen a gravitációs erő = a nehézségi erő')}
  ${e('<i>M</i> = '+fr('9,81·(6,37·10⁶)²','6,67·10⁻¹¹')+' = <span class="p">5,97·10²⁴ kg</span>')}
  ${e('ρ = '+fr('<i>M</i>','⁴⁄₃π<i>R</i>³')+' = <span class="p">5510 kg/m³</span>','az átlagsűrűség')}
  ${e('5510 &gt; 2700 → belül sűrűbb (vas)mag','a döntés: nem lehet végig kőzet')}`],
 c2:[51,39,24,26,`<h4>4. A gravitációs erőtér</h4>
  ${e('<i>g</i>(<i>r</i>) = '+fr('<i>F</i>','<i>m</i>')+' = γ'+fr('<i>M</i>','<i>r</i>²'),'gravitációs térerősség: az egységnyi tömegre jutó erő [N/kg]')}
  ${e('<i>g</i>(<i>r</i>) = <i>g</i>·('+fr('<i>R</i>','<i>r</i>')+')²','a felszíni g-ből: centrális tér')}
  ${e('a felszín közelében: <i>g</i> ≈ állandó','helyileg homogén tér – ezért számolhattunk eddig mg-vel')}`],
 d1:[76,1,23,32,`<h4>5. f. Föld–Hold semleges pont</h4>
  ${e('γ'+fr('<i>M</i><sub>F</sub>','<i>x</i>²')+' = γ'+fr('<i>M</i><sub>H</sub>','(<i>D</i>−<i>x</i>)²'),'a két vonzás egyenlő (m kiesik)')}
  ${e(fr('<i>D</i>−<i>x</i>','<i>x</i>')+' = √'+fr('<i>M</i><sub>H</sub>','<i>M</i><sub>F</sub>')+' = '+fr('1','9'),'gyököt vonunk')}
  ${e('<i>x</i> = 0,9·<i>D</i> ≈ <span class="p">346 000 km</span>','az út 90%-ánál')}
  ${e('félúton a Föld vonzása 81-szeres → <span class="p">nem</span>')}`],
 d2:[76,34,23,29,`<h4>6. f. Az ember és a tankönyv</h4>
  ${e('<i>F</i> = 6,67·10⁻¹¹·'+fr('70·1,2','0,15²')+' N','m₁ = 70 kg, m₂ = 1,2 kg, r = 0,15 m')}
  ${e('<i>F</i> = <span class="p">2,5·10⁻⁷ N</span> ≪ 10⁻³ N','kb. 4000-szer kisebb az érzékelési küszöbnél')}
  ${e('<span class="p">nem érezhető</span> – a könyv súlya 11,8 N','γ nagyon kicsi: csak óriási tömegnél jelentős')}`],
 d3:[51,66,48,33,`<h4>Összefoglalás: F<sub>cp</sub>, g és a gravitációs erő</h4>
  <div style="display:flex;gap:1.2em">
  <div>${e('felszínen: <i>mg</i> = γ'+fr('<i>m</i>·<i>M</i>','<i>R</i>²')+' ⇒ <i>g</i> = γ'+fr('<i>M</i>','<i>R</i>²'),'a nehézségi erő a gravitációs erő; a test tömege kiesik')}</div>
  <div>${e('körpályán: <i>m</i>'+fr('<i>v</i>²','<i>r</i>')+' = γ'+fr('<i>m</i>·<i>M</i>','<i>r</i>²')+' ⇒ <i>a</i><sub>cp</sub> = γ'+fr('<i>M</i>','<i>r</i>²'),'a centripetális erőt a gravitáció adja (Hold, műholdak)')}</div></div>
  ${e('<span class="kiem"><i>g</i>(<i>r</i>) = γ'+fr('<i>M</i>','<i>r</i>²')+' = <i>g</i>·('+fr('<i>R</i>','<i>r</i>')+')²</span>','a pályán a térerősség = a centripetális gyorsulás (1. feladat)')}`]
};
const SOR=['a2','a1','b1','c1','b2','b3','c2','d1','d2','d3'];
const tabla=(...most)=>{const utolso=Math.max(...most.map(k=>SOR.indexOf(k)));return `<p class="tabla-cim">Táblakép – ami most kerül fel:</p>`+most.map(k=>`<div class="tabla-nagy">${TR[k][4]}</div>`).join('')+`<p class="tabla-cim">A teljes tábla (2 m × 1,5 m) · sárga keret: most · halvány: később</p><div class="tabla">`+
 SOR.map((k,i)=>{const [x,y,w,hh,h]=TR[k];return `<div class="tr ${most.includes(k)?'most':i<=utolso?'kesz':''}" style="left:${x}%;top:${y}%;width:${w}%;height:${hh}%">${h}</div>`;}).join('')+`</div>`;};

const torveny=`<div class="cols half" style="align-items:center">
 <div><p class="kicker">Newton gravitációs törvénye</p>
  <div class="big"><p>A Föld vonzza az almát: ${m('F∼m')}</p></div>
  <div class="big frag"><p>Az alma ugyanakkora erővel vonzza a Földet (Newton III.): ${m('F∼M')} is.</p></div>
  <div class="eq frag">${m('F=γ\\f{m·M}{r^2}')}</div>
  <div class="big frag"><p>Bármely két test vonzza egymást.</p><p>${m('γ=6,67·10^{−11} \\f{N·m^2}{kg^2}')} (Cavendish, 1798)</p></div></div>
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
 /* 0 */ {fej:'Plickers · 3. kérdés',tipus:'szim',szim:'plato',cfg:{v:72,mu:.4},lista:'Láda a platón (Plickers 3.)',
  jegyzet:`<p><b>0–8′ Plickers</b> (a Plickers saját vetítésével, 3 kérdés): 1) jojó függőleges körben, állandó sebességgel – hol a legnagyobb a kötélerő? → <b>B, a legalsó ponton</b> (ott <i>K</i> = <i>mg</i> + <i>mv</i>²/<i>r</i>) · 2) kétszeres sebesség ugyanabban a kanyarban → <b>D, négyszeres</b> erő (<i>F</i> ∼ <i>v</i>²) · 3) a platós autó balra kanyarodik, a láda megcsúszik – merre mozdul a földről nézve? → <b>C, egyenesen halad tovább</b>, az autó „kifordul alóla”.</p>\n  <p><b>A 3. kérdés után ez a szimuláció</b> (72 km/h, μ = 0,4: a láda megcsúszik). Előbb <b>a földről</b>: a láda közel egyenesen halad tovább, a súrlódás nem elég a körpályához. Aztán <b>a platóról</b>: innen nézve „kifelé lökődik” – ez a B válasz tévképzete; ehhez a forgó rendszerben a tehetetlenségi (centrifugális) erőt kellene bevezetni. Feladatmegoldáskor a földnél maradunk.</p>`},
 /* 1 */ {fej:'1. feladat',tipus:'feladat',kicker:'1. feladat',cim:'Newton almája és a Hold',szim:'holdalma2',cfg:{rR:60.3,T:27.3,f:0},
  szoveg:'<p>Az alma g = 9,81 m/s² gyorsulással esik le. A Hold 384&nbsp;000 km sugarú pályán (a Föld sugarának 60,3-szorosa) 27,3 nap alatt kerüli meg a Földet. Newton kérdése: ugyanaz a vonzás tartja pályán a Holdat, amelyik leejti az almát?</p>',kerdes:'Ha a Holdra is mg hatna, teljesülne a keringésére az mg = m·a<sub>cp</sub>?',
  jegyzet:`<p><b>8–17′. A nyitó probléma.</b> Feltevés: a Holdra is <i>mg</i> hat (a vonzás nem gyengül a távolsággal). Ha ez igaz, a körpályán <i>mg</i> = <i>m</i>·<i>a</i><sub>cp</sub>, vagyis <i>a</i><sub>cp</sub> = 9,81 m/s² kellene. Számoljuk ki! <i>a</i><sub>cp</sub> = 4π²<i>r</i>/<i>T</i>² = <b>2,72·10⁻³ m/s²</b> → <b>a feltevés hamis</b>: a gravitáció máshogy működik, gyengül a távolsággal.</p>
  <p>Mennyire? <i>g</i>/<i>a</i><sub>cp</sub> ≈ <b>3600 = 60²</b>, a távolság 60-szoros → <b>F ∼ 1/r²</b>. A szimuláció gombjai: „a Holdra is mg hat” (3600-szor túl nagy) → „g ∼ 1/r” (még mindig 60-szor túl nagy) → „g ∼ 1/r²” (egyezik ✓). A lineáris oszlopon látszik, mekkora az eltérés.</p>
  <p>Az alma csak Newton gondolata: a felszínen minden g-vel esik (ezért F ∼ m). A tömegek nem kellenek – a Hold tömege mindkét oldalon kiesik.</p>${tabla('a2')}`},
 /* 2 */ {fej:'Miért éppen 1/r²?',tipus:'szim',szim:'negyzetes',cfg:{r:1},lista:'Miért 1/r²?',
  jegyzet:`<p><b>17–22′. Miért éppen 1/r²?</b> A Hold megmutatta, hogy 60-szoros távolságban 3600-szor gyengébb a vonzás. Kérdés: „Miért a négyzet? Miért nem egyszerűen 1/r?”</p>
  <p>A szimulációban a forrásból (Föld) induló „erővonalak” egy kúpban: az <b>r</b> távolságban 1 négyzetet, <b>2r</b>-nél 4-et, <b>3r</b>-nél 9-et fednek le → ugyanannyi vonal r²-szer nagyobb felületen: <b>F ∼ 1/r²</b>. A <b>Síkban (2D)</b> gomb: ha a világ kétdimenziós volna, a vonalak csak r-szer hosszabb szakaszon oszlanának el → 1/r. A gömbfelület 4πr² – ezért négyzetes. (Ugyanígy gyengül a lámpa fénye és a hang is.)</p>
  <p>Húzással forgatható; a távolság csúszkáján 1 → 2 → 3.</p>${tabla('a1')}`},
 /* 3 */ {fej:'Az arányossági tényező: γ',lista:'Cavendish torziós ingája (3D)',html:cavendish,
  jegyzet:`<p><b>22–29′. Mekkora a tényező?</b> „Newton nem tudta megmérni – miért?” (két ismert tömegű test vonzása kellene, az pedig parányi.) <b>Körbeállják a szertári Leybold-ingát</b> (huzal, tükör, kis és nagy gömbök) – mérni nem fogunk vele.</p>
  <p>A 3D szimuláció (húzással forgatható): <b>Indítás</b> → a rúd lassan elfordul a nagy gömbök felé és lengeni kezd (1 s = 1 perc, lengésidő 7 perc). <b>Gömbök átfordítása</b> → a nagy gömbök a rúd másik oldalára kerülnek, az egyensúly átbillen. A tükörről visszavert fénysugár a skálán ~1,2 cm-t mozdul (a rúd csak 0,06°-ot fordul) – ezt mérte Cavendish.</p>
  <p><b>Hogyan lesz ebből γ?</b> Nyugalomban (a lengés középhelyzetében) a szál visszatérítő nyomatéka egyensúlyt tart a két vonzóerő nyomatékával: <i>D</i>·φ = <i>F</i>·<i>L</i>. φ a fényfoltból jön, de <i>D</i>-t is ismerni kell: ezt a szabad lengés idejéből kapjuk, <i>T</i> = 2π√(<i>I</i>/<i>D</i>). Így <i>F</i> = <i>D</i>φ/<i>L</i>, és <i>F</i> = γ<i>mM</i>/<i>d</i>² ⇒ γ. (A gömbök átfordítása kétszeres kitérést ad, és kiejti a szál ismeretlen nyugalmi helyzetét. A 11.★ feladat pontosan ezt számolja.)</p>${tabla('b1')}`},
 /* 4 */ {fej:'Newton gravitációs törvénye',lista:'F = γ mM/r²',html:torveny,
  jegyzet:`<p><b>29–33′. A Cavendish-kísérlet tanulsága: kimondjuk a törvényt.</b> „Az almát a Föld vonzza – és az alma a Földet?” Newton III.: igen, ugyanakkora erővel. Ha az erő a vonzott test tömegével arányos, akkor a „vonzóéval” is → <b>F = γ·mM/r²</b>, szimmetrikus a két testben. Lépésenként: F ∼ m → F ∼ M → a törvény → „bármely két test”.</p>
  <p>A γ értékét Cavendish mérése adja: 6,67·10⁻¹¹ N·m²/kg². A 2. feladatban ezzel számolunk.</p>${tabla('c1')}`},
 /* 5 */ {fej:'2. feladat',tipus:'feladat',kicker:'2. feladat',cim:'Cavendish golyói',szim:'vonzas',cfg:{m1:.73,m2:158,r:.23},
  szoveg:'<p>Cavendish ingáján egy 0,73 kg-os kis ólomgolyó és egy 158 kg-os nagy ólomgömb középpontja 23 cm-re van egymástól.</p>',kerdes:'Mekkora erővel vonzzák egymást? Kimutatható 0,1 mg pontosságú mérleggel?',
  jegyzet:`<p><b>33–37′.</b> <i>F</i> = γ·0,73·158/0,23² = <b>1,45·10⁻⁷ N</b>; 0,1 mg súlya 9,8·10⁻⁷ N &gt; <i>F</i> → <b>NEM mutatható ki</b>. Ezért kellett a torziós inga. (Bónusz: 11. feladat – a fényfolt elmozdulása 6 m-en ≈ 1,2 cm.)</p>${tabla('b2')}`},
 /* 6 */ {fej:'3. feladat',tipus:'feladat',kicker:'3. feladat',cim:'Megmérjük a Földet',szim:'fold',cfg:{g:9.81,R:6370},
  szoveg:'<p>A felszínen g = 9,81 m/s², a Föld sugara 6370 km, γ = 6,67·10⁻¹¹ N·m²/kg². A felszíni kőzetek sűrűsége kb. 2700 kg/m³.</p>',kerdes:'Mekkora a Föld tömege és átlagsűrűsége? Lehet a belseje is kőzet?',
  jegyzet:`<p><b>37–45′.</b> <i>mg</i> = γ<i>mM</i>/<i>R</i>² ⇒ <i>M</i> = <i>gR</i>²/γ = <b>5,97·10²⁴ kg</b>; <i>V</i> = 1,08·10²¹ m³ ⇒ <i>ρ</i> ≈ <b>5510 kg/m³</b> ≈ a kőzetek kétszerese → <b>NEM, sűrűbb (vas) mag kell.</b> Ezért nevezték Cavendish mérését „a Föld lemérésének”.</p>
  <p><b>Megjegyzés (forgás):</b> a felszínen mért <i>g</i> a forgás miatt kicsit kisebb, mint γ<i>M</i>/<i>R</i>²: az Egyenlítőn γ<i>mM</i>/<i>R</i>² = <i>mg</i> + <i>mR</i>ω², a különbség 0,034 m/s² (0,35%). Most ezt elhanyagoljuk.</p>${tabla('b3')}`},
 /* 7 */ {fej:'A gravitációs erőtér',tipus:'szim',szim:'erotorveny',cfg:{mod:'ter',r:3,m:1,mp:10},lista:'A gravitációs erőtér',
  jegyzet:`<p><b>45–52′. Összefoglalunk az erőtérrel.</b> Centrális tér: a nyilak mindenhol a Föld középpontja felé mutatnak, kifelé gyengülnek (a hosszuk csak jelzésszerű). A szürke <b>próbatest (m)</b> húzható: a piros nyíl és a grafikon pontja a rá ható erő newtonban. Kétszer olyan messze → negyedannyi.</p>
  <p><b>Ugrás a felszínre:</b> külön nézet nyílik: egy 20 km magas szelet a felszín fölött. A nyilak párhuzamosak és egyformák, a próbatest húzható, az erő 98 N körül alig változik: <b>a felszín közelében a tér homogén</b> – ezért számolhattunk eddig állandó <i>g</i>-vel és <i>mgh</i>-val. Szintvonalak: egyenlő energialépcsők.</p>
  <p>A <b>Két test</b> gomb: Föld–Hold, a két erő egyenlő (Newton III.).</p>${tabla('c2')}`},
 /* 8 */ {fej:'5. feladat',tipus:'feladat',kicker:'5. feladat',cim:'A Föld–Hold semleges pont',szim:'semleges',cfg:{x:192},
  szoveg:'<p>Az Apollo-11 űrhajó a Föld és a Hold középpontját összekötő egyenesen halad a Hold felé (a Föld–Hold távolság 384&nbsp;000 km, a Hold tömege 7,35·10²² kg).</p>',kerdes:'Hol egyenlő a két vonzás? Az út felénél, hajtómű nélkül már a Hold felé gyorsult az Apollo?',
  jegyzet:`<p><b>52–62′.</b> γ<i>M</i><sub>F</sub>/<i>x</i>² = γ<i>M</i><sub>H</sub>/(<i>D</i>−<i>x</i>)² ⇒ (<i>D</i>−<i>x</i>)/<i>x</i> = √(<i>M</i><sub>H</sub>/<i>M</i><sub>F</sub>) = 1/9,01 ⇒ <i>x</i> ≈ <b>346 000 km</b>, az út 90%-a → <b>NEM</b>, a felénél a Föld vonzása még 81-szeres.</p><p>A szimuláció: az Apollóra (kb. 44 t) ható két erő nyíllal, alatta az eredő erő newtonban a távolság függvényében (függőleges tengely: az eredő erő, felfelé a Hold felé, lefelé a Föld felé; logaritmikus skála).</p>${tabla('d1')}`},
 /* 9 */ {fej:'6. feladat',tipus:'feladat',kicker:'6. feladat',cim:'Az ember és a tankönyv',lista:'Az ember és a tankönyv',szim:'vonzas',cfg:{mod:'konyv',m1:70,m2:1.2,r:.15},
  szoveg:'<p>Egy 70 kg-os diák a mellkasához szorít egy vaskos, 1,2 kg-os fizikatankönyvet; a két tömegközéppont kb. 15 cm-re van egymástól. A bőrünkön kb. 1 mN-nál (egy 0,1 g-os morzsa súlyánál) kisebb erőt már nem érzünk.</p>',kerdes:'Mekkora erővel vonzzák egymást? Érezhető ez a vonzás?',
  jegyzet:`<p><b>62–68′.</b> <i>F</i> = 6,67·10⁻¹¹·70·1,2/0,15² = <b>2,5·10⁻⁷ N</b>, kb. 4000-szer kisebb annál a legkisebb erőnél, amit a bőrünk még érez (érzékelési küszöb ≈ 1 mN, egy 0,1 g-os morzsa súlya) → <b>NEM érezhető.</b> Összevetés: a könyvet a Föld 11,8 N-nal vonzza (a súlya) – a különbség a Föld óriási tömege. „Mindenki vonz mindenkit, de γ nagyon kicsi.” (Pontszerűnek tekintve – csak becslés.)</p>${tabla('d2')}`},
 /* 10 */ {fej:'Összefoglalás',lista:'F_cp, g és a gravitáció',html:`<p class="kicker">Összefoglaló ábra</p><h2>A centripetális erő, a <i>g</i> és a gravitációs erő</h2>
 <div class="eq">${m('F_{grav}=γ\\f{m·M}{r^2}')}</div>
 <div class="cols half">
  <div class="big frag"><p><b>A felszínen</b> a gravitációs erő a nehézségi erő:</p><div class="eq">${m('mg=γ\\f{m·M}{R^2}')} ⇒ ${m('g=γ\\f{M}{R^2}')}</div><p>A test tömege kiesik: minden test ugyanúgy esik. Ebből „mértük le” a Földet (3. feladat).</p></div>
  <div class="big frag"><p><b>Körpályán</b> a gravitáció adja a centripetális erőt:</p><div class="eq">${m('m\\f{v^2}{r}=γ\\f{m·M}{r^2}')} ⇒ ${m('a_{cp}=γ\\f{M}{r^2}')}</div><p>A Hold gyorsulása: ${m('g·(R/r)^2')} = 2,72·10⁻³ m/s² – az 1. feladat!</p></div></div>
 <div class="big frag"><p><b>A kapcsolat:</b> ${m('g(r)=γ\\f{M}{r^2}=g·(R/r)^2')} – a felszínen ez a <i>g</i>, a pályán a centripetális gyorsulás. Csütörtökön: ${m('v=\\sq{γM/r}')} – műholdak, ISS.</p></div>`,
  jegyzet:`<p><b>68–78′. Az óra lényege.</b> A tábla jobb alsó részére egy ábrába: felszín (<i>mg</i> = γ<i>mM</i>/<i>R</i>² ⇒ <i>g</i> = γ<i>M</i>/<i>R</i>²), körpálya (<i>F</i><sub>cp</sub> = <i>F</i><sub>grav</sub> ⇒ <i>a</i><sub>cp</sub> = γ<i>M</i>/<i>r</i>²), a kapocs: <i>g</i>(<i>r</i>) = <i>g</i>·(<i>R</i>/<i>r</i>)² – ezt igazolta a Hold (1. feladat). Kérdés: „Mekkora a <i>g</i> a Hold pályáján, és mekkora a Hold gyorsulása?” (ugyanannyi).</p>
  <p><b>78–80′ Házi:</b> a weboldalon a KG3 lecke (1–10. kötelező, 11–15. ★ bónusz). Az ISS (4. feladat) és Newton ágyúja csütörtökön.</p>${tabla('d3')}`}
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
