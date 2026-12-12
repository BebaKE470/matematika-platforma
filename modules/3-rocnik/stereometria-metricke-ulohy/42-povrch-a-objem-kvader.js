MathPlatform.registerModule({
  "id": "3-u03-h042",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 42. hodina: Povrch a objem - kváder",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem - kváder“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem - kváder“",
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
    "title": "Povrch a objem - kváder",
    "subtitle": "Téma 42 · Stereometria metrické úlohy",
    "intro": "Odvodíme povrch a objem kvádra, telesovú uhlopriečku a naučíme sa riešiť úlohy o nádržiach a bazénoch.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z kocky vieš: povrch je súčet obsahov všetkých stien a objem vypočítame ako súčin troch rozmerov. Obdĺžnik s rozmermi <em>a</em>, <em>b</em> má obsah <em>a</em> · <em>b</em>.</p><p>Kváder je ako kocka, len jeho tri rozmery môžu byť rôzne.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vypočítať povrch a objem kvádra",
          "určiť chýbajúci rozmer",
          "vypočítať telesovú uhlopriečku",
          "riešiť slovné úlohy o nádobách a litroch"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Kváder má tri rozmery",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 280 184\" role=\"img\" aria-label=\"Kváder\" style=\"max-width:280px\"><line x1=\"30\" y1=\"150\" x2=\"100\" y2=\"111.5\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"100\" y1=\"111.5\" x2=\"100\" y2=\"21.5\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"100\" y1=\"111.5\" x2=\"250\" y2=\"111.5\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><rect x=\"30\" y=\"60\" width=\"150\" height=\"90\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><line x1=\"30\" y1=\"60\" x2=\"100\" y2=\"21.5\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"180\" y1=\"60\" x2=\"250\" y2=\"21.5\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"100\" y1=\"21.5\" x2=\"250\" y2=\"21.5\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"180\" y1=\"150\" x2=\"250\" y2=\"111.5\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><line x1=\"250\" y1=\"21.5\" x2=\"250\" y2=\"111.5\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" /><text x=\"100\" y=\"172\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >a</text><text x=\"223\" y=\"152.75\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >b</text><text x=\"10\" y=\"111\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >c</text></svg></div><p>Kváder má <strong>6 obdĺžnikových stien</strong>, ktoré sú po dvoch zhodné: dve s rozmermi <em>a</em> × <em>b</em> (podstavy), dve <em>a</em> × <em>c</em> a dve <em>b</em> × <em>c</em>. Má 12 hrán (štyri a štyri b a štyri c) a 8 vrcholov.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Povrch a objem kvádra",
        "html": "<p>Povrch je súčet obsahov šiestich stien. Zhodné dvojice spočítame naraz:</p><div class=\"formula\">S = 2(ab + ac + bc)<span class=\"formula-note\">V = a · b · c</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kváder 5 × 3 × 4 cm:</p><p>S = 2 · (5·3 + 5·4 + 3·4) = 2 · (15 + 20 + 12) = 94 cm²</p><p>V = 5 · 3 · 4 = 60 cm³</p></div><p>Objem si vieš predstaviť aj ako <strong>vrstvy</strong>: podstava <em>a</em> · <em>b</em> je obsah jednej vrstvy a vrstiev je <em>c</em>.</p>",
        "remember": "Povrch kvádra S = 2(ab + ac + bc), objem V = abc."
      },
      {
        "id": "uhlop",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Telesová uhlopriečka kvádra",
        "html": "<p>Najprv stenová uhlopriečka podstavy: <em>u</em>₁² = <em>a</em>² + <em>b</em>². Potom pravouhlý trojuholník s odvesnami <em>u</em>₁ a <em>c</em>:</p><div class=\"formula\">u = √(a² + b² + c²)</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kváder 2 × 3 × 6 cm: u = √(4 + 9 + 36) = √49 = 7 cm.</p></div><p>Telesová uhlopriečka je zároveň najdlhšia úsečka, ktorá sa zmestí do kvádra (napríklad do miestnosti).</p>"
      },
      {
        "id": "spat",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Hľadáme chýbajúci rozmer",
        "html": "<p>Z objemu: <em>c</em> = <em>V</em> : (<em>a</em> · <em>b</em>).</p><p>Z povrchu: <em>S</em> : 2 = <em>ab</em> + (<em>a</em> + <em>b</em>)<em>c</em>, odtiaľ <em>c</em> = (<em>S</em> : 2 − <em>ab</em>) : (<em>a</em> + <em>b</em>).</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 4, b = 5, S = 94: S : 2 = 47, 47 − 20 = 27 = 9c, teda c = 3 cm.</p></div>"
      },
      {
        "id": "prax",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Nádrže, bazény a výška hladiny",
        "html": "<p>V praxi sa kváder často používa ako nádoba. Objem v dm³ je zároveň objem v litroch.</p><ol class=\"steps\"><li>Prepočítaj rozmery na rovnakú jednotku (najlepšie dm).</li><li>Vypočítaj objem V = a · b · c, v dm³ je to počet litrov.</li><li>Výška hladiny pre objem vody V: h = V : (a · b).</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Nádrž 20 dm × 15 dm × 10 dm: V = 3 000 dm³ = 3 000 l. Keď nalejeme 1 200 l, hladina sa dostane do výšky 1 200 : (20 · 15) = 4 dm.</p></div><div class=\"warning\"><strong>Pozor:</strong> Pri litroch prepočítaj všetko na dm. Ak mieša m a cm, výsledok bude zle.</div>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem kvádra",
        "prompt": "Kváder má rozmery 3 cm, 4 cm a 5 cm. Aký je jeho objem v cm³?",
        "validate": "exact",
        "answer": 60,
        "success": "V = 3 · 4 · 5 = 60 cm³.",
        "hint": "Vynásob všetky tri rozmery.",
        "reveal": "Správny výsledok je 60. V = 3 · 4 · 5 = 60 cm³."
      },
      {
        "id": "q-s",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Kváder má rozmery 2 cm, 3 cm a 4 cm. Aký je jeho povrch?",
        "options": [
          "24 cm²",
          "52 cm²",
          "26 cm²"
        ],
        "answer": 1,
        "correct": "S = 2(6 + 8 + 12) = 52 cm².",
        "hint": "Spočítaj tri rôzne dvojice stien a vynásob dvoma."
      },
      {
        "id": "n-c",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Chýbajúci rozmer",
        "prompt": "Kváder má objem 120 cm³ a podstavu 5 cm × 4 cm. Aká je jeho výška v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "c = 120 : 20 = 6 cm.",
        "hint": "Objem vydeľ obsahom podstavy.",
        "reveal": "Správny výsledok je 6. c = 120 : 20 = 6 cm."
      },
      {
        "id": "n-u",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Telesová uhlopriečka",
        "prompt": "Kváder má rozmery 2 cm, 3 cm, 6 cm. Aká je dĺžka jeho telesovej uhlopriečky v cm?",
        "validate": "exact",
        "answer": 7,
        "success": "√(4 + 9 + 36) = √49 = 7.",
        "hint": "Použi u = √(a² + b² + c²).",
        "reveal": "Správny výsledok je 7. √(4 + 9 + 36) = √49 = 7."
      },
      {
        "id": "n-l",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Akvárium",
        "prompt": "Akvárium má rozmery 60 cm × 40 cm × 30 cm. Koľko litrov vody sa doň zmestí?",
        "validate": "exact",
        "answer": 72,
        "success": "60 · 40 · 30 = 72 000 cm³ = 72 l.",
        "hint": "Objem v cm³ vydeľ 1 000.",
        "reveal": "Správny výsledok je 72. 60 · 40 · 30 = 72 000 cm³ = 72 l."
      },
      {
        "id": "n-h",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška hladiny",
        "prompt": "Bazén má dno 8 m × 5 m. Nalejeme doň 80 m³ vody. Do akej výšky v m siaha hladina?",
        "validate": "exact",
        "answer": 2,
        "success": "h = 80 : 40 = 2 m.",
        "hint": "Objem vydeľ obsahom dna.",
        "reveal": "Správny výsledok je 2. h = 80 : 40 = 2 m."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta povrch kvádra 3 × 4 × 5 cm takto: 3·4 + 3·5 + 4·5 = 47 cm². Čo urobil zle?",
        "options": [
          "použil objem namiesto povrchu",
          "nemá spočítať všetky steny",
          "zabudol vynásobiť súčet dvoma"
        ],
        "answer": 2,
        "correct": "Správne je S = 2 · 47 = 94 cm².",
        "hint": "Každá stena kvádra sa vyskytuje dvakrát."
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
            "text": "Kváder má 12 hrán.",
            "answer": true,
            "why": "Po štyri hrany každého z troch rozmerov."
          },
          {
            "text": "Kváder s rozmermi 2, 3, 4 má objem 9 cm³.",
            "answer": false,
            "why": "2 · 3 · 4 = 24 cm³."
          },
          {
            "text": "Ak každý rozmer zdvojnásobíme, objem sa zväčší 8-krát.",
            "answer": true,
            "why": "2 · 2 · 2 = 8."
          },
          {
            "text": "Telesová uhlopriečka kvádra je a + b + c.",
            "answer": false,
            "why": "Je √(a² + b² + c²)."
          },
          {
            "text": "1 m³ je 1 000 litrov.",
            "answer": true,
            "why": "1 m³ = 1 000 dm³ = 1 000 l."
          },
          {
            "text": "Povrch kvádra 2 × 3 × 4 je rovnaký ako povrch kvádra 4 × 3 × 2.",
            "answer": true,
            "why": "Pri násobení nezáleží na poradí rozmerov."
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
          "22 cm²",
          "32 cm²",
          "52 cm²",
          "94 cm²",
          "160 cm²"
        ],
        "items": [
          {
            "text": "1 × 2 × 3",
            "answer": "22 cm²"
          },
          {
            "text": "2 × 2 × 3",
            "answer": "32 cm²"
          },
          {
            "text": "2 × 3 × 4",
            "answer": "52 cm²"
          },
          {
            "text": "3 × 4 × 5",
            "answer": "94 cm²"
          },
          {
            "text": "2 × 5 × 10",
            "answer": "160 cm²"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Nakresli sieť kvádra 3 × 2 × 1 cm, označ rozmery a vypočítaj povrch ako súčet obsahov všetkých šiestich obdĺžnikov. Porovnaj so vzorcom.</p>",
        "model": "<strong>KONTROLA:</strong> Dve steny 3 × 2 = 6, dve 3 × 1 = 3, dve 2 × 1 = 2. Súčet 2(6 + 3 + 2) = 22 cm². V = 6 cm³."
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
            "text": "Vypočítaj objem a povrch kvádra s rozmermi a) 6, 4, 3 cm b) 10, 2, 5 cm c) 8, 8, 1 cm.",
            "answer": "a) V = 72, S = 108<br>b) V = 100, S = 160<br>c) V = 64, S = 160"
          },
          {
            "level": "zaklad",
            "text": "Chýbajúci rozmer: a) a = 4, b = 5, V = 100 b) a = 2, b = 3, V = 48 c) a = b = 10, V = 1 000. Vypočítaj c.",
            "answer": "a) 5 cm<br>b) 8 cm<br>c) 10 cm"
          },
          {
            "level": "zaklad",
            "text": "Krabica má rozmery 30 cm × 20 cm × 10 cm. Koľko litrov sa do nej zmestí?",
            "answer": "6 000 cm³ = 6 l."
          },
          {
            "level": "zaklad",
            "text": "Preveď na litre: a) 2 m × 1 m × 50 cm (v m³) b) 80 cm × 50 cm × 40 cm.",
            "answer": "a) 1 m³ = 1 000 l<br>b) 160 000 cm³ = 160 l"
          },
          {
            "level": "rozsirenie",
            "text": "Krabica bez veka má rozmery 40 × 30 × 20 cm. Koľko cm² kartónu treba a koľko litrov sa do nej zmestí?",
            "answer": "Celý povrch 2(1200 + 800 + 600) = 5 200, bez veka (40 · 30 = 1 200) je 4 000 cm². V = 24 000 cm³ = 24 l."
          },
          {
            "level": "rozsirenie",
            "text": "Kváder s rozmermi a = 4, b = 5 má povrch 94 cm². Vypočítaj c a objem.",
            "answer": "S : 2 = 47, 47 − 20 = 9c, c = 3 cm, V = 60 cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Bazén má rozmery 12 m × 5 m × 2 m. Koľko litrov sa doň zmestí? Koľko, ak ho naplníme do výšky 1,5 m? Ako dlho trvá napúšťanie 90 000 l pri prítoku 300 l za minútu?",
            "answer": "120 m³ = 120 000 l. Do 1,5 m: 12 · 5 · 1,5 = 90 m³ = 90 000 l. Čas 90 000 : 300 = 300 min = 5 hodín."
          },
          {
            "level": "rozsirenie",
            "text": "Vypočítaj telesové uhlopriečky kvádrov: a) 1, 4, 8 b) 2, 6, 9 c) 4, 4, 7.",
            "answer": "a) √81 = 9<br>b) √121 = 11<br>c) √81 = 9"
          },
          {
            "level": "bonus",
            "text": "Rozmery kvádra sú v pomere 1 : 2 : 3 a jeho objem je 48 cm³. Vypočítaj rozmery a povrch.",
            "answer": "x · 2x · 3x = 6x³ = 48, x = 2. Rozmery 2, 4, 6 cm. S = 2(8 + 12 + 24) = 88 cm²."
          },
          {
            "level": "bonus",
            "text": "Kváder má podstavu 6 × 8 cm a telesovú uhlopriečku 26 cm. Vypočítaj výšku, objem a povrch.",
            "answer": "36 + 64 + c² = 676, c² = 576, c = 24 cm. V = 1 152 cm³, S = 2(48 + 144 + 192) = 768 cm²."
          },
          {
            "level": "bonus",
            "text": "Z kvádra s objemom 64 cm³ môžeme vyrobiť rôzne kvádre. Porovnaj povrch kocky 4 × 4 × 4 s kvádrami 2 × 4 × 8 a 1 × 8 × 8. Ktorý má najmenší povrch?",
            "answer": "Kocka 96 cm², kváder 2 × 4 × 8: 112 cm², kváder 1 × 8 × 8: 160 cm². Najmenší povrch má kocka."
          },
          {
            "level": "bonus",
            "text": "Aká je najdlhšia tyč, ktorá sa zmestí do miestnosti 3 m × 4 m × 12 m?",
            "answer": "Telesová uhlopriečka √(9 + 16 + 144) = √169 = 13 m."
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
        "text": "Doplň objem a povrch kvádra s rozmermi a) 2, 3, 4 b) 5, 5, 2 c) 6, 3, 1 (v cm).",
        "answer": "a) V = 24, S = 52<br>b) V = 50, S = 90<br>c) V = 18, S = 54"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj chýbajúci rozmer: a) a = 4, b = 5, V = 100 b) a = 2, b = 3, V = 48 c) a = 10, b = 10, V = 1 000.",
        "answer": "a) 5 cm<br>b) 8 cm<br>c) 10 cm"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Akvárium má vnútorné rozmery 60 cm × 30 cm × 40 cm. Koľko litrov vody sa do neho zmestí?",
        "answer": "72 000 cm³ = 72 l."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj tretí rozmer kvádra a objem: a) a = 3, b = 4, S = 94 b) a = 2, b = 5, S = 76.",
        "answer": "a) 7c = 47 − 12 = 35, c = 5 cm, V = 60 cm³<br>b) S : 2 = 38, 38 − 10 = 28 = 7c, c = 4 cm, V = 40 cm³"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Nádrž má dno 2 m × 1,5 m a výšku 1 m. Do akej výšky (v cm) siaha hladina, ak do nej nalejeme 1 800 litrov?",
        "answer": "1 800 dm³ : (20 dm · 15 dm) = 6 dm = 60 cm."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj telesovú uhlopriečku kvádra: a) 1, 4, 8 b) 2, 6, 9 c) 6, 6, 7.",
        "answer": "a) 9 cm<br>b) 11 cm<br>c) 11 cm"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Miestnosť má rozmery 5 m × 4 m × 2,5 m. Koľko m² treba vymaľovať (strop a steny, bez podlahy), ak okná a dvere majú spolu 5 m²? Koľko litrov farby treba, ak 1 l vystačí na 8 m²?",
        "answer": "Strop 20 m², steny 2(5 + 4) · 2,5 = 45 m². Spolu 65 − 5 = 60 m². Farba 60 : 8 = 7,5 l."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Tehla má rozmery 20 × 10 × 5 cm. Vypočítaj objem, povrch a hmotnosť, ak 1 cm³ tehly má hmotnosť 1,8 g.",
        "answer": "V = 1 000 cm³, S = 2(200 + 100 + 50) = 700 cm². Hmotnosť 1 800 g = 1,8 kg."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kváder má rozmery 3 × 4 × 6 cm. Všetky rozmery zväčšíme 2-krát. Vypočítaj povrch a objem pred zväčšením aj po ňom. Koľkokrát sa zväčšili?",
        "answer": "Pred: S = 2(12 + 18 + 24) = 108, V = 72. Po (6 × 8 × 12): S = 2(48 + 72 + 96) = 432, V = 576. Povrch 4-krát, objem 8-krát."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Do bazéna 25 m × 10 m sa za 5 hodín naleje 750 m³ vody. Koľko litrov za minútu priteká a do akej výšky bude voda po naplnení?",
        "answer": "750 m³ = 750 000 l, 300 min, prítok 2 500 l/min. Výška 750 : 250 = 3 m."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Rozmery kvádra sú v pomere 1 : 2 : 3 a jeho objem je 48 cm³. Vypočítaj rozmery, povrch a telesovú uhlopriečku.",
        "answer": "x = 2, rozmery 2, 4, 6. S = 88 cm². u = √(4 + 16 + 36) = √56 = 2√14 ≈ 7,48 cm."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Kváder má podstavu 6 × 8 cm a telesovú uhlopriečku 26 cm. Vypočítaj jeho výšku, objem a povrch.",
        "answer": "c² = 676 − 100 = 576, c = 24 cm. V = 1 152 cm³, S = 2(48 + 144 + 192) = 768 cm²."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Z kvádra 8 × 6 × 4 cm vyrežeme čo najviac kociek s hranou 2 cm. Koľko ich je a koľkokrát väčší je súčet ich povrchov ako povrch kvádra?",
        "answer": "Kociek 4 · 3 · 2 = 24. Povrch jednej 24, spolu 576. Povrch kvádra 2(48 + 32 + 24) = 208. Pomer 576 : 208 = 36 : 13 ≈ 2,77."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Vo vani s dnom 150 cm × 60 cm je voda do výšky 37,5 cm. Ponoríme do nej kváder 30 × 20 × 10 cm. O koľko cm stúpne hladina?",
        "answer": "Objem kvádra 6 000 cm³, dno 9 000 cm², hladina stúpne o 6 000 : 9 000 = 2/3 cm ≈ 0,67 cm. Voda ho úplne prikryje (37,5 > 30)."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 6,
        "text": "Porovnaj povrch kvádrov s objemom 36 cm³: 1 × 6 × 6, 2 × 3 × 6 a 3 × 3 × 4. Ktorý má najmenší povrch?",
        "answer": "1 × 6 × 6: 2(6 + 6 + 36) = 96. 2 × 3 × 6: 2(6 + 12 + 18) = 72. 3 × 3 × 4: 2(9 + 12 + 12) = 66. Najmenší povrch má kváder 3 × 3 × 4."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 5,
        "text": "Kváder má povrch 22 cm² a rozmery sú navzájom rôzne celé čísla. Nájdi rozmery.",
        "answer": "ab + ac + bc = 11. Pre 1, 2, 3: 2 + 3 + 6 = 11. Rozmery 1, 2 a 3 cm, objem 6 cm³."
      }
    ]
  }
});
