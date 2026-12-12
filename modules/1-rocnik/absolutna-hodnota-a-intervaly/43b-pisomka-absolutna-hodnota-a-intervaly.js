// Písomka z tematického celku Absolútna hodnota a intervaly (hodiny 38–42, skupiny A a B).
// Hrá sa v mobile (core/exam.js); zadania ani kľúč sú ZÁMERNE mimo tohto verejného súboru:
// ležia na serveri v api/_exams/1-u04-h043b.js a žiakom ich pošle učiteľka cez kód hodiny.
// Preto tu nie sú žiadne `activities`.
MathPlatform.registerModule({
  id: '1-u04-h043b',
  teacher: {
    placement: '1. ročník · Absolútna hodnota a intervaly · 43. hodina: Písomka (online, po krokoch)',
    prerequisites: [
      'absolútna hodnota ako vzdialenosť od nuly, |a − b| ako vzdialenosť dvoch čísel',
      'zápis intervalov, vzťah medzi nerovnosťou a intervalom, krajné body',
      'prienik a zjednotenie intervalov',
      'nerovnosti |x − a| < r, |x − a| ≤ r, |x − a| > r a rovnice |x − a| = r'
    ],
    planContent: [
      'V bunke obsahového štandardu tematického celku je v poskytnutom tematickom pláne iba text „Pridať / upraviť text“. Písomka preto nevydáva žiadny doplnený text za oficiálny obsahový štandard; obsah vychádza z hodín 38 až 42.'
    ],
    planPerformance: [
      'Tematický plán uvádza pre celok: „žiak chápe význam absolútnej hodnoty reálneho čísla, žiak vie určiť a zakresliť interval na číselnej osi, žiak vykonáva operácie so zjednotením a prienikom intervalov, žiak aplikuje intervaly pri riešení praktických úloh.“'
    ],
    goals: [
      'overiť výpočet s absolútnou hodnotou a vzdialenosť dvoch čísel (úloha 1)',
      'overiť riešenie rovníc |x − a| = r vrátane prípadu bez riešenia (úloha 2)',
      'overiť prepis medzi nerovnosťou a intervalom (úloha 3)',
      'overiť prienik a zjednotenie intervalov s dôrazom na krajné body (úlohy 4 a 5)',
      'overiť prepojenie absolútnej hodnoty a intervalu, aj pre „väčšie ako“ (úlohy 6 a 7)',
      'overiť prienik dvoch podmienok v praktickej úlohe (úloha 8)'
    ],
    competencies: [
      'presný zápis intervalov a krajných bodov',
      'prechod medzi slovným, symbolickým a grafickým vyjadrením',
      'kontrola podmienok a hraničných bodov'
    ],
    enrichment: [
      'Bonusová úloha 9 (2 b) sa nezapočítava do maxima 34 b. Overuje použitie číselnej osi pri rovnici |x − a| = 2·|x − b| a kombinácii dvoch podmienok.'
    ],
    flow: [
      '5 min: pripojenie žiakov kódom/QR, rozdelenie do skupín A a B',
      '35–40 min: samostatná práca. Postup žiaci kreslia na papier, výsledky zapisujú do aplikácie po krokoch',
      'koniec: ukončenie písomky (odpovede sa odovzdajú automaticky)',
      'po hodine: kontrola v tabuľke Opravovanie, ručná úprava bodov, export CSV; výsledky môžeš zverejniť žiakom a pozrieť si analýzu triedy'
    ],
    diagnostics: [
      'úloha 1: či žiak najprv vypočíta výraz v absolútnej hodnote (|3 − 11|) a až potom ho nahradí vzdialenosťou',
      'úloha 2: či žiak vie, že rovnica |x| = −3 nemá riešenie, a pozná dve riešenia pri r > 0',
      'úloha 3: či žiak rozlišuje otvorený a uzavretý koniec a nekonečno',
      'úlohy 4 a 5: či žiak kontroluje krajné body osobitne pre prienik a zjednotenie',
      'úloha 6: či žiak správne určí stred pri |x + 1| (stred −1)',
      'úloha 7: či žiak rozlišuje „menej ako“ (jeden interval) a „viac ako“ (zjednotenie dvoch)',
      'úloha 8: či žiak použije prienik pri slove „zároveň“'
    ],
    partialUse: [
      'Písomku spúšťaš v učiteľskej časti tlačidlom „Spustiť písomku“; žiak si ju samostatne otvoriť nemôže.',
      'Pre žiaka bez mobilu si môžeš vytlačiť zadanie skupiny A alebo B (aj s kľúčom) a opraviť ho ručne.',
      'Na prípravu pred písomkou slúži formatívna previerka 1-u04-h043 (s okamžitou spätnou väzbou) a zbierky v moduloch 38 až 42; pracovné listy s úlohami základ, rozšírenie, bonus vygeneruješ v časti Pracovné listy.',
      'Výsledky sa neukladajú na server. Priebeh sa zálohuje v prehliadači učiteľky; po písomke si stiahni CSV.'
    ]
  },
  student: {
    title: 'Písomka: Absolútna hodnota a intervaly',
    subtitle: 'Hodina 43 · Absolútna hodnota a intervaly',
    intro: 'Písomka má úlohy rozdelené na kroky. Za každý správny krok postupu získaš body. Zadanie sa ti zobrazí po pripojení kódom od učiteľky.',
    estimatedTime: '45 min',
    exam: true,
    activities: []
  }
});
