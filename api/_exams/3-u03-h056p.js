// Príprava na kontrolnú písomnú prácu · 3. ročník · Stereometria – metrické úlohy, skupiny A a B.
// Rovnaká stavba ako písomka 3-u03-h056b, iné čísla. Súbor je zámerne MIMO verejných statických súborov.

const TRUTH = ['pravda', 'nepravda'];
// zostavenie úlohy a kľúča z jedného zápisu (rovnaké id a typy pre skupiny A a B)
function build(spec) {
  const tasks = [];
  const key = {};
  for (const t of spec) {
    const steps = [];
    key[t.id] = {};
    for (const s of t.steps) {
      const step = { id: s.id, label: s.label, kind: s.kind, points: s.points || 1 };
      if (s.suffix) step.suffix = s.suffix;
      if (s.kind === 'choice') {
        step.options = s.options;
        const i = s.options.indexOf(s.ans);
        if (i < 0) throw new Error(t.id + '/' + s.id + ': odpoveď nie je v options');
        key[t.id][s.id] = String(i);
      } else key[t.id][s.id] = s.ans;
      steps.push(step);
    }
    tasks.push({ id: t.id, title: t.title, question: t.question, steps });
  }
  return { tasks, key };
}
const num = (id, label, ans) => ({ id, label, kind: 'number', ans });
const pi = (id, label, ans) => ({ id, label, kind: 'number', suffix: 'π', ans });
const cho = (id, label, options, ans) => ({ id, label, kind: 'choice', options, ans });

function group(d) {
  return build([
    { id: 'u1', title: 'Úloha 1: Kocka a kváder', question: d.u1.q, steps: [
      num('s1', 'Objem kocky (cm³)', d.u1.a[0]), num('s2', 'Povrch kocky (cm²)', d.u1.a[1]),
      num('s3', 'Objem kvádra (cm³)', d.u1.a[2]), num('s4', 'Povrch kvádra (cm²)', d.u1.a[3]),
      num('s5', 'Dĺžka telesovej uhlopriečky kvádra (cm)', d.u1.a[4]) ] },
    { id: 'u2', title: 'Úloha 2: Hranol', question: d.u2.q, steps: [
      num('s1', 'Obsah podstavy (cm²)', d.u2.a[0]), num('s2', 'Objem hranola (cm³)', d.u2.a[1]),
      num('s3', 'Obsah plášťa (cm²)', d.u2.a[2]), num('s4', 'Povrch hranola (cm²)', d.u2.a[3]) ] },
    { id: 'u3', title: 'Úloha 3: Valec', question: d.u3.q, steps: [
      pi('s1', 'Objem valca (v cm³, zapíš číslo pred π)', d.u3.a[0]), pi('s2', 'Obsah plášťa (v cm², číslo pred π)', d.u3.a[1]),
      pi('s3', 'Povrch valca (v cm², číslo pred π)', d.u3.a[2]), num('s4', d.u3.l4, d.u3.a[3]) ] },
    { id: 'u4', title: 'Úloha 4: Kužeľ', question: d.u4.q, steps: [
      num('s1', 'Strana kužeľa s (cm)', d.u4.a[0]), pi('s2', 'Objem kužeľa (v cm³, číslo pred π)', d.u4.a[1]),
      pi('s3', 'Obsah plášťa (v cm², číslo pred π)', d.u4.a[2]), pi('s4', 'Povrch kužeľa (v cm², číslo pred π)', d.u4.a[3]) ] },
    { id: 'u5', title: 'Úloha 5: Pravidelný štvorboký ihlan', question: d.u5.q, steps: [
      num('s1', 'Výška bočnej steny vₛ (cm)', d.u5.a[0]), num('s2', 'Objem ihlana (cm³)', d.u5.a[1]),
      num('s3', 'Obsah plášťa (cm²)', d.u5.a[2]), num('s4', 'Povrch ihlana (cm²)', d.u5.a[3]) ] },
    { id: 'u6', title: 'Úloha 6: Zrezaný kužeľ', question: d.u6.q, steps: [
      num('s1', 'Strana s (cm)', d.u6.a[0]), pi('s2', 'Objem (v cm³, číslo pred π)', d.u6.a[1]),
      pi('s3', 'Obsah plášťa (v cm², číslo pred π)', d.u6.a[2]), pi('s4', 'Povrch (v cm², číslo pred π)', d.u6.a[3]) ] },
    { id: 'u7', title: 'Úloha 7: Guľa', question: d.u7.q, steps: [
      pi('s1', 'Objem gule (v cm³, číslo pred π)', d.u7.a[0]), pi('s2', 'Povrch gule (v cm², číslo pred π)', d.u7.a[1]),
      num('s3', d.u7.l3, d.u7.a[2]) ] },
    { id: 'u8', title: 'Úloha 8: Nádrž', question: d.u8.q, steps: [
      num('s1', 'Koľko litrov sa zmestí do plnej nádrže?', d.u8.a[0]), num('s2', d.u8.l2, d.u8.a[1]), num('s3', 'Koľko litrov ešte chýba do plnej nádrže?', d.u8.a[2]) ] },
    { id: 'u9', title: 'Bonus: Guľa vo valci', question: d.u9.q, steps: [
      pi('s1', 'Objem valca (v cm³, číslo pred π)', d.u9.a[0]), pi('s2', 'Objem gule (v cm³, číslo pred π)', d.u9.a[1]) ] },
  ]);
}

const A = group({
 "u1": {
  "q": "Kocka má hranu 4 cm. Kváder má rozmery 3 cm, 4 cm a 12 cm.",
  "a": [
   "64",
   "96",
   "144",
   "192",
   "13"
  ]
 },
 "u2": {
  "q": "Kolmý trojboký hranol má podstavu pravouhlý trojuholník s odvesnami 9 cm a 12 cm a preponou 15 cm. Výška hranola je 10 cm.",
  "a": [
   "54",
   "540",
   "360",
   "468"
  ]
 },
 "u3": {
  "q": "Valec má polomer 4 cm a výšku 9 cm.",
  "l4": "Iný valec má polomer 5 cm a objem 100π cm³. Aká je jeho výška (cm)?",
  "a": [
   "144",
   "72",
   "104",
   "4"
  ]
 },
 "u4": {
  "q": "Kužeľ má polomer 5 cm a výšku 12 cm.",
  "a": [
   "13",
   "100",
   "65",
   "90"
  ]
 },
 "u5": {
  "q": "Pravidelný štvorboký ihlan má podstavnú hranu 6 cm a výšku 4 cm.",
  "a": [
   "5",
   "48",
   "60",
   "96"
  ]
 },
 "u6": {
  "q": "Zrezaný kužeľ má polomery podstáv 10 cm a 7 cm a výšku 4 cm.",
  "a": [
   "5",
   "292",
   "85",
   "234"
  ]
 },
 "u7": {
  "q": "Guľa má polomer 9 cm.",
  "l3": "Iná guľa má objem 32π/3 cm³. Aký je jej polomer (cm)?",
  "a": [
   "972",
   "324",
   "2"
  ]
 },
 "u8": {
  "q": "Bazén tvaru kvádra má vnútorné rozmery 8 m, 5 m a 2 m. Nalejeme do neho 50 000 litrov vody.",
  "l2": "Do akej výšky (v cm) siaha hladina?",
  "a": [
   "80000",
   "125",
   "30000"
  ]
 },
 "u9": {
  "q": "Guľa s polomerom 6 cm je vpísaná do valca (dotýka sa podstáv aj plášťa).",
  "a": [
   "432",
   "288"
  ]
 }
});
const B = group({
 "u1": {
  "q": "Kocka má hranu 7 cm. Kváder má rozmery 2 cm, 3 cm a 6 cm.",
  "a": [
   "343",
   "294",
   "36",
   "72",
   "7"
  ]
 },
 "u2": {
  "q": "Kolmý trojboký hranol má podstavu pravouhlý trojuholník s odvesnami 8 cm a 15 cm a preponou 17 cm. Výška hranola je 6 cm.",
  "a": [
   "60",
   "360",
   "240",
   "360"
  ]
 },
 "u3": {
  "q": "Valec má polomer 3 cm a výšku 10 cm.",
  "l4": "Iný valec má polomer 2 cm a objem 36π cm³. Aká je jeho výška (cm)?",
  "a": [
   "90",
   "60",
   "78",
   "9"
  ]
 },
 "u4": {
  "q": "Kužeľ má polomer 12 cm a výšku 5 cm.",
  "a": [
   "13",
   "240",
   "156",
   "300"
  ]
 },
 "u5": {
  "q": "Pravidelný štvorboký ihlan má podstavnú hranu 24 cm a výšku 5 cm.",
  "a": [
   "13",
   "960",
   "624",
   "1200"
  ]
 },
 "u6": {
  "q": "Zrezaný kužeľ má polomery podstáv 11 cm a 5 cm a výšku 8 cm.",
  "a": [
   "10",
   "536",
   "160",
   "306"
  ]
 },
 "u7": {
  "q": "Guľa má polomer 12 cm.",
  "l3": "Iná guľa má objem 500π/3 cm³. Aký je jej polomer (cm)?",
  "a": [
   "2304",
   "576",
   "5"
  ]
 },
 "u8": {
  "q": "Bazén tvaru kvádra má vnútorné rozmery 6 m, 4 m a 1,5 m. Nalejeme do neho 18 000 litrov vody.",
  "l2": "Do akej výšky (v cm) siaha hladina?",
  "a": [
   "36000",
   "75",
   "18000"
  ]
 },
 "u9": {
  "q": "Guľa s polomerom 9 cm je vpísaná do valca (dotýka sa podstáv aj plášťa).",
  "a": [
   "1458",
   "972"
  ]
 }
});

module.exports = {
  id: '3-u03-h056p',
  title: 'Príprava na písomku: Stereometria',
  minutes: 45,
  printStepLabels: true,
  instructions: [
    'Toto je príprava na písomku. Má rovnakú stavbu ako písomka, len iné čísla. Potom spolu rozoberieme chyby.',
    'Úlohy sú rozdelené na kroky. Pri každej úlohe vyplň všetky kroky. Za každý správny krok získaš body, aj keď neskôr urobíš chybu.',
    'Počítaj a kresli na papier (náčrt veľmi pomáha), do aplikácie prepisuj výsledky krokov. Jednotky nezapisuj, sú uvedené pri každom kroku. Zlomky zapisuj v tvare a/b, desatinné čísla s čiarkou alebo bodkou.',
    'Pri telesách s π zapisuj iba číslo pred π: pre 36π napíš 36, pre 32π/3 napíš 32/3. Odpovede sa ukladajú priebežne. Na konci stlač „Odovzdať“. Úloha 9 je bonusová.',
  ],
  groups: { A: { tasks: A.tasks }, B: { tasks: B.tasks } },
  bonusTasks: ['u9'],
  reflection: {
    prompt: 'Ako ti išli jednotlivé časti? Označ, nie je to známka.',
    skills: ['kocka a kváder', 'hranol a valec', 'kužeľ a ihlan', 'zrezané telesá', 'guľa', 'slovná úloha s litrami'],
  },
  key: { A: A.key, B: B.key },
};
