MathPlatform.registerModule({
  "id": "3-u03-h046",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 46. hodina: Povrch a objem kužeľa",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem kužeľa“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem kužeľa“",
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
    "title": "Povrch a objem kužeľa",
    "subtitle": "Téma 46 · Stereometria metrické úlohy",
    "intro": "Odvodíme objem a povrch kužeľa, naučíme sa pracovať s jeho stranou, sieťou (výseč) a osovým rezom.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z valca vieš V = πr²v. Z planimetrie poznáš kruhovú výseč: pre stredový uhol α a polomer ρ má dĺžku oblúka l = 2πρ · α/360° a obsah S = πρ² · α/360° = ½ · l · ρ. A samozrejme Pytagorovu vetu pre pravouhlé trojuholníky.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "používať pojmy r, v, s a s² = r² + v²",
          "vypočítať V = ⅓πr²v a S = πr² + πrs",
          "určiť uhol výseče rozvinutého plášťa",
          "riešiť spätné úlohy"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Kužeľ: r, v a strana s",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 240 190\" role=\"img\" aria-label=\"Kužeľ\" style=\"max-width:240px\"><line x1=\"120\" y1=\"20\" x2=\"40\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"120\" y1=\"20\" x2=\"200\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><path d=\"M40 150 A80 24 0 0 0 200 150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M40 150 A80 24 0 0 1 200 150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"120\" y1=\"20\" x2=\"120\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"120\" y1=\"150\" x2=\"200\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><circle cx=\"120\" cy=\"150\" r=\"3\" fill=\"currentColor\"/><text x=\"128\" y=\"95\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >v</text><text x=\"156\" y=\"170\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >r</text><text x=\"174\" y=\"80\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >s</text></svg></div><p>Kužeľ má kruhovú podstavu s polomerom <em>r</em>, vrchol a plášť. Výška <em>v</em> je kolmá vzdialenosť vrcholu od podstavy a <strong>strana kužeľa</strong> <em>s</em> je úsečka z vrcholu na kružnicu podstavy. Výška, polomer a strana tvoria pravouhlý trojuholník:</p><div class=\"formula\">s² = r² + v²</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Časté pytagorejské trojice: (3, 4, 5), (6, 8, 10), (5, 12, 13), (8, 15, 17), (9, 12, 15).</p></div>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch kužeľa",
        "html": "<p>Objem kužeľa je tretina objemu valca s rovnakou podstavou a výškou (tri kužele naplnia valec).</p><div class=\"formula\">V = ⅓ π r² v<span class=\"formula-note\">S = π r² + π r s (podstava + plášť)</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r = 3 cm, v = 4 cm, s = 5 cm:</p><p>V = ⅓ · π · 9 · 4 = 12π ≈ 37,7 cm³</p><p>S = 9π + π · 3 · 5 = 24π ≈ 75,4 cm²</p></div><div class=\"warning\"><strong>Pozor:</strong> Do plášťa patrí strana s, nie výška v. Výšku používaš v objeme.</div>",
        "remember": "Kužeľ: V = ⅓πr²v, S = πr² + πrs."
      },
      {
        "id": "siet",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Sieť kužeľa: plášť je kruhová výseč",
        "html": "<p>Plášť sa po rozvinutí zmení na kruhovú výseč s polomerom <em>s</em>. Dĺžka jej oblúka je rovná obvodu podstavy 2π<em>r</em>. Preto:</p><div class=\"formula\">Spl = ½ · 2πr · s = π r s<span class=\"formula-note\">α = 360° · r / s (stredový uhol výseče)</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r = 3 cm, s = 5 cm: α = 360° · 3/5 = 216°, Spl = 15π cm².</p></div>"
      },
      {
        "id": "rovnostranny",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Osový rez a rovnostranný kužeľ",
        "html": "<p>Osový rez kužeľa je rovnoramenný trojuholník so základňou 2<em>r</em> a ramenami <em>s</em>. Ak je rovnostranný (<em>s</em> = 2<em>r</em>), hovoríme o rovnostrannom kuželi. Vtedy <em>v</em> = <em>r</em>√3 a plášť je polkruh (α = 180°).</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r = 5: s = 10, v = 5√3 ≈ 8,66 cm, V = 125√3π/3 ≈ 226,7 cm³, S = π · 25 + π · 5 · 10 = 75π ≈ 235,6 cm².</p></div>"
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Spätné úlohy",
        "html": "<ol class=\"steps\"><li>Zo zadaných údajov dopočítaj chýbajúci z trojice r, v, s (Pytagorova veta).</li><li>Z V = ⅓πr²v dostaneš v = 3V : (πr²).</li><li>Z plášťa πrs dostaneš s = Spl : (πr).</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>V = 100π cm³, r = 5: v = 300π : (25π) = 12 cm, s = 13 cm, S = 25π + 65π = 90π cm².</p></div>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem kužeľa",
        "prompt": "Kužeľ má r = 6 cm a v = 8 cm. Objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 96,
        "success": "V = ⅓ · 36 · 8 = 96π.",
        "hint": "V = ⅓πr²v.",
        "reveal": "Správny výsledok je 96. V = ⅓ · 36 · 8 = 96π."
      },
      {
        "id": "n-s",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Strana kužeľa",
        "prompt": "Kužeľ má r = 5 cm a v = 12 cm. Aká je jeho strana s v cm?",
        "validate": "exact",
        "answer": 13,
        "success": "√(25 + 144) = 13.",
        "hint": "Použi Pytagorovu vetu.",
        "reveal": "Správny výsledok je 13. √(25 + 144) = 13."
      },
      {
        "id": "q-S",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Kužeľ má r = 3 cm a s = 5 cm. Aký je jeho povrch?",
        "options": [
          "15π cm²",
          "24π cm²",
          "9π cm²"
        ],
        "answer": 1,
        "correct": "S = 9π + 15π = 24π cm².",
        "hint": "Povrch je podstava plus plášť."
      },
      {
        "id": "n-a",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Uhol výseče",
        "prompt": "Plášť kužeľa s r = 3 cm a s = 5 cm sa rozvinie na výseč. Aký veľký je jej stredový uhol v stupňoch?",
        "validate": "exact",
        "answer": 216,
        "success": "α = 360 · 3/5 = 216°.",
        "hint": "α = 360° · r : s.",
        "reveal": "Správny výsledok je 216. α = 360 · 3/5 = 216°."
      },
      {
        "id": "n-h",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška kužeľa",
        "prompt": "Kužeľ má podstavu r = 5 cm a objem 100π cm³. Aká je jeho výška v cm?",
        "validate": "exact",
        "answer": 12,
        "success": "v = 3 · 100 : 25 = 12.",
        "hint": "Vyjadri v z V = ⅓πr²v.",
        "reveal": "Správny výsledok je 12. v = 3 · 100 : 25 = 12."
      },
      {
        "id": "n-pl",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Plášť",
        "prompt": "Kužeľ má r = 8 cm a s = 17 cm. Plášť je k · π cm². Koľko je k?",
        "validate": "exact",
        "answer": 136,
        "success": "Spl = π · 8 · 17 = 136π.",
        "hint": "Spl = πrs.",
        "reveal": "Správny výsledok je 136. Spl = π · 8 · 17 = 136π."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta objem kužeľa r = 3, v = 4, s = 5 ako ⅓ · π · 9 · 5. Čo je zle?",
        "options": [
          "nemal deliť objem tromi",
          "zabudol umocniť polomer na druhú",
          "dosadil stranu s namiesto výšky v"
        ],
        "answer": 2,
        "correct": "Správne V = ⅓π · 9 · 4 = 12π.",
        "hint": "V používa výšku, plášť stranu."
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
            "text": "Objem kužeľa je tretina objemu valca s rovnakou podstavou a výškou.",
            "answer": true,
            "why": "Tri kužele zaplnia valec."
          },
          {
            "text": "Strana kužeľa je vždy dlhšia ako jeho výška.",
            "answer": true,
            "why": "s je prepona trojuholníka s odvesnou v."
          },
          {
            "text": "Plášť kužeľa sa po rozvinutí zmení na obdĺžnik.",
            "answer": false,
            "why": "Zmení sa na kruhovú výseč."
          },
          {
            "text": "Plášť rovnostranného kužeľa je polkruh.",
            "answer": true,
            "why": "s = 2r, α = 180°."
          },
          {
            "text": "Povrch kužeľa je πrs.",
            "answer": false,
            "why": "πrs je len plášť, povrch je πr² + πrs."
          },
          {
            "text": "Pytagorova veta platí medzi r, v a s.",
            "answer": true,
            "why": "s² = r² + v²."
          }
        ]
      },
      {
        "id": "m-v",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď objem",
        "labels": [
          "12π cm³",
          "16π cm³",
          "96π cm³",
          "100π cm³",
          "324π cm³"
        ],
        "items": [
          {
            "text": "r = 3, v = 4",
            "answer": "12π cm³"
          },
          {
            "text": "r = 4, v = 3",
            "answer": "16π cm³"
          },
          {
            "text": "r = 6, v = 8",
            "answer": "96π cm³"
          },
          {
            "text": "r = 5, v = 12",
            "answer": "100π cm³"
          },
          {
            "text": "r = 9, v = 12",
            "answer": "324π cm³"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Nakresli sieť kužeľa s r = 3 cm a s = 5 cm: kruh a výseč. Vypočítaj uhol výseče a povrch kužeľa a skontroluj, že dĺžka oblúka výseče sa rovná obvodu podstavy.</p>",
        "model": "<strong>KONTROLA:</strong> α = 216°, oblúk 2π · 5 · 216/360 = 6π = 2π · 3. Povrch 9π + 15π = 24π cm²."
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
            "text": "Vypočítaj s, V a S kužeľa (presne): r = 3, v = 4 (cm).",
            "answer": "s = 5. V = 12π cm³. S = 24π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj s, V a S kužeľa: r = 6, v = 8 (cm).",
            "answer": "s = 10. V = 96π cm³. S = 36π + 60π = 96π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj s, V a S kužeľa: r = 5, v = 12 (cm).",
            "answer": "s = 13. V = 100π cm³. S = 25π + 65π = 90π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj stranu s: a) r = 8, v = 15 b) r = 12, v = 5 c) r = 9, v = 12.",
            "answer": "a) 17 cm<br>b) 13 cm<br>c) 15 cm"
          },
          {
            "level": "rozsirenie",
            "text": "Kužeľ má r = 4 cm a s = 10 cm. Vypočítaj plášť, stredový uhol výseče a výšku (presne).",
            "answer": "Spl = 40π ≈ 125,7 cm². α = 144°. v = √84 = 2√21 ≈ 9,17 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Zmrzlinový kornút má r = 3 cm a v = 4 cm. Koľko cm³ zmrzliny sa doň zmestí (presne a približne)?",
            "answer": "V = 12π ≈ 37,7 cm³ ≈ 3,8 dl."
          },
          {
            "level": "rozsirenie",
            "text": "Rovnostranný kužeľ má r = 5 cm. Vypočítaj s, v, V, S (presne aj približne).",
            "answer": "s = 10, v = 5√3 ≈ 8,66. V = 125√3π/3 ≈ 226,7 cm³. S = 75π ≈ 235,6 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Strecha veže je kužeľ s r = 2 m a v = 1,5 m. Koľko m² má strecha a koľko litrov náteru treba pri spotrebe 1 l na 4 m²?",
            "answer": "s = 2,5 m. Plášť π · 2 · 2,5 = 5π ≈ 15,7 m². Náter 3,9 l ≈ 4 l."
          },
          {
            "level": "bonus",
            "text": "Plášť kužeľa je polkruh s polomerom 12 cm. Vypočítaj r, v a objem (presne aj približne).",
            "answer": "s = 12, oblúk 12π = 2πr, r = 6. v = 6√3 ≈ 10,39. V = 72√3π ≈ 391,8 cm³."
          },
          {
            "level": "bonus",
            "text": "Z kocky s hranou 10 cm vysústružíme najväčší kužeľ. Aký podiel kocky tvorí jeho objem?",
            "answer": "r = 5, v = 10, V = 250π/3 ≈ 261,8 cm³. Podiel ≈ 26,2 %."
          },
          {
            "level": "bonus",
            "text": "Valec r = 4, v = 9 pretavíme na kužeľ s rovnakým polomerom. Aká bude výška kužeľa? A ak pretavíme kužeľ r = 4, v = 9 na valec s r = 4, aká bude jeho výška?",
            "answer": "Valec má V = 144π. Kužeľ s r = 4 a rovnakým objemom: ⅓π · 16 · v = 144π, v = 27 cm. Naopak: V kužeľa = 48π, valec 16π h = 48π, h = 3 cm."
          },
          {
            "level": "bonus",
            "text": "Pravouhlý trojuholník s odvesnami 6 a 8 cm otáčame raz okolo odvesny 6 cm a raz okolo odvesny 8 cm. Porovnaj objemy a povrchy vzniknutých kužeľov.",
            "answer": "Okolo 6: r = 8, v = 6, s = 10: V = 128π, S = 64π + 80π = 144π. Okolo 8: r = 6, v = 8, s = 10: V = 96π, S = 36π + 60π = 96π. Prvý kužeľ má väčší objem aj povrch."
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
        "text": "Doplň: r = 3, v = 4 → s, V, S. r = 6, v = 8 → s, V, S. r = 5, v = 12 → s, V, S.",
        "answer": "s = 5, V = 12π, S = 24π<br>s = 10, V = 96π, S = 96π<br>s = 13, V = 100π, S = 90π"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj s: a) r = 8, v = 6 b) r = 12, v = 16 c) r = 7, v = 24.",
        "answer": "a) 10<br>b) 20<br>c) 25"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj V kužeľa s r = 3 cm a v = 7 cm.",
        "answer": "V = ⅓π · 9 · 7 = 21π cm³ ≈ 66,0 cm³."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kužeľ s r = 4 cm a s = 10 cm. Vypočítaj plášť a uhol výseče.",
        "answer": "Spl = 40π ≈ 125,7 cm². α = 144°."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Hromada piesku má tvar kužeľa s r = 3 m a v = 2 m. Aký je objem? Koľko nákladiakov po 4 m³ treba na odvoz?",
        "answer": "V = 6π ≈ 18,85 m³. 4,71 → 5 nákladiakov."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kužeľ má objem 100π cm³ a r = 5. Vypočítaj v, s, povrch.",
        "answer": "v = 12, s = 13, S = 90π cm²."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Povrch kužeľa je 90π cm², r = 5 cm. Vypočítaj s, v a V.",
        "answer": "25π + 5πs = 90π, s = 13. v = 12. V = 100π cm³."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Rovnostranný kužeľ s r = 4 cm: vypočítaj s, v, V a S presne.",
        "answer": "s = 8, v = 4√3. V = 64√3π/3 cm³. S = 16π + 32π = 48π cm²."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zväčšíme polomer aj výšku kužeľa 2-krát. Ako sa zmení objem a povrch?",
        "answer": "Objem 8-krát, povrch 4-krát (podobné telesá s koeficientom 2)."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Plášť kužeľa sa po rozvinutí zmení na výseč s r výseče 10 cm a uhlom 216°. Vypočítaj polomer kužeľa.",
        "answer": "Oblúk 2π · 10 · 216/360 = 12π = 2πr, r = 6 cm."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Plášť kužeľa je polkruh s polomerom 12 cm. Vypočítaj r, v a V presne.",
        "answer": "r = 6, s = 12, v = 6√3, V = ⅓π · 36 · 6√3 = 72√3π cm³."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Z kocky s hranou 10 cm vyrobíme najväčší kužeľ. Koľko percent kocky sa stratí?",
        "answer": "Kužeľ 250π/3 ≈ 261,8 cm³. Strata 73,8 %."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Pravouhlý trojuholník s odvesnami 5 a 12 cm otáčame okolo každej odvesny. Porovnaj V a S.",
        "answer": "Okolo 5: r = 12, v = 5, s = 13: V = 240π, S = 144π + 156π = 300π. Okolo 12: r = 5, v = 12: V = 100π, S = 25π + 65π = 90π."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Osový rez kužeľa s r = 5 cm, v = 12 cm je rovnoramenný trojuholník. Aký je uhol pri jeho vrchole (sínus, približne)?",
        "answer": "sin(γ/2) = 5/13 ≈ 0,3846, γ/2 ≈ 22,6°, γ ≈ 45,2°."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 6,
        "text": "Pre aký pomer s : r je plášť kužeľa 2-krát väčší ako podstava? Aký je potom uhol výseče?",
        "answer": "πrs = 2πr², s = 2r (rovnostranný kužeľ). α = 360° · r/s = 180°."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Do kužeľa s r = 6 cm a v = 8 cm vložíme valec s polomerom 3 cm tak, aby jeho dolná podstava ležala v podstave kužeľa a horná kružnica sa dotýkala plášťa. Aká je výška valca a jeho objem? (Návod: polomer kužeľa klesá lineárne od 6 na 0.)",
        "answer": "Polomer 3 je polovica polomeru 6, teda v polovici výšky kužeľa: výška valca 4 cm. V = π · 9 · 4 = 36π cm³."
      }
    ]
  }
});
