MathPlatform.registerModule({
  "id": "3-u03-h050",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 50. hodina: Riešenie úloh",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Riešenie úloh“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Riešenie úloh“",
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
    "title": "Riešenie úloh",
    "subtitle": "Téma 50 · Stereometria metrické úlohy",
    "intro": "Precvičíme kužeľ a zrezaný kužeľ v rôznych typoch úloh: rezy rovnobežné s podstavou, podobnosť, spätné úlohy.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "riešiť úlohy o kuželi a zrezanom kuželi",
          "využiť podobnosť pri rezoch",
          "dopočítať chýbajúce rozmery"
        ]
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prehľad: kužeľ a zrezaný kužeľ",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>strana</th><th>objem</th><th>povrch</th></tr></thead><tbody><tr><td>kužeľ</td><td>s² = r² + v²</td><td>⅓πr²v</td><td>πr² + πrs</td></tr><tr><td>zrezaný kužeľ</td><td>s² = v² + (r₁ − r₂)²</td><td>⅓πv(r₁² + r₁r₂ + r₂²)</td><td>πr₁² + πr₂² + π(r₁ + r₂)s</td></tr></tbody></table></div><p>Zrezaný kužeľ sa dá vždy doplniť na kužeľ. Z podobnosti: ak sa výška odrezaného vrchu rovná <em>k</em>-násobku výšky celého kužeľa, jeho objem je <em>k</em>³-násobok.</p>"
      },
      {
        "id": "plan",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Plán riešenia úloh o kuželi",
        "html": "<ol class=\"steps\"><li>Nakresli osový rez: rovnoramenný trojuholník alebo lichobežník.</li><li>Zapíš r, v, s a dopočítaj chýbajúce z Pytagorovej vety.</li><li>Dosaď do vzorca pre V alebo S.</li><li>Over výsledok: V kužeľa musí byť menší ako V valca s tou istou podstavou a výškou.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kornút r = 3, v = 4: s = 5. V = 12π, Spl = 15π. Ak je plášť 30π pri r = 3, s = 10 a v = √91.</p></div>"
      },
      {
        "id": "podobnost",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Podobnosť pri rezoch rovnobežných s podstavou",
        "html": "<p>Rez rovnobežný s podstavou vytvára menší kužeľ podobný celému. Ak pomer výšok je <em>k</em>, tak polomery majú pomer <em>k</em>, plášte <em>k</em>² a objemy <em>k</em>³.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kužeľ r = 6, v = 8, rez v polovici výšky (k = ½): r = 3, V = 12π, čo je 1/8 z 96π. Zrezaný kužeľ má teda 7/8 objemu, t. j. 84π.</p></div>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Strana kužeľa",
        "prompt": "Kužeľ má r = 8 cm a v = 15 cm. Aká je jeho strana s v cm?",
        "validate": "exact",
        "answer": 17,
        "success": "√(64 + 225) = 17.",
        "hint": "Pytagorova veta.",
        "reveal": "Správny výsledok je 17. √(64 + 225) = 17."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Podobnosť",
        "prompt": "Kužeľ má V = 96π cm³. Rovinou rovnobežnou s podstavou v polovici výšky odrežeme vrch. Aký je objem vrchu v násobkoch π?",
        "validate": "exact",
        "answer": 12,
        "success": "96π · (½)³ = 12π.",
        "hint": "Objem sa mení s treťou mocninou koeficientu.",
        "reveal": "Správny výsledok je 12. 96π · (½)³ = 12π."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Kužeľ s r = 3 cm a v = 4 cm má plášť",
        "options": [
          "12π cm²",
          "15π cm²",
          "9π cm²"
        ],
        "answer": 1,
        "correct": "Spl = π · 3 · 5.",
        "hint": "Použi stranu s = 5."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Zrezaný kužeľ",
        "prompt": "Kužeľ r = 6, v = 8 má vrch s v = 4 odrezaný. Objem zrezaného kužeľa je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 84,
        "success": "96π − 12π = 84π.",
        "hint": "Odčítaj vrch.",
        "reveal": "Správny výsledok je 84. 96π − 12π = 84π."
      },
      {
        "id": "n-4",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem z plášťa",
        "prompt": "Kužeľ má plášť 15π cm² a r = 3 cm. Aká je jeho výška v cm?",
        "validate": "exact",
        "answer": 4,
        "success": "s = 5, v = √(25 − 9) = 4.",
        "hint": "Najprv s z plášťa.",
        "reveal": "Správny výsledok je 4. s = 5, v = √(25 − 9) = 4."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak tvrdí: odrežem z kužeľa vrch, ktorý je v polovici výšky, a ostane 1/2 objemu. Čo je zle?",
        "options": [
          "odrezaný vrch má 1/4 objemu, ostane 3/4",
          "odrezaný vrch má 1/2 objemu, ostane polovica",
          "odrezaný vrch má 1/8 objemu, ostane 7/8"
        ],
        "answer": 2,
        "correct": "k = 1/2, k³ = 1/8.",
        "hint": "Objem je tretia mocnina."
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
            "text": "Rez kužeľa rovnobežný s podstavou je kruh.",
            "answer": true,
            "why": "Kruh s menším polomerom."
          },
          {
            "text": "Zrezaný kužeľ vždy doplníme na kužeľ.",
            "answer": true,
            "why": "Pomocou predĺženia plášťa."
          },
          {
            "text": "Strana kužeľa je rovnaká ako jeho výška.",
            "answer": false,
            "why": "s² = r² + v²."
          },
          {
            "text": "Ak sa výška vrchu rovná polovici, jeho objem je polovica.",
            "answer": false,
            "why": "Objem je 1/8."
          },
          {
            "text": "Plášť kužeľa je πrs.",
            "answer": true,
            "why": "Základný vzorec."
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Vyrieš samostatne: Kužeľ s r = 9, v = 12 rozrežeme rovinou rovnobežnou s podstavou vo výške 4 cm od vrcholu (vrch má výšku 4). Vypočítaj objem zrezaného kužeľa.</p>",
        "model": "<strong>KONTROLA:</strong> Celý ⅓π · 81 · 12 = 324π. Vrch k = 1/3, V = 12π. Zrezaný 312π cm³."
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
            "text": "Vypočítaj V, S kužeľa: r = 6, v = 8.",
            "answer": "s = 10. V = 96π cm³. S = 36π + 60π = 96π cm²."
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj V zrezaného kužeľa: r₁ = 5, r₂ = 3, v = 3 cm.",
            "answer": "V = ⅓π · 3 · 49 = 49π cm³."
          },
          {
            "level": "zaklad",
            "text": "Kužeľ má r = 4 cm a s = 5 cm. Aká je jeho výška a objem?",
            "answer": "v = 3 cm, V = 16π cm³."
          },
          {
            "level": "zaklad",
            "text": "Kužeľ má V = 36π cm³ a r = 3 cm. Aká je výška?",
            "answer": "v = 108 : 9 = 12 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Kužeľ r = 9, v = 12. Vrch s výškou 4 cm odrežeme. Vypočítaj objem zrezaného kužeľa.",
            "answer": "Vrch 12π, celý 324π, zrezaný 312π cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Vedro tvaru zrezaného kužeľa (r₁ = 15, r₂ = 12, v = 4 cm). Koľko litrov?",
            "answer": "V = 732π ≈ 2,3 l."
          },
          {
            "level": "rozsirenie",
            "text": "Plášť kužeľa s r = 5 cm je 65π cm². Vypočítaj v a V.",
            "answer": "s = 13, v = 12, V = 100π cm³."
          },
          {
            "level": "rozsirenie",
            "text": "Kužeľ má V = 300π cm³ a v = 9 cm. Vypočítaj r a plášť.",
            "answer": "r² = 100, r = 10. s = √181 ≈ 13,45. Plášť 10π · √181 ≈ 422,6 cm²."
          },
          {
            "level": "bonus",
            "text": "Kužeľ r = 6, v = 8 prerežeme rovinou tak, aby mali vrch a zrezaný kužeľ rovnaký objem. Aká je výška vrchu?",
            "answer": "k³ = 1/2, výška vrchu 8 · ∛0,5 ≈ 6,35 cm."
          },
          {
            "level": "bonus",
            "text": "Zrezaný kužeľ r₁ = 6, r₂ = 3, v = 4. Aký je polomer rezu v polovici výšky a aký objem má horná polovica?",
            "answer": "r = 4,5. Horná polovica: r₁ = 4,5, r₂ = 3, v = 2: V = ⅓π · 2 · (20,25 + 13,5 + 9) = 28,5π cm³."
          },
          {
            "level": "bonus",
            "text": "Zmenšíme kužeľ s koeficientom 1/3. Ako sa zmení plášť a objem? Pôvodný r = 9, v = 12.",
            "answer": "Plášť 1/9, objem 1/27. Pôvodný plášť π · 9 · 15 = 135π, nový 15π. Objem 324π → 12π."
          },
          {
            "level": "bonus",
            "text": "Pravouhlý lichobežník so základňami 7 a 4 a výškou 4 sa otáča okolo kolmého ramena. Vypočítaj objem a povrch vzniknutého zrezaného kužeľa.",
            "answer": "r₁ = 7, r₂ = 4, v = 4, s = 5. V = 124π, S = 120π cm²."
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
        "text": "Vypočítaj V a S kužeľa: r = 5, v = 12.",
        "answer": "s = 13. V = 100π, S = 90π."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj V zrezaného kužeľa: r₁ = 5, r₂ = 3, v = 3.",
        "answer": "V = 49π cm³."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Kužeľ r = 3, v = 4: aký je plášť?",
        "answer": "Spl = 15π cm²."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kužeľ r = 12, v = 16. Vrch s výškou 4 odrežeme. Vypočítaj V zrezaného.",
        "answer": "k = 1/4 (vrchol-výška). Celý ⅓π · 144 · 16 = 768π. Vrch 12π. Zrezaný 756π."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kužeľ má V = 100π, r = 5. Vypočítaj v, s a S.",
        "answer": "v = 12, s = 13, S = 90π."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Stan tvaru kužeľa má priemer 4 m a výšku 3 m. Koľko m² plachty treba (bez podlahy)? Aký je objem?",
        "answer": "s = √13 ≈ 3,61. Plášť 2π√13 ≈ 22,7 m². V = 4π ≈ 12,6 m³."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zrezaný kužeľ r₁ = 12, r₂ = 4, v = 6. Vypočítaj V a S.",
        "answer": "s = 10. V = 416π. S = 320π."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Z kužeľa r = 6 a v = 8 sa odreže vrch s k = 1/2. Aký % objemu ostane?",
        "answer": "7/8 = 87,5 %."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Kornút (kužeľ r = 3, v = 8) a pohár valcový (r = 3, v = 8). Koľko kornútov zmrzliny zaplní pohár?",
        "answer": "3 kornúty."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Pre aký polomer má kužeľ s v = 6 objem 72π?",
        "answer": "r² = 36, r = 6."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Kužeľ je rozdelený dvoma rezmi rovnobežnými s podstavou na 3 časti s výškami zhora 4, 4, 4 (celkom 12). Aké sú pomery objemov?",
        "answer": "k = 1/3 a 2/3. Objemy 1, 8, 27 (diely z celku). Časti: 1 : 7 : 19."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Zrezaný kužeľ r₁ = 8, r₂ = 5, v = 6 doplň na kužeľ a vypočítaj V rozdielom.",
        "answer": "x : (x + 6) = 5 : 8, x = 10. V = 774π/3 = 258π."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Pravouhlý trojuholník 6, 8, 10 rotuje okolo odvesny 6. Vznikne kužeľ. Aký je objem? Ak ho potom prerežeme rovinou v polovici výšky rovnobežne s podstavou, aký je objem zrezaného?",
        "answer": "r = 8, v = 6: V = 128π. Zrezaný 7/8 · 128π = 112π."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Kužeľ s r = 6, s = 10: plášť sa rozvinie na výseč. Aký je jej uhol? Aký je polomer kužeľa, ak by uhol bol 240° pri s = 10?",
        "answer": "α = 360 · 6/10 = 216°. Pre 240°: r = 10 · 240/360 = 20/3."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Dva kužele majú rovnaký plášť a v jednom je r = 3, s = 10; v druhom r = 5. Aké je s druhého?",
        "answer": "Plášť 30π, s = 6. (r = 5, s = 6 → v = √11.)"
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Pre zrezaný kužeľ s r₁ = 2r₂ nájdi V v tvare funkcie r₂ a v.",
        "answer": "V = ⅓πv(4r₂² + 2r₂² + r₂²) = 7/3 · π r₂² v."
      }
    ]
  }
});
