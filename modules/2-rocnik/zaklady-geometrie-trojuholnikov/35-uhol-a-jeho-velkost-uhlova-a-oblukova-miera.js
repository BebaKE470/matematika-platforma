MathPlatform.registerModule({
  "id": "2-u05-h035",
  "teacher": {
    "placement": "2. ročník · Základy geometrie trojuholníkov · 35. hodina: Uhol a jeho veľkosť, uhlová a oblúková miera",
    "prerequisites": [
      "učivo ZŠ: uhol a jeho veľkosť v stupňoch, meranie uhlomerom",
      "predchádzajúce hodiny (33–34): zhodnosť, podobnosť a klasifikácia trojuholníkov"
    ],
    "planContent": [
      "Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Modul vychádza z názvu hodiny; obsah je doplnený podľa štandardnej stredoškolskej osnovy geometrie."
    ],
    "planPerformance": [
      "Téma hodiny podľa plánu: „Uhol a jeho veľkosť, Uhlová a oblúková miera“. Hodina zavádza oblúkovú mieru (radián) ako novú jednotku popri doteraz jedinej známej stupňovej miere."
    ],
    "goals": [
      "Kognitívny cieľ: žiak vysvetlí oblúkovú mieru uhla (radián) ako pomer dĺžky oblúka k polomeru kružnice a pozná vzťah medzi stupňovou a oblúkovou mierou (180° = π rad).",
      "Afektívny cieľ: žiak vníma radián ako alternatívnu, no rovnocennú jednotku k stupňu, nie ako náhradu.",
      "Praktický cieľ: žiak rozlíši oba zápisy veľkosti uhla a chápe ich vzájomný vzťah.",
      "Kritérium úspechu: žiak správne vyrieši aspoň 4 z 5 úloh a vysvetlí, čo znamená 1 radián."
    ],
    "competencies": [
      "matematická komunikácia a presné používanie novej terminológie a symboliky",
      "porozumenie novej jednotke miery ako pomeru (bezrozmerné číslo)",
      "prepájanie geometrickej predstavy (dĺžka oblúka) s číselnou hodnotou",
      "digitálna kompetencia pri účelnom použití interaktívnej platformy"
    ],
    "enrichment": [
      "Návrh nového maturitného štandardu zaraďuje jednotkovú kružnicu a oblúkovú mieru (radián) do celku Závislosti, funkcie a práca s údajmi (Periodické deje a cyklickosť), s dôrazom na prevod medzi stupňovou a oblúkovou mierou. Slúži iba ako orientačné obohatenie — táto hodina zavádza iba samotný pojem, prevody nasledujú v hodine 36."
    ],
    "flow": [
      "0–6 min – zopakovať meranie uhla v stupňoch uhlomerom zo ZŠ.",
      "6–16 min – zaviesť oblúkovú mieru: 1 radián je veľkosť uhla, pri ktorom dĺžka oblúka zodpovedá polomeru kružnice; zaviesť vzťah 180° = π rad.",
      "16–24 min – spoločné riešenie príkladov na tabuli — porovnanie oboch mier na známych uhloch (90°, 180°, 360°).",
      "24–38 min – platforma: precvičenie porozumenia oblúkovej miere a základného vzťahu k stupňovej miere.",
      "38–43 min – tri úlohy v zošite bez aplikácie.",
      "43–45 min – sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak chápe radián ako pomer dĺžok (bezrozmerné číslo), nie ako novú fyzikálnu jednotku",
      "či pozná základný vzťah 180° = π rad"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu; mobil nenahrádza ručné počítanie.",
      "Metódy a formy: riadený rozhovor, demonštrácia s otázkami, samostatná práca a formatívna spätná väzba.",
      "Pomôcky: tabuľa, zošit, písacie potreby, projektor/interaktívna tabuľa a platforma; kružidlo na demonštráciu oblúka.",
      "Medzipredmetové vzťahy: fyzika – uhlová rýchlosť; informatika a technická prax – goniometrické funkcie v tabuľkových kalkulátoroch pracujú s radiánmi.",
      "ŠVVP: podľa žiaka predĺžiť čas, znížiť počet položiek bez zníženia jadra cieľa, ponechať vzťah 180°=π rad viditeľný.",
      "Hodnotenie: priebežná slovná spätná väzba a záverečné sebahodnotenie; XP v platforme nie sú známka."
    ]
  },
  "student": {
    "title": "Uhlová a oblúková miera",
    "subtitle": "Téma 35 · Základy geometrie trojuholníkov",
    "intro": "Popri stupňoch spoznáme druhú jednotku na meranie uhlov, radián. Pomôže nám pri dĺžke oblúka a neskôr pri goniometrii.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Zo základnej školy vieš merať uhol v <strong>stupňoch</strong> pomocou uhlomera.</p><p>Z predchádzajúcich dvoch hodín (33–34) už poznáš zhodnosť, podobnosť a klasifikáciu trojuholníkov.</p><p>Dnes spoznáme <strong>druhú</strong> jednotku na meranie tej istej veličiny — uhla.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vysvetliť, čo je radián (oblúková miera uhla)",
          "poznať vzťah 180° = π rad"
        ]
      },
      {
        "id": "bridge",
        "type": "info",
        "phase": "POCHOP",
        "title": "Iný spôsob merania toho istého uhla",
        "html": "<p>Doteraz si veľkosť uhla meral v <strong>stupňoch</strong> (°). Existuje aj iná jednotka — <strong>radián</strong> (oblúková miera), založená na dĺžke oblúka kružnice.</p>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "new-concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Čo je radián?",
        "html": "<p><strong>1 radián</strong> je veľkosť stredového uhla, pri ktorom dĺžka príslušného oblúka kružnice je rovná polomeru tejto kružnice.</p><p>Radián je teda <strong>pomer</strong> dvoch dĺžok (oblúk : polomer), preto je to bezrozmerné číslo — nepíšeme k nemu jednotku (alebo iba „rad“).</p><div class=\"formula\"><span class=\"mini-label\">ZÁKLADNÝ VZŤAH</span>180° = π rad</div>",
        "remember": "1 rad = uhol, pri ktorom dĺžka oblúka = polomer. 180° = π rad."
      },
      {
        "id": "radian-obraz",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Radián na obrázku",
        "html": "<p>Nakresli kružnicu s polomerom r. Na kružnicu naniesieme oblúk, ktorý je <strong>práve tak dlhý ako polomer</strong>. Stredový uhol, ktorý k nemu patrí, má veľkosť <strong>1 radián</strong>.</p><div class=\"logic-visual\"><svg viewBox=\"0 0 300 220\" role=\"img\" aria-label=\"Stredový uhol 1 radián: dĺžka oblúka je rovná polomeru\" style=\"max-width:300px\">\n<circle cx=\"120\" cy=\"110\" r=\"80\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\" opacity=\".45\"/>\n<line x1=\"120\" y1=\"110\" x2=\"200\" y2=\"110\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n<line x1=\"120\" y1=\"110\" x2=\"163.2\" y2=\"42.7\" stroke=\"currentColor\" stroke-width=\"2.5\"/>\n<path d=\"M 200 110 A 80 80 0 0 0 163.2 42.7\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"7\"/>\n<path d=\"M 146 110 A 26 26 0 0 0 134.0 88.1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/>\n<circle cx=\"120\" cy=\"110\" r=\"3.5\" fill=\"currentColor\"/>\n<g font-family=\"system-ui\" font-size=\"17\" fill=\"currentColor\"><text x=\"104\" y=\"128\">O</text><text x=\"156\" y=\"130\">r</text><text x=\"168\" y=\"55\" opacity=\".9\">r</text><text x=\"153\" y=\"102\" font-size=\"14\">1 rad</text><text x=\"214\" y=\"74\" font-size=\"15\">oblúk = r</text></g></svg></div><p>Uhol teda meriame tým, <strong>koľkokrát sa polomer zmestí do oblúka</strong>. Ak je oblúk 2-krát dlhší ako polomer, uhol má 2 rad. Ak je 3,5-krát dlhší, uhol má 3,5 rad.</p><div class=\"formula\">φ = s : r<span class=\"formula-note\">s je dĺžka oblúka, r je polomer, φ je veľkosť uhla v radiánoch. Pomer nezávisí od veľkosti kružnice.</span></div>"
      },
      {
        "id": "radian-pi",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prečo je 180° = π rad",
        "html": "<p>Obvod kružnice je 2πr. Polomer sa do neho zmestí 2π-krát, preto plný uhol má <strong>2π rad</strong>. Polovica kružnice má oblúk πr a uhol <strong>π rad</strong>, čo je 180°.</p><div class=\"formula\">360° = 2π rad,  180° = π rad<span class=\"formula-note\">Jeden radián je približne 180° : π ≈ 57,3°.</span></div><p>Najčastejšie uhly si zapamätaj. Každý je zlomok z 180° = π:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>stupne</th><th>0°</th><th>30°</th><th>45°</th><th>60°</th><th>90°</th><th>120°</th><th>135°</th><th>150°</th><th>180°</th><th>270°</th><th>360°</th></tr></thead><tbody><tr><td>radiány</td><td>0</td><td>π/6</td><td>π/4</td><td>π/3</td><td>π/2</td><td>2π/3</td><td>3π/4</td><td>5π/6</td><td>π</td><td>3π/2</td><td>2π</td></tr></tbody></table></div><p>Pri zápise v radiánoch jednotku „rad“ môžeme vynechať. „Uhol π/2“ znamená π/2 radiánu, teda 90°.</p><div class=\"warning\"><strong>Pozor:</strong> Nepleť si číslo bez jednotky: uhol 2 je 2 rad (asi 114,6°), nie 2°.</div>",
        "remember": "180° = π rad, 360° = 2π rad. 1 rad ≈ 57,3°."
      },
      {
        "id": "dlzka-oblukua",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Dĺžka oblúka v radiánoch",
        "html": "<p>Z definície φ = s : r hneď dostaneme dĺžku oblúka:</p><div class=\"formula\">s = r · φ<span class=\"formula-note\">φ musí byť v radiánoch. Ak by bol v stupňoch, vzorec neplatí.</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kružnica s polomerom 5 cm, uhol 2 rad: s = 5 · 2 = 10 cm.</p><p>Polomer 6 cm, uhol π/3: s = 6 · π/3 = 2π ≈ 6,28 cm.</p><p>Oblúk 12 cm pri polomere 8 cm: φ = 12 : 8 = 1,5 rad.</p></div><p>Práve preto sa v matematike a fyzike uprednostňujú radiány: vzorec je jednoduchý a bez prevodového čísla.</p>"
      },
      {
        "id": "q-basic",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "pojem radiánu",
        "question": "Čo presne znamená, že uhol má veľkosť 1 radián?",
        "options": [
          "Dĺžka oblúka prislúchajúceho tomuto uhlu sa rovná polomeru kružnice.",
          "Uhol má presne 1 stupeň.",
          "Uhol je presne stotinou plného uhla."
        ],
        "answer": 0,
        "correct": "Správne. To je presne definícia radiánu — pomer dĺžky oblúka k polomeru.",
        "hint": "Zopakuj si definíciu radiánu z tejto hodiny."
      },
      {
        "id": "q-relation",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "vzťah stupňov a radiánov",
        "question": "Koľko radiánov zodpovedá plnému uhlu 360°?",
        "options": [
          "π rad",
          "2π rad",
          "360 rad"
        ],
        "answer": 1,
        "correct": "Správne. Keďže 180° = π rad, dvojnásobný uhol 360° zodpovedá 2π rad.",
        "hint": "Použi vzťah 180° = π rad a zdvojnásob obe strany."
      },
      {
        "id": "q-onerad",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "pojem radiánu",
        "question": "Približne koľko stupňov má uhol 1 radián?",
        "options": [
          "1°",
          "57°",
          "180°"
        ],
        "answer": 1,
        "correct": "Správne. 1 rad = 180° : π ≈ 57,3°.",
        "hint": "Vydeľ 180° číslom π ≈ 3,14."
      },
      {
        "id": "q-arc",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "dĺžka oblúka",
        "question": "Kružnica má polomer 4 cm. Aký dlhý je oblúk so stredovým uhlom 2 rad?",
        "options": [
          "2 cm",
          "6 cm",
          "8 cm"
        ],
        "answer": 2,
        "correct": "Správne. s = r · φ = 4 · 2 = 8 cm.",
        "hint": "Použi vzorec s = r · φ, uhol je v radiánoch."
      },
      {
        "id": "q-half",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "vzťah stupňov a radiánov",
        "question": "Oblúk má dĺžku π · r, teda polovicu obvodu kružnice. Aký stredový uhol mu zodpovedá?",
        "options": [
          "90°",
          "360°",
          "180°"
        ],
        "answer": 2,
        "correct": "Správne. φ = s : r = π, to je 180°.",
        "hint": "Vydeľ dĺžku oblúka polomerom."
      },
      {
        "id": "sort-rad",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "pojem radiánu",
        "title": "Pravda alebo nepravda?",
        "question": "Rozhodni, či je tvrdenie o radiánoch pravdivé.",
        "labels": [
          "Pravda",
          "Nepravda"
        ],
        "items": [
          {
            "text": "180° = π rad",
            "answer": true,
            "why": "Polovica kružnice má uhol π rad."
          },
          {
            "text": "1 rad = 1°",
            "answer": false,
            "why": "1 rad je asi 57,3°."
          },
          {
            "text": "Plný uhol má 2π rad.",
            "answer": true,
            "why": "Obvod 2πr je 2π-krát dlhší ako polomer."
          },
          {
            "text": "Radián meria dĺžku, podobne ako centimeter.",
            "answer": false,
            "why": "Radián je pomer dvoch dĺžok, meria uhol."
          },
          {
            "text": "Vzorec s = r · φ platí, aj keď je φ v stupňoch.",
            "answer": false,
            "why": "Vzorec platí iba pre uhol v radiánoch."
          },
          {
            "text": "Uhol 2 rad je väčší ako 100°.",
            "answer": true,
            "why": "2 rad ≈ 114,6°."
          }
        ]
      },
      {
        "id": "matrix-table",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "vzťah stupňov a radiánov",
        "title": "Priraď radiány ku stupňom",
        "labels": [
          "π/6",
          "π/4",
          "π/3",
          "π/2",
          "π"
        ],
        "items": [
          {
            "text": "30°",
            "answer": "π/6"
          },
          {
            "text": "45°",
            "answer": "π/4"
          },
          {
            "text": "60°",
            "answer": "π/3"
          },
          {
            "text": "90°",
            "answer": "π/2"
          },
          {
            "text": "180°",
            "answer": "π"
          }
        ]
      },
      {
        "id": "n-arc",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "dĺžka oblúka",
        "title": "Dĺžka oblúka",
        "prompt": "Polomer kružnice je 5 cm a stredový uhol 1,6 rad. Aká dlhá je dĺžka oblúka (v cm)?",
        "validate": "exact",
        "answer": 8,
        "success": "Správne. s = 5 · 1,6 = 8 cm.",
        "hint": "Vynásob polomer uhlom v radiánoch.",
        "reveal": "Správne je 8: s = r · φ = 5 · 1,6."
      },
      {
        "id": "n-angle",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "oblúková miera",
        "title": "Uhol z oblúka",
        "prompt": "Oblúk má dĺžku 12 cm a polomer kružnice je 8 cm. Aký je stredový uhol v radiánoch?",
        "validate": "exact",
        "answer": 1.5,
        "success": "Správne. φ = s : r = 12 : 8 = 1,5 rad.",
        "hint": "Uhol v radiánoch je pomer dĺžky oblúka a polomeru.",
        "reveal": "Správne je 1,5: 12 : 8."
      },
      {
        "id": "q-error",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak tvrdí, že radián je jednotka dĺžky, podobná centimetru. Kde je chyba?",
        "options": [
          "Radián je jednotka UHLA (pomer dvoch dĺžok, teda bezrozmerné číslo), nie jednotka dĺžky.",
          "Žiadna chyba, radián je naozaj jednotka dĺžky.",
          "Radián je jednotka objemu."
        ],
        "answer": 0,
        "correct": "Presne. Radián vzniká ako pomer dvoch dĺžok (oblúk/polomer), takže jednotky dĺžky sa vykrátia — výsledné číslo je bezrozmerné a vyjadruje veľkosť <span class=\"hl\">uhla</span>.",
        "hint": "Rozmysli si, čím je radián definovaný — pomerom dvoch dĺžok, alebo priamo jednou dĺžkou?"
      },
      {
        "id": "q-application",
        "type": "choice",
        "phase": "PRENES",
        "skill": "aplikácia",
        "question": "Prečo tabuľkové kalkulátory a mnohé technické výpočty pracujú s uhlom v radiánoch namiesto v stupňoch?",
        "options": [
          "Stupne sa v matematike vôbec nepoužívajú.",
          "Radián je presnejšia jednotka ako stupeň.",
          "Radián je bezrozmerné číslo priamo naviazané na dĺžku oblúka, čo zjednodušuje mnohé vzorce (napr. dĺžku oblúka, uhlovú rýchlosť) bez potreby prevodového koeficientu."
        ],
        "answer": 2,
        "correct": "Správne. Keďže radián priamo súvisí s dĺžkou oblúka a polomerom, viaceré vzorce (napr. s = r·φ) sú v radiánoch jednoduchšie, bez zbytočného prevodového koeficientu.",
        "hint": "Zamysli sa, prečo by mohlo byť výhodné mať uhol vyjadrený priamo cez pomer dĺžok."
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Vysvetli vlastnými slovami",
        "prompt": "Prečo je radián bezrozmerné číslo, hoci vznikol z dvoch dĺžok (oblúka a polomeru)?",
        "model": "Radián je definovaný ako podiel dĺžky oblúka a dĺžky polomeru — obe veličiny sa merajú v rovnakej jednotke (napríklad centimetroch), takže pri delení sa táto jednotka vykráti. Výsledné číslo je teda čisté (bezrozmerné), presne tak ako keď vydelíme dve rovnaké jednotky pri výpočte obyčajného pomeru."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Riešenie bez mobilu",
        "html": "<p>V zošite: <strong>a)</strong> Zapíš vzťah medzi 90° a radiánmi (použi zlomok π). <strong>b)</strong> Vysvetli vlastnými slovami, prečo dĺžka oblúka polovice kružnice zodpovedá uhlu π rad.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "final-check",
        "type": "choice",
        "phase": "OVER",
        "skill": "vzťah stupňov a radiánov",
        "question": "Koľko radiánov zodpovedá uhlu 90° (štvrtina plného uhla)?",
        "options": [
          "π/4 rad",
          "90 rad",
          "π/2 rad"
        ],
        "answer": 2,
        "correct": "Správne. Keďže 180° = π rad, polovičný uhol 90° zodpovedá polovici, teda π/2 rad.",
        "hint": "90° je polovica zo 180° — vezmi polovicu z π rad."
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: oblúková miera",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu. Úlohy sú rozdelené podľa náročnosti: základ, rozšírenie, bonus.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Doplň (v radiánoch): a) 180° b) 360° c) 90° d) 60°",
            "answer": "a) π<br>b) 2π<br>c) π/2<br>d) π/3"
          },
          {
            "level": "zaklad",
            "text": "Zapíš v radiánoch (použi tabuľku z hodiny): a) 30° b) 45° c) 120° d) 270°",
            "answer": "a) π/6<br>b) π/4<br>c) 2π/3<br>d) 3π/2"
          },
          {
            "level": "zaklad",
            "text": "Zapíš v stupňoch: a) π/2 b) π/4 c) 2π d) π/6",
            "answer": "a) 90°<br>b) 45°<br>c) 360°<br>d) 30°"
          },
          {
            "level": "zaklad",
            "text": "Kružnica má polomer 3 cm. Vypočítaj dĺžku oblúka pre uhol a) 2 rad b) 1 rad c) π rad (π ≈ 3,14)",
            "answer": "a) 6 cm<br>b) 3 cm<br>c) 3π ≈ 9,42 cm"
          },
          {
            "level": "rozsirenie",
            "text": "Vypočítaj dĺžku oblúka: a) r = 4 cm, φ = 0,5 b) r = 10 cm, φ = π/2 c) r = 6 cm, φ = 2π/3 d) r = 2,5 m, φ = 3",
            "answer": "a) 2 cm<br>b) 5π ≈ 15,7 cm<br>c) 4π ≈ 12,57 cm<br>d) 7,5 m"
          },
          {
            "level": "rozsirenie",
            "text": "Vypočítaj uhol v radiánoch: a) s = 9 cm, r = 6 cm b) s = 5π cm, r = 10 cm c) s = 7 cm, r = 2 cm",
            "answer": "a) 1,5 rad<br>b) π/2 rad (90°)<br>c) 3,5 rad"
          },
          {
            "level": "rozsirenie",
            "text": "Porovnaj bez kalkulačky (1 rad ≈ 57°): a) 1 rad a 50° b) 2 rad a 100° c) 3 rad a 180°",
            "answer": "a) 1 rad ≈ 57° je väčší ako 50°<br>b) 2 rad ≈ 114° je väčší ako 100°<br>c) 3 rad ≈ 172° je menší ako 180° (3 < π)"
          },
          {
            "level": "rozsirenie",
            "text": "Minútová ručička je dlhá 8 cm. Za 15 minút opíše uhol π/2. Aký dlhý oblúk prejde jej hrot?",
            "answer": "s = 8 · π/2 = 4π ≈ 12,6 cm"
          },
          {
            "level": "bonus",
            "text": "Koleso má polomer 30 cm. a) Akú dráhu prejde pri jednej otáčke? b) Koľko otáčok urobí na 10 m?",
            "answer": "a) 2π · 30 = 60π ≈ 188,5 cm<br>b) 1000 : (60π) ≈ 5,3 otáčky"
          },
          {
            "level": "bonus",
            "text": "Aký uhol v radiánoch opíše hodinová ručička za 1 hodinu? A minútová za 1 minútu?",
            "answer": "Hodinová: 2π : 12 = π/6. Minútová: 2π : 60 = π/30."
          },
          {
            "level": "bonus",
            "text": "Prečo je veľkosť uhla v radiánoch rovnaká pre kružnice s rôznym polomerom?",
            "answer": "Ak zväčšíme polomer k-krát, aj oblúk sa zväčší k-krát. Podiel s : r sa nezmení."
          },
          {
            "level": "bonus",
            "text": "Oblúk 12 cm prislúcha uhlu 2 rad. Aký je polomer kružnice?",
            "answer": "r = s : φ = 12 : 2 = 6 cm."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "pojem radiánu",
          "vzťah 180°=π rad",
          "argumentácia"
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
        "text": "Zapíš v radiánoch: a) 0° b) 90° c) 180° d) 270° e) 360°",
        "answer": "a) 0<br>b) π/2<br>c) π<br>d) 3π/2<br>e) 2π"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj dĺžku oblúka s = r · φ: a) r = 5 cm, φ = 2 b) r = 3 cm, φ = 1,5 c) r = 8 cm, φ = 0,25",
        "answer": "a) 10 cm<br>b) 4,5 cm<br>c) 2 cm"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj uhol φ = s : r v radiánoch: a) s = 6 cm, r = 3 cm b) s = 10 cm, r = 4 cm c) s = r",
        "answer": "a) 2<br>b) 2,5<br>c) 1"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zapíš v radiánoch ako zlomok π: a) 30° b) 45° c) 60° d) 120° e) 135° f) 150°",
        "answer": "a) π/6<br>b) π/4<br>c) π/3<br>d) 2π/3<br>e) 3π/4<br>f) 5π/6"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Zapíš v stupňoch: a) π/3 b) 3π/4 c) 5π/6 d) 3π/2 e) 5π/3",
        "answer": "a) 60°<br>b) 135°<br>c) 150°<br>d) 270°<br>e) 300°"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj dĺžku oblúka (π ≈ 3,14, na 2 desatinné miesta): a) r = 12 cm, φ = π/3 b) r = 9 cm, φ = 2π/3 c) r = 5 cm, φ = π/6 d) r = 20 cm, φ = 3π/2",
        "answer": "a) 4π ≈ 12,57 cm<br>b) 6π ≈ 18,85 cm<br>c) 5π/6 ≈ 2,62 cm<br>d) 30π ≈ 94,25 cm"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj uhol v radiánoch aj v stupňoch: a) s = 4π cm, r = 8 cm b) s = 3π cm, r = 2 cm c) s = π cm, r = 6 cm",
        "answer": "a) π/2, 90°<br>b) 3π/2, 270°<br>c) π/6, 30°"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Porovnaj (1 rad ≈ 57,3°): a) 1 rad a 60° b) 2 rad a 100° c) 0,5 rad a 30° d) π/3 a 1 rad",
        "answer": "a) 1 rad ≈ 57,3° je menší<br>b) 2 rad ≈ 114,6° je väčší<br>c) 0,5 rad ≈ 28,65° je menší<br>d) π/3 = 60° je väčší ako 1 rad"
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Minútová ručička je dlhá 10 cm. a) Aký uhol (v rad) opíše za 10 minút? b) Akú dráhu prejde jej hrot za 10 minút? c) A za 45 minút (uhol aj dráha)?",
        "answer": "a) 10/60 · 2π = π/3<br>b) 10 · π/3 ≈ 10,5 cm<br>c) 45/60 · 2π = 3π/2, dráha 15π ≈ 47,1 cm"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Rozhodni, či je tvrdenie pravdivé: a) 1 rad > 1° b) Uhol 3 rad je ostrý. c) π rad je priamy uhol. d) Uhol 1,5 rad je ostrý. e) 2π rad = 360°.",
        "answer": "a) áno<br>b) nie (3 rad ≈ 172°, je tupý)<br>c) áno<br>d) áno (1,5 &lt; π/2 ≈ 1,57)<br>e) áno"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Koleso bicykla má polomer 35 cm. a) Akú dráhu prejde pri jednej otáčke? b) Koľko otáčok urobí na 1 km?",
        "answer": "a) 2π · 35 = 70π ≈ 219,9 cm<br>b) 100 000 : (70π) ≈ 455 otáčok"
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 5,
        "text": "Aký stredový uhol (v rad) prislúcha oblúku, ktorý je a) rovný polomeru b) rovný polovici obvodu c) rovný celému obvodu?",
        "answer": "a) 1 rad<br>b) π rad<br>c) 2π rad"
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Polomer Zeme je približne 6 370 km. Aká dlhá je časť poludníka s uhlom 1° (zapíš 1° v radiánoch)?",
        "answer": "1° = π/180 rad. s = 6370 · π/180 ≈ 111,2 km."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Vysvetli vlastnými slovami, prečo je uhol v radiánoch pomer dvoch dĺžok a prečo sa pri ňom nepíše jednotka.",
        "answer": "φ = s : r. Obe dĺžky sú v rovnakej jednotke (napr. cm), pri delení sa jednotka vykráti a zostane číslo."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Kruhová výseč má polomer r a stredový uhol φ. a) Vyjadri jej obvod pomocou r a φ. b) Pre aký uhol je obvod výseče rovný 3r?",
        "answer": "a) o = 2r + r · φ = r(2 + φ)<br>b) r(2 + φ) = 3r, φ = 1 rad"
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Aký uhol zvierajú hodinové ručičky o a) 3:00 b) 2:00 c) 4:00 d) 6:00 (v radiánoch)? Hodinová ručička sa pohybuje, ale počítaj v celých hodinách.",
        "answer": "Medzi susednými číslami na ciferníku je uhol π/6. a) π/2 b) π/3 c) 2π/3 d) π"
      }
    ]
  }
});
