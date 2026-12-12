MathPlatform.registerModule({
  "id": "1-u04-h040",
  "teacher": {
    "placement": "1. ročník · Absolútna hodnota a intervaly · 40. hodina: Zjednotenie a prienik intervalov",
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
      "Kognitívny cieľ: žiak vysvetlí význam prieniku a zjednotenia intervalov a určí výsledok pri prekrývajúcich sa aj disjunktných intervaloch.",
      "Afektívny cieľ: žiak systematicky kontroluje hraničné body namiesto odhadovania podľa obrázka.",
      "Praktický cieľ: žiak zakreslí dva intervaly na spoločnú číselnú os a z grafického prekrytia vytvorí presný intervalový zápis.",
      "Kritérium úspechu: žiak správne určí prienik a zjednotenie v aspoň 4 z 5 situácií vrátane prípadu s problematickým krajným bodom."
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
      "0–5 min – aktivácia vedomostí z tematického celku Množiny: význam ∩ a ∪ bez nového učiva.",
      "5–12 min – demonštrácia dvoch intervalov na spoločnej osi; slovne „spoločná časť“ a „aspoň jeden“, potom symbolický zápis.",
      "12–22 min – spoločné príklady: prekrytie, disjunktné intervaly a dotyk v krajnom bode.",
      "22–35 min – platforma: výber výsledku, analýza hraničnej chyby a argumentácia.",
      "35–42 min – dvojice/individuálne: ručné zakreslenie a výpočet A ∩ B, A ∪ B.",
      "42–45 min – zhrnutie postupu a sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak nezamieňa ∩ a ∪",
      "či kontroluje príslušnosť dotykového bodu do oboch intervalov",
      "či vie zdôvodniť výsledok slovami „v oboch“ a „aspoň v jednom“"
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
    "title": "Zjednotenie a prienik intervalov",
    "subtitle": "Téma 40 · Absolútna hodnota a intervaly",
    "intro": "Použijeme operácie, ktoré už poznáš z množín, ale tentoraz na súvislé časti číselnej osi.",
    "estimatedTime": "30–40 min",
    "activities": [
      {
        "id": "opakovanie",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Už vieš, čo je absolútna hodnota, aj ako zapísať interval — otvorený, uzavretý alebo polootvorený.</p><p>Z tematického celku Množiny poznáš aj operácie prienik (∩) a zjednotenie (∪).</p><p>Dnes tieto dve operácie použijeme na intervaly, teda na súvislé časti číselnej osi.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vysvetliť význam prieniku a zjednotenia intervalov",
          "určiť výsledok pri prekrývajúcich sa aj disjunktných intervaloch",
          "skontrolovať hraničné body pri spájaní intervalov"
        ]
      },
      {
        "id": "recap",
        "type": "info",
        "phase": "POCHOP",
        "title": "Dva intervaly na jednej osi",
        "html": "<p>Z množín už poznáš dve operácie: <strong>prienik ∩</strong> a <strong>zjednotenie ∪</strong>. Teraz ich použijeme na intervaly.</p><div class=\"term-list\"><div class=\"term-item\"><span class=\"term-symbol\">∩</span><div><div class=\"term-name\">Prienik</div><p class=\"term-rule\">Hľadá čísla, ktoré patria do oboch intervalov.</p></div></div><div class=\"term-item\"><span class=\"term-symbol\">∪</span><div><div class=\"term-name\">Zjednotenie</div><p class=\"term-rule\">Obsahuje čísla, ktoré patria aspoň do jedného z nich.</p></div></div></div>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "method",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Najprv prekrytie, potom zápis",
        "html": "<p>Pri dvoch intervaloch si ich najprv predstav alebo zakresli na tú istú číselnú os.</p><p><strong>A ∩ B</strong>: nechaj iba spoločnú časť.<br><strong>A ∪ B</strong>: vezmi všetko, čo pokrýva A alebo B.</p><p>Pri krajných bodoch vždy skontroluj, či do výsledku patria.</p><p><strong>Postup:</strong> zakresli oba intervaly → nájdi spoločnú/celú pokrytú časť → skontroluj krajné body → zapíš výsledok.</p>"
      },
      {
        "id": "obraz-priklad",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Rozbor príkladu na číselnej osi",
        "html": "<p>Nech A = ⟨−2; 4⟩ a B = (1; 6⟩. Oba intervaly zakreslíme pod seba a pod nimi vyznačíme výsledok.</p><div class=\"logic-visual\"><svg viewBox=\"0 0 760 268\" role=\"img\" aria-label=\"Intervaly A, B, ich prienik a zjednotenie\"><line x1=\"45\" y1=\"34\" x2=\"725\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,34 715,29 715,39\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"133\" y1=\"28\" x2=\"133\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"133\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"259\" y1=\"28\" x2=\"259\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"259\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"28\" x2=\"385\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"511\" y1=\"28\" x2=\"511\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"511\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"637\" y1=\"28\" x2=\"637\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"637\" y=\"58\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"40\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">A</text><line x1=\"133\" y1=\"34\" x2=\"511\" y2=\"34\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"133\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"511\" cy=\"34\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"96\" x2=\"725\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,96 715,91 715,101\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"133\" y1=\"90\" x2=\"133\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"133\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"259\" y1=\"90\" x2=\"259\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"259\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"90\" x2=\"385\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"511\" y1=\"90\" x2=\"511\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"511\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"637\" y1=\"90\" x2=\"637\" y2=\"102\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"637\" y=\"120\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"102\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">B</text><line x1=\"322\" y1=\"96\" x2=\"637\" y2=\"96\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"322\" cy=\"96\" r=\"8\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"637\" cy=\"96\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"158\" x2=\"725\" y2=\"158\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,158 715,153 715,163\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"133\" y1=\"152\" x2=\"133\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"133\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"259\" y1=\"152\" x2=\"259\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"259\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"152\" x2=\"385\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"511\" y1=\"152\" x2=\"511\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"511\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"637\" y1=\"152\" x2=\"637\" y2=\"164\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"637\" y=\"182\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"164\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">A∩B</text><line x1=\"322\" y1=\"158\" x2=\"511\" y2=\"158\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"322\" cy=\"158\" r=\"8\" fill=\"white\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"511\" cy=\"158\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><line x1=\"45\" y1=\"220\" x2=\"725\" y2=\"220\" stroke=\"currentColor\" stroke-width=\"2\" opacity=\".5\"/><polygon points=\"725,220 715,215 715,225\" fill=\"currentColor\" opacity=\".5\"/><line x1=\"133\" y1=\"214\" x2=\"133\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"133\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">−2</text><line x1=\"259\" y1=\"214\" x2=\"259\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"259\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">0</text><line x1=\"385\" y1=\"214\" x2=\"385\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"385\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">2</text><line x1=\"511\" y1=\"214\" x2=\"511\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"511\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">4</text><line x1=\"637\" y1=\"214\" x2=\"637\" y2=\"226\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".6\"/><text x=\"637\" y=\"244\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".75\">6</text><text x=\"6\" y=\"226\" font-family=\"system-ui\" font-size=\"19\" font-weight=\"700\" fill=\"currentColor\">A∪B</text><line x1=\"133\" y1=\"220\" x2=\"637\" y2=\"220\" stroke=\"currentColor\" stroke-width=\"8\" stroke-linecap=\"butt\"/><circle cx=\"133\" cy=\"220\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/><circle cx=\"637\" cy=\"220\" r=\"8\" fill=\"currentColor\" stroke=\"currentColor\" stroke-width=\"3\"/></svg></div><ul><li><strong>Prienik A ∩ B</strong> = tam, kde sú vyfarbené <em>obe</em> čiary: od 1 po 4. Číslo 1 patrí do A, ale nepatrí do B, preto je otvorené. Číslo 4 patrí do A aj do B, preto je uzavreté. Výsledok: <strong>(1; 4⟩</strong>.</li><li><strong>Zjednotenie A ∪ B</strong> = tam, kde je vyfarbená <em>aspoň jedna</em> čiara: od −2 po 6. Číslo −2 patrí do A a 6 patrí do B. Výsledok: <strong>⟨−2; 6⟩</strong>.</li></ul>",
        "remember": "Krajný bod patrí do prieniku, ak patrí do obidvoch intervalov. Do zjednotenia patrí, ak patrí aspoň do jedného."
      },
      {
        "id": "tri-situacie",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Tri možné situácie",
        "html": "<p>Dva intervaly môžu byť voči sebe položené trojako. Vždy si ich najprv zakresli.</p><div class=\"compare\"><div><span class=\"mini-label\">PREKRÝVAJÚ SA</span><p>⟨−2; 4⟩ ∩ (1; 6⟩ = (1; 4⟩</p><p>⟨−2; 4⟩ ∪ (1; 6⟩ = ⟨−2; 6⟩</p></div><div><span class=\"mini-label\">JEDEN V DRUHOM</span><p>⟨0; 10⟩ ∩ (2; 5) = (2; 5)</p><p>⟨0; 10⟩ ∪ (2; 5) = ⟨0; 10⟩</p></div></div><div class=\"compare\"><div><span class=\"mini-label\">ODDELENÉ</span><p>⟨0; 1⟩ ∩ (2; 3) = ∅</p><p>⟨0; 1⟩ ∪ (2; 3) zostáva zápisom s dvoma časťami, ktoré nejde spojiť do jedného intervalu</p></div><div><span class=\"mini-label\">DOTÝKAJÚ SA</span><p>⟨0; 2⟩ ∩ ⟨2; 5) = {2}</p><p>⟨0; 2⟩ ∪ ⟨2; 5) = ⟨0; 5)</p></div></div><p>Prienik je vždy buď prázdna množina, jedno číslo, alebo interval. Zjednotenie je interval iba vtedy, keď medzi časťami nie je „diera“.</p>"
      },
      {
        "id": "krajne-body",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Krajné body pri dotyku a nekonečné intervaly",
        "html": "<p>Pri dotyku dvoch intervalov rozhoduje, či sa spoločný krajný bod do nejakého patrí:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>A</th><th>B</th><th>A ∩ B</th><th>A ∪ B</th></tr></thead><tbody><tr><td>⟨0; 2⟩</td><td>⟨2; 5⟩</td><td>{2}</td><td>⟨0; 5⟩</td></tr><tr><td>⟨0; 2)</td><td>⟨2; 5⟩</td><td>∅</td><td>⟨0; 5⟩</td></tr><tr><td>⟨0; 2⟩</td><td>(2; 5⟩</td><td>∅</td><td>⟨0; 5⟩</td></tr><tr><td>⟨0; 2)</td><td>(2; 5⟩</td><td>∅</td><td>⟨0; 2) ∪ (2; 5⟩ (číslo 2 chýba)</td></tr></tbody></table></div><div class=\"warning\"><strong>Pozor:</strong> V poslednom riadku číslo 2 nepatrí ani do A, ani do B, takže v zjednotení chýba. Preto sa výsledok nedá zapísať jedným intervalom ⟨0; 5⟩.</div><p>Pri nekonečných intervaloch platí to isté: (−∞; 3) ∩ (1; ∞) = (1; 3) a (−∞; 3⟩ ∪ (1; ∞) = (−∞; ∞) = ℝ. Zjednotenie dvoch oddelených častí zapíšeme so znakom ∪, napríklad (−∞; −1) ∪ ⟨2; ∞).</p>"
      },
      {
        "id": "intersection",
        "type": "choice",
        "phase": "OVER",
        "skill": "prienik",
        "question": "Nech A = ⟨−2; 4⟩ a B = (1; 6⟩. Čomu sa rovná A ∩ B?",
        "options": [
          "⟨1; 4)",
          "⟨−2; 6⟩",
          "(1; 4⟩"
        ],
        "answer": 2,
        "correct": "Správne. Spoločné sú čísla väčšie ako 1 až po 4 vrátane.",
        "hint": "Hľadaj iba prekrytie oboch intervalov a skontroluj body 1 a 4."
      },
      {
        "id": "union",
        "type": "choice",
        "phase": "OVER",
        "skill": "zjednotenie",
        "question": "Nech A = ⟨−2; 4⟩ a B = (1; 6⟩. Čomu sa rovná A ∪ B?",
        "options": [
          "⟨−2; 6⟩",
          "(1; 4⟩",
          "⟨−2; 4⟩"
        ],
        "answer": 0,
        "correct": "Áno. Intervaly sa prekrývajú, preto spolu pokryjú celý úsek od −2 po 6 vrátane.",
        "hint": "Pri zjednotení vezmi všetky čísla, ktoré patria aspoň do jedného intervalu."
      },
      {
        "id": "inf-prienik",
        "type": "choice",
        "phase": "OVER",
        "skill": "prienik",
        "question": "Nech A = (−∞; 3) a B = ⟨1; ∞). Čomu sa rovná A ∩ B?",
        "options": [
          "(1; 3)",
          "⟨1; 3)",
          "⟨1; 3⟩"
        ],
        "answer": 1,
        "correct": "Správne. Číslo 1 patrí do B aj do A, 3 do A nepatrí.",
        "hint": "Najprv zakresli oba intervaly. Potom skontroluj osobitne body 1 a 3."
      },
      {
        "id": "dotyk-zjednotenie",
        "type": "choice",
        "phase": "PRENES",
        "skill": "zjednotenie",
        "question": "Nech A = ⟨0; 2) a B = (2; 5). Ktoré tvrdenie o A ∪ B je správne?",
        "options": [
          "A ∪ B = ⟨0; 5)",
          "A ∪ B = ⟨0; 5⟩",
          "Číslo 2 nepatrí ani do A, ani do B, takže A ∪ B nie je jeden interval."
        ],
        "answer": 2,
        "correct": "Presne. Do zjednotenia patria len čísla z A alebo z B, číslo 2 v žiadnom z nich nie je.",
        "hint": "Patrí číslo 2 do A? A patrí do B?"
      },
      {
        "id": "disjoint",
        "type": "choice",
        "phase": "PRENES",
        "skill": "prienik",
        "question": "A = (−5; −2) a B = ⟨1; 4⟩. Aký je A ∩ B?",
        "options": [
          "(−5; 4⟩",
          "∅",
          "⟨−2; 1⟩"
        ],
        "answer": 1,
        "correct": "Správne. Intervaly nemajú žiadne spoločné číslo.",
        "hint": "Pozri sa, či sa intervaly vôbec dotýkajú alebo prekrývajú."
      },
      {
        "id": "endpoint",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "A = ⟨0; 2⟩ a B = (2; 5). Žiak tvrdí, že A ∩ B = {2}. Je to správne?",
        "options": [
          "Áno, lebo oba intervaly končia alebo začínajú v 2.",
          "Nie, lebo 2 nepatrí ani do A.",
          "Nie, lebo 2 nepatrí do B, takže prienik je ∅."
        ],
        "answer": 2,
        "correct": "Presne. Spoločný bod musí patriť do oboch množín; tu 2 do B nepatrí.",
        "hint": "Pri prieniku nestačí, že sa konce stretnú. Bod musí patriť do oboch intervalov."
      },
      {
        "id": "sprav-vysledok",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "krajné body",
        "title": "Je výsledok správny?",
        "question": "Rozhodni, či je napísaný výsledok správny.",
        "labels": [
          "Správne",
          "Nesprávne"
        ],
        "items": [
          {
            "text": "⟨0; 3⟩ ∩ ⟨3; 5⟩ = {3}",
            "answer": true,
            "why": "Číslo 3 patrí do oboch intervalov, iné spoločné číslo neexistuje."
          },
          {
            "text": "(0; 3) ∩ (3; 5) = {3}",
            "answer": false,
            "why": "Číslo 3 nepatrí do žiadneho z nich, prienik je ∅."
          },
          {
            "text": "⟨1; 4) ∪ ⟨4; 6⟩ = ⟨1; 6⟩",
            "answer": true,
            "why": "Číslo 4 patrí do druhého intervalu, medzera nevznikne."
          },
          {
            "text": "⟨1; 4) ∪ (4; 6⟩ = ⟨1; 6⟩",
            "answer": false,
            "why": "Číslo 4 nepatrí ani do jedného z intervalov, v zjednotení chýba."
          },
          {
            "text": "(−∞; 2) ∩ (−1; ∞) = (−1; 2)",
            "answer": true,
            "why": "Spoločná časť je medzi −1 a 2, oba konce sú otvorené."
          },
          {
            "text": "(−∞; 2⟩ ∪ (0; ∞) = ℝ",
            "answer": true,
            "why": "Intervaly sa prekrývajú, spolu pokryjú celú os."
          }
        ]
      },
      {
        "id": "cele-v-prieniku",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "prienik",
        "title": "Koľko celých čísel?",
        "prompt": "Nech A = ⟨−3; 5) a B = (1; 9⟩. Koľko celých čísel patrí do A ∩ B?",
        "validate": "exact",
        "answer": 3,
        "success": "Správne. A ∩ B = (1; 5), obsahuje celé čísla 2, 3, 4.",
        "hint": "Najprv urči prienik ako interval a potom v ňom spočítaj celé čísla. Skontroluj koncové body.",
        "reveal": "Správne je 3: A ∩ B = (1; 5), takže 2, 3 a 4. Čísla 1 aj 5 nepatria."
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Zdôvodni krajný bod",
        "prompt": "Prečo pri prieniku A = ⟨−1; 3) a B = ⟨3; 7⟩ nepatrí číslo 3 do výsledku?",
        "model": "Číslo 3 síce patrí do B, ale nepatrí do A. Do prieniku musí číslo patriť do oboch intervalov, preto 3 v prieniku nie je."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Bez mobilu",
        "html": "<p>V zošite zakresli na jednu číselnú os <strong>A = (−3; 2⟩</strong> a <strong>B = ⟨0; 5)</strong>. Urči <strong>A ∩ B</strong> aj <strong>A ∪ B</strong> a pri každom výsledku skontroluj oba krajné body.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: prienik a zjednotenie",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Najprv si vždy zakresli oba intervaly pod seba. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "A = ⟨−2; 3⟩, B = ⟨1; 6⟩. Urči A ∩ B a A ∪ B.",
            "answer": "A ∩ B = ⟨1; 3⟩<br>A ∪ B = ⟨−2; 6⟩"
          },
          {
            "level": "zaklad",
            "text": "A = (0; 4), B = (2; 8). Urči A ∩ B a A ∪ B.",
            "answer": "A ∩ B = (2; 4)<br>A ∪ B = (0; 8)"
          },
          {
            "level": "zaklad",
            "text": "A = ⟨1; 3), B = ⟨5; 7⟩. Urči A ∩ B a A ∪ B.",
            "answer": "A ∩ B = ∅<br>A ∪ B = ⟨1; 3) ∪ ⟨5; 7⟩ (nedá sa zapísať jedným intervalom)"
          },
          {
            "level": "zaklad",
            "text": "A = (−∞; 2⟩, B = ⟨−1; ∞). Urči A ∩ B a A ∪ B.",
            "answer": "A ∩ B = ⟨−1; 2⟩<br>A ∪ B = (−∞; ∞) = ℝ"
          },
          {
            "level": "rozsirenie",
            "text": "Pozor na krajné body: a) ⟨1; 4) ∩ ⟨4; 7⟩ b) ⟨1; 4⟩ ∩ ⟨4; 7⟩ c) ⟨1; 4) ∪ ⟨4; 7⟩ d) ⟨1; 4) ∪ (4; 7⟩",
            "answer": "a) ∅<br>b) {4}<br>c) ⟨1; 7⟩<br>d) ⟨1; 4) ∪ (4; 7⟩, číslo 4 chýba"
          },
          {
            "level": "rozsirenie",
            "text": "A = ⟨−5; 1⟩, B = (−2; 4), C = ⟨0; 6⟩. Urči a) A ∩ B ∩ C b) A ∪ B ∪ C",
            "answer": "a) A ∩ B = (−2; 1⟩, ďalej ∩ C = ⟨0; 1⟩<br>b) A ∪ B = ⟨−5; 4), ďalej ∪ C = ⟨−5; 6⟩"
          },
          {
            "level": "rozsirenie",
            "text": "Patria čísla −1, 0, 2, 5 do množiny (−∞; −1) ∪ ⟨2; ∞)?",
            "answer": "−1: nie (otvorený koniec)<br>0: nie (leží v diere medzi −1 a 2)<br>2: áno<br>5: áno"
          },
          {
            "level": "rozsirenie",
            "text": "A = ⟨−4; 2), B = (−1; 5⟩. Vypíš celé čísla a) v A ∩ B b) v A ∪ B.",
            "answer": "a) A ∩ B = (−1; 2), celé čísla: 0, 1<br>b) A ∪ B = ⟨−4; 5⟩, celé čísla: −4, −3, −2, −1, 0, 1, 2, 3, 4, 5"
          },
          {
            "level": "bonus",
            "text": "Nájdi interval B tak, aby ⟨0; 5) ∩ B = ⟨3; 5) a ⟨0; 5) ∪ B = ⟨0; 8⟩.",
            "answer": "B = ⟨3; 8⟩. Ľavý koniec 3 patrí, lebo 3 ∈ prieniku, pravý koniec 8 patrí, lebo 8 ∈ zjednotení, a 5 patrí do B, lebo bez neho by v zjednotení chýbalo."
          },
          {
            "level": "bonus",
            "text": "Pre ktoré a je ⟨1; 4⟩ ∩ (a; 7) neprázdny?",
            "answer": "Pre a &lt; 4. Pre a = 4 je (4; 7) ∩ ⟨1; 4⟩ = ∅, pre a &lt; 4 patria do prieniku aspoň čísla tesne pod 4."
          },
          {
            "level": "bonus",
            "text": "Rozhodni a zdôvodni: a) Zjednotenie dvoch intervalov je vždy interval. b) Prienik dvoch intervalov je ∅ alebo interval (aj jednoprvkový {a}).",
            "answer": "a) nepravda: ⟨0; 1⟩ ∪ ⟨2; 3⟩ nie je interval, lebo chýbajú čísla medzi 1 a 2<br>b) pravda: spoločná časť je súvislá alebo prázdna"
          },
          {
            "level": "bonus",
            "text": "Zapíš ako zjednotenie intervalov: a) všetky reálne čísla okrem 2 b) všetky reálne čísla okrem 1 a 3",
            "answer": "a) (−∞; 2) ∪ (2; ∞)<br>b) (−∞; 1) ∪ (1; 3) ∪ (3; ∞)"
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "prienik intervalov",
          "zjednotenie intervalov",
          "kontrola krajných bodov"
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
        "space": 5,
        "text": "A = ⟨−3; 2⟩, B = ⟨0; 5⟩. Urči A ∩ B a A ∪ B. Zakresli na os.",
        "answer": "A ∩ B = ⟨0; 2⟩<br>A ∪ B = ⟨−3; 5⟩"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 5,
        "text": "A = (1; 6), B = (4; 9). Urči A ∩ B a A ∪ B.",
        "answer": "A ∩ B = (4; 6)<br>A ∪ B = (1; 9)"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 5,
        "text": "A = ⟨−5; −1), B = (2; 7⟩. Urči A ∩ B a A ∪ B.",
        "answer": "A ∩ B = ∅<br>A ∪ B = ⟨−5; −1) ∪ (2; 7⟩"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 7,
        "text": "Urči A ∩ B a A ∪ B: a) A = ⟨1; 4), B = (2; 4⟩ b) A = (−3; 0⟩, B = ⟨0; 2) c) A = (−3; 0), B = ⟨0; 2) d) A = ⟨−2; 2⟩, B = (−1; 1)",
        "answer": "a) ∩ = (2; 4), ∪ = ⟨1; 4⟩<br>b) ∩ = {0}, ∪ = (−3; 2)<br>c) ∩ = ∅, ∪ = (−3; 2) (0 patrí do B)<br>d) ∩ = (−1; 1), ∪ = ⟨−2; 2⟩"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 7,
        "text": "Urči A ∩ B a A ∪ B: a) A = (−∞; 5), B = ⟨2; ∞) b) A = (−∞; −1⟩, B = (−3; ∞) c) A = (−∞; 0), B = (0; ∞) d) A = (−∞; 4⟩, B = ⟨4; ∞)",
        "answer": "a) ∩ = ⟨2; 5), ∪ = ℝ<br>b) ∩ = (−3; −1⟩, ∪ = ℝ<br>c) ∩ = ∅, ∪ = (−∞; 0) ∪ (0; ∞) (všetky čísla okrem 0)<br>d) ∩ = {4}, ∪ = ℝ"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 7,
        "text": "A = ⟨−6; −1⟩, B = (−4; 2), C = ⟨−2; 5). Urči a) A ∩ B ∩ C b) A ∪ B ∪ C c) (A ∩ B) ∪ C",
        "answer": "a) A ∩ B = (−4; −1⟩, ďalej ∩ C = ⟨−2; −1⟩<br>b) A ∪ B = ⟨−6; 2), ďalej ∪ C = ⟨−6; 5)<br>c) (−4; −1⟩ ∪ ⟨−2; 5) = (−4; 5)"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zapíš ako zjednotenie intervalov množinu čísel, pre ktoré platí: a) x < −2 alebo x ≥ 3 b) x ≠ 4 c) x ≤ 0 alebo x > 5 d) x ≤ −1 alebo x ≥ −1",
        "answer": "a) (−∞; −2) ∪ ⟨3; ∞)<br>b) (−∞; 4) ∪ (4; ∞)<br>c) (−∞; 0⟩ ∪ (5; ∞)<br>d) (−∞; ∞) = ℝ"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Ku každému intervalu napíš všetky čísla, ktoré do neho nepatria: a) (−2; 5) b) ⟨0; 3⟩ c) (−∞; 1⟩ d) ⟨−4; ∞)",
        "answer": "a) (−∞; −2⟩ ∪ ⟨5; ∞)<br>b) (−∞; 0) ∪ (3; ∞)<br>c) (1; ∞)<br>d) (−∞; −4)"
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "A = ⟨−6; 1), B = (−3; 4⟩. Vypíš celé čísla z A ∩ B. Koľko celých čísel je v A ∪ B?",
        "answer": "A ∩ B = (−3; 1): −2, −1, 0.<br>A ∪ B = ⟨−6; 4⟩: −6 až 4, teda 11 čísel."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Sklad vyžaduje množstvo z intervalu ⟨40; 120⟩ l, čerpadlo spoľahlivo pracuje pre (80; 200⟩ l. Ktoré množstvá vyhovujú obom podmienkam? Ktoré aspoň jednej?",
        "answer": "Obom: (80; 120⟩<br>Aspoň jednej: ⟨40; 200⟩"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Nájdi interval B tak, aby ⟨−2; 6) ∩ B = (1; 6) a ⟨−2; 6) ∪ B = ⟨−2; 9⟩.",
        "answer": "B = (1; 9⟩. Číslo 1 nesmie patriť do B, lebo nie je v prieniku. Číslo 6 musí patriť do B, lebo je v zjednotení a do ⟨−2; 6) nepatrí. Číslo 9 patrí do B."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Pre ktoré a je ⟨a; 3) ∩ ⟨1; 5⟩ = ⟨1; 3)? Pre ktoré a je tento prienik prázdny?",
        "answer": "Pre a ≤ 1. Ak 1 &lt; a &lt; 3, dostaneme ⟨a; 3), čo nie je ⟨1; 3).<br>Prázdny je pre a ≥ 3."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Pre ktoré a je zjednotenie ⟨0; 2) ∪ ⟨a; 5⟩ jeden interval?",
        "answer": "Pre a ≤ 2. Vtedy číslo 2 patrí do ⟨a; 5⟩ a „diera“ nevznikne. Pre a &gt; 2 chýbajú čísla od 2 po a."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 8,
        "text": "Rozhodni a zdôvodni: a) Zjednotenie dvoch intervalov je vždy interval. b) Prienik dvoch intervalov je ∅ alebo interval. c) A ∩ B ⊆ A ∪ B pre každé A, B. d) Ak A ∩ B = ∅, tak A ∪ B nie je interval.",
        "answer": "a) nepravda: ⟨0; 1⟩ ∪ ⟨2; 3⟩<br>b) pravda (môže ísť aj o jednoprvkovú množinu {a})<br>c) pravda: čo je v oboch, je aj aspoň v jednom<br>d) nepravda: ⟨0; 1) ∩ ⟨1; 2⟩ = ∅, ale ∪ = ⟨0; 2⟩ je interval"
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 6,
        "text": "a) Urči riešenie, ak platia naraz x ∈ (−∞; 5), x ∈ ⟨−2; ∞) a x ∈ (−1; 8). b) Urči A ∪ (B ∩ C) pre A = (−∞; −3), B = ⟨−4; 3⟩, C = (0; 9).",
        "answer": "a) (−1; 5)<br>b) B ∩ C = (0; 3⟩, takže A ∪ (B ∩ C) = (−∞; −3) ∪ (0; 3⟩"
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Intervaly A a B majú dĺžky 5 a 4 a ich prienik má dĺžku 2. Akú dĺžku má A ∪ B, ak je to interval? Vysvetli a vyskúšaj na príklade.",
        "answer": "5 + 4 − 2 = 7, lebo dĺžku prieniku sme započítali dvakrát. Príklad: A = ⟨0; 5⟩, B = ⟨3; 7⟩, A ∩ B = ⟨3; 5⟩ (dĺžka 2), A ∪ B = ⟨0; 7⟩ (dĺžka 7)."
      }
    ]
  }
});
