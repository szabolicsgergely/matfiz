/* ================================================================
   TARTALOMJEGYZÉK – a weboldal összes tartalmának nyilvántartása.
   Ezt a fájlt bővíti a kódoló (új állomás, elmélet, szimuláció) és a
   könyvtáros (könyvtári tételek). A főoldal és a témaoldalak ebből épülnek.
   Képletek a szövegben: $…$ (pl. $(a+b)^2$). A változók és tagok a
   színsorrend szerint színeződnek, szakaszonként újrakezdve.
   ================================================================ */
window.RF = {
  verzio: '2026-12-08',

  targyak: [
    { id: 'mat', nev: 'Matematika' },
    { id: 'fiz', nev: 'Fizika' }
  ],
  evfolyamok: [9, 10, 11, 12],

  /* N gráf: témakörök (N csúcsok). allapot: aktiv | terv.
     Minden témakör saját K gráfot tartalmaz: allomasok = leckék (K csúcsok).
     Egy K csúcs: fajl nélkül = tervezés alatt. elofeltetel: K-azonosítók listája,
     bármelyik témakörből vagy kitekintésből; ha hiányzik, az előző lecke ugyanebben a témakörben.
     Egy lecke akkor nyílik meg, ha minden előfeltétele kész.
     jatekHelyek: a játék-lépések indexei az útvonalon (a megoldott feladatok számolásához). */
  temak: [
    /* ---- 9. évfolyam (OH-MAT09TA alapján, kisebb változtatásokkal) ---- */
    { id: 'm9-1', targy: 'mat', evf: 9, szam: 'I.', cim: 'Halmazok, kombinatorika és gráfok', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm9-2', targy: 'mat', evf: 9, szam: 'II.', cim: 'Arányosság, százalékszámítás', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    {
      id: 'alg3', targy: 'mat', evf: 9, szam: 'III.', cim: 'Algebra: egyenletek és azonosságok',
      leiras: 'Nevezetes azonosságok, szorzattá alakítás, egyenletek – területmodellel.',
      allapot: 'aktiv',
      allomasok: [
        {
          id: 'alg3-k1', cim: 'Nevezetes azonosságok', forma: 'lap',
          alcim: '5 kötelező feladat (6. szint), utána szintezett gyakorlás típusonként és vegyesen.',
          fajl: 'allomas-alg3-k1.html', tarolo: 'rf-allomas-alg3-k1', kotelezo: 5, allapot: 'aktiv'
        },
        {
          id: 'alg3-k2', cim: 'Nevezetes azonosságok → szorzattá alakítás (játékos útvonal)',
          alcim: 'A korábbi, útvonalas állomás 4 játékkal. Átalakítandó az új formára (kötelező feladatok + gyakorlás).',
          fajl: 'allomas-alg3-k2.html', tarolo: 'nevaz2-v5', lepesek: 26, jatekHelyek: [5, 12, 18, 24],
          feladatok: 21, jatekok: 4, allapot: 'aktiv'
        },
        {
          id: 'alg3-k3', cim: 'Összefoglaló állomás',
          alcim: 'A témakör lezárása: vegyes feladatok, kilépő a témazáró előtt.', allapot: 'terv'
        }
      ],
      elmelet: ['nevazon'], szim: ['teruletlabor'], konyvtar: ['3b1b-essence', 'geogebra-anyagok', 'desmos']
    },
    {
      id: 'geo4', targy: 'mat', evf: 9, szam: 'IV.', cim: 'Bevezetés a geometriába',
      leiras: 'OH-MAT09TA II., 39–51. lecke, kiegészítve a kör témájával (a 10. évfolyamról áthelyezve). Tervezés: a könyvtáros mély kutatásával indul.',
      allapot: 'terv', allomasok: [], elmelet: [], szim: [], konyvtar: ['geogebra-anyagok']
    },
    { id: 'm9-5', targy: 'mat', evf: 9, szam: 'V.', cim: 'Bevezetés a függvénytanba', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm9-6', targy: 'mat', evf: 9, szam: 'VI.', cim: 'Geometriai transzformációk, egybevágóság', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    /* ---- 10. évfolyam ---- */
    { id: 'm10-1', targy: 'mat', evf: 10, szam: 'I.', cim: 'Logika', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm10-2', targy: 'mat', evf: 10, szam: 'II.', cim: 'Egyenletrendszerek', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm10-3', targy: 'mat', evf: 10, szam: 'III.', cim: 'Függvénytranszformációk', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm10-4', targy: 'mat', evf: 10, szam: 'IV.', cim: 'Másodfokú és gyökös egyenletek', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm10-5', targy: 'mat', evf: 10, szam: 'V.', cim: 'Statisztika, valószínűségszámítás', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm10-6', targy: 'mat', evf: 10, szam: 'VI.', cim: 'Hasonlóság, hegyesszögek szögfüggvényei', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    /* ---- 11. évfolyam (emelt szintű témákkal) ---- */
    { id: 'm11-1', targy: 'mat', evf: 11, szam: 'I.', cim: 'Trigonometria', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-2', targy: 'mat', evf: 11, szam: 'II.', cim: 'Kombinatorika és gráfok', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-3', targy: 'mat', evf: 11, szam: 'III.', cim: 'Exponenciális folyamatok és a logaritmus', allapot: 'aktiv', leiras: 'Exponenciális függvények és folyamatok: kamatos kamat, szaporodás, lebomlás, hűlés; a logaritmus később.',
      allomasok: [
        { id: 'm11-3-k1', cim: 'Exponenciális folyamatok a valóságban', forma: 'lap',
          alcim: '21 feladat három részben: I. felfedezés (öt egyszerű folyamat), II. rendszerezés (Találd el a görbét, utána puska), III. összetettebb feladatok (kamat, két bank, alga mérése, radioaktív jód, lakosság, chipek, weboldalak…). Kötelező az 1–8., tartalék és házi feladat a 9–21.',
          fajl: 'allomas-m11-3-k1.html', tarolo: 'rf-allomas-m11-3-k1', kotelezo: 8, allapot: 'aktiv', elofeltetel: [] }
      ], elmelet: [], szim: [] },
    { id: 'm11-4', targy: 'mat', evf: 11, szam: 'IV.', cim: 'Koordinátageometria', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-5', targy: 'mat', evf: 11, szam: 'V.', cim: 'Statisztika, valószínűségszámítás', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-6', targy: 'mat', evf: 11, szam: 'VI.', cim: 'Számelmélet', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-e1', targy: 'mat', evf: 11, szam: 'IE', cim: 'Paraméteres és abszolút értékes egyenletek', emelt: true, allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-e2', targy: 'mat', evf: 11, szam: 'IIE', cim: 'Differenciálszámítás', emelt: true, allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    /* ---- 12. évfolyam (emelt szintű témákkal) ---- */
    { id: 'm12-1', targy: 'mat', evf: 12, szam: 'I.', cim: 'Térgeometria', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm12-2', targy: 'mat', evf: 12, szam: 'II.', cim: 'Sorozatok', allapot: 'aktiv', leiras: 'Fraktálok és mértani sorozatok: csúszkás fraktál-szimulációk önellenőrzéssel, órán csoportban, otthon folytatva.',
      allomasok: [
        { id: 'm12-2-k1', cim: 'Fraktál-expedíció 1: Sierpiński, fák, hópehely', forma: 'lap',
          alcim: 'Három állomás csúszkás szimulációval (Sierpiński-háromszög, fraktálfák, Koch-hópehely), 16 kötelező feladat; ★ bónusz: a hópehely határa, Sierpiński-tetraéder.',
          fajl: 'fraktal-expedicio.html', tarolo: 'rf-allomas-m12-2-k1', kotelezo: 3, allapot: 'aktiv', elofeltetel: [] },
        { id: 'm12-2-k2', cim: 'Fraktál-expedíció 2: sárkány, Menger, Pitagorasz', forma: 'lap',
          alcim: 'Három állomás: Heighway-sárkány, Menger-szivacs (forgatható 3D), Pitagorasz-fa; 14 kötelező feladat.',
          fajl: 'fraktal-expedicio.html#sarkany', tarolo: 'rf-allomas-m12-2-k2', kotelezo: 3, allapot: 'aktiv' }
      ], elmelet: [], szim: ['sierpinski', 'fraktalfa', 'kochpehely', 'sarkany', 'menger', 'pitagoraszfa', 'sierpinskitetra'] },
    { id: 'm12-3', targy: 'mat', evf: 12, szam: 'III.', cim: 'Statisztika, valószínűségszámítás', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm12-e1', targy: 'mat', evf: 12, szam: 'IE', cim: 'Integrálszámítás', emelt: true, allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm12-e2', targy: 'mat', evf: 12, szam: 'IIE', cim: 'Bizonyítási módszerek', emelt: true, allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    /* ---- Fizika 11. évfolyam (fakultáció, emelt szint) – N = témakör, K = dupla óra ---- */
    { id: 'fiz11-1', targy: 'fiz', evf: 11, szam: 'I.', cim: 'Kinematika', allapot: 'aktiv', leiras: 'Lezárt témakör: a dupla órák K csúcsai később készülnek el; addig a témakör gyakorló feladataival lehet ismételni.', allomasok: [
      { id: 'fiz11-1-gy', cim: 'Gyakorlás: Kinematika', alcim: 'Véletlen sorrendű, döntéses feladatok a témakörből (SZZS-feladatok átiratai és saját feladatok). 10 megoldott feladat után kész.', forma: 'lap', fajl: 'gyakorlo-fiz11.html#fiz11-1', tarolo: 'rf-gyak-fiz11-1', kotelezo: 10, allapot: 'aktiv' }
    ], elmelet: [], szim: [] },
    { id: 'fiz11-2', targy: 'fiz', evf: 11, szam: 'II.', cim: 'Dinamika', allapot: 'aktiv', leiras: 'Lezárt témakör: a dupla órák K csúcsai később készülnek el; addig a témakör gyakorló feladataival lehet ismételni.', allomasok: [
      { id: 'fiz11-2-gy', cim: 'Gyakorlás: Dinamika', alcim: 'Véletlen sorrendű, döntéses feladatok a témakörből (SZZS-feladatok átiratai és saját feladatok). 10 megoldott feladat után kész.', forma: 'lap', fajl: 'gyakorlo-fiz11.html#fiz11-2', tarolo: 'rf-gyak-fiz11-2', kotelezo: 10, allapot: 'aktiv' }
    ], elmelet: [], szim: [] },
    { id: 'fiz11-3', targy: 'fiz', evf: 11, szam: 'III.', cim: 'Lendület, munka, energia', allapot: 'aktiv', leiras: 'Lezárt témakör: a dupla órák K csúcsai később készülnek el; addig a témakör gyakorló feladataival lehet ismételni.', allomasok: [
      { id: 'fiz11-3-gy', cim: 'Gyakorlás: Lendület, munka, energia', alcim: 'Véletlen sorrendű, döntéses feladatok a témakörből (SZZS-feladatok átiratai és saját feladatok). 10 megoldott feladat után kész.', forma: 'lap', fajl: 'gyakorlo-fiz11.html#fiz11-3', tarolo: 'rf-gyak-fiz11-3', kotelezo: 10, allapot: 'aktiv' }
    ], elmelet: [], szim: [] },
    {
      id: 'fiz11-4', targy: 'fiz', evf: 11, szam: 'IV.', cim: 'Körmozgás és gravitáció',
      leiras: 'Egyenletes körmozgás, centripetális erő, gravitáció, Kepler-törvények, műholdak. Minden feladat: előbb önállóan, mint egy dolgozatban; utána ellenőrzés, részletes megoldás, végül szimuláció és kérdések.',
      allapot: 'aktiv',
      allomasok: [
        { id: 'fiz11-4-k1', cim: 'KG1 · Egyenletes körmozgás', forma: 'lap',
          alcim: 'A teljes feladatsor egy lapon, mint a nyomtatott változat (15 feladat, kötelező az 1–10., ★ bónusz 11–15.): golyós forgató, kerékpár-computer, vadászgép, a Hold pályája, váltó, óriáskerekek, centrifugálás…',
          fajl: 'allomas-fiz11-4-k1.html', tarolo: 'rf-allomas-fiz11-4-k1', kotelezo: 10, allapot: 'aktiv' },
        { id: 'fiz11-4-k2', cim: 'KG2 · A centripetális erő', forma: 'lap',
          alcim: 'A teljes feladatsor egy lapon, mint a nyomtatott változat (16 feladat, kötelező az 1–10., ★ bónusz 11–16.): esős kanyar, Rotor, kanyarodó repülőgép (2015. okt. emelt érettségi), döntött pálya, kúpinga, vödör, hullámvasút…',
          fajl: 'allomas-fiz11-4-k2.html', tarolo: 'rf-allomas-fiz11-4-k2', kotelezo: 10, allapot: 'aktiv', elofeltetel: [] },
        { id: 'fiz11-4-k3', cim: 'KG3 · A gravitációs erő', forma: 'lap',
          alcim: 'A teljes feladatsor egy lapon, mint a nyomtatott változat (15 feladat, kötelező az 1–10., ★ bónusz 11–15.): Newton almája és a Hold, Cavendish torziós ingája, a Föld lemérése, ISS, semleges pont, ember és tankönyv, Mars, Jupiter…',
          fajl: 'allomas-fiz11-4-k3.html', tarolo: 'rf-allomas-fiz11-4-k3', kotelezo: 10, allapot: 'aktiv', elofeltetel: [] },
        { id: 'fiz11-4-k4', cim: 'KG4 · Kozmikus sebességek és súlytalanság', forma: 'lap',
          alcim: 'A teljes feladatsor egy lapon (14 feladat, kötelező az 1–10., ★ bónusz a 11–14.): Newton ágyúja, az ISS pályája, geostacionárius műhold, egyenlítői műhold (érettségi), csoportos feladatok (ISS, súlytalanság repülőgépen, nehezebb műhold, magasabb pálya, rakéta, forgó űrállomás); bónusz: Verne ágyúja, ki a Naprendszerből, súlyos és tehetetlen tömeg, kettőscsillag.',
          fajl: 'allomas-fiz11-4-k4.html', tarolo: 'rf-allomas-fiz11-4-k4', kotelezo: 10, allapot: 'aktiv', elofeltetel: [] },
        { id: 'fiz11-4-k5', cim: 'KG5 · Kepler-törvények', alcim: 'Tervezés alatt.', allapot: 'terv' },
        { id: 'fiz11-4-k6', cim: 'KG6 · Összefoglalás, gyakorlás', alcim: 'A témazáró előtt: vegyes, érettségi szintű feladatok.', allapot: 'terv' }
      ],
      elmelet: [], szim: []
    },
    { id: 'fiz11-5', targy: 'fiz', evf: 11, szam: 'V.', cim: 'Rezgések', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz11-6', targy: 'fiz', evf: 11, szam: 'VI.', cim: 'Hullámtan', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz11-7', targy: 'fiz', evf: 11, szam: 'VII.', cim: 'Erők egyensúlya, forgómozgás', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz11-8', targy: 'fiz', evf: 11, szam: 'VIII.', cim: 'Hőtan', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz11-9', targy: 'fiz', evf: 11, szam: 'IX.', cim: 'Folyadékok és gázok mechanikája', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz11-10', targy: 'fiz', evf: 11, szam: 'X.', cim: 'Geometriai optika', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    /* ---- Fizika 12. évfolyam ---- */
    { id: 'fiz12-1', targy: 'fiz', evf: 12, szam: 'I.', cim: 'Elektromos mező, kapacitás', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-2', targy: 'fiz', evf: 12, szam: 'II.', cim: 'Egyenáramok', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-3', targy: 'fiz', evf: 12, szam: 'III.', cim: 'Mágneses mező, elektromágneses indukció', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-4', targy: 'fiz', evf: 12, szam: 'IV.', cim: 'Váltakozó áram', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-5', targy: 'fiz', evf: 12, szam: 'V.', cim: 'Elektromágneses rezgések és hullámok, relativitás', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-6', targy: 'fiz', evf: 12, szam: 'VI.', cim: 'Hullámoptika', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-7', targy: 'fiz', evf: 12, szam: 'VII.', cim: 'Atomfizika', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-8', targy: 'fiz', evf: 12, szam: 'VIII.', cim: 'Magfizika', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    { id: 'fiz12-9', targy: 'fiz', evf: 12, szam: 'IX.', cim: 'Csillagászat', allapot: 'terv', leiras: 'Tervezés alatt: a K csúcsok (dupla órák) akkor töltődnek fel, amikor odaérünk.', allomasok: [], elmelet: [], szim: [] },
    /* ---- Fizika (minta) ---- */
    {
      id: 'kin1', targy: 'fiz', evf: 9, szam: 'I.',
      cim: 'Egyenes vonalú mozgások',
      leiras: 'Mintatéma a fizikai szimulációk arculatához: egyenletes mozgás, út–idő grafikon, találkozási feladatok.',
      allapot: 'terv', allomasok: [], elmelet: [], szim: ['mozgas'], konyvtar: ['phet']
    }
  ],

  /* Az N gráf élei: [honnan, hova] témakör-azonosítók (évfolyamonként a tanítási sorrend). */
  temaElek: [
    ['m9-1', 'm9-2'], ['m9-2', 'alg3'], ['alg3', 'geo4'], ['geo4', 'm9-5'], ['m9-5', 'm9-6'],
    ['m10-1', 'm10-2'], ['m10-2', 'm10-3'], ['m10-3', 'm10-4'], ['m10-4', 'm10-5'], ['m10-5', 'm10-6'],
    ['m11-1', 'm11-2'], ['m11-2', 'm11-3'], ['m11-3', 'm11-4'], ['m11-4', 'm11-5'], ['m11-5', 'm11-6'], ['m11-e1', 'm11-e2'],
    ['m12-1', 'm12-2'], ['m12-2', 'm12-3'], ['m12-e1', 'm12-e2'],
    ['fiz11-1', 'fiz11-2'], ['fiz11-2', 'fiz11-3'], ['fiz11-3', 'fiz11-4'], ['fiz11-4', 'fiz11-5'], ['fiz11-5', 'fiz11-6'], ['fiz11-6', 'fiz11-7'], ['fiz11-7', 'fiz11-8'], ['fiz11-8', 'fiz11-9'], ['fiz11-9', 'fiz11-10'],
    ['fiz12-1', 'fiz12-2'], ['fiz12-2', 'fiz12-3'], ['fiz12-3', 'fiz12-4'], ['fiz12-4', 'fiz12-5'], ['fiz12-5', 'fiz12-6'], ['fiz12-6', 'fiz12-7'], ['fiz12-7', 'fiz12-8'], ['fiz12-8', 'fiz12-9']
  ],

  /* Kitekintések: K-csoportok, amelyek egyik témakörhöz sem tartoznak,
     de több témakör leckéire épülnek (előfeltételek). */
  kitekintesek: [
    {
      id: 'pascal', targy: 'mat', evf: 9, cim: 'Pascal-háromszög',
      leiras: 'Kitekintés: a binomiális együtthatók és az (a + b)ⁿ kifejtése. A nevezetes azonosságokra és a kombinatorikára épül.',
      allomasok: [
        { id: 'pascal-k1', cim: 'Pascal-háromszög és (a + b)ⁿ', alcim: 'Mintázatok a háromszögben, kapcsolat a nevezetes azonosságokkal és a kombinatorikával.', allapot: 'terv', elofeltetel: ['alg3-k1'] }
      ]
    }
  ],

  /* Elméleti anyagok. A tartalmat a tanársegéd írja, a kódoló teszi be. */
  elmelet: {
    nevazon: {
      cim: 'Nevezetes azonosságok', tema: 'alg3',
      bevezeto: 'Három szorzat, amely olyan gyakran előkerül, hogy érdemes fejből tudni – és ami még fontosabb: lerajzolni.',
      szakaszok: [
        {
          cim: 'Kéttagú összeg négyzete',
          keplet: '(a+b)^2 = a^2 + 2ab + b^2',
          abra: 'negyzet',
          szoveg: 'Egy $a+b$ oldalú négyzet felbontható egy $a$ oldalú és egy $b$ oldalú négyzetre, valamint két $a$ × $b$ méretű téglalapra. A területük összege: $a^2 + 2ab + b^2$.'
        },
        {
          cim: 'Kéttagú különbség négyzete',
          keplet: '(a-b)^2 = a^2 - 2ab + b^2',
          szoveg: 'Ugyanaz, mint az előző, csak a vegyes tag előjele negatív. Ellenőrzés: $(a-b)^2 = (a-b)(a-b)$, és minden tagot minden taggal szorzunk.'
        },
        {
          cim: 'Összeg és különbség szorzata',
          keplet: '(a+b)(a-b) = a^2 - b^2',
          szoveg: 'A két vegyes tag ($+ab$ és $-ab$) kiejti egymást, ezért csak két tag marad. Ez a gyep-átalakításos feladat: a négyzetből téglalap lesz, a terület $b^2$-tel csökken.'
        },
        {
          cim: 'Gyakori hiba',
          keplet: '(a+b)^2 \\ne a^2 + b^2',
          szoveg: 'Próbáld ki számokkal: $a = 3$, $b = 4$ esetén $(a+b)^2 = 49$, de $a^2 + b^2 = 25$. A hiányzó 24 éppen a $2ab$: a két téglalap.'
        },
        {
          cim: 'Visszafelé: szorzattá alakítás',
          keplet: 'x^2 + 6x + 9 = (x+3)^2',
          szoveg: 'Ha egy háromtagú kifejezés két tagja négyzet ($x^2$ és $9 = 3^2$), a harmadik pedig ezek kétszeres szorzata ($6x = 2 · 3 · x$), akkor teljes négyzet. Két négyzet különbsége pedig mindig szorzattá alakítható: $4x^2 - 25 = (2x-5)(2x+5)$.'
        }
      ],
      kapcsolodo: { allomas: 'alg3-k1', szim: 'teruletlabor' }
    }
  },

  /* Szimulációk – a megjelenítést az index.html SZIM objektuma adja. */
  szim: {
    sierpinski: { cim: 'Sierpiński-háromszög', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#sierpinski', lecke: 'm12-2-k1', leiras: 'Lépésenként kivágott háromszögek: darabszám, oldal, terület és kerületösszeg mértani sorozatként.' },
    fraktalfa: { cim: 'Fraktálfák', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#fa', lecke: 'm12-2-k1', leiras: 'Életkor, ágszám, arány és szög csúszkával: ágak száma, hossza és összhossza mértani sorozatként.' },
    kochpehely: { cim: 'Koch-hópehely', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#koch', lecke: 'm12-2-k1', leiras: 'Lépésenként épülő hópehely: oldalhossz, oldalszám, kerület és terület; végtelen kerület, véges terület.' },
    sarkany: { cim: 'Heighway-sárkány', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#sarkany', lecke: 'm12-2-k2', leiras: 'Papírhajtogatásból születő görbe: szakaszok száma, hossza és a teljes hossz; négy sárkány kitölti a síkot.' },
    menger: { cim: 'Menger-szivacs (3D)', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#menger', lecke: 'm12-2-k2', leiras: 'Forgatható szivacs: kis kockák száma, éle, térfogata és felszíne.' },
    pitagoraszfa: { cim: 'Pitagorasz-fa', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#pitagorasz', lecke: 'm12-2-k2', leiras: 'Négyzetekből épülő fa állítható szöggel: szintenként mindig ugyanakkora összterület.' },
    sierpinskitetra: { cim: 'Sierpiński-tetraéder (3D)', tema: 'm12-2', targy: 'mat', fajl: 'fraktal-expedicio.html#bonusz', lecke: 'm12-2-k1', leiras: 'Forgatható tetraéder-fraktál: a térfogat feleződik, a felszín változatlan.' },
    teruletlabor: { cim: 'Területlabor: (a + b)²', tema: 'alg3', targy: 'mat',
      leiras: 'Csúszkával állítsd az a és b hosszát: a négyzet négy részre esik, és a képlet minden tagja élőben számolódik.' },
    mozgas: { cim: 'Két autó: egyenletes mozgás', tema: 'kin1', targy: 'fiz',
      leiras: 'Két autó indul különböző helyről, különböző sebességgel. Hol és mikor találkoznak? Az út–idő grafikonon a két egyenes metszéspontja a válasz.' },
    'fsz-kin-szimulator': { cim: 'Kinematikai szimulátor', tema: 'fiz11-1', targy: 'fiz', url: 'https://claude.ai/artifact/34hkF1jy8A3bitdQLBEQEV', lecke: 'fiz11-1-gy', leiras: 'Egyenletesen gyorsuló mozgás n lépcsős közelítése: v–t és s–t grafikon, a terület mint út.' },
    'fsz-galilei': { cim: 'Galilei definíciója', tema: 'fiz11-1', targy: 'fiz', url: 'https://claude.ai/artifact/Y6AwyvCiurpciPreN56V2a', lecke: 'fiz11-1-gy', leiras: 'Az egyenlő időközök alatt megtett utak aránya 1 : 3 : 5 : 7 …, a háromszög-lefedéssel.' },
    'fsz-ferde': { cim: 'Ferde hajítás', tema: 'fiz11-1', targy: 'fiz', url: 'https://claude.ai/artifact/A2jnytyEg3gCBa9TFDuH4s', lecke: 'fiz11-1-gy', leiras: 'Szög, kezdősebesség, g, kezdeti magasság és közegellenállás; pálya, helyzet, sebesség és gyorsulás komponensenként.' },
    'fsz-dinszerk': { cim: 'Dinamikai szerkesztő', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/MopGmttfAQgURJU8UWDAK3', lecke: 'fiz11-2-gy', leiras: 'Felületekből, testekből, csigákból és kötelekből felépíthető rendszerek: súrlódás, külső erő, erőábrák, TKP, s–v–a és erőgrafikonok, kész mintapéldák.' },
    'fsz-egymason': { cim: 'Egymáson csúszó testek', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/LaeZr1H6auVAtDNSSfQzUd', lecke: 'fiz11-2-gy', leiras: 'Két egymáson lévő test súrlódással: erők nyilakkal, állapottérkép, S(F) és f(F) grafikon.' },
    'fsz-csiga': { cim: 'Csigán átvetett testek', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/8i1Pbb6dXBaVPcUVXiD8MS', lecke: 'fiz11-2-gy', leiras: 'Asztalon és lejtőn lévő test, lógó test, tapadási és csúszási súrlódás; erők, s–v–a grafikon, tömegközéppont.' },
    'fsz-atwood': { cim: 'Atwood-féle ejtőgép', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/AgGZJUEHJjAPxpNggXAkUq', lecke: 'fiz11-2-gy', leiras: 'Két test a csigán átvetett fonálon: gyorsulás, kötélerők, tengelyerő, kezdősebesség és tömegközéppont.' },
    'fsz-kotel': { cim: 'Kötélen függő test', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/1Mt9NhWQTtHq2SsD85R5Fj', lecke: 'fiz11-2-gy', leiras: 'Kötél közepén lógó test: a felfüggesztési pontok távolságától függ a kötélszög és a kötélerő; T(α) grafikon, szakítóerő.' },
    'fsz-lejto': { cim: 'Lejtőn mozgó test', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/Bs74ykFq8MVgNbpA7DxZTm', lecke: 'fiz11-2-gy', leiras: 'Lejtőn vagy vízszintes talajon mozgó test, állítható külső erővel: erők, grafikonok, energia, ΣF(φ), φ_opt(μ) és F–φ állapottérkép.' },
    'fsz-pontrendszer': { cim: 'Pontrendszer és tömegközéppont', tema: 'fiz11-2', targy: 'fiz', url: 'https://claude.ai/artifact/WZnXsFUrQDd3xUdgR1oTLg', lecke: 'fiz11-2-gy', leiras: 'Pontok a síkon, páronkénti vonzó/taszító erők: a belső erők eredője nulla, a TKP mozgását a külső erők összege szabja meg.' },
  },

  /* Összefoglaló ábrák – az osszefoglalo-fiz11.html táblái (atlasz-stílusú, színes képlettár) */
  abrak: {
    fiz11: { fajl: 'osszefoglalo-fiz11.html', fejezetek: [
      { id: 'kin', cim: 'I. Kinematika', tablak: ['A sebesség–idő grafikon: meredekség és terület', 'Mozgásgrafikonok kapcsolata', 'Négyzetes úttörvény – az 1 : 3 : 5 szabály', 'Vízszintes hajítás: két független mozgás'] },
      { id: 'din', cim: 'II. Dinamika', tablak: ['Newton törvényei', 'Súrlódás: tapadás és csúszás', 'Erők a lejtőn', 'Rugóerő és rugók kapcsolása'] },
      { id: 'lme', cim: 'III. Lendület, munka, energia', tablak: ['Lendület és ütközések', 'Munka és energia – a sávdiagram', 'Mi marad meg?', 'Teljesítmény és hatásfok'] },
      { id: 'kor', cim: 'IV. Körmozgás', tablak: ['Egyenletes körmozgás', 'Mi adja a centripetális erőt?'] },
      { id: 'mat', cim: 'Matematikai eszközök', tablak: ['Vektorok: felbontás, összeadás, kivonás', 'Prefixumok és átváltások'] }
    ] }
  },

  /* Könyvtár – a könyvtáros bővíti. tipus: video | interaktiv | gyujtemeny | verseny | tankonyv | eszkoz */
  konyvtar: [
    { id: '3b1b-essence', tipus: 'video', cim: '3Blue1Brown (YouTube-csatorna)', leiras: 'Szemléletes matematikai animációk; a Manim-animációk mintája.', url: 'https://www.youtube.com/@3blue1brown', temak: ['alg3'] },
    { id: 'geogebra-anyagok', tipus: 'interaktiv', cim: 'GeoGebra-anyagok', leiras: 'Kereshető interaktív feladatok és szerkesztések, szabad szerkesztéshez.', url: 'https://www.geogebra.org/materials', temak: ['alg3', 'geo4'] },
    { id: 'desmos', tipus: 'eszkoz', cim: 'Desmos grafikus számológép', leiras: 'Függvények és kifejezések gyors ábrázolása, csúszkákkal.', url: 'https://www.desmos.com/calculator', temak: ['alg3'] },
    { id: 'phet', tipus: 'interaktiv', cim: 'PhET szimulációk (magyarul)', leiras: 'A Coloradói Egyetem fizikai és matematikai szimulációi.', url: 'https://phet.colorado.edu/hu/', temak: ['kin1'] },
    { id: 'komal', tipus: 'verseny', cim: 'KöMaL', leiras: 'Középiskolai Matematikai és Fizikai Lapok: pontversenyek, archívum – a 9–10. szinthez.', url: 'https://www.komal.hu', temak: [] },
    { id: 'bolyai', tipus: 'verseny', cim: 'Bolyai János Matematikai Társulat', leiras: 'Versenyek (pl. Arany Dániel) kiírásai és feladatai.', url: 'https://www.bolyai.hu', temak: [] },
    { id: 'tankonyvkatalogus', tipus: 'tankonyv', cim: 'Tankönyvkatalógus', leiras: 'Az OH-MAT09TA és a többi hivatalos tankönyv adatai.', url: 'https://www.tankonyvkatalogus.hu', temak: [] }
  ]
};

/* ================================================================
   SPIRÁLIS TÉMAKÖRTÉRKÉP (2026. dec. 11.)
   A tananyagtérkép N gráfja spirál: belülről kifelé egy kör = egy évfolyam,
   a körcikkek az újra és újra visszatérő területek (az óramutató járása
   szerint, felülről). hely: témakör-azonosító -> terület sorszáma, vagy
   [i, j] = az i. és a j. (szomszédos) terület határvonalán.
   Új témakörnél ide is fel kell venni; ha hiányzik, az első területre kerül.
   ================================================================ */
window.RF.spiral = {
  mat: {
    teruletek: ['Kombinatorika, logika, gráfok', 'Statisztika, valószínűség', 'Algebra, számelmélet', 'Függvények, sorozatok', 'Geometria'],
    hely: {
      'm9-1': 0, 'm9-2': [2, 3], 'alg3': 2, 'geo4': 4, 'm9-5': 3, 'm9-6': 4, 'pascal': 0,
      'm10-1': 0, 'm10-2': 2, 'm10-3': 3, 'm10-4': [2, 3], 'm10-5': 1, 'm10-6': 4,
      'm11-1': [3, 4], 'm11-2': 0, 'm11-3': [2, 3], 'm11-4': 4, 'm11-5': 1, 'm11-6': 2, 'm11-e1': 2, 'm11-e2': 3,
      'm12-1': 4, 'm12-2': 3, 'm12-3': 1, 'm12-e1': 3, 'm12-e2': 0
    }
  },
  fiz: {
    teruletek: ['Kinematika', 'Dinamika', 'Hőtan', 'Elektromágnesség', 'Optika', 'Modern fizika'],
    hely: {
      'kin1': 0,
      'fiz11-1': 0, 'fiz11-2': 1, 'fiz11-3': 1, 'fiz11-4': [0, 1], 'fiz11-5': 1, 'fiz11-6': 4, 'fiz11-7': 1, 'fiz11-8': 2, 'fiz11-9': [1, 2], 'fiz11-10': 4,
      'fiz12-1': 3, 'fiz12-2': 3, 'fiz12-3': 3, 'fiz12-4': 3, 'fiz12-5': [3, 4], 'fiz12-6': 4, 'fiz12-7': 5, 'fiz12-8': 5, 'fiz12-9': [5, 0]
    }
  }
};
