MathPlatform.registerModule({
  "id": "3-u03-h047",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 47. hodina: Povrch a objem ihlana",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem ihlana“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem ihlana“",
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
      "Návrh maturitného štandardu je použitý iba ako obohatenie spôsobu práce: interpretácia, modelovanie, reprezentácie a zdôvodnenie. Neurčuje poradie učiva.",
      "Originálna maturitná úloha je zaradená až v okamihu, keď sú všetky potrebné poznatky už dostupné."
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
    "title": "Povrch a objem ihlana",
    "subtitle": "Téma 47 · Stereometria metrické úlohy",
    "intro": "Odvodíme objem a povrch pravidelného štvorbokého ihlana a naučíme sa pracovať s výškou bočnej steny a bočnou hranou.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z hranola vieš V = Sp · v, z kužeľa V = ⅓ Sp · v. Obsah trojuholníka je S = a · v<sub>a</sub> : 2 a Pytagorova veta platí v každom pravouhlom trojuholníku.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "rozlíšiť výšku ihlana, výšku bočnej steny a bočnú hranu",
          "vypočítať V = ⅓Sp·v a S = Sp + Spl",
          "použiť Pytagorovu vetu pre vₛ",
          "riešiť spätné úlohy"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Ihlan: podstava, plášť a výška",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 230 185\" role=\"img\" aria-label=\"Pravidelný štvorboký ihlan\" style=\"max-width:230px\"><line x1=\"30\" y1=\"150\" x2=\"80\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"80\" y1=\"115\" x2=\"200\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"80\" y1=\"115\" x2=\"115\" y2=\"25\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"30\" y1=\"150\" x2=\"150\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"150\" y1=\"150\" x2=\"200\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"115\" y1=\"25\" x2=\"30\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"115\" y1=\"25\" x2=\"150\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"115\" y1=\"25\" x2=\"200\" y2=\"115\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"115\" y1=\"25\" x2=\"115\" y2=\"133\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><circle cx=\"115\" cy=\"133\" r=\"3\" fill=\"currentColor\"/><text x=\"88\" y=\"172\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a</text><text x=\"123\" y=\"85\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >v</text><line x1=\"115\" y1=\"25\" x2=\"175\" y2=\"132\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"3 5\" opacity=\".8\"/><text x=\"168\" y=\"80\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >v<tspan font-size=\"12\" dy=\"4\">s</tspan></text></svg></div><p><strong>Ihlan</strong> má podstavu (mnohouholník), vrchol a plášť zložený z trojuholníkov. <strong>Pravidelný štvorboký ihlan</strong> má za podstavu štvorec so stranou <em>a</em> a vrchol je kolmo nad stredom štvorca. Výška <em>v</em> ide od vrcholu do stredu podstavy.</p><p>Bočné steny sú zhodné rovnoramenné trojuholníky; ich výška <em>v</em><sub>s</sub> je <strong>výška bočnej steny</strong>.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch ihlana",
        "html": "<p>Objem ihlana je tretina objemu hranola s rovnakou podstavou a výškou (tri ihlany tvoria kocku, ak sa podstava aj výška rovnajú hrane).</p><div class=\"formula\">V = ⅓ Sp · v<span class=\"formula-note\">S = Sp + Spl</span></div><p>Pre pravidelný štvorboký ihlan je Sp = a², plášť sú 4 trojuholníky so základňou <em>a</em> a výškou <em>v</em><sub>s</sub>:</p><div class=\"formula\">Spl = 4 · ½ a v<sub>s</sub> = 2 a v<sub>s</sub></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 6 cm, v = 4 cm, v<sub>s</sub> = 5 cm:</p><p>V = ⅓ · 36 · 4 = 48 cm³</p><p>Spl = 2 · 6 · 5 = 60 cm², S = 36 + 60 = 96 cm²</p></div>",
        "remember": "Ihlan: V = ⅓Sp·v. Pravidelný štvorboký: S = a² + 2a·vs."
      },
      {
        "id": "vs",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Výška bočnej steny z pravouhlého trojuholníka",
        "html": "<p>Výška <em>v</em>, polovica podstavnej hrany <em>a</em>/2 a výška bočnej steny <em>v</em><sub>s</sub> tvoria pravouhlý trojuholník:</p><div class=\"formula\">vₛ² = v² + (a/2)²</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 10, v = 12: vₛ = √(144 + 25) = 13. Spl = 2 · 10 · 13 = 260, S = 100 + 260 = 360, V = ⅓ · 100 · 12 = 400.</p></div><div class=\"warning\"><strong>Pozor:</strong> Nepleť si výšku ihlana v s výškou bočnej steny vₛ. Do objemu patrí v, do plášťa vₛ.</div>"
      },
      {
        "id": "hrana",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Bočná hrana",
        "html": "<p>Bočná hrana <em>h</em> ide z vrcholu do vrcholu podstavy. Raz tvorí pravouhlý trojuholník s polovicou uhlopriečky podstavy a výškou <em>v</em>, raz s <em>v</em><sub>s</sub> a <em>a</em>/2:</p><div class=\"formula\">h² = vₛ² + (a/2)² ,  h² = v² + (a√2/2)²</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 6, vₛ = 5: h = √(25 + 9) = √34 ≈ 5,83.</p></div>"
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Spätné úlohy",
        "html": "<ol class=\"steps\"><li>Z objemu: v = 3V : Sp.</li><li>Z povrchu: Spl = S − Sp, odtiaľ vₛ = Spl : (2a), potom v = √(vₛ² − (a/2)²).</li><li>Pri nepravidelnom ihlane pracuj s obsahmi jednotlivých stien.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 6, S = 96: Spl = 60, vₛ = 5, v = √(25 − 9) = 4, V = 48.</p></div>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem ihlana",
        "prompt": "Pravidelný štvorboký ihlan má a = 6 cm a v = 4 cm. Aký je jeho objem v cm³?",
        "validate": "exact",
        "answer": 48,
        "success": "⅓ · 36 · 4 = 48.",
        "hint": "V = ⅓ Sp v.",
        "reveal": "Správny výsledok je 48. ⅓ · 36 · 4 = 48."
      },
      {
        "id": "n-vs",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška steny",
        "prompt": "Ihlan má a = 10 cm a výšku v = 12 cm. Aká je výška bočnej steny vs v cm?",
        "validate": "exact",
        "answer": 13,
        "success": "√(144 + 25) = 13.",
        "hint": "Trojuholník s odvesnami v a a/2.",
        "reveal": "Správny výsledok je 13. √(144 + 25) = 13."
      },
      {
        "id": "n-pl",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Plášť",
        "prompt": "Pravidelný štvorboký ihlan má a = 10 cm a vₛ = 13 cm. Aký je obsah plášťa v cm²?",
        "validate": "exact",
        "answer": 260,
        "success": "2 · 10 · 13 = 260.",
        "hint": "Spl = 2a vₛ.",
        "reveal": "Správny výsledok je 260. 2 · 10 · 13 = 260."
      },
      {
        "id": "q-S",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Pravidelný štvorboký ihlan: a = 6 cm, vₛ = 5 cm. Aký je povrch?",
        "options": [
          "60 cm²",
          "96 cm²",
          "66 cm²"
        ],
        "answer": 1,
        "correct": "S = 36 + 60 = 96 cm².",
        "hint": "Pripočítaj podstavu."
      },
      {
        "id": "n-h",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška ihlana",
        "prompt": "Pravidelný štvorboký ihlan s a = 5 cm má objem 100 cm³. Aká je jeho výška v cm?",
        "validate": "exact",
        "answer": 12,
        "success": "v = 300 : 25 = 12.",
        "hint": "Z V = ⅓ a² v vyjadri v.",
        "reveal": "Správny výsledok je 12. v = 300 : 25 = 12."
      },
      {
        "id": "q-hranol",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Hranol má podstavu 36 cm² a výšku 9 cm. Aký objem má ihlan s rovnakou podstavou a výškou?",
        "options": [
          "324 cm³",
          "36 cm³",
          "108 cm³"
        ],
        "answer": 2,
        "correct": "Tretina z 324 je 108.",
        "hint": "Ihlan je tretina hranola."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta plášť ihlana a = 8, v = 3, vₛ = 5 ako 2 · 8 · 3. Čo je zle?",
        "options": [
          "dosadil výšku ihlana namiesto výšky bočnej steny",
          "použil vzorec pre obsah štvorca podstavy",
          "zabudol, že plášť má štyri steny"
        ],
        "answer": 0,
        "correct": "Správne Spl = 2 · 8 · 5 = 80.",
        "hint": "Plášť tvoria trojuholníky s výškou vₛ."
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
            "text": "Objem ihlana je tretina objemu hranola s rovnakou podstavou a výškou.",
            "answer": true,
            "why": "Základný vzťah."
          },
          {
            "text": "Výška bočnej steny je rovnaká ako výška ihlana.",
            "answer": false,
            "why": "Výška steny je dlhšia."
          },
          {
            "text": "Pravidelný štvorboký ihlan má 5 stien.",
            "answer": true,
            "why": "Štvorec a 4 trojuholníky."
          },
          {
            "text": "Pravidelný štvorboký ihlan má 8 hrán.",
            "answer": true,
            "why": "4 podstavné a 4 bočné."
          },
          {
            "text": "Bočné steny pravidelného štvorbokého ihlana sú zhodné trojuholníky.",
            "answer": true,
            "why": "Sú to zhodné rovnoramenné trojuholníky."
          },
          {
            "text": "Povrch ihlana je ⅓ Sp v.",
            "answer": false,
            "why": "To je objem."
          }
        ]
      },
      {
        "id": "m-v",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď objem (štvorec a, výška v)",
        "labels": [
          "12 cm³",
          "48 cm³",
          "96 cm³",
          "100 cm³",
          "270 cm³"
        ],
        "items": [
          {
            "text": "a = 3, v = 4",
            "answer": "12 cm³"
          },
          {
            "text": "a = 6, v = 4",
            "answer": "48 cm³"
          },
          {
            "text": "a = 6, v = 8",
            "answer": "96 cm³"
          },
          {
            "text": "a = 5, v = 12",
            "answer": "100 cm³"
          },
          {
            "text": "a = 9, v = 10",
            "answer": "270 cm³"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Nakresli sieť pravidelného štvorbokého ihlana s a = 6 cm a vₛ = 5 cm (štvorec a štyri trojuholníky) a vypočítaj povrch. Potom dopočítaj výšku ihlana.</p>",
        "model": "<strong>KONTROLA:</strong> S = 36 + 4 · 15 = 96 cm². v = √(25 − 9) = 4 cm, V = 48 cm³."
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
            "text": "Pravidelný štvorboký ihlan: a = 6, v = 4, vₛ = 5 cm. Vypočítaj V a S.",
            "answer": "V = 48 cm³. S = 36 + 60 = 96 cm²."
          },
          {
            "level": "zaklad",
            "text": "Pravidelný štvorboký ihlan: a = 8, v = 3 cm. Vypočítaj vₛ, V, S.",
            "answer": "vₛ = √(9 + 16) = 5. V = 64 cm³. S = 64 + 80 = 144 cm²."
          },
          {
            "level": "zaklad",
            "text": "Pravidelný štvorboký ihlan: a = 10, v = 12 cm. Vypočítaj vₛ, V, S.",
            "answer": "vₛ = 13. V = 400 cm³. S = 100 + 260 = 360 cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj výšku: a = 9 cm, V = 162 cm³.",
            "answer": "v = 486 : 81 = 6 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Strecha veže má tvar pravidelného štvorbokého ihlana s a = 6 m a v = 4 m. Vypočítaj plochu krytiny a cenu pri 15 € za m².",
            "answer": "vₛ = 5 m, Spl = 60 m². Cena 900 €."
          },
          {
            "level": "rozsirenie",
            "text": "Pyramída má tvar pravidelného štvorbokého ihlana s a = 230 m a v = 147 m. Vypočítaj objem.",
            "answer": "V = ⅓ · 52 900 · 147 = 2 592 100 m³."
          },
          {
            "level": "rozsirenie",
            "text": "Kocka s hranou 6 cm sa dá rozdeliť na 3 zhodné pravidelné štvorboké ihlany (vrcholy v jednom vrchole kocky). Vypočítaj objem jedného ihlana a skontroluj.",
            "answer": "V = ⅓ · 36 · 6 = 72 cm³. 3 · 72 = 216 = 6³."
          },
          {
            "level": "rozsirenie",
            "text": "Pravidelný štvorboký ihlan má a = 6 cm a povrch 96 cm². Vypočítaj vₛ, v a V.",
            "answer": "Spl = 60, vₛ = 5, v = 4, V = 48 cm³."
          },
          {
            "level": "bonus",
            "text": "Pravidelný štvorboký ihlan má všetky hrany dlhé 4 cm. Vypočítaj vₛ, v, V a S (presne a približne).",
            "answer": "vₛ = √(16 − 4) = 2√3, v = √(12 − 4) = 2√2. V = ⅓ · 16 · 2√2 = 32√2/3 ≈ 15,08 cm³. S = 16 + 16√3 ≈ 43,7 cm²."
          },
          {
            "level": "bonus",
            "text": "Pravidelný štvorboký ihlan má a = 6 cm a vₛ = 5 cm. Vypočítaj bočnú hranu h.",
            "answer": "h = √(25 + 9) = √34 ≈ 5,83 cm."
          },
          {
            "level": "bonus",
            "text": "Kocka má hranu 10 cm. Ihlan má podstavu rovnakú ako dolná stena kocky a vrchol v strede hornej steny. Vypočítaj V, vₛ a S.",
            "answer": "V = ⅓ · 100 · 10 = 1 000/3 ≈ 333,3 cm³ (tretina kocky). vₛ = √(100 + 25) = 5√5. S = 100 + 100√5 ≈ 323,6 cm²."
          },
          {
            "level": "bonus",
            "text": "Ako sa zmení objem pravidelného štvorbokého ihlana, ak a zdvojnásobíme a v zmenšíme na polovicu?",
            "answer": "V = ⅓ a² v: 2² · ½ = 2, objem sa zdvojnásobí."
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
        "text": "Vypočítaj V a S pravidelného štvorbokého ihlana: a = 6, v = 4, vₛ = 5 cm.",
        "answer": "V = 48 cm³, S = 96 cm²."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj vₛ: a) a = 6, v = 4 b) a = 16, v = 15 c) a = 24, v = 5.",
        "answer": "a) 5<br>b) 17<br>c) 13"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj objem ihlana s podstavou 30 cm² a výškou 9 cm.",
        "answer": "V = ⅓ · 30 · 9 = 90 cm³."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Pravidelný štvorboký ihlan s a = 16 cm a v = 15 cm. Vypočítaj vₛ, V a S.",
        "answer": "vₛ = 17. V = ⅓ · 256 · 15 = 1 280 cm³. S = 256 + 2 · 16 · 17 = 800 cm²."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj výšku: a = 12 cm, V = 288 cm³. Potom vₛ a povrch.",
        "answer": "v = 864 : 144 = 6. vₛ = √(36 + 36) = 6√2. S = 144 + 144√2 ≈ 347,6 cm²."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Povrch pravidelného štvorbokého ihlana je 360 cm², a = 10 cm. Vypočítaj vₛ, v a V.",
        "answer": "Spl = 260, vₛ = 13, v = 12, V = 400 cm³."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Stan tvaru pravidelného štvorbokého ihlana má a = 3 m a v = 2 m. Koľko m² plachty treba (bez podlahy)? Aký je objem vzduchu?",
        "answer": "vₛ = √(4 + 2,25) = 2,5. Spl = 2 · 3 · 2,5 = 15 m². V = ⅓ · 9 · 2 = 6 m³."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Z kocky s hranou 12 cm odrežeme roh rovinou cez tri susedné vrcholy. Odrezaný kus je ihlan: aký je jeho objem?",
        "answer": "Podstava pravouhlý trojuholník s odvesnami 12, Sp = 72, v = 12. V = ⅓ · 72 · 12 = 288 cm³."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Ihlan a hranol majú rovnakú podstavu a rovnaký objem. Aký je pomer ich výšok?",
        "answer": "Ihlan má tri razy väčšiu výšku: v_ihlan = 3 v_hranol."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Egyptská pyramída má a = 100 m a v = 60 m. Vypočítaj vₛ, V a plášť.",
        "answer": "vₛ = √(3 600 + 2 500) = √6 100 ≈ 78,1 m. V = 200 000 m³. Spl ≈ 2 · 100 · 78,1 = 15 620 m²."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Pravidelný štvorboký ihlan má všetky hrany 6 cm. Vypočítaj v, V a S presne.",
        "answer": "vₛ = 3√3, v = √(27 − 9) = 3√2. V = ⅓ · 36 · 3√2 = 36√2 ≈ 50,9 cm³. S = 36 + 36√3 ≈ 98,4 cm²."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Kocka s hranou 8 cm sa dá rozdeliť na 3 zhodné pravidelné štvorboké ihlany (vrchol v jednom vrchole kocky). Vypočítaj objem jedného ihlana a skontroluj súčet. Vypočítaj aj jeho výšku a podstavnú hranu.",
        "answer": "Podstava je stena kocky (a = 8), v = 8. V = ⅓ · 64 · 8 = 512/3 ≈ 170,7 cm³. Tri ihlany: 512 = 8³."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Pravidelný štvorboký ihlan má bočnú hranu 13 cm a podstavnú hranu 10 cm. Vypočítaj vₛ, v a V.",
        "answer": "vₛ = √(169 − 25) = 12. v = √(144 − 25) = √119 ≈ 10,91. V = ⅓ · 100 · √119 ≈ 363,6 cm³."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Hranol s podstavou 6 × 6 cm a výškou 9 cm je plný vody. Vodu prelejeme do ihlana s rovnakou podstavou a výškou. Koľko cm³ vody pretečie?",
        "answer": "Hranol 324 cm³, ihlan 108 cm³. Pretečie 216 cm³."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Ihlan zväčšíme tak, že všetky rozmery sú 3-krát väčšie. Ako sa zmení V, S, vₛ?",
        "answer": "V 27-krát, S 9-krát, vₛ 3-krát."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Pravidelný štvorboký ihlan má v = a. Vyjadri S pomocou a. Pre ktoré a je V = 9?",
        "answer": "vₛ = a√5/2, S = a² + a²√5 = a²(1 + √5). V = a³/3 = 9, a = 3."
      }
    ]
  }
});
