MathPlatform.registerModule({
  "id": "3-u03-h044",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 44. hodina: Povrch a objem – valec",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem – valec“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem – valec“",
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
    "title": "Povrch a objem – valec",
    "subtitle": "Téma 44 · Stereometria metrické úlohy",
    "intro": "Naučíme sa počítať objem a povrch valca a pracovať s jeho sieťou, osovým rezom a litrami.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Kruh s polomerom <em>r</em> má obsah S = π<em>r</em>² a obvod o = 2π<em>r</em>. Hranol má objem V = Sp · v. Valec je ako hranol, ktorého podstavou je kruh.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vypočítať V = πr²v a S = 2πr(r + v)",
          "pracovať s plášťom ako s obdĺžnikom",
          "určiť polomer alebo výšku zo zadaného objemu",
          "prepočítať objem na litre"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Valec: dva kruhy a zakrivený plášť",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 220 190\" role=\"img\" aria-label=\"Valec\" style=\"max-width:220px\"><ellipse cx=\"110\" cy=\"40\" rx=\"70\" ry=\"22\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M40 150 A70 22 0 0 0 180 150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M40 150 A70 22 0 0 1 180 150\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"40\" y1=\"40\" x2=\"40\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"180\" y1=\"40\" x2=\"180\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"110\" y1=\"40\" x2=\"180\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><circle cx=\"110\" cy=\"40\" r=\"3\" fill=\"currentColor\"/><text x=\"140\" y=\"34\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >r</text><line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"150\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><text x=\"118\" y=\"101\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >v</text></svg></div><p><strong>Rotačný valec</strong> má dve zhodné kruhové podstavy s polomerom <em>r</em> a plášť. Vzdialenosť podstáv je výška <em>v</em>. Ak plášť rozstrihneme pozdĺž výšky a rozložíme, vznikne <strong>obdĺžnik</strong> s rozmermi 2π<em>r</em> (obvod podstavy) a <em>v</em>.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch valca",
        "html": "<p>Rovnako ako pri hranole: objem je obsah podstavy krát výška. Povrch sú dve podstavy a plášť.</p><div class=\"formula\">V = π r² v<span class=\"formula-note\">S = 2π r² + 2π r v = 2π r (r + v)</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r = 3 cm, v = 5 cm:</p><p>V = π · 9 · 5 = 45π ≈ 141,4 cm³</p><p>S = 2π · 3 · (3 + 5) = 48π ≈ 150,8 cm²</p></div><div class=\"warning\"><strong>Pozor:</strong> Do vzorca dosadzuj polomer, nie priemer. Ak je zadaný priemer d, polomer je r = d : 2.</div>",
        "remember": "Valec: V = πr²v, S = 2πr(r + v). Plášť = 2πrv."
      },
      {
        "id": "presne",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Presne alebo približne",
        "html": "<p>Výsledok môžeš napísať <strong>presne</strong> s π (napr. 45π cm³) alebo <strong>približne</strong> po dosadení π ≈ 3,14 (alebo z kalkulačky). Pri práci s kalkulačkou zaokrúhľuj až na konci.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>presne</th><th>približne</th></tr></thead><tbody><tr><td>45π cm³</td><td>141,4 cm³</td></tr><tr><td>48π cm²</td><td>150,8 cm²</td></tr></tbody></table></div>"
      },
      {
        "id": "osrez",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Osový rez a špeciálny valec",
        "html": "<p>Osový rez valca je obdĺžnik s rozmermi 2<em>r</em> a <em>v</em>. Ak je to štvorec (<em>v</em> = 2<em>r</em>), valec nazývame <strong>rovnostranný</strong>.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Osový rez je štvorec so stranou 10 cm: r = 5 cm, v = 10 cm. V = π · 25 · 10 = 250π cm³, S = 2π · 5 · 15 = 150π cm².</p></div>"
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Spätné úlohy a litre",
        "html": "<ol class=\"steps\"><li>Z objemu: v = V : (πr²), alebo r² = V : (πv).</li><li>Z plášťa: 2πrv je obdĺžnik, takže dĺžka 2πr je obvod podstavy.</li><li>Litre: V v cm³ vydeľ 1 000 (1 l = 1 000 cm³).</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>V = 36π cm³, r = 3 cm: v = 36π : (9π) = 4 cm.</p><p>r = 10 cm, v = 30 cm: V = 3 000π ≈ 9 425 cm³ ≈ 9,4 l.</p></div>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem valca",
        "prompt": "Valec má r = 4 cm a v = 5 cm. Objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 80,
        "success": "V = π · 16 · 5 = 80π.",
        "hint": "V = πr²v.",
        "reveal": "Správny výsledok je 80. V = π · 16 · 5 = 80π."
      },
      {
        "id": "n-s",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Povrch valca",
        "prompt": "Valec má r = 3 cm a v = 7 cm. Povrch je k · π cm². Koľko je k?",
        "validate": "exact",
        "answer": 60,
        "success": "S = 2π · 3 · 10 = 60π.",
        "hint": "S = 2πr(r + v).",
        "reveal": "Správny výsledok je 60. S = 2π · 3 · 10 = 60π."
      },
      {
        "id": "q-pl",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Valec má r = 5 cm, v = 12 cm. Aký veľký je obsah jeho plášťa?",
        "options": [
          "60π cm²",
          "120π cm²",
          "300π cm²"
        ],
        "answer": 1,
        "correct": "Spl = 2π · 5 · 12 = 120π cm².",
        "hint": "Plášť je obdĺžnik 2πr × v."
      },
      {
        "id": "n-r",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Polomer",
        "prompt": "Valec s výškou 3 cm má objem 75π cm³. Aký je jeho polomer v cm?",
        "validate": "exact",
        "answer": 5,
        "success": "r² = 75 : 3 = 25, r = 5.",
        "hint": "Vydeľ objem číslom π · v.",
        "reveal": "Správny výsledok je 5. r² = 75 : 3 = 25, r = 5."
      },
      {
        "id": "n-d",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Priemer",
        "prompt": "Plechovka má priemer 8 cm a výšku 10 cm. Objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 160,
        "success": "r = 4, V = π · 16 · 10 = 160π.",
        "hint": "Priemer je 2r.",
        "reveal": "Správny výsledok je 160. r = 4, V = π · 16 · 10 = 160π."
      },
      {
        "id": "n-l",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Približný objem",
        "prompt": "Valec má r = 10 cm a v = 5 cm, použi π = 3,14. Aký je jeho objem v cm³?",
        "validate": "exact",
        "answer": 1570,
        "success": "3,14 · 100 · 5 = 1 570.",
        "hint": "Dosaď do V = πr²v.",
        "reveal": "Správny výsledok je 1570. 3,14 · 100 · 5 = 1 570."
      },
      {
        "id": "q-rez",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Osový rez valca je štvorec s obsahom 36 cm². Aký je polomer valca?",
        "options": [
          "6 cm",
          "9 cm",
          "3 cm"
        ],
        "answer": 2,
        "correct": "Strana štvorca 6 = 2r, teda r = 3 cm.",
        "hint": "Strana štvorca je 2r."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak vypočítal povrch valca r = 2, v = 5 ako 2π · 2 · 5 = 20π. Čo vynechal?",
        "options": [
          "vynechal obe podstavy (2πr²)",
          "vynechal plášť (2πrv)",
          "zamenil polomer za priemer"
        ],
        "answer": 0,
        "correct": "Chýba 2πr² = 8π, správne S = 28π.",
        "hint": "Povrch zahŕňa plášť aj dve podstavy."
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
            "text": "Plášť valca sa po rozvinutí zmení na obdĺžnik 2πr × v.",
            "answer": true,
            "why": "Dĺžka obdĺžnika je obvod podstavy."
          },
          {
            "text": "Ak polomer zdvojnásobíme, objem sa zväčší 2-krát.",
            "answer": false,
            "why": "Polomer je vo vzorci v druhej mocnine, objem sa zväčší 4-krát."
          },
          {
            "text": "Ak výšku zdvojnásobíme, objem sa zväčší 2-krát.",
            "answer": true,
            "why": "Objem je priamo úmerný výške."
          },
          {
            "text": "Pri výpočte do vzorca dosadzujeme priemer.",
            "answer": false,
            "why": "Dosadzuje sa polomer."
          },
          {
            "text": "Rovnostranný valec má v = 2r.",
            "answer": true,
            "why": "Jeho osový rez je štvorec."
          },
          {
            "text": "1 l = 1 000 cm³.",
            "answer": true,
            "why": "1 dm³ = 1 000 cm³ = 1 l."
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
          "24π cm³",
          "45π cm³",
          "90π cm³",
          "250π cm³"
        ],
        "items": [
          {
            "text": "r = 2, v = 3",
            "answer": "12π cm³"
          },
          {
            "text": "r = 2, v = 6",
            "answer": "24π cm³"
          },
          {
            "text": "r = 3, v = 5",
            "answer": "45π cm³"
          },
          {
            "text": "r = 3, v = 10",
            "answer": "90π cm³"
          },
          {
            "text": "r = 5, v = 10",
            "answer": "250π cm³"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Z papiera vyrob plášť valca (obdĺžnik) a zroluj ho. Nakresli sieť valca s r = 2 cm, v = 5 cm a vypočítaj rozmery obdĺžnika a povrch.</p>",
        "model": "<strong>KONTROLA:</strong> Obdĺžnik 2π · 2 = 4π ≈ 12,6 cm × 5 cm, S = 2π · 2 · 7 = 28π ≈ 88 cm²."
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
            "text": "Vypočítaj V a S valca (presne): a) r = 2, v = 10 b) r = 5, v = 8 c) r = 6, v = 4 (cm).",
            "answer": "a) V = 40π, S = 48π<br>b) V = 200π, S = 130π<br>c) V = 144π, S = 120π"
          },
          {
            "level": "zaklad",
            "text": "Valec s r = 3 cm a v = 10 cm: vypočítaj V a S približne (π ≈ 3,14).",
            "answer": "V = 90π ≈ 282,6 cm³. S = 2π · 3 · 13 = 78π ≈ 244,9 cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj výšku valca: V = 90π cm³, r = 3 cm.",
            "answer": "v = 90 : 9 = 10 cm."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj plášť valca s r = 7 cm a v = 10 cm.",
            "answer": "2π · 7 · 10 = 140π ≈ 439,8 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Plechovka má priemer 8 cm a výšku 12 cm. Koľko cm³ sa do nej zmestí (presne aj v litroch približne) a koľko cm² plechu treba na celý povrch?",
            "answer": "r = 4, V = 192π ≈ 603,2 cm³ ≈ 0,6 l. S = 2π · 4 · 16 = 128π ≈ 402,1 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Osový rez valca je štvorec so stranou 10 cm. Vypočítaj objem a povrch.",
            "answer": "r = 5, v = 10. V = 250π ≈ 785,4 cm³. S = 150π ≈ 471,2 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Rozvinutý plášť valca je obdĺžnik 31,4 cm × 10 cm (použi π = 3,14). Vypočítaj polomer a objem.",
            "answer": "2πr = 31,4, r = 5 cm. V = 3,14 · 25 · 10 = 785 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Pohár tvaru valca má r = 3 cm a v = 12 cm. Koľko dl vody sa doň zmestí? (1 dl = 100 cm³)",
            "answer": "V = 108π ≈ 339,3 cm³ ≈ 3,4 dl."
          },
          {
            "level": "bonus",
            "text": "Nájdi výšku valca s polomerom 3 cm, pre ktorú je V číselne rovné S.",
            "answer": "πr²v = 2πr(r + v), 3v = 2(3 + v) = 6 + 2v, v = 6 cm. Vtedy V = S = 54π."
          },
          {
            "level": "bonus",
            "text": "Valcová nádrž má priemer 2 m a výšku 3 m. Koľko litrov sa do nej zmestí (približne)? Do akej výšky siaha hladina po nalievaní 5 000 litrov?",
            "answer": "V = π · 1 · 3 = 3π m³ ≈ 9425 l. 5 m³ : π ≈ 1,59 m."
          },
          {
            "level": "bonus",
            "text": "Z kocky s hranou 10 cm vysústružíme najväčší možný valec. Vypočítaj jeho objem a koľko percent kocky sa stratí.",
            "answer": "r = 5, v = 10, V = 250π ≈ 785,4 cm³. Strata 1000 − 785,4 ≈ 214,6 cm³, čo je ≈ 21,5 %."
          },
          {
            "level": "bonus",
            "text": "Zdvojnásobíme polomer a výšku polovičíme. Ako sa zmení objem a ako plášť?",
            "answer": "Objem: 2² · 1/2 = 2-krát väčší. Plášť 2πrv: 2 · 1/2 = 1, nezmení sa."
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
        "text": "Vypočítaj V a S valca (presne): a) r = 2, v = 5 b) r = 4, v = 6 c) r = 1, v = 9 (v cm).",
        "answer": "a) V = 20π, S = 28π<br>b) V = 96π, S = 80π<br>c) V = 9π, S = 20π"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj V valca s priemerom 10 cm a výškou 6 cm (presne a približne).",
        "answer": "r = 5, V = 150π ≈ 471,2 cm³."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Doplň: a) V = 48π, r = 4, v = ? b) V = 63π, v = 7, r = ?",
        "answer": "a) 3 cm<br>b) 3 cm"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Valcová konzerva má priemer 10 cm a výšku 12 cm. Vypočítaj plášť a celý povrch (presne aj približne). Koľko % povrchu tvorí etiketa (plášť)?",
        "answer": "r = 5. Plášť 120π ≈ 377 cm². S = 2π · 5 · 17 = 170π ≈ 534,1 cm². Etiketa 120 : 170 ≈ 70,6 %."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Obsah plášťa valca je 60π cm² a r = 5 cm. Vypočítaj výšku, objem a povrch.",
        "answer": "v = 6 cm. V = 150π cm³. S = 60π + 50π = 110π cm²."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Povrch valca s výškou 5 cm je 28π cm². Vypočítaj polomer. (Návod: r² + 5r − 14 = 0, skús r = 2.)",
        "answer": "r = 2 cm: 2π · 2 · 7 = 28π. V = 20π cm³."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Vodovodné potrubie má vnútorný priemer 10 cm. Koľko litrov vody je v 100 m potrubia (π = 3,14)?",
        "answer": "r = 5 cm = 0,5 dm, dĺžka 1 000 dm. V = 3,14 · 0,25 · 1 000 = 785 dm³ = 785 l."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Valcový pohár má r = 4 cm. Do akej výšky siaha hladina, ak v ňom je 0,3 litra vody? (π = 3,14, zaokrúhli na 0,1 cm)",
        "answer": "300 : (3,14 · 16) = 5,97 ≈ 6,0 cm."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Valec sa vytvorí otáčaním obdĺžnika 3 cm × 5 cm okolo kratšej strany a potom okolo dlhšej. Ktorý valec má väčší objem? Vypočítaj oba.",
        "answer": "Okolo 3 cm: r = 5, v = 3, V = 75π. Okolo 5 cm: r = 3, v = 5, V = 45π. Väčší je prvý."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Valec s r = 6 cm má výšku rovnú polovici priemeru. Vypočítaj V a S presne.",
        "answer": "v = 6. V = 216π cm³. S = 2π · 6 · 12 = 144π cm²."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Aký polomer má valec s výškou 6 cm, ktorého objem a povrch sú číselne rovnaké? Aké sú potom?",
        "answer": "πr² · 6 = 2πr(r + 6), 3r = r + 6, r = 3 cm. V = S = 54π."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Valec má objem 2π l. Aký je jeho polomer, ak výška je dvojnásobok polomeru? (Použi 1 l = 1 dm³.)",
        "answer": "V = π r² · 2r = 2πr³ = 2π dm³, r = 1 dm = 10 cm."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Valcová nádrž (r = 1 m, v = 2 m) sa napĺňa tak, že teče 100 litrov za minútu. Ako rýchlo stúpa hladina v cm za minútu (π = 3,14)?",
        "answer": "Podstava 3,14 m² = 31 400 cm². 100 l = 100 000 cm³. 100 000 : 31 400 ≈ 3,18 cm/min."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Z plechu 62,8 cm × 20 cm vyrobíme valcový plášť (zrolujeme tak, aby dlhšia strana tvorila obvod). Vypočítaj r a V (π = 3,14). Potom plech zrolujeme druhým spôsobom a porovnaj objemy.",
        "answer": "Prvý spôsob: 2πr = 62,8, r = 10, v = 20: V = 6 280 cm³. Druhý: 2πr = 20, r ≈ 3,18, v = 62,8: V = 3,14 · 3,18² · 62,8 ≈ 2 000 cm³. Prvý je väčší."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 6,
        "text": "Valec s r = 5 cm a v = 12 cm je vložený do kocky s hranou 12 cm tak, že sa dotýka stien. Aký podiel objemu kocky zaberá? Ak je r = 6 cm a v = 12 cm?",
        "answer": "r = 5 sa dotýka len podstáv, V = 300π ≈ 942 z 1 728, 54,5 %. Pre r = 6: 432π ≈ 1 357, 78,5 % (valec vpísaný do kocky)."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Valec, ktorého osový rez je štvorec s uhlopriečkou 10√2 cm. Vypočítaj V a S presne.",
        "answer": "Strana štvorca 10, r = 5, v = 10. V = 250π cm³, S = 150π cm²."
      }
    ]
  }
});
