MathPlatform.registerModule({
  "id": "3-u03-h045",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 45. hodina: Riešenie úloh",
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
    "subtitle": "Téma 45 · Stereometria metrické úlohy",
    "intro": "Spoločne zhrnieme kocku, kváder, hranol a valec a precvičíme slovné úlohy: prelievanie, pretavenie, hmotnosť a jednotky.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "postupovať podľa päťkrokového plánu riešenia",
          "prelievať a pretavovať s využitím zachovania objemu",
          "prepočítať jednotky a litre",
          "porovnať telesá podľa objemu a povrchu"
        ]
      },
      {
        "id": "postup",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Päť krokov pri slovnej úlohe o telesách",
        "html": "<ol class=\"steps\"><li>Prečítaj zadanie a zapíš, čo je dané a čo sa hľadá (povrch, objem, rozmer).</li><li>Nakresli náčrt a označ rozmery. Rozhodni, o aké teleso ide.</li><li>Zjednoť jednotky (najlepšie všetko na cm alebo dm).</li><li>Zapíš vzorec, dosaď a vypočítaj.</li><li>Skontroluj výsledok: jednotku, rádovú veľkosť a to, či odpovedáš na otázku.</li></ol><div class=\"warning\"><strong>Pozor:</strong> Najčastejšie chyby: zmiešané jednotky, priemer namiesto polomeru, povrch namiesto objemu.</div>"
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prehľad vzorcov z hodín 41 až 44",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem</th><th>povrch</th></tr></thead><tbody><tr><td>kocka</td><td>V = a³</td><td>S = 6a²</td></tr><tr><td>kváder</td><td>V = abc</td><td>S = 2(ab + ac + bc)</td></tr><tr><td>hranol</td><td>V = Sp · v</td><td>S = 2Sp + o · v</td></tr><tr><td>valec</td><td>V = πr²v</td><td>S = 2πr(r + v)</td></tr></tbody></table></div><p>Pri každom hranole a valci platí rovnaké pravidlo: <strong>objem = obsah podstavy · výška</strong>.</p>"
      },
      {
        "id": "zachova",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prelievanie a pretavenie: objem sa zachová",
        "html": "<p>Keď vodu prelejeme do inej nádoby, alebo kov pretavíme na iný tvar, <strong>objem sa nezmení</strong>, mení sa povrch a rozmery.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kváder 9 × 8 × 3 cm pretavíme na kocku. V = 216 cm³, a³ = 216, a = 6 cm. Povrch kvádra 2(72 + 27 + 24) = 246 cm², povrch kocky 216 cm².</p><p>Valcová nádoba r = 10 cm s vodou do 30 cm (V = 3 000π cm³) sa prelije do kvádra s dnom 20 × 15 cm: výška hladiny 3 000π : 300 = 10π ≈ 31,4 cm.</p></div>"
      },
      {
        "id": "hmotnost",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Hmotnosť a cena z objemu",
        "html": "<p>Hmotnosť telesa je m = ρ · V, kde ρ je hustota (g/cm³ alebo kg/dm³). Cenu zistíme z plochy alebo z hmotnosti.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Železná kocka s hranou 10 cm (ρ = 7,8 g/cm³): V = 1 000 cm³, m = 7 800 g = 7,8 kg.</p><p>Náter na 12 m² pri spotrebe 1 l na 8 m²: 1,5 l.</p></div>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Pretavenie",
        "prompt": "Kváder 9 × 8 × 3 cm sa pretaví na kocku. Aká je hrana kocky v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "V = 216, hrana 6.",
        "hint": "Objem sa zachová.",
        "reveal": "Správny výsledok je 6. V = 216, hrana 6."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Prelievanie",
        "prompt": "Voda z kvádra s dnom 20 cm × 10 cm vysokého 15 cm (plný) sa naleje do inej nádoby s dnom 10 cm × 10 cm. Do akej výšky v cm tam siaha hladina?",
        "validate": "exact",
        "answer": 30,
        "success": "V = 3 000, 3 000 : 100 = 30.",
        "hint": "Objem vody sa nezmení.",
        "reveal": "Správny výsledok je 30. V = 3 000, 3 000 : 100 = 30."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Valcový sud má r = 4 dm a v = 10 dm. Koľko litrov sa doň zmestí približne?",
        "options": [
          "50,3 l",
          "503 l",
          "5 027 l"
        ],
        "answer": 1,
        "correct": "V = 160π dm³ ≈ 502,7 l.",
        "hint": "Litre sú dm³, V = πr²v."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Hmotnosť",
        "prompt": "Kocka z ocele (ρ = 7,8 g/cm³) má hranu 5 cm. Aká je jej hmotnosť v g?",
        "validate": "exact",
        "answer": 975,
        "success": "V = 125 cm³, m = 125 · 7,8 = 975 g.",
        "hint": "Objem krát hustota.",
        "reveal": "Správny výsledok je 975. V = 125 cm³, m = 125 · 7,8 = 975 g."
      },
      {
        "id": "q-2",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Nádoba tvaru kvádra má dno 50 × 40 cm. Koľko litrov vody je v nej do výšky 30 cm?",
        "options": [
          "6 l",
          "600 l",
          "60 l"
        ],
        "answer": 2,
        "correct": "50 · 40 · 30 = 60 000 cm³ = 60 l.",
        "hint": "Vydeľ cm³ tisíckou."
      },
      {
        "id": "n-4",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Zmena rozmerov",
        "prompt": "Polomer valca zväčšíme 3-krát a výška ostane rovnaká. Koľkokrát sa zväčší objem?",
        "validate": "exact",
        "answer": 9,
        "success": "r² rastie 3² = 9-krát.",
        "hint": "Polomer je vo vzorci druhou mocninou.",
        "reveal": "Správny výsledok je 9. r² rastie 3² = 9-krát."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak chce zistiť, koľko litrov sa zmestí do kvádra 2 m × 1 m × 1 m. Napísal 2 · 1 · 1 = 2 litre. Čo je zle?",
        "options": [
          "výsledok je 2 m³, čiže 2 000 l, nie 2 l",
          "mal rozmery sčítať, nie násobiť",
          "mal počítať povrch nádrže, nie objem"
        ],
        "answer": 0,
        "correct": "1 m³ = 1 000 l.",
        "hint": "Premeň jednotky."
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
            "text": "Pri pretavení kvádra na kocku sa zachová objem.",
            "answer": true,
            "why": "Materiál sa nezmení."
          },
          {
            "text": "Pri pretavení sa zachová aj povrch.",
            "answer": false,
            "why": "Povrch sa vo všeobecnosti zmení."
          },
          {
            "text": "Z dvoch kvádrov s rovnakým objemom má vždy menší povrch ten, ktorý má viac rovnakých rozmerov.",
            "answer": true,
            "why": "Najmenší povrch pri danom objeme má kocka."
          },
          {
            "text": "Pri zdvojnásobení všetkých rozmerov sa povrch zväčší 8-krát.",
            "answer": false,
            "why": "Povrch 4-krát, objem 8-krát."
          },
          {
            "text": "1 dm³ = 1 liter.",
            "answer": true,
            "why": "Základný vzťah."
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Vyrieš samostatne: Nádrž tvaru kvádra 2 m × 1,5 m × 1 m je plná. Vodu prečerpáme do valcovej nádoby s polomerom 1 m. Do akej výšky siaha voda (presne aj približne)?</p>",
        "model": "<strong>KONTROLA:</strong> V = 3 m³. Valec: π · 1² · h = 3, h = 3/π ≈ 0,95 m."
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
            "text": "Valcová nádoba má r = 5 cm a v = 12 cm. Vypočítaj jej objem presne a v litroch približne.",
            "answer": "V = 300π ≈ 942,5 cm³ ≈ 0,94 l."
          },
          {
            "level": "zaklad",
            "text": "Kocku s hranou 6 cm pretavíme na kváder s podstavou 4 cm × 3 cm. Vypočítaj výšku.",
            "answer": "V = 216, výška 216 : 12 = 18 cm."
          },
          {
            "level": "zaklad",
            "text": "Kváder 20 × 10 × 5 cm: koľko litrov objemu má?",
            "answer": "1 000 cm³ = 1 l."
          },
          {
            "level": "zaklad",
            "text": "Hmotnosť železnej kocky s hranou 10 cm (ρ = 7,8 g/cm³)?",
            "answer": "1 000 cm³ · 7,8 = 7 800 g = 7,8 kg."
          },
          {
            "level": "rozsirenie",
            "text": "Voda z valcovej nádoby r = 10 cm, v = 30 cm sa naleje do kvádra s dnom 20 × 15 cm. Do akej výšky siaha hladina?",
            "answer": "V = 3 000π, výška 3 000π : 300 = 10π ≈ 31,4 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Kváder 8 × 6 × 4 cm pretavíme na 3 rovnaké kocky. Aká je hrana jednej kocky?",
            "answer": "192 : 3 = 64, hrana 4 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Betónový stĺp tvaru valca má r = 0,2 m a v = 3 m. Vypočítaj objem a hmotnosť (ρ = 2 400 kg/m³).",
            "answer": "V = π · 0,04 · 3 = 0,12π ≈ 0,377 m³. m ≈ 905 kg."
          },
          {
            "level": "rozsirenie",
            "text": "Kváder 10 × 6 × 4 cm má valcový otvor s priemerom 4 cm cez celú výšku 4 cm. Vypočítaj objem zvyšku.",
            "answer": "240 − π · 4 · 4 = 240 − 16π ≈ 189,7 cm³."
          },
          {
            "level": "bonus",
            "text": "Valec s r = 3 cm a v = 8 cm je vpísaný do kvádra 6 × 6 × 8 cm. Aký podiel objemu kvádra zaberá?",
            "answer": "72π : 288 = π/4 ≈ 78,5 %."
          },
          {
            "level": "bonus",
            "text": "Valec r = 6 cm, v = 10 cm a kváder s dnom 12 × 12 cm majú rovnaký objem. Aká je výška kvádra?",
            "answer": "360π = 144h, h = 2,5π ≈ 7,85 cm."
          },
          {
            "level": "bonus",
            "text": "Z kovovej kocky s hranou 10 cm vyťahujeme drôt valcového tvaru s polomerom 1 mm. Aký je dlhý?",
            "answer": "V = 1 000 cm³, r = 0,1 cm. 1 000 = π · 0,01 · L, L = 100 000/π ≈ 31831 cm ≈ 318 m."
          },
          {
            "level": "bonus",
            "text": "Akvárium 80 × 40 × 50 cm má vodu do 4/5 výšky. O koľko cm stúpne hladina po ponorení kovovej kocky s hranou 10 cm?",
            "answer": "Kocka sa ponorí celá (voda 40 cm > 10 cm). 1 000 : 3 200 = 0,3125 cm ≈ 0,31 cm."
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
        "text": "Nádoba tvaru kvádra má rozmery 40 × 25 × 20 cm. Koľko litrov sa do nej zmestí?",
        "answer": "20 000 cm³ = 20 l."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj V a S kocky s hranou 8 cm.",
        "answer": "V = 512 cm³, S = 384 cm²."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj V a S valca s r = 4 cm a v = 10 cm (presne).",
        "answer": "V = 160π cm³, S = 2π · 4 · 14 = 112π cm²."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kocku s hranou 6 cm pretavíme na kváder s podstavou 9 × 4 cm. Vypočítaj výšku kvádra a porovnaj povrchy kocky a kvádra.",
        "answer": "V = 216, výška 216 : 36 = 6 cm. Kváder 9 × 4 × 6: S = 2(36 + 54 + 24) = 228 cm². Kocka 216 cm². Kváder má väčší povrch."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Oceľový valec s r = 2 cm a v = 10 cm (ρ = 7,85 g/cm³). Vypočítaj objem a hmotnosť.",
        "answer": "V = 40π ≈ 125,7 cm³. m ≈ 986 g."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Bazén 10 × 4 × 1,8 m sa naplnil do výšky 1,5 m. Koľko litrov vody je v ňom? Koľko ešte vojde do plného?",
        "answer": "10 · 4 · 1,5 = 60 m³ = 60 000 l. Celý 72 m³, ešte vojde 12 000 l."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Voda z valcovej nádoby r = 6 cm a v = 20 cm sa naleje do kvádra s dnom 12 × 10 cm. Do akej výšky siaha hladina?",
        "answer": "V = 720π, h = 720π : 120 = 6π ≈ 18,85 cm."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Kocka s hranou 5 cm a valec s r = 3 cm majú rovnaký objem. Aká je výška valca?",
        "answer": "125 = 9π v, v = 125 : (9π) ≈ 4,42 cm."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Hrany dvoch kociek sú v pomere 2 : 3. V akom pomere sú ich povrchy a objemy?",
        "answer": "Povrchy 4 : 9, objemy 8 : 27."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Sud tvaru valca má priemer 60 cm a výšku 90 cm. Koľko litrov vína sa doň zmestí (π = 3,14)? Koľko takých pohárov po 2 dl naplníme?",
        "answer": "r = 3 dm, v = 9 dm: V = 3,14 · 9 · 9 = 254,34 dm³ = 254,34 l. Pohárov 254,34 : 0,2 ≈ 1 271."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Valec s r = 5 cm a v = 20 cm vysústružíme z kvádra 10 × 10 × 20 cm. Koľko percent materiálu sa stratí? (presne a na 0,1 %)",
        "answer": "Kváder 2 000, valec 500π ≈ 1570,8. Strata 2 000 − 500π ≈ 429,2 cm³, čo je 21,5 % (100 − 25π)."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Z valca r = 5 cm a v = 10 cm vyrežeme najväčší hranol so štvorcovou podstavou. Aký podiel objemu valca zostane?",
        "answer": "Uhlopriečka štvorca 10, a = 5√2, Sp = 50, V = 500 cm³. Valec 250π ≈ 785,4. Zostane ≈ 63,7 %."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Zlatá kocka s hranou 2 cm (ρ = 19,3 g/cm³): hmotnosť a objem. Pretavená na tenký drôt s priemerom 1 mm: dĺžka (π = 3,14)?",
        "answer": "V = 8 cm³, m = 154,4 g. r = 0,05 cm, S = 3,14 · 0,0025 = 0,00785 cm². L = 8 : 0,00785 ≈ 1 019 cm ≈ 10,2 m."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Do vodou naplnenej nádoby tvaru kvádra (dno 30 × 20 cm, hladina 25 cm) ponoríme celý valec r = 5 cm, v = 12 cm. O koľko stúpne hladina? Ak je nádoba plná do 25 cm a má výšku 30 cm, pretečie?",
        "answer": "Objem valca 300π ≈ 942,5 cm³, dno 600 cm². Stúpne o 1,57 cm, teda na 26,57 cm. Nepretečie."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 6,
        "text": "Kváder 3 × 4 × 5 cm a valec s r = 2 cm. Aká výška valca dá rovnaký objem ako kváder? Aký bude porovnanie povrchov?",
        "answer": "60 = 4π v, v = 15/π ≈ 4,77 cm. Povrch kvádra 94 cm². Povrch valca = 2π · 2 · (2 + 4,77) ≈ 85,1 cm²."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Pri akej výške valca s polomerom r bude jeho plášť rovnaký ako obsah oboch podstáv spolu? Vyjadri v pomocou r.",
        "answer": "2πrv = 2πr², v = r."
      }
    ]
  }
});
