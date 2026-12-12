MathPlatform.registerModule({
  "id": "3-u03-h052",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 52. hodina: Riešenie úloh",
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
    "subtitle": "Téma 52 · Stereometria metrické úlohy",
    "intro": "Precvičíme ihlan a zrezaný ihlan: výška steny, rezy rovnobežné s podstavou, spätné úlohy.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "riešiť úlohy o ihlane a zrezanom ihlane",
          "využiť podobnosť pri rezoch",
          "dopočítať výšku steny"
        ]
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prehľad: ihlan a zrezaný ihlan",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem</th><th>povrch</th><th>výška steny</th></tr></thead><tbody><tr><td>ihlan (pravid. štvorboký)</td><td>⅓a²v</td><td>a² + 2a·vₛ</td><td>vₛ² = v² + (a/2)²</td></tr><tr><td>zrezaný ihlan</td><td>⅓v(a₁² + a₁a₂ + a₂²)</td><td>a₁² + a₂² + 2(a₁ + a₂)vₛ</td><td>vₛ² = v² + ((a₁ − a₂)/2)²</td></tr></tbody></table></div>"
      },
      {
        "id": "plan",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Plán pri ihlane a zrezanom ihlane",
        "html": "<ol class=\"steps\"><li>Nakresli osový rez cez stred protiľahlých strán podstavy: dostaneš trojuholník (ihlan) alebo lichobežník (zrezaný ihlan).</li><li>Nájdi pravouhlý trojuholník s v, polovicou rozdielu hrán a vₛ.</li><li>Dosaď do V a S.</li><li>Skontroluj: V ihlana je menší ako V hranola s rovnakou podstavou a výškou.</li></ol><div class=\"warning\"><strong>Pozor:</strong> Neplieť v (kolmá výška) s vₛ (výška steny po povrchu).</div>"
      },
      {
        "id": "podobnost",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Podobnosť pri rezoch",
        "html": "<p>Rez ihlana rovnobežný s podstavou dáva menší ihlan s koeficientom <em>k</em>: hrany ×<em>k</em>, plocha ×<em>k</em>², objem ×<em>k</em>³.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Ihlan a = 12, v = 18; vrch s v = 6 má k = 1/3, a = 4, V = 32 (celý 864). Zrezaný ihlan má V = 832.</p></div>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Výška steny",
        "prompt": "Pravidelný štvorboký ihlan: a = 16, v = 15 cm. Aká je výška steny vₛ v cm?",
        "validate": "exact",
        "answer": 17,
        "success": "√(225 + 64) = 17.",
        "hint": "Odvesna je a/2 = 8.",
        "reveal": "Správny výsledok je 17. √(225 + 64) = 17."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem",
        "prompt": "Pravidelný štvorboký ihlan a = 9, v = 6 cm. Objem v cm³?",
        "validate": "exact",
        "answer": 162,
        "success": "⅓ · 81 · 6 = 162.",
        "hint": "V = ⅓a²v.",
        "reveal": "Správny výsledok je 162. ⅓ · 81 · 6 = 162."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Pravidelný štvorboký ihlan: a = 10, vₛ = 13. Aký je povrch?",
        "options": [
          "260 cm²",
          "360 cm²",
          "400 cm²"
        ],
        "answer": 1,
        "correct": "S = 100 + 2 · 10 · 13 = 360.",
        "hint": "Podstava plus plášť."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Zrezaný ihlan",
        "prompt": "Z ihlana a = 12, v = 18 odrežeme vrch s v = 6. Objem zrezaného ihlana v cm³?",
        "validate": "exact",
        "answer": 832,
        "success": "864 − 32 = 832.",
        "hint": "Odčítaj vrch.",
        "reveal": "Správny výsledok je 832. 864 − 32 = 832."
      },
      {
        "id": "n-4",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Zrezaný objem",
        "prompt": "a₁ = 10, a₂ = 4, v = 4 cm. Objem v cm³?",
        "validate": "exact",
        "answer": 208,
        "success": "⅓ · 4 · 156 = 208.",
        "hint": "Použi vzorec.",
        "reveal": "Správny výsledok je 208. ⅓ · 4 · 156 = 208."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak zistil, že rez ihlana v polovici výšky dáva vrch s polovičným objemom. Čo je zle?",
        "options": [
          "objem vrchu je 1/4",
          "objem vrchu je 1/3",
          "objem vrchu je 1/8"
        ],
        "answer": 2,
        "correct": "k = 1/2, k³ = 1/8.",
        "hint": "Objem mení s treťou mocninou."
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
            "text": "Pri rezoch rovnobežných s podstavou sú vzniknuté podstavy podobné.",
            "answer": true,
            "why": "Sú to zmenšeniny."
          },
          {
            "text": "Zrezaný ihlan má 6 stien (pravid. štvorboký).",
            "answer": true,
            "why": "2 podstavy a 4 lichobežníky."
          },
          {
            "text": "Výška steny je vždy menšia ako výška ihlana.",
            "answer": false,
            "why": "Je dlhšia."
          },
          {
            "text": "Objem ihlana je tretina objemu hranola s rovnakou podstavou a výškou.",
            "answer": true,
            "why": "Základný vzťah."
          },
          {
            "text": "Ak hrany zmenšíme na polovicu, objem je 1/4.",
            "answer": false,
            "why": "1/8."
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Vyrieš samostatne: Pravidelný štvorboký ihlan a = 12, v = 18. Rovinou vo výške 12 cm nad podstavou ho prerežeme. Vypočítaj objem zrezaného ihlana a plášť.</p>",
        "model": "<strong>KONTROLA:</strong> Vrch má k = 1/3: a₂ = 4, V = 32. Zrezaný ihlan V = 864 − 32 = 832 cm³."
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
            "text": "Ihlan a = 6, v = 4: vₛ, V, S.",
            "answer": "vₛ = 5, V = 48, S = 96."
          },
          {
            "level": "zaklad",
            "text": "Ihlan a = 10, v = 12: vₛ, V, S.",
            "answer": "vₛ = 13, V = 400, S = 360."
          },
          {
            "level": "zaklad",
            "text": "Zrezaný ihlan a₁ = 10, a₂ = 4, v = 4: V, S.",
            "answer": "V = 208, S = 256."
          },
          {
            "level": "zaklad",
            "text": "Ihlan s a = 9 a V = 162. Výška?",
            "answer": "v = 6 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Ihlan a = 12, v = 18 prerežeme vo výške 12 nad podstavou. V zrezaného?",
            "answer": "832 cm³ (celý 864, vrch 32)."
          },
          {
            "level": "rozsirenie",
            "text": "Stan: pravidelný štvorboký ihlan a = 3 m, v = 2 m. Plocha plachty? Objem?",
            "answer": "vₛ = 2,5. Plocha 15 m². V = 6 m³."
          },
          {
            "level": "rozsirenie",
            "text": "Zrezaný ihlan a₁ = 16, a₂ = 6, v = 12. V, S.",
            "answer": "vₛ = 13. V = 1 552. S = 864."
          },
          {
            "level": "rozsirenie",
            "text": "Ihlan a = 8 s V = 64. Výška a vₛ a povrch.",
            "answer": "v = 3, vₛ = 5, S = 64 + 80 = 144."
          },
          {
            "level": "bonus",
            "text": "Pyramída a = 230, v = 147: objem. Koľko % objemu ostane, ak odrežeme vrch s v = 49?",
            "answer": "V = 2 592 100 m³. Vrch k = 1/3, 1/27. Ostane 26/27 ≈ 96,3 %."
          },
          {
            "level": "bonus",
            "text": "Zrezaný ihlan a₁ = 12, a₂ = 6, vₛ = 5. V, S.",
            "answer": "v = 4. V = 336. S = 360."
          },
          {
            "level": "bonus",
            "text": "Pri ktorom k je objem vrchu rovný 1/27 objemu celého ihlana?",
            "answer": "k³ = 1/27, k = 1/3."
          },
          {
            "level": "bonus",
            "text": "Kocka hrany 6: 3 ihlany z jedného vrcholu. Vypočítaj V a S jedného z nich (podstava stena, vrchol v rohu).",
            "answer": "V = ⅓ · 36 · 6 = 72. Povrch: 36 + 2 · 18 + 2 · ½ · 6 · 6√2 = 72 + 36√2 ≈ 122,9 cm²."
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
        "text": "Ihlan a = 6, v = 4: vₛ, V, S.",
        "answer": "vₛ = 5, V = 48, S = 96."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Zrezaný ihlan a₁ = 10, a₂ = 4, v = 4: V.",
        "answer": "V = 208 cm³."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Ihlan a = 9, V = 162: v.",
        "answer": "v = 6 cm."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Ihlan a = 16, v = 15: vₛ, V, S.",
        "answer": "vₛ = 17, V = 1 280, S = 800."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zrezaný ihlan a₁ = 14, a₂ = 6, v = 3: V, S.",
        "answer": "V = 316, S = 432."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Z ihlana a = 12, v = 18 rez vo výške 12: V zrezaného.",
        "answer": "832."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Strecha veže: ihlan a = 5 m, vₛ = 6,5 m. Plocha krytiny?",
        "answer": "Spl = 2 · 5 · 6,5 = 65 m²."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Ihlan a = 10, S = 360. Vypočítaj vₛ, v, V.",
        "answer": "vₛ = 13, v = 12, V = 400."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zrezaný ihlan a₁ = 20, a₂ = 8, v = 8: vₛ, V.",
        "answer": "vₛ = 10, V = 1 664."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Pyramída a = 100, v = 60: V a plášť (vₛ ≈ 78,1).",
        "answer": "V = 200 000 m³, Spl ≈ 15 620 m²."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Pri akom a₂ je V zrezaného ihlana a₁ = 12, v = 6 rovný 504?",
        "answer": "a₂ = 6."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Dokáž, že vrch s koeficientom k má k³ z objemu celého ihlana.",
        "answer": "Obsah podstavy k², výška k, V = ⅓ k² S · k h = k³ V."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Ihlan: a = 6 a všetky hrany 6. v, V, S.",
        "answer": "vₛ = 3√3, v = 3√2, V = 36√2 ≈ 50,9, S = 36 + 36√3 ≈ 98,4."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Zrezaný ihlan: pomer hrán a₂ : a₁ = 1 : 2, výška 6, a₂ = 4. V a vₛ.",
        "answer": "a₁ = 8. V = ⅓ · 6 · (64 + 32 + 16) = 224. vₛ = √(36 + 4) = 2√10."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Ihlan a = 12, v = 18. Vo výške 6 nad podstavou je rez; aký je objem vrchu a zrezaného?",
        "answer": "Vrch má výšku 12, k = 2/3, V = 864 · 8/27 = 256. Zrezaný 608."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Pre aký pomer v : a má pravidelný štvorboký ihlan vₛ = a?",
        "answer": "v² = a² − a²/4, v = a√3/2."
      }
    ]
  }
});
