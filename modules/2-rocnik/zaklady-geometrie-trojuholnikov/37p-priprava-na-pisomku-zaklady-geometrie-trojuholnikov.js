// Príprava na písomku z celku Základy geometrie trojuholníkov (hodiny 33–36, skupiny A a B).
// Hrá sa v mobile (core/exam.js); zadania ani kľúč sú ZÁMERNE mimo tohto verejného súboru:
// ležia na serveri v api/_exams/2-u05-h037p.js a žiakom ich pošle učiteľka cez kód hodiny.
// Preto tu nie sú žiadne `activities`.
MathPlatform.registerModule({
  id: '2-u05-h037p',
  teacher: {
    placement: '2. ročník · Základy geometrie trojuholníkov · 37. hodina: Príprava na písomku (online, po krokoch)',
    prerequisites: [
      'zhodnosť (sss, sus, usu) a podobnosť (uu, sss, sus) trojuholníkov, koeficient podobnosti k',
      'súčet uhlov v trojuholníku, klasifikácia trojuholníkov, trojuholníková nerovnosť',
      'radián, vzťah 180° = π rad, prevody uhlov, dĺžka oblúka s = r · φ'
    ],
    planContent: [
      'Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Príprava vychádza z obsahu hodín 33 až 36 a nedopĺňa žiadny oficiálny štandard.'
    ],
    planPerformance: [
      'Téma celku podľa plánu: Zhodnosť a podobnosť trojuholníkov, klasifikácia a vlastnosti trojuholníkov, uhol a jeho veľkosť, uhlová a oblúková miera, prevody uhlov.'
    ],
    goals: [
      'overiť zhodnosť a podobnosť, koeficient podobnosti a jeho vplyv na obvod a obsah (úlohy 1, 6)',
      'overiť využitie podobnosti pri výške podľa tieňa (úloha 2)',
      'overiť súčet uhlov, klasifikáciu a vonkajší uhol (úloha 3)',
      'overiť trojuholníkovú nerovnosť (úloha 4)',
      'overiť radiány, prevody a dĺžku oblúka (úloha 5)',
      'overiť pojmy a bežné omyly pravda/nepravda (úloha 7)'
    ],
    competencies: [
      'presné používanie pojmov zhodnosť a podobnosť',
      'výber vhodného postupu a kontrola výsledku',
      'prechod medzi stupňami a radiánmi'
    ],
    enrichment: [
      'Bonusová úloha 8 (2 b) sa nezapočítava do maxima 29 b.'
    ],
    flow: [
      '5 min: pripojenie žiakov kódom/QR, rozdelenie do skupín A a B',
      '35–40 min: samostatná práca. Postup žiaci počítajú a kreslia na papier, výsledky zapisujú do aplikácie po krokoch',
      'koniec: ukončenie práce (odpovede sa odovzdajú automaticky)',
      'po hodine: kontrola v tabuľke Opravovanie, ručná úprava bodov, export CSV; spoločný rozbor najčastejších chýb'
    ],
    diagnostics: [
      'úloha 1: či žiak rozlišuje zhodnosť a podobnosť a vie, ako sa mení obvod a obsah',
      'úloha 2: či žiak zostaví správny pomer výška : tieň',
      'úloha 3: či žiak správne počíta uhly v rovnoramennom trojuholníku a vonkajší uhol',
      'úloha 4: či žiak používa ostrú trojuholníkovú nerovnosť a interval pre tretiu stranu',
      'úloha 5: či žiak zamieňa π/180 a 180/π a či používa s = r · φ iba s radiánmi',
      'úloha 6: či žiak vie, že obsah sa mení k²-krát'
    ],
    partialUse: [
      'Spúšťaš ju v učiteľskej časti tlačidlom „Spustiť písomku“; žiak si ju samostatne otvoriť nemôže.',
      'Pri prevode na radiány žiak zapisuje iba koeficient pri π (5π/6 → 5/6).',
      'Pre žiaka bez mobilu si môžeš vytlačiť zadanie skupiny A alebo B (aj s kľúčom) a opraviť ho ručne.',
      'Ostrá písomka je 2-u05-h037b, má iné čísla a rovnakú stavbu.',
      'Výsledky sa neukladajú na server. Priebeh sa zálohuje v prehliadači učiteľky; po hodine si stiahni CSV.'
    ]
  },
  student: {
    title: 'Príprava na písomku: Základy geometrie trojuholníkov',
    subtitle: 'Hodina 37 · Základy geometrie trojuholníkov',
    intro: 'Príprava má úlohy rozdelené na kroky. Za každý správny krok postupu získaš body. Zadanie sa ti zobrazí po pripojení kódom od učiteľky.',
    estimatedTime: '45 min',
    exam: true,
    activities: []
  }
});
