MathPlatform.registerModule({
  "id": "3-u03-h041",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 41. hodina: Povrch a objem - kocka",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem - kocka“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem - kocka“",
      "prepájať názornú, slovnú a symbolickú reprezentáciu",
      "vysvetliť postup a skontrolovať výsledok"
    ],
    "competencies": [
      "matematická komunikácia",
      "modelovanie a reprezentácie",
      "argumentácia a kontrola výsledku",
      "prehľadný ručný zápis"
    ],
    "enrichment": [
      "Návrh maturitného štandardu je použitý iba ako obohatenie spôsobu práce: interpretácia, modelovanie, reprezentácie a zdôvodnenie. Neurčuje poradie učiva."
    ],
    "flow": [
      "2–3 min: problém alebo názorný podnet",
      "cca 15 min: vybrané digitálne aktivity",
      "8–10 min: ručné riešenie a zápis do zošita",
      "3–5 min: spoločná kontrola"
    ],
    "diagnostics": [
      "žiak rozumie použitým symbolom",
      "nevykonáva operáciu bez kontroly podmienok",
      "vie výsledok vysvetliť slovami"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu; mobil nenahrádza ručné počítanie ani náčrt.",
      "Modul možno použiť celý približne 15 minút alebo vybrať jeho časť.",
      "Mobil nenahrádza ručné počítanie, náčrt, presný zápis ani argumentáciu."
    ]
  },
  "student": {
    "title": "Povrch a objem - kocka",
    "subtitle": "Téma 41 · Stereometria metrické úlohy",
    "intro": "Odvodíme povrch a objem kocky, naučíme sa ich použiť aj spätne (z objemu na hranu) a vypočítať uhlopriečky.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Štvorec so stranou <em>a</em> má obsah <em>a</em>². Dĺžka sa meria v cm, obsah (plocha) v cm² a objem (priestor) v cm³.</p><p>Pre jednotky objemu platí: 1 dm³ = 1 000 cm³ = 1 liter. Z rovinnej geometrie poznáš aj Pytagorovu vetu <em>c</em>² = <em>a</em>² + <em>b</em>², ktorú využijeme pri uhlopriečkach.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vypočítať povrch a objem kocky",
          "z objemu alebo povrchu určiť hranu",
          "vypočítať stenovú a telesovú uhlopriečku",
          "správne používať jednotky cm², cm³, litre"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Kocka: 6 zhodných štvorcov",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 232 204\" role=\"img\" aria-label=\"Kváder\" style=\"max-width:232px\"><line x1=\"30\" y1=\"170\" x2=\"92\" y2=\"135.9\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"92\" y1=\"135.9\" x2=\"92\" y2=\"25.9\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"92\" y1=\"135.9\" x2=\"202\" y2=\"135.9\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><rect x=\"30\" y=\"60\" width=\"110\" height=\"110\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"30\" y1=\"60\" x2=\"92\" y2=\"25.9\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"140\" y1=\"60\" x2=\"202\" y2=\"25.9\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"92\" y1=\"25.9\" x2=\"202\" y2=\"25.9\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"140\" y1=\"170\" x2=\"202\" y2=\"135.9\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"202\" y1=\"25.9\" x2=\"202\" y2=\"135.9\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><text x=\"80\" y=\"192\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a</text><text x=\"179\" y=\"174.95\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a</text><text x=\"10\" y=\"121\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a</text></svg></div><p>Kocka má <strong>6 stien</strong> (všetky sú štvorce so stranou <em>a</em>), <strong>12 hrán</strong> rovnakej dĺžky a <strong>8 vrcholov</strong>. Ak ju rozstrihneme pozdĺž hrán a rozložíme do roviny, dostaneme jej <strong>sieť</strong>: šesť štvorcov.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Povrch a objem kocky",
        "html": "<p><strong>Povrch</strong> je obsah všetkých stien spolu. Každá stena má obsah <em>a</em>² a stien je 6.</p><div class=\"formula\">S = 6a²<span class=\"formula-note\">V = a³ (hrana krát hrana krát hrana)</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kocka s hranou a = 5 cm:</p><p>S = 6 · 5² = 6 · 25 = 150 cm²</p><p>V = 5³ = 125 cm³</p></div><div class=\"warning\"><strong>Pozor:</strong> Povrch je v cm² (štvorcové jednotky), objem v cm³ (kubické jednotky). Výsledok bez správnej jednotky nie je úplný.</div>",
        "remember": "Povrch kocky S = 6a², objem V = a³."
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Z objemu alebo povrchu späť na hranu",
        "html": "<p>Úlohy môžu ísť aj opačne: poznáme objem alebo povrch a hľadáme hranu.</p><ol class=\"steps\"><li>Z objemu: a³ = V, hľadáme číslo, ktoré 3-krát vynásobené samo sebou dá V.</li><li>Z povrchu: 6a² = S, teda a² = S : 6 a potom a je jeho odmocnina.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>V = 216 cm³: 6 · 6 · 6 = 216, teda a = 6 cm.</p><p>S = 150 cm²: a² = 150 : 6 = 25, teda a = 5 cm.</p></div>"
      },
      {
        "id": "zmena",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Čo sa stane, keď zmeníme hranu",
        "html": "<p>Ak hranu kocky zväčšíme <em>k</em>-krát, povrch sa zväčší <em>k</em>²-krát a objem <em>k</em>³-krát.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>hrana</th><th>a = 2</th><th>a = 4 (2-krát viac)</th><th>a = 6 (3-krát viac)</th></tr></thead><tbody><tr><td>povrch S = 6a²</td><td>24</td><td>96 (4-krát)</td><td>216 (9-krát)</td></tr><tr><td>objem V = a³</td><td>8</td><td>64 (8-krát)</td><td>216 (27-krát)</td></tr></tbody></table></div><div class=\"warning\"><strong>Pozor:</strong> Dvojnásobná hrana neznamená dvojnásobný objem. Objem sa zväčší 2³ = 8-krát.</div>"
      },
      {
        "id": "uhlop",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Uhlopriečky kocky",
        "html": "<p><strong>Stenová uhlopriečka</strong> je uhlopriečka štvorca: z Pytagorovej vety <em>u</em>ₛ² = <em>a</em>² + <em>a</em>² = 2<em>a</em>², teda <em>u</em>ₛ = <em>a</em>√2.</p><p><strong>Telesová uhlopriečka</strong> ide cez vnútro kocky z vrcholu do protiľahlého vrcholu. Je preponou pravouhlého trojuholníka s odvesnami <em>a</em> a <em>a</em>√2: <em>u</em>² = <em>a</em>² + 2<em>a</em>² = 3<em>a</em>².</p><div class=\"formula\">uₛ = a√2 ,  u = a√3</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 4 cm: uₛ = 4√2 ≈ 5,66 cm, u = 4√3 ≈ 6,93 cm.</p></div>"
      },
      {
        "id": "jednotky",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Pozor na jednotky",
        "html": "<p>Pri premene jednotiek sa dĺžky násobia 10, obsahy 100 a objemy 1 000 (z dm na cm).</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>dĺžka</th><th>obsah</th><th>objem</th></tr></thead><tbody><tr><td>1 dm = 10 cm</td><td>1 dm² = 100 cm²</td><td>1 dm³ = 1 000 cm³ = 1 l</td></tr><tr><td>1 m = 100 cm</td><td>1 m² = 10 000 cm²</td><td>1 m³ = 1 000 dm³ = 1 000 l</td></tr></tbody></table></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kocka s hranou 20 cm = 2 dm má objem 2³ = 8 dm³ = 8 litrov.</p></div>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem kocky",
        "prompt": "Kocka má hranu 7 cm. Aký je jej objem v cm³?",
        "validate": "exact",
        "answer": 343,
        "success": "V = 7³ = 343 cm³.",
        "hint": "Vynásob 7 · 7 · 7.",
        "reveal": "Správny výsledok je 343. V = 7³ = 343 cm³."
      },
      {
        "id": "q-s",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Kocka má hranu 5 cm. Aký je jej povrch?",
        "options": [
          "25 cm²",
          "150 cm²",
          "125 cm²"
        ],
        "answer": 1,
        "correct": "S = 6 · 5² = 150 cm².",
        "hint": "Povrch sú 6 štvorcových stien."
      },
      {
        "id": "n-a",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Hrana z objemu",
        "prompt": "Objem kocky je 216 cm³. Aká je dĺžka jej hrany v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "6 · 6 · 6 = 216.",
        "hint": "Hľadáš číslo, ktoré trikrát vynásobené samo sebou dá 216.",
        "reveal": "Správny výsledok je 6. 6 · 6 · 6 = 216."
      },
      {
        "id": "n-a2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Hrana z povrchu",
        "prompt": "Povrch kocky je 96 cm². Aká je dĺžka jej hrany v cm?",
        "validate": "exact",
        "answer": 4,
        "success": "a² = 96 : 6 = 16, a = 4.",
        "hint": "Najprv povrch vydeľ šiestimi.",
        "reveal": "Správny výsledok je 4. a² = 96 : 6 = 16, a = 4."
      },
      {
        "id": "q-zmena",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Hranu kocky zväčšíme 2-krát. Ako sa zmení jej objem?",
        "options": [
          "zväčší sa 2-krát",
          "zväčší sa 4-krát",
          "zväčší sa 8-krát"
        ],
        "answer": 2,
        "correct": "Objem rastie s treťou mocninou: 2³ = 8.",
        "hint": "Objem je a³."
      },
      {
        "id": "n-l",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Litre",
        "prompt": "Kocka má hranu 30 cm. Koľko litrov vody sa do nej zmestí? (1 l = 1 000 cm³)",
        "validate": "exact",
        "answer": 27,
        "success": "30³ = 27 000 cm³ = 27 litrov.",
        "hint": "Najprv vypočítaj objem v cm³ a potom ho vydeľ 1 000.",
        "reveal": "Správny výsledok je 27. 30³ = 27 000 cm³ = 27 litrov."
      },
      {
        "id": "n-u",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Telesová uhlopriečka",
        "prompt": "Telesová uhlopriečka kocky je 6√3 cm. Aká je jej hrana v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "u = a√3, teda a = 6.",
        "hint": "Použi u = a√3.",
        "reveal": "Správny výsledok je 6. u = a√3, teda a = 6."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počítal povrch kocky s hranou 3 cm takto: 6 · 3 · 2 = 36 cm². Čo urobil zle?",
        "options": [
          "násobil hranu dvoma namiesto jej druhej mocniny",
          "zabudol, že kocka má šesť stien a nie štyri",
          "použil vzorec pre objem namiesto povrchu"
        ],
        "answer": 0,
        "correct": "Správne je S = 6 · 3² = 54 cm².",
        "hint": "Obsah štvorca je a · a, nie 2a."
      },
      {
        "id": "tf",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "pojmy a vzorce",
        "title": "Pravda alebo nepravda?",
        "question": "Rozhodni, či je tvrdenie pravdivé.",
        "labels": [
          "Pravda",
          "Nepravda"
        ],
        "items": [
          {
            "text": "Kocka má 12 hrán a 8 vrcholov.",
            "answer": true,
            "why": "Kocka má 12 hrán, 8 vrcholov a 6 stien."
          },
          {
            "text": "Objem kocky s hranou 4 cm je 12 cm³.",
            "answer": false,
            "why": "4³ = 64 cm³, nie 4 · 3."
          },
          {
            "text": "Ak hranu zdvojnásobíme, povrch sa zväčší 4-krát.",
            "answer": true,
            "why": "Povrch rastie s druhou mocninou."
          },
          {
            "text": "1 liter je 1 dm³.",
            "answer": true,
            "why": "1 l = 1 dm³ = 1 000 cm³."
          },
          {
            "text": "Telesová uhlopriečka kocky je a√2.",
            "answer": false,
            "why": "a√2 je stenová uhlopriečka, telesová je a√3."
          },
          {
            "text": "Povrch kocky sa meria v cm³.",
            "answer": false,
            "why": "Povrch sa meria v cm², objem v cm³."
          }
        ]
      },
      {
        "id": "m-s",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď povrch",
        "labels": [
          "24 cm²",
          "54 cm²",
          "96 cm²",
          "150 cm²",
          "216 cm²"
        ],
        "items": [
          {
            "text": "hrana 2 cm",
            "answer": "24 cm²"
          },
          {
            "text": "hrana 3 cm",
            "answer": "54 cm²"
          },
          {
            "text": "hrana 4 cm",
            "answer": "96 cm²"
          },
          {
            "text": "hrana 5 cm",
            "answer": "150 cm²"
          },
          {
            "text": "hrana 6 cm",
            "answer": "216 cm²"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Nakresli sieť kocky s hranou 3 cm a vypočítaj z nej povrch (spočítaj štvorce). Potom vypočítaj objem a overí, či platí S = 6a².</p>",
        "model": "<strong>KONTROLA:</strong> Sieť má 6 štvorcov, každý 3 · 3 = 9 cm², spolu 54 cm². Objem V = 27 cm³."
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu. Úlohy sú rozdelené podľa náročnosti: základ, rozšírenie, bonus.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Vypočítaj povrch a objem kocky s hranou a) 4 cm b) 6 cm c) 10 cm d) 1,5 dm.",
            "answer": "a) S = 96 cm², V = 64 cm³<br>b) S = 216 cm², V = 216 cm³<br>c) S = 600 cm², V = 1000 cm³<br>d) S = 13,5 dm², V = 3,375 dm³"
          },
          {
            "level": "zaklad",
            "text": "Hrana kocky je a) 8 cm b) 12 cm. Vypočítaj, koľko cm² papiera treba na polepenie všetkých stien.",
            "answer": "a) 6 · 64 = 384 cm²<br>b) 6 · 144 = 864 cm²"
          },
          {
            "level": "zaklad",
            "text": "Určí hranu kocky: a) V = 64 cm³ b) V = 1 000 cm³ c) S = 24 cm² d) S = 150 cm².",
            "answer": "a) 4 cm<br>b) 10 cm<br>c) 2 cm<br>d) 5 cm"
          },
          {
            "level": "zaklad",
            "text": "Preveď: a) 3 dm³ na cm³ b) 5 000 cm³ na litre c) 2 m³ na litre d) 250 cm³ na dm³.",
            "answer": "a) 3 000 cm³<br>b) 5 l<br>c) 2 000 l<br>d) 0,25 dm³"
          },
          {
            "level": "rozsirenie",
            "text": "Kocková krabica bez veka má hranu 20 cm. Koľko cm² kartónu treba (5 stien) a koľko litrov sa do nej zmestí?",
            "answer": "5 · 400 = 2 000 cm². V = 8 000 cm³ = 8 litrov."
          },
          {
            "level": "rozsirenie",
            "text": "Povrch kocky je 294 cm². Vypočítaj jej hranu a objem.",
            "answer": "a² = 294 : 6 = 49, a = 7 cm, V = 343 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Hranu kocky zväčšíme zo 4 cm na 6 cm. O koľko percent sa zväčší povrch a o koľko objem?",
            "answer": "Povrch 96 → 216 cm², 216 : 96 = 2,25, teda o 125 %. Objem 64 → 216 cm³, 216 : 64 = 3,375, teda o 237,5 %."
          },
          {
            "level": "rozsirenie",
            "text": "Stenová uhlopriečka kocky je 8√2 cm. Vypočítaj hranu, telesovú uhlopriečku a objem.",
            "answer": "a = 8 cm, u = 8√3 ≈ 13,86 cm, V = 512 cm³."
          },
          {
            "level": "bonus",
            "text": "Kocku s hranou 6 cm rozrežeme na 27 rovnakých menších kociek. Aká je hrana malej kocky? Koľkokrát väčší je súčet povrchov malých kociek ako povrch pôvodnej?",
            "answer": "Hrana malej kocky 6 : 3 = 2 cm. Povrch jednej malej 24 cm², spolu 27 · 24 = 648 cm². Pôvodný povrch 216 cm², pomer 3."
          },
          {
            "level": "bonus",
            "text": "Kocku s hranou 10 cm natrieme zvonku a rozrežeme na 1 000 kociek s hranou 1 cm. Koľko z nich má natreté práve 3, 2, 1 a 0 stien?",
            "answer": "3 steny: 8 (rohy). 2 steny: 12 · 8 = 96. 1 stenu: 6 · 8² = 384. 0 stien: 8³ = 512. Súčet 8 + 96 + 384 + 512 = 1 000."
          },
          {
            "level": "bonus",
            "text": "Telesová uhlopriečka kocky je 12 cm. Vypočítaj hranu a objem (presne a približne).",
            "answer": "a = 12/√3 = 4√3 ≈ 6,93 cm. V = (4√3)³ = 192√3 ≈ 332,6 cm³."
          },
          {
            "level": "bonus",
            "text": "Pre ktorú hranu kocky je objem číselne rovný povrchu?",
            "answer": "a³ = 6a², a = 6 (a ≠ 0). Pre a = 6 je S = V = 216."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "porozumenie",
          "presný zápis",
          "kontrola výsledku"
        ],
        "prompt": "Označ, ako dobre tomu teraz rozumieš. Nie je to známka."
      }
    ]
  },
  "worksheet": {
    "tasks": [
      {
        "id": "w1",
        "level": "zaklad",
        "space": 4,
        "text": "Doplň tabuľku pre kocku s hranou 2, 3 a 5 cm: povrch a objem.",
        "answer": "a = 2: S = 24 cm², V = 8 cm³<br>a = 3: S = 54 cm², V = 27 cm³<br>a = 5: S = 150 cm², V = 125 cm³"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Objem kocky je a) 27 cm³ b) 125 cm³ c) 1 000 cm³. Vypočítaj jej hranu.",
        "answer": "a) 3 cm<br>b) 5 cm<br>c) 10 cm"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Akvárium tvaru kocky má hranu 40 cm. Koľko litrov vody sa doň zmestí?",
        "answer": "40³ = 64 000 cm³ = 64 litrov."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj hranu a objem kocky s povrchom a) 54 cm² b) 150 cm² c) 600 cm².",
        "answer": "a) a = 3, V = 27 cm³<br>b) a = 5, V = 125 cm³<br>c) a = 10, V = 1 000 cm³"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Hranu kocky zväčšíme z 4 cm na 12 cm (3-krát). Vypočítaj povrch a objem pred zväčšením aj po ňom. Koľkokrát sa zväčšili?",
        "answer": "Pred: S = 96 cm², V = 64 cm³. Po: S = 864 cm², V = 1 728 cm³. Povrch 9-krát, objem 27-krát."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Debna tvaru kocky s hranou 1,5 m je bez veka. Koľko m² dosiek treba a koľko to bude stáť pri cene 8 € za m²?",
        "answer": "Povrch 5 stien: 5 · 2,25 = 11,25 m². Cena 11,25 · 8 = 90 €."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kocka má hranu 9 cm. Vypočítaj stenovú aj telesovú uhlopriečku (približne na 2 desatinné miesta).",
        "answer": "uₛ = 9√2 ≈ 12,73 cm, u = 9√3 ≈ 15,59 cm."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Dve kocky majú hrany 5 cm a 3 cm. O koľko sa líši ich povrch a o koľko ich objem?",
        "answer": "Povrch 150 − 54 = 96 cm². Objem 125 − 27 = 98 cm³."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Povrch kocky je 24 cm². Aký bude objem kocky, ktorá má dvojnásobnú hranu?",
        "answer": "a = 2 cm, nová hrana 4 cm, V = 64 cm³."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kostru kocky vyrobíme z drôtu (12 hrán). Máme 108 cm drôtu. Vypočítaj povrch a objem takejto kocky.",
        "answer": "Hrana 108 : 12 = 9 cm. S = 486 cm², V = 729 cm³."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 5,
        "text": "Nájdi hranu kocky, pri ktorej sa jej objem v cm³ rovná jej povrchu v cm².",
        "answer": "a³ = 6a², a = 6 cm (S = V = 216)."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Kocku s hranou 6 cm rozrežeme jedným rezom na dva kvádre 6 × 6 × 2 a 6 × 6 × 4. Aký je súčet ich povrchov a o koľko je väčší ako povrch kocky?",
        "answer": "Povrch prvého: 2(36 + 12 + 12) = 120, druhého 2(36 + 24 + 24) = 168. Súčet 288 cm². Pôvodne 216 cm², rozdiel 72 = 2 · 36, teda dve nové steny."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Kocku s hranou 5 cm natrieme a rozrežeme na 125 kociek s hranou 1 cm. Koľko kociek je natretých na práve 2 stenách? Koľko je nenatretých?",
        "answer": "2 steny: 12 · 3 = 36. Nenatreté: 3³ = 27."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Telesová uhlopriečka kocky je 9 cm. Vypočítaj hranu (presne) a objem (približne na 1 desatinné miesto).",
        "answer": "a = 9/√3 = 3√3 ≈ 5,2 cm. V = 27 · 3√3 = 81√3 ≈ 140,3 cm³."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 5,
        "text": "Objem kocky sa zväčšil o 700 %. Ako sa zmenila hrana a ako povrch?",
        "answer": "Nový objem je 8-násobný, hrana 2-násobná, povrch 4-násobný (o 300 %)."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 5,
        "text": "Z kocky s hranou 6 cm vyrežeme v jednom rohu malú kocku s hranou 2 cm. Zmení sa povrch? Aký je objem zvyšku?",
        "answer": "Povrch sa nezmení (zmizli 3 štvorce 2 × 2, pribudli 3 rovnaké), 216 cm². Objem 216 − 8 = 208 cm³."
      }
    ]
  }
});
