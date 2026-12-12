MathPlatform.registerModule({
  "id": "3-u03-h054",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 54. hodina: Riešenie úloh",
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
    "subtitle": "Téma 54 · Stereometria metrické úlohy",
    "intro": "Precvičíme všetky telesá vrátane gule: vpísané telesá, pretavenie, podiely objemov a porovnania povrchov.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "riešiť úlohy s vpísanými telesami",
          "využiť zachovanie objemu",
          "porovnať objemy a povrchy rôznych telies"
        ]
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prehľad všetkých telies",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem</th><th>povrch</th></tr></thead><tbody><tr><td>kocka</td><td>a³</td><td>6a²</td></tr><tr><td>kváder</td><td>abc</td><td>2(ab + ac + bc)</td></tr><tr><td>hranol</td><td>Sp · v</td><td>2Sp + o·v</td></tr><tr><td>valec</td><td>πr²v</td><td>2πr(r + v)</td></tr><tr><td>kužeľ</td><td>⅓πr²v</td><td>πr² + πrs</td></tr><tr><td>ihlan</td><td>⅓Sp·v</td><td>Sp + Spl</td></tr><tr><td>guľa</td><td>4/3 πr³</td><td>4πr²</td></tr></tbody></table></div>"
      },
      {
        "id": "vpisane",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Vpísané telesá a podiely",
        "html": "<p>V slovných úlohách sa často jedno teleso vpisuje do druhého. Rozmery vznikajú tak, že sa dotýkajú plochy:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso vo vnútri</th><th>rozmery</th></tr></thead><tbody><tr><td>guľa v kocke (a)</td><td>r = a/2</td></tr><tr><td>guľa vo valci</td><td>v = 2r</td></tr><tr><td>valec v kocke (a)</td><td>r = a/2, v = a</td></tr><tr><td>kužeľ v kocke (a)</td><td>r = a/2, v = a</td></tr></tbody></table></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Guľa vo valci: objemy sú v pomere 2 : 3. Kužeľ a valec s rovnakou podstavou a výškou: 1 : 3. Guľa : valec : kužeľ (s r a v = 2r) = 2 : 3 : 1.</p></div>"
      },
      {
        "id": "plan",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Plán pre zložitejšie úlohy",
        "html": "<ol class=\"steps\"><li>Zistíš, ktoré telesá v úlohe vystupujú.</li><li>Vytvoríš náčrt a vyznačíš súvislosti medzi rozmermi (vpísané telesá, rovnaký objem, rez).</li><li>Zapíšeš rovnicu (napr. V₁ = V₂) a vypočítaš neznámu.</li><li>Skontroluješ jednotky a zmysel výsledku.</li></ol><div class=\"warning\"><strong>Pozor:</strong> Zachovanie objemu platí pri pretavení a prelievaní, nie pri povrchu.</div>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Guľa v kocke",
        "prompt": "Guľa je vpísaná do kocky s hranou 10 cm. Aký je jej polomer v cm?",
        "validate": "exact",
        "answer": 5,
        "success": "r = a/2.",
        "hint": "Dotýka sa stien.",
        "reveal": "Správny výsledok je 5. r = a/2."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Pretavenie",
        "prompt": "Guľa r = 6 sa pretaví na 8 rovnakých gúľ. Aký je polomer jednej v cm?",
        "validate": "exact",
        "answer": 3,
        "success": "288π : 8 = 36π, r = 3.",
        "hint": "Deliš objem.",
        "reveal": "Správny výsledok je 3. 288π : 8 = 36π, r = 3."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Valec je vpísaný do kocky s hranou 10 cm. Aký podiel objemu kocky tvorí valec?",
        "options": [
          "π/6",
          "π/4",
          "π/2"
        ],
        "answer": 1,
        "correct": "Valec 250π, kocka 1 000.",
        "hint": "Dosaď r = 5, v = 10."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kužeľ vo valci",
        "prompt": "Valec má V = 90π cm³. Kužeľ s rovnakou podstavou a výškou má V = k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 30,
        "success": "Tretina z 90π.",
        "hint": "Kužeľ je 1/3.",
        "reveal": "Správny výsledok je 30. Tretina z 90π."
      },
      {
        "id": "q-2",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Z valca r = 3, v = 6 sa vysústruží guľa najväčšieho možného polomeru. Aký je jej polomer?",
        "options": [
          "6 cm",
          "1,5 cm",
          "3 cm"
        ],
        "answer": 2,
        "correct": "Priemer 6 sa zmestí presne.",
        "hint": "Obmedzuje menší rozmer."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak porovnáva dve telesá s rovnakým objemom a tvrdí, že majú rovnaký povrch. Čo je zle?",
        "options": [
          "povrch sa pri rovnakom objeme môže líšiť",
          "objem aj povrch sú vždy zhodné",
          "mal porovnať ešte výšky telies"
        ],
        "answer": 0,
        "correct": "Napr. kocka 8 má S = 24 a kváder 1 × 2 × 4 má S = 28.",
        "hint": "Povrch a objem sú nezávislé veličiny."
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
            "text": "Guľa vpísaná do kocky má priemer rovný hrane kocky.",
            "answer": true,
            "why": "d = a."
          },
          {
            "text": "Valec a kužeľ s rovnakou podstavou a výškou majú rovnaký objem.",
            "answer": false,
            "why": "Kužeľ má tretinu."
          },
          {
            "text": "Pri pretavení sa nezmení objem.",
            "answer": true,
            "why": "Zachová sa."
          },
          {
            "text": "Pri pretavení sa nezmení povrch.",
            "answer": false,
            "why": "Mení sa."
          },
          {
            "text": "Guľa má najmenší povrch zo všetkých telies s rovnakým objemom.",
            "answer": true,
            "why": "Známa vlastnosť gule."
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Vyrieš samostatne: Do valca s r = 5 cm a v = 10 cm je vpísaná guľa (dotýka sa dna, veka aj plášťa). Vypočítaj objem valca, gule a kužeľa s rovnakou podstavou a výškou a porovnaj.</p>",
        "model": "<strong>KONTROLA:</strong> Valec 250π, guľa 500π/3, kužeľ 250π/3. Pomer guľa : valec : kužeľ = 2 : 3 : 1."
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
            "text": "Guľa je vpísaná do kocky s hranou 8 cm. Vypočítaj V gule a kocky.",
            "answer": "r = 4. V = 256π/3 ≈ 268,1 cm³. Kocka 512 cm³."
          },
          {
            "level": "zaklad",
            "text": "Valec je vpísaný do kocky s hranou 6 cm. Vypočítaj jeho objem.",
            "answer": "r = 3, v = 6, V = 54π ≈ 169,6 cm³."
          },
          {
            "level": "zaklad",
            "text": "Kužeľ je vpísaný do valca (r = 3, v = 6). Aký je jeho objem?",
            "answer": "V = 18π cm³ (tretina z 54π)."
          },
          {
            "level": "zaklad",
            "text": "Guľa r = 3 sa pretaví na kocku. Aká je hrana kocky (približne)?",
            "answer": "V = 36π ≈ 113,1, a = ∛113,1 ≈ 4,84 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Guľa r = 6 sa pretaví na kužeľ s polomerom 6 cm. Aká je výška kužeľa?",
            "answer": "288π = ⅓π · 36 · v, v = 24 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Valcová nádoba r = 10 cm, voda do 12 cm. Ponoríme guľu r = 6 cm. O koľko stúpne hladina?",
            "answer": "V gule 288π, dno 100π. Stúpne o 2,88 cm."
          },
          {
            "level": "rozsirenie",
            "text": "Kocka hrana 10 cm: aký podiel objemu zaberajú vpísaná guľa, vpísaný valec a vpísaný kužeľ?",
            "answer": "Guľa π/6 ≈ 52,4 %. Valec π/4 ≈ 78,5 %. Kužeľ π/12 ≈ 26,2 %."
          },
          {
            "level": "rozsirenie",
            "text": "Betónová guľa (r = 0,5 m, ρ = 2 400 kg/m³): hmotnosť.",
            "answer": "V = 4/3π · 0,125 = π/6 ≈ 0,5236 m³. m ≈ 1257 kg."
          },
          {
            "level": "bonus",
            "text": "Porovnaj povrch kocky a gule s rovnakým objemom 1 000 cm³ (približne).",
            "answer": "Kocka a = 10, S = 600 cm². Guľa r = ∛(750/π) ≈ 6,2 cm, S = 4π r² ≈ 483 cm². Guľa má menší povrch."
          },
          {
            "level": "bonus",
            "text": "Kužeľ a guľa majú rovnaký polomer r a rovnaký objem. Aká je výška kužeľa?",
            "answer": "⅓πr²v = 4/3 πr³, v = 4r."
          },
          {
            "level": "bonus",
            "text": "Do kužeľa s r = 6 a v = 8 je vpísaný valec s polomerom 3. Aká je výška valca, aký objem má valec a aký podiel z kužeľa?",
            "answer": "v = 4. Valec 36π. Kužeľ 96π. Podiel 3/8."
          },
          {
            "level": "bonus",
            "text": "Dutá guľa z kovu má vonkajší polomer 10 cm, hrúbka steny 1 cm. Objem materiálu a hmotnosť pri ρ = 7,8 g/cm³.",
            "answer": "V = 4/3π(1 000 − 729) = 4/3π · 271 ≈ 1135 cm³. m ≈ 8,85 kg."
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
        "text": "Guľa vo valci: r = 3. Vypočítaj V valca a V gule.",
        "answer": "v = 6. Valec 54π, guľa 36π."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Guľa v kocke s hranou 12: polomer a objem gule.",
        "answer": "r = 6, V = 288π ≈ 904,8 cm³."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Valec V = 120π cm³. Aký je V kužeľa s rovnakou podstavou a výškou?",
        "answer": "40π."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Guľa r = 6 sa pretaví na valec s r = 3. Aká je výška valca?",
        "answer": "288π = 9π v, v = 32 cm."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "V kocke s hranou 6 je vpísaná guľa. Koľko percent kocky je voľné miesto?",
        "answer": "Guľa π/6 ≈ 52,4 %, voľné 47,6 %."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Valec r = 4, v = 10 je z plechu. Pretaví sa na guľu. Aký je jej polomer (približne)?",
        "answer": "V = 160π, r³ = 120, r ≈ 4,93 cm."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Do akvária 40 × 30 cm (voda do výšky 20 cm) ponoríme guľu r = 6 cm. O koľko stúpne hladina?",
        "answer": "288π ≈ 904,8 cm³ : 1 200 ≈ 0,75 cm."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zmrzlina: kornút (r = 3, v = 10) naplnený a na vrchu guľa r = 3. Celkový objem (zaokrúhli).",
        "answer": "Kužeľ 30π, polguľa? Použi celú guľu 36π: spolu 66π ≈ 207,3 cm³."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Valec s polomerom r a výškou 2r je opísaný guľe. Odvoď pomer povrchov.",
        "answer": "Valec 6πr², guľa 4πr², 3 : 2."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Kocka s hranou 20 cm sa zmení na guľu pretavením. Polomer?",
        "answer": "r³ = 8 000 · 3/(4π) ≈ 1 909,9, r ≈ 12,4 cm."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Valec vpísaný do gule polomeru R má priemer 2r a výšku v. Vyjadri V valca ak v = R.",
        "answer": "r² = R² − R²/4 = 3R²/4. V = π · 3R²/4 · R = 3πR³/4."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Do gule s polomerom R vpíšeme kužeľ (vrchol aj kružnica podstavy ležia na guli). Pre v = 4R/3 vypočítaj r² a objem kužeľa. Je väčší ako pre v = R?",
        "answer": "Pre v = 4R/3: r² = R² − (R/3)² = 8R²/9, V = ⅓π · 8R²/9 · 4R/3 = 32πR³/81 ≈ 0,395πR³. Pre v = R: r² = ... r² = R² − 0 = R² (podstava cez stred), V = ⅓πR² · R = πR³/3 ≈ 0,333πR³. Pre v = 4R/3 je objem väčší."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Guľa r = 5 sa pretaví na 3 rovnaké gule. Polomer jednej? Porovnaj celkový povrch s pôvodným.",
        "answer": "V jednej = 500π/9, r³ = 125/3 ≈ 41,67, r ≈ 3,47 cm. Celkový povrch 12π · 12,04 ≈ 144,5π = 454 cm². Pôvodný 100π ≈ 314 cm². Väčší ≈ 1,44-krát."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Pomer objemov kocky a gule s rovnakým povrchom: hrana kocky a, polomer gule r. Rovnaký povrch: 6a² = 4πr². Vypočítaj V kocky : V gule.",
        "answer": "a² = 2πr²/3, a³ = (2π/3)^{3/2} r³ ≈ 3,03 r³, V gule ≈ 4,19 r³. Pomer ≈ 0,72, guľa má väčší objem."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Čo je väčšie: objem gule r = 5 alebo objem valca r = 4, v = 10? A povrchy?",
        "answer": "Guľa 523,6; valec 502,7. Guľa S = 314,2; valec S = 2π · 4 · 14 = 351,9."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Guľa vo valci vo valci vo kocke: kocka a = 10, valec vpísaný a guľa vo valci. Objemy a pomery.",
        "answer": "Valec r = 5, v = 10: 250π. Guľa r = 5: 500π/3. Kocka 1 000. Pomer ≈ 785,4 : 523,6 : 1 000."
      }
    ]
  }
});
