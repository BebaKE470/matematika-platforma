MathPlatform.registerModule({
  "id": "1-u04-h039",
  "teacher": {
    "placement": "1. ročník · Absolútna hodnota a intervaly · 39. hodina: Intervaly",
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
      "Kognitívny cieľ: žiak vysvetlí pojem interval, rozlíši otvorený, uzavretý a polootvorený interval a prechádza medzi intervalovým a nerovnostným zápisom.",
      "Afektívny cieľ: žiak dbá na presnosť hraničných podmienok a prijíma potrebu kontrolovať každý krajný bod osobitne.",
      "Praktický cieľ: žiak zakreslí interval na číselnej osi s korektným označením krajných bodov.",
      "Kritérium úspechu: žiak správne preloží aspoň 4 z 5 zápisov medzi slovným opisom, nerovnosťou, intervalom a číselnou osou."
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
      "0–5 min – motivácia rozsahom prípustných hodnôt; nadviazať na množiny a číselnú os.",
      "5–15 min – zaviesť pojem interval; až potom zátvorky a ich význam. Osobitne vysvetliť, že ±∞ nie sú krajné reálne čísla.",
      "15–25 min – spoločné zakresľovanie otvorených, uzavretých a polootvorených intervalov; žiaci slovne komentujú krajné body.",
      "25–37 min – platforma: prevody medzi reprezentáciami, chyba pri nekonečne, krátke vlastné vysvetlenie.",
      "37–42 min – ručné zakreslenie troch intervalov a zápis nerovností bez mobilu.",
      "42–45 min – spoločná kontrola hraničných bodov, sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak nezamieňa otvorenú a uzavretú zátvorku",
      "či pri nekonečne nepoužíva uzavretý koniec",
      "či vie z grafického zápisu vytvoriť nerovnosť a naopak"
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
    "title": "Intervaly",
    "subtitle": "Téma 39 · Absolútna hodnota a intervaly",
    "intro": "Interval nebude iba zápis v zátvorkách. Budeme medzi sebou prepájať slovný opis, nerovnosť, zápis a číselnú os.",
    "estimatedTime": "30–40 min",
    "activities": [
      {
        "id": "opakovanie",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Na minulej hodine sme zaviedli absolútnu hodnotu ako vzdialenosť čísla od nuly a zápis |x|.</p><p>Už tiež vieš porovnávať reálne čísla pomocou nerovností a pracovať s číselnou osou.</p><p>Dnes tieto nerovnosti spojíme do jedného zápisu — intervalu.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vysvetliť pojem interval a rozlíšiť otvorený, uzavretý a polootvorený interval",
          "prechádzať medzi zápisom nerovnosťou a intervalom",
          "zakresliť interval na číselnej osi"
        ]
      },
      {
        "id": "situation",
        "type": "info",
        "phase": "POCHOP",
        "title": "Od jednotlivých čísel k celému rozsahu",
        "html": "<p>Predstav si prípustnú teplotu od <strong>18 °C do 22 °C vrátane</strong>. Nejde o štyri alebo päť vybraných čísel, ale o všetky reálne hodnoty medzi 18 a 22.</p><p>Takúto množinu čísel budeme zapisovať pomocou <strong>intervalu</strong>.</p>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "interval-intro",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Nový pojem a nové zátvorky",
        "html": "<p><strong>Interval</strong> je súvislá časť reálnej číselnej osi.</p><div class=\"term-list\"><div class=\"term-item no-symbol\"><div class=\"term-name\">⟨a; b⟩</div><p class=\"term-rule\">Oba krajné body patria do intervalu (uzavretý interval).</p></div><div class=\"term-item no-symbol\"><div class=\"term-name\">(a; b)</div><p class=\"term-rule\">Krajné body nepatria do intervalu (otvorený interval).</p></div><div class=\"term-item no-symbol\"><div class=\"term-name\">⟨a; b) alebo (a; b⟩</div><p class=\"term-rule\">Patrí iba jeden krajný bod.</p></div></div><div class=\"formula\">Pri nekonečne píšeme vždy otvorenú zátvorku.<span class=\"formula-note\">Napr. (−∞; 3⟩, pretože ∞ ani −∞ nie sú reálne čísla a nie sú krajnými bodmi intervalu.</span></div>"
      },
      {
        "id": "visual",
        "type": "info",
        "phase": "POCHOP",
        "title": "Ako zátvorka súvisí s bodom",
        "html": "<div class=\"logic-visual\"><svg viewBox=\"0 0 760 210\"><line x1=\"80\" y1=\"105\" x2=\"680\" y2=\"105\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"240\" y1=\"92\" x2=\"240\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"520\" y1=\"92\" x2=\"520\" y2=\"118\" stroke=\"currentColor\" stroke-width=\"2\"/><line x1=\"240\" y1=\"105\" x2=\"520\" y2=\"105\" stroke=\"currentColor\" stroke-width=\"8\"/><circle cx=\"240\" cy=\"105\" r=\"9\" fill=\"currentColor\"/><circle cx=\"520\" cy=\"105\" r=\"9\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><g fill=\"currentColor\" font-family=\"system-ui\" font-size=\"20\"><text x=\"230\" y=\"150\">2</text><text x=\"510\" y=\"150\">6</text><text x=\"300\" y=\"55\">⟨2; 6)</text></g></svg></div><p>Plný bod pri 2 znamená: 2 patrí. Prázdny bod pri 6 znamená: 6 nepatrí.</p>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "vsetky-typy",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Všetky druhy intervalov na jednom mieste",
        "html": "<p>Pri každom konci sa pýtaj: <strong>patrí tento bod do množiny?</strong> Ak áno, zátvorka je uzavretá ⟨ ⟩ a bod na osi je plný. Ak nie, zátvorka je otvorená ( ) a bod na osi je prázdny.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Nerovnosť</th><th>Interval</th><th>Slovne</th></tr></thead><tbody><tr><td>1 ≤ x ≤ 4</td><td>⟨1; 4⟩</td><td>od 1 po 4 vrátane oboch</td></tr><tr><td>1 &lt; x &lt; 4</td><td>(1; 4)</td><td>medzi 1 a 4, bez oboch</td></tr><tr><td>1 &lt; x ≤ 4</td><td>(1; 4⟩</td><td>viac ako 1, najviac 4</td></tr><tr><td>1 ≤ x &lt; 4</td><td>⟨1; 4)</td><td>aspoň 1, menej ako 4</td></tr><tr><td>x ≥ 2</td><td>⟨2; ∞)</td><td>aspoň 2</td></tr><tr><td>x &gt; 2</td><td>(2; ∞)</td><td>viac ako 2</td></tr><tr><td>x ≤ −1</td><td>(−∞; −1⟩</td><td>najviac −1</td></tr><tr><td>x &lt; −1</td><td>(−∞; −1)</td><td>menej ako −1</td></tr></tbody></table></div><div class=\"logic-visual\"><svg viewBox=\"0 0 760 268\" role=\"img\" aria-label=\"Štyri intervaly na číselnej osi\"><line x1=\"45\" y1=\"34\" x2=\"725\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,34 715,29 715,39\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"175\" y1=\"28\" x2=\"175\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"175\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"280\" y1=\"28\" x2=\"280\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"280\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"28\" x2=\"385\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"490\" y1=\"28\" x2=\"490\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"490\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"595\" y1=\"28\" x2=\"595\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"595\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"40\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">⟨1; 4⟩</text><line x1=\"332.5\" y1=\"34\" x2=\"490\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"332.5\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"490\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"96\" x2=\"725\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,96 715,91 715,101\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"175\" y1=\"90\" x2=\"175\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"175\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"280\" y1=\"90\" x2=\"280\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"280\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"90\" x2=\"385\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"490\" y1=\"90\" x2=\"490\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"490\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"595\" y1=\"90\" x2=\"595\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"595\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"102\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">(1; 4)</text><line x1=\"332.5\" y1=\"96\" x2=\"490\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"332.5\" cy=\"96\" r=\"8\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"490\" cy=\"96\" r=\"8\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"158\" x2=\"725\" y2=\"158\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,158 715,153 715,163\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"175\" y1=\"152\" x2=\"175\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"175\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"280\" y1=\"152\" x2=\"280\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"280\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"152\" x2=\"385\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"490\" y1=\"152\" x2=\"490\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"490\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"595\" y1=\"152\" x2=\"595\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"595\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"164\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">⟨2; ∞)</text><line x1=\"385\" y1=\"158\" x2=\"725\" y2=\"158\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"385\" cy=\"158\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"220\" x2=\"725\" y2=\"220\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,220 715,215 715,225\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"175\" y1=\"214\" x2=\"175\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"175\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"280\" y1=\"214\" x2=\"280\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"280\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"214\" x2=\"385\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"490\" y1=\"214\" x2=\"490\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"490\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"595\" y1=\"214\" x2=\"595\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"595\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"226\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">(−∞; −1⟩</text><line x1=\"45\" y1=\"220\" x2=\"227.5\" y2=\"220\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"227.5\" cy=\"220\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></div><p>Množinu všetkých reálnych čísel zapíšeme ako <strong>ℝ = (−∞; ∞)</strong>.</p>",
        "remember": "Pri −∞ a ∞ je vždy otvorená zátvorka, pretože nekonečno nie je číslo, ktoré by mohlo do intervalu patriť."
      },
      {
        "id": "interval-pravidla",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Na čo si dať pozor pri zápise",
        "html": "<ul><li>Menšie číslo píšeme vľavo: ⟨2; 5⟩, nie ⟨5; 2⟩.</li><li>Čísla oddeľujeme bodkočiarkou. Zápis (4, 5) by mohol znamenať desatinné číslo 4,5, preto píšeme (4; 5).</li><li><strong>Dĺžka intervalu</strong> s koncami a &lt; b je b − a. Napríklad ⟨−3; 5⟩ má dĺžku 5 − (−3) = 8.</li></ul><div class=\"warning\"><strong>Pozor:</strong> Interval ⟨1; 3⟩ nie je to isté ako množina {1, 2, 3}. Interval obsahuje <strong>všetky</strong> reálne čísla od 1 po 3, teda aj 1,5 či √2. Množina {1, 2, 3} má iba tri čísla.</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Celé čísla v intervale ⟨−2; 3): −2, −1, 0, 1, 2 (číslo 3 nepatrí). Je ich 5.</p><p>Interval (2; 5⟩ nemá najmenší prvok, lebo ku každému číslu väčšiemu ako 2 nájdeme ešte menšie, napríklad ich priemer s 2. Najväčší prvok je 5.</p></div>"
      },
      {
        "id": "read1",
        "type": "choice",
        "phase": "OVER",
        "skill": "presný zápis",
        "question": "Ktorý interval vyjadruje podmienku 2 ≤ x < 6?",
        "options": [
          "(2; 6)",
          "⟨2; 6⟩",
          "⟨2; 6)"
        ],
        "answer": 2,
        "correct": "Správne. Dvojka patrí, šestka nepatrí.",
        "hint": "Pri každom krajnom bode sa osobitne opýtaj: patrí alebo nepatrí?"
      },
      {
        "id": "read2",
        "type": "choice",
        "phase": "OVER",
        "skill": "presný zápis",
        "question": "Ktorá nerovnosť zodpovedá intervalu (−3; 5⟩?",
        "options": [
          "−3 < x ≤ 5",
          "−3 ≤ x ≤ 5",
          "−3 < x < 5"
        ],
        "answer": 0,
        "correct": "Áno. −3 nepatrí, 5 patrí.",
        "hint": "Otvorená zátvorka znamená ostrú nerovnosť; uzavretá znamená, že bod patrí."
      },
      {
        "id": "infinity",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Ktorý zápis je správny pre všetky reálne čísla x ≤ 4?",
        "options": [
          "⟨−∞; 4⟩",
          "(−∞; 4⟩",
          "(−∞; 4)"
        ],
        "answer": 1,
        "correct": "Správne. Pri −∞ je zátvorka otvorená a číslo 4 do množiny patrí.",
        "hint": "Nekonečno nie je reálne číslo, preto pri ňom nemôže byť uzavretý koniec."
      },
      {
        "id": "patri",
        "type": "choice",
        "phase": "OVER",
        "skill": "krajné body",
        "question": "Ktoré z čísel patrí do intervalu (−2; 3⟩?",
        "options": [
          "−2",
          "3",
          "−3"
        ],
        "answer": 1,
        "correct": "Správne. Pravý koniec je uzavretý, preto 3 patrí. Číslo −2 nepatrí, lebo ľavý koniec je otvorený.",
        "hint": "Skontroluj osobitne, či je zátvorka pri −2 a pri 3 otvorená alebo uzavretá."
      },
      {
        "id": "cele-v-intervale",
        "type": "choice",
        "phase": "OVER",
        "skill": "krajné body",
        "question": "Koľko celých čísel patrí do intervalu ⟨−2; 3)?",
        "options": [
          "4",
          "6",
          "5"
        ],
        "answer": 2,
        "correct": "Správne: −2, −1, 0, 1, 2. Číslo 3 nepatrí.",
        "hint": "Vypíš celé čísla od ľavého konca k pravému a skontroluj, či patria oba konce."
      },
      {
        "id": "interval-vs-mnozina",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak tvrdí: „⟨1; 3⟩ a {1, 2, 3} sú to isté.“ Prečo to nie je pravda?",
        "options": [
          "Nie je to pravda, lebo ⟨1; 3⟩ má menej čísel.",
          "Je to pravda, lebo oba zápisy začínajú číslom 1 a končia číslom 3.",
          "Interval obsahuje aj čísla ako 1,5 alebo √2, množina {1, 2, 3} má len tri čísla."
        ],
        "answer": 2,
        "correct": "Presne. Interval je súvislá časť osi, a obsahuje preto nekonečne veľa čísel.",
        "hint": "Patrí číslo 1,5 do ⟨1; 3⟩? A patrí do množiny {1, 2, 3}?"
      },
      {
        "id": "sprav-zapis",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "presný zápis",
        "title": "Je zápis správny?",
        "question": "Rozhodni, či je zápis intervalu správny.",
        "labels": [
          "Správny",
          "Nesprávny"
        ],
        "items": [
          {
            "text": "(−∞; 5⟩",
            "answer": true,
            "why": "Pri −∞ je otvorená zátvorka, číslo 5 patrí."
          },
          {
            "text": "⟨−∞; 5⟩",
            "answer": false,
            "why": "Pri −∞ nemôže byť uzavretá zátvorka, nekonečno nie je číslo."
          },
          {
            "text": "⟨5; 2⟩",
            "answer": false,
            "why": "Menšie číslo patrí doľava: ⟨2; 5⟩."
          },
          {
            "text": "⟨1,5; 4)",
            "answer": true,
            "why": "Desatinné číslo oddeľujeme bodkočiarkou od druhého konca."
          },
          {
            "text": "(3; ∞⟩",
            "answer": false,
            "why": "Pri ∞ je vždy otvorená zátvorka: (3; ∞)."
          },
          {
            "text": "(−1; 1)",
            "answer": true,
            "why": "Všetky čísla medzi −1 a 1 bez oboch koncov."
          }
        ]
      },
      {
        "id": "dlzka",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "dĺžka intervalu",
        "title": "Dĺžka intervalu",
        "prompt": "Aká je dĺžka intervalu ⟨−3; 5)?",
        "validate": "exact",
        "answer": 8,
        "success": "Správne: 5 − (−3) = 8. Zátvorky pri koncoch dĺžku nemenia.",
        "hint": "Od koncového bodu odpočítaj začiatočný: b − a. Pozor na záporné číslo.",
        "reveal": "Správne je 8: 5 − (−3) = 5 + 3 = 8."
      },
      {
        "id": "preklad-zapisov",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "prevod medzi zápismi",
        "title": "Rovnaká množina, rôzny zápis",
        "labels": [
          "⟨−4; 6)",
          "(−5; 5)",
          "(2; ∞)",
          "(−∞; 0⟩",
          "⟨−5; 5⟩",
          "(−∞; 2)"
        ],
        "items": [
          {
            "text": "−4 ≤ x < 6",
            "answer": "⟨−4; 6)"
          },
          {
            "text": "−5 < x < 5",
            "answer": "(−5; 5)"
          },
          {
            "text": "x > 2",
            "answer": "(2; ∞)"
          },
          {
            "text": "x ≤ 0",
            "answer": "(−∞; 0⟩"
          },
          {
            "text": "−5 ≤ x ≤ 5",
            "answer": "⟨−5; 5⟩"
          },
          {
            "text": "x < 2",
            "answer": "(−∞; 2)"
          }
        ]
      },
      {
        "id": "explain",
        "type": "selfWrite",
        "phase": "VYSVETLI",
        "skill": "matematická komunikácia",
        "title": "Prelož zápis do slov",
        "prompt": "Vysvetli vlastnými slovami, čo znamená x ∈ ⟨−2; 3).",
        "model": "Číslo x je aspoň −2 a zároveň je menšie ako 3; teda −2 ≤ x < 3."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Bez mobilu",
        "html": "<p>V zošite zakresli na tri samostatné číselné osi intervaly <strong>⟨−4; 1⟩</strong>, <strong>(0; 5)</strong> a <strong>(−∞; 2⟩</strong>. Ku každému napíš aj nerovnosť.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: intervaly",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu. Úlohy sú rozdelené podľa náročnosti: základ, rozšírenie, bonus.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Zapíš ako interval: a) 1 ≤ x ≤ 6 b) −3 < x < 0 c) x ≥ 4 d) x < −2",
            "answer": "a) ⟨1; 6⟩<br>b) (−3; 0)<br>c) ⟨4; ∞)<br>d) (−∞; −2)"
          },
          {
            "level": "zaklad",
            "text": "Zapíš nerovnosťou: a) (−1; 7⟩ b) ⟨0; 3) c) (5; ∞) d) (−∞; 8⟩",
            "answer": "a) −1 &lt; x ≤ 7<br>b) 0 ≤ x &lt; 3<br>c) x &gt; 5<br>d) x ≤ 8"
          },
          {
            "level": "zaklad",
            "text": "Zakresli na číselnú os: a) ⟨−2; 3) b) (1; 6) c) (−∞; 0⟩. Použi plný bod, ak číslo patrí, a prázdny, ak nepatrí.",
            "answer": "a) plný bod v −2, prázdny v 3, medzi nimi vyfarbená čiara<br>b) prázdne body v 1 aj 6<br>c) plný bod v 0, čiara od 0 doľava so šípkou"
          },
          {
            "level": "zaklad",
            "text": "Patrí číslo do intervalu? a) 4 do ⟨1; 4) b) −1 do (−3; 0) c) 0 do (−∞; 0) d) 2,5 do ⟨2; 3⟩",
            "answer": "a) nie (pravý koniec je otvorený)<br>b) áno<br>c) nie (0 je otvorený koniec)<br>d) áno"
          },
          {
            "level": "rozsirenie",
            "text": "Koľko celých čísel patrí do intervalu: a) ⟨−3; 2) b) (−3; 2⟩ c) (−3; 2) d) ⟨−3; 2⟩",
            "answer": "a) −3, −2, −1, 0, 1: 5 čísel<br>b) −2, −1, 0, 1, 2: 5 čísel<br>c) −2, −1, 0, 1: 4 čísla<br>d) −3 až 2: 6 čísel"
          },
          {
            "level": "rozsirenie",
            "text": "Zapíš interval: a) teplota je aspoň 5 °C a najviac 12 °C b) hmotnosť balíka je menšia ako 20 kg (hmotnosť je kladná) c) vek je aspoň 18 rokov d) rýchlosť je najviac 50 km/h (rýchlosť nie je záporná)",
            "answer": "a) ⟨5; 12⟩<br>b) (0; 20)<br>c) ⟨18; ∞)<br>d) ⟨0; 50⟩"
          },
          {
            "level": "rozsirenie",
            "text": "Žiak prepísal nerovnosti na intervaly. Oprav chyby: a) x ≥ 3 → (3; ∞) b) 2 < x ≤ 5 → ⟨2; 5⟩ c) x < 0 → (−∞; 0⟩ d) −1 ≤ x < 1 → ⟨−1; 1⟩",
            "answer": "a) ⟨3; ∞)<br>b) (2; 5⟩<br>c) (−∞; 0)<br>d) ⟨−1; 1)"
          },
          {
            "level": "rozsirenie",
            "text": "Má interval (2; 5⟩ najmenší prvok? A najväčší? Zdôvodni.",
            "answer": "Najväčší prvok je 5. Najmenší neexistuje: pre každé číslo x z intervalu je číslo (2 + x)/2 menšie a stále väčšie ako 2."
          },
          {
            "level": "bonus",
            "text": "Nájdi interval so stredom 1 a dĺžkou 6.",
            "answer": "Konce sú 1 − 3 = −2 a 1 + 3 = 4, napríklad ⟨−2; 4⟩. Zátvorky môžu byť aj otvorené, stred a dĺžka sa nezmenia."
          },
          {
            "level": "bonus",
            "text": "Pre ktoré a je (a; 3⟩ neprázdna množina?",
            "answer": "Pre a &lt; 3. Pre a = 3 by sme dostali (3; 3⟩ = ∅ a pre a > 3 je zápis nesprávny, lebo menšie číslo patrí vľavo."
          },
          {
            "level": "bonus",
            "text": "Zapíš ako interval: a) všetky reálne čísla b) všetky záporné čísla c) všetky nezáporné čísla",
            "answer": "a) (−∞; ∞) = ℝ<br>b) (−∞; 0)<br>c) ⟨0; ∞)"
          },
          {
            "level": "bonus",
            "text": "Prečo má interval ⟨2; 3⟩ najmenší aj najväčší prvok, ale (2; 3) ani jeden?",
            "answer": "V ⟨2; 3⟩ patria oba konce, 2 je najmenší a 3 najväčší. V (2; 3) konce nepatria a ku každému číslu z intervalu nájdeme menšie aj väčšie, ktoré v ňom ešte leží."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "čítanie intervalov",
          "zápis nerovnosti ako intervalu",
          "krajné body a zátvorky"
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
        "text": "Prepíš na intervaly: a) 3 < x ≤ 9 b) −5 ≤ x ≤ −1 c) x > −2 d) x ≤ 7",
        "answer": "a) (3; 9⟩<br>b) ⟨−5; −1⟩<br>c) (−2; ∞)<br>d) (−∞; 7⟩"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Prepíš nerovnosťou: a) ⟨−1; 4) b) (0; 2⟩ c) (−∞; −3) d) ⟨6; ∞)",
        "answer": "a) −1 ≤ x &lt; 4<br>b) 0 &lt; x ≤ 2<br>c) x &lt; −3<br>d) x ≥ 6"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Rozhodni, či číslo patrí do intervalu: a) 5 do (1; 5) b) −2 do ⟨−2; 0) c) 0 do (−∞; 0⟩ d) √2 do (1; 1,4)",
        "answer": "a) nie<br>b) áno<br>c) áno<br>d) nie, lebo √2 ≈ 1,414 je väčšie ako 1,4"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zakresli pod seba na tri číselné osi intervaly A = ⟨−3; 2), B = (−1; 4⟩ a C = (−∞; −2⟩. Ku každému zapíš aj nerovnosť.",
        "answer": "A: −3 ≤ x &lt; 2<br>B: −1 &lt; x ≤ 4<br>C: x ≤ −2<br>Plný bod pri konci, ktorý patrí, prázdny pri konci, ktorý nepatrí."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Koľko celých čísel patrí do intervalu: a) ⟨−4; 1⟩ b) (−4; 1) c) (−5; −1⟩ d) ⟨0; 100)",
        "answer": "a) −4 až 1: 6 čísel<br>b) −3 až 0: 4 čísla<br>c) −4 až −1: 4 čísla<br>d) 0 až 99: 100 čísel"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Nájdi interval s celočíselnými koncami: a) ⟨a; b) obsahujúci práve celé čísla 2, 3, 4, 5 b) (a; b⟩ obsahujúci práve celé čísla −2, −1, 0 c) ⟨a; b⟩ obsahujúci práve 4 celé čísla 0, 1, 2, 3",
        "answer": "a) ⟨2; 6)<br>b) (−3; 0⟩<br>c) ⟨0; 3⟩"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zapíš interval: a) hmotnosť balíka je najviac 30 kg b) cena je viac ako 5 € a menej ako 8 € c) povolená teplota je od −10 °C po 35 °C vrátane d) vek je aspoň 15 a menej ako 19 rokov",
        "answer": "a) (0; 30⟩<br>b) (5; 8)<br>c) ⟨−10; 35⟩<br>d) ⟨15; 19)"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Oprav chybné zápisy: a) ⟨5; 2⟩ b) (−∞; 3⟩ pre x < 3 c) ⟨−2; ∞⟩ d) (2, 7) pre 2 < x < 7",
        "answer": "a) ⟨2; 5⟩<br>b) (−∞; 3)<br>c) ⟨−2; ∞)<br>d) (2; 7)"
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 4,
        "text": "Urči dĺžku intervalu: a) ⟨−3; 5⟩ b) (2; 2,5) c) ⟨−7; −1) d) ⟨a − 1; a + 2⟩",
        "answer": "a) 8<br>b) 0,5<br>c) 6<br>d) (a + 2) − (a − 1) = 3"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Urči najmenší a najväčší prvok intervalu, ak existujú: a) ⟨1; 4⟩ b) (1; 4⟩ c) ⟨1; 4) d) (1; 4) e) ⟨1; ∞) f) (−∞; 4⟩",
        "answer": "a) 1 a 4<br>b) najmenší neexistuje, najväčší 4<br>c) najmenší 1, najväčší neexistuje<br>d) ani jeden<br>e) najmenší 1, najväčší neexistuje<br>f) najmenší neexistuje, najväčší 4"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 5,
        "text": "Pre ktoré reálne a je zápis (a; 5⟩ neprázdna množina? Čo dostaneme pre a = 5?",
        "answer": "Pre a &lt; 5. Pre a = 5 dostaneme (5; 5⟩ = ∅ (nie je v nej žiadne číslo)."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 5,
        "text": "Nájdi interval, ktorý má stred −1 a dĺžku 5, aj interval so stredom 2 a dĺžkou 3 (uzavreté).",
        "answer": "⟨−3,5; 1,5⟩ a ⟨0,5; 3,5⟩. Polovicu dĺžky pripočítame k stredu aj od neho odpočítame."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Koľko celých čísel patrí do ⟨−n; n⟩ a koľko do (−n; n), ak n je prirodzené? Over pre n = 1, 2, 3.",
        "answer": "⟨−n; n⟩: 2n + 1 čísel (n = 1: −1, 0, 1 → 3; n = 2 → 5; n = 3 → 7).<br>(−n; n): 2n − 1 čísel (n = 1 → 1, n = 2 → 3, n = 3 → 5)."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Zapíš ako interval množinu všetkých x, ktoré: a) sú kladné b) nie sú kladné c) sú nezáporné d) nie sú záporné. Ktoré dve odpovede sú rovnaké a prečo?",
        "answer": "a) (0; ∞)<br>b) (−∞; 0⟩<br>c) ⟨0; ∞)<br>d) ⟨0; ∞)<br>Rovnaké sú c) a d): „nezáporné“ a „nie je záporné“ znamenajú to isté."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Rozhodni, či je tvrdenie pravdivé, a zdôvodni (protipríkladom alebo vysvetlením): a) Každé číslo z ⟨1; 5⟩ patrí aj do (1; 5). b) Interval (2; 3) obsahuje aspoň jedno celé číslo. c) Interval (2; 3) obsahuje nekonečne veľa čísel. d) Ak čísla p a q patria do ⟨a; b⟩, patrí tam aj ich priemer.",
        "answer": "a) nepravda: číslo 1 patrí do ⟨1; 5⟩, ale nepatrí do (1; 5)<br>b) nepravda: medzi 2 a 3 nie je žiadne celé číslo<br>c) pravda: napríklad 2,1; 2,01; 2,001; …<br>d) pravda: priemer leží medzi p a q, teda aj medzi a a b"
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Porovnaj počet celých čísel v ⟨−10; 3) a v (−5; 8⟩. Potom nájdi dva intervaly rovnakej dĺžky, ktoré obsahujú rôzny počet celých čísel.",
        "answer": "⟨−10; 3): −10 až 2, teda 13 čísel. (−5; 8⟩: −4 až 8, teda 13 čísel.<br>Príklad: ⟨0; 3⟩ obsahuje 0, 1, 2, 3 (4 čísla) a (0; 3) obsahuje 1, 2 (2 čísla), oba majú dĺžku 3."
      }
    ]
  }
});
