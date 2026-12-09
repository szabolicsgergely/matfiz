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
    { id: 'm11-3', targy: 'mat', evf: 11, szam: 'III.', cim: 'Exponenciális folyamatok és a logaritmus', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-4', targy: 'mat', evf: 11, szam: 'IV.', cim: 'Koordinátageometria', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-5', targy: 'mat', evf: 11, szam: 'V.', cim: 'Statisztika, valószínűségszámítás', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-6', targy: 'mat', evf: 11, szam: 'VI.', cim: 'Számelmélet', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-e1', targy: 'mat', evf: 11, szam: 'IE', cim: 'Paraméteres és abszolút értékes egyenletek', emelt: true, allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm11-e2', targy: 'mat', evf: 11, szam: 'IIE', cim: 'Differenciálszámítás', emelt: true, allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    /* ---- 12. évfolyam (emelt szintű témákkal) ---- */
    { id: 'm12-1', targy: 'mat', evf: 12, szam: 'I.', cim: 'Térgeometria', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
    { id: 'm12-2', targy: 'mat', evf: 12, szam: 'II.', cim: 'Sorozatok', allapot: 'terv', leiras: 'Tervezés alatt: a könyvtáros kutatásával indul.', allomasok: [], elmelet: [], szim: [] },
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
      id: 'fiz11-4', targy: 'fiz', evf: 11, szam: 'IV.', cim: 'Körmozgás és bolygómozgás',
      leiras: 'Egyenletes körmozgás, centripetális erő, gravitáció, Kepler-törvények, műholdak. Minden feladat: előbb önállóan, mint egy dolgozatban; utána ellenőrzés, részletes megoldás, végül szimuláció és kérdések.',
      allapot: 'aktiv',
      allomasok: [
        { id: 'fiz11-4-k1', cim: 'KG1 · Egyenletes körmozgás', forma: 'lap',
          alcim: 'Az otthoni feladatok (6–10.): a Hold pályája, váltó, óriáskerekek, a forgó Föld, centrifugálás.',
          fajl: 'allomas-fiz11-4-k1.html', tarolo: 'rf-allomas-fiz11-4-k1', kotelezo: 5, allapot: 'aktiv' },
        { id: 'fiz11-4-k2', cim: 'KG2 · A centripetális erő', forma: 'lap',
          alcim: '15 döntéses feladat (kötelező: otthoni 6–10.; órai 1–5. ismétlésre; bónusz 11–15.): esős kanyar, Rotor, kúpinga, kanyarodó repülőgép (2015. okt. emelt érettségi), döntött pálya, vödör, hullámvasút…',
          fajl: 'allomas-fiz11-4-k2.html', tarolo: 'rf-allomas-fiz11-4-k2', kotelezo: 5, allapot: 'aktiv', elofeltetel: [] },
        { id: 'fiz11-4-k3', cim: 'KG3 · Gravitációs erő és mező', alcim: 'Tervezés alatt.', allapot: 'terv' },
        { id: 'fiz11-4-k4', cim: 'KG4 · Kepler-törvények, műholdak', alcim: 'Tervezés alatt (benne: 2012. májusi emelt érettségi – műhold).', allapot: 'terv' },
        { id: 'fiz11-4-k5', cim: 'KG5 · Súly, súlytalanság, kozmikus sebességek', alcim: 'Tervezés alatt.', allapot: 'terv' },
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
    teruletlabor: { cim: 'Területlabor: (a + b)²', tema: 'alg3', targy: 'mat',
      leiras: 'Csúszkával állítsd az a és b hosszát: a négyzet négy részre esik, és a képlet minden tagja élőben számolódik.' },
    mozgas: { cim: 'Két autó: egyenletes mozgás', tema: 'kin1', targy: 'fiz',
      leiras: 'Két autó indul különböző helyről, különböző sebességgel. Hol és mikor találkoznak? Az út–idő grafikonon a két egyenes metszéspontja a válasz.' },
    'k1-hold': { cim: 'A Hold pályája: előrehaladás és „esés”', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k1.html#szim-6', lecke: 'fiz11-4-k1', feladat: '6. feladat', leiras: 'Kövesd a Holdat a pályáján: mennyit halad előre, és mennyit „esik” a Föld felé ugyanannyi idő alatt? Az esés a centripetális gyorsulásból jön.' },
    'k1-valto': { cim: 'Kerékpárváltó: fogszám és sebesség', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k1.html#szim-7', lecke: 'fiz11-4-k1', feladat: '7. feladat', leiras: 'Állítsd a lánckerekek fogszámát és a pedálozás ütemét: hogyan függ ettől a hátsó kerék fordulatszáma és a kerékpár sebessége?' },
    'k1-kerekek': { cim: 'Óriáskerekek: sebesség és centripetális gyorsulás', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k1.html#szim-8', lecke: 'fiz11-4-k1', feladat: '8. feladat', leiras: 'Két óriáskerék különböző sugárral és keringési idővel: melyik kabin gyorsabb, és melyikben nagyobb a centripetális gyorsulás?' },
    'k1-fold': { cim: 'Budapest a forgó Földön', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k1.html#szim-9', lecke: 'fiz11-4-k1', feladat: '9. feladat', leiras: 'A földrajzi szélesség függvényében: mekkora sugarú körön, mekkora sebességgel és gyorsulással kering egy pont a Föld forgása miatt?' },
    'k1-centrifuga': { cim: 'Centrifugálás: fordulatszám-program', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k1.html#szim-10', lecke: 'fiz11-4-k1', feladat: '10. feladat', leiras: 'A mosógép dobjának fordulatszám–idő grafikonja; leolvasható az aktuális fordulatszám, a fordulatok száma és a ruhára ható gyorsulás.' },
    'k2-kanyar': { cim: 'Esős kanyar: tapadás a vízszintes kanyarban', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-1', lecke: 'fiz11-4-k2', feladat: '1. feladat', leiras: 'Sebesség, kanyarsugár, tapadási együttható: mikor elég a súrlódás a kanyarodáshoz, és mikor csúszik ki az autó?' },
    'k2-rotor': { cim: 'A Rotor: tapadás a forgó falon', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-2', lecke: 'fiz11-4-k2', feladat: '2. feladat', leiras: 'Mekkora fordulatszámnál marad fenn az utas a falon, ha kihúzzák alóla a padlót? A nyomóerő adja a centripetális erőt, a súrlódás tartja meg.' },
    'k2-kupinga': { cim: 'Kúpinga a patak fölött', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-3', lecke: 'fiz11-4-k2', feladat: '3. feladat', leiras: 'A kilendülés szögétől függ a kötélerő és a sebesség: meddig bírja a kötél?' },
    'k2-repulo': { cim: 'Kanyarodó repülőgép – szimulátor', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2-repulo.html', lecke: 'fiz11-4-k2', feladat: '4. feladat (2015. okt. emelt érettségi)', leiras: 'Dőlésszög, sebesség, fordulókör sugara: a felhajtóerő és a nehézségi erő eredője adja a centripetális erőt.' },
    'k2-dontott': { cim: 'Döntött versenypálya', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-5', lecke: 'fiz11-4-k2', feladat: '5. feladat', leiras: 'Döntött kanyar keresztmetszete: a nyomóerő és a nehézségi erő eredője – milyen sebességnél nem kell súrlódás?' },
    'k2-vodor': { cim: 'Vödör függőleges körpályán', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-6', lecke: 'fiz11-4-k2', feladat: '6. feladat', leiras: 'Mekkora periódusidőnél ömlik ki a víz a pálya tetején? Kötélerő a pálya különböző pontjain.' },
    'k2-hullamvasut': { cim: 'Hullámvasút-hurok', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-7', lecke: 'fiz11-4-k2', feladat: '7. feladat', leiras: 'A hurok sugara és a sebesség: mekkora erővel nyomja az ülés az utast alul és felül?' },
    'k2-autopalya': { cim: 'Autópálya-kanyar', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-8', lecke: 'fiz11-4-k2', feladat: '8. feladat', leiras: 'Enyhén döntött autópálya-kanyar: tervezési sebesség és a szükséges súrlódás.' },
    'k2-kupinga2': { cim: 'Kúpinga: periódusidő és szög', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-9', lecke: 'fiz11-4-k2', feladat: '9. feladat', leiras: 'A periódusidő állításával változik a kilendülés szöge és a fonálerő.' },
    'k2-kiskocsi': { cim: 'Erőmérős forgó kiskocsi', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-10', lecke: 'fiz11-4-k2', feladat: '10. feladat', leiras: 'Tömeg, fordulatszám, sugár: mekkora erőt mutat az erőmérő? A centripetális erő mérése.' },
    'k2-dontott-surl': { cim: 'Döntött kanyar súrlódással', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-11', lecke: 'fiz11-4-k2', feladat: '11. feladat', leiras: 'Döntött pálya és súrlódás együtt: a legkisebb és a legnagyobb biztonságos sebesség.' },
    'k2-plato': { cim: 'Láda a platón a kanyarban', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-12', lecke: 'fiz11-4-k2', feladat: '12. feladat', leiras: 'Mikor csúszik meg a platón a láda, ha az autó kanyarodik?' },
    'k2-gyongy': { cim: 'Gyöngy a forgó karikán', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-13', lecke: 'fiz11-4-k2', feladat: '13. feladat', leiras: 'A karika fordulatszámától függően hol áll meg a gyöngy? Egy meglepő határfordulatszám.' },
    'k2-tolcser': { cim: 'Érme a gyűjtőtölcsérben', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-14', lecke: 'fiz11-4-k2', feladat: '14. feladat', leiras: 'Kúp alakú tölcsérben keringő érme: a sugár és a sebesség kapcsolata.' },
    'k2-bicikli': { cim: 'Kanyarodó kerékpáros', tema: 'fiz11-4', targy: 'fiz', fajl: 'allomas-fiz11-4-k2.html#szim-15', lecke: 'fiz11-4-k2', feladat: '15. feladat', leiras: 'Miért dől be a kerékpáros a kanyarban? A dőlésszög és a sebesség kapcsolata.' }
  },

  /* Összefoglaló ábrák – az osszefoglalo-fiz11.html táblái (atlasz-stílusú, színes képlettár) */
  abrak: {
    fiz11: { fajl: 'osszefoglalo-fiz11.html', fejezetek: [
      { id: 'kin', cim: 'I. Kinematika', tablak: ['A sebesség–idő grafikon: meredekség és terület', 'Mozgásgrafikonok kapcsolata', 'Négyzetes úttörvény – az 1 : 3 : 5 szabály', 'Vízszintes hajítás: két független mozgás'] },
      { id: 'din', cim: 'II. Dinamika', tablak: ['Newton törvényei', 'Erők a lejtőn', 'Súrlódás: tapadás és csúszás', 'Rugóerő és rugók kapcsolása'] },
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
