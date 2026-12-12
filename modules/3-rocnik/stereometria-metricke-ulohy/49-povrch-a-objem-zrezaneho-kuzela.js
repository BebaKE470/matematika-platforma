MathPlatform.registerModule({
  "id": "3-u03-h049",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 49. hodina: Povrch a objem zrezaného kužeľa",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem zrezaného kužeľa“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem zrezaného kužeľa“",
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
    "title": "Povrch a objem zrezaného kužeľa",
    "subtitle": "Téma 49 · Stereometria metrické úlohy",
    "intro": "Odvodíme objem a povrch zrezaného kužeľa pomocou doplnenia na kužeľ a naučíme sa počítať jeho stranu a plášť.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z kužeľa poznáš V = ⅓πr²v, Spl = πrs a s² = r² + v². Pomôže aj <strong>podobnosť</strong>: v pravouhlých trojuholníkoch s rovnakým uhlom sú pomery zodpovedajúcich strán rovnaké.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "rozlíšiť r₁, r₂, v a s",
          "vypočítať s z pravouhlého trojuholníka",
          "použiť vzorce pre V a S zrezaného kužeľa",
          "doplniť zrezaný kužeľ na kužeľ"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Zrezaný kužeľ: dve podstavy",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 260 190\" role=\"img\" aria-label=\"Zrezaný kužeľ\" style=\"max-width:260px\"><ellipse cx=\"130\" cy=\"40\" rx=\"45\" ry=\"14\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M45 150 A85 24 0 0 0 215 150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M45 150 A85 24 0 0 1 215 150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"85\" y1=\"40\" x2=\"45\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"175\" y1=\"40\" x2=\"215\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"130\" y1=\"40\" x2=\"130\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"130\" y1=\"40\" x2=\"175\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"130\" y1=\"150\" x2=\"215\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><text x=\"146.5\" y=\"36\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >r₂</text><text x=\"166.5\" y=\"168\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >r₁</text><text x=\"138\" y=\"100\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >v</text><text x=\"201\" y=\"90\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >s</text></svg></div><p><strong>Zrezaný kužeľ</strong> vznikne, keď kužeľ rozrežeme rovinou rovnobežnou s podstavou a vrchnú časť odstránime. Má dve kruhové podstavy s polomermi <em>r</em>₁ (väčšia) a <em>r</em>₂ (menšia), výšku <em>v</em> a stranu <em>s</em>.</p><div class=\"formula\">s² = v² + (r₁ − r₂)²</div>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch zrezaného kužeľa",
        "html": "<div class=\"formula\">V = ⅓ π v (r₁² + r₁r₂ + r₂²)<span class=\"formula-note\">S = π r₁² + π r₂² + π (r₁ + r₂) s</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r₁ = 7, r₂ = 4, v = 4 cm:</p><p>s = √(16 + 9) = 5 cm</p><p>V = ⅓π · 4 · (49 + 28 + 16) = 124π cm³</p><p>S = π(49 + 16) + π · 11 · 5 = 65π + 55π = 120π cm²</p></div><div class=\"warning\"><strong>Pozor:</strong> Zrezaný kužeľ má dve podstavy rôznych veľkostí. Plášť π(r₁ + r₂)s je obsah lichobežníkovej výseče.</div>",
        "remember": "Zrezaný kužeľ: V = ⅓πv(r₁² + r₁r₂ + r₂²), S = πr₁² + πr₂² + π(r₁ + r₂)s."
      },
      {
        "id": "odvodenie",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prečo takýto vzorec: doplnenie na kužeľ",
        "html": "<p>Zrezaný kužeľ si doplníme na veľký kužeľ a odpočítame odrezaný vrch. Z podobnosti trojuholníkov (výšky sú v rovnakom pomere ako polomery) zistíme výšku odrezaného kužeľa.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r₁ = 6, r₂ = 3, v = 4: výška odrezaného kužeľa x spĺňa x : (x + 4) = 3 : 6, teda x = 4.</p><p>V = ⅓π · 36 · 8 − ⅓π · 9 · 4 = 96π − 12π = 84π.</p><p>Vzorec: ⅓π · 4 · (36 + 18 + 9) = ⅓π · 4 · 63 = 84π. Sedí.</p></div><p>Ak r₂ = 0, dostaneš vzorec pre kužeľ. Ak r₁ = r₂ = r, dostaneš valec: ⅓πv · 3r² = πr²v.</p>"
      },
      {
        "id": "plast",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Plášť a sieť",
        "html": "<p>Plášť zrezaného kužeľa sa rozvinie na <strong>medzikružie</strong> (výseč bez vrchu). Má obsah Spl = π(r₁ + r₂)s a dĺžky oblúkov 2πr₁ a 2πr₂. Pri výpočte vždy najprv zisti s z pravouhlého trojuholníka s odvesnami v a r₁ − r₂.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>r₁ − r₂</th><th>v</th><th>s</th></tr></thead><tbody><tr><td>3</td><td>4</td><td>5</td></tr><tr><td>4</td><td>3</td><td>5</td></tr><tr><td>5</td><td>12</td><td>13</td></tr><tr><td>8</td><td>6</td><td>10</td></tr><tr><td>6</td><td>8</td><td>10</td></tr></tbody></table></div>"
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Spätné úlohy",
        "html": "<ol class=\"steps\"><li>Z objemu: v = 3V : [π(r₁² + r₁r₂ + r₂²)].</li><li>Z plášťa: s = Spl : [π(r₁ + r₂)], potom v = √(s² − (r₁ − r₂)²).</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>V = 84π, r₁ = 6, r₂ = 3: r₁² + r₁r₂ + r₂² = 63, v = 252π : (63π) = 4 cm.</p></div>"
      },
      {
        "id": "n-s",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Strana zrezaného kužeľa",
        "prompt": "Zrezaný kužeľ má r₁ = 10 cm, r₂ = 7 cm a v = 4 cm. Aká je jeho strana s v cm?",
        "validate": "exact",
        "answer": 5,
        "success": "√(16 + 9) = 5.",
        "hint": "Odvesny sú v a r₁ − r₂.",
        "reveal": "Správny výsledok je 5. √(16 + 9) = 5."
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem",
        "prompt": "Zrezaný kužeľ má r₁ = 6, r₂ = 3, v = 4 cm. Objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 84,
        "success": "⅓ · 4 · 63 = 84.",
        "hint": "V = ⅓πv(r₁² + r₁r₂ + r₂²).",
        "reveal": "Správny výsledok je 84. ⅓ · 4 · 63 = 84."
      },
      {
        "id": "n-pl",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Plášť",
        "prompt": "Zrezaný kužeľ má r₁ = 9, r₂ = 4 a s = 13 cm. Plášť je k · π cm². Koľko je k?",
        "validate": "exact",
        "answer": 169,
        "success": "π · 13 · 13 = 169π.",
        "hint": "Spl = π(r₁ + r₂)s.",
        "reveal": "Správny výsledok je 169. π · 13 · 13 = 169π."
      },
      {
        "id": "q-S",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Zrezaný kužeľ: r₁ = 7, r₂ = 4, v = 4 cm (s = 5). Aký je jeho povrch?",
        "options": [
          "110π cm²",
          "120π cm²",
          "65π cm²"
        ],
        "answer": 1,
        "correct": "S = 65π + 55π = 120π.",
        "hint": "Dve podstavy a plášť."
      },
      {
        "id": "n-h",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška",
        "prompt": "Zrezaný kužeľ má r₁ = 6, r₂ = 3 a objem 84π cm³. Aká je jeho výška v cm?",
        "validate": "exact",
        "answer": 4,
        "success": "v = 252 : 63 = 4.",
        "hint": "r₁² + r₁r₂ + r₂² = 63.",
        "reveal": "Správny výsledok je 4. v = 252 : 63 = 4."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta plášť zrezaného kužeľa ako π r₁ s. Čo vynechal?",
        "options": [
          "mal použiť výšku namiesto strany s",
          "mal výsledok vydeliť tromi",
          "vynechal druhý polomer: správne π(r₁ + r₂)s"
        ],
        "answer": 2,
        "correct": "Pri zrezanom kuželi sa berie súčet polomerov.",
        "hint": "Plášť má dva okraje."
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
            "text": "Zrezaný kužeľ má dve rôzne veľké podstavy.",
            "answer": true,
            "why": "Polomery r₁ a r₂."
          },
          {
            "text": "Strana s je kratšia ako výška v.",
            "answer": false,
            "why": "s je prepona, je dlhšia."
          },
          {
            "text": "Pre r₂ = 0 dostaneme kužeľ.",
            "answer": true,
            "why": "Vzorec prejde na ⅓πr₁²v."
          },
          {
            "text": "Pre r₁ = r₂ dostaneme valec.",
            "answer": true,
            "why": "V = πr²v."
          },
          {
            "text": "Objem zrezaného kužeľa je (r₁ + r₂)² · π · v : 3.",
            "answer": false,
            "why": "Treba r₁² + r₁r₂ + r₂²."
          },
          {
            "text": "Strana s sa počíta z v a r₁ − r₂.",
            "answer": true,
            "why": "s² = v² + (r₁ − r₂)²."
          }
        ]
      },
      {
        "id": "m-v",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď objem (r₁, r₂, v)",
        "labels": [
          "26π cm³",
          "49π cm³",
          "84π cm³",
          "124π cm³",
          "312π cm³"
        ],
        "items": [
          {
            "text": "r₁ = 3, r₂ = 1, v = 6",
            "answer": "26π cm³"
          },
          {
            "text": "r₁ = 5, r₂ = 3, v = 3",
            "answer": "49π cm³"
          },
          {
            "text": "r₁ = 6, r₂ = 3, v = 4",
            "answer": "84π cm³"
          },
          {
            "text": "r₁ = 7, r₂ = 4, v = 4",
            "answer": "124π cm³"
          },
          {
            "text": "r₁ = 10, r₂ = 4, v = 6",
            "answer": "312π cm³"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Zrezaný kužeľ má r₁ = 6, r₂ = 3, v = 4. Doplň ho na kužeľ, nakresli osový rez a z podobnosti vypočítaj výšku odrezaného kužeľa. Potom vypočítaj objem rozdielom dvoch kužeľov a vzorcom.</p>",
        "model": "<strong>KONTROLA:</strong> x = 4, V = 96π − 12π = 84π a podľa vzorca 84π."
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
            "text": "Vypočítaj s, V a S: r₁ = 7, r₂ = 4, v = 4 cm.",
            "answer": "s = 5. V = 124π cm³. S = 65π + 55π = 120π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj s, V a S: r₁ = 11, r₂ = 5, v = 8 cm.",
            "answer": "s = 10. V = ⅓π · 8 · (121 + 55 + 25) = 536π cm³. S = 146π + 160π = 306π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj s, V a S: r₁ = 9, r₂ = 4, v = 12 cm.",
            "answer": "s = 13. V = 4π · 133 = 532π cm³. S = 97π + 169π = 266π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj s: a) r₁ − r₂ = 5, v = 12 b) r₁ − r₂ = 8, v = 6 c) r₁ − r₂ = 3, v = 4.",
            "answer": "a) 13 cm<br>b) 10 cm<br>c) 5 cm"
          },
          {
            "level": "rozsirenie",
            "text": "Vedro má tvar zrezaného kužeľa: horný polomer 15 cm, dolný 12 cm, výška 4 cm (s = 5). Koľko litrov vody sa doň zmestí? Koľko cm² plechu treba (bez horného otvoru)?",
            "answer": "V = ⅓π · 4 · 549 = 732π ≈ 2299,6 cm³ ≈ 2,3 l. Plech π · 144 + π · 27 · 5 = 279π ≈ 876,5 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Kvetináč: r₁ = 10 cm, r₂ = 6 cm, v = 3 cm. Vypočítaj s a objem.",
            "answer": "s = 5. V = ⅓π · 3 · (100 + 60 + 36) = 196π ≈ 615,8 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Kužeľ s r = 6 a v = 8 preriežeme v polovici výšky rovinou rovnobežnou s podstavou. Vypočítaj objem zostávajúceho zrezaného kužeľa a odrezaného vrchu.",
            "answer": "Vrch: r = 3, v = 4, V = 12π. Celý 96π. Zrezaný 84π. Pomer 1 : 7."
          },
          {
            "level": "rozsirenie",
            "text": "Zrezaný kužeľ r₁ = 6, r₂ = 3 má objem 84π. Vypočítaj v, s a povrch.",
            "answer": "v = 4, s = 5. S = 45π + 45π = 90π cm²."
          },
          {
            "level": "bonus",
            "text": "Dokáž, že pre r₂ = 0 dá vzorec zrezaného kužeľa objem kužeľa a pre r₁ = r₂ objem valca.",
            "answer": "r₂ = 0: ⅓πv r₁² . r₁ = r₂ = r: ⅓πv · 3r² = πr²v."
          },
          {
            "level": "bonus",
            "text": "Pohár tvaru zrezaného kužeľa (r₁ = 4, r₂ = 2, v = 6 cm) naplníme vodou do polovice výšky. V polovici výšky je polomer hladiny 3 cm. Aký podiel objemu pohára tvorí voda?",
            "answer": "Celý V = ⅓π · 6 · 28 = 56π. Voda do výšky 3: ⅓π · 3 · (9 + 6 + 4) = 19π. Podiel 19/56 ≈ 33,9 %."
          },
          {
            "level": "bonus",
            "text": "Pri akom pomere r₂ : r₁ je objem zrezaného kužeľa rovnaký ako polovica objemu pôvodného kužeľa? (Doplnenie kužeľa je kužeľ; odrezaný vrch je podobný.)",
            "answer": "Odrezaný vrch musí mať polovicu objemu: koeficient podobnosti k, k³ = 1/2, k = ∛(1/2) ≈ 0,794."
          },
          {
            "level": "bonus",
            "text": "Plášť zrezaného kužeľa sa po rozvinutí zmení na medzikružie. r₁ = 9, r₂ = 4, s = 13: dĺžky oblúkov a stredový uhol.",
            "answer": "Oblúky 18π a 8π. Rozdiel polomerov výseče: 13. Veľký polomer ρ₁ = 13 · 9/5 = 23,4 a malý 10,4. Uhol α = 360° · r₁/ρ₁ = 360° · 9/23,4 ≈ 138,5°."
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
        "text": "Vypočítaj s, V, S: r₁ = 7, r₂ = 4, v = 4.",
        "answer": "s = 5, V = 124π, S = 120π."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj s: a) v = 4, r₁ − r₂ = 3 b) v = 12, r₁ − r₂ = 5 c) v = 6, r₁ − r₂ = 8.",
        "answer": "a) 5<br>b) 13<br>c) 10"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj objem: r₁ = 3, r₂ = 1, v = 6.",
        "answer": "V = ⅓π · 6 · 13 = 26π cm³."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj V a S: r₁ = 12, r₂ = 4, v = 6.",
        "answer": "s = 10. V = 2π · 208 = 416π. S = π · 160 + π · 16 · 10 = 320π."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vedro: horný priemer 30 cm, dolný 24 cm, výška 4 cm. Koľko litrov vody sa doň zmestí (π = 3,14)?",
        "answer": "r₁ = 15, r₂ = 12. V = ⅓ · 3,14 · 4 · 549 ≈ 2 298,5 cm³ ≈ 2,3 l."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Korok má tvar zrezaného kužeľa s polomermi 2 cm a 1,5 cm a výškou 3,5 cm. Vypočítaj objem presne a približne.",
        "answer": "V = ⅓π · 3,5 · (4 + 3 + 2,25) = ⅓π · 3,5 · 9,25 ≈ 10,79π ≈ 33,9 cm³."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Z kužeľa r = 9, v = 12 odrežeme vrch s výškou 4 cm. Vypočítaj objem zrezaného kužeľa a pomer objemov.",
        "answer": "Vrch: koeficient 4/12 = 1/3, r = 3, V = 12π. Celý ⅓π · 81 · 12 = 324π. Zrezaný 312π. Pomer 1 : 26."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zrezaný kužeľ má plášť 135π cm², r₁ = 15, r₂ = 12. Vypočítaj s, v a V.",
        "answer": "s = 135 : 27 = 5. v = 4. V = 732π cm³."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zrezaný kužeľ má r₁ = 6, r₂ = 3, v = 4. Vypočítaj povrch bez dolnej podstavy (otvorená nádoba).",
        "answer": "π · 9 + π · 9 · 5 = 54π cm²."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Prečo je objem zrezaného kužeľa väčší ako objem kužeľa s polomerom r₂ a výškou v a menší ako objem valca s r₁ a výškou v?",
        "answer": "Zrezaný kužeľ obsahuje valec r₂, v a je vnútri valca r₁, v. Napr. r₁ = 6, r₂ = 3, v = 4: 36π < 84π < 144π."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Odvoď výšku odrezaného kužeľa z podobnosti, ak r₁ = 8, r₂ = 5, v = 6. Vypočítaj V ako rozdiel kužeľov a vzorcom.",
        "answer": "x : (x + 6) = 5 : 8, 8x = 5x + 30, x = 10. V = ⅓π · 64 · 16 − ⅓π · 25 · 10 = (1024 − 250)π/3 = 258π. Vzorec: ⅓π · 6 · (64 + 40 + 25) = 258π."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Pri akej výške má zrezaný kužeľ s r₁ = 6, r₂ = 3 plášť 45π? Použi s² = v² + 9.",
        "answer": "π · 9 · s = 45π, s = 5, v = 4."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Kužeľ r = 6, v = 8 sa preruší rovinou rovnobežnou s podstavou tak, že vrch a zrezaný kužeľ majú rovnaký objem. Aká je výška vrchu?",
        "answer": "k³ = 1/2, výška vrchu = 8 · ∛0,5 ≈ 8 · 0,794 ≈ 6,35 cm."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Zrezaný kužeľ má r₁ = 5, r₂ = 2 a s = 5. Vypočítaj v, V, S a polomer stredného rezu (v polovici výšky).",
        "answer": "v = √(25 − 9) = 4. V = ⅓π · 4 · (25 + 10 + 4) = 52π. S = 29π + 35π = 64π. Stredný rez r = 3,5."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Odkvapový lievik tvaru zrezaného kužeľa: r₁ = 8, r₂ = 3, s = 13. Vypočítaj v a povrch (bez veka a dna).",
        "answer": "v = √(169 − 25) = 12. Plášť π · 11 · 13 = 143π cm²."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Porovnaj V zrezaného kužeľa (r₁ = 6, r₂ = 3, v = 4) s valcom o polomere (r₁ + r₂)/2 a rovnakou výškou. Ktorý je väčší?",
        "answer": "Valec: π · 20,25 · 4 = 81π. Zrezaný 84π. Zrezaný kužeľ je väčší."
      }
    ]
  }
});
