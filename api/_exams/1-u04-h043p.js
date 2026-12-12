// Príprava na písomku · 1. ročník · Absolútna hodnota a intervaly (hodiny 38–42), skupiny A a B.
// Rovnaká stavba ako písomka 1-u04-h043b (34 b + bonus 2 b), ale iné čísla. Žiaci si ju zahrajú
// v mobile, učiteľka potom rozoberie chyby. Skupiny A a B majú rovnaké id úloh a krokov.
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


const YN2 = YN;
function group(d) {
  return build([
    { id: 'u1', title: 'Úloha 1: Absolútna hodnota', question: 'Vypočítaj. Výsledky napíš do políčok.',
      steps: [num('s1', d.u1[0], d.u1[1]), num('s2', d.u1[2], d.u1[3]), num('s3', d.u1[4], d.u1[5]), num('s4', d.u1[6], d.u1[7]), num('s5', d.u1[8], d.u1[9])] },
    { id: 'u2', title: 'Úloha 2: Rovnice s absolútnou hodnotou', question: 'Nájdi všetky reálne čísla x, ktoré rovnicu spĺňajú.', onlineNote: NOTE_SET,
      steps: d.u2.map((r, i) => set('s' + (i + 1), 'Riešenia rovnice ' + r[0], r[1])) },
    { id: 'u3', title: 'Úloha 3: Zápis intervalu', question: 'Vyber správny zápis.',
      steps: d.u3.map((r, i) => cho('s' + (i + 1), r[0], r[1], r[2])) },
    { id: 'u4', title: 'Úloha 4: Prienik a zjednotenie', question: d.u4.q,
      steps: [num('s1', 'Prienik A ∩ B: ľavý krajný bod', d.u4.l), cho('s2', 'Patrí tento ľavý krajný bod do A ∩ B?', YN, d.u4.lp), num('s3', 'Prienik A ∩ B: pravý krajný bod', d.u4.r), cho('s4', 'Patrí tento pravý krajný bod do A ∩ B?', YN, d.u4.rp), cho('s5', 'Zjednotenie A ∪ B', d.u4.uo, d.u4.u)] },
    { id: 'u5', title: 'Úloha 5: Krajný bod, ktorý chýba', question: d.u5.q,
      steps: [cho('s1', 'Je prienik A ∩ B prázdna množina?', YN, 'áno'), cho('s2', 'Patrí číslo ' + d.u5.p + ' do zjednotenia A ∪ B?', YN, 'nie'), cho('s3', 'Dá sa A ∪ B zapísať jedným intervalom?', YN, 'nie'), num('s4', 'Koľko celých čísel patrí do A ∪ B?', d.u5.n)] },
    { id: 'u6', title: 'Úloha 6: Absolútna hodnota a interval', question: d.u6.q,
      steps: [num('s1', 'Stred (číslo, od ktorého sa meria vzdialenosť)', d.u6.c), num('s2', 'Ľavý krajný bod riešenia ' + d.u6.f, d.u6.l), num('s3', 'Pravý krajný bod riešenia ' + d.u6.f, d.u6.r), cho('s4', 'Riešenie ' + d.u6.f + ' zapísané intervalom', d.u6.o4, d.u6.a4), cho('s5', 'Riešenie ' + d.u6.g, d.u6.o5, d.u6.a5)] },
    { id: 'u7', title: 'Úloha 7: Vzdialenosť väčšia ako dané číslo', question: d.u7.q,
      steps: [num('s1', 'Ľavá časť riešenia: x < ?', d.u7.l), num('s2', 'Pravá časť riešenia: x > ?', d.u7.r), cho('s3', 'Riešenie zapísané intervalmi', d.u7.o, d.u7.a)] },
    { id: 'u8', title: 'Úloha 8: Dve podmienky z praxe', question: d.u8.q,
      steps: [num('s1', 'Dolná hranica spoločného intervalu (°C)', d.u8.l), num('s2', 'Horná hranica spoločného intervalu (°C)', d.u8.r), cho('s3', 'Vyhovuje teplota ' + d.u8.t1 + ' °C?', YN, d.u8.a1), cho('s4', 'Vyhovuje teplota ' + d.u8.t2 + ' °C?', YN, d.u8.a2)] },
    { id: 'u9', title: 'Bonus: Nezvyčajné nerovnosti', question: 'Bonusová úloha (nezapočítava sa do maxima). Použi číselnú os.', onlineNote: NOTE_SET,
      steps: [set('s1', d.u9.l1, d.u9.s), num('s2', d.u9.l2, d.u9.n)] },
  ]);
}
const A = group({
  u1: ['|−21|','21','|4 − 13|','9','|−7| + |−3| − |−5|','5','|−3,5| · |2|','7','Vzdialenosť čísel −2 a 8 na číselnej osi','10'],
  u2: [['|x| = 4',['-4','4']],['|x − 1| = 6',['-5','7']],['|x + 4| = 0',['-4']],['|x| = −1',[]]],
  u3: [['Nerovnosť −1 < x ≤ 5 zapíš ako interval',['(−1; 5)','⟨−1; 5⟩','⟨−1; 5)','(−1; 5⟩'],'(−1; 5⟩'],
       ['Nerovnosť x > 3 zapíš ako interval',['⟨3; ∞)','(3; ∞)','(−∞; 3)','⟨3; ∞⟩'],'(3; ∞)'],
       ['Interval ⟨−2; ∞) zapíš nerovnosťou',['x > −2','x < −2','x ≥ −2','x ≤ −2'],'x ≥ −2'],
       ['Interval (0; 6) zapíš nerovnosťou',['0 ≤ x < 6','0 < x < 6','0 < x ≤ 6','0 ≤ x ≤ 6'],'0 < x < 6']],
  u4: { q: 'Dané sú intervaly A = ⟨−4; 2) a B = ⟨0; 5⟩. Zakresli si ich na papier.', l: '0', lp: 'áno', r: '2', rp: 'nie', uo: ['⟨−4; 5)','(−4; 5⟩','⟨−4; 5⟩','(−4; 5)'], u: '⟨−4; 5⟩' },
  u5: { q: 'Dané sú intervaly A = ⟨−3; 0) a B = (0; 4⟩.', p: '0', n: '7' },
  u6: { q: 'Rieš nerovnosť |x − 2| ≤ 4 (v krokoch 1 až 4) a potom nerovnosť |x + 3| < 2 (krok 5).', f: '|x − 2| ≤ 4', g: '|x + 3| < 2', c: '2', l: '-2', r: '6', o4: ['(−2; 6)','⟨−2; 6⟩','⟨−6; 2⟩','⟨−4; 4⟩'], a4: '⟨−2; 6⟩', o5: ['(−1; 5)','(−5; −1)','⟨−5; −1⟩','(−2; 2)'], a5: '(−5; −1)' },
  u7: { q: 'Rieš nerovnosť |x − 3| > 1. Čísla x sú od čísla 3 vzdialené viac ako 1.', l: '2', r: '4', o: ['(2; 4)','(−∞; 2⟩ ∪ ⟨4; ∞)','(−∞; 2) ∪ (4; ∞)','(4; ∞)'], a: '(−∞; 2) ∪ (4; ∞)' },
  u8: { q: 'Teplota v sklade musí byť v intervale ⟨0; 8⟩ °C a zároveň v intervale ⟨3; 11) °C. Vyhovujú len hodnoty, ktoré spĺňajú obe podmienky.', l: '3', r: '8', t1: '8', a1: 'áno', t2: '2,9', a2: 'nie' },
  u9: { l1: 'Všetky x, pre ktoré je |x| = 2 · |x − 3| (x je od 0 dvakrát ďalej než od 3)', s: ['2','6'], l2: 'Koľko celých čísel x spĺňa naraz |x| ≥ 3 a |x − 2| ≤ 5?', n: '6' },
});
const B = group({
  u1: ['|−18|','18','|5 − 12|','7','|−6| + |−2| − |−4|','4','|−4,5| · |2|','9','Vzdialenosť čísel −5 a 4 na číselnej osi','9'],
  u2: [['|x| = 6',['-6','6']],['|x − 2| = 3',['-1','5']],['|x + 5| = 0',['-5']],['|x| = −2',[]]],
  u3: [['Nerovnosť 2 ≤ x < 7 zapíš ako interval',['(2; 7)','⟨2; 7)','⟨2; 7⟩','(2; 7⟩'],'⟨2; 7)'],
       ['Nerovnosť x ≤ 1 zapíš ako interval',['(−∞; 1)','(1; ∞)','⟨−∞; 1⟩','(−∞; 1⟩'],'(−∞; 1⟩'],
       ['Interval (−4; ∞) zapíš nerovnosťou',['x < −4','x ≥ −4','x > −4','x ≤ −4'],'x > −4'],
       ['Interval ⟨−1; 3⟩ zapíš nerovnosťou',['−1 < x < 3','−1 ≤ x ≤ 3','−1 ≤ x < 3','−1 < x ≤ 3'],'−1 ≤ x ≤ 3']],
  u4: { q: 'Dané sú intervaly A = (−6; 1⟩ a B = (−2; 4). Zakresli si ich na papier.', l: '-2', lp: 'nie', r: '1', rp: 'áno', uo: ['⟨−6; 4⟩','(−6; 4)','(−6; 4⟩','⟨−6; 4)'], u: '(−6; 4)' },
  u5: { q: 'Dané sú intervaly A = ⟨−2; 3) a B = (3; 7⟩.', p: '3', n: '9' },
  u6: { q: 'Rieš nerovnosť |x − 5| ≤ 2 (v krokoch 1 až 4) a potom nerovnosť |x + 2| < 3 (krok 5).', f: '|x − 5| ≤ 2', g: '|x + 2| < 3', c: '5', l: '3', r: '7', o4: ['⟨3; 7⟩','(3; 7)','⟨−7; −3⟩','⟨−2; 2⟩'], a4: '⟨3; 7⟩', o5: ['(−1; 5)','(−5; 1)','⟨−5; 1⟩','(−3; 3)'], a5: '(−5; 1)' },
  u7: { q: 'Rieš nerovnosť |x + 1| > 2. Čísla x sú od čísla −1 vzdialené viac ako 2.', l: '-3', r: '1', o: ['(−3; 1)','(−∞; −3⟩ ∪ ⟨1; ∞)','(−∞; −3) ∪ (1; ∞)','(1; ∞)'], a: '(−∞; −3) ∪ (1; ∞)' },
  u8: { q: 'Teplota v sklade musí byť v intervale ⟨−1; 6) °C a zároveň v intervale (2; 9⟩ °C. Vyhovujú len hodnoty, ktoré spĺňajú obe podmienky.', l: '2', r: '6', t1: '6', a1: 'nie', t2: '2,1', a2: 'áno' },
  u9: { l1: 'Všetky x, pre ktoré je |x| = 2 · |x − 6| (x je od 0 dvakrát ďalej než od 6)', s: ['4','12'], l2: 'Koľko celých čísel x spĺňa naraz |x| ≥ 2 a |x − 3| ≤ 4?', n: '6' },
});

module.exports = {
  id: '1-u04-h043p',
  title: 'Príprava na písomku: Absolútna hodnota a intervaly',
  minutes: 45,
  printStepLabels: true,
  instructions: [
    'Toto je príprava na písomku, ktorá má rovnakú stavbu ako písomka. Úlohy sú rozdelené na kroky a za každý správny krok získaš body.',
    'Počítaj a kresli na papier (číselná os veľmi pomáha), do aplikácie prepisuj výsledky krokov. Pri úlohách s viacerými číslami píš každé číslo do osobitného políčka. Desatinné čísla píš s čiarkou alebo bodkou.',
    'Intervaly sa píšu s bodkočiarkou: ⟨a; b⟩ je uzavretý, (a; b) otvorený a ⟨a; b) alebo (a; b⟩ polootvorený. Pri nekonečne je vždy otvorená zátvorka.',
    'Odpovede sa ukladajú priebežne. Na konci stlač „Odovzdať“. Potom spolu rozoberieme chyby.',
  ],
  groups: { A: { tasks: A.tasks }, B: { tasks: B.tasks } },
  bonusTasks: ['u9'],
  reflection: require('./1-u04-h043b.js').reflection,
  key: { A: A.key, B: B.key },
};
