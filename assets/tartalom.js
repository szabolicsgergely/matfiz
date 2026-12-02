/* ================================================================
   TARTALOMJEGYZÉK – a weboldal összes tartalmának nyilvántartása.
   Ezt a fájlt bővíti a kódoló (új állomás, elmélet, szimuláció) és a
   könyvtáros (könyvtári tételek). A főoldal és a témaoldalak ebből épülnek.
   Képletek a szövegben: $…$ (pl. $(a+b)^2$). A változók és tagok a
   színsorrend szerint színeződnek, szakaszonként újrakezdve.
   ================================================================ */
window.RF = {
  verzio: '2026-11-24',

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
    ['m12-1', 'm12-2'], ['m12-2', 'm12-3'], ['m12-e1', 'm12-e2']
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
      leiras: 'Két autó indul különböző helyről, különböző sebességgel. Hol és mikor találkoznak? Az út–idő grafikonon a két egyenes metszéspontja a válasz.' }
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
