MathPlatform.registerModule({
  "id": "3-u03-h053",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 53. hodina: Povrch a objem gule a jej častí",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Povrch a objem gule a jej častí“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Povrch a objem gule a jej častí“",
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
      "Návrh maturitného štandardu je použitý iba ako obohatenie spôsobu práce: interpretácia, modelovanie, reprezentácie a zdôvodnenie. Neurčuje poradie učiva.",
      "Originálna maturitná úloha je zaradená až v okamihu, keď sú všetky potrebné poznatky už dostupné."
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
    "title": "Povrch a objem gule a jej častí",
    "subtitle": "Téma 53 · Stereometria metrické úlohy",
    "intro": "Odvodíme objem a povrch gule, povieme si o Archimedovi a naučíme sa počítať aj guľový odsek, vrchlík, pás, vrstvu a výsek.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Kruh s polomerom <em>r</em> má obsah πr² a obvod 2πr. Valec má V = πr²v a plášť 2πrv. Dnes pribudne teleso, ktoré nemá ani hrany, ani rovné steny: guľa.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vypočítať V = 4/3 πr³ a S = 4πr²",
          "poznať Archimedov vzťah guľa – valec",
          "počítať guľový odsek, vrchlík, pás, vrstvu a výsek",
          "určiť zmenu pri zmene polomeru"
        ]
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Guľa: všetky body v rovnakej vzdialenosti od stredu",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 220 200\" role=\"img\" aria-label=\"Guľa\" style=\"max-width:220px\"><circle cx=\"110\" cy=\"100\" r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\"/><path d=\"M30 100 A80 24 0 0 0 190 100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><path d=\"M30 100 A80 24 0 0 1 190 100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"6 6\" opacity=\".6\"/><line x1=\"110\" y1=\"100\" x2=\"190\" y2=\"100\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"6 6\" opacity=\".6\"/><circle cx=\"110\" cy=\"100\" r=\"3\" fill=\"currentColor\"/><text x=\"146\" y=\"94\" font-family=\"system-ui\" font-size=\"17\" font-weight=\"600\" fill=\"currentColor\" >r</text></svg></div><p><strong>Guľa</strong> s polomerom <em>r</em> je množina všetkých bodov priestoru, ktoré majú od stredu S vzdialenosť najviac <em>r</em>. Jej povrch (<strong>guľová plocha</strong>) tvoria body so vzdialenosťou presne <em>r</em>. Každý rez guľou rovinou je kruh.</p>"
      },
      {
        "id": "concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Objem a povrch gule",
        "html": "<div class=\"formula\">V = 4/3 π r³<span class=\"formula-note\">S = 4 π r²</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>r = 3 cm: V = 4/3 · π · 27 = 36π ≈ 113,1 cm³, S = 4π · 9 = 36π ≈ 113,1 cm².</p><p>r = 6 cm: V = 288π ≈ 904,8 cm³, S = 144π ≈ 452,4 cm².</p></div><div class=\"warning\"><strong>Pozor:</strong> Polomer je v objeme v tretej mocnine, v povrchu v druhej. Pri zdvojnásobení polomeru sa povrch zväčší 4-krát a objem 8-krát.</div>",
        "remember": "Guľa: V = 4/3 πr³, S = 4πr²."
      },
      {
        "id": "archimedes",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Archimedes: guľa vo valci",
        "html": "<p>Guľa vpísaná do valca (polomer <em>r</em>, výška 2<em>r</em>) má:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem</th><th>povrch</th></tr></thead><tbody><tr><td>valec</td><td>2πr³</td><td>6πr²</td></tr><tr><td>guľa</td><td>4/3πr³</td><td>4πr²</td></tr></tbody></table></div><p>Objem gule je <strong>2/3 objemu valca</strong> a povrch gule je rovný plášťu valca (2πr · 2r = 4πr²).</p>"
      },
      {
        "id": "casti",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Časti gule",
        "html": "<p>Rovinným rezom guľu delíme na časti. Nech <em>v</em> je výška časti a ρ polomer rezu.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>časť</th><th>objem</th><th>povrch (krivá časť)</th></tr></thead><tbody><tr><td>guľový odsek</td><td>πv²(3r − v)/3</td><td>vrchlík 2πrv</td></tr><tr><td>guľový pás</td><td>—</td><td>2πrv</td></tr><tr><td>guľová vrstva</td><td>πv(3ρ₁² + 3ρ₂² + v²)/6</td><td>pás 2πrv</td></tr><tr><td>guľový výsek</td><td>2πr²v/3</td><td>—</td></tr></tbody></table></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Odsek: r = 5, v = 2: V = π · 4 · 13/3 = 52π/3 ≈ 54,5 cm³. Vrchlík 2π · 5 · 2 = 20π. Polomer rezu ρ² = 25 − 3² = 16, ρ = 4, kruh 16π, povrch odseku 20π + 16π = 36π cm².</p></div>"
      },
      {
        "id": "zmena",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Zmena polomeru",
        "html": "<p>Ak sa polomer zväčší <em>k</em>-krát, povrch sa zväčší <em>k</em>²-krát a objem <em>k</em>³-krát. Preto guľa s polomerom 6 má 8-krát väčší objem než guľa s polomerom 3.</p>"
      },
      {
        "id": "n-v",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Objem gule",
        "prompt": "Guľa má r = 3 cm. Objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 36,
        "success": "4/3 · 27 = 36.",
        "hint": "V = 4/3 πr³.",
        "reveal": "Správny výsledok je 36. 4/3 · 27 = 36."
      },
      {
        "id": "n-s",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Povrch gule",
        "prompt": "Guľa má r = 5 cm. Povrch je k · π cm². Koľko je k?",
        "validate": "exact",
        "answer": 100,
        "success": "4 · 25 = 100.",
        "hint": "S = 4πr².",
        "reveal": "Správny výsledok je 100. 4 · 25 = 100."
      },
      {
        "id": "n-r",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Polomer",
        "prompt": "Guľa má objem 288π cm³. Aký je polomer v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "r³ = 288 · 3 : 4 = 216, r = 6.",
        "hint": "Vyjadri r³.",
        "reveal": "Správny výsledok je 6. r³ = 288 · 3 : 4 = 216, r = 6."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Guľa je vpísaná do valca s polomerom r a výškou 2r. Aký podiel objemu valca tvorí guľa?",
        "options": [
          "1/2",
          "2/3",
          "3/4"
        ],
        "answer": 1,
        "correct": "Archimedes: 4/3 : 2 = 2/3.",
        "hint": "Porovnaj 4/3 πr³ a 2πr³."
      },
      {
        "id": "n-vr",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Vrchlík",
        "prompt": "Guľa r = 5. Guľový vrchlík výšky 2 cm má plášť k · π cm². Koľko je k?",
        "validate": "exact",
        "answer": 20,
        "success": "2π · 5 · 2 = 20π.",
        "hint": "S = 2πrv.",
        "reveal": "Správny výsledok je 20. 2π · 5 · 2 = 20π."
      },
      {
        "id": "n-od",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Odsek",
        "prompt": "Guľa r = 6. Guľový odsek výšky 3 cm má objem k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 45,
        "success": "π · 9 · 15 : 3 = 45π.",
        "hint": "V = πv²(3r − v)/3.",
        "reveal": "Správny výsledok je 45. π · 9 · 15 : 3 = 45π."
      },
      {
        "id": "n-vy",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Polguľa",
        "prompt": "Guľa r = 3. Guľový výsek s výškou 3 (polguľa) má objem k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 18,
        "success": "⅔π · 9 · 3 = 18π.",
        "hint": "V = 2πr²v/3.",
        "reveal": "Správny výsledok je 18. ⅔π · 9 · 3 = 18π."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta povrch gule r = 4 ako 4π · 4 = 16π. Čo je zle?",
        "options": [
          "mal použiť vzorec 4/3 πr² pre povrch",
          "mal počítať objem, nie povrch gule",
          "dosadil r namiesto r²: správne 64π"
        ],
        "answer": 2,
        "correct": "S = 4π · 16 = 64π.",
        "hint": "Povrch je 4πr²."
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
            "text": "Každý rez gule rovinou je kruh.",
            "answer": true,
            "why": "Najväčší rez cez stred."
          },
          {
            "text": "Povrch gule je 4/3πr³.",
            "answer": false,
            "why": "To je objem; povrch je 4πr²."
          },
          {
            "text": "Ak polomer zdvojnásobíme, povrch sa zväčší 4-krát.",
            "answer": true,
            "why": "k² = 4."
          },
          {
            "text": "Objem gule je 2/3 objemu opísaného valca.",
            "answer": true,
            "why": "Archimedes."
          },
          {
            "text": "Guľový pás má objem 2πrv.",
            "answer": false,
            "why": "2πrv je povrch (plášť) pásu."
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
          "4π/3",
          "32π/3",
          "36π",
          "288π",
          "4 000π/3"
        ],
        "items": [
          {
            "text": "r = 1",
            "answer": "4π/3"
          },
          {
            "text": "r = 2",
            "answer": "32π/3"
          },
          {
            "text": "r = 3",
            "answer": "36π"
          },
          {
            "text": "r = 6",
            "answer": "288π"
          },
          {
            "text": "r = 10",
            "answer": "4 000π/3"
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Odvoď z Archimedovej úvahy: valec s r a v = 2r má V = 2πr³ a plášť 4πr². Ako z toho vyplýva vzorec pre povrch gule a prečo objem gule je 2/3 objemu valca pri r = 3 cm?</p>",
        "model": "<strong>KONTROLA:</strong> Valec V = 54π, guľa 36π, 36π : 54π = 2/3. Povrch gule 36π sa rovná plášťu valca 2π · 3 · 6 = 36π."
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
            "text": "Vypočítaj V a S gule: a) r = 2 cm b) r = 5 cm c) r = 10 cm (presne a približne).",
            "answer": "a) V = 32π/3 ≈ 33,5 cm³, S = 16π ≈ 50,3 cm²<br>b) V = 500π/3 ≈ 523,6 cm³, S = 100π ≈ 314,2 cm²<br>c) V = 4 000π/3 ≈ 4188,8 cm³, S = 400π ≈ 1256,6 cm²"
          },
          {
            "level": "zaklad",
            "text": "Guľa má V = 36π cm³. Aký je jej polomer a povrch?",
            "answer": "r³ = 27, r = 3 cm, S = 36π cm²."
          },
          {
            "level": "zaklad",
            "text": "Guľa má S = 64π cm². Aký je polomer a objem?",
            "answer": "r² = 16, r = 4 cm, V = 256π/3 ≈ 268,1 cm³."
          },
          {
            "level": "zaklad",
            "text": "O koľko sa zväčší povrch a objem gule, ak jej polomer zdvojnásobíme?",
            "answer": "Povrch 4-krát, objem 8-krát."
          },
          {
            "level": "rozsirenie",
            "text": "Futbalová lopta má priemer 22 cm. Vypočítaj jej objem v litroch a plochu kože (približne).",
            "answer": "r = 11. V = 5 324π/3 ≈ 5575 cm³ ≈ 5,6 l. S = 484π ≈ 1520,5 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Guľa je vpísaná do kocky s hranou 6 cm. Aký podiel objemu kocky zaberá?",
            "answer": "r = 3, V = 36π, kocka 216. Podiel π/6 ≈ 52,4 %."
          },
          {
            "level": "rozsirenie",
            "text": "Guľu s polomerom 6 cm pretavíme na 8 rovnakých menších gúľ. Aký je ich polomer? Porovnaj súčet povrchov s povrchom pôvodnej gule.",
            "answer": "V = 288π, jedna 36π, r = 3. Povrch pôvodnej 144π, malých 8 · 36π = 288π, dvojnásobok."
          },
          {
            "level": "rozsirenie",
            "text": "Zem má polomer približne 6 371 km. Vypočítaj jej povrch v miliónoch km² (zaokrúhli).",
            "answer": "S = 4π · 6371² ≈ 510 mil. km²."
          },
          {
            "level": "bonus",
            "text": "Guľa r = 5: odsek výšky 2 cm. Vypočítaj objem odseku, vrchlík a povrch odseku.",
            "answer": "V = 52π/3 ≈ 54,5 cm³. Vrchlík 20π. Povrch 36π ≈ 113,1 cm²."
          },
          {
            "level": "bonus",
            "text": "Guľová vrstva medzi rovinami vo vzdialenostiach 3 a 4 cm od stredu gule r = 5 (na tej istej strane). Vypočítaj objem a plášť.",
            "answer": "v = 1, ρ₁ = 4, ρ₂ = 3. V = π · 1 · (48 + 27 + 1)/6 = 76π/6 = 38π/3 ≈ 39,8 cm³. Pás 10π."
          },
          {
            "level": "bonus",
            "text": "Pri akom polomere sa objem gule číselne rovná jej povrchu?",
            "answer": "4/3 πr³ = 4πr², r = 3."
          },
          {
            "level": "bonus",
            "text": "Dokáž, že pomer V : S gule je r : 3.",
            "answer": "V : S = (4/3 πr³) : (4πr²) = r/3."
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
        "text": "Vypočítaj V a S gule: a) r = 3 b) r = 6 c) r = 9 (presne).",
        "answer": "a) 36π, 36π<br>b) 288π, 144π<br>c) 972π, 324π"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj r: a) V = 36π b) S = 100π c) V = 4π/3.",
        "answer": "a) 3<br>b) 5<br>c) 1"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Guľa r = 4 cm: V a S približne (π = 3,14).",
        "answer": "V = 4/3 · 3,14 · 64 ≈ 267,9 cm³. S = 4 · 3,14 · 16 = 200,96 cm²."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Basketbalová lopta má obvod 75 cm. Vypočítaj jej polomer, povrch a objem (π = 3,14).",
        "answer": "r = 75 : 6,28 ≈ 11,94 cm. S = 4 · 3,14 · 11,94² ≈ 1 790,6 cm². V = 4/3 · 3,14 · 11,94³ ≈ 7 127 cm³."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Guľa je vpísaná do valca s r = 5 a v = 10. Vypočítaj objem a povrch oboch telies a porovnaj.",
        "answer": "Valec 250π, S = 150π. Guľa 500π/3 ≈ 166,7π, S = 100π. V gule 2/3 valca, S gule 2/3 povrchu valca (a rovná sa plášťu 100π)."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Vo vnútri duté gule s vonkajším polomerom 10 cm a vnútorným 8 cm: objem materiálu.",
        "answer": "V = 4/3 π (1 000 − 512) = 4/3 π · 488 = 1 952π/3 ≈ 2 044 cm³."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Z kocky s hranou 10 cm vysústružíme najväčšiu guľu. Aký objem sa stratí?",
        "answer": "r = 5, V = 500π/3 ≈ 523,6. Strata ≈ 476,4 cm³ (47,6 %)."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Guľa r = 6: koľkokrát väčší objem a povrch má než guľa r = 2?",
        "answer": "Koeficient 3: objem 27-krát, povrch 9-krát."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Koľko olovených guľôčok s r = 1 cm vznikne pretavením gule r = 5 cm?",
        "answer": "V = 500π/3, malá 4π/3. 125 guľôčok."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Polguľa s polomerom 10 cm: objem a celý povrch (so spodným kruhom).",
        "answer": "V = 2000π/3 ≈ 2 094,4 cm³. S = 2π · 100 + π · 100 = 300π ≈ 942,5 cm²."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Guľa r = 5: vrchlík výšky 2. Vypočítaj V odseku a povrch. Ako sa zmení V pri v = 5 (polguľa)?",
        "answer": "v = 2: V = 52π/3, S = 36π. v = 5: V = π · 25 · 10/3 = 250π/3 (polguľa), S = 50π + 25π = 75π."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Dokáž, že polguľa má objem 2/3 π r³.",
        "answer": "Polovica z 4/3 πr³ = 2/3 πr³. Aj z odseku: v = r: πr²(3r − r)/3 = 2πr³/3."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Pásmo guľovej plochy Zeme medzi rovnobežkami 0° a 30° severnej šírky (r = 6 371 km): výška pásu v = r · sin 30°. Aká časť povrchu Zeme to je?",
        "answer": "v = r/2. Plocha 2πr · r/2 = πr², čo je 1/4 celého povrchu (4πr²). 25 %."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Kocka opísaná guľe s polomerom r: pomer objemov gule a kocky.",
        "answer": "Hrana 2r, V kocky 8r³. Pomer (4/3 π) : 8 = π/6 ≈ 52,4 %."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Guľa s r = 6 cm je vpísaná do valca s r = 6, v = 12 a do kocky s hranou 12 cm. Vypočítaj objemy všetkých troch telies.",
        "answer": "Guľa 288π ≈ 904,8; valec π · 36 · 12 = 432π ≈ 1 357,2; kocka 12³ = 1 728. Pomer guľa : valec = 2 : 3."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Pre aký polomer sa povrch gule rovná povrchu kocky s hranou 6?",
        "answer": "4πr² = 216, r² = 54/π ≈ 17,19, r ≈ 4,15 cm."
      }
    ]
  }
});
