// Písomka · 2. ročník · Základy geometrie trojuholníkov (hodiny 33–36), skupiny A a B.
// 29 b + bonus 2 b, 45 min. Úlohy sú rozdelené na kroky, aby sa hodnotil postup.
// Skupiny A a B majú rovnaké id úloh a krokov, rovnaké `kind` a `points` (kontroluje tools/audit.mjs).
// Súbor je zámerne MIMO verejných statických súborov (pozri 1-u02-h023b.js).
// Radiány sa zapisujú ako koeficient pri π (suffix 'π'): 5π/6 → '5/6'.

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
  "q": "Trojuholník 1 má strany 4, 6, 8 cm, trojuholník 2 má strany 6, 9, 12 cm. V krokoch 1 a 2 ide o iné dvojice trojuholníkov, ako je uvedené pri nich.",
  "l1": "Trojuholníky majú strany 5, 6, 7 cm a 7, 5, 6 cm. Podľa ktorej vety sú zhodné?",
  "l2": "Dva trojuholníky majú rovnaké všetky tri uhly (50°, 60°, 70°). Čo z toho vyplýva?",
  "l3": "Koeficient podobnosti z trojuholníka 1 na trojuholník 2",
  "k": "3/2",
  "l4": "Obvod trojuholníka 1 je 18 cm. Aký je obvod trojuholníka 2? (cm)",
  "o": "27",
  "s": "18",
  "l5": "Obsah trojuholníka 1 je 8 cm². Aký je obsah trojuholníka 2? (cm²)"
 },
 "u2": {
  "q": "Palica vysoká 2 m vrhá tieň 3 m. V tej istej chvíli vrhá strom tieň 18 m.",
  "k": "6",
  "h": "12",
  "l3": "Aký dlhý tieň vrhne v tej istej chvíli budova vysoká 30 m? (m)",
  "t": "45"
 },
 "u3": {
  "l1": "Trojuholník má uhly 35° a 75°. Aký je tretí uhol? (°)",
  "a1": "70",
  "a2": "ostrouhlý",
  "l3": "Rovnoramenný trojuholník má uhol pri vrchole 50°. Aký je uhol pri základni? (°)",
  "a3": "65",
  "l4": "Trojuholník má uhly 100°, 40°, 40°. Ako ho klasifikujeme?",
  "o4": [
   "ostrouhlý rovnostranný",
   "tupouhlý rovnoramenný",
   "pravouhlý rovnoramenný",
   "tupouhlý rôznostranný"
  ],
  "a4": "tupouhlý rovnoramenný",
  "l5": "V trojuholníku ABC je α = 45° a β = 80°. Aký veľký je vonkajší uhol pri vrchole C? (°)",
  "a5": "125"
 },
 "u4": {
  "q": "Dve strany trojuholníka majú 5 cm a 9 cm.",
  "lo": "4",
  "hi": "14",
  "l3": "Tvoria úsečky 4 cm, 5 cm, 9 cm trojuholník?",
  "n": "9"
 },
 "u5": [
  "Preveď 60° na radiány",
  "1/3",
  "Preveď 150° na radiány",
  "5/6",
  "Preveď 3π/4 rad na stupne (°)",
  "135",
  "Preveď π/9 rad na stupne (°)",
  "20",
  "Kružnica má polomer 6 cm. Aký dlhý je oblúk so stredovým uhlom 1,5 rad? (cm)",
  "9"
 ],
 "u6": {
  "q": "Trojuholník ABC má strany 6, 8, 10 cm a obsah 24 cm². Trojuholník A′B′C′ je mu podobný a má obvod 60 cm.",
  "k": "5/2",
  "m": "25",
  "o": "150"
 },
 "u7": [
  [
   "Trojuholníky s rovnakými uhlami sú vždy zhodné.",
   "nepravda"
  ],
  [
   "Rovnostranný trojuholník je vždy ostrouhlý.",
   "pravda"
  ],
  [
   "Úsečky 3 cm, 4 cm, 7 cm tvoria trojuholník.",
   "nepravda"
  ],
  [
   "Uhol 1 rad je väčší ako 50°.",
   "pravda"
  ]
 ],
 "u8": {
  "l1": "Podobné trojuholníky majú obsahy 18 cm² a 50 cm². Aký je koeficient podobnosti z menšieho na väčší? (zlomok)",
  "a1": "5/3",
  "l2": "Rovnoramenný trojuholník má obvod 30 cm a celočíselné strany. Koľko rôznych dĺžok ramena je možných?",
  "a2": "7"
 }
});
const B = group({
 "u1": {
  "q": "Trojuholník 1 má strany 3, 4, 5 cm, trojuholník 2 má strany 6, 8, 10 cm. V krokoch 1 a 2 ide o iné dvojice trojuholníkov, ako je uvedené pri nich.",
  "l1": "Trojuholníky majú strany 7, 8, 9 cm a 9, 7, 8 cm. Podľa ktorej vety sú zhodné?",
  "l2": "Dva trojuholníky majú rovnaké všetky tri uhly (40°, 60°, 80°). Čo z toho vyplýva?",
  "l3": "Koeficient podobnosti z trojuholníka 1 na trojuholník 2",
  "k": "2",
  "l4": "Obvod trojuholníka 1 je 12 cm. Aký je obvod trojuholníka 2? (cm)",
  "o": "24",
  "s": "24",
  "l5": "Obsah trojuholníka 1 je 6 cm². Aký je obsah trojuholníka 2? (cm²)"
 },
 "u2": {
  "q": "Palica vysoká 1,5 m vrhá tieň 2 m. V tej istej chvíli vrhá strom tieň 16 m.",
  "k": "8",
  "h": "12",
  "l3": "Aký dlhý tieň vrhne v tej istej chvíli budova vysoká 18 m? (m)",
  "t": "24"
 },
 "u3": {
  "l1": "Trojuholník má uhly 30° a 60°. Aký je tretí uhol? (°)",
  "a1": "90",
  "a2": "pravouhlý",
  "l3": "Rovnoramenný trojuholník má uhol pri vrchole 80°. Aký je uhol pri základni? (°)",
  "a3": "50",
  "l4": "Trojuholník má uhly 90°, 45°, 45°. Ako ho klasifikujeme?",
  "o4": [
   "ostrouhlý rovnostranný",
   "tupouhlý rovnoramenný",
   "pravouhlý rovnoramenný",
   "tupouhlý rôznostranný"
  ],
  "a4": "pravouhlý rovnoramenný",
  "l5": "V trojuholníku ABC je α = 50° a β = 70°. Aký veľký je vonkajší uhol pri vrchole C? (°)",
  "a5": "120"
 },
 "u4": {
  "q": "Dve strany trojuholníka majú 6 cm a 11 cm.",
  "lo": "5",
  "hi": "17",
  "l3": "Tvoria úsečky 5 cm, 6 cm, 11 cm trojuholník?",
  "n": "11"
 },
 "u5": [
  "Preveď 45° na radiány",
  "1/4",
  "Preveď 120° na radiány",
  "2/3",
  "Preveď 5π/6 rad na stupne (°)",
  "150",
  "Preveď π/12 rad na stupne (°)",
  "15",
  "Kružnica má polomer 8 cm. Aký dlhý je oblúk so stredovým uhlom 1,25 rad? (cm)",
  "10"
 ],
 "u6": {
  "q": "Trojuholník ABC má strany 9, 12, 15 cm a obsah 54 cm². Trojuholník A′B′C′ je mu podobný a má obvod 72 cm.",
  "k": "2",
  "m": "30",
  "o": "216"
 },
 "u7": [
  [
   "Zhodné trojuholníky sú vždy podobné.",
   "pravda"
  ],
  [
   "Rovnostranný trojuholník môže byť tupouhlý.",
   "nepravda"
  ],
  [
   "Úsečky 4 cm, 5 cm, 8 cm tvoria trojuholník.",
   "pravda"
  ],
  [
   "Uhol π/4 rad je pravý uhol.",
   "nepravda"
  ]
 ],
 "u8": {
  "l1": "Podobné trojuholníky majú obsahy 20 cm² a 45 cm². Aký je koeficient podobnosti z menšieho na väčší? (zlomok)",
  "a1": "3/2",
  "l2": "Rovnoramenný trojuholník má obvod 26 cm a celočíselné strany. Koľko rôznych dĺžok ramena je možných?",
  "a2": "6"
 }
});

module.exports = {
  id: '2-u05-h037b',
  title: 'Písomka: Základy geometrie trojuholníkov',
  minutes: 45,
  printStepLabels: true,
  instructions: [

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
