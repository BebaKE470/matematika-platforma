// Príprava na písomku z celku Absolútna hodnota a intervaly (hodiny 38–42, skupiny A a B).
// Rovnaká stavba ako písomka 1-u04-h043b, iné čísla. Zadania a kľúč ležia na serveri v
// api/_exams/1-u04-h043p.js, preto tu nie sú žiadne `activities`.
MathPlatform.registerModule({
  id: '1-u04-h043p',
  teacher: {
    placement: '1. ročník · Absolútna hodnota a intervaly · 43. hodina (príprava): Príprava na písomku (online, po krokoch)',
    prerequisites: [
      'absolútna hodnota ako vzdialenosť od nuly, |a − b| ako vzdialenosť dvoch čísel',
      'zápis intervalov, vzťah medzi nerovnosťou a intervalom, krajné body',
      'prienik a zjednotenie intervalov',
      'nerovnosti |x − a| < r, |x − a| ≤ r, |x − a| > r a rovnice |x − a| = r'
    ],
    planContent: [
      'V bunke obsahového štandardu tematického celku je v poskytnutom tematickom pláne iba text „Pridať / upraviť text“. Príprava preto nevydáva žiadny doplnený text za oficiálny obsahový štandard; obsah vychádza z hodín 38 až 42.'
    ],
    planPerformance: [
      'Tematický plán uvádza pre celok: „žiak chápe význam absolútnej hodnoty reálneho čísla, žiak vie určiť a zakresliť interval na číselnej osi, žiak vykonáva operácie so zjednotením a prienikom intervalov, žiak aplikuje intervaly pri riešení praktických úloh.“'
    ],
    goals: [
      'žiak si vyskúša formát písomky (úlohy po krokoch, skupiny A a B) s inými číslami než v písomke',
      'učiteľka po odovzdaní rozoberie najčastejšie chyby v tabuľke Opravovanie a v analýze triedy'
    ],
    competencies: [
      'presný zápis intervalov a krajných bodov',
      'prechod medzi slovným, symbolickým a grafickým vyjadrením',
      'kontrola podmienok a hraničných bodov'
    ],
    enrichment: [
      'Bonusová úloha 9 (2 b) sa nezapočítava do maxima 34 b.'
    ],
    flow: [
      '5 min: pripojenie žiakov kódom/QR, rozdelenie do skupín A a B',
      '30–35 min: samostatná práca, postup na papieri a výsledky krokov v aplikácii',
      '5–10 min: odovzdanie a spoločný rozbor najčastejších chýb podľa analýzy triedy'
    ],
    diagnostics: [
      'úloha 1: či žiak najprv vypočíta výraz v absolútnej hodnote',
      'úloha 2: či žiak vie, že |x| = −1 nemá riešenie',
      'úlohy 4 a 5: či žiak kontroluje krajné body osobitne pre prienik a zjednotenie',
      'úloha 6: či žiak správne určí stred pri |x + 3|',
      'úloha 7: či žiak rozlišuje „menej ako“ (jeden interval) a „viac ako“ (zjednotenie dvoch)'
    ],
    partialUse: [
      'Spúšťaš ju v učiteľskej časti tlačidlom „Spustiť písomku“ rovnako ako ostrú písomku 1-u04-h043b.',
      'Pre žiaka bez mobilu si môžeš vytlačiť zadanie skupiny A alebo B (aj s kľúčom).',
      'Výsledky sa neukladajú na server. Priebeh sa zálohuje v prehliadači učiteľky; po hodine si stiahni CSV.'
    ]
  },
  student: {
    title: 'Príprava na písomku: Absolútna hodnota a intervaly',
    subtitle: 'Hodina 43 · Absolútna hodnota a intervaly',
    intro: 'Príprava má rovnakú stavbu ako písomka: úlohy sú rozdelené na kroky a za každý správny krok získaš body. Zadanie sa ti zobrazí po pripojení kódom od učiteľky.',
    estimatedTime: '45 min',
    exam: true,
    activities: []
  }
});
