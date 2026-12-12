// Kontrolná písomná práca z celku Stereometria – metrické úlohy (hodiny 41–55, skupiny A a B).
// Hrá sa v mobile (core/exam.js); zadania ani kľúč sú ZÁMERNE mimo tohto verejného súboru:
// ležia na serveri v api/_exams/3-u03-h056b.js a žiakom ich pošle učiteľka cez kód hodiny.
// Preto tu nie sú žiadne `activities`.
MathPlatform.registerModule({
  id: '3-u03-h056b',
  teacher: {
    placement: '3. ročník · Stereometria – metrické úlohy · 56. hodina: Kontrolná písomná práca (online, po krokoch)',
    prerequisites: [
      'objem a povrch kocky, kvádra, hranola a valca',
      'objem a povrch kužeľa, ihlana, zrezaného kužeľa a zrezaného ihlana',
      'objem a povrch gule, premena jednotiek (litre), Pytagorova veta'
    ],
    planContent: [
      'Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Písomka vychádza z obsahu hodín 41 až 55 a nedopĺňa žiadny oficiálny štandard.'
    ],
    planPerformance: [
      'Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies.'
    ],
    goals: [
      'overiť výpočet objemu a povrchu kocky, kvádra, hranola a valca (úlohy 1 až 3)',
      'overiť kužeľ, ihlan a zrezaný kužeľ vrátane strany a výšky steny (úlohy 4 až 6)',
      'overiť guľu a spätné úlohy (úloha 7)',
      'overiť slovnú úlohu s litrami a výškou hladiny (úloha 8)'
    ],
    competencies: [
      'výber vhodného vzorca a postupu',
      'správne používanie jednotiek (cm², cm³, litre)',
      'využitie Pytagorovej vety v telesách'
    ],
    enrichment: [
      'Bonusová úloha 9 (2 b) sa nezapočítava do maxima 31 b.'
    ],
    flow: [
      '5 min: pripojenie žiakov kódom/QR, rozdelenie do skupín A a B',
      '35–40 min: samostatná práca. Postup žiaci počítajú a kreslia na papier, výsledky zapisujú do aplikácie po krokoch',
      'koniec: ukončenie písomky (odpovede sa odovzdajú automaticky)',
      'po hodine: kontrola v tabuľke Opravovanie, ručná úprava bodov, export CSV'
    ],
    diagnostics: [
      'úlohy 1 až 3: či žiak správne rozlišuje povrch a objem a jednotky',
      'úloha 4 a 5: či žiak používa stranu s a výšku bočnej steny vₛ (nie výšku v) v plášti',
      'úloha 6: či žiak nezabúda stredný člen v objeme zrezaného telesa',
      'úloha 7: či žiak zvláda spätný výpočet polomeru z objemu',
      'úloha 8: či žiak správne premieňa m na dm a objem na litre'
    ],
    partialUse: [
      'Spúšťaš ju v učiteľskej časti tlačidlom „Spustiť písomku“; žiak si ju samostatne otvoriť nemôže.',
      'Pri telesách s π žiak zapisuje iba koeficient pri π (36π → 36, 32π/3 → 32/3).',
      'Pre žiaka bez mobilu si môžeš vytlačiť zadanie skupiny A alebo B (aj s kľúčom) a opraviť ho ručne.',
      'Prípravná verzia s inými číslami je 3-u03-h056p; formatívna previerka s okamžitou spätnou väzbou je 3-u03-h056.',
      'Výsledky sa neukladajú na server. Priebeh sa zálohuje v prehliadači učiteľky; po hodine si stiahni CSV.'
    ]
  },
  student: {
    title: 'Kontrolná písomná práca: Stereometria – metrické úlohy',
    subtitle: 'Hodina 56 · Stereometria – metrické úlohy',
    intro: 'Písomka má úlohy rozdelené na kroky. Za každý správny krok postupu získaš body. Zadanie sa ti zobrazí po pripojení kódom od učiteľky.',
    estimatedTime: '45 min',
    exam: true,
    activities: []
  }
});
