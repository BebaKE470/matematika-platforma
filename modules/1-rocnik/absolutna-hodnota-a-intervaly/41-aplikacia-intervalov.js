MathPlatform.registerModule({
  "id": "1-u04-h041",
  "teacher": {
    "placement": "1. ročník · Absolútna hodnota a intervaly · 41. hodina: Aplikácia intervalov",
    "prerequisites": [
      "učivo ZŠ: reálne čísla, porovnávanie čísel, číselná os a základné nerovnosti",
      "predchádzajúce učivo 1. ročníka: množiny a ich operácie, reálne čísla a presný matematický zápis"
    ],
    "planContent": [
      "V bunke obsahového štandardu tematického celku je v poskytnutom tematickom pláne iba text „Pridať / upraviť text“. Preto modul nevydáva žiadny doplnený text za oficiálny obsahový štandard; obsah hodiny vychádza z názvu témy a uvedeného výkonového štandardu."
    ],
    "planPerformance": [
      "Tematický plán uvádza pre celok: „žiak chápe význam absolútnej hodnoty reálneho čísla, žiak vie určiť a zakresliť interval na číselnej osi, žiak vykonáva operácie so zjednotením a prienikom intervalov, žiak aplikuje intervaly pri riešení praktických úloh.“"
    ],
    "goals": [
      "Kognitívny cieľ: žiak preloží praktickú podmienku na interval a interpretuje interval späť v kontexte úlohy.",
      "Afektívny cieľ: žiak vníma význam presnosti, hraníc a jednotiek v technickej praxi.",
      "Praktický cieľ: žiak rozhodne, či konkrétna nameraná hodnota patrí do prípustného rozsahu, a pri dvoch súčasných podmienkach použije prienik.",
      "Kritérium úspechu: žiak správne modeluje aspoň 4 z 5 praktických situácií a výsledok vyjadrí vetou s jednotkou."
    ],
    "competencies": [
      "matematická komunikácia a presné používanie symbolického jazyka",
      "logické a kritické myslenie; kontrola podmienok a hraničných bodov",
      "prechod medzi slovným, symbolickým a grafickým vyjadrením",
      "digitálna kompetencia pri účelnom použití interaktívnej platformy",
      "samostatnosť, spolupráca a vecné zdôvodnenie postupu"
    ],
    "enrichment": [
      "Návrh nového maturitného štandardu sa používa iba ako obohatenie spôsobu práce: absolútna hodnota ako pojem pri reálnych číslach, prechod medzi slovným, symbolickým a grafickým zápisom, interpretácia, kontrola a zdôvodnenie. Neurčuje poradie ani rozsah učiva."
    ],
    "flow": [
      "0–5 min – motivácia: rozsah prípustných rozmerov alebo teploty; diskusia, prečo jedna „ideálna“ hodnota nestačí.",
      "5–12 min – spoločný preklad slovnej podmienky do intervalu; dôraz na slová „vrátane“, „viac ako“, „najviac“.",
      "12–20 min – dve súčasné podmienky ako prienik intervalov; nadviazanie na 40. hodinu.",
      "20–35 min – platforma: technické rozsahy, rozhodovanie o prípustnosti, interpretácia výsledku.",
      "35–42 min – vlastná praktická situácia v zošite; možná krátka výmena vo dvojici a kontrola spolužiakom.",
      "42–45 min – spoločné zhrnutie: hranica, zátvorka, jednotka, význam výsledku."
    ],
    "diagnostics": [
      "či žiak číta slovné hraničné podmienky presne",
      "či pri praktickom výsledku uvádza jednotku a význam",
      "či pri dvoch súčasných obmedzeniach prirodzene volí prienik"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu; mobil nenahrádza ručné počítanie.",
      "Metódy a formy: riadený a heuristický rozhovor, demonštrácia s otázkami, problémová úloha, krátka práca vo dvojiciach, individuálna práca a formatívna spätná väzba; podľa charakteru hodiny sa ich pomer mení.",
      "Pomôcky: tabuľa, zošit, písacie potreby, číselná os alebo jej náčrt, projektor/interaktívna tabuľa a platforma; kalkulačka iba tam, kde výpočet nie je cieľom učenia.",
      "Medzipredmetové vzťahy: fyzika a odborné predmety – rozsahy, tolerancie, meranie a prípustné hodnoty; informatika – presný zápis podmienok.",
      "ŠVVP: podľa konkrétneho žiaka primerane predĺžiť čas, znížiť počet položiek bez zníženia jadra cieľa, ponechať viditeľnú číselnú os/vzor zápisu, zadanie čítať po krokoch a umožniť ústne zdôvodnenie, ak to vyplýva z podporných opatrení.",
      "Hodnotenie: priebežná slovná spätná väzba, konštruktívna korekcia chyby a záverečné sebahodnotenie; XP v platforme nie sú známka."
    ]
  },
  "student": {
    "title": "Aplikácia intervalov",
    "subtitle": "Téma 41 · Absolútna hodnota a intervaly",
    "intro": "Intervaly použijeme ako jazyk pre prípustné rozsahy, merania a dve podmienky, ktoré musia platiť súčasne.",
    "estimatedTime": "30–40 min",
    "activities": [
      {
        "id": "opakovanie",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Už vieš zapísať interval, rozlíšiť jeho krajné body a určiť prienik aj zjednotenie dvoch intervalov.</p><p>Dnes tieto zručnosti použijeme na reálne situácie — napríklad povolené rozmery alebo teploty.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "preložiť praktickú podmienku na interval a naopak",
          "rozhodnúť, či nameraná hodnota patrí do prípustného rozsahu",
          "spojiť dve súčasné podmienky pomocou prieniku"
        ]
      },
      {
        "id": "context",
        "type": "info",
        "phase": "POCHOP",
        "title": "Interval ako podmienka z praxe",
        "html": "<p>V technickej praxi často nehľadáme jednu jedinú hodnotu. Potrebujeme vedieť, <strong>ktoré hodnoty sú prípustné</strong>.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Dĺžka prvku môže byť od 199,5 mm do 200,5 mm vrátane.</p><p>Matematicky ide o interval <strong>⟨199,5; 200,5⟩</strong>.</p></div>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "postup-praxe",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Postup pri praktickej úlohe",
        "html": "<p>Interval môže vyjadrovať <strong>rozsah prípustných hodnôt</strong>.</p><p>Pri praktickej úlohe: 1. urč dolnú a hornú hranicu, 2. rozhodni, či hranice patria, 3. zapíš interval, 4. výsledok interpretuj v kontexte a s jednotkou.</p>"
      },
      {
        "id": "slova",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Slová, ktoré rozhodujú o zátvorke",
        "html": "<p>Pri praktických úlohách je najťažšie správne „prečítať“ slovo. Naučme sa ich rozlišovať:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Slová v texte</th><th>Znamená</th><th>Koniec intervalu</th></tr></thead><tbody><tr><td>aspoň, najmenej, minimálne, od … (vrátane)</td><td>x ≥ a</td><td>uzavretý ⟨a</td></tr><tr><td>najviac, maximálne, nanajvýš, do … (vrátane)</td><td>x ≤ b</td><td>uzavretý b⟩</td></tr><tr><td>viac ako, nad, väčšie ako</td><td>x &gt; a</td><td>otvorený (a</td></tr><tr><td>menej ako, pod, menšie ako</td><td>x &lt; b</td><td>otvorený b)</td></tr><tr><td>medzi a a b</td><td>a &lt; x &lt; b</td><td>oba otvorené (a; b)</td></tr></tbody></table></div><div class=\"warning\"><strong>Pozor:</strong> Slovo „od … do …“ samo o sebe nehovorí, či konce patria. Rozhoduje dodatok „vrátane“. Ak ho text neuvádza, treba sa opýtať alebo uviesť predpoklad.</div>",
        "remember": "Najprv zapíš nerovnosť slovami zo zadania, až potom zápis intervalu."
      },
      {
        "id": "skryte-hranice",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Skryté hranice a tolerancia",
        "html": "<p><strong>Skryté hranice.</strong> Niektoré veličiny nemôžu byť záporné: hmotnosť, dĺžka, vek, čas. Ak je zadané iba „hmotnosť je menšia ako 20 kg“, správny interval je <strong>(0; 20)</strong>, nie (−∞; 20).</p><p><strong>Tolerancia.</strong> Údaj 50 mm ± 0,2 mm znamená, že dĺžka sa od 50 mm líši najviac o 0,2 mm. Dolná hranica je 50 − 0,2 = 49,8, horná 50 + 0,2 = 50,2:</p><div class=\"logic-visual\"><svg viewBox=\"0 0 760 82\" role=\"img\" aria-label=\"Interval 49,8 až 50,2 okolo 50\"><line x1=\"45\" y1=\"34\" x2=\"725\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,34 715,29 715,39\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"279.99999999999875\" y1=\"28\" x2=\"279.99999999999875\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"279.99999999999875\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">49,8</text><line x1=\"385\" y1=\"28\" x2=\"385\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">50</text><line x1=\"490.00000000000125\" y1=\"28\" x2=\"490.00000000000125\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"490.00000000000125\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">50,2</text><line x1=\"279.99999999999875\" y1=\"34\" x2=\"490.00000000000125\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"279.99999999999875\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"490.00000000000125\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>50 mm ± 0,2 mm → ⟨49,8; 50,2⟩ mm</p><p>12 V ± 5 % → odchýlka je 0,05 · 12 = 0,6 V, interval je ⟨11,4; 12,6⟩ V</p></div>",
        "remember": "Tolerancia je interval so stredom v údaji. Dolnú hranicu dostaneš odčítaním odchýlky, hornú jej pripočítaním."
      },
      {
        "id": "kontrola-vysledku",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Ako si skontrolovať výsledok",
        "html": "<p>Pri každej úlohe z praxe urob tri rýchle skúšky:</p><ol class=\"steps\"><li>Dosaď jednu hodnotu <strong>zvnútra</strong> intervalu. Podmienke musí vyhovovať.</li><li>Dosaď hodnotu <strong>zvonka</strong> (tesne za koncom). Podmienke nesmie vyhovovať.</li><li>Dosaď <strong>samotný krajný bod</strong> a porovnaj so slovom „vrátane“ alebo „menej/viac ako“.</li></ol><p>Napríklad pre „aspoň 5 a menej ako 8“ → ⟨5; 8): číslo 6 vyhovuje, číslo 9 nie, číslo 5 vyhovuje (aspoň), číslo 8 nevyhovuje (menej ako).</p>"
      },
      {
        "id": "tech1",
        "type": "choice",
        "phase": "APLIKUJ",
        "skill": "modelovanie",
        "question": "Meraná dĺžka je prípustná od 49,8 mm do 50,2 mm vrátane. Ktorý interval to vyjadruje?",
        "options": [
          "⟨49,8; 50,2⟩",
          "(49,8; 50,2)",
          "⟨49,8; 50,2)"
        ],
        "answer": 0,
        "correct": "Správne. Obe hraničné hodnoty sú dovolené.",
        "hint": "Slovo „vrátane“ rozhoduje o krajných bodoch."
      },
      {
        "id": "tech2",
        "type": "choice",
        "phase": "APLIKUJ",
        "skill": "interpretácia",
        "question": "Prípustný interval je ⟨12; 18). Ktorá hodnota nie je prípustná?",
        "options": [
          "12",
          "17,9",
          "18"
        ],
        "answer": 2,
        "correct": "Áno. Pravý krajný bod 18 do intervalu nepatrí.",
        "hint": "Skontroluj zvlášť ľavý a pravý krajný bod."
      },
      {
        "id": "slovo1",
        "type": "choice",
        "phase": "APLIKUJ",
        "skill": "modelovanie",
        "question": "Cena musí byť viac ako 20 € a najviac 50 €. Ktorý zápis je správny?",
        "options": [
          "(20; 50⟩",
          "⟨20; 50⟩",
          "(20; 50)"
        ],
        "answer": 0,
        "correct": "Správne. „Viac ako 20“ → 20 nepatrí, „najviac 50“ → 50 patrí.",
        "hint": "Posudzuj osobitne každé slovo: „viac ako“ a „najviac“."
      },
      {
        "id": "tolerancia1",
        "type": "choice",
        "phase": "APLIKUJ",
        "skill": "modelovanie",
        "question": "Priemer ložiska má byť 25 mm ± 0,05 mm (krajné hodnoty sú dovolené). Ktorý interval vyjadruje prípustné priemery v mm?",
        "options": [
          "⟨24,5; 25,5⟩",
          "⟨24,95; 25,05⟩",
          "(24,95; 25,05)"
        ],
        "answer": 1,
        "correct": "Správne. 25 − 0,05 = 24,95 a 25 + 0,05 = 25,05, oba konce patria.",
        "hint": "Odchýlku 0,05 odpočítaj od 25 aj pripočítaj k 25 a pozri, či konce patria."
      },
      {
        "id": "vek1",
        "type": "choice",
        "phase": "ROZHODNI",
        "skill": "interpretácia",
        "question": "Deti od 6 do 15 rokov (vrátane oboch hraníc) platia zľavnený lístok. Ktorý vek (v rokoch) zľavu nedostane?",
        "options": [
          "6",
          "15",
          "16"
        ],
        "answer": 2,
        "correct": "Správne. Interval je ⟨6; 15⟩, číslo 16 už nepatrí.",
        "hint": "Zapíš interval ⟨6; 15⟩ a každú hodnotu skontroluj."
      },
      {
        "id": "rozsah-sort",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "interpretácia",
        "title": "Vyhovuje teplota?",
        "question": "Prípustná teplota je v intervale ⟨15; 25) °C. Rozhodni, či hodnota vyhovuje.",
        "labels": [
          "Vyhovuje",
          "Nevyhovuje"
        ],
        "items": [
          {
            "text": "15 °C",
            "answer": true,
            "why": "Ľavý koniec je uzavretý, 15 patrí do intervalu."
          },
          {
            "text": "25 °C",
            "answer": false,
            "why": "Pravý koniec je otvorený, 25 do intervalu nepatrí."
          },
          {
            "text": "24,99 °C",
            "answer": true,
            "why": "Je menšie ako 25 a väčšie ako 15."
          },
          {
            "text": "14,9 °C",
            "answer": false,
            "why": "Je menšie ako 15."
          },
          {
            "text": "20 °C",
            "answer": true,
            "why": "Leží vo vnútri intervalu."
          },
          {
            "text": "30 °C",
            "answer": false,
            "why": "Je väčšie ako 25."
          }
        ]
      },
      {
        "id": "cele-spolu",
        "type": "numberInput",
        "phase": "APLIKUJ",
        "skill": "prienik",
        "title": "Dve podmienky",
        "prompt": "Hodnota x musí spĺňať x ∈ ⟨3; 12) a zároveň x ∈ (7; 20⟩. Koľko celých čísel x vyhovuje obom podmienkam?",
        "validate": "exact",
        "answer": 4,
        "success": "Správne. Prienik je (7; 12), obsahuje 8, 9, 10, 11.",
        "hint": "Slovo „zároveň“ znamená prienik. Urči ho a potom spočítaj celé čísla, pozor na konce.",
        "reveal": "Správne je 4: prienik je (7; 12), v ňom sú celé čísla 8, 9, 10 a 11."
      },
      {
        "id": "odchylka",
        "type": "numberInput",
        "phase": "PREPOJ",
        "skill": "tolerancia",
        "title": "Odchýlka v tolerancii",
        "prompt": "Dĺžka dosky má byť v intervale ⟨119,7; 120,3⟩ cm. Aká je najväčšia prípustná odchýlka od 120 cm (v cm)?",
        "validate": "exact",
        "answer": 0.3,
        "success": "Správne. Od 120 je horná hranica vzdialená 0,3 cm a dolná hranica tiež 0,3 cm.",
        "hint": "Interval má stred 120. Aká je vzdialenosť stredu od konca intervalu?",
        "reveal": "Správne je 0,3: 120 − 119,7 = 0,3 a 120,3 − 120 = 0,3."
      },
      {
        "id": "two-conditions",
        "type": "info",
        "phase": "PREPOJ",
        "title": "Keď platia dve podmienky naraz",
        "html": "<p>Ak musí hodnota spĺňať <strong>dve podmienky súčasne</strong>, hľadáme prienik intervalov.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Projektová podmienka: x ∈ ⟨2; 8⟩.</p><p>Podmienka materiálu: x ∈ ⟨5; 10).</p><p>Spoločne teda musí platiť <strong>x ∈ ⟨5; 8⟩</strong>.</p></div>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "constraints",
        "type": "choice",
        "phase": "APLIKUJ",
        "skill": "modelovanie",
        "question": "Hodnota x musí spĺňať x ∈ ⟨−2; 6⟩ a zároveň x ∈ (1; 9). Ktorý interval spĺňa obe podmienky?",
        "options": [
          "⟨−2; 9)",
          "(1; 6⟩",
          "⟨1; 6⟩"
        ],
        "answer": 1,
        "correct": "Správne. Ide o prienik: 1 nepatrí, 6 patrí.",
        "hint": "Slovo „zároveň“ znamená, že hodnota musí patriť do oboch intervalov."
      },
      {
        "id": "decision",
        "type": "choice",
        "phase": "ROZHODNI",
        "skill": "kritické myslenie",
        "question": "Predpis povoľuje teplotu v intervale ⟨15; 25⟩ °C. Namerali 25,1 °C. Ktoré hodnotenie je správne?",
        "options": [
          "Vyhovuje, lebo je približne 25 °C.",
          "Vyhovuje, lebo pravý koniec je uzavretý.",
          "Nevyhovuje, lebo 25,1 > 25."
        ],
        "answer": 2,
        "correct": "Správne. Uzavretý koniec zahŕňa 25, nie hodnoty väčšie ako 25.",
        "hint": "Porovnaj nameranú hodnotu s presnou hornou hranicou."
      },
      {
        "id": "explain",
        "type": "selfWrite",
        "phase": "VYSVETLI",
        "skill": "interpretácia",
        "title": "Výsledok nestačí – interpretuj ho",
        "prompt": "V úlohe vyšiel prípustný interval ⟨5; 8⟩ m. Napíš jednu vetu, ktorá tento výsledok vysvetlí človeku bez intervalového zápisu.",
        "model": "Prípustné sú všetky hodnoty od 5 m do 8 m vrátane oboch hraničných hodnôt."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Bez mobilu",
        "html": "<p>Vymysli vlastnú technickú alebo bežnú situáciu, v ktorej je povolený určitý rozsah hodnôt. Zapíš slovnú podmienku, interval, jednoduchú číselnú os a jednu hodnotu, ktorá podmienku nespĺňa.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: aplikácia intervalov",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita, vždy aj s jednotkou. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Zapíš interval: a) výška je najmenej 140 cm a najviac 190 cm b) teplota je nižšia ako 5 °C c) cena je viac ako 3 € d) čas je od 2 s do 4 s vrátane",
            "answer": "a) ⟨140; 190⟩ cm<br>b) (−∞; 5) °C<br>c) (3; ∞) €<br>d) ⟨2; 4⟩ s"
          },
          {
            "level": "zaklad",
            "text": "Patrí hodnota do rozsahu? a) 7,5 do ⟨7; 8) b) 8 do ⟨7; 8) c) 0 do (0; 10⟩ d) 10 do (0; 10⟩",
            "answer": "a) áno<br>b) nie<br>c) nie<br>d) áno"
          },
          {
            "level": "zaklad",
            "text": "Napätie batérie je prípustné v intervale ⟨3,0; 4,2⟩ V. Vyhovuje 4,25 V? A 3,0 V?",
            "answer": "4,25 V nevyhovuje (je väčšie ako 4,2).<br>3,0 V vyhovuje (ľavý koniec patrí)."
          },
          {
            "level": "zaklad",
            "text": "Preveď do slov (aj s jednotkou): a) x ∈ (2; 6⟩ m b) x ∈ ⟨0; 100⟩ %",
            "answer": "a) x je viac ako 2 m a najviac 6 m<br>b) x je aspoň 0 % a najviac 100 %"
          },
          {
            "level": "rozsirenie",
            "text": "Obchod A predáva tovar za ceny z intervalu (300; 700⟩ €, obchod B za ceny z ⟨150; 450) €. Rozpočet je ⟨0; 400⟩ €. a) Ktoré ceny z A sa zmestia do rozpočtu? b) Ktoré ceny z B? c) Ktoré ceny ponúkajú oba obchody?",
            "answer": "a) (300; 700⟩ ∩ ⟨0; 400⟩ = (300; 400⟩<br>b) ⟨150; 450) ∩ ⟨0; 400⟩ = ⟨150; 400⟩<br>c) (300; 700⟩ ∩ ⟨150; 450) = (300; 450)"
          },
          {
            "level": "rozsirenie",
            "text": "Most je dovolený pre vozidlá s hmotnosťou menšou ako 12 t a výškou najviac 3,8 m. Nákladiak má 11,9 t a výšku 3,85 m. Prejde? Ktorá podmienka rozhoduje?",
            "answer": "Hmotnosť 11,9 ∈ (0; 12) vyhovuje. Výška 3,85 ∉ (0; 3,8⟩ nevyhovuje. Neprejde, rozhoduje výška."
          },
          {
            "level": "rozsirenie",
            "text": "Skrutka má mať priemer 8 mm ± 0,1 mm. Ktoré namerané hodnoty vyhovujú? 7,92; 8,1; 8,11; 7,9",
            "answer": "Interval je ⟨7,9; 8,1⟩. Vyhovujú 7,92; 8,1 a 7,9. Hodnota 8,11 nevyhovuje."
          },
          {
            "level": "rozsirenie",
            "text": "Žiak napísal pre „viac ako 18 a najviac 65 rokov“ interval ⟨18; 65⟩. Oprav a vysvetli.",
            "answer": "Správne je (18; 65⟩. „Viac ako 18“ znamená, že 18 nepatrí, preto má byť pri 18 otvorená zátvorka."
          },
          {
            "level": "bonus",
            "text": "Skupina A má vek v (8; 15⟩ rokoch, skupina B v ⟨12; 18). Ktorý vek patrí do oboch skupín? Koľko celých rokov to je?",
            "answer": "Prienik je ⟨12; 15⟩. Celé roky: 12, 13, 14, 15, teda 4."
          },
          {
            "level": "bonus",
            "text": "Vlak odchádza o 8:00. Cestujúci príde na stanicu najskôr 20 minút a najneskôr 5 minút pred odchodom. Zapíš interval príchodu v minútach vzhľadom na 8:00 (záporné = pred).",
            "answer": "⟨−20; −5⟩ minút, teda od 7:40 po 7:55 vrátane."
          },
          {
            "level": "bonus",
            "text": "Interval ⟨a; 40⟩ má dĺžku 15. Nájdi a. Aký je jeho stred?",
            "answer": "a = 40 − 15 = 25. Stred je (25 + 40) : 2 = 32,5."
          },
          {
            "level": "bonus",
            "text": "Vymysli situáciu, v ktorej dve podmienky vedú na prázdny prienik. Čo to znamená pre riešenie praktického problému?",
            "answer": "Napríklad: súčiastka musí mať teplotu v ⟨1; 4) °C a zároveň v ⟨4; 9⟩ °C. Prienik je ∅, takže žiadna hodnota nevyhovuje obom podmienkam naraz a treba zmeniť podmienky."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "modelovanie rozsahu intervalom",
          "prienik dvoch podmienok",
          "interpretácia výsledku s jednotkou"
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
        "text": "Zapíš interval: a) hodnota je aspoň 12 a najviac 20 b) viac ako −5 a menej ako 5 c) menej ako 100 d) aspoň 0,3",
        "answer": "a) ⟨12; 20⟩<br>b) (−5; 5)<br>c) (−∞; 100)<br>d) ⟨0,3; ∞)"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vyjadri slovami: a) x ∈ ⟨3; 9) b) x ∈ (−2; 4⟩ c) x ∈ ⟨7; ∞) d) x ∈ (−∞; 0)",
        "answer": "a) x je aspoň 3 a menej ako 9<br>b) x je viac ako −2 a najviac 4<br>c) x je aspoň 7<br>d) x je menšie ako 0"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Teplota pacienta je v norme ⟨36,0; 37,2⟩ °C. Vyhovuje 36,0; 37,2; 37,3; 35,9; 36,6?",
        "answer": "Vyhovujú 36,0; 37,2 a 36,6. Hodnoty 37,3 a 35,9 nevyhovujú."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zapíš toleranciu ako interval: a) 40 mm ± 0,5 mm b) 2,5 kg ± 50 g (v kg) c) 12 V ± 5 % d) 150 cm ± 2 cm",
        "answer": "a) ⟨39,5; 40,5⟩ mm<br>b) ⟨2,45; 2,55⟩ kg<br>c) 0,05 · 12 = 0,6, teda ⟨11,4; 12,6⟩ V<br>d) ⟨148; 152⟩ cm"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Urči interval, ktorý spĺňa obe podmienky naraz: a) x ∈ ⟨2; 9⟩ a x ∈ (5; 12) b) x ∈ (−∞; 4) a x ∈ ⟨−1; ∞) c) x ∈ ⟨0; 3) a x ∈ ⟨3; 6⟩ d) x ∈ (1; 8⟩, x ∈ ⟨4; 10)",
        "answer": "a) (5; 9⟩<br>b) ⟨−1; 4)<br>c) ∅<br>d) ⟨4; 8⟩"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Pešia zóna povoľuje vozidlá s dĺžkou najviac 5 m, šírkou menej ako 2,1 m a výškou najviac 2 m. Ktoré vozidlá môžu vojsť (dĺžka × šírka × výška v m)? a) 4,9 × 2,1 × 1,5 b) 4,8 × 2,05 × 1,95 c) 5,0 × 2,0 × 2,0 d) 5,1 × 1,8 × 1,9",
        "answer": "Podmienky: dĺžka ∈ (0; 5⟩, šírka ∈ (0; 2,1), výška ∈ (0; 2⟩.<br>a) nie (šírka 2,1 nie je menšia ako 2,1)<br>b) áno<br>c) áno<br>d) nie (dĺžka 5,1 > 5)"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Rezistor 220 Ω má toleranciu 10 %. Zapíš interval a rozhodni, ktoré namerané hodnoty vyhovujú: 195 Ω, 198 Ω, 220 Ω, 242 Ω, 243 Ω.",
        "answer": "Odchýlka 0,1 · 220 = 22, interval ⟨198; 242⟩ Ω. Vyhovujú 198, 220 a 242, nevyhovujú 195 a 243."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Tričko stojí od 8 € do 15 € vrátane. Máš menej ako 12 €. Za aké ceny ho môžeš kúpiť? Koľko celých eur to je?",
        "answer": "⟨8; 15⟩ ∩ (0; 12) = ⟨8; 12). Celé eurá: 8, 9, 10, 11, teda 4."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Autobus mešká najviac 12 minút a nikdy nepríde skôr. Plánovaný príchod je o 14:30. Zapíš interval skutočného príchodu v minútach po 14:00. Vyhovuje príchod o 14:41?",
        "answer": "⟨30; 42⟩ minút. 14:41 je 41 minút po 14:00, 41 ∈ ⟨30; 42⟩, teda vyhovuje."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "V článku je napísané: „Teplota v miestnosti je v intervale (21; 24), preto sú prípustné aj 21 °C a 24 °C.“ Nájdi chybu a oprav ju.",
        "answer": "Zápis (21; 24) znamená, že 21 aj 24 nepatria. Ak majú byť prípustné aj 21 a 24, treba zapísať ⟨21; 24⟩."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Rozpätie krovu x musí spĺňať: projekt x ∈ ⟨4,5; 9⟩ m, predajné rozmery dreva x ∈ ⟨6; 12⟩ m a norma x ∈ (5,5; 8,5⟩ m. Zapíš všetky vyhovujúce rozpätia.",
        "answer": "⟨4,5; 9⟩ ∩ ⟨6; 12⟩ = ⟨6; 9⟩, ďalej ∩ (5,5; 8,5⟩ = ⟨6; 8,5⟩."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 5,
        "text": "V predošlej úlohe sa dá rozpätie dodať iba v celých metroch. Ktoré hodnoty prichádzajú do úvahy?",
        "answer": "V ⟨6; 8,5⟩ sú celé čísla 6, 7, 8. Sú to 3 hodnoty."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Pre ktoré a má prienik ⟨1; 6⟩ ∩ ⟨a; 9⟩ dĺžku aspoň 2 (ak a ≤ 6)?",
        "answer": "Prienik je ⟨max(1; a); 6⟩ a jeho dĺžka je 6 − max(1; a). Podmienka 6 − max(1; a) ≥ 2 znamená max(1; a) ≤ 4, teda a ≤ 4."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Dodávateľ A dodá tyče dĺžky ⟨100; 160⟩ cm, dodávateľ B ⟨140; 220) cm. Potrebuješ tyč, ktorú dodá aspoň jeden dodávateľ a ktorá je kratšia ako 150 cm. Zapíš interval.",
        "answer": "A ∪ B = ⟨100; 220), ďalej ∩ (0; 150) = ⟨100; 150)."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Vymysli vlastnú situáciu s dvoma podmienkami zadanými intervalmi. Zapíš oba intervaly, ich prienik a vysvetli ho slovami s jednotkou.",
        "answer": "Samostatná odpoveď. Kontrola: obe podmienky sú správne zapísané, prienik je určený správne vrátane krajných bodov a vysvetlenie obsahuje jednotku."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Sklad A je udržiavaný v teplote ⟨2; 8⟩ °C, sklad B v ⟨5; 12⟩ °C. Zásielka sa prepravuje kamiónom, v ktorom musí byť teplota vhodná pre oba sklady. Urči interval. Je kamión s kolísaním teploty ⟨5,5; 7,5⟩ °C v poriadku?",
        "answer": "⟨2; 8⟩ ∩ ⟨5; 12⟩ = ⟨5; 8⟩ °C. Interval ⟨5,5; 7,5⟩ leží celý v ⟨5; 8⟩, teda kamión je v poriadku."
      }
    ]
  }
});
