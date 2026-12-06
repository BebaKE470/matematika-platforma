// Príprava na kontrolnú písomnú prácu · 1. ročník · Čísla, premenné, výrazy · celý celok (hodiny 28–36).
//
// Samostatná písomka s JEDNOU skupinou (bez delenia na A a B). Rovnaká stavba ako skrátená
// ostrá písomka 1-u03-h037s (8 úloh, 31 b, bez bonusu), ale iné zadania. Spúšťa sa osobitne
// zo záznamu 1-u03-h037p v registri.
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
// Poradie definícií: 0 násobok, 1 základ, 2 prvočíslo, 3 jedno percento, 4 zložené číslo (navyše).
const DEFS = [
  'číslo, ktoré vznikne vynásobením daného čísla prirodzeným číslom',
  'celok, z ktorého percentá počítame (zodpovedá 100 %)',
  'prirodzené číslo väčšie ako 1, ktoré má práve dvoch deliteľov: 1 a samo seba',
  'jedna stotina základu',
  'prirodzené číslo väčšie ako 1, ktoré má aspoň troch deliteľov',
];
const Q_DEFS = 'Ku každému pojmu vyber jeho definíciu. Jedna definícia je navyše.';

module.exports = {
  id: '1-u03-h037p',
  title: 'Príprava na písomku: Čísla, premenné, výrazy',
  minutes: 45,
  printStepLabels: true,
  instructions: [
    'Toto je príprava na písomku, nie ostrá písomka. Úlohy pokrývajú celý tematický celok Čísla, premenné, výrazy.',
    'Úlohy sú rozdelené na kroky. Pri každej úlohe vyplň všetky kroky. Za každý správny krok získaš body, aj keď neskôr urobíš chybu.',
    'Počítaj na papieri a do aplikácie prepisuj výsledky krokov. Pri úlohách s viacerými číslami píš každé číslo do osobitného políčka. Percentá zapisuj ako číslo bez znaku %.',
    'Odpovede sa ukladajú priebežne. Na konci stlač „Odovzdať“.',
  ],

  groups: {
    A: {
      tasks: [
        { id: 'u1', title: 'Úloha 1: Pojmy a definície', question: Q_DEFS,
          steps: [
            { id: 's1', label: 'jedno percento', kind: 'choice', options: DEFS, points: 1 },
            { id: 's2', label: 'prvočíslo', kind: 'choice', options: DEFS, points: 1 },
            { id: 's3', label: 'základ pri počítaní s percentami', kind: 'choice', options: DEFS, points: 1 },
            { id: 's4', label: 'násobok čísla', kind: 'choice', options: DEFS, points: 1 },
          ] },
        { id: 'u2', title: 'Úloha 2: Kritériá deliteľnosti',
          question: 'Použi kritériá deliteľnosti, nemusíš deliť.', onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: 'Ktoré z čísel 2, 3, 4, 5, 6, 9, 10 delia číslo 1 485?', kind: 'set', points: 1 },
            { id: 's2', label: 'Aká číslica patrí na miesto štvorčeka, aby bolo trojciferné číslo 61□ deliteľné 9?', kind: 'number', points: 1 },
            { id: 's3', label: 'Je číslo 3 216 deliteľné číslom 4?', kind: 'choice', options: YESNO, points: 1 },
            { id: 's4', label: 'Je číslo 7 245 deliteľné číslom 3?', kind: 'choice', options: YESNO, points: 1 },
          ] },
        { id: 'u3', title: 'Úloha 3: Rozklad, NSD a NSN',
          question: 'Čísla 180 a 126 rozlož na súčin prvočísel (na papieri), potom odpovedz.', onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: 'Ktoré rôzne prvočísla sa vyskytujú v rozklade čísla 180?', kind: 'set', points: 1 },
            { id: 's2', label: 'Ktoré rôzne prvočísla sa vyskytujú v rozklade čísla 126?', kind: 'set', points: 1 },
            { id: 's3', label: 'NSD – D(180, 126)', kind: 'number', points: 1 },
            { id: 's4', label: 'NSN – n(180, 126)', kind: 'number', points: 1 },
            { id: 's5', label: 'Je číslo 91 prvočíslo?', kind: 'choice', options: YESNO, points: 1 },
          ] },
        { id: 'u4', title: 'Úloha 4: Slovná úloha s NSD a NSN',
          question: '4a) Učiteľka má 54 ceruziek a 90 zošitov. Chce vytvoriť rovnaké balíčky tak, aby rozdala všetko a balíčkov bolo čo najviac.\n\n4b) Autobus A odchádza zo zastávky každých 15 minút, autobus B každých 20 minút. O 7:00 odišli obidva súčasne.',
          steps: [
            { id: 's1', label: '4a) Aký najväčší počet balíčkov môže vytvoriť?', kind: 'number', points: 1 },
            { id: 's2', label: '4a) Koľko ceruziek bude v jednom balíčku?', kind: 'number', points: 1 },
            { id: 's3', label: '4b) Za koľko minút od 7:00 odídu obidva autobusy opäť súčasne?', kind: 'number', points: 1 },
          ] },
        { id: 'u5', title: 'Úloha 5: Číselné množiny', question: Q_SETS,
          steps: [
            { id: 's1', label: '−12/3', kind: 'choice', options: SETS, points: 1 },
            { id: 's2', label: '√3', kind: 'choice', options: SETS, points: 1 },
            { id: 's3', label: '18/6', kind: 'choice', options: SETS, points: 1 },
            { id: 's4', label: '0,666… (šestky sa stále opakujú)', kind: 'choice', options: SETS, points: 1 },
            { id: 's5', label: 'Tvrdenie: „Každé celé číslo je aj racionálne číslo.“', kind: 'choice', options: TRUTH, points: 1 },
          ] },
        { id: 'u6', title: 'Úloha 6: Vlastnosti operácií', question: Q_LAWS, onlineNote: NOTE_SET,
          steps: [
            { id: 's1', label: '4 · 37 · 25 = ?', kind: 'number', points: 1 },
            { id: 's2', label: '4 · 37 · 25: ktoré vlastnosti si použil?', kind: 'set', points: 1 },
            { id: 's3', label: '99 · 14 = ?', kind: 'number', points: 1 },
            { id: 's4', label: '99 · 14: ktoré vlastnosti si použil?', kind: 'set', points: 1 },
          ] },
        { id: 'u7', title: 'Úloha 7: Percentá',
          question: 'Percentá zapíš ako číslo bez znaku %.',
          steps: [
            { id: 's1', label: 'Koľko je 15 % z 240?', kind: 'number', points: 1 },
            { id: 's2', label: '12 % z istého čísla je 18. Aké je to číslo?', kind: 'number', points: 1 },
            { id: 's3', label: 'Koľko percent zo 180 je 45? (odpoveď v %)', kind: 'number', points: 1 },
          ] },
        { id: 'u8', title: 'Úloha 8: Percentá z praxe',
          question: 'Tovar stál pôvodne 250 €. Najprv sa zlacnil o 20 %, potom sa cena po zľave zvýšila o 10 % (počíta sa z ceny po zľave). Ceny zapisuj v eurách bez značky €.',
          steps: [
            { id: 's1', label: 'Cena po zľave 20 %', kind: 'number', points: 1 },
            { id: 's2', label: 'Cena po následnom zvýšení o 10 %', kind: 'number', points: 1 },
            { id: 's3', label: 'O koľko eur je konečná cena nižšia ako pôvodná?', kind: 'number', points: 1 },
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
      // DEFS: poradie definície od 0
      u1: { s1: '3', s2: '2', s3: '1', s4: '0' },
      u2: { s1: ['3', '5', '9'], s2: '2', s3: '0', s4: '0' },
      u3: { s1: ['2', '3', '5'], s2: ['2', '3', '7'], s3: '18', s4: '1260', s5: '1' },
      u4: { s1: '18', s2: '3', s3: '60' },
      u5: { s1: '1', s2: '3', s3: '0', s4: '2', s5: '0' },
      u6: { s1: '3700', s2: ['1', '2'], s3: '1386', s4: ['3'] },
      u7: { s1: '36', s2: '150', s3: '25' },
      u8: { s1: '200', s2: '220', s3: '30' },
    },
  },
};
