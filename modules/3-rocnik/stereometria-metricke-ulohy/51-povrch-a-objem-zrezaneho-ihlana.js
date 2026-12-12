MathPlatform.registerModule({
  "id": "3-u03-h051",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 51. hodina: Povrch a objem zrezaného ihlana",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem zrezaného ihlana“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem zrezaného ihlana“",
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
    "title": "Povrch a objem zrezaného ihlana",
    "subtitle": "Téma 51 · Stereometria metrické úlohy",
    "intro": "Odvodíme objem a povrch zrezaného ihlana pomocou doplnenia na ihlan a naučíme sa počítať jeho výšku bočnej steny.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z ihlana vieš V = ⅓Sp·v a pre pravidelný štvorboký ihlan vₛ² = v² + (a/2)². Zo zrezaného kužeľa poznáš myšlienku: zrezané teleso sa dá doplniť na pôvodné a z podobnosti dopočítať odrezaný vrch.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "rozlíšiť a₁, a₂, v a vₛ",
          "vypočítať V = ⅓v(a₁² + a₁a₂ + a₂²) a S",
          "doplniť zrezaný ihlan na ihlan",
          "riešiť spätné úlohy"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Zrezaný ihlan: dve podobné podstavy",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 240 195\" role=\"img\" aria-label=\"Zrezaný ihlan\" style=\"max-width:240px\"><line x1=\"30\" y1=\"160\" x2=\"80\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"80\" y1=\"125\" x2=\"210\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"80\" y1=\"125\" x2=\"105\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"105\" y1=\"50\" x2=\"175\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"105\" y1=\"50\" x2=\"70\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"30\" y1=\"160\" x2=\"160\" y2=\"160\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"160\" y1=\"160\" x2=\"210\" y2=\"125\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"70\" y1=\"70\" x2=\"140\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"140\" y1=\"70\" x2=\"175\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"30\" y1=\"160\" x2=\"70\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"160\" y1=\"160\" x2=\"140\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"210\" y1=\"125\" x2=\"175\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"122\" y1=\"60\" x2=\"122\" y2=\"143\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><text x=\"130\" y=\"105\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >v</text><text x=\"95\" y=\"182\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a₁</text><text x=\"100\" y=\"87\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a₂</text></svg></div><p><strong>Zrezaný ihlan</strong> vznikne rezom rovnobežným s podstavou. Má dolnú podstavu (obsah S₁), hornú podstavu (obsah S₂), výšku <em>v</em> a plášť z lichobežníkov. Podstavy sú podobné. Pri pravidelnom štvorbokom zrezanom ihlane sú podstavy štvorce s hranami <em>a</em>₁ (väčšia) a <em>a</em>₂.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch",
        "html": "<div class=\"formula\">V = ⅓ v (S₁ + √(S₁S₂) + S₂)<span class=\"formula-note\">pravidelný štvorboký: V = ⅓ v (a₁² + a₁a₂ + a₂²)</span></div><p>Plášť tvoria 4 zhodné lichobežníky so základňami <em>a</em>₁, <em>a</em>₂ a výškou <em>v</em><sub>s</sub>:</p><div class=\"formula\">Spl = 2 (a₁ + a₂) vₛ<span class=\"formula-note\">S = a₁² + a₂² + Spl , vₛ² = v² + ((a₁ − a₂)/2)²</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a₁ = 10, a₂ = 4, v = 4:</p><p>vₛ = √(16 + 9) = 5</p><p>V = ⅓ · 4 · (100 + 40 + 16) = 208 cm³</p><p>Spl = 2 · 14 · 5 = 140, S = 100 + 16 + 140 = 256 cm²</p></div>",
        "remember": "Zrezaný ihlan: V = ⅓v(S₁ + √(S₁S₂) + S₂), Spl = 2(a₁ + a₂)vₛ."
      },
      {
        "id": "odvodenie",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Doplnenie na ihlan",
        "html": "<p>Rovnako ako pri zrezanom kuželi: doplníme na ihlan, odrezaný vrch je podobný celému. Ak má hranu a₂ a celý a₁, koeficient podobnosti je a₂ : a₁.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a₁ = 10, a₂ = 4, v = 4: koeficient podobnosti k = 4 : 10 = 2/5. Výška celého ihlana X a odrezaného vrchu x = 2X/5 sa líšia o 4, teda 3X/5 = 4, X = 20/3 a x = 8/3.</p><p>V = ⅓ · 100 · 20/3 − ⅓ · 16 · 8/3 = 2000/9 − 128/9 = 1872/9 = 208 cm³. Súhlasí so vzorcom.</p></div>"
      },
      {
        "id": "vs",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Pytagorove trojice pre vₛ",
        "html": "<p>Pri každej úlohe nájdeš pravouhlý trojuholník s odvesnami <em>v</em> a (<em>a</em>₁ − <em>a</em>₂)/2 a preponou <em>v</em><sub>s</sub>.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>(a₁ − a₂)/2</th><th>v</th><th>vₛ</th></tr></thead><tbody><tr><td>3</td><td>4</td><td>5</td></tr><tr><td>4</td><td>3</td><td>5</td></tr><tr><td>5</td><td>12</td><td>13</td></tr><tr><td>6</td><td>8</td><td>10</td></tr><tr><td>8</td><td>15</td><td>17</td></tr></tbody></table></div><div class=\"warning\"><strong>Pozor:</strong> Odvesna nie je a₁ − a₂, ale jej polovica.</div>"
      },
      {
        "id": "n-vs",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška steny",
        "prompt": "Zrezaný ihlan: a₁ = 10, a₂ = 4, v = 4 cm. Aká je výška bočnej steny vₛ v cm?",
        "validate": "exact",
        "answer": 5,
        "success": "√(16 + 9) = 5.",
        "hint": "Odvesny sú v a (a₁ − a₂)/2 = 3.",
        "reveal": "Správny výsledok je 5. √(16 + 9) = 5."
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem",
        "prompt": "Zrezaný ihlan: a₁ = 10, a₂ = 4, v = 4 cm. Aký je objem v cm³?",
        "validate": "exact",
        "answer": 208,
        "success": "⅓ · 4 · (100 + 40 + 16) = 208.",
        "hint": "V = ⅓v(a₁² + a₁a₂ + a₂²).",
        "reveal": "Správny výsledok je 208. ⅓ · 4 · (100 + 40 + 16) = 208."
      },
      {
        "id": "n-pl",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Plášť",
        "prompt": "Zrezaný ihlan: a₁ = 10, a₂ = 4, vₛ = 5. Aký je plášť v cm²?",
        "validate": "exact",
        "answer": 140,
        "success": "2 · 14 · 5 = 140.",
        "hint": "Spl = 2(a₁ + a₂)vₛ.",
        "reveal": "Správny výsledok je 140. 2 · 14 · 5 = 140."
      },
      {
        "id": "q-S",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Zrezaný ihlan: a₁ = 10, a₂ = 4, vₛ = 5 cm. Aký je povrch?",
        "options": [
          "140 cm²",
          "256 cm²",
          "240 cm²"
        ],
        "answer": 1,
        "correct": "S = 100 + 16 + 140 = 256.",
        "hint": "Pripočítaj obe podstavy."
      },
      {
        "id": "n-v2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Iný zrezaný ihlan",
        "prompt": "a₁ = 13, a₂ = 5, v = 3 cm. Aký je objem v cm³?",
        "validate": "exact",
        "answer": 259,
        "success": "⅓ · 3 · (169 + 65 + 25) = 259.",
        "hint": "Vzorec s a₁a₂.",
        "reveal": "Správny výsledok je 259. ⅓ · 3 · (169 + 65 + 25) = 259."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta objem zrezaného ihlana ako ⅓v(a₁² + a₂²). Čo vynechal?",
        "options": [
          "faktor 2",
          "výšku bočnej steny",
          "strednú časť a₁a₂"
        ],
        "answer": 2,
        "correct": "Správne je ⅓v(a₁² + a₁a₂ + a₂²).",
        "hint": "Pozri vzorec."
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
            "text": "Podstavy zrezaného ihlana sú podobné.",
            "answer": true,
            "why": "Rez je rovnobežný s podstavou."
          },
          {
            "text": "Plášť zrezaného ihlana tvoria trojuholníky.",
            "answer": false,
            "why": "Tvoria ho lichobežníky."
          },
          {
            "text": "Pri a₂ = 0 dostaneme vzorec pre ihlan.",
            "answer": true,
            "why": "V = ⅓a₁²v."
          },
          {
            "text": "Pri a₁ = a₂ dostaneme hranol.",
            "answer": true,
            "why": "V = a²v."
          },
          {
            "text": "Zrezaný ihlan s rovnakými podstavami nemôže byť.",
            "answer": false,
            "why": "Je to hranol."
          }
        ]
      },
      {
        "id": "m-v",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď objem (a₁, a₂, v)",
        "labels": [
          "76 cm³",
          "208 cm³",
          "259 cm³",
          "316 cm³",
          "1 552 cm³"
        ],
        "items": [
          {
            "text": "a₁ = 6, a₂ = 4, v = 3",
            "answer": "76 cm³"
          },
          {
            "text": "a₁ = 10, a₂ = 4, v = 4",
            "answer": "208 cm³"
          },
          {
            "text": "a₁ = 13, a₂ = 5, v = 3",
            "answer": "259 cm³"
          },
          {
            "text": "a₁ = 14, a₂ = 6, v = 3",
            "answer": "316 cm³"
          },
          {
            "text": "a₁ = 16, a₂ = 6, v = 12",
            "answer": "1 552 cm³"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Zrezaný ihlan a₁ = 10, a₂ = 4, v = 4. Nakresli osový rez (lichobežník), doplň ho na trojuholník a z podobnosti vypočítaj výšku odrezaného vrchu. Potom vypočítaj V ako rozdiel dvoch ihlanov.</p>",
        "model": "<strong>KONTROLA:</strong> x = 8/3, celý ihlan v = 20/3: V = 2000/9 − 128/9 = 208 cm³."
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
            "text": "Zrezaný ihlan a₁ = 10, a₂ = 4, v = 4. Vypočítaj vₛ, V, S.",
            "answer": "vₛ = 5. V = 208 cm³. S = 256 cm²."
          },
          {
            "level": "zaklad",
            "text": "Zrezaný ihlan a₁ = 13, a₂ = 5, v = 3. Vypočítaj vₛ, V, S.",
            "answer": "vₛ = 5. V = 259 cm³. S = 194 + 180 = 374 cm²."
          },
          {
            "level": "zaklad",
            "text": "Zrezaný ihlan a₁ = 16, a₂ = 6, v = 12. Vypočítaj vₛ, V, S.",
            "answer": "vₛ = 13. V = 4 · 388 = 1 552 cm³. S = 292 + 572 = 864 cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj vₛ: a) a₁ = 20, a₂ = 8, v = 8 b) a₁ = 14, a₂ = 6, v = 3.",
            "answer": "a) vₛ = 10<br>b) vₛ = 5"
          },
          {
            "level": "rozsirenie",
            "text": "Strecha je zrezaný ihlan: a₁ = 14 m, a₂ = 6 m, v = 3 m. Vypočítaj plochu krytiny a objem podstrešia.",
            "answer": "vₛ = 5. Spl = 2 · 20 · 5 = 200 m². V = 316 m³."
          },
          {
            "level": "rozsirenie",
            "text": "Zrezaný ihlan má a₁ = 10, a₂ = 4. Aká je výška, ak vₛ = 5? Aký objem?",
            "answer": "v = 4, V = 208 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Zrezaný ihlan a₁ = 12, a₂ = 4, v = 3. Vypočítaj vₛ a povrch.",
            "answer": "vₛ = √(9 + 16) = 5. S = 144 + 16 + 2 · 16 · 5 = 320 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Pravidelný štvorboký ihlan (a = 10, v = 12) rozrežeme v polovici výšky rovinou rovnobežnou s podstavou. Vypočítaj objem zrezaného ihlana.",
            "answer": "Celý 400. Vrch k = 1/2: 50. Zrezaný 350 cm³."
          },
          {
            "level": "bonus",
            "text": "Dokáž, že pre a₁ = a₂ = a dá vzorec zrezaného ihlana objem hranola.",
            "answer": "⅓ v (3a²) = a² v."
          },
          {
            "level": "bonus",
            "text": "Zrezaný ihlan a₁ = 12, a₂ = 6 má výšku bočnej steny vₛ = 5 cm. Vypočítaj v, V a S.",
            "answer": "v = √(25 − 9) = 4. V = ⅓ · 4 · (144 + 72 + 36) = 336 cm³. S = 144 + 36 + 2 · 18 · 5 = 360 cm²."
          },
          {
            "level": "bonus",
            "text": "Pri akom pomere a₂ : a₁ je objem zrezaného ihlana rovný 7/8 objemu pôvodného ihlana?",
            "answer": "Vrch má 1/8, k³ = 1/8, k = 1/2."
          },
          {
            "level": "bonus",
            "text": "Dve nádoby: zrezaný ihlan a₁ = 12, a₂ = 6, v = 5 a hranol s podstavou 9 × 9 a rovnakou výškou. Ktorá má väčší objem?",
            "answer": "Ihlan ⅓ · 5 · (144 + 72 + 36) = 420. Hranol 81 · 5 = 405. Zrezaný ihlan je väčší."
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
        "text": "Vypočítaj V a S zrezaného ihlana: a₁ = 10, a₂ = 4, v = 4.",
        "answer": "vₛ = 5, V = 208, S = 256."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj vₛ: a) a₁ − a₂ = 6, v = 4 b) a₁ − a₂ = 10, v = 12 c) a₁ − a₂ = 12, v = 8.",
        "answer": "a) 5<br>b) 13<br>c) 10"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj V zrezaného ihlana: a₁ = 6, a₂ = 2, v = 3 (štvorcové podstavy).",
        "answer": "V = ⅓ · 3 · (36 + 12 + 4) = 52 cm³."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj V a S: a₁ = 16, a₂ = 6, v = 12.",
        "answer": "vₛ = 13, V = 1 552, S = 864."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj V a S: a₁ = 14, a₂ = 6, v = 3.",
        "answer": "vₛ = 5, V = 316, S = 232 + 200 = 432."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Kvetináč tvaru zrezaného ihlana: a₁ = 20 cm (hore), a₂ = 12 cm (dole), v = 15 cm. Koľko litrov zeminy?",
        "answer": "V = ⅓ · 15 · (400 + 240 + 144) = 3 920 cm³ ≈ 3,9 l."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Ihlan a = 12, v = 18 rozrežeme rovinou vo výške 12 nad podstavou (vrch má v = 6). Vypočítaj V zrezaného ihlana.",
        "answer": "Vrch k = 1/3, a = 4, V = ⅓ · 16 · 6 = 32. Celý ⅓ · 144 · 18 = 864. Zrezaný 832."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zrezaný ihlan: a₁ = 12, a₂ = 4, v = 3. Vypočítaj plášť.",
        "answer": "vₛ = 5, Spl = 2 · 16 · 5 = 160."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Spodná podstava 20 × 20, horná 8 × 8, výška 8. Vypočítaj V a vₛ.",
        "answer": "V = ⅓ · 8 · (400 + 160 + 64) = 1 664. vₛ = √(64 + 36) = 10."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zrezaný ihlan a₁ = 10, a₂ = 4, V = 208. Aká je výška?",
        "answer": "v = 3 · 208 : 156 = 4."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Zrezaný ihlan má a₁ = 12, v = 6 a objem 504 cm³. Vypočítaj a₂.",
        "answer": "⅓ · 6 · (144 + 12a₂ + a₂²) = 504, a₂² + 12a₂ + 144 = 252, a₂² + 12a₂ − 108 = 0, a₂ = 6 cm."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Pravidelný trojboký zrezaný ihlan: podstavné hrany 6 a 2, výška 3. Vypočítaj V (obsah rovnostranného trojuholníka a²√3/4).",
        "answer": "S₁ = 9√3, S₂ = √3, √(S₁S₂) = 3√3. V = ⅓ · 3 · 13√3 = 13√3 ≈ 22,5 cm³."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Z kocky s hranou 12 cm odrežeme roh tak, že vznikne ihlan s hranami 4, 4, 4 pri vrchole. Aký je objem odrezaného ihlana a zvyšku?",
        "answer": "Podstava pravouhlý trojuholník s odvesnami 4, Sp = 8, v = 4. V = ⅓ · 8 · 4 = 32/3 ≈ 10,7 cm³. Zvyšok 1 728 − 32/3 ≈ 1 717,3 cm³."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Dokáž z podobnosti: ak sú podstavy S₁ a S₂ a k = a₂/a₁, objem vrchu je k³ objemu celku.",
        "answer": "S₂ = k²S₁, výška vrchu je k · výška celku, V_vrch = ⅓ k²S₁ · k h = k³ V."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Zrezaný ihlan a₁ = 2a₂, výška v. Vyjadri V pomocou a₂ a v.",
        "answer": "V = ⅓ v (4a₂² + 2a₂² + a₂²) = 7/3 · a₂² v."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Vypočítaj plášť zrezaného ihlana a₁ = 14, a₂ = 6, v = 3 aj s cenou 20 € za m² (rozmery v m).",
        "answer": "vₛ = 5. Spl = 200 m². Cena 4 000 €."
      }
    ]
  }
});
