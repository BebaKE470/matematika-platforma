MathPlatform.registerModule({
  "id": "3-u03-h056",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 56. hodina: Kontrolná písomná práca",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Kontrolná písomná práca“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Kontrolná písomná práca“",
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
      "Online písomku (hodnotenie postupu po krokoch) nájdeš ako 3-u03-h056b a prípravu na ňu ako 3-u03-h056p. Táto previerka slúži na opakovanie s okamžitou spätnou väzbou. Zbierka a pracovný list (základ/rozšírenie/bonus) sa dajú zadať aj ako domáca úloha.",
      "Modul možno použiť celý približne 15 minút alebo vybrať jeho časť.",
      "Mobil nenahrádza ručné počítanie, náčrt, presný zápis ani argumentáciu."
    ]
  },
  "student": {
    "title": "Kontrolná písomná práca",
    "subtitle": "Téma 56 · Stereometria metrické úlohy",
    "intro": "Zopakujeme celý celok Stereometria a precvičíme ho na zmesi úloh pred písomkou.",
    "estimatedTime": "25–35 min digitálne",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "zopakovať vzorce pre objem a povrch všetkých telies",
          "pracovať so stranou kužeľa a výškou steny ihlana",
          "riešiť slovné úlohy s litrami a zmenou rozmerov"
        ]
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "ZHRNUTIE",
        "title": "Prehľad celku Stereometria",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem</th><th>povrch</th></tr></thead><tbody><tr><td>kocka</td><td>a³</td><td>6a²</td></tr><tr><td>kváder</td><td>abc</td><td>2(ab + ac + bc)</td></tr><tr><td>hranol</td><td>Sp · v</td><td>2Sp + o · v</td></tr><tr><td>valec</td><td>πr²v</td><td>2πr(r + v)</td></tr><tr><td>kužeľ</td><td>⅓πr²v</td><td>πr² + πrs , s² = r² + v²</td></tr><tr><td>ihlan</td><td>⅓Sp · v</td><td>Sp + Spl , vₛ² = v² + (a/2)²</td></tr><tr><td>zrezaný kužeľ</td><td>⅓πv(r₁² + r₁r₂ + r₂²)</td><td>π(r₁² + r₂²) + π(r₁ + r₂)s</td></tr><tr><td>zrezaný ihlan</td><td>⅓v(a₁² + a₁a₂ + a₂²)</td><td>a₁² + a₂² + 2(a₁ + a₂)vₛ</td></tr><tr><td>guľa</td><td>4/3 πr³</td><td>4πr²</td></tr></tbody></table></div><p>Na písomke zapisuj pri π iba koeficient (36π → 36). Jednotky: cm² pre povrch, cm³ pre objem, 1 l = 1 dm³.</p>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kocka",
        "prompt": "Kocka má objem 125 cm³. Aký je jej povrch v cm²?",
        "validate": "exact",
        "answer": 150,
        "success": "a = 5, S = 6 · 25 = 150.",
        "hint": "Najprv hrana.",
        "reveal": "Správny výsledok je 150. a = 5, S = 6 · 25 = 150."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kváder",
        "prompt": "Kváder 2 × 6 × 9 cm: aká je telesová uhlopriečka v cm?",
        "validate": "exact",
        "answer": 11,
        "success": "√(4 + 36 + 81) = 11.",
        "hint": "u = √(a² + b² + c²).",
        "reveal": "Správny výsledok je 11. √(4 + 36 + 81) = 11."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Valec",
        "prompt": "Valec r = 6, v = 4: objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 144,
        "success": "36 · 4 = 144.",
        "hint": "V = πr²v.",
        "reveal": "Správny výsledok je 144. 36 · 4 = 144."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Kužeľ má r = 8 cm a v = 6 cm. Aký je jeho povrch?",
        "options": [
          "80π cm²",
          "144π cm²",
          "160π cm²"
        ],
        "answer": 1,
        "correct": "s = 10, S = 64π + 80π = 144π.",
        "hint": "Použi stranu s."
      },
      {
        "id": "n-4",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Ihlan",
        "prompt": "Pravidelný štvorboký ihlan a = 16, v = 15: aký je objem v cm³?",
        "validate": "exact",
        "answer": 1280,
        "success": "⅓ · 256 · 15 = 1 280.",
        "hint": "V = ⅓a²v.",
        "reveal": "Správny výsledok je 1280. ⅓ · 256 · 15 = 1 280."
      },
      {
        "id": "n-5",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Zrezaný kužeľ",
        "prompt": "Zrezaný kužeľ r₁ = 12, r₂ = 4, v = 6: objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 416,
        "success": "⅓ · 6 · 208 = 416.",
        "hint": "V = ⅓πv(r₁² + r₁r₂ + r₂²).",
        "reveal": "Správny výsledok je 416. ⅓ · 6 · 208 = 416."
      },
      {
        "id": "n-6",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Guľa",
        "prompt": "Guľa má objem 288π cm³. Aký je jej polomer v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "r³ = 216.",
        "hint": "V = 4/3 πr³.",
        "reveal": "Správny výsledok je 6. r³ = 216."
      },
      {
        "id": "n-7",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Litre",
        "prompt": "Nádrž 3 m × 1 m × 1,2 m: koľko litrov sa do nej zmestí?",
        "validate": "exact",
        "answer": 3600,
        "success": "3,6 m³ = 3 600 l.",
        "hint": "1 m³ = 1 000 l.",
        "reveal": "Správny výsledok je 3600. 3,6 m³ = 3 600 l."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta objem ihlana a = 6, v = 4, vₛ = 5 ako ⅓ · 36 · 5. Čo je zle?",
        "options": [
          "zabudol deliť objem tromi",
          "mal počítať povrch, nie objem",
          "dosadil vₛ namiesto v"
        ],
        "answer": 2,
        "correct": "V = ⅓ · 36 · 4 = 48.",
        "hint": "Do objemu patrí kolmá výška."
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
            "why": "Platí."
          },
          {
            "text": "Ak polomer gule zdvojnásobíme, povrch sa zväčší 2-krát.",
            "answer": false,
            "why": "Zväčší sa 4-krát."
          },
          {
            "text": "Plášť kužeľa je πrs.",
            "answer": true,
            "why": "Platí."
          },
          {
            "text": "1 liter = 1 cm³.",
            "answer": false,
            "why": "1 liter = 1 000 cm³."
          },
          {
            "text": "Pri pretavení sa objem zachová.",
            "answer": true,
            "why": "Platí."
          }
        ]
      },
      {
        "id": "m-1",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "výpočet",
        "title": "Priraď objem",
        "labels": [
          "12π",
          "36π",
          "96π",
          "100π",
          "288π"
        ],
        "items": [
          {
            "text": "kužeľ r = 3, v = 4",
            "answer": "12π"
          },
          {
            "text": "guľa r = 3",
            "answer": "36π"
          },
          {
            "text": "kužeľ r = 6, v = 8",
            "answer": "96π"
          },
          {
            "text": "valec r = 5, v = 4",
            "answer": "100π"
          },
          {
            "text": "guľa r = 6",
            "answer": "288π"
          }
        ]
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
            "text": "Kocka a = 7: V, S, u.",
            "answer": "V = 343, S = 294, u = 7√3 ≈ 12,1."
          },
          {
            "level": "zaklad",
            "text": "Valec r = 3, v = 5: V, S.",
            "answer": "V = 45π, S = 48π."
          },
          {
            "level": "zaklad",
            "text": "Kužeľ r = 5, v = 12: s, V, S.",
            "answer": "s = 13, V = 100π, S = 90π."
          },
          {
            "level": "zaklad",
            "text": "Guľa r = 3: V, S.",
            "answer": "V = 36π, S = 36π."
          },
          {
            "level": "rozsirenie",
            "text": "Pravidelný štvorboký ihlan a = 10, v = 12: vₛ, V, S.",
            "answer": "vₛ = 13, V = 400, S = 360."
          },
          {
            "level": "rozsirenie",
            "text": "Zrezaný kužeľ r₁ = 7, r₂ = 4, v = 4: s, V, S.",
            "answer": "s = 5, V = 124π, S = 120π."
          },
          {
            "level": "rozsirenie",
            "text": "Zrezaný ihlan a₁ = 10, a₂ = 4, v = 4: vₛ, V, S.",
            "answer": "vₛ = 5, V = 208, S = 256."
          },
          {
            "level": "rozsirenie",
            "text": "Bazén 8 × 5 × 2 m, voda 50 000 l: výška hladiny?",
            "answer": "50 m³ : 40 m² = 1,25 m = 125 cm."
          },
          {
            "level": "bonus",
            "text": "Guľa r = 3 je vpísaná do valca. Pomer objemov?",
            "answer": "36π : 54π = 2 : 3."
          },
          {
            "level": "bonus",
            "text": "Kužeľ r = 6, v = 8 prerežeme v polovici výšky. V zrezaného?",
            "answer": "84π."
          },
          {
            "level": "bonus",
            "text": "Kocka a = 10: V vpísanej gule, valca a kužeľa a ich podiely.",
            "answer": "Guľa 500π/3 (52,4 %), valec 250π (78,5 %), kužeľ 250π/3 (26,2 %)."
          },
          {
            "level": "bonus",
            "text": "Guľa r = 6 sa pretaví na 8 gúľ. Aký r? Porovnaj povrchy.",
            "answer": "r = 3. Celkový povrch 288π, pôvodný 144π."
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
        "space": 3,
        "text": "Kocka a = 5 a kváder 2 × 3 × 4: V a S oboch.",
        "answer": "Kocka 125, 150. Kváder 24, 52."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Valec r = 4, v = 6: V a S.",
        "answer": "V = 96π, S = 80π."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Guľa r = 6: V a S.",
        "answer": "V = 288π, S = 144π."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kužeľ r = 9, v = 12: s, V, S.",
        "answer": "s = 15, V = 324π, S = 216π."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Ihlan a = 16, v = 15: vₛ, V, S.",
        "answer": "vₛ = 17, V = 1 280, S = 800."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zrezaný kužeľ r₁ = 12, r₂ = 4, v = 6: V, S.",
        "answer": "V = 416π, S = 320π."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zrezaný ihlan a₁ = 16, a₂ = 6, v = 12: V, S.",
        "answer": "V = 1 552, S = 864."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Hranol: podstava trojuholník 5, 12, 13; v = 10. V, S.",
        "answer": "V = 300, S = 360."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Nádrž 3 × 1 × 1,2 m: koľko litrov? Výška hladiny pre 1 500 l?",
        "answer": "3 600 l. 1 500 dm³ : 300 dm² = 5 dm = 50 cm."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Guľa r = 3 sa pretaví na kocku. Hrana kocky (približne)?",
        "answer": "≈ 4,84 cm."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Guľa vpísaná do valca (r = 6): V valca, V gule, pomer.",
        "answer": "432π, 288π, 2 : 3."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Kužeľ r = 6, v = 8 sa preruší v polovici výšky. V zrezaného a plášť zrezaného.",
        "answer": "V = 84π. s zrezaného: 5, plášť π · 9 · 5 = 45π."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Ihlan a = 12, v = 18, rez vo výške 12 nad podstavou. V zrezaného?",
        "answer": "832."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Valec r = 4, v = 10 sa pretaví na kužeľ s r = 4. Výška?",
        "answer": "V = 160π, ⅓π · 16 · v = 160π, v = 30."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Kváder 2 : 3 : 6 s telesovou uhlopriečkou 14: rozmery, V, S.",
        "answer": "4, 6, 12; V = 288, S = 288."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Do kocky a = 10 vpíš guľu. Koľko % kocky je voľné?",
        "answer": "Guľa π/6 ≈ 52,4 %, voľné 47,6 %."
      }
    ]
  }
});
