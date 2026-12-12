MathPlatform.registerModule({
  "id": "1-u04-h042",
  "teacher": {
    "placement": "1. ročník · Absolútna hodnota a intervaly · 42. hodina: Riešenie úloh",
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
      "Kognitívny cieľ: žiak prepája absolútnu hodnotu ako vzdialenosť s intervalovým zápisom a rieši jednoduché podmienky typu |x| ≤ r a |x − a| < r významovo pomocou číselnej osi.",
      "Afektívny cieľ: žiak uprednostňuje význam a kontrolu na číselnej osi pred mechanickým zapamätaním postupu.",
      "Praktický cieľ: žiak vyznačí stred a polomer vzdialenosti na osi a zapíše výsledný interval so správnymi krajnými bodmi.",
      "Kritérium úspechu: žiak správne vyrieši aspoň 4 z 5 úloh a pri jednej vysvetlí, od ktorého bodu sa meria vzdialenosť."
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
      "0–6 min – zopakovať význam |x| a intervalov; slovná podmienka „vzdialenosť najviac 3“ bez nového symbolického pravidla.",
      "6–14 min – odvodiť |x| ≤ r z číselnej osi; až potom zaviesť |x − a| ako vzdialenosť od a a ukázať jeden posunutý príklad.",
      "14–22 min – spoločné riešenie s otvorenými a uzavretými hranicami; kontrola stredu a vzdialenosti.",
      "22–35 min – platforma: prechod medzi absolútnou hodnotou, slovným významom a intervalom; analýza typickej chyby.",
      "35–42 min – tri úlohy ručne na číselnej osi bez aplikácie.",
      "42–45 min – žiak vysvetlí jeden postup vlastnými slovami; sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak rozpozná stred 0 pri |x| a stred a pri |x − a|",
      "či správne volí otvorený/uzavretý interval podľa < alebo ≤",
      "či dokáže výsledok skontrolovať vzdialenosťou na číselnej osi"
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
    "title": "Riešenie úloh",
    "subtitle": "Téma 42 · Absolútna hodnota a intervaly",
    "intro": "Spojíme dve myšlienky z celku: absolútnu hodnotu ako vzdialenosť a interval ako množinu prípustných bodov.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "opakovanie",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Vieš, že |x| je vzdialenosť čísla x od nuly, a vieš zapísať aj spájať intervaly.</p><p>Dnes tieto dve myšlienky spojíme: absolútnu hodnotu použijeme na opísanie intervalu okolo nejakého bodu.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "prepojiť absolútnu hodnotu s intervalovým zápisom",
          "riešiť podmienky typu |x| ≤ r a |x − a| < r pomocou číselnej osi",
          "zdôvodniť výsledok vzdialenosťou od stredu"
        ]
      },
      {
        "id": "bridge",
        "type": "info",
        "phase": "POCHOP",
        "title": "Absolútna hodnota a interval hovoria o vzdialenosti",
        "html": "<p>Už vieš, že |x| je vzdialenosť čísla x od nuly. Preto podmienka „vzdialenosť od nuly je najviac 3“ opisuje všetky čísla od −3 do 3.</p><p>Až teraz tento význam zapíšeme stručne:</p><div class=\"formula\">|x| ≤ 3 ⇔ x ∈ ⟨−3; 3⟩</div>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "shift",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Vzdialenosť od iného bodu",
        "html": "<div class=\"formula\">Zápis |x − a| vyjadruje vzdialenosť čísla x od čísla a.</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>|x − 2| ≤ 3 znamená: x je od čísla 2 vzdialené najviac 3 jednotky.</p><p>Na osi sa dostaneme od 2 − 3 = −1 po 2 + 3 = 5, teda <strong>x ∈ ⟨−1; 5⟩</strong>.</p></div><div class=\"warning\"><strong>Pozor:</strong> Neuč sa to ako trik so znamienkami; vždy si predstav stred a vzdialenosť.</div><p>Pri ostrej nerovnosti &lt; krajné body nepatria; pri ≤ patria.</p>"
      },
      {
        "id": "shift-obraz",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Postup: stred, vzdialenosť, osadenie na osi",
        "html": "<p>Podmienku |x − a| ≤ r čítaj: „<strong>x je od čísla a vzdialené najviac r</strong>“. Postup je vždy rovnaký:</p><ol class=\"steps\"><li>Z |x − a| prečítaj <strong>stred a</strong> (znamienko v zátvorke obráť: |x + 3| = |x − (−3)|, stred je −3).</li><li>Prečítaj <strong>vzdialenosť r</strong> z pravej strany.</li><li>Od stredu choď o r doľava aj doprava: a − r a a + r.</li><li>Podľa znaku nerovnosti rozhodni o zátvorkách: ≤ → uzavreté, &lt; → otvorené.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>|x − 2| ≤ 3: stred 2, vzdialenosť 3, konce 2 − 3 = −1 a 2 + 3 = 5, výsledok ⟨−1; 5⟩.</p></div><div class=\"logic-visual\"><svg viewBox=\"0 0 760 82\" role=\"img\" aria-label=\"Čísla x vzdialené od 2 najviac o 3\"><line x1=\"45\" y1=\"34\" x2=\"725\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,34 715,29 715,39\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"196\" y1=\"28\" x2=\"196\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"196\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−1</text><line x1=\"385\" y1=\"28\" x2=\"385\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"574\" y1=\"28\" x2=\"574\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"574\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">5</text><line x1=\"196\" y1=\"34\" x2=\"574\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"196\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"574\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>|x + 3| &lt; 1: stred −3 (lebo x + 3 = x − (−3)), vzdialenosť 1, výsledok (−4; −2).</p></div>",
        "remember": "|x − a| &lt; r (alebo ≤ r) opisuje interval so stredom a a polomerom r: (a − r; a + r)."
      },
      {
        "id": "rovnica-okolie",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Rovnica a nerovnosť „väčšie ako“",
        "html": "<p><strong>Rovnica |x − a| = r.</strong> Čísla vzdialené od a presne o r sú dve: <strong>a − r</strong> a <strong>a + r</strong> (pre r = 0 jedno, pre r &lt; 0 žiadne). Napríklad |x − 3| = 2 má riešenia x = 1 a x = 5.</p><p><strong>Nerovnosť |x − a| &gt; r.</strong> Čísla od a <em>ďalej</em> než r ležia <em>mimo</em> intervalu, na oboch stranách. Riešenie je teda zjednotenie dvoch intervalov:</p><div class=\"formula\">|x − a| &gt; r ⇔ x ∈ (−∞; a − r) ∪ (a + r; ∞)<span class=\"formula-note\">Pri ≥ sú konce uzavreté: (−∞; a − r⟩ ∪ ⟨a + r; ∞).</span></div><div class=\"logic-visual\"><svg viewBox=\"0 0 760 82\" role=\"img\" aria-label=\"Riešenie nerovnosti |x − 1| > 2\"><line x1=\"45\" y1=\"34\" x2=\"725\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,34 715,29 715,39\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"259\" y1=\"28\" x2=\"259\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"259\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−1</text><line x1=\"385\" y1=\"28\" x2=\"385\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">1</text><line x1=\"511\" y1=\"28\" x2=\"511\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"511\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">3</text><line x1=\"45\" y1=\"34\" x2=\"259\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"259\" cy=\"34\" r=\"8\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"511\" y1=\"34\" x2=\"725\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"511\" cy=\"34\" r=\"8\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>|x − 1| &gt; 2: stred 1, vzdialenosť 2, konce −1 a 3, výsledok (−∞; −1) ∪ (3; ∞).</p><p>|x| ≥ 5 → (−∞; −5⟩ ∪ ⟨5; ∞).</p></div><div class=\"warning\"><strong>Pozor:</strong> Pri „menšie ako“ dostaneme jeden interval okolo stredu (prienik podmienok), pri „väčšie ako“ dve časti mimo (zjednotenie). Nikdy nepíš (−1; 3) pre |x − 1| &gt; 2.</div>",
        "remember": "Menej ako r od stredu: interval okolo stredu. Viac ako r od stredu: dve časti mimo neho."
      },
      {
        "id": "spat-na-abs",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Z intervalu späť na absolútnu hodnotu",
        "html": "<p>Symetrický interval vieme zapísať aj absolútnou hodnotou. Stredom je priemer koncov, polomerom polovica dĺžky:</p><div class=\"formula\">(p; q) → stred a = (p + q) : 2, polomer r = (q − p) : 2 → |x − a| &lt; r</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>⟨−1; 7⟩: stred (−1 + 7) : 2 = 3, polomer (7 − (−1)) : 2 = 4. Teda |x − 3| ≤ 4.</p></div><div class=\"warning\"><strong>Pozor:</strong> Interval ⟨0; 10) alebo (1; 2⟩ sa nedá zapísať jedným |x − a| ≤ r ani |x − a| &lt; r, lebo jeden koniec patrí a druhý nie.</div>"
      },
      {
        "id": "abs-int1",
        "type": "choice",
        "phase": "PREPOJ",
        "skill": "reprezentácie",
        "question": "Ktorý interval vyjadruje podmienku |x| < 4?",
        "options": [
          "(−4; 4)",
          "⟨−4; 4⟩",
          "(0; 4)"
        ],
        "answer": 0,
        "correct": "Správne. Vzdialenosť od nuly je menšia ako 4, preto krajné body ±4 nepatria.",
        "hint": "Predstav si všetky body vzdialené od nuly menej ako 4."
      },
      {
        "id": "abs-int2",
        "type": "choice",
        "phase": "PREPOJ",
        "skill": "reprezentácie",
        "question": "Ktorý interval vyjadruje |x − 5| ≤ 2?",
        "options": [
          "⟨−2; 2⟩",
          "⟨3; 7⟩",
          "(3; 7)"
        ],
        "answer": 1,
        "correct": "Áno. Stred je 5 a vzdialenosť najviac 2: od 3 po 7 vrátane.",
        "hint": "Najprv nájdi stred a potom choď o danú vzdialenosť doľava aj doprava."
      },
      {
        "id": "rovnica1",
        "type": "choice",
        "phase": "PREPOJ",
        "skill": "rovnica |x − a| = r",
        "question": "Koľko čísel x spĺňa rovnicu |x − 4| = 3?",
        "options": [
          "Žiadne",
          "Jedno: x = 1",
          "Dve: x = 1 a x = 7"
        ],
        "answer": 2,
        "correct": "Správne. Od 4 sú o 3 jednotky vzdialené čísla 4 − 3 = 1 a 4 + 3 = 7.",
        "hint": "Vzdialenosť 3 môžeš odmerať od čísla 4 doľava aj doprava."
      },
      {
        "id": "abs-int3",
        "type": "choice",
        "phase": "PREPOJ",
        "skill": "reprezentácie",
        "question": "Ktorý interval vyjadruje |x + 2| ≤ 3?",
        "options": [
          "⟨−5; 1⟩",
          "⟨−1; 5⟩",
          "⟨−3; 3⟩"
        ],
        "answer": 0,
        "correct": "Správne. |x + 2| = |x − (−2)|: stred −2, vzdialenosť 3, od −5 po 1.",
        "hint": "Ak je v zátvorke +2, stred je opačné číslo, teda −2."
      },
      {
        "id": "mimo",
        "type": "choice",
        "phase": "PRENES",
        "skill": "reprezentácie",
        "question": "Ktorý zápis opisuje všetky čísla x, ktoré sú od čísla 1 vzdialené viac ako 3?",
        "options": [
          "(−2; 4)",
          "(−∞; −2) ∪ (4; ∞)",
          "(−∞; −2⟩ ∪ ⟨4; ∞)"
        ],
        "answer": 1,
        "correct": "Správne. Viac ako 3 od stredu 1 znamená x &lt; −2 alebo x &gt; 4, konce nepatria.",
        "hint": "Ak je vzdialenosť väčšia, čísla ležia mimo okolia stredu, na oboch stranách."
      },
      {
        "id": "spat",
        "type": "choice",
        "phase": "PRENES",
        "skill": "reprezentácie",
        "question": "Ktorá nerovnosť zodpovedá intervalu ⟨1; 9⟩?",
        "options": [
          "|x − 1| ≤ 8",
          "|x − 5| ≤ 4",
          "|x − 5| < 4"
        ],
        "answer": 1,
        "correct": "Áno. Stred je (1 + 9) : 2 = 5 a polomer 4, oba konce patria.",
        "hint": "Najprv nájdi stred, potom vzdialenosť stredu od koncov, potom rozhodni o ≤ alebo <."
      },
      {
        "id": "priraduj",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "reprezentácie",
        "title": "Nerovnosť a interval",
        "labels": [
          "⟨−3; 3⟩",
          "(−1; 3)",
          "⟨−3; 1⟩",
          "(1; 3)",
          "⟨−1; 3⟩"
        ],
        "items": [
          {
            "text": "|x| ≤ 3",
            "answer": "⟨−3; 3⟩"
          },
          {
            "text": "|x − 1| < 2",
            "answer": "(−1; 3)"
          },
          {
            "text": "|x + 1| ≤ 2",
            "answer": "⟨−3; 1⟩"
          },
          {
            "text": "|x − 2| < 1",
            "answer": "(1; 3)"
          },
          {
            "text": "|x − 1| ≤ 2",
            "answer": "⟨−1; 3⟩"
          }
        ]
      },
      {
        "id": "vyhovuje",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "vzdialenosť od stredu",
        "title": "Vyhovuje podmienke?",
        "question": "Podmienka je |x − 2| ≤ 3. Rozhodni, či dané číslo x vyhovuje.",
        "labels": [
          "Vyhovuje",
          "Nevyhovuje"
        ],
        "items": [
          {
            "text": "x = −1",
            "answer": true,
            "why": "Vzdialenosť od 2 je 3, a ≤ 3 platí."
          },
          {
            "text": "x = 5",
            "answer": true,
            "why": "Vzdialenosť od 2 je 3."
          },
          {
            "text": "x = 5,1",
            "answer": false,
            "why": "Vzdialenosť od 2 je 3,1, čo je viac ako 3."
          },
          {
            "text": "x = 0",
            "answer": true,
            "why": "Vzdialenosť od 2 je 2."
          },
          {
            "text": "x = −1,5",
            "answer": false,
            "why": "Vzdialenosť od 2 je 3,5."
          },
          {
            "text": "x = 2",
            "answer": true,
            "why": "Vzdialenosť od stredu je 0."
          }
        ]
      },
      {
        "id": "cele-okolie",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "okolie",
        "title": "Koľko celých čísel?",
        "prompt": "Koľko celých čísel x spĺňa |x − 2| < 4?",
        "validate": "exact",
        "answer": 7,
        "success": "Správne. Interval je (−2; 6), celé čísla: −1, 0, 1, 2, 3, 4, 5.",
        "hint": "Najprv zapíš interval a potom vypíš celé čísla. Konce nepatria, lebo nerovnosť je ostrá.",
        "reveal": "Správne je 7: (−2; 6) obsahuje −1, 0, 1, 2, 3, 4, 5."
      },
      {
        "id": "sucet-riesenia",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "rovnica |x − a| = r",
        "title": "Súčet riešení",
        "prompt": "Rovnica |x − 6| = 5 má dve riešenia. Aký je ich súčet?",
        "validate": "exact",
        "answer": 12,
        "success": "Správne. Riešenia sú 1 a 11, súčet je 12. (Súčet je vždy 2a, teda dvojnásobok stredu.)",
        "hint": "Čísla vzdialené od 6 o 5 jednotiek: jedno vľavo, druhé vpravo.",
        "reveal": "Správne je 12: 6 − 5 = 1 a 6 + 5 = 11, súčet 1 + 11 = 12."
      },
      {
        "id": "reverse",
        "type": "choice",
        "phase": "PRENES",
        "skill": "reprezentácie",
        "question": "Interval ⟨−6; 6⟩ opisuje všetky čísla, ktorých vzdialenosť od nuly je najviac 6. Ktorý zápis je správny?",
        "options": [
          "|x − 6| ≤ 0",
          "|x| ≥ 6",
          "|x| ≤ 6"
        ],
        "answer": 2,
        "correct": "Správne. Ide o vzdialenosť od nuly najviac 6.",
        "hint": "Všimni si, že interval je súmerný podľa nuly."
      },
      {
        "id": "error",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak rieši |x − 3| < 2 a napíše interval (−2; 2). Kde je chyba?",
        "options": [
          "Zabudol, že stredom je 3, nie 0.",
          "Mal použiť uzavreté zátvorky.",
          "Absolútna hodnota nemôže byť menšia ako 2."
        ],
        "answer": 0,
        "correct": "Presne. Interval musí byť okolo čísla 3: (1; 5).",
        "hint": "Zisti, od ktorého bodu sa meria vzdialenosť."
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Vysvetli bez naučeného vzorca",
        "prompt": "Prečo podmienka |x + 1| < 3 vedie na interval (−4; 2)?",
        "model": "Pretože |x + 1| = |x − (−1)| je vzdialenosť x od bodu −1. Vzdialenosť má byť menšia ako 3, takže ideme od −1 o 3 doľava a doprava: krajné body −4 a 2 nepatria."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Riešenie bez mobilu",
        "html": "<p>V zošite vyrieš pomocou číselnej osi: <strong>a) |x| ≤ 5, b) |x − 4| &lt; 2, c) |x + 2| ≤ 1</strong>. Pri každej úlohe vyznač stred, vzdialenosť, krajné body a výsledný interval.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: absolútna hodnota a intervaly",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Pri každej úlohe si nakresli os, vyznač stred a vzdialenosť. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Vyrieš: a) |x| = 6 b) |x − 2| = 5 c) |x + 1| = 4 d) |x − 3| = 0",
            "answer": "a) x = 6 alebo x = −6<br>b) x = −3 alebo x = 7<br>c) x = −5 alebo x = 3<br>d) x = 3"
          },
          {
            "level": "zaklad",
            "text": "Zapíš interval: a) |x| ≤ 4 b) |x| < 1 c) |x − 3| ≤ 2 d) |x + 2| < 5",
            "answer": "a) ⟨−4; 4⟩<br>b) (−1; 1)<br>c) ⟨1; 5⟩<br>d) (−7; 3)"
          },
          {
            "level": "zaklad",
            "text": "Zapíš pomocou absolútnej hodnoty: a) ⟨−5; 5⟩ b) (−2; 2) c) ⟨1; 7⟩ d) (−3; 1)",
            "answer": "a) |x| ≤ 5<br>b) |x| < 2<br>c) |x − 4| ≤ 3<br>d) |x + 1| < 2"
          },
          {
            "level": "zaklad",
            "text": "Číslo x je od čísla 4 vzdialené menej ako 3. Zapíš to nerovnosťou s absolútnou hodnotou a intervalom.",
            "answer": "|x − 4| < 3, teda x ∈ (1; 7)."
          },
          {
            "level": "rozsirenie",
            "text": "Vyrieš a zapíš výsledok: a) |x| > 3 b) |x − 1| ≥ 2 c) |x + 4| > 1 d) |x − 5| ≥ 0",
            "answer": "a) (−∞; −3) ∪ (3; ∞)<br>b) (−∞; −1⟩ ∪ ⟨3; ∞)<br>c) (−∞; −5) ∪ (−3; ∞)<br>d) ℝ, lebo vzdialenosť je vždy aspoň 0"
          },
          {
            "level": "rozsirenie",
            "text": "Zapíš pomocou |x − a| ≤ r alebo |x − a| < r, ak sa to dá: a) ⟨−2; 8⟩ b) (−3; −1) c) ⟨0; 10) d) (1; 2⟩",
            "answer": "a) |x − 3| ≤ 5<br>b) |x + 2| < 1<br>c) nedá sa: jeden koniec patrí a druhý nie<br>d) nedá sa z rovnakého dôvodu"
          },
          {
            "level": "rozsirenie",
            "text": "Zapíš nerovnosťou s absolútnou hodnotou a intervalom: a) x sa od 5 líši o menej ako 0,2 b) x sa od −1 líši najviac o 1/2",
            "answer": "a) |x − 5| < 0,2, x ∈ (4,8; 5,2)<br>b) |x + 1| ≤ 1/2, x ∈ ⟨−3/2; −1/2⟩"
          },
          {
            "level": "rozsirenie",
            "text": "Koľko celých čísel x spĺňa: a) |x| ≤ 4 b) |x − 1| < 3 c) |x + 2| ≤ 2,5",
            "answer": "a) 9 čísel (−4 až 4)<br>b) (−2; 4): −1, 0, 1, 2, 3, teda 5<br>c) ⟨−4,5; 0,5⟩: −4, −3, −2, −1, 0, teda 5"
          },
          {
            "level": "bonus",
            "text": "Žiak vyriešil |x − 2| > 3 a napísal (−1; 5). Nájdi chybu a oprav ju.",
            "answer": "Žiak vyriešil nerovnosť |x − 2| &lt; 3. Pre „väčšie ako“ treba zjednotenie: (−∞; −1) ∪ (5; ∞)."
          },
          {
            "level": "bonus",
            "text": "Vyrieš naraz |x| ≥ 5 a |x| ≤ 7. Koľko celých čísel vyhovuje?",
            "answer": "⟨−7; −5⟩ ∪ ⟨5; 7⟩. Celé čísla: ±5, ±6, ±7, teda 6."
          },
          {
            "level": "bonus",
            "text": "Nájdi všetky x, ktoré sú od čísla 1 vzdialené dvakrát viac ako od čísla 4. Použi číselnú os.",
            "answer": "x = 3 (vzdialenosti 2 a 1) a x = 7 (vzdialenosti 6 a 3)."
          },
          {
            "level": "bonus",
            "text": "Pre ktoré r má nerovnosť |x − 3| < r aspoň jedno riešenie? A pre ktoré r nerovnosť |x − 3| ≤ r?",
            "answer": "|x − 3| &lt; r: pre r > 0. Pre r ≤ 0 je riešenie ∅.<br>|x − 3| ≤ r: pre r ≥ 0. Pre r = 0 je to jediné číslo x = 3."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "prepojenie absolútnej hodnoty s intervalom",
          "vzdialenosť |x − a|",
          "zdôvodnenie pomocou číselnej osi"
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
        "text": "Vyrieš: a) |x| = 8 b) |x − 1| = 4 c) |x + 5| = 2 d) |x| = −1",
        "answer": "a) ±8<br>b) −3 a 5<br>c) −7 a −3<br>d) žiadne riešenie"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Zapíš interval: a) |x| ≤ 7 b) |x − 2| < 1 c) |x + 3| ≤ 4 d) |x − 10| < 5",
        "answer": "a) ⟨−7; 7⟩<br>b) (1; 3)<br>c) ⟨−7; 1⟩<br>d) (5; 15)"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Zapíš pomocou |…|: a) ⟨−1; 1⟩ b) (2; 8) c) ⟨−6; −2⟩ d) (0; 10)",
        "answer": "a) |x| ≤ 1<br>b) |x − 5| < 3<br>c) |x + 4| ≤ 2<br>d) |x − 5| < 5"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 7,
        "text": "Vyrieš a zapíš výsledok: a) |x| ≥ 2 b) |x − 3| > 4 c) |x + 1| ≥ 3 d) |x − 6| > 0",
        "answer": "a) (−∞; −2⟩ ∪ ⟨2; ∞)<br>b) (−∞; −1) ∪ (7; ∞)<br>c) (−∞; −4⟩ ∪ ⟨2; ∞)<br>d) (−∞; 6) ∪ (6; ∞) (všetky čísla okrem 6)"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 7,
        "text": "Zapíš interval (pozor na desatinné čísla a zlomky): a) |x − 1,5| ≤ 0,5 b) |x + 0,2| < 0,3 c) |x − 1/2| ≤ 1/4 d) |x − 2/3| < 1/3",
        "answer": "a) ⟨1; 2⟩<br>b) (−0,5; 0,1)<br>c) ⟨1/4; 3/4⟩<br>d) (1/3; 1)"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zapíš ako interval alebo zjednotenie: a) hmotnosť sa od 500 g líši najviac o 8 g b) teplota sa od 21 °C líši o menej ako 1,5 °C c) rýchlosť (nie je záporná) sa od 50 km/h líši o viac ako 10 km/h",
        "answer": "a) |x − 500| ≤ 8, ⟨492; 508⟩ g<br>b) |x − 21| < 1,5, (19,5; 22,5) °C<br>c) |x − 50| > 10, (−∞; 40) ∪ (60; ∞), ale rýchlosť nie je záporná: ⟨0; 40) ∪ (60; ∞)"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zapíš absolútnou hodnotou: a) x je od 0 vzdialené najviac 2,5 b) vzdialenosť x od −3 je aspoň 1 c) x sa od 7 líši o menej ako 0,01 d) x je od 2 ďalej než 5",
        "answer": "a) |x| ≤ 2,5<br>b) |x + 3| ≥ 1<br>c) |x − 7| &lt; 0,01<br>d) |x − 2| > 5"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Žiak urobil chyby. Nájdi ich a oprav: a) |x − 4| ≤ 1 → ⟨−1; 1⟩ b) |x + 2| < 3 → (−1; 5) c) |x| > 2 → (−2; 2) d) |x − 1| = 3 → x = 3",
        "answer": "a) ⟨3; 5⟩ (stred 4)<br>b) (−5; 1) (stred −2)<br>c) (−∞; −2) ∪ (2; ∞)<br>d) x = −2 alebo x = 4"
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Prepíš interval na |x − a| ≤ r alebo |x − a| < r: a) ⟨2; 10⟩ b) (−3; 4) c) ⟨−9; −1⟩ d) (1,2; 1,8)",
        "answer": "a) stred 6, polomer 4: |x − 6| ≤ 4<br>b) stred 0,5, polomer 3,5: |x − 0,5| < 3,5<br>c) stred −5, polomer 4: |x + 5| ≤ 4<br>d) stred 1,5, polomer 0,3: |x − 1,5| < 0,3"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 7,
        "text": "Urči riešenie, ak platia obe podmienky: a) |x| ≤ 5 a |x − 2| ≤ 1 b) |x − 1| < 3 a |x + 1| < 3 c) |x| ≤ 2 a |x − 5| ≤ 1 d) |x − 1| ≥ 2 a |x| ≤ 4",
        "answer": "a) ⟨−5; 5⟩ ∩ ⟨1; 3⟩ = ⟨1; 3⟩<br>b) (−2; 4) ∩ (−4; 2) = (−2; 2)<br>c) ⟨−2; 2⟩ ∩ ⟨4; 6⟩ = ∅<br>d) ((−∞; −1⟩ ∪ ⟨3; ∞)) ∩ ⟨−4; 4⟩ = ⟨−4; −1⟩ ∪ ⟨3; 4⟩"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Nájdi všetky x, pre ktoré platí |x − 1| = 2 · |x − 4|. Použi číselnú os alebo rozbor, kde leží x vzhľadom na 1 a 4.",
        "answer": "x = 3: vzdialenosti 2 a 1.<br>x = 7: vzdialenosti 6 a 3."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Vyrieš |x − 1| + |x − 5| = 4. Využi výsledok o súčte vzdialeností od čísel 1 a 5.",
        "answer": "Súčet vzdialeností od 1 a 5 je rovný vzdialenosti 4 práve pre x ∈ ⟨1; 5⟩."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Vyrieš |x − 1| + |x − 5| = 10.",
        "answer": "Stred čísel 1 a 5 je 3. Súčet je 10, preto je x od 3 vzdialené 5: x = −2 alebo x = 8.<br>Skúška: x = 8: 7 + 3 = 10, x = −2: 3 + 7 = 10."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Pre ktoré r obsahuje interval opísaný nerovnosťou |x − 2| < r práve päť celých čísel?",
        "answer": "Pre r ∈ (2; 3⟩. Pre r = 3 je to (−1; 5) s celými číslami 0, 1, 2, 3, 4. Pre r veľmi blízke 2 (zhora) je to tiež 0 až 4. Pre r > 3 pribudnú −1 a 5, pre r ≤ 2 chýba 0 a 4."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 8,
        "text": "Rozhodni, či je tvrdenie pravdivé, a zdôvodni: a) Ak |x| < 3, tak |x| < 5. b) Ak |x − 1| < 2, tak |x| < 2. c) Množiny riešení |x − a| > r a |x − a| ≤ r dávajú dokopy všetky reálne čísla. d) Rovnica |x − a| = r má pre každé a a r dve riešenia.",
        "answer": "a) pravda: (−3; 3) ⊂ (−5; 5)<br>b) nepravda: x = 2,5 spĺňa prvú (vzdialenosť 1,5), ale nie druhú<br>c) pravda: každé x je od a vzdialené buď viac než r, alebo najviac r<br>d) nepravda: pre r = 0 je jedno riešenie a pre r &lt; 0 žiadne"
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Meranie 7,4 sa od skutočnej hodnoty x líši najviac o 0,3. Meranie 7,8 sa od x líši najviac o 0,2. Aké hodnoty môže x mať?",
        "answer": "|x − 7,4| ≤ 0,3 → ⟨7,1; 7,7⟩ a |x − 7,8| ≤ 0,2 → ⟨7,6; 8⟩. Prienik: ⟨7,6; 7,7⟩."
      }
    ]
  }
});
