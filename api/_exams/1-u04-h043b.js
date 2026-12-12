// Písomka · 1. ročník · Absolútna hodnota a intervaly (hodiny 38–42), skupiny A a B.
// 34 b + bonus 2 b, 45 min. Úlohy sú rozdelené na kroky, aby sa hodnotil postup.
// Skupiny A a B majú rovnaké id úloh a krokov, rovnaké `kind` a `points` (kontroluje tools/audit.mjs).
//
// Súbor je zámerne MIMO verejných statických súborov (pozri 1-u02-h023b.js).
//
// Kľúč sa skladá z odpovedí zapísaných pri kroku (`ans`), takže nemôže zísť z cesty
// so zadaním: pri `choice` sa nájde poradie možnosti, pri `number` a `set` sa použije hodnota.

const YN = ['áno', 'nie'];
const NOTE_SET = 'Každé číslo napíš do osobitného políčka. Ak rovnica nemá riešenie, zaškrtni prázdnu množinu.';

// pomocné zostavenie: úloha → kroky + kľúč z jedného zápisu
function build(spec) {
  const tasks = [];
  const key = {};
  for (const t of spec) {
    const steps = [];
    key[t.id] = {};
    for (const s of t.steps) {
      const step = { id: s.id, label: s.label, kind: s.kind, points: s.points || 1 };
      if (s.kind === 'choice') {
        step.options = s.options;
        const i = s.options.indexOf(s.ans);
        if (i < 0) throw new Error(`${t.id}/${s.id}: správna odpoveď "${s.ans}" nie je v options`);
        key[t.id][s.id] = String(i);
      } else {
        key[t.id][s.id] = s.ans;
      }
      steps.push(step);
    }
    const task = { id: t.id, title: t.title, question: t.question, steps };
    if (t.onlineNote) task.onlineNote = t.onlineNote;
    tasks.push(task);
  }
  return { tasks, key };
}
const num = (id, label, ans) => ({ id, label, kind: 'number', ans });
const set = (id, label, ans) => ({ id, label, kind: 'set', ans });
const cho = (id, label, options, ans) => ({ id, label, kind: 'choice', options, ans });

const A = build([
  { id: 'u1', title: 'Úloha 1: Absolútna hodnota', question: 'Vypočítaj. Výsledky napíš do políčok.',
    steps: [
      num('s1', '|−13|', '13'),
      num('s2', '|3 − 11|', '8'),
      num('s3', '|−4| + |−9| − |−6|', '7'),
      num('s4', '|−2,5| · |4|', '10'),
      num('s5', 'Vzdialenosť čísel −6 a 3 na číselnej osi', '9'),
    ] },
  { id: 'u2', title: 'Úloha 2: Rovnice s absolútnou hodnotou', question: 'Nájdi všetky reálne čísla x, ktoré rovnicu spĺňajú.', onlineNote: NOTE_SET,
    steps: [
      set('s1', 'Riešenia rovnice |x| = 7', ['-7', '7']),
      set('s2', 'Riešenia rovnice |x − 2| = 5', ['-3', '7']),
      set('s3', 'Riešenia rovnice |x + 1| = 0', ['-1']),
      set('s4', 'Riešenia rovnice |x| = −3', []),
    ] },
  { id: 'u3', title: 'Úloha 3: Zápis intervalu', question: 'Vyber správny zápis.',
    steps: [
      cho('s1', 'Nerovnosť 3 < x ≤ 8 zapíš ako interval', ['(3; 8)', '⟨3; 8⟩', '(3; 8⟩', '⟨3; 8)'], '(3; 8⟩'),
      cho('s2', 'Nerovnosť x ≥ −1 zapíš ako interval', ['(−1; ∞)', '⟨−1; ∞)', '⟨−1; ∞⟩', '(−∞; −1⟩'], '⟨−1; ∞)'),
      cho('s3', 'Interval (−∞; 4⟩ zapíš nerovnosťou', ['x < 4', 'x ≥ 4', 'x ≤ 4', 'x > 4'], 'x ≤ 4'),
      cho('s4', 'Interval ⟨−5; 0) zapíš nerovnosťou', ['−5 < x ≤ 0', '−5 ≤ x ≤ 0', '−5 < x < 0', '−5 ≤ x < 0'], '−5 ≤ x < 0'),
    ] },
  { id: 'u4', title: 'Úloha 4: Prienik a zjednotenie', question: 'Dané sú intervaly A = ⟨−3; 4⟩ a B = (1; 7⟩. Zakresli si ich na papier.',
    steps: [
      num('s1', 'Prienik A ∩ B: ľavý krajný bod', '1'),
      cho('s2', 'Patrí tento ľavý krajný bod do A ∩ B?', YN, 'nie'),
      num('s3', 'Prienik A ∩ B: pravý krajný bod', '4'),
      cho('s4', 'Patrí tento pravý krajný bod do A ∩ B?', YN, 'áno'),
      cho('s5', 'Zjednotenie A ∪ B', ['⟨−3; 7)', '(−3; 7⟩', '⟨−3; 7⟩', '(−3; 7)'], '⟨−3; 7⟩'),
    ] },
  { id: 'u5', title: 'Úloha 5: Krajný bod, ktorý chýba', question: 'Dané sú intervaly A = ⟨−4; 1) a B = (1; 5⟩.',
    steps: [
      cho('s1', 'Je prienik A ∩ B prázdna množina?', YN, 'áno'),
      cho('s2', 'Patrí číslo 1 do zjednotenia A ∪ B?', YN, 'nie'),
      cho('s3', 'Dá sa A ∪ B zapísať jedným intervalom?', YN, 'nie'),
      num('s4', 'Koľko celých čísel patrí do A ∪ B?', '9'),
    ] },
  { id: 'u6', title: 'Úloha 6: Absolútna hodnota a interval', question: 'Rieš nerovnosť |x − 3| ≤ 2 (v krokoch 1 až 4) a potom nerovnosť |x + 1| < 4 (krok 5).',
    steps: [
      num('s1', 'Stred (číslo, od ktorého sa meria vzdialenosť)', '3'),
      num('s2', 'Ľavý krajný bod riešenia |x − 3| ≤ 2', '1'),
      num('s3', 'Pravý krajný bod riešenia |x − 3| ≤ 2', '5'),
      cho('s4', 'Riešenie |x − 3| ≤ 2 zapísané intervalom', ['(1; 5)', '⟨1; 5⟩', '⟨−5; −1⟩', '⟨−1; 5⟩'], '⟨1; 5⟩'),
      cho('s5', 'Riešenie |x + 1| < 4', ['(−5; 3)', '(−4; 4)', '⟨−5; 3⟩', '(−3; 5)'], '(−5; 3)'),
    ] },
  { id: 'u7', title: 'Úloha 7: Vzdialenosť väčšia ako dané číslo', question: 'Rieš nerovnosť |x − 1| > 2. Čísla x sú od čísla 1 vzdialené viac ako 2.',
    steps: [
      num('s1', 'Ľavá časť riešenia: x < ?', '-1'),
      num('s2', 'Pravá časť riešenia: x > ?', '3'),
      cho('s3', 'Riešenie zapísané intervalmi', ['(−1; 3)', '(−∞; −1) ∪ (3; ∞)', '(−∞; −1⟩ ∪ ⟨3; ∞)', '(−∞; 3)'], '(−∞; −1) ∪ (3; ∞)'),
    ] },
  { id: 'u8', title: 'Úloha 8: Dve podmienky z praxe', question: 'Teplota v sklade musí byť v intervale ⟨2; 10⟩ °C a zároveň v intervale ⟨6; 14) °C. Vyhovujú len hodnoty, ktoré spĺňajú obe podmienky.',
    steps: [
      num('s1', 'Dolná hranica spoločného intervalu (°C)', '6'),
      num('s2', 'Horná hranica spoločného intervalu (°C)', '10'),
      cho('s3', 'Vyhovuje teplota 10 °C?', YN, 'áno'),
      cho('s4', 'Vyhovuje teplota 5,9 °C?', YN, 'nie'),
    ] },
  { id: 'u9', title: 'Bonus: Nezvyčajné nerovnosti', question: 'Bonusová úloha (nezapočítava sa do maxima). Použi číselnú os.', onlineNote: NOTE_SET,
    steps: [
      set('s1', 'Všetky x, pre ktoré je |x − 1| = 2 · |x − 4| (x je od 1 dvakrát ďalej než od 4)', ['3', '7']),
      num('s2', 'Koľko celých čísel x spĺňa naraz |x| ≥ 2 a |x − 1| ≤ 4?', '6'),
    ] },
]);

const B = build([
  { id: 'u1', title: 'Úloha 1: Absolútna hodnota', question: 'Vypočítaj. Výsledky napíš do políčok.',
    steps: [
      num('s1', '|−17|', '17'),
      num('s2', '|2 − 9|', '7'),
      num('s3', '|−5| + |−8| − |−3|', '10'),
      num('s4', '|−1,5| · |6|', '9'),
      num('s5', 'Vzdialenosť čísel −4 a 7 na číselnej osi', '11'),
    ] },
  { id: 'u2', title: 'Úloha 2: Rovnice s absolútnou hodnotou', question: 'Nájdi všetky reálne čísla x, ktoré rovnicu spĺňajú.', onlineNote: NOTE_SET,
    steps: [
      set('s1', 'Riešenia rovnice |x| = 9', ['-9', '9']),
      set('s2', 'Riešenia rovnice |x − 3| = 4', ['-1', '7']),
      set('s3', 'Riešenia rovnice |x + 2| = 0', ['-2']),
      set('s4', 'Riešenia rovnice |x| = −5', []),
    ] },
  { id: 'u3', title: 'Úloha 3: Zápis intervalu', question: 'Vyber správny zápis.',
    steps: [
      cho('s1', 'Nerovnosť −2 ≤ x < 6 zapíš ako interval', ['⟨−2; 6)', '(−2; 6)', '⟨−2; 6⟩', '(−2; 6⟩'], '⟨−2; 6)'),
      cho('s2', 'Nerovnosť x < 5 zapíš ako interval', ['(−∞; 5⟩', '(5; ∞)', '(−∞; 5)', '⟨−∞; 5)'], '(−∞; 5)'),
      cho('s3', 'Interval (2; ∞) zapíš nerovnosťou', ['x ≥ 2', 'x > 2', 'x < 2', 'x ≤ 2'], 'x > 2'),
      cho('s4', 'Interval (−3; 1⟩ zapíš nerovnosťou', ['−3 ≤ x ≤ 1', '−3 < x < 1', '−3 ≤ x < 1', '−3 < x ≤ 1'], '−3 < x ≤ 1'),
    ] },
  { id: 'u4', title: 'Úloha 4: Prienik a zjednotenie', question: 'Dané sú intervaly A = (−5; 3) a B = ⟨−2; 6⟩. Zakresli si ich na papier.',
    steps: [
      num('s1', 'Prienik A ∩ B: ľavý krajný bod', '-2'),
      cho('s2', 'Patrí tento ľavý krajný bod do A ∩ B?', YN, 'áno'),
      num('s3', 'Prienik A ∩ B: pravý krajný bod', '3'),
      cho('s4', 'Patrí tento pravý krajný bod do A ∩ B?', YN, 'nie'),
      cho('s5', 'Zjednotenie A ∪ B', ['⟨−5; 6⟩', '(−5; 6)', '(−5; 6⟩', '⟨−5; 6)'], '(−5; 6⟩'),
    ] },
  { id: 'u5', title: 'Úloha 5: Krajný bod, ktorý chýba', question: 'Dané sú intervaly A = ⟨−5; 2) a B = (2; 6⟩.',
    steps: [
      cho('s1', 'Je prienik A ∩ B prázdna množina?', YN, 'áno'),
      cho('s2', 'Patrí číslo 2 do zjednotenia A ∪ B?', YN, 'nie'),
      cho('s3', 'Dá sa A ∪ B zapísať jedným intervalom?', YN, 'nie'),
      num('s4', 'Koľko celých čísel patrí do A ∪ B?', '11'),
    ] },
  { id: 'u6', title: 'Úloha 6: Absolútna hodnota a interval', question: 'Rieš nerovnosť |x − 4| ≤ 3 (v krokoch 1 až 4) a potom nerovnosť |x + 2| < 5 (krok 5).',
    steps: [
      num('s1', 'Stred (číslo, od ktorého sa meria vzdialenosť)', '4'),
      num('s2', 'Ľavý krajný bod riešenia |x − 4| ≤ 3', '1'),
      num('s3', 'Pravý krajný bod riešenia |x − 4| ≤ 3', '7'),
      cho('s4', 'Riešenie |x − 4| ≤ 3 zapísané intervalom', ['⟨1; 7⟩', '(1; 7)', '⟨−7; −1⟩', '⟨−1; 7⟩'], '⟨1; 7⟩'),
      cho('s5', 'Riešenie |x + 2| < 5', ['(−3; 7)', '(−5; 5)', '(−7; 3)', '⟨−7; 3⟩'], '(−7; 3)'),
    ] },
  { id: 'u7', title: 'Úloha 7: Vzdialenosť väčšia ako dané číslo', question: 'Rieš nerovnosť |x + 2| > 3. Čísla x sú od čísla −2 vzdialené viac ako 3.',
    steps: [
      num('s1', 'Ľavá časť riešenia: x < ?', '-5'),
      num('s2', 'Pravá časť riešenia: x > ?', '1'),
      cho('s3', 'Riešenie zapísané intervalmi', ['(−5; 1)', '(−∞; −5⟩ ∪ ⟨1; ∞)', '(−∞; −5) ∪ (1; ∞)', '(1; ∞)'], '(−∞; −5) ∪ (1; ∞)'),
    ] },
  { id: 'u8', title: 'Úloha 8: Dve podmienky z praxe', question: 'Teplota v sklade musí byť v intervale ⟨1; 9) °C a zároveň v intervale (5; 12⟩ °C. Vyhovujú len hodnoty, ktoré spĺňajú obe podmienky.',
    steps: [
      num('s1', 'Dolná hranica spoločného intervalu (°C)', '5'),
      num('s2', 'Horná hranica spoločného intervalu (°C)', '9'),
      cho('s3', 'Vyhovuje teplota 9 °C?', YN, 'nie'),
      cho('s4', 'Vyhovuje teplota 5,1 °C?', YN, 'áno'),
    ] },
  { id: 'u9', title: 'Bonus: Nezvyčajné nerovnosti', question: 'Bonusová úloha (nezapočítava sa do maxima). Použi číselnú os.', onlineNote: NOTE_SET,
    steps: [
      set('s1', 'Všetky x, pre ktoré je |x − 2| = 2 · |x − 5| (x je od 2 dvakrát ďalej než od 5)', ['4', '8']),
      num('s2', 'Koľko celých čísel x spĺňa naraz |x| ≥ 1 a |x + 1| ≤ 3?', '6'),
    ] },
]);

module.exports = {
  id: '1-u04-h043b',
  title: 'Písomka: Absolútna hodnota a intervaly',
  minutes: 45,
  printStepLabels: true,
  instructions: [
    'Úlohy sú rozdelené na kroky. Pri každej úlohe vyplň všetky kroky. Za každý správny krok získaš body, aj keď neskôr urobíš chybu.',
    'Počítaj a kresli na papier (číselná os veľmi pomáha), do aplikácie prepisuj výsledky krokov. Pri úlohách s viacerými číslami píš každé číslo do osobitného políčka. Desatinné čísla píš s čiarkou alebo bodkou.',
    'Intervaly sa píšu s bodkočiarkou: ⟨a; b⟩ je uzavretý, (a; b) otvorený a ⟨a; b) alebo (a; b⟩ polootvorený. Pri nekonečne je vždy otvorená zátvorka.',
    'Odpovede sa ukladajú priebežne. Na konci stlač „Odovzdať“.',
  ],
  groups: { A: { tasks: A.tasks }, B: { tasks: B.tasks } },
  bonusTasks: ['u9'],
  reflection: {
    prompt: 'Ako ti išli jednotlivé časti? Označ, nie je to známka.',
    skills: [
      'absolútna hodnota ako vzdialenosť',
      'rovnice |x − a| = r',
      'zápis intervalov a nerovností',
      'prienik a zjednotenie, krajné body',
      'nerovnosti |x − a| < r a |x − a| > r',
      'praktické úlohy s intervalmi',
    ],
  },
  key: { A: A.key, B: B.key },
};
