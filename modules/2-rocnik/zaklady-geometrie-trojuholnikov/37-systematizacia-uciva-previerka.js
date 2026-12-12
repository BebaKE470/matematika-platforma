MathPlatform.registerModule({
  "id": "2-u05-h037",
  "teacher": {
    "placement": "2. ročník · Základy geometrie trojuholníkov · 37. hodina: Systematizácia učiva, previerka",
    "prerequisites": [
      "celá téma Základy geometrie trojuholníkov (hodiny 33–36): zhodnosť a podobnosť, klasifikácia, trojuholníková nerovnosť, radián a prevody uhlov"
    ],
    "planContent": [
      "Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Modul vychádza z názvu hodiny."
    ],
    "planPerformance": [
      "Téma hodiny podľa plánu: „Systematizácia učiva, previerka“ — hodina zhŕňa celý celok a obsahuje krátku previerku."
    ],
    "goals": [
      "Kognitívny cieľ: žiak si systematicky utriedi všetky pojmy celku (zhodnosť, podobnosť, klasifikácia, trojuholníková nerovnosť, radián).",
      "Afektívny cieľ: žiak si dôveruje pri kombinovaní viacerých pojmov naraz.",
      "Praktický cieľ: žiak vyrieši sériu úloh naprieč celým celkom ako prípravu na previerku.",
      "Kritérium úspechu: žiak správne vyrieši aspoň 4 z 5 úloh."
    ],
    "competencies": [
      "matematická komunikácia a presné používanie terminológie",
      "systematizácia väčšieho celku učiva",
      "digitálna kompetencia pri účelnom použití interaktívnej platformy"
    ],
    "enrichment": [
      "Bez doplňujúceho obohatenia nad rámec celého celku — táto hodina je jeho systematickým zhrnutím."
    ],
    "flow": [
      "0–8 min – spoločne zostaviť prehľadnú tabuľku všetkých pojmov celku na tabuli.",
      "8–20 min – platforma: systematické precvičenie pestrej zmesi úloh (rozcvička pred previerkou).",
      "20–40 min – previerka (mimo aplikácie, na papieri).",
      "40–45 min – zber prác, krátke zhodnotenie."
    ],
    "diagnostics": [
      "ktorá časť celku (zhodnosť/podobnosť, klasifikácia, trojuholníková nerovnosť, radián) robí žiakovi najviac problém pred previerkou"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu. Ostrú online písomku (hodnotenie postupu po krokoch) nájdeš ako 2-u05-h037b a prípravu na ňu ako 2-u05-h037p; táto previerka slúži na opakovanie s okamžitou spätnou väzbou.",
      "Túto rozcvičku možno vynechať, ak trieda potrebuje viac času priamo na previerku.",
      "Pomôcky: tabuľa, zošit, písacie potreby, projektor/interaktívna tabuľa a platforma na rozcvičku; papier na previerku.",
      "Hodnotenie: samotná previerka sa hodnotí známkou mimo platformy; rozcvička v aplikácii slúži ako posledná spätná väzba, XP nie sú známka."
    ]
  },
  "student": {
    "title": "Systematizácia učiva pred previerkou",
    "subtitle": "Téma 37 · Základy geometrie trojuholníkov",
    "intro": "Zhrnieme celý celok o trojuholníkoch a uhloch a precvičíme ho na zmesi úloh pred písomkou.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "zopakovať zhodnosť, podobnosť, klasifikáciu a trojuholníkovú nerovnosť",
          "previesť uhly medzi stupňami a radiánmi a použiť s = r · φ",
          "rozpoznať, ktorý postup treba na ktorú úlohu"
        ]
      },
      {
        "id": "intro",
        "type": "explain",
        "phase": "ZHRNUTIE",
        "title": "Prehľad celku Základy geometrie trojuholníkov",
        "html": "<p>Celý celok na jednej obrazovke. Ku každej téme je pravidlo, ktoré treba vedieť, a typická chyba.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Téma</th><th>Pravidlo</th><th>Typická chyba</th></tr></thead><tbody><tr><td>Zhodnosť</td><td>sss, sus (uhol medzi stranami), usu</td><td>uuu nestačí, to je len podobnosť</td></tr><tr><td>Podobnosť</td><td>uu, sss (rovnaký pomer), sus; k = nová strana : pôvodná</td><td>obsah sa mení k²-krát, nie k-krát</td></tr><tr><td>Uhly</td><td>α + β + γ = 180°; v rovnoramennom sú rovnaké uhly pri základni</td><td>zabudnúť, že rovnaké sú uhly pri základni</td></tr><tr><td>Klasifikácia</td><td>podľa strán (rovno-, rôzno-) a podľa uhlov (ostro-, pravo-, tupo-)</td><td>dva tupé alebo pravé uhly neexistujú</td></tr><tr><td>Trojuholníková nerovnosť</td><td>|a − b| &lt; c &lt; a + b (ostrá nerovnosť)</td><td>overiť len jednu dvojicu strán, alebo pripustiť rovnosť</td></tr><tr><td>Radián</td><td>180° = π rad; s = r · φ</td><td>použiť vzorec s = r · φ s uhlom v stupňoch</td></tr><tr><td>Prevody</td><td>° → rad: aká časť zo 180° · π; rad → °: π = 180°</td><td>zamieňať π/180 a 180/π</td></tr></tbody></table></div>",
        "remember": "Pri každej úlohe najprv rozhodni, ktorá téma to je, a až potom počítaj."
      },
      {
        "id": "q1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "zhodnosť a podobnosť",
        "question": "Dva trojuholníky majú zhodné dve strany a uhol nimi zovretý. Podľa ktorej vety sú zhodné?",
        "options": [
          "usu",
          "sss",
          "sus"
        ],
        "answer": 2,
        "correct": "Správne. Dve strany a uhol medzi nimi zodpovedá vete sus.",
        "hint": "Skratka vety popisuje poradie zhodných prvkov: strana-uhol-strana."
      },
      {
        "id": "q2",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "klasifikácia trojuholníkov",
        "question": "Trojuholník má uhly 50°, 60°, 70°. Ako ho klasifikujeme podľa uhlov?",
        "options": [
          "tupouhlý",
          "pravouhlý",
          "ostrouhlý"
        ],
        "answer": 2,
        "correct": "Správne. Všetky tri uhly sú ostré (menšie ako 90°) — trojuholník je ostrouhlý.",
        "hint": "Skontroluj, či je niektorý z uhlov 90° alebo väčší ako 90°."
      },
      {
        "id": "q3",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "trojuholníková nerovnosť",
        "question": "Môžu úsečky 2cm, 2cm, 5cm tvoriť trojuholník?",
        "options": [
          "Áno, dve strany sú rovnaké.",
          "Nie, lebo 2+2=4 nie je väčšie ako 5.",
          "Nedá sa to rozhodnúť."
        ],
        "answer": 1,
        "correct": "Správne. 2+2=4 < 5, čo porušuje trojuholníkovú nerovnosť.",
        "hint": "Over súčet dvoch najkratších strán oproti najdlhšej."
      },
      {
        "id": "q-sim",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "podobnosť trojuholníkov",
        "question": "Trojuholník má strany 6, 8, 12 cm a druhý má strany 3, 4, 6 cm. Sú podobné? Aký je koeficient podobnosti z prvého na druhý?",
        "options": [
          "Nie sú podobné.",
          "Sú podobné, k = 2.",
          "Sú podobné, k = 1/2."
        ],
        "answer": 2,
        "correct": "Správne. 3 : 6 = 4 : 8 = 6 : 12 = 1/2.",
        "hint": "Vydeľ každú stranu druhého trojuholníka zodpovedajúcou stranou prvého."
      },
      {
        "id": "q-iso",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "uhly v trojuholníku",
        "question": "Rovnoramenný trojuholník má dva uhly 70° (pri základni). Aký veľký je uhol pri vrchole a aký je to trojuholník podľa uhlov?",
        "options": [
          "40°, ostrouhlý",
          "70°, ostrouhlý",
          "40°, tupouhlý"
        ],
        "answer": 0,
        "correct": "Správne. 180° − 140° = 40°, všetky uhly (70°, 70°, 40°) sú ostré.",
        "hint": "Od 180° odpočítaj dva uhly pri základni a skontroluj, či je niektorý uhol aspoň 90°."
      },
      {
        "id": "q-exist",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "trojuholníková nerovnosť",
        "question": "Môže existovať trojuholník so stranami 4 cm, 4 cm, 9 cm?",
        "options": [
          "Áno, je rovnoramenný.",
          "Nie, 4 + 4 = 8 nie je väčšie ako 9.",
          "Áno, súčet všetkých strán je 17 cm."
        ],
        "answer": 1,
        "correct": "Správne. Súčet dvoch kratších strán musí byť väčší ako najdlhšia strana.",
        "hint": "Porovnaj súčet dvoch najkratších strán s najdlhšou stranou."
      },
      {
        "id": "q-arc2",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "radián",
        "question": "Kružnica má polomer 6 cm. Aký dlhý je oblúk so stredovým uhlom π/3 rad?",
        "options": [
          "2π cm",
          "π/3 cm",
          "6π cm"
        ],
        "answer": 0,
        "correct": "Správne. s = r · φ = 6 · π/3 = 2π cm.",
        "hint": "Použi s = r · φ."
      },
      {
        "id": "q-error",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak prevádza 30° na radiány a napíše výsledok 30·180/π (opačný zlomok). Kde je chyba?",
        "options": [
          "Pri prevode ZO stupňov NA radiány sa násobí zlomkom π/180, nie 180/π.",
          "Žiadna chyba, výsledok je správny.",
          "Mal namiesto násobenia sčítať 180 a π."
        ],
        "answer": 0,
        "correct": "Presne. Smer prevodu určuje, ktorý zlomok (π/180 alebo 180/π) sa použije.",
        "hint": "Over si na uhle 180° = π rad, ktorý zlomok dáva zmysluplný výsledok."
      },
      {
        "id": "q-eval",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "koeficient podobnosti",
        "title": "Vypočítaj koeficient podobnosti",
        "prompt": "Trojuholník má stranu a=5cm, podobný trojuholník má zodpovedajúcu stranu a'=15cm. Zapíš koeficient podobnosti k (z prvého na druhý).",
        "validate": "exact",
        "answer": 3,
        "success": "Správne. k = a'/a = 15/5 = 3.",
        "hint": "Vydeľ stranu druhého trojuholníka stranou prvého.",
        "reveal": "k = 15/5 = 3."
      },
      {
        "id": "n-deg",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "prevod uhlov",
        "title": "Z radiánov na stupne",
        "prompt": "Preveď 5π/4 rad na stupne.",
        "validate": "exact",
        "answer": 225,
        "success": "Správne. 5 · 180° : 4 = 225°.",
        "hint": "Dosaď π = 180°.",
        "reveal": "Správne je 225: 5 · 45°."
      },
      {
        "id": "n-count",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "trojuholníková nerovnosť",
        "title": "Koľko celých dĺžok?",
        "prompt": "Dve strany trojuholníka majú 5 cm a 12 cm. Koľko celých čísel (v cm) môže byť dĺžkou tretej strany?",
        "validate": "exact",
        "answer": 9,
        "success": "Správne. 7 < c < 17, celé hodnoty 8 až 16, teda 9.",
        "hint": "Tretia strana je väčšia ako rozdiel a menšia ako súčet strán.",
        "reveal": "Správne je 9: c ∈ (7; 17), 8 až 16."
      },
      {
        "id": "n-arc3",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "radián",
        "title": "Dĺžka oblúka",
        "prompt": "Polomer kružnice je 4 cm a stredový uhol 2,5 rad. Aká dlhá je dĺžka oblúka (v cm)?",
        "validate": "exact",
        "answer": 10,
        "success": "Správne. s = 4 · 2,5 = 10 cm.",
        "hint": "Vynásob polomer uhlom v radiánoch.",
        "reveal": "Správne je 10: s = r · φ."
      },
      {
        "id": "sort-celok",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "kombinácia zručností",
        "title": "Pravda alebo nepravda?",
        "question": "Rozhodni, či je tvrdenie z celku pravdivé.",
        "labels": [
          "Pravda",
          "Nepravda"
        ],
        "items": [
          {
            "text": "Trojuholníky s rovnakými uhlami sú vždy zhodné.",
            "answer": false,
            "why": "Sú podobné, ale môžu mať rôznu veľkosť."
          },
          {
            "text": "Ak k = 3, obsah sa zväčší 9-krát.",
            "answer": true,
            "why": "Obsah sa mení k²-krát, 3² = 9."
          },
          {
            "text": "Rovnostranný trojuholník je vždy ostrouhlý.",
            "answer": true,
            "why": "Všetky jeho uhly majú 60°."
          },
          {
            "text": "Strany 2, 3, 5 cm tvoria trojuholník.",
            "answer": false,
            "why": "2 + 3 = 5 nie je väčšie ako 5."
          },
          {
            "text": "1 rad je približne 57,3°.",
            "answer": true,
            "why": "180° : π ≈ 57,3°."
          },
          {
            "text": "π/2 rad = 45°.",
            "answer": false,
            "why": "π/2 rad = 90°."
          }
        ]
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Vysvetli vlastnými slovami",
        "prompt": "Ktorý pojem z tohto celku (zhodnosť, podobnosť, klasifikácia, trojuholníková nerovnosť, radián) je podľa teba najviac prepojený s praxou geodeta, a prečo?",
        "model": "Napríklad podobnosť trojuholníkov je veľmi prepojená s praxou geodeta — mierka mapy je v podstate koeficient podobnosti medzi skutočným terénom a jeho zobrazením na mape, a meranie neprístupných vzdialeností (napr. výšky budovy) pomocou podobných trojuholníkov je bežnou geodetickou technikou."
      },
      {
        "id": "final-check",
        "type": "choice",
        "phase": "OVER",
        "skill": "kombinácia zručností",
        "question": "Preveď 60° na radiány.",
        "options": [
          "π/6 rad",
          "π/2 rad",
          "π/3 rad"
        ],
        "answer": 2,
        "correct": "Správne. 60·π/180 = π/3.",
        "hint": "Vynásob 60 zlomkom π/180 a zjednoduš."
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: celok trojuholníky",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Zmes úloh z celého celku. Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Sú trojuholníky zhodné? a) strany 4, 6, 8 a 8, 4, 6 b) uhly 50°, 60°, 70° a 50°, 60°, 70° c) dve strany 3 a 4 a uhol 50° medzi nimi v oboch",
            "answer": "a) áno (sss)<br>b) nedá sa rozhodnúť, sú len podobné<br>c) áno (sus)"
          },
          {
            "level": "zaklad",
            "text": "Trojuholníky majú strany 5, 7, 9 a 15, 21, 27. Zisti, či sú podobné, a vypočítaj k.",
            "answer": "15 : 5 = 21 : 7 = 27 : 9 = 3. Podobné, k = 3."
          },
          {
            "level": "zaklad",
            "text": "Trojuholník má uhly 40° a 80°. Aký je tretí uhol? Aký je to trojuholník podľa uhlov?",
            "answer": "60°, ostrouhlý."
          },
          {
            "level": "zaklad",
            "text": "Preveď: a) 45° na radiány b) 2π/3 rad na stupne",
            "answer": "a) π/4<br>b) 120°"
          },
          {
            "level": "rozsirenie",
            "text": "Dve strany trojuholníka majú 3 cm a 4 cm. Zapíš interval pre tretiu stranu. Koľko celých dĺžok vyhovuje?",
            "answer": "c ∈ (1; 7). Celé hodnoty 2, 3, 4, 5, 6, teda 5."
          },
          {
            "level": "rozsirenie",
            "text": "Trojuholník má strany 6, 9, 12 cm. Podobný trojuholník má obvod 54 cm. Vypočítaj jeho strany.",
            "answer": "Obvod 27 cm, k = 54 : 27 = 2. Strany 12, 18, 24 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Oblúk kružnice s polomerom 7 cm má stredový uhol 120°. Vypočítaj jeho dĺžku.",
            "answer": "120° = 2π/3. s = 7 · 2π/3 = 14π/3 ≈ 14,66 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Rovnoramenný trojuholník má uhol pri vrchole 72°. Aké sú uhly pri základni v stupňoch a v radiánoch?",
            "answer": "(180° − 72°) : 2 = 54°, to je 3π/10 rad."
          },
          {
            "level": "bonus",
            "text": "Podobné trojuholníky majú obsahy 8 cm² a 18 cm². Aký je k? Strana menšieho je 10 cm, aká je zodpovedajúca strana väčšieho?",
            "answer": "k² = 18 : 8 = 9/4, k = 3/2. Strana väčšieho 10 · 3/2 = 15 cm."
          },
          {
            "level": "bonus",
            "text": "Rovnoramenný trojuholník má obvod 30 cm a rameno r. Aké hodnoty môže r mať?",
            "answer": "Základňa 30 − 2r > 0, teda r < 15. Nerovnosť: r + r > 30 − 2r, teda r > 7,5. Teda r ∈ (7,5; 15)."
          },
          {
            "level": "bonus",
            "text": "Koľko rôznych trojuholníkov s celočíselnými stranami a obvodom 10 cm existuje? Vypíš ich.",
            "answer": "Najdlhšia strana menšia ako 5. Trojuholníky (2, 4, 4) a (3, 3, 4). Spolu 2."
          },
          {
            "level": "bonus",
            "text": "Aký uhol zvierajú ručičky hodín o 4:00? Zapíš v stupňoch a v radiánoch.",
            "answer": "Medzi dvoma číslami ciferníka je 30°, takže 4 · 30° = 120° = 2π/3 rad."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Si pripravený/á na previerku?",
        "skills": [
          "zhodnosť a podobnosť trojuholníkov",
          "klasifikácia a trojuholníková nerovnosť",
          "radián a prevody uhlov"
        ],
        "prompt": "Označ, ktoré časti témy ešte potrebuješ zopakovať pred previerkou. Nie je to známka."
      }
    ]
  },
  "worksheet": {
    "tasks": [
      {
        "id": "w1",
        "level": "zaklad",
        "space": 4,
        "text": "Dopočítaj tretí uhol a klasifikuj trojuholník podľa uhlov (a podľa strán, ak sa dá): a) 55°, 65° b) 120°, 30° c) 45°, 90°",
        "answer": "a) 60°, ostrouhlý<br>b) 30°, tupouhlý a rovnoramenný<br>c) 45°, pravouhlý a rovnoramenný"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 4,
        "text": "Trojuholník má strany 4, 5, 6 cm. Vypočítaj strany podobného trojuholníka pre k = 3 a pre k = 1/2. Aký je k, ak sa strana 10 cm zmení na 4 cm?",
        "answer": "k = 3: 12, 15, 18 cm<br>k = 1/2: 2, 2,5, 3 cm<br>k = 4 : 10 = 0,4"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Preveď: a) 30°, 45°, 60° na radiány b) π/2, π/3, 3π/4 na stupne",
        "answer": "a) π/6, π/4, π/3<br>b) 90°, 60°, 135°"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Dve strany trojuholníka majú 7 cm a 10 cm. Zapíš interval pre tretiu stranu. Ktoré z hodnôt 3, 4, 16, 17 vyhovujú? Koľko celých hodnôt je v intervale?",
        "answer": "(3; 17). Vyhovujú 4 a 16. Celé hodnoty 4 až 16, spolu 13."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Trojuholník má strany 8, 10, 12 cm. Podobný trojuholník má obvod 90 cm. Vypočítaj k, jeho strany a pomer obsahov.",
        "answer": "Obvod 30 cm, k = 3. Strany 24, 30, 36 cm. Obsahy sú v pomere 9 : 1."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Človek vysoký 1,7 m vrhá tieň 1,2 m. V tej istej chvíli vrhá strom tieň 9 m. Aká je výška stromu?",
        "answer": "1,7 : 1,2 = v : 9, v = 9 · 1,7 : 1,2 = 12,75 m."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Rovnoramenný trojuholník: a) uhol pri vrchole 80°, uhly pri základni? b) uhol pri základni 35°, uhol pri vrchole a typ podľa uhlov? c) uhol pri základni 60°, aký je to trojuholník?",
        "answer": "a) 50° a 50°<br>b) 110°, tupouhlý<br>c) 60°, rovnostranný"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "a) r = 10 cm, φ = 0,8 rad, s? b) r = 6 cm, φ = 150°, s? c) s = 15 cm, r = 6 cm, φ v rad aj v stupňoch?",
        "answer": "a) 8 cm<br>b) 150° = 5π/6, s = 5π ≈ 15,7 cm<br>c) φ = 2,5 rad ≈ 143,2°"
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Rozhodni, či je tvrdenie pravdivé, a zdôvodni: a) Trojuholníky s rovnakými uhlami sú zhodné. b) Súčet dvoch strán trojuholníka je vždy väčší ako tretia. c) 1 rad < 90°. d) Každý rovnostranný trojuholník je ostrouhlý. e) Dva rovnoramenné trojuholníky s rovnakým uhlom pri vrchole sú podobné.",
        "answer": "a) nie, sú len podobné<br>b) áno<br>c) áno (≈ 57,3°)<br>d) áno (60°)<br>e) áno (rovnaké sú aj uhly pri základni, kritérium uu)"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Preveď: a) 3π/5 na stupne b) 5π/12 na stupne c) 72° na radiány d) 125° na radiány",
        "answer": "a) 108°<br>b) 75°<br>c) 2π/5<br>d) 25π/36"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Podobné trojuholníky majú obsahy 12 cm² a 75 cm². Vypočítaj k z menšieho na väčší. Strana menšieho je 6 cm. Aká je zodpovedajúca strana väčšieho?",
        "answer": "k² = 75 : 12 = 25/4, k = 5/2. Strana 6 · 5/2 = 15 cm."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Koľko rôznych trojuholníkov s celočíselnými stranami a obvodom 10 cm existuje? Ktoré sú rovnoramenné?",
        "answer": "Najdlhšia strana je menšia ako 5. Trojuholníky: (2, 4, 4) a (3, 3, 4). Oba sú rovnoramenné."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 5,
        "text": "Uhly trojuholníka sú v pomere 3 : 4 : 5. Zapíš ich v stupňoch aj radiánoch a klasifikuj trojuholník.",
        "answer": "12 dielov = 180°, 1 diel = 15°. Uhly 45°, 60°, 75° = π/4, π/3, 5π/12. Ostrouhlý."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Trojuholník ABC má AB = 6, AC = 9 a ∠A = 40°. Trojuholník PQR má PQ = 4, PR = 6 a ∠P = 40°. Sú podobné? Podľa ktorého kritéria? Aké je k z PQR na ABC?",
        "answer": "6 : 4 = 9 : 6 = 3/2 a uhol medzi stranami je rovnaký. Podobné podľa sus, k = 3/2."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 6,
        "text": "Model budovy je v mierke 1 : 50. Plocha strechy modelu je 0,3 m². Aká je skutočná plocha strechy? (Plochy sa menia k²-krát.)",
        "answer": "k = 50, plocha sa zväčší 50² = 2 500-krát: 0,3 · 2 500 = 750 m²."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Tetiva kružnice s polomerom r má dĺžku r. Aký veľký je príslušný stredový uhol v radiánoch aj v stupňoch? Použi trojuholník vytvorený stredom a koncami tetivy. Aký dlhý je jej oblúk??",
        "answer": "Trojuholník so stranami r, r, r je rovnostranný, teda uhol 60° = π/3 rad. Oblúk s = r · π/3."
      }
    ]
  }
});
