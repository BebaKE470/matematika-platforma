MathPlatform.registerModule({
  "id": "3-u02-h023",
  "teacher": {
    "placement": "3. ročník · Planimetria · Hodina 23 · Obvod a obsah trojuholníka",
    "prerequisites": [
      "ZŠ: obsah obdĺžnika, jednotky dĺžky a obsahu",
      "2. ročník: Pytagorova veta, sínusová veta",
      "3. ročník: goniometrické funkcie (sin 30°, sin 150°) — celok 3-u01 je prebraný pred týmto celkom",
      "Hodina 22: výška, druhy trojuholníkov, vpísaná kružnica"
    ],
    "planContent": [
      "Obsah a poradie vychádzajú z aktuálneho tematického plánu 3. ročníka."
    ],
    "planPerformance": [
      "Poznať a vedieť opísať vlastnosti základných rovinných útvarov.",
      "Poznať a vedieť použiť vzťahy pre výpočet obvodov a obsahov základných rovinných útvarov."
    ],
    "goals": [
      "modul je zameraný na obsah písomky (digitálna časť približne 20–25 min)",
      "vypočítať obvod trojuholníka a rozlíšiť obvod od obsahu vrátane jednotiek",
      "použiť S = a·v/2 s ľubovoľnou stranou a jej výškou, aj z obsahu dopočítať výšku",
      "vypočítať obsah z dvoch strán a uhla medzi nimi (S = ½ab·sin γ), výšku v_a = b·sin γ a uhol z obsahu; rozlíšiť ostrý a tupý uhol (sin 150° = sin 30°)",
      "počítať obsah pravouhlého, rovnoramenného a rovnostranného trojuholníka"
    ],
    "competencies": [
      "prepájať obrázok (výška, kolmosť) s výpočtom",
      "výber vzorca podľa toho, aké údaje sú dané",
      "presný zápis s jednotkami a overenie výsledku iným spôsobom",
      "argumentovať, prečo vzorec platí (polovica obdĺžnika)"
    ],
    "enrichment": [
      "Návrh maturitného štandardu je použitý iba ako obohatenie: reprezentácie, modelovanie, presný matematický jazyk a argumentácia.",
      "Odvodenie r = S/s z troch pomocných trojuholníkov.",
      "Bonus: R = abc/(4S) zo sínusovej vety (S = ½ab·sin γ, 2R = c/sin γ) a výška z Herónovho obsahu."
    ],
    "flow": [
      "0–5 min: obvod a obsah, jednotky; odvodenie S = a·v/2 z obdĺžnika",
      "5–10 min: spoločné príklady (strana a výška, výška z obsahu)",
      "10–25 min: platforma: pravouhlý, rovnoramenný, rovnostranný trojuholník, obsah cez sínus, hľadanie chyby",
      "25–40 min: úloha BEZ MOBILU a zbierka podľa úrovne",
      "40–45 min: rozbor chýb podľa živých výsledkov"
    ],
    "diagnostics": [
      "zabúda na ½ alebo spáruje stranu s cudzou výškou",
      "zamieňa obvod a obsah, píše cm namiesto cm²",
      "pri tupouhlom trojuholníku nevie, kam padne výška",
      "dosadí uhol, ktorý nie je medzi dosadenými stranami; zabúda na ½; pri tupom uhle sa pýta, „kam padne výška“ a sin 150° nevie previesť na sin 30°"
    ],
    "partialUse": [
      "mobil nenahrádza ručné počítanie; náčrty a postupy sa píšu do zošita",
      "pri ŠVVP povoliť opornú kartu so vzorcami"
    ]
  },
  "student": {
    "title": "Obvod a obsah trojuholníka",
    "subtitle": "Obvod · S = a·v/2 · pravouhlý, rovnoramenný, rovnostranný · Herónov vzorec · sínus",
    "intro": "Zameriavame sa na to, čo bude v písomke: obvod a obsah trojuholníka, viackrokové výpočty s Pytagorovou vetou a jednotky. Pridáva sa obsah cez sínus, keď poznáme dve strany a uhol medzi nimi.",
    "estimatedTime": "25–30 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "vypočítať obvod a obsah trojuholníka a rozlíšiť jednotky",
          "použiť S = a · v / 2 a dopočítať výšku z obsahu",
          "pravouhlý a rovnoramenný trojuholník: dopočítať stranu či výšku Pytagorovou vetou a potom obvod a obsah",
          "obsah z dvoch strán a uhla medzi nimi: S = ½·a·b·sin γ, výška v_a = b·sin γ, aj pre tupý uhol",
          "modul je zameraný na obsah písomky"
        ]
      },
      {
        "id": "formulas",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Obvod a obsah trojuholníka",
        "html": "<div class=\"formula\"><span class=\"mini-label\">OBVOD</span>o = a + b + c<span class=\"formula-note\">Súčet strán, jednotka dĺžková (cm, m).</span></div>\n<div class=\"formula\"><span class=\"mini-label\">OBSAH</span>S = <span class=\"frac\"><span class=\"frac-num\">a · v<sub>a</sub></span><span class=\"frac-den\">2</span></span><span class=\"formula-note\">Strana a jej výška; jednotka štvorcová (cm², m²). Platí pre každú stranu: S = b·v<sub>b</sub>/2 = c·v<sub>c</sub>/2.</span></div>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>a = 10 cm, v<sub>a</sub> = 6 cm: S = 10 · 6 / 2 = <strong>30 cm²</strong>. Ak b = 12 cm, z 30 = 12 · v<sub>b</sub> / 2 vyjde v<sub>b</sub> = <strong>5 cm</strong>.</p></div>\n<div class=\"warning\"><strong>Pozor:</strong> do vzorca patrí strana a <em>jej</em> výška; nezabudni na delenie dvoma a na správnu jednotku (obvod v cm, obsah v cm²).</div>",
        "remember": "Obvod = súčet strán (cm), obsah = strana krát jej výška delené dvoma (cm²)."
      },
      {
        "id": "c-area1",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "obsah z výšky",
        "question": "Trojuholník má strany a = 9 cm, b = 7 cm, c = 12 cm. Výška na stranu a má dĺžku v_a = 6 cm. Aký je jeho obsah?",
        "options": [
          "54 cm²",
          "36 cm²",
          "21 cm²",
          "27 cm²"
        ],
        "answer": 3,
        "correct": "Správne: S = a · v_a / 2 = 9 · 6 / 2 = 27 cm². (54 vznikne, keď zabudneš ½; 36 a 21 vzniknú, keď k výške v_a použiješ cudziu stranu c, resp. b.)",
        "hint": "Výška v_a patrí k strane a. Ktorá strana a ktorá výška teda vstúpia do vzorca?"
      },
      {
        "id": "n-s3",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "tri výšky",
        "title": "Výška na inú stranu",
        "prompt": "Trojuholník má stranu a = 12 cm s výškou v_a = 5 cm. Strana b má 10 cm. Aká dlhá je výška v_b v cm?",
        "validate": "exact",
        "answer": 6,
        "success": "S = 12 · 5 / 2 = 30 cm². Potom 30 = 10 · v_b / 2, v_b = 6 cm.",
        "hint": "Najprv vypočítaj obsah zo strany a a jej výšky; potom ho použi so stranou b.",
        "reveal": "Správne je 6: S = 30 cm², v_b = 2 · 30 : 10 = 6."
      },
      {
        "id": "right",
        "type": "explain",
        "phase": "NOVÝ POJEM",
        "title": "Pravouhlý trojuholník",
        "html": "<p>V pravouhlom trojuholníku sú odvesny na seba kolmé, takže <span class=\"hl\">jedna odvesna je výškou na druhú</span>. Vzorec sa zjednoduší:</p>\n<div class=\"formula\"><span class=\"mini-label\">PRAVOUHLÝ TROJUHOLNÍK</span>S = <span class=\"frac\"><span class=\"frac-num\">a · b</span><span class=\"frac-den\">2</span></span>, o = a + b + c</div>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD 1</span><p>Odvesny 5 cm a 12 cm. Prepona z Pytagorovej vety: c² = 25 + 144 = 169, c = 13 cm.</p><p>o = 5 + 12 + 13 = <strong>30 cm</strong>, S = 5 · 12 / 2 = <strong>30 cm²</strong></p></div>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD 2 · výška na preponu</span><p>Odvesny 6 cm a 8 cm, prepona 10 cm. Obsah S = 6 · 8 / 2 = 24 cm². Obsah vieme vyjadriť aj s preponou ako stranou:</p><p>24 = 10 · v<sub>c</sub> / 2 ⇒ v<sub>c</sub> = 48 / 10 = <strong>4,8 cm</strong></p></div>\n<div class=\"warning\"><strong>Pozor:</strong> Do vzorca S = a·b/2 patria obe <em>odvesny</em>, nie prepona. Preponu potrebuješ len do obvodu (a pri výške na preponu).</div>",
        "remember": "Pri pravouhlom trojuholníku stačia odvesny: S = ab/2. Preponu dopočítaš Pytagorovou vetou."
      },
      {
        "id": "n-r2",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "pravouhlý trojuholník",
        "title": "Obsah pravouhlého",
        "prompt": "Pravouhlý trojuholník má preponu 26 cm a jednu odvesnu 10 cm. Aký je jeho obsah v cm²?",
        "validate": "exact",
        "answer": 120,
        "success": "Druhá odvesna: b² = 26² − 10² = 676 − 100 = 576, b = 24 cm. S = 10 · 24 / 2 = 120 cm².",
        "hint": "Najprv dopočítaj druhú odvesnu Pytagorovou vetou, potom S = ab/2.",
        "reveal": "Správne je 120: b = 24 cm, S = 10 · 24 : 2 = 120."
      },
      {
        "id": "n-r3",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "výška na preponu",
        "title": "Výška na preponu",
        "prompt": "Pravouhlý trojuholník má odvesny 6 cm a 8 cm a preponu 10 cm. Aká dlhá je výška na preponu v cm? (Desatinné číslo zapíš s čiarkou.)",
        "validate": "exact",
        "answer": 4.8,
        "success": "S = 6 · 8 / 2 = 24 cm². 24 = 10 · v / 2 ⇒ v = 4,8 cm.",
        "hint": "Obsah vypočítaj z odvesien a potom ho vyjadri aj pomocou prepony a jej výšky.",
        "reveal": "Správne je 4,8: 2 · 24 : 10 = 4,8."
      },
      {
        "id": "iso",
        "type": "explain",
        "phase": "NOVÝ POJEM",
        "title": "Rovnoramenný a rovnostranný trojuholník",
        "html": "<p><strong>Rovnoramenný:</strong> výška na základňu ju rozpolí a vznikne pravouhlý trojuholník, z ktorého výšku vypočítame Pytagorovou vetou.</p>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD · rovnoramenný</span><p>Základňa 16 cm, ramená 10 cm. Polovica základne je 8 cm.</p><p>v² = 10² − 8² = 36, v = 6 cm</p><p>S = 16 · 6 / 2 = <strong>48 cm²</strong>, o = 16 + 10 + 10 = <strong>36 cm</strong></p></div>\n<p><strong>Rovnostranný:</strong> základňa aj ramená majú dĺžku a, polovica základne je a/2. Z Pytagorovej vety:</p>\n<p>v² = a² − (a/2)² = a² − a²/4 = 3a²/4, teda <span class=\"hl\">v = a√3 / 2</span>. Dosadením do S = a · v / 2 dostaneme:</p>\n<div class=\"formula\"><span class=\"mini-label\">ROVNOSTRANNÝ TROJUHOLNÍK</span>v = <span class=\"frac\"><span class=\"frac-num\">a√3</span><span class=\"frac-den\">2</span></span>, S = <span class=\"frac\"><span class=\"frac-num\">a²√3</span><span class=\"frac-den\">4</span></span>, o = 3a</div>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD · rovnostranný</span><p>a = 4 cm: v = 4√3/2 = 2√3 cm, S = 16√3/4 = <strong>4√3 cm²</strong> (približne 6,93 cm²), o = <strong>12 cm</strong>.</p></div>\n<div class=\"warning\"><strong>Pozor:</strong> Výška rovnostranného trojuholníka nie je polovica strany ani strana samotná; je to a√3/2 ≈ 0,87a.</div>",
        "remember": "Rovnostranný: S = a²√3/4. Rovnoramenný: najprv výška Pytagorovou vetou, potom S = z·v/2."
      },
      {
        "id": "c-eq",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "rovnostranný",
        "question": "Rovnostranný trojuholník má stranu 6 cm. Aký je jeho obsah?",
        "options": [
          "36√3 cm²",
          "9√3 cm²",
          "18√3 cm²",
          "9 cm²"
        ],
        "answer": 1,
        "correct": "Správne: S = a²√3 / 4 = 36√3 / 4 = 9√3 cm² (približne 15,6 cm²). Bez delenia štyrmi by vyšlo 36√3; 9 cm² vznikne omylom v = a/2.",
        "hint": "Dosaď do S = a²√3 / 4. Čo je 6² : 4?"
      },
      {
        "id": "n-iso",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "rovnoramenný",
        "title": "Obsah rovnoramenného",
        "prompt": "Rovnoramenný trojuholník má základňu 16 cm a ramená 10 cm. Aký je jeho obsah v cm²?",
        "validate": "exact",
        "answer": 48,
        "success": "v = √(100 − 64) = 6 cm, S = 16 · 6 / 2 = 48 cm².",
        "hint": "Výška rozpolí základňu na dve časti po 8 cm. Z Pytagorovej vety nájdi výšku.",
        "reveal": "Správne je 48: v = 6 cm, S = 16 · 6 : 2 = 48."
      },
      {
        "id": "sin-area",
        "type": "explain",
        "phase": "NOVÝ POJEM",
        "title": "Obsah z dvoch strán a uhla medzi nimi",
        "html": "<p>Keď poznáme dve strany a uhol <em>medzi nimi</em>, výšku nemusíme merať: vypočítame ju sínusom. V pravouhlom trojuholníku s preponou b je výška na stranu a protiľahlou odvesnou k uhlu γ, teda <span class=\"hl\">v<sub>a</sub> = b · sin γ</span>. Dosadením do S = a · v<sub>a</sub> / 2 dostaneme:</p>\n<div class=\"formula\"><span class=\"mini-label\">OBSAH CEZ SÍNUS</span>S = ½ · a · b · sin γ<span class=\"formula-note\">Uhol γ leží medzi stranami a, b. Cyklicky: S = ½·b·c·sin α = ½·a·c·sin β.</span></div>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD 1 · ostrý uhol</span><p>a = 8 cm, b = 5 cm, γ = 30°: S = ½ · 8 · 5 · sin 30° = ½ · 40 · ½ = <strong>10 cm²</strong>.</p></div>\n<div class=\"example\"><span class=\"mini-label\">PRÍKLAD 2 · tupý uhol</span><p>a = 6 cm, b = 10 cm, γ = 150°: sin 150° = sin 30° = ½, takže S = ½ · 6 · 10 · ½ = <strong>15 cm²</strong>. Výška padá mimo trojuholníka, no vzorec platí rovnako, lebo sin (180° − γ) = sin γ.</p></div>\n<p>Skúška so známymi prípadmi: pri γ = 90° je sin γ = 1 a vyjde S = ab/2 (pravouhlý trojuholník). Pri rovnostrannom trojuholníku (γ = 60°) vyjde S = ½ · a² · (√3/2) = a²√3/4, teda rovnaký vzorec ako predtým.</p>\n<div class=\"warning\"><strong>Pozor:</strong> uhol musí ležať medzi dvoma stranami, ktoré do vzorca dosadzuješ. Uhol pri vrchole A je medzi stranami b a c, nie medzi a a b.</div>",
        "remember": "S = ½ · (strana) · (strana) · sin (uhol medzi nimi). Pre tupý uhol platí sin (180° − γ) = sin γ."
      },
      {
        "id": "n-sin1",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "obsah cez sínus",
        "title": "Obsah zo strán a uhla",
        "prompt": "Trojuholník má strany a = 10 cm, b = 8 cm a uhol medzi nimi γ = 30°. Aký je jeho obsah v cm²?",
        "validate": "exact",
        "answer": 20,
        "success": "S = ½ · 10 · 8 · sin 30° = ½ · 80 · ½ = 20 cm².",
        "hint": "Dosaď do S = ½·a·b·sin γ; sin 30° = ½.",
        "reveal": "Správne je 20: ½ · 10 · 8 · ½ = 20."
      },
      {
        "id": "c-sin2",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "uhol medzi stranami",
        "question": "Trojuholník ABC má strany b = 6 cm, c = 9 cm a uhol α = 40° pri vrchole A (medzi stranami b a c). Ktorý zápis dáva jeho obsah?",
        "options": [
          "6 · 9 · sin 40°",
          "½ · 6 · 9 · cos 40°",
          "½ · 6 · 9 · sin 40°",
          "½ · 6 · 9 · sin 80°"
        ],
        "answer": 2,
        "correct": "Správne: uhol 40° leží medzi stranami 6 a 9, preto S = ½ · 6 · 9 · sin 40°. Bez ½ by to bol obsah rovnobežníka, cos 40° je iná hodnota a sin 80° patrí k inému uhlu.",
        "hint": "Medzi ktorými stranami leží uhol α a ktorá goniometrická funkcia sa vo vzorci používa?"
      },
      {
        "id": "n-sin3",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "tupý uhol",
        "title": "Tupý uhol",
        "prompt": "Trojuholník má strany 6 cm a 10 cm a uhol medzi nimi 150°. Aký je jeho obsah v cm²?",
        "validate": "exact",
        "answer": 15,
        "success": "sin 150° = sin 30° = ½, S = ½ · 6 · 10 · ½ = 15 cm².",
        "hint": "sin (180° − γ) = sin γ, teda sin 150° = sin 30°.",
        "reveal": "Správne je 15: ½ · 6 · 10 · ½ = 15."
      },
      {
        "id": "n-sin4",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "výška cez sínus",
        "title": "Výška z uhla",
        "prompt": "V trojuholníku ABC je b = 10 cm a uhol γ = 30° pri vrchole C. Aká dlhá je výška na stranu a v cm?",
        "validate": "exact",
        "answer": 5,
        "success": "v_a = b · sin γ = 10 · sin 30° = 10 · ½ = 5 cm.",
        "hint": "Výška na stranu a je odvesna pravouhlého trojuholníka s preponou b a uhlom γ.",
        "reveal": "Správne je 5: 10 · ½ = 5."
      },
      {
        "id": "n-sin5",
        "type": "numberInput",
        "phase": "OVER SI",
        "skill": "uhol z obsahu",
        "title": "Uhol z obsahu",
        "prompt": "Trojuholník má strany 8 cm a 5 cm a obsah 10 cm². Aký veľký je ostrý uhol (v stupňoch) medzi danými stranami?",
        "validate": "exact",
        "answer": 30,
        "success": "10 = ½ · 8 · 5 · sin γ = 20 · sin γ, teda sin γ = ½ a ostrý uhol je 30°. (Tupý by bol 150°.)",
        "hint": "Dosaď do S = ½·a·b·sin γ a vypočítaj sin γ.",
        "reveal": "Správne je 30: sin γ = 10 : 20 = ½."
      },
      {
        "id": "hunt-sin",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "hľadanie chyby",
        "question": "Trojuholník ABC má strany a = 9 cm, c = 4 cm a uhol α = 60° pri vrchole A. Žiak napísal S = ½ · 9 · 4 · sin 60°. Čo je na tom zle?",
        "options": [
          "Chýba delenie dvoma.",
          "Uhol α nie je medzi stranami a a c, vzorec sa tu takto použiť nedá.",
          "Mal použiť cos 60° namiesto sin 60°.",
          "Nič, zápis je správny."
        ],
        "answer": 1,
        "correct": "Správne: uhol α leží pri vrchole A, teda medzi stranami b a c. Strana a je mu protiľahlá. Do vzorca by patrili strany b a c, alebo by sa najprv musel dopočítať iný uhol.",
        "hint": "Pri ktorom vrchole je uhol α a ktoré dve strany z neho vychádzajú?"
      },
      {
        "id": "hunt3",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "hľadanie chyby",
        "question": "Žiak vypočítal obsah trojuholníka s a = 8 cm a v_a = 5 cm a napísal: „S = 8 · 5 / 2 = 20 cm.“ Čo je na zápise zlé?",
        "options": [
          "Chýba delenie dvoma.",
          "Mal vynásobiť 8 · 5 = 40.",
          "Číselný výsledok aj jednotka sú správne.",
          "Obsah sa udáva v cm², nie v cm."
        ],
        "answer": 3,
        "correct": "Správne: 20 je správne číslo, ale obsah je plocha, takže jednotka musí byť cm². Cm by bola dĺžka (napríklad obvod).",
        "hint": "Číslo žiak vypočítal správne. Pozri sa, čo meria obsah a akú jednotku má plocha."
      },
      {
        "id": "paper",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Úloha na papier",
        "html": "<p>Odlož zariadenie. Rovnoramenný trojuholník ABC má základňu AB = 18 cm a ramená AC = BC = 15 cm.</p><ol><li>Načrtni ho, zakresli výšku na základňu a vypočítaj jej dĺžku (Pytagorova veta).</li><li>Vypočítaj jeho obvod a obsah.</li><li>Vypočítaj výšku na rameno AC (použi obsah).</li></ol>"
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: obvod a obsah trojuholníka",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Rieš na papier, vždy si rob náčrt a pri výsledku uvádzaj jednotku. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Trojuholník má strany 6 cm, 8 cm a 11 cm. Vypočítaj obvod.",
            "answer": "o = 6 + 8 + 11 = <strong>25 cm</strong>."
          },
          {
            "level": "zaklad",
            "text": "Strana trojuholníka je 15 cm a výška na ňu 8 cm. Vypočítaj obsah.",
            "answer": "S = 15 · 8 / 2 = <strong>60 cm²</strong>."
          },
          {
            "level": "zaklad",
            "text": "Pravouhlý trojuholník má odvesny 7 cm a 24 cm. Vypočítaj preponu, obvod a obsah.",
            "answer": "c² = 49 + 576 = 625, c = <strong>25 cm</strong>. o = 7 + 24 + 25 = <strong>56 cm</strong>. S = 7 · 24 / 2 = <strong>84 cm²</strong>."
          },
          {
            "level": "zaklad",
            "text": "Obsah trojuholníka je 48 cm² a strana a = 16 cm. Aká je výška v_a?",
            "answer": "48 = 16 · v_a / 2 ⇒ v_a = 96 / 16 = <strong>6 cm</strong>."
          },
          {
            "level": "rozsirenie",
            "text": "Rovnoramenný trojuholník má ramená 17 cm a základňu 16 cm. Vypočítaj výšku na základňu, obsah a obvod.",
            "answer": "Polovica základne je 8 cm, v² = 289 − 64 = 225, v = <strong>15 cm</strong>. S = 16 · 15 / 2 = <strong>120 cm²</strong>. o = 16 + 17 + 17 = <strong>50 cm</strong>."
          },
          {
            "level": "rozsirenie",
            "text": "Rovnostranný trojuholník má stranu 10 cm. Vypočítaj obvod a obsah (presne aj približne na 0,1 cm²).",
            "answer": "o = <strong>30 cm</strong>. S = 100√3 / 4 = <strong>25√3 cm²</strong> ≈ <strong>43,3 cm²</strong>."
          },
          {
            "level": "rozsirenie",
            "text": "Pozemok má tvar trojuholníka so stranami 24 m, 18 m a 30 m. Ukáž, že je pravouhlý, vypočítaj jeho rozlohu a cenu oplotenia, ak 1 m plotu stojí 12 €.",
            "answer": "24² + 18² = 576 + 324 = 900 = 30², pravouhlý. S = 24 · 18 / 2 = <strong>216 m²</strong>. Obvod 72 m, cena 72 · 12 = <strong>864 €</strong>."
          },
          {
            "level": "rozsirenie",
            "text": "Dve strany trojuholníka majú 9 cm a 14 cm a zvierajú uhol 30°. Vypočítaj obsah.",
            "answer": "S = ½ · 9 · 14 · sin 30° = ½ · 126 · ½ = <strong>31,5 cm²</strong>."
          },
          {
            "level": "rozsirenie",
            "text": "Rovnoramenný trojuholník má ramená 12 cm a uhol medzi nimi 150°. Vypočítaj jeho obsah.",
            "answer": "S = ½ · 12 · 12 · sin 150° = ½ · 144 · ½ = <strong>36 cm²</strong>."
          },
          {
            "level": "rozsirenie",
            "text": "Trojuholník so stranami 10 cm a 12 cm a uhlom 120° medzi nimi: vypočítaj obsah presne (sin 120° = √3/2).",
            "answer": "S = ½ · 10 · 12 · √3/2 = <strong>30√3 cm²</strong> ≈ 52 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Trojuholník so stranami 8 cm a 12 cm má obsah 24 cm². Aké veľké môžu byť uhly medzi týmito stranami? (Pozor na dve možnosti.)",
            "answer": "24 = ½ · 8 · 12 · sin γ = 48 · sin γ, sin γ = ½. <strong>γ = 30° alebo γ = 150°</strong>."
          },
          {
            "level": "bonus",
            "text": "Obsah rovnostranného trojuholníka je 36√3 cm². Aký je jeho obvod?",
            "answer": "a²√3 / 4 = 36√3 ⇒ a² = 144 ⇒ a = 12 cm. o = 3 · 12 = <strong>36 cm</strong>."
          },
          {
            "level": "bonus",
            "text": "Dve strany trojuholníka majú 7 cm a 8 cm a zvierajú uhol 60°. Vypočítaj jeho obsah a dĺžku tretej strany (kosínusová veta).",
            "answer": "S = ½ · 7 · 8 · √3/2 = <strong>14√3 cm²</strong>. c² = 49 + 64 − 2 · 7 · 8 · ½ = 57, c = <strong>√57 cm</strong> ≈ 7,55 cm."
          },
          {
            "level": "bonus",
            "text": "Trojuholník má strany 13 cm, 14 cm a 15 cm a obsah 84 cm². Pomocou S = ½·a·b·sin γ vypočítaj sin γ pre uhol medzi stranami 13 cm a 14 cm a potom pomocou sínusovej vety polomer R opísanej kružnice.",
            "answer": "sin γ = 2 · 84 / (13 · 14) = 12/13. Protiľahlá strana je 15: 15 / sin γ = 2R, R = 15 · 13 / 24 = <strong>65/8 cm</strong> ≈ 8,1 cm."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "prompt": "Označ, ako dobre tomu teraz rozumieš. Nie je to známka; pri 🔴 alebo 🟡 sa vráť k príslušnému vysvetleniu.",
        "skills": [
          "obvod a obsah — rozdiel a jednotky",
          "S = a · v / 2 a výška z obsahu",
          "pravouhlý trojuholník",
          "rovnoramenný a rovnostranný trojuholník",
          "obsah cez sínus S = ½·a·b·sin γ"
        ]
      }
    ]
  },
  "worksheet": {
    "tasks": [
      {
        "id": "w1",
        "level": "zaklad",
        "space": 3,
        "text": "Trojuholník má strany 9 cm, 12 cm a 14 cm. Vypočítaj obvod.",
        "answer": "o = 9 + 12 + 14 = 35 cm."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Strana trojuholníka má 18 cm, výška na ňu 7 cm. Vypočítaj obsah.",
        "answer": "S = 18 · 7 / 2 = 63 cm²."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 4,
        "text": "Pravouhlý trojuholník má odvesny 8 cm a 15 cm. Vypočítaj preponu, obvod a obsah.",
        "answer": "c = 17 cm, o = 40 cm, S = 60 cm²."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Rovnoramenný trojuholník má základňu 12 cm a ramená 10 cm. Vypočítaj výšku na základňu, obsah a obvod.",
        "answer": "v² = 100 − 36 = 64, v = 8 cm; S = 12 · 8 / 2 = 48 cm²; o = 32 cm."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vypočítaj obsah trojuholníka so stranami 13 cm, 14 cm, 15 cm a polomer jeho vpísanej kružnice.",
        "answer": "s = 21, S = √(21 · 8 · 7 · 6) = 84 cm²; r = 84 / 21 = 4 cm."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 4,
        "text": "Dve strany trojuholníka majú 12 cm a 7 cm, uhol medzi nimi je 30°. Vypočítaj obsah.",
        "answer": "S = ½ · 12 · 7 · ½ = 21 cm²."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 4,
        "text": "Trojuholník má strany 10 cm a 8 cm a uhol 120° medzi nimi. Vypočítaj obsah presne (sin 120° = √3/2).",
        "answer": "S = ½ · 10 · 8 · √3/2 = 20√3 cm² ≈ 34,6 cm²."
      },
      {
        "id": "w7",
        "level": "bonus",
        "space": 5,
        "text": "Rovnostranný trojuholník má obsah 16√3 cm². Vypočítaj jeho stranu, výšku (presne) a obvod.",
        "answer": "a² = 64, a = 8 cm; v = a√3 / 2 = 4√3 cm; o = 24 cm."
      },
      {
        "id": "w9",
        "level": "bonus",
        "space": 5,
        "text": "Trojuholník má strany 5 cm a 12 cm a obsah 15 cm². Aký veľký môže byť uhol medzi týmito stranami? Uveď obe možnosti.",
        "answer": "15 = ½ · 5 · 12 · sin γ = 30 · sin γ, sin γ = ½, γ = 30° alebo γ = 150°."
      }
    ]
  }
});
