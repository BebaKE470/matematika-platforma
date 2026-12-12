MathPlatform.registerModule({
  "id": "3-u03-h055",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 55. hodina: Opakovanie",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Opakovanie“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Opakovanie“",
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
    "title": "Opakovanie",
    "subtitle": "Téma 55 · Stereometria metrické úlohy",
    "intro": "Zopakujeme celý celok Stereometria – metrické úlohy: všetky telesá, vzorce, typické chyby a zmenu rozmerov.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vedieť vzorce pre V a S všetkých telies",
          "rozpoznať typické chyby",
          "riešiť zmiešané úlohy"
        ]
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "ZHRNUTIE",
        "title": "Všetky vzorce celku na jednej obrazovke",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem V</th><th>povrch S</th><th>doplnky</th></tr></thead><tbody><tr><td>kocka</td><td>a³</td><td>6a²</td><td>u = a√3</td></tr><tr><td>kváder</td><td>abc</td><td>2(ab + ac + bc)</td><td>u = √(a² + b² + c²)</td></tr><tr><td>hranol</td><td>Sp · v</td><td>2Sp + o · v</td><td>o = obvod podstavy</td></tr><tr><td>valec</td><td>πr²v</td><td>2πr(r + v)</td><td>plášť 2πrv</td></tr><tr><td>kužeľ</td><td>⅓πr²v</td><td>πr² + πrs</td><td>s² = r² + v²</td></tr><tr><td>ihlan</td><td>⅓Sp · v</td><td>Sp + Spl</td><td>vₛ² = v² + (a/2)²</td></tr><tr><td>zrezaný kužeľ</td><td>⅓πv(r₁² + r₁r₂ + r₂²)</td><td>π(r₁² + r₂²) + π(r₁ + r₂)s</td><td>s² = v² + (r₁ − r₂)²</td></tr><tr><td>zrezaný ihlan</td><td>⅓v(a₁² + a₁a₂ + a₂²)</td><td>a₁² + a₂² + 2(a₁ + a₂)vₛ</td><td>vₛ² = v² + ((a₁ − a₂)/2)²</td></tr><tr><td>guľa</td><td>4/3 πr³</td><td>4πr²</td><td>odsek πv²(3r − v)/3</td></tr></tbody></table></div>"
      },
      {
        "id": "chyby",
        "type": "explain",
        "phase": "ZHRNUTIE",
        "title": "Najčastejšie chyby",
        "html": "<ol class=\"steps\"><li>Zámena povrchu a objemu a ich jednotiek (cm² a cm³).</li><li>Priemer namiesto polomeru vo vzorci s π.</li><li>Výška v namiesto strany s (kužeľ) alebo vₛ (ihlan).</li><li>Zabudnutá ⅓ pri kuželi a ihlane.</li><li>Pri zrezanom kuželi a ihlane zabudnutý stredný člen r₁r₂ (a₁a₂).</li><li>Zlé jednotky pri litroch: 1 l = 1 dm³ = 1 000 cm³.</li></ol>"
      },
      {
        "id": "zmena",
        "type": "explain",
        "phase": "ZHRNUTIE",
        "title": "Zmena rozmerov a podobnosť",
        "html": "<p>Ak všetky rozmery telesa zväčšíme <em>k</em>-krát, tak dĺžky ×<em>k</em>, povrch ×<em>k</em>², objem ×<em>k</em>³. Použije sa pri rezoch rovnobežných s podstavou a pri zmenšovaní modelov.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Model je v mierke 1 : 50. Plocha strechy modelu je 0,3 m², skutočná je 0,3 · 2 500 = 750 m².</p></div>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kocka",
        "prompt": "Kocka má povrch 150 cm². Aký je jej objem v cm³?",
        "validate": "exact",
        "answer": 125,
        "success": "a = 5, V = 125.",
        "hint": "Najprv hrana.",
        "reveal": "Správny výsledok je 125. a = 5, V = 125."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kváder",
        "prompt": "Kváder 6 × 8 × 24 cm: telesová uhlopriečka v cm?",
        "validate": "exact",
        "answer": 26,
        "success": "√(36 + 64 + 576) = √676 = 26.",
        "hint": "u = √(a² + b² + c²).",
        "reveal": "Správny výsledok je 26. √(36 + 64 + 576) = √676 = 26."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Valec",
        "prompt": "Valec r = 5, v = 4. Objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 100,
        "success": "25 · 4 = 100.",
        "hint": "V = πr²v.",
        "reveal": "Správny výsledok je 100. 25 · 4 = 100."
      },
      {
        "id": "n-4",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kužeľ",
        "prompt": "Kužeľ r = 9, v = 12. Aká je jeho strana s v cm?",
        "validate": "exact",
        "answer": 15,
        "success": "√(81 + 144) = 15.",
        "hint": "Pytagorova veta.",
        "reveal": "Správny výsledok je 15. √(81 + 144) = 15."
      },
      {
        "id": "n-5",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Ihlan",
        "prompt": "Pravidelný štvorboký ihlan a = 10, v = 12. Aký je jeho objem v cm³?",
        "validate": "exact",
        "answer": 400,
        "success": "⅓ · 100 · 12 = 400.",
        "hint": "V = ⅓a²v.",
        "reveal": "Správny výsledok je 400. ⅓ · 100 · 12 = 400."
      },
      {
        "id": "n-6",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Guľa",
        "prompt": "Guľa r = 6. Povrch je k · π cm². Koľko je k?",
        "validate": "exact",
        "answer": 144,
        "success": "4 · 36 = 144.",
        "hint": "S = 4πr².",
        "reveal": "Správny výsledok je 144. 4 · 36 = 144."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Ktorý vzorec patrí k plášťu kužeľa?",
        "options": [
          "2πrv",
          "πrs",
          "πr²"
        ],
        "answer": 1,
        "correct": "Plášť kužeľa Spl = πrs.",
        "hint": "Plášť sa rozvinie na výseč."
      },
      {
        "id": "q-2",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Zrezaný kužeľ r₁ = 7, r₂ = 4, v = 4. Aký je jeho objem?",
        "options": [
          "93π",
          "176π",
          "124π"
        ],
        "answer": 2,
        "correct": "⅓π · 4 · (49 + 28 + 16) = 124π.",
        "hint": "Pozor na stredný člen."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta objem zrezaného ihlana ako ⅓v(a₁² + a₂²). Čo mu chýba?",
        "options": [
          "a₁a₂",
          "faktor 2",
          "výška steny"
        ],
        "answer": 0,
        "correct": "V = ⅓v(a₁² + a₁a₂ + a₂²).",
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
            "text": "Ak polomer gule zdvojnásobíme, objem sa zväčší 8-krát.",
            "answer": true,
            "why": "k³ = 8."
          },
          {
            "text": "1 liter je 1 000 cm³.",
            "answer": true,
            "why": "Platí."
          },
          {
            "text": "Objem kužeľa je rovnaký ako objem valca s rovnakou podstavou a výškou.",
            "answer": false,
            "why": "Kužeľ má tretinu."
          },
          {
            "text": "Povrch kocky je 6a².",
            "answer": true,
            "why": "Šesť štvorcov."
          },
          {
            "text": "Telesová uhlopriečka kocky je a√2.",
            "answer": false,
            "why": "a√3."
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Vyber si jedno teleso z tabuľky (napr. kužeľ r = 6, v = 8), nakresli ho a vypočítaj V aj S a skontroluj pomocou podobnosti alebo jednotiek.</p>",
        "model": "<strong>KONTROLA:</strong> s = 10, V = 96π, S = 36π + 60π = 96π."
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
            "text": "Kocka a = 9: V, S, telesová uhlopriečka (presne).",
            "answer": "V = 729, S = 486, u = 9√3 ≈ 15,6 cm."
          },
          {
            "level": "zaklad",
            "text": "Kváder 3 × 4 × 12: V, S, u.",
            "answer": "V = 144, S = 2(12 + 36 + 48) = 192, u = 13."
          },
          {
            "level": "zaklad",
            "text": "Valec r = 4, v = 6: V a S.",
            "answer": "V = 96π, S = 80π."
          },
          {
            "level": "zaklad",
            "text": "Kužeľ r = 3, v = 4: s, V, S.",
            "answer": "s = 5, V = 12π, S = 24π."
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
            "text": "Guľa r = 3, V = ? S = ? Guľa r = 6: V, S.",
            "answer": "V = 36π, S = 36π. V = 288π, S = 144π."
          },
          {
            "level": "bonus",
            "text": "Kocka a = 6 má vpísanú guľu. Aký podiel objemu zaberá guľa?",
            "answer": "π/6 ≈ 52,4 %."
          },
          {
            "level": "bonus",
            "text": "Guľa r = 6 sa pretaví na 8 rovnakých gúľ. Aký polomer a povrch celkom?",
            "answer": "r = 3. Povrch 8 · 36π = 288π (dvojnásobok pôvodného 144π)."
          },
          {
            "level": "bonus",
            "text": "Kužeľ r = 6, v = 8 prerežeme v polovici výšky rovnobežne s podstavou. Objem zrezaného?",
            "answer": "84π cm³ (celý 96π, vrch 12π)."
          },
          {
            "level": "bonus",
            "text": "Kváder 2 : 3 : 6 s telesovou uhlopriečkou 14. Vypočítaj rozmery, V a S.",
            "answer": "x√(4 + 9 + 36) = 7x = 14, x = 2. Rozmery 4, 6, 12. V = 288, S = 2(24 + 48 + 72) = 288."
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
        "text": "Doplň: kocka a = 4: V, S. Kváder 2 × 3 × 5: V, S.",
        "answer": "Kocka 64, 96. Kváder 30, 62."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Valec r = 3, v = 5: V, S (presne).",
        "answer": "V = 45π, S = 48π."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Kužeľ r = 5, v = 12: s, V, S.",
        "answer": "s = 13, V = 100π, S = 90π."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Pravidelný štvorboký ihlan a = 16, v = 15: vₛ, V, S.",
        "answer": "vₛ = 17, V = 1 280, S = 800."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zrezaný kužeľ r₁ = 12, r₂ = 4, v = 6: s, V, S.",
        "answer": "s = 10, V = 416π, S = 320π."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zrezaný ihlan a₁ = 16, a₂ = 6, v = 12: V, S.",
        "answer": "vₛ = 13, V = 1 552, S = 864."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Guľa r = 9: V, S. Aký bude V a S pre polomer o polovicu menší?",
        "answer": "V = 972π, S = 324π. Pre r = 4,5: V = 121,5π, S = 81π."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Bazén 25 × 10 × 2 m sa plní do 1,6 m. Koľko m³ vody? Za ako dlho pri 2 500 l/min?",
        "answer": "V = 400 m³. Čas 400 000 : 2 500 = 160 min."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Hranol: podstava pravouhlý trojuholník 5, 12, 13; výška 10. V, S.",
        "answer": "V = 300, S = 60 + 300 = 360."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Valcová nádrž r = 1 m, v = 3 m. Koľko litrov? Koľko cm výška hladiny pre 2 000 l (π = 3,14)?",
        "answer": "V = 3π ≈ 9,42 m³ = 9 420 l. Výška 2 : 3,14 ≈ 0,637 m ≈ 63,7 cm."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Guľa vo valci vo kocke s hranou 10 cm. Objemy a pomery.",
        "answer": "Kocka 1 000, valec 250π ≈ 785,4, guľa 500π/3 ≈ 523,6."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Pravidelný štvorboký ihlan: a = 6, bočná hrana 5 cm. Vypočítaj v, V (presne a približne).",
        "answer": "vₛ = √(25 − 9) = 4. v = √(16 − 9) = √7 ≈ 2,65. V = ⅓ · 36 · √7 = 12√7 ≈ 31,7."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Kužeľ r = 6, s = 10 sa rozreže v 1/3 výšky od vrcholu. V zrezaného?",
        "answer": "v = 8, vrch k = 1/3: V vrchu = 96π/27 = 32π/9. Zrezaný 96π − 32π/9 = 832π/9 ≈ 290,4 cm³."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Rovnostranný valec (v = 2r) a guľa majú rovnaký objem. Aký je ich pomer polomerov?",
        "answer": "2πr₁³ = 4/3πr₂³, r₂³ = 1,5r₁³, r₂ ≈ 1,145 r₁."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Plná kocka 10 cm sa zafarbí a rozreže na 1 cm kocky. Koľko má práve 2 natreté steny?",
        "answer": "12 · 8 = 96."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Teleso: kváder 6 × 6 × 3 cm s pravidelným štvorbokým ihlanom (v = 4 cm) na hornej stene. Aký má objem a povrch?",
        "answer": "V = 108 + 48 = 156 cm³. vₛ = 5, S = 36 + 72 + 60 = 168 cm²."
      }
    ]
  }
});
