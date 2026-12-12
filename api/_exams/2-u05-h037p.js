// Príprava na písomku · 2. ročník · Základy geometrie trojuholníkov (hodiny 33–36), skupiny A a B.
// Rovnaká stavba ako písomka 2-u05-h037b, iné čísla. Súbor je zámerne MIMO verejných statických súborov.

const YN = ['áno', 'nie'];
const TRUTH = ['pravda', 'nepravda'];
const SETS_NOTE = '';

// zostavenie úlohy a kľúča z jedného zápisu: pri `choice` sa poradie správnej možnosti nájde
// podľa textu, takže kľúč nemôže zísť z cesty so zadaním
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
        if (i < 0) throw new Error(t.id + '/' + s.id + ': správna odpoveď "' + s.ans + '" nie je v options');
        key[t.id][s.id] = String(i);
      } else {
        key[t.id][s.id] = s.ans;
      }
      steps.push(step);
    }
    tasks.push({ id: t.id, title: t.title, question: t.question, steps });
  }
  return { tasks, key };
}
const num = (id, label, ans) => ({ id, label, kind: 'number', ans });
const pi = (id, label, ans) => ({ id, label, kind: 'number', suffix: 'π', ans });
const cho = (id, label, options, ans) => ({ id, label, kind: 'choice', options, ans });

const SIM = ['sss', 'sus', 'usu', 'nie sú zhodné'];
const SIM2 = ['sú zhodné', 'sú podobné, ale zhodnosť sa z uhlov určiť nedá', 'nie sú ani podobné', 'majú rovnaký obsah'];
const ANGLE = ['ostrouhlý', 'pravouhlý', 'tupouhlý'];

function group(d) {
  return build([
    { id: 'u1', title: 'Úloha 1: Zhodnosť a podobnosť', question: d.u1.q,
      steps: [
        cho('s1', d.u1.l1, SIM, 'sss'),
        cho('s2', d.u1.l2, SIM2, SIM2[1]),
        num('s3', d.u1.l3, d.u1.k),
        num('s4', d.u1.l4, d.u1.o),
        num('s5', d.u1.l5, d.u1.s),
      ] },
    { id: 'u2', title: 'Úloha 2: Výška podľa tieňa', question: d.u2.q,
      steps: [
        num('s1', 'Koeficient podobnosti (strom ku palici, podľa tieňov)', d.u2.k),
        num('s2', 'Výška stromu (m)', d.u2.h),
        num('s3', d.u2.l3, d.u2.t),
      ] },
    { id: 'u3', title: 'Úloha 3: Uhly a klasifikácia trojuholníkov', question: 'Použi súčet uhlov v trojuholníku 180°.',
      steps: [
        num('s1', d.u3.l1, d.u3.a1),
        cho('s2', 'Klasifikácia tohto trojuholníka podľa uhlov', ANGLE, d.u3.a2),
        num('s3', d.u3.l3, d.u3.a3),
        cho('s4', d.u3.l4, d.u3.o4, d.u3.a4),
        num('s5', d.u3.l5, d.u3.a5),
      ] },
    { id: 'u4', title: 'Úloha 4: Trojuholníková nerovnosť', question: d.u4.q,
      steps: [
        num('s1', 'Tretia strana musí byť väčšia ako (cm)', d.u4.lo),
        num('s2', 'Tretia strana musí byť menšia ako (cm)', d.u4.hi),
        cho('s3', d.u4.l3, YN, 'nie'),
        num('s4', 'Koľko celých čísel (v cm) môže byť dĺžkou tretej strany?', d.u4.n),
      ] },
    { id: 'u5', title: 'Úloha 5: Radiány a oblúk', question: 'Pri prevode na radiány píš iba číslo pred π (napr. 5π/6 → 5/6). Pri oblúku píš výsledok v cm.',
      steps: [
        pi('s1', d.u5[0], d.u5[1]),
        pi('s2', d.u5[2], d.u5[3]),
        num('s3', d.u5[4], d.u5[5]),
        num('s4', d.u5[6], d.u5[7]),
        num('s5', d.u5[8], d.u5[9]),
      ] },
    { id: 'u6', title: 'Úloha 6: Podobné trojuholníky, obvod a obsah', question: d.u6.q,
      steps: [
        num('s1', 'Koeficient podobnosti (z ABC na A′B′C′)', d.u6.k),
        num('s2', 'Dĺžka najdlhšej strany A′B′C′ (cm)', d.u6.m),
        num('s3', 'Obsah A′B′C′ (cm²)', d.u6.o),
      ] },
    { id: 'u7', title: 'Úloha 7: Pravda alebo nepravda', question: 'Rozhodni o každom tvrdení.',
      steps: d.u7.map((r, i) => cho('s' + (i + 1), r[0], TRUTH, r[1])) },
    { id: 'u8', title: 'Bonus: Náročnejšie úlohy', question: 'Bonusová úloha (nezapočítava sa do maxima). Pomôž si náčrtom.',
      steps: [
        num('s1', d.u8.l1, d.u8.a1),
        num('s2', d.u8.l2, d.u8.a2),
      ] },
  ]);
}

const A = group({
 "u1": {
  "q": "Trojuholník 1 má strany 6, 9, 12 cm, trojuholník 2 má strany 4, 6, 8 cm. V krokoch 1 a 2 ide o iné dvojice trojuholníkov, ako je uvedené pri nich.",
  "l1": "Trojuholníky majú strany 4, 7, 9 cm a 9, 4, 7 cm. Podľa ktorej vety sú zhodné?",
  "l2": "Dva trojuholníky majú rovnaké všetky tri uhly (30°, 70°, 80°). Čo z toho vyplýva?",
  "l3": "Koeficient podobnosti z trojuholníka 1 na trojuholník 2",
  "k": "2/3",
  "l4": "Obvod trojuholníka 1 je 27 cm. Aký je obvod trojuholníka 2? (cm)",
  "o": "18",
  "s": "8",
  "l5": "Obsah trojuholníka 1 je 18 cm². Aký je obsah trojuholníka 2? (cm²)"
 },
 "u2": {
  "q": "Palica vysoká 1 m vrhá tieň 1,5 m. V tej istej chvíli vrhá strom tieň 12 m.",
  "k": "8",
  "h": "8",
  "l3": "Aký dlhý tieň vrhne v tej istej chvíli budova vysoká 20 m? (m)",
  "t": "30"
 },
 "u3": {
  "l1": "Trojuholník má uhly 25° a 65°. Aký je tretí uhol? (°)",
  "a1": "90",
  "a2": "pravouhlý",
  "l3": "Rovnoramenný trojuholník má uhol pri vrchole 70°. Aký je uhol pri základni? (°)",
  "a3": "55",
  "l4": "Trojuholník má uhly 120°, 30°, 30°. Ako ho klasifikujeme?",
  "o4": [
   "ostrouhlý rovnostranný",
   "tupouhlý rovnoramenný",
   "pravouhlý rovnoramenný",
   "tupouhlý rôznostranný"
  ],
  "a4": "tupouhlý rovnoramenný",
  "l5": "V trojuholníku ABC je α = 60° a β = 40°. Aký veľký je vonkajší uhol pri vrchole C? (°)",
  "a5": "100"
 },
 "u4": {
  "q": "Dve strany trojuholníka majú 3 cm a 8 cm.",
  "lo": "5",
  "hi": "11",
  "l3": "Tvoria úsečky 3 cm, 5 cm, 8 cm trojuholník?",
  "n": "5"
 },
 "u5": [
  "Preveď 90° na radiány",
  "1/2",
  "Preveď 210° na radiány",
  "7/6",
  "Preveď 5π/3 rad na stupne (°)",
  "300",
  "Preveď π/10 rad na stupne (°)",
  "18",
  "Kružnica má polomer 5 cm. Aký dlhý je oblúk so stredovým uhlom 2,4 rad? (cm)",
  "12"
 ],
 "u6": {
  "q": "Trojuholník ABC má strany 5, 12, 13 cm a obsah 30 cm². Trojuholník A′B′C′ je mu podobný a má obvod 90 cm.",
  "k": "3",
  "m": "39",
  "o": "270"
 },
 "u7": [
  [
   "Trojuholníky s dvoma zhodnými uhlami sú podobné.",
   "pravda"
  ],
  [
   "Trojuholník môže mať jeden pravý a jeden tupý uhol.",
   "nepravda"
  ],
  [
   "Úsečky 2 cm, 2 cm, 4 cm tvoria trojuholník.",
   "nepravda"
  ],
  [
   "Uhol π/3 rad je 60°.",
   "pravda"
  ]
 ],
 "u8": {
  "l1": "Podobné trojuholníky majú obsahy 27 cm² a 12 cm². Aký je koeficient podobnosti z väčšieho na menší? (zlomok)",
  "a1": "2/3",
  "l2": "Rovnoramenný trojuholník má obvod 22 cm a celočíselné strany. Koľko rôznych dĺžok ramena je možných?",
  "a2": "5"
 }
});
const B = group({
 "u1": {
  "q": "Trojuholník 1 má strany 2, 5, 6 cm, trojuholník 2 má strany 4, 10, 12 cm. V krokoch 1 a 2 ide o iné dvojice trojuholníkov, ako je uvedené pri nich.",
  "l1": "Trojuholníky majú strany 5, 8, 10 cm a 10, 5, 8 cm. Podľa ktorej vety sú zhodné?",
  "l2": "Dva trojuholníky majú rovnaké všetky tri uhly (20°, 60°, 100°). Čo z toho vyplýva?",
  "l3": "Koeficient podobnosti z trojuholníka 1 na trojuholník 2",
  "k": "2",
  "l4": "Obvod trojuholníka 1 je 13 cm. Aký je obvod trojuholníka 2? (cm)",
  "o": "26",
  "s": "20",
  "l5": "Obsah trojuholníka 1 je 5 cm². Aký je obsah trojuholníka 2? (cm²)"
 },
 "u2": {
  "q": "Palica vysoká 2 m vrhá tieň 3 m. V tej istej chvíli vrhá strom tieň 24 m.",
  "k": "8",
  "h": "16",
  "l3": "Aký dlhý tieň vrhne v tej istej chvíli budova vysoká 20 m? (m)",
  "t": "30"
 },
 "u3": {
  "l1": "Trojuholník má uhly 20° a 60°. Aký je tretí uhol? (°)",
  "a1": "100",
  "a2": "tupouhlý",
  "l3": "Rovnoramenný trojuholník má uhol pri vrchole 100°. Aký je uhol pri základni? (°)",
  "a3": "40",
  "l4": "Trojuholník má uhly 80°, 50°, 50°. Ako ho klasifikujeme?",
  "o4": [
   "ostrouhlý rovnostranný",
   "ostrouhlý rovnoramenný",
   "pravouhlý rovnoramenný",
   "tupouhlý rôznostranný"
  ],
  "a4": "ostrouhlý rovnoramenný",
  "l5": "V trojuholníku ABC je α = 30° a β = 75°. Aký veľký je vonkajší uhol pri vrchole C? (°)",
  "a5": "105"
 },
 "u4": {
  "q": "Dve strany trojuholníka majú 4 cm a 10 cm.",
  "lo": "6",
  "hi": "14",
  "l3": "Tvoria úsečky 4 cm, 6 cm, 10 cm trojuholník?",
  "n": "7"
 },
 "u5": [
  "Preveď 15° na radiány",
  "1/12",
  "Preveď 240° na radiány",
  "4/3",
  "Preveď 3π/2 rad na stupne (°)",
  "270",
  "Preveď π/18 rad na stupne (°)",
  "10",
  "Kružnica má polomer 7 cm. Aký dlhý je oblúk so stredovým uhlom 2 rad? (cm)",
  "14"
 ],
 "u6": {
  "q": "Trojuholník ABC má strany 8, 15, 17 cm a obsah 60 cm². Trojuholník A′B′C′ je mu podobný a má obvod 120 cm.",
  "k": "3",
  "m": "51",
  "o": "540"
 },
 "u7": [
  [
   "Zhodné trojuholníky majú koeficient podobnosti 1.",
   "pravda"
  ],
  [
   "Rovnoramenný trojuholník má vždy aspoň dva rovnaké uhly.",
   "pravda"
  ],
  [
   "Úsečky 3 cm, 4 cm, 8 cm tvoria trojuholník.",
   "nepravda"
  ],
  [
   "Uhol π/2 rad je 45°.",
   "nepravda"
  ]
 ],
 "u8": {
  "l1": "Podobné trojuholníky majú obsahy 8 cm² a 50 cm². Aký je koeficient podobnosti z menšieho na väčší? (zlomok)",
  "a1": "5/2",
  "l2": "Rovnoramenný trojuholník má obvod 18 cm a celočíselné strany. Koľko rôznych dĺžok ramena je možných?",
  "a2": "4"
 }
});

module.exports = {
  id: '2-u05-h037p',
  title: 'Príprava na písomku: Základy geometrie trojuholníkov',
  minutes: 45,
  printStepLabels: true,
  instructions: [
    'Toto je príprava na písomku. Má rovnakú stavbu ako písomka, len iné čísla. Potom spolu rozoberieme chyby.',
    'Úlohy sú rozdelené na kroky. Pri každej úlohe vyplň všetky kroky. Za každý správny krok získaš body, aj keď neskôr urobíš chybu.',
    'Počítaj a kresli na papier (náčrt veľmi pomáha), do aplikácie prepisuj výsledky krokov. Zlomky zapisuj v tvare a/b (napr. 3/2), desatinné čísla s čiarkou alebo bodkou.',
    'Pri prevode na radiány píš iba číslo pred π (5π/6 napíš ako 5/6). Odpovede sa ukladajú priebežne. Na konci stlač „Odovzdať“. Úloha 8 je bonusová.',
  ],
  groups: { A: { tasks: A.tasks }, B: { tasks: B.tasks } },
  bonusTasks: ['u8'],
  reflection: {
    prompt: 'Ako ti išli jednotlivé časti? Označ, nie je to známka.',
    skills: [
      'zhodnosť a podobnosť, koeficient k',
      'výška podľa tieňa',
      'uhly a klasifikácia trojuholníkov',
      'trojuholníková nerovnosť',
      'radiány a dĺžka oblúka',
      'obvod a obsah podobných trojuholníkov',
    ],
  },
  key: { A: A.key, B: B.key },
};
