// Skrátená kontrolná písomná práca · 1. ročník · Čísla, premenné, výrazy · celý celok (hodiny 28–36),
// skupiny A a B. 31 b, 45 min, bez bonusu. Zodpovedá Word písomke Pisomka_skratena_A/B
// (zdrojove-materialy/Čísla premenné výrazy). Skupiny A a B majú rovnaké id úloh a krokov,
// rovnaké `kind` a `points` (kontroluje tools/audit.mjs).
//
// Súbor je zámerne MIMO verejných statických súborov (pozri 1-u02-h023b.js).
//
// Hodnoty v `key`:
//   kind 'number' → reťazec; kind 'set' → pole reťazcov; kind 'choice' → poradie možnosti od 0.

const YESNO = ['áno', 'nie'];
const TRUTH = ['pravda', 'nepravda'];
const SETS = ['N', 'Z', 'Q', 'I'];
const NOTE_SET = 'Každé číslo napíš do osobitného políčka.';
const Q_SETS = 'Pre každé číslo vyber najmenšiu množinu, do ktorej patrí: N (prirodzené), Z (celé), Q (racionálne) alebo I (iracionálne). Platí N ⊂ Z ⊂ Q, množina I je mimo nich.';
const Q_LAWS = 'Vypočítaj výhodne (využi vlastnosti operácií). Výsledok napíš do políčka. Pri vlastnostiach napíš čísla použitých vlastností: 1 komutatívnosť, 2 asociatívnosť, 3 distributívnosť.';
const DEFS_A = [
  'celok, z ktorého percentá počítame (zodpovedá 100 %)',
  'prirodzené číslo väčšie ako 1, ktoré má aspoň troch deliteľov',
  'prirodzené číslo väčšie ako 1, ktoré má práve dvoch deliteľov: 1 a samo seba',
  'jedna stotina základu',
  'číslo, ktoré vznikne vynásobením daného čísla prirodzeným číslom',
];
const DEFS_B = [
  'číslo, ktoré vznikne vynásobením daného čísla prirodzeným číslom',
  'jedna stotina základu',
  'prirodzené číslo väčšie ako 1, ktoré má práve dvoch deliteľov: 1 a samo seba',
  'prirodzené číslo väčšie ako 1, ktoré má aspoň troch deliteľov',
  'celok, z ktorého percentá počítame (zodpovedá 100 %)',
];
const Q_DEFS = 'Ku každému pojmu vyber jeho definíciu. Jedna definícia je navyše.';

module.exports = {
  id: '1-u03-h037s',
  title: 'Kontrolná písomná práca (skrátená): Čísla, premenné, výrazy',
  minutes: 45,
  printStepLabels: true,
  instructions: [
    'Úlohy sú rozdelené na kroky. Pri každej úlohe vyplň všetky kroky. Za každý správny krok získaš body, aj keď neskôr urobíš chybu.',
    'Počítaj na papieri a do aplikácie prepisuj výsledky krokov. Pri úlohách s viacerými číslami píš každé číslo do osobitného políčka. Percentá zapisuj ako číslo bez znaku %.',
    'Odpovede sa ukladajú priebežne. Na konci stlač „Odovzdať“.',
  ],

  groups: {
    A: {
      tasks: [
        { id: 'u1', title: 'Úloha 1: Pojmy a definície', question: Q_DEFS,
          steps: [
            { id: 's1', label: 'jedno percento', kind: 'choice', options: DEFS_A, points: 1 },
            { id: 's2', label: 'prvočíslo', kind: 'choice', options: DEFS_A, points: 1 },
            { id: 's3', label: 'základ pri počítaní s percentami', kind: 'choice', options: DEFS_A, points: 1 },
            { id: 's4', label: 'násobok čísla', kind: 'choice', options: DEFS_A, points: 1 },
          ] },
        { id: 'u2', title: 'Úloha 2: Kritériá deliteľnosti',
          question: 'Použi kritériá deliteľnosti, nemusíš deliť.', onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: 'Ktoré z čísel 2, 3, 4, 5, 6, 9, 10 delia číslo 6 420?', kind: 'set', points: 1 },
            { id: 's2', label: 'Aká číslica patrí na miesto štvorčeka, aby bolo trojciferné číslo 73□ deliteľné 9?', kind: 'number', points: 1 },
            { id: 's3', label: 'Je číslo 5 128 deliteľné číslom 4?', kind: 'choice', options: YESNO, points: 1 },
            { id: 's4', label: 'Je číslo 4 835 deliteľné číslom 3?', kind: 'choice', options: YESNO, points: 1 },
          ] },
        { id: 'u3', title: 'Úloha 3: Rozklad, NSD a NSN',
          question: 'Čísla 252 a 210 rozlož na súčin prvočísel (na papieri), potom odpovedz.', onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: 'Ktoré rôzne prvočísla sa vyskytujú v rozklade čísla 252?', kind: 'set', points: 1 },
            { id: 's2', label: 'Ktoré rôzne prvočísla sa vyskytujú v rozklade čísla 210?', kind: 'set', points: 1 },
            { id: 's3', label: 'NSD – D(252, 210)', kind: 'number', points: 1 },
            { id: 's4', label: 'NSN – n(252, 210)', kind: 'number', points: 1 },
            { id: 's5', label: 'Je číslo 87 prvočíslo?', kind: 'choice', options: YESNO, points: 1 },
          ] },
        { id: 'u4', title: 'Úloha 4: Slovná úloha s NSD a NSN',
          question: '4a) Učiteľ má 72 pier a 108 zošitov. Chce vytvoriť rovnaké balíčky tak, aby rozdal všetko a balíčkov bolo čo najviac.\n\n4b) Električka A odchádza zo zastávky každých 12 minút, električka B každých 18 minút. O 6:00 odišli obe súčasne.',
          steps: [
            { id: 's1', label: '4a) Aký najväčší počet balíčkov môže vytvoriť?', kind: 'number', points: 1 },
            { id: 's2', label: '4a) Koľko pier bude v jednom balíčku?', kind: 'number', points: 1 },
            { id: 's3', label: '4b) Za koľko minút od 6:00 odídu obe električky opäť súčasne?', kind: 'number', points: 1 },
          ] },
        { id: 'u5', title: 'Úloha 5: Číselné množiny', question: Q_SETS,
          steps: [
            { id: 's1', label: '−20/4', kind: 'choice', options: SETS, points: 1 },
            { id: 's2', label: '√2', kind: 'choice', options: SETS, points: 1 },
            { id: 's3', label: '21/3', kind: 'choice', options: SETS, points: 1 },
            { id: 's4', label: '0,111… (jednotky sa stále opakujú)', kind: 'choice', options: SETS, points: 1 },
            { id: 's5', label: 'Tvrdenie: „Každé racionálne číslo je aj celé číslo.“', kind: 'choice', options: TRUTH, points: 1 },
          ] },
        { id: 'u6', title: 'Úloha 6: Vlastnosti operácií', question: Q_LAWS, onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: '25 · 19 · 4 = ?', kind: 'number', points: 1 },
            { id: 's2', label: '25 · 19 · 4: ktoré vlastnosti si použil?', kind: 'set', points: 1 },
            { id: 's3', label: '99 · 16 = ?', kind: 'number', points: 1 },
            { id: 's4', label: '99 · 16: ktoré vlastnosti si použil?', kind: 'set', points: 1 },
          ] },
        { id: 'u7', title: 'Úloha 7: Percentá',
          question: 'Percentá zapíš ako číslo bez znaku %.',
          steps: [
            { id: 's1', label: 'Koľko je 35 % zo 120?', kind: 'number', points: 1 },
            { id: 's2', label: '8 % z istého čísla je 24. Aké je to číslo?', kind: 'number', points: 1 },
            { id: 's3', label: 'Koľko percent zo 120 je 54? (odpoveď v %)', kind: 'number', points: 1 },
          ] },
        { id: 'u8', title: 'Úloha 8: Percentá z praxe',
          question: 'Tovar stál pôvodne 400 €. Najprv sa zlacnil o 25 %, potom sa cena po zľave zvýšila o 20 % (počíta sa z ceny po zľave). Ceny zapisuj v eurách bez značky €.',
          steps: [
            { id: 's1', label: 'Cena po zľave 25 %', kind: 'number', points: 1 },
            { id: 's2', label: 'Cena po následnom zvýšení o 20 %', kind: 'number', points: 1 },
            { id: 's3', label: 'O koľko eur je konečná cena nižšia ako pôvodná?', kind: 'number', points: 1 },
          ] },
      ],
    },

    B: {
      tasks: [
        { id: 'u1', title: 'Úloha 1: Pojmy a definície', question: Q_DEFS,
          steps: [
            { id: 's1', label: 'základ pri počítaní s percentami', kind: 'choice', options: DEFS_B, points: 1 },
            { id: 's2', label: 'násobok čísla', kind: 'choice', options: DEFS_B, points: 1 },
            { id: 's3', label: 'jedno percento', kind: 'choice', options: DEFS_B, points: 1 },
            { id: 's4', label: 'prvočíslo', kind: 'choice', options: DEFS_B, points: 1 },
          ] },
        { id: 'u2', title: 'Úloha 2: Kritériá deliteľnosti',
          question: 'Použi kritériá deliteľnosti, nemusíš deliť.', onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: 'Ktoré z čísel 2, 3, 4, 5, 6, 9, 10 delia číslo 3 150?', kind: 'set', points: 1 },
            { id: 's2', label: 'Aká číslica patrí na miesto štvorčeka, aby bolo trojciferné číslo 29□ deliteľné 9?', kind: 'number', points: 1 },
            { id: 's3', label: 'Je číslo 4 326 deliteľné číslom 4?', kind: 'choice', options: YESNO, points: 1 },
            { id: 's4', label: 'Je číslo 7 125 deliteľné číslom 3?', kind: 'choice', options: YESNO, points: 1 },
          ] },
        { id: 'u3', title: 'Úloha 3: Rozklad, NSD a NSN',
          question: 'Čísla 300 a 420 rozlož na súčin prvočísel (na papieri), potom odpovedz.', onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: 'Ktoré rôzne prvočísla sa vyskytujú v rozklade čísla 300?', kind: 'set', points: 1 },
            { id: 's2', label: 'Ktoré rôzne prvočísla sa vyskytujú v rozklade čísla 420?', kind: 'set', points: 1 },
            { id: 's3', label: 'NSD – D(300, 420)', kind: 'number', points: 1 },
            { id: 's4', label: 'NSN – n(300, 420)', kind: 'number', points: 1 },
            { id: 's5', label: 'Je číslo 89 prvočíslo?', kind: 'choice', options: YESNO, points: 1 },
          ] },
        { id: 'u4', title: 'Úloha 4: Slovná úloha s NSD a NSN',
          question: '4a) Predavač má 63 jabĺk a 84 hrušiek. Chce vytvoriť rovnaké košíky tak, aby rozdal všetko a košíkov bolo čo najviac.\n\n4b) Električka A odchádza zo zastávky každých 18 minút, električka B každých 24 minút. O 6:00 odišli obe súčasne.',
          steps: [
            { id: 's1', label: '4a) Aký najväčší počet košíkov môže vytvoriť?', kind: 'number', points: 1 },
            { id: 's2', label: '4a) Koľko jabĺk bude v jednom košíku?', kind: 'number', points: 1 },
            { id: 's3', label: '4b) Za koľko minút od 6:00 odídu obe električky opäť súčasne?', kind: 'number', points: 1 },
          ] },
        { id: 'u5', title: 'Úloha 5: Číselné množiny', question: Q_SETS,
          steps: [
            { id: 's1', label: '−15/3', kind: 'choice', options: SETS, points: 1 },
            { id: 's2', label: 'π', kind: 'choice', options: SETS, points: 1 },
            { id: 's3', label: '40/8', kind: 'choice', options: SETS, points: 1 },
            { id: 's4', label: '0,444… (štvorky sa stále opakujú)', kind: 'choice', options: SETS, points: 1 },
            { id: 's5', label: 'Tvrdenie: „Každé celé číslo je aj prirodzené číslo.“', kind: 'choice', options: TRUTH, points: 1 },
          ] },
        { id: 'u6', title: 'Úloha 6: Vlastnosti operácií', question: Q_LAWS, onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: '20 · 17 · 5 = ?', kind: 'number', points: 1 },
            { id: 's2', label: '20 · 17 · 5: ktoré vlastnosti si použil?', kind: 'set', points: 1 },
            { id: 's3', label: '99 · 12 = ?', kind: 'number', points: 1 },
            { id: 's4', label: '99 · 12: ktoré vlastnosti si použil?', kind: 'set', points: 1 },
          ] },
        { id: 'u7', title: 'Úloha 7: Percentá',
          question: 'Percentá zapíš ako číslo bez znaku %.',
          steps: [
            { id: 's1', label: 'Koľko je 45 % zo 160?', kind: 'number', points: 1 },
            { id: 's2', label: '6 % z istého čísla je 21. Aké je to číslo?', kind: 'number', points: 1 },
            { id: 's3', label: 'Koľko percent zo 160 je 64? (odpoveď v %)', kind: 'number', points: 1 },
          ] },
        { id: 'u8', title: 'Úloha 8: Percentá z praxe',
          question: 'Tovar stál pôvodne 700 €. Najprv sa zlacnil o 10 %, potom sa cena po zľave zvýšila o 20 % (počíta sa z ceny po zľave). Ceny zapisuj v eurách bez značky €.',
          steps: [
            { id: 's1', label: 'Cena po zľave 10 %', kind: 'number', points: 1 },
            { id: 's2', label: 'Cena po následnom zvýšení o 20 %', kind: 'number', points: 1 },
            { id: 's3', label: 'O koľko eur je konečná cena vyššia ako pôvodná?', kind: 'number', points: 1 },
          ] },
      ],
    },
  },

  reflection: {
    prompt: 'Ako ti išli jednotlivé časti? Označ, nie je to známka.',
    skills: [
      'pojmy a ich definície',
      'kritériá deliteľnosti',
      'prvočíselný rozklad, NSD a NSN',
      'slovná úloha s NSD a NSN',
      'zaradenie čísel do N, Z, Q, I',
      'vlastnosti operácií a výhodné počítanie',
      'percentá: časť, základ, počet percent',
      'zľava a zdraženie',
    ],
  },

  key: {
    A: {
      u1: { s1: '3', s2: '2', s3: '0', s4: '4' },
      u2: { s1: ['2', '3', '4', '5', '6', '10'], s2: '8', s3: '0', s4: '1' },
      u3: { s1: ['2', '3', '7'], s2: ['2', '3', '5', '7'], s3: '42', s4: '1260', s5: '1' },
      u4: { s1: '36', s2: '2', s3: '36' },
      u5: { s1: '1', s2: '3', s3: '0', s4: '2', s5: '1' },
      u6: { s1: '1900', s2: ['1', '2'], s3: '1584', s4: ['3'] },
      u7: { s1: '42', s2: '300', s3: '45' },
      u8: { s1: '300', s2: '360', s3: '40' },
    },
    B: {
      u1: { s1: '4', s2: '0', s3: '1', s4: '2' },
      u2: { s1: ['2', '3', '5', '6', '9', '10'], s2: '7', s3: '1', s4: '0' },
      u3: { s1: ['2', '3', '5'], s2: ['2', '3', '5', '7'], s3: '60', s4: '2100', s5: '0' },
      u4: { s1: '21', s2: '3', s3: '72' },
      u5: { s1: '1', s2: '3', s3: '0', s4: '2', s5: '1' },
      u6: { s1: '1700', s2: ['1', '2'], s3: '1188', s4: ['3'] },
      u7: { s1: '72', s2: '350', s3: '40' },
      u8: { s1: '630', s2: '756', s3: '56' },
    },
  },
};
