MathPlatform.registerModule({
  "id": "3-u03-h043",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 43. hodina: Povrch a objem – hranol",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem – hranol“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem – hranol“",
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
    "title": "Povrch a objem – hranol",
    "subtitle": "Téma 43 · Stereometria metrické úlohy",
    "intro": "Naučíme sa počítať objem a povrch kolmých hranolov s rôznymi podstavami: trojuholníkovou, lichobežníkovou aj pravidelným šesťuholníkom.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z planimetrie poznáš obsahy rovinných útvarov: trojuholník S = a·v<sub>a</sub> : 2, obdĺžnik S = ab, lichobežník S = (a + c)·v : 2 a pravidelný šesťuholník so stranou <em>a</em>, ktorý sa skladá zo 6 rovnostranných trojuholníkov, S = 6 · (√3/4)a² = (3√3/2)a².</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "rozpoznať podstavy, plášť a výšku hranola",
          "vypočítať V = Sp · v a S = 2Sp + o · v",
          "zvládnuť rôzne podstavy",
          "určiť chýbajúci údaj z objemu alebo povrchu"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Hranol: dve zhodné podstavy a plášť",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 260 190\" role=\"img\" aria-label=\"Trojboký hranol\" style=\"max-width:260px\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"><path d=\"M30 150 L120 150 L75 80 Z\"/><path d=\"M75 80 L185 60\"/><path d=\"M120 150 L230 130\"/><path d=\"M185 60 L230 130\"/></g><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".6\" stroke-dasharray=\"6 6\"><path d=\"M30 150 L140 130 L230 130\"/><path d=\"M140 130 L185 60\"/></g><g font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\"><text x=\"62\" y=\"172\">podstava</text><text x=\"215\" y=\"100\">v</text><text x=\"95\" y=\"120\">Sp</text></g></svg></div><p><strong>Hranol</strong> má dve zhodné rovnobežné <strong>podstavy</strong> (mnohouholníky) a <strong>plášť</strong> zložený z obdĺžnikov (v kolmom hranole). Vzdialenosť podstáv je <strong>výška</strong> <em>v</em>. Hranol sa volá podľa podstavy: trojboký, štvorboký, šesťboký. Kváder a kocka sú špeciálne štvorboké hranoly.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch kolmého hranola",
        "html": "<p>Objem je ako pri kvádri: <strong>obsah podstavy krát výška</strong> (vrstva krát počet vrstiev). Plášť sa po rozvinutí zmení na jeden obdĺžnik s rozmermi <em>o</em> (obvod podstavy) a <em>v</em>.</p><div class=\"formula\">V = Sp · v<span class=\"formula-note\">S = 2·Sp + Spl , Spl = o · v</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Trojboký hranol, podstava pravouhlý trojuholník s odvesnami 3 cm a 4 cm a preponou 5 cm, výška 10 cm:</p><p>Sp = 3·4 : 2 = 6 cm², V = 6 · 10 = 60 cm³</p><p>o = 3 + 4 + 5 = 12 cm, Spl = 12 · 10 = 120 cm²</p><p>S = 2·6 + 120 = 132 cm²</p></div>",
        "remember": "Hranol: V = Sp · v, S = 2·Sp + o · v."
      },
      {
        "id": "postup",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Postup pri každom hranole",
        "html": "<ol class=\"steps\"><li>Nakresli podstavu a zisti jej obsah Sp a obvod o (podľa tvaru podstavy).</li><li>Objem: V = Sp · v.</li><li>Plášť: Spl = o · v.</li><li>Povrch: S = 2 · Sp + Spl.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Podstava lichobežník so základňami 10 a 4 cm, ramenami 5 cm a výškou lichobežníka 4 cm; výška hranola 6 cm:</p><p>Sp = (10 + 4) · 4 : 2 = 28 cm², V = 28 · 6 = 168 cm³</p><p>o = 10 + 4 + 5 + 5 = 24 cm, Spl = 24 · 6 = 144 cm²</p><p>S = 56 + 144 = 200 cm²</p></div><div class=\"warning\"><strong>Pozor:</strong> Výška hranola a výška podstavy sú dve rôzne veličiny. Neplieť ich.</div>"
      },
      {
        "id": "sest",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Pravidelný šesťboký hranol",
        "html": "<p>Podstava je pravidelný šesťuholník so stranou <em>a</em>, jeho obsah je Sp = 6 · (√3/4)a² = (3√3/2)a² a obvod o = 6a.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 2 cm, v = 5 cm:</p><p>Sp = 6√3 ≈ 10,39 cm², V = 30√3 ≈ 51,96 cm³</p><p>Spl = 6 · 2 · 5 = 60 cm², S = 12√3 + 60 ≈ 80,78 cm²</p></div>"
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Z objemu na výšku a naopak",
        "html": "<p>Zo vzorca V = Sp · v dostaneme <em>v</em> = <em>V</em> : Sp, resp. Sp = <em>V</em> : <em>v</em>.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>V = 168 cm³, Sp = 28 cm²: v = 168 : 28 = 6 cm.</p></div><p>Z povrchu: najprv vypočítaj Spl = S − 2·Sp, potom z o · v = Spl nájdi chýbajúci údaj.</p>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem hranola",
        "prompt": "Podstava hranola je pravouhlý trojuholník s odvesnami 3 cm a 4 cm. Výška hranola je 10 cm. Aký je objem v cm³?",
        "validate": "exact",
        "answer": 60,
        "success": "Sp = 6, V = 6 · 10.",
        "hint": "Najprv obsah podstavy.",
        "reveal": "Správny výsledok je 60. Sp = 6, V = 6 · 10."
      },
      {
        "id": "q-s",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Trojboký hranol: podstava s odvesnami 3, 4 a preponou 5 cm, výška 10 cm. Aký je jeho povrch?",
        "options": [
          "72 cm²",
          "132 cm²",
          "120 cm²"
        ],
        "answer": 1,
        "correct": "S = 2·6 + 12·10 = 132 cm².",
        "hint": "Povrch je dve podstavy plus plášť."
      },
      {
        "id": "n-sq",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Štvorboký hranol",
        "prompt": "Pravidelný štvorboký hranol má podstavnú hranu 5 cm a výšku 8 cm. Aký je jeho objem v cm³?",
        "validate": "exact",
        "answer": 200,
        "success": "25 · 8 = 200.",
        "hint": "Podstava je štvorec.",
        "reveal": "Správny výsledok je 200. 25 · 8 = 200."
      },
      {
        "id": "n-pl",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Plášť",
        "prompt": "Pravidelný šesťboký hranol má podstavnú hranu 3 cm a výšku 10 cm. Aký je obsah jeho plášťa v cm²?",
        "validate": "exact",
        "answer": 180,
        "success": "Spl = 6 · 3 · 10 = 180.",
        "hint": "Obvod podstavy krát výška.",
        "reveal": "Správny výsledok je 180. Spl = 6 · 3 · 10 = 180."
      },
      {
        "id": "n-v2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška hranola",
        "prompt": "Hranol má objem 168 cm³ a podstavu s obsahom 28 cm². Aká je jeho výška v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "168 : 28 = 6.",
        "hint": "Objem vydeľ obsahom podstavy.",
        "reveal": "Správny výsledok je 6. 168 : 28 = 6."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počítal objem trojbokého hranola s podstavou 6 cm² a výškou 10 cm ako V = 6 · 10 : 3. Čo je zle?",
        "options": [
          "podstavu mal vynásobiť dvoma namiesto výškou",
          "objem hranola sa počíta ako súčet podstavy a výšky",
          "delenie tromi patrí k ihlanu, hranol ho nemá"
        ],
        "answer": 2,
        "correct": "Hranol má V = Sp · v, bez delenia.",
        "hint": "Hranol je vrstvy rovnakej podstavy."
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
            "text": "Kváder je štvorboký hranol.",
            "answer": true,
            "why": "Má obdĺžnikové podstavy."
          },
          {
            "text": "Plášť kolmého hranola sa rozvinie na obdĺžnik s rozmermi o a v.",
            "answer": true,
            "why": "o je obvod podstavy."
          },
          {
            "text": "Povrch hranola je Sp · v.",
            "answer": false,
            "why": "Sp · v je objem."
          },
          {
            "text": "Šesťboký hranol má 8 stien.",
            "answer": true,
            "why": "2 podstavy a 6 bočných stien."
          },
          {
            "text": "Trojboký hranol má 9 hrán.",
            "answer": true,
            "why": "3 + 3 podstavné a 3 bočné."
          },
          {
            "text": "Objem hranola nezávisí od výšky.",
            "answer": false,
            "why": "Objem je Sp · v, závisí od výšky."
          }
        ]
      },
      {
        "id": "m-sp",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď obsah podstavy",
        "labels": [
          "24 cm²",
          "28 cm²",
          "30 cm²",
          "45 cm²",
          "49 cm²"
        ],
        "items": [
          {
            "text": "pravouhlý trojuholník, odvesny 6 a 8 cm",
            "answer": "24 cm²"
          },
          {
            "text": "lichobežník 10, 4, výška 4 cm",
            "answer": "28 cm²"
          },
          {
            "text": "trojuholník so základňou 10 a výškou 6 cm",
            "answer": "30 cm²"
          },
          {
            "text": "rovnobežník so stranou 9 a výškou 5 cm",
            "answer": "45 cm²"
          },
          {
            "text": "štvorec so stranou 7 cm",
            "answer": "49 cm²"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Nakresli sieť trojbokého hranola (dva trojuholníky a tri obdĺžniky) s podstavou 3, 4, 5 cm a výškou 6 cm. Vypočítaj plášť, povrch a objem.</p>",
        "model": "<strong>KONTROLA:</strong> Sp = 6, V = 36 cm³. Plášť 12 · 6 = 72, povrch 12 + 72 = 84 cm²."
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
            "text": "Pravidelný štvorboký hranol má podstavnú hranu 4 cm a výšku 10 cm. Vypočítaj objem a povrch.",
            "answer": "V = 16 · 10 = 160 cm³. S = 2 · 16 + 4 · 4 · 10 = 192 cm²."
          },
          {
            "level": "zaklad",
            "text": "Podstava hranolu je pravouhlý trojuholník s odvesnami 6, 8 a preponou 10 cm, výška hranola 5 cm. Vypočítaj V a S.",
            "answer": "Sp = 24, V = 120 cm³. o = 24, Spl = 120, S = 48 + 120 = 168 cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj výšku hranola: V = 240 cm³, Sp = 30 cm².",
            "answer": "v = 240 : 30 = 8 cm."
          },
          {
            "level": "zaklad",
            "text": "Hranol s obsahom podstavy 15 cm² má výšku 4 cm. Aký je jeho objem? Aký bude objem, ak výšku zdvojnásobíme?",
            "answer": "V = 60 cm³, po zdvojnásobení výšky 120 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Podstava je lichobežník so základňami 10, 4, ramenami 5 a výškou 4 cm. Výška hranola je 6 cm. Vypočítaj V a S.",
            "answer": "Sp = 28 cm², o = 24 cm. V = 168 cm³, S = 56 + 144 = 200 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Pravidelný šesťboký hranol má podstavnú hranu 2 cm a výšku 5 cm. Vypočítaj V a S (presne a približne).",
            "answer": "Sp = 6√3, V = 30√3 ≈ 52 cm³. S = 12√3 + 60 ≈ 80,8 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Plášť štvorbokého hranola s podstavou 5 cm × 3 cm má obsah 240 cm². Vypočítaj výšku a objem.",
            "answer": "o = 16, v = 240 : 16 = 15 cm. V = 15 · 15 = 225 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Podstrešie domu je trojboký hranol: podstava rovnoramenný trojuholník so základňou 8 m a výškou 3 m, dĺžka 10 m. Vypočítaj objem podstrešia a plochu strechy (dve obdĺžnikové strechy).",
            "answer": "Ramená trojuholníka: 5 m (3-4-5). Sp = 12, V = 120 m³. Strecha 2 · 5 · 10 = 100 m²."
          },
          {
            "level": "bonus",
            "text": "Pravidelný štvorboký hranol s podstavnou hranou 5 cm má povrch 170 cm². Vypočítaj výšku a objem.",
            "answer": "50 + 20v = 170, v = 6 cm, V = 150 cm³."
          },
          {
            "level": "bonus",
            "text": "Pravidelný trojboký hranol má podstavnú hranu 4 cm a výšku 10 cm. Vypočítaj V a S (presne a približne).",
            "answer": "Sp = 4√3, V = 40√3 ≈ 69,3 cm³. S = 8√3 + 120 ≈ 133,9 cm²."
          },
          {
            "level": "bonus",
            "text": "Kocku s hranou 6 cm prerežeme rovinou cez dve protiľahlé zvislé hrany. Vzniknú dva trojboké hranoly. Vypočítaj objem a povrch jedného z nich.",
            "answer": "Podstava je rovnoramenný pravouhlý trojuholník s odvesnami 6, Sp = 18, V = 108 cm³. Prepona 6√2, o = 12 + 6√2, S = 36 + (12 + 6√2) · 6 = 108 + 36√2 ≈ 158,9 cm²."
          },
          {
            "level": "bonus",
            "text": "Hranol so štvorcovou podstavou má objem 360 cm³ a výšku 10 cm. Vypočítaj povrch.",
            "answer": "Sp = 36, a = 6. S = 2 · 36 + 4 · 6 · 10 = 312 cm²."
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
        "text": "Vypočítaj objem a povrch pravidelného štvorbokého hranola s podstavnou hranou 3 cm a výškou 7 cm.",
        "answer": "V = 9 · 7 = 63 cm³. S = 18 + 4 · 3 · 7 = 102 cm²."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 4,
        "text": "Podstavou hranola je pravouhlý trojuholník s odvesnami 5 a 12 cm a preponou 13 cm, výška hranola 10 cm. Vypočítaj objem.",
        "answer": "Sp = 30, V = 300 cm³."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Doplň: a) V = 90 cm³, Sp = 18 cm², v = ? b) V = 144 cm³, v = 8 cm, Sp = ?",
        "answer": "a) 5 cm<br>b) 18 cm²"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 6,
        "text": "Vypočítaj povrch hranola z úlohy 2.",
        "answer": "o = 30, Spl = 300, S = 60 + 300 = 360 cm²."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Podstavou hranola je lichobežník so základňami 12 a 6 cm, ramenami 5 cm a výškou lichobežníka 4 cm. Výška hranola je 10 cm. Vypočítaj objem a povrch. (Pozor, výška 4 cm vyjde z ramena 5 a rozdielu základní 6 : 2 = 3.)",
        "answer": "Sp = (12 + 6) · 4 : 2 = 36, V = 360 cm³. o = 12 + 6 + 5 + 5 = 28, Spl = 280, S = 72 + 280 = 352 cm²."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Pravidelný šesťboký hranol má podstavnú hranu 4 cm a výšku 10 cm. Vypočítaj plášť, objem a povrch (presne aj približne).",
        "answer": "Spl = 240 cm². Sp = 24√3, V = 240√3 ≈ 415,7 cm³. S = 48√3 + 240 ≈ 323,1 cm²."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Plášť pravidelného trojbokého hranola s podstavnou hranou 6 cm má obsah 144 cm². Aká je výška hranola?",
        "answer": "o = 18, v = 144 : 18 = 8 cm."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Chodba tvaru kolmého hranola má podstavu tvaru lichobežníka (základne 2 a 1 m, výška 1,5 m) a dĺžku 12 m. Vypočítaj objem vzduchu v nej.",
        "answer": "Sp = (2 + 1) · 1,5 : 2 = 2,25 m². V = 27 m³."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kocka s hranou 6 cm a pravidelný štvorboký hranol s podstavnou hranou 4 cm majú rovnaký objem. Aká je výška hranola?",
        "answer": "216 : 16 = 13,5 cm."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Šesťboký hranol (podstava pravidelný šesťuholník so stranou 10 cm, v = 20 cm) sa ponorí do vody. Vypočítaj objem vytlačenej vody v litroch (presne a približne).",
        "answer": "Sp = 150√3, V = 3 000√3 ≈ 5 196 cm³ ≈ 5,2 l."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Pravidelný štvorboký hranol má povrch 170 cm² a podstavnú hranu 5 cm. Vypočítaj výšku a objem.",
        "answer": "v = 6 cm, V = 150 cm³."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Hranol má podstavu štvorec s hranou a a výšku 2a. Vyjadri V a S pomocou a. Pre ktoré a sú V a S číselne rovnaké?",
        "answer": "V = 2a³, S = 2a² + 4a · 2a = 10a². V = S pre 2a³ = 10a², a = 5."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Kocka s hranou 10 cm sa rozreže na dva zhodné trojboké hranoly rovinou cez dve protiľahlé hrany. Vypočítaj povrch jedného z nich presne.",
        "answer": "Sp = 50, V = 500. Prepona 10√2. S = 100 + (20 + 10√2) · 10 = 300 + 100√2 ≈ 441,4 cm²."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Drevený hranol (štvorcová podstava 8 cm, výška 20 cm) sa preriezne po dĺžke na dva rovnaké hranoly. O koľko cm² sa zväčší celkový povrch?",
        "answer": "Pribudnú dve nové steny 8 · 20: spolu 320 cm² (ak rez ide cez stred rovnobežne s bočnou stenou)."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Pravidelný trojboký hranol má podstavnú hranu 6 cm. Aká musí byť jeho výška, aby bol obsah plášťa rovnaký ako súčet obsahov obidvoch podstáv?",
        "answer": "Sp = 9√3, dve podstavy 18√3. Plášť 18v = 18√3, v = √3 ≈ 1,73 cm."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Z hranola so štvorcovou podstavou 10 cm a výškou 4 cm vyvŕtame cez stred štvorcovú dieru so stranou 2 cm. Aký je objem a povrch zvyšku?",
        "answer": "V = 400 − 16 = 384 cm³. S = 2(100 − 4) + 4 · 10 · 4 + 4 · 2 · 4 = 192 + 160 + 32 = 384 cm²."
      }
    ]
  }
});
