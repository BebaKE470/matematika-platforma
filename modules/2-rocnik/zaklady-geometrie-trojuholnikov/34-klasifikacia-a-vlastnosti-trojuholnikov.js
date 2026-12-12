MathPlatform.registerModule({
  "id": "2-u05-h034",
  "teacher": {
    "placement": "2. ročník · Základy geometrie trojuholníkov · 34. hodina: Klasifikácia a vlastnosti trojuholníkov",
    "prerequisites": [
      "predchádzajúca hodina (33): zhodnosť a podobnosť trojuholníkov",
      "učivo ZŠ: súčet vnútorných uhlov trojuholníka je 180°, základné typy trojuholníkov"
    ],
    "planContent": [
      "Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Modul vychádza z názvu hodiny; obsah je doplnený podľa štandardnej stredoškolskej osnovy geometrie trojuholníkov."
    ],
    "planPerformance": [
      "Téma hodiny podľa plánu: „Klasifikácia a vlastnosti trojuholníkov“. Hodina systematizuje a prehlbuje klasifikáciu trojuholníkov zo ZŠ (podľa strán a uhlov) a zavádza trojuholníkovú nerovnosť."
    ],
    "goals": [
      "Kognitívny cieľ: žiak klasifikuje trojuholník podľa strán (rovnostranný, rovnoramenný, rôznostranný) a podľa uhlov (ostrouhlý, pravouhlý, tupouhlý) a overí trojuholníkovú nerovnosť.",
      "Afektívny cieľ: žiak si osvojuje presnú terminológiu namiesto neformálneho opisu tvaru.",
      "Praktický cieľ: žiak rozhodne, či dané tri dĺžky môžu tvoriť trojuholník, a klasifikuje daný trojuholník podľa strán a uhlov.",
      "Kritérium úspechu: žiak správne vyrieši aspoň 4 z 5 úloh a vysvetlí trojuholníkovú nerovnosť vlastnými slovami."
    ],
    "competencies": [
      "matematická komunikácia a presné používanie terminológie",
      "systematická klasifikácia podľa viacerých kritérií naraz",
      "kritické myslenie pri overovaní podmienky existencie trojuholníka",
      "digitálna kompetencia pri účelnom použití interaktívnej platformy"
    ],
    "enrichment": [
      "Návrh nového maturitného štandardu zaraďuje klasifikáciu trojuholníkov (pravouhlý, ostrouhlý, tupouhlý; rovnostranný, rovnoramenný, rôznostranný), trojuholníkovú nerovnosť a významné prvky trojuholníka (výška, ťažnica, os uhla/strany) do celku Geometria a meranie (Planimetria). Slúži iba ako orientačné obohatenie."
    ],
    "flow": [
      "0–6 min – zopakovať súčet vnútorných uhlov trojuholníka (180°) zo ZŠ.",
      "6–16 min – systematizovať klasifikáciu podľa strán a podľa uhlov; zaviesť trojuholníkovú nerovnosť (súčet dvoch strán musí byť väčší ako tretia strana).",
      "16–24 min – spoločné riešenie príkladov na tabuli — klasifikácia a overenie existencie trojuholníka.",
      "24–38 min – platforma: precvičenie klasifikácie a trojuholníkovej nerovnosti.",
      "38–43 min – tri úlohy v zošite bez aplikácie.",
      "43–45 min – sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak správne klasifikuje trojuholník súčasne podľa strán aj podľa uhlov",
      "či vie overiť trojuholníkovú nerovnosť pre všetky tri dvojice strán, nielen jednu"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu; mobil nenahrádza ručné počítanie.",
      "Metódy a formy: riadený rozhovor, demonštrácia s otázkami, samostatná práca a formatívna spätná väzba.",
      "Pomôcky: tabuľa, zošit, písacie potreby, projektor/interaktívna tabuľa a platforma.",
      "Medzipredmetové vzťahy: geodézia a stavebníctvo – overenie realizovateľnosti trojuholníkových konštrukcií.",
      "ŠVVP: podľa žiaka predĺžiť čas, znížiť počet položiek bez zníženia jadra cieľa, ponechať klasifikačnú tabuľku viditeľnú.",
      "Hodnotenie: priebežná slovná spätná väzba a záverečné sebahodnotenie; XP v platforme nie sú známka."
    ]
  },
  "student": {
    "title": "Klasifikácia a vlastnosti trojuholníkov",
    "subtitle": "Téma 34 · Základy geometrie trojuholníkov",
    "intro": "Systematicky si utriedime typy trojuholníkov, zopakujeme súčet uhlov a overíme, kedy tri úsečky vôbec môžu tvoriť trojuholník.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z minulej hodiny už vieš, kedy sú dva trojuholníky zhodné a kedy podobné.</p><p>Zo základnej školy poznáš, že súčet vnútorných uhlov trojuholníka je vždy <strong>180°</strong>, a máš základnú predstavu o typoch trojuholníkov.</p><p>Dnes si túto klasifikáciu spresníme a zistíme, kedy tri úsečky vôbec môžu tvoriť trojuholník.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "klasifikovať trojuholník podľa strán aj podľa uhlov",
          "overiť trojuholníkovú nerovnosť"
        ]
      },
      {
        "id": "bridge",
        "type": "info",
        "phase": "POCHOP",
        "title": "Dve nezávislé klasifikácie",
        "html": "<p>Trojuholník klasifikujeme podľa <strong>strán</strong> a podľa <strong>uhlov</strong> — nezávisle od seba.</p><div class=\"term-list\"><div class=\"term-item no-symbol\"><div class=\"term-name\">Podľa strán</div><p class=\"term-rule\"><strong>rovnostranný</strong> — všetky strany rovnaké; <strong>rovnoramenný</strong> — aspoň dve strany rovnaké; <strong>rôznostranný</strong> — všetky strany rôzne.</p></div><div class=\"term-item no-symbol\"><div class=\"term-name\">Podľa uhlov</div><p class=\"term-rule\"><strong>ostrouhlý</strong> — všetky uhly ostré; <strong>pravouhlý</strong> — jeden uhol pravý; <strong>tupouhlý</strong> — jeden uhol tupý.</p></div></div><p>Tieto dve klasifikácie sa dajú kombinovať — napríklad pravouhlý rovnoramenný trojuholník.</p>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "sucet-uhlov",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Uhly v trojuholníku",
        "html": "<p>Najdôležitejšie pravidlo o uhloch: <strong>súčet vnútorných uhlov každého trojuholníka je 180°</strong>.</p><div class=\"logic-visual\"><svg viewBox=\"0 0 300 190\" role=\"img\" aria-label=\"Trojuholník ABC\" style=\"max-width:300px\"><polygon points=\"20,170 270,170 90,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"-0.6585173584350272\" y=\"182.41310134431532\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">A</text><text x=\"279.21394290378754\" y=\"180.95337675937267\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">B</text><text x=\"78.1495620412321\" y=\"21.107976104954446\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">C</text><text x=\"41.14934938667443\" y=\"161.37215964332992\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".85\">50°</text><text x=\"227.67037132945154\" y=\"164.47407438633306\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".85\">70°</text><text x=\"92.43218066238178\" y=\"66.6455507769718\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".85\">60°</text></svg></div><div class=\"formula\">α + β + γ = 180°<span class=\"formula-note\">Tretí uhol vždy dopočítame: γ = 180° − α − β.</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Uhly 50° a 70°, tretí je 180° − 50° − 70° = 60°.</p></div><p><strong>Vnútorný a vonkajší uhol.</strong> Vonkajší uhol pri vrchole C vznikne predĺžením strany. Spolu s vnútorným uhlom pri C dáva 180°, preto je rovný súčtu dvoch zvyšných vnútorných uhlov: vonkajší uhol pri C = α + β. Pre náš príklad 50° + 70° = 120° a skutočne 180° − 60° = 120°.</p><p><strong>Rovnoramenný trojuholník.</strong> Uhly pri základni sú rovnaké (α, α), tretí uhol pri vrchole je γ = 180° − 2α. <strong>Rovnostranný</strong> trojuholník má všetky uhly 60°.</p><div class=\"logic-visual\"><svg viewBox=\"0 0 300 190\" role=\"img\" aria-label=\"Trojuholník ABC\" style=\"max-width:300px\"><polygon points=\"20,170 270,170 145,30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"-0.9894642356377084\" y=\"181.5960666479714\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">A</text><text x=\"278.9894642356377\" y=\"181.5960666479714\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">B</text><text x=\"139\" y=\"20\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">C</text><text x=\"145\" y=\"192\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">základňa</text><text x=\"223.42630575036506\" y=\"99.05417918653038\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">rameno</text><text x=\"66.57369424963494\" y=\"99.05417918653038\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">rameno</text><text x=\"41.852611500730134\" y=\"163.10835837306075\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".85\">α</text><text x=\"228.14738849926988\" y=\"163.10835837306075\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".85\">α</text><text x=\"135\" y=\"69\" font-family=\"system-ui\" font-size=\"14\" fill=\"currentColor\" opacity=\".85\">γ</text></svg></div><p><strong>Dlhšia strana, väčší uhol.</strong> Oproti najdlhšej strane leží vždy najväčší uhol, oproti najkratšej najmenší.</p>",
        "remember": "α + β + γ = 180°. V rovnoramennom trojuholníku sú rovnaké uhly pri základni. Oproti dlhšej strane leží väčší uhol."
      },
      {
        "id": "klasifikacia-tabulka",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Dve nezávislé klasifikácie",
        "html": "<p>Trojuholník triedime <strong>podľa strán</strong> a <strong>podľa uhlov</strong>. Obe triedenia sa dajú kombinovať.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Podľa strán</th><th>Podmienka</th></tr></thead><tbody><tr><td>rovnostranný</td><td>všetky tri strany sú rovnaké</td></tr><tr><td>rovnoramenný</td><td>aspoň dve strany sú rovnaké</td></tr><tr><td>rôznostranný</td><td>všetky strany sú rôzne</td></tr></tbody></table></div><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Podľa uhlov</th><th>Podmienka</th></tr></thead><tbody><tr><td>ostrouhlý</td><td>všetky uhly sú ostré (menšie ako 90°)</td></tr><tr><td>pravouhlý</td><td>jeden uhol je pravý (90°)</td></tr><tr><td>tupouhlý</td><td>jeden uhol je tupý (väčší ako 90°)</td></tr></tbody></table></div><p>Prečo môže mať trojuholník <strong>najviac jeden</strong> pravý alebo tupý uhol? Ak by mal dva, ich súčet by bol aspoň 180° a na tretí uhol by nezostalo nič.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Rovnostranný trojuholník (60°, 60°, 60°) je vždy ostrouhlý. Rovnoramenný trojuholník s uhlami 100°, 40°, 40° je tupouhlý. Trojuholník s uhlami 90°, 45°, 45° je pravouhlý a rovnoramenný.</p></div><div class=\"warning\"><strong>Pozor:</strong> Pri rovnoramennom trojuholníku môže byť pravý alebo tupý iba uhol <strong>pri vrchole</strong>. Uhly pri základni sú vždy ostré.</div>"
      },
      {
        "id": "rule-inequality",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Trojuholníková nerovnosť",
        "html": "<p>Tri úsečky tvoria trojuholník iba vtedy, ak súčet dĺžok ľubovoľných dvoch z nich je väčší ako dĺžka tretej:</p><div class=\"formula\">a + b > c, a + c > b, b + c > a</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Úsečky 2cm, 3cm, 8cm netvoria trojuholník, lebo 2+3=5 nie je väčšie ako 8.</p></div>",
        "remember": "Trojuholníková nerovnosť: súčet ľubovoľných dvoch strán > tretia strana (treba overiť všetky tri dvojice)."
      },
      {
        "id": "tretia-strana",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Aká môže byť tretia strana?",
        "html": "<p>Trojuholníkovú nerovnosť vieme využiť aj opačne: ak poznáme dve strany <strong>a</strong> a <strong>b</strong>, tretia strana <strong>c</strong> musí spĺňať</p><div class=\"formula\">|a − b| &lt; c &lt; a + b<span class=\"formula-note\">Tretia strana je väčšia ako rozdiel strán a menšia ako ich súčet. Ide teda o otvorený interval (|a − b|; a + b).</span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Strany 4 cm a 7 cm: 7 − 4 = 3 a 4 + 7 = 11, takže 3 &lt; c &lt; 11, čo je interval (3; 11). Celočíselné dĺžky: 4, 5, 6, 7, 8, 9, 10 (je ich 7).</p></div><p>Ak je súčet dvoch strán presne rovný tretej (napríklad 2 + 3 = 5), úsečky ležia na jednej priamke a trojuholník sa „zloží“ do úsečky. Preto je nerovnosť ostrá.</p><div class=\"warning\"><strong>Pozor:</strong> Pri overovaní stačí porovnať <strong>dve najkratšie strany</strong> s najdlhšou. Ak 3 + 4 > 6, ostatné dve nerovnosti platia samy.</div>"
      },
      {
        "id": "q-classify-sides",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "klasifikácia podľa strán",
        "question": "Trojuholník má strany 5cm, 5cm, 5cm. Ako ho klasifikujeme podľa strán?",
        "options": [
          "rôznostranný",
          "rovnostranný",
          "rovnoramenný (ale nie rovnostranný)"
        ],
        "answer": 1,
        "correct": "Správne. Všetky tri strany sú rovnaké — trojuholník je rovnostranný.",
        "hint": "Porovnaj všetky tri dĺžky strán."
      },
      {
        "id": "q-inequality",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "trojuholníková nerovnosť",
        "question": "Môžu úsečky s dĺžkami 4cm, 5cm, 10cm tvoriť trojuholník?",
        "options": [
          "Nie, lebo 4+5=9 nie je väčšie ako 10.",
          "Áno, súčet dvoch strán je vždy väčší ako tretia.",
          "Áno, lebo súčet všetkých troch je 19, čo je dosť veľké číslo."
        ],
        "answer": 0,
        "correct": "Správne. 4+5=9 < 10, čo porušuje trojuholníkovú nerovnosť — tieto úsečky trojuholník netvoria.",
        "hint": "Over súčet dvoch najkratších strán oproti najdlhšej strane."
      },
      {
        "id": "q-third-angle",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "súčet uhlov",
        "question": "Trojuholník má dva uhly 50° a 70°. Aký veľký je tretí uhol?",
        "options": [
          "50°",
          "60°",
          "70°"
        ],
        "answer": 1,
        "correct": "Správne. 180° − 50° − 70° = 60°.",
        "hint": "Súčet všetkých troch uhlov je 180°."
      },
      {
        "id": "q-isosceles",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "rovnoramenný trojuholník",
        "question": "Rovnoramenný trojuholník má uhol pri vrchole 40°. Aký veľký je každý z uhlov pri základni?",
        "options": [
          "100°",
          "40°",
          "70°"
        ],
        "answer": 2,
        "correct": "Správne. (180° − 40°) : 2 = 70°.",
        "hint": "Uhly pri základni sú rovnaké. Od 180° odpočítaj uhol pri vrchole a výsledok rozdeľ na dve rovnaké časti."
      },
      {
        "id": "q-two-obtuse",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak tvrdí, že trojuholník môže mať dva tupé uhly, ak je tretí uhol ostrý. Prečo to nie je možné?",
        "options": [
          "Je to možné, ak sú oba uhly menšie ako 180°.",
          "Dva tupé uhly majú súčet väčší ako 180°, a to je viac ako súčet uhlov trojuholníka.",
          "Tretí uhol by bol tupý."
        ],
        "answer": 1,
        "correct": "Presne. Dva uhly väčšie ako 90° majú dokopy viac ako 180°, na tretí uhol by nezostalo nič.",
        "hint": "Spočítaj dva uhly väčšie ako 90° a porovnaj so 180°."
      },
      {
        "id": "q-third-side",
        "type": "choice",
        "phase": "PRENES",
        "skill": "trojuholníková nerovnosť",
        "question": "Dve strany trojuholníka majú 4 cm a 7 cm. Ktorá dĺžka tretej strany je možná?",
        "options": [
          "3 cm",
          "11 cm",
          "6 cm"
        ],
        "answer": 2,
        "correct": "Správne. Tretia strana musí byť medzi 7 − 4 = 3 a 7 + 4 = 11, teda 6 cm vyhovuje a 3 aj 11 nie.",
        "hint": "Tretia strana je väčšia ako rozdiel strán a menšia ako ich súčet."
      },
      {
        "id": "sort-exists",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "existencia trojuholníka",
        "title": "Existuje taký trojuholník?",
        "question": "Rozhodni, či trojuholník s uvedenými vlastnosťami existuje.",
        "labels": [
          "Existuje",
          "Neexistuje"
        ],
        "items": [
          {
            "text": "uhly 90°, 50°, 40°",
            "answer": true,
            "why": "Súčet je 180°, ide o pravouhlý trojuholník."
          },
          {
            "text": "uhly 100°, 50°, 40°",
            "answer": false,
            "why": "Súčet je 190°, nie 180°."
          },
          {
            "text": "strany 3 cm, 4 cm, 7 cm",
            "answer": false,
            "why": "3 + 4 = 7 nie je väčšie ako 7, úsečky ležia na priamke."
          },
          {
            "text": "strany 5 cm, 5 cm, 9 cm",
            "answer": true,
            "why": "5 + 5 = 10 je väčšie ako 9."
          },
          {
            "text": "pravouhlý rovnostranný trojuholník",
            "answer": false,
            "why": "Rovnostranný má všetky uhly 60°, nemá pravý uhol."
          },
          {
            "text": "tupouhlý rovnoramenný trojuholník (napr. 100°, 40°, 40°)",
            "answer": true,
            "why": "Tupý uhol môže byť pri vrchole, súčet je 180°."
          }
        ]
      },
      {
        "id": "n-outer",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "vonkajší uhol",
        "title": "Vonkajší uhol",
        "prompt": "V trojuholníku ABC je α = 50° a β = 70°. Aký veľký je vonkajší uhol pri vrchole C (v stupňoch)?",
        "validate": "exact",
        "answer": 120,
        "success": "Správne. Vonkajší uhol pri C je α + β = 120° (aj 180° − 60° = 120°).",
        "hint": "Vonkajší uhol je rovný súčtu dvoch vnútorných uhlov pri iných vrcholoch.",
        "reveal": "Správne je 120: α + β = 50° + 70°."
      },
      {
        "id": "n-count",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "trojuholníková nerovnosť",
        "title": "Koľko celých dĺžok?",
        "prompt": "Dve strany trojuholníka majú 4 cm a 7 cm. Koľko celých čísel (v cm) môže byť dĺžkou tretej strany?",
        "validate": "exact",
        "answer": 7,
        "success": "Správne. 3 < c < 11, celé hodnoty sú 4, 5, 6, 7, 8, 9, 10.",
        "hint": "Najprv urči interval pre c a potom spočítaj celé čísla v ňom. Krajné body nepatria.",
        "reveal": "Správne je 7: c ∈ (3; 11), teda 4 až 10."
      },
      {
        "id": "q-error",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak overuje trojuholníkovú nerovnosť pre strany 3cm, 4cm, 6cm iba jednou nerovnosťou: 3+4=7>6 (platí), a usudzuje, že trojuholník existuje. Je tento postup dostatočný?",
        "options": [
          "Áno, ak platí nerovnosť pre súčet dvoch NAJKRATŠÍCH strán oproti najdlhšej, ostatné dve nerovnosti platia automaticky.",
          "Nie, musí sa vždy overiť všetkých šesť možných usporiadaní.",
          "Nie, treba porovnať iba najdlhšiu stranu so súčtom všetkých troch."
        ],
        "answer": 0,
        "correct": "Presne. Ak súčet dvoch najkratších strán prevýši najdlhšiu, zvyšné dve nerovnosti (kde je na pravej strane kratšia strana) platia automaticky, keďže ľavá strana bude ešte väčšia.",
        "hint": "Rozmysli si, či môže byť súčet dvoch strán vrátane tej najdlhšej niekedy <span class=\"hl\">menší</span> ako zvyšná strana."
      },
      {
        "id": "q-combo",
        "type": "choice",
        "phase": "PRENES",
        "skill": "kombinovaná klasifikácia",
        "question": "Trojuholník má uhly 90°, 45°, 45° a dve rovnaké strany. Ako ho klasifikujeme podľa uhlov aj podľa strán?",
        "options": [
          "ostrouhlý a rovnostranný",
          "tupouhlý a rôznostranný",
          "pravouhlý a rovnoramenný"
        ],
        "answer": 2,
        "correct": "Správne. Má jeden pravý uhol (90°) — pravouhlý, a dve rovnaké strany — rovnoramenný.",
        "hint": "Over si klasifikáciu podľa uhlov a podľa strán samostatne."
      },
      {
        "id": "q-classify-combo",
        "type": "matrix",
        "phase": "SÚVISLOSTI",
        "title": "Zaraď trojuholník podľa strán aj podľa uhlov",
        "labels": [
          "rovnostranný a ostrouhlý",
          "rovnoramenný a pravouhlý",
          "rôznostranný a tupouhlý",
          "rovnoramenný a ostrouhlý"
        ],
        "items": [
          {
            "text": "Strany 6cm, 6cm, 6cm",
            "answer": "rovnostranný a ostrouhlý"
          },
          {
            "text": "Uhly 90°, 45°, 45°, dve rovnaké strany",
            "answer": "rovnoramenný a pravouhlý"
          },
          {
            "text": "Strany 5cm, 7cm, 10cm (uhol oproti strane 10cm je tupý)",
            "answer": "rôznostranný a tupouhlý"
          },
          {
            "text": "Strany 5cm, 5cm, 6cm (najväčší uhol je približne 74°)",
            "answer": "rovnoramenný a ostrouhlý"
          }
        ]
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Vysvetli vlastnými slovami",
        "prompt": "Prečo úsečky 1cm, 2cm a 3cm netvoria trojuholník, hoci 1+2=3 sa rovná tretej strane?",
        "model": "Trojuholníková nerovnosť vyžaduje <span class=\"hl\">ostrú</span> nerovnosť (súčet musí byť <span class=\"hl\">väčší</span>, nie iba rovný). Ak je súčet dvoch strán presne rovný tretej, všetky tri úsečky by ležali na jednej priamke (splynuli by do úsečky), a nevznikol by žiadny trojuholník s nenulovým obsahom."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Riešenie bez mobilu",
        "html": "<p>V zošite: <strong>a)</strong> Over, či úsečky 6cm, 8cm, 10cm tvoria trojuholník. <strong>b)</strong> Klasifikuj trojuholník so stranami 7cm, 7cm, 9cm podľa strán. <strong>c)</strong> Trojuholník má uhly 100°, 40°, 40°. Klasifikuj ho podľa uhlov aj strán.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "final-check",
        "type": "choice",
        "phase": "OVER",
        "skill": "trojuholníková nerovnosť",
        "question": "Môžu úsečky s dĺžkami 7cm, 8cm, 9cm tvoriť trojuholník?",
        "options": [
          "Nie, lebo 7+8=15 je príliš veľké číslo.",
          "Nedá sa to rozhodnúť bez uhlomeru.",
          "Áno, lebo súčet ľubovoľných dvoch je väčší ako tretia (7+8=15>9 atď.)."
        ],
        "answer": 2,
        "correct": "Správne. Overením všetkých troch nerovností (najmä súčtu dvoch najkratších strán 7+8=15>9) trojuholník existuje.",
        "hint": "Over súčet dvoch najkratších strán oproti najdlhšej."
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: trojuholníky",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu. Úlohy sú rozdelené podľa náročnosti: základ, rozšírenie, bonus.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Dopočítaj tretí uhol: a) 50°, 70° b) 90°, 35° c) 110°, 25° d) 60°, 60°",
            "answer": "a) 60°<br>b) 55°<br>c) 45°<br>d) 60°"
          },
          {
            "level": "zaklad",
            "text": "Klasifikuj podľa strán: a) 5, 5, 5 b) 4, 4, 7 c) 3, 4, 6",
            "answer": "a) rovnostranný<br>b) rovnoramenný<br>c) rôznostranný"
          },
          {
            "level": "zaklad",
            "text": "Klasifikuj podľa uhlov: a) 50°, 60°, 70° b) 90°, 40°, 50° c) 100°, 45°, 35°",
            "answer": "a) ostrouhlý<br>b) pravouhlý<br>c) tupouhlý"
          },
          {
            "level": "zaklad",
            "text": "Tvoria úsečky trojuholník? a) 3, 4, 5 b) 2, 3, 6 c) 5, 5, 10 d) 6, 7, 12",
            "answer": "a) áno, 3 + 4 > 5<br>b) nie, 2 + 3 = 5 nie je väčšie ako 6<br>c) nie, 5 + 5 = 10 nie je väčšie ako 10<br>d) áno, 6 + 7 = 13 > 12"
          },
          {
            "level": "rozsirenie",
            "text": "Rovnoramenný trojuholník: a) uhol pri vrchole je 40°, aké sú uhly pri základni? b) uhol pri základni je 50°, aký je uhol pri vrchole? c) uhol pri základni je 65°, aký je uhol pri vrchole? d) Môže mať uhly pri základni tupé?",
            "answer": "a) 70° a 70°<br>b) 180° − 100° = 80°<br>c) 180° − 130° = 50°<br>d) nie, dva tupé uhly by dali viac ako 180°"
          },
          {
            "level": "rozsirenie",
            "text": "Dve strany trojuholníka majú 5 cm a 9 cm. Aké hodnoty môže mať tretia strana? Koľko celých čísel to je?",
            "answer": "9 − 5 = 4 a 5 + 9 = 14, teda c ∈ (4; 14). Celé čísla 5 až 13, spolu 9."
          },
          {
            "level": "rozsirenie",
            "text": "Trojuholník má uhly 55°, 65°, 60°. Aké sú vonkajšie uhly pri jeho vrcholoch? Aký je ich súčet?",
            "answer": "125°, 115°, 120°. Súčet 360°."
          },
          {
            "level": "rozsirenie",
            "text": "V trojuholníku ABC je α = 40°, β = 75°. Ktorá strana je najdlhšia a ktorá najkratšia? Usporiadaj strany.",
            "answer": "γ = 65°. Oproti najväčšiemu uhlu (β) leží najdlhšia strana b, oproti najmenšiemu (α) najkratšia a. Poradie a < c < b."
          },
          {
            "level": "bonus",
            "text": "Rovnoramenný trojuholník má obvod 20 cm a jedna jeho strana má 4 cm. Aké sú ostatné strany?",
            "answer": "Ak je 4 cm základňa, ramená sú (20 − 4) : 2 = 8 cm a 8 + 8 > 4. Ak by 4 cm bolo rameno, základňa by bola 12 cm a 4 + 4 < 12. Správne: 8, 8, 4 cm."
          },
          {
            "level": "bonus",
            "text": "Dva uhly trojuholníka sú v pomere 2 : 3 a tretí uhol je 80°. Vypočítaj ich.",
            "answer": "Zvyšok je 100°, 2x + 3x = 100, x = 20. Uhly sú 40° a 60°."
          },
          {
            "level": "bonus",
            "text": "Vysvetli, prečo trojuholník nemôže mať dva pravé uhly.",
            "answer": "Súčet dvoch pravých uhlov je 180°, preto by na tretí uhol zostalo 0°, a to nie je trojuholník."
          },
          {
            "level": "bonus",
            "text": "Koľko rôznych trojuholníkov s celočíselnými stranami a obvodom 12 cm existuje? Vypíš ich.",
            "answer": "Strany a ≤ b ≤ c, najdlhšia c < 6. Trojuholníky: (2, 5, 5), (3, 4, 5), (4, 4, 4). Spolu 3."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "klasifikácia podľa strán a uhlov",
          "trojuholníková nerovnosť",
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
        "space": 4,
        "text": "Dopočítaj tretí uhol a klasifikuj trojuholník podľa uhlov: a) 35°, 45° b) 70°, 50° c) 45°, 45°",
        "answer": "a) 100°, tupouhlý<br>b) 60°, ostrouhlý<br>c) 90°, pravouhlý"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 4,
        "text": "Klasifikuj podľa strán a rozhodni, či trojuholník existuje: a) 6, 6, 6 b) 5, 8, 5 c) 3, 4, 8 d) 7, 9, 11",
        "answer": "a) rovnostranný, existuje<br>b) rovnoramenný, existuje (5 + 5 > 8)<br>c) neexistuje (3 + 4 = 7 < 8)<br>d) rôznostranný, existuje (7 + 9 > 11)"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Doplň: Súčet vnútorných uhlov trojuholníka je ___. Rovnostranný trojuholník má každý uhol ___. V rovnoramennom trojuholníku sú rovnaké uhly pri ___.",
        "answer": "180°; 60°; základni"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 6,
        "text": "Rovnoramenný trojuholník ABC má základňu AB. Dopočítaj chýbajúce uhly: a) γ = 36° b) α = 54° c) γ = 100° d) α = 45°",
        "answer": "a) α = β = 72°<br>b) β = 54°, γ = 72°<br>c) α = β = 40°<br>d) β = 45°, γ = 90°"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Vnútorné uhly trojuholníka sú x, 2x a 3x. Vypočítaj ich a klasifikuj trojuholník podľa uhlov.",
        "answer": "6x = 180°, x = 30°. Uhly 30°, 60°, 90°. Pravouhlý trojuholník."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Dve strany trojuholníka majú 4 cm a 9 cm. Zapíš interval pre tretiu stranu. Ktoré z dĺžok 5, 6, 12, 13 cm vyhovujú? Koľko celých čísel je v intervale?",
        "answer": "9 − 4 = 5, 4 + 9 = 13, interval (5; 13). Vyhovujú 6 a 12. Celé čísla 6 až 12, spolu 7."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "a) Vypočítaj vonkajšie uhly trojuholníka s uhlami 40°, 60°, 80°. Aký je ich súčet? b) V trojuholníku ABC je vonkajší uhol pri C rovný 110° a α = 50°. Vypočítaj β a γ.",
        "answer": "a) 140°, 120°, 100°, súčet 360°<br>b) β = 110° − 50° = 60°, γ = 180° − 110° = 70°"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "V trojuholníku ABC je α = 35° a β = 80°. Vypočítaj γ a usporiadaj strany a, b, c od najkratšej po najdlhšiu.",
        "answer": "γ = 65°. a (35°) < c (65°) < b (80°)."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Rozhodni, či trojice úsečiek tvoria trojuholník, a ak áno, klasifikuj ho podľa strán: a) 8, 8, 15 b) 2, 2, 3 c) 10, 12, 23 d) 9, 9, 9",
        "answer": "a) áno (16 > 15), rovnoramenný<br>b) áno (4 > 3), rovnoramenný<br>c) nie (10 + 12 = 22 < 23)<br>d) áno, rovnostranný"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Rozhodni, či taký trojuholník existuje: a) uhly 80°, 50°, 40° b) pravouhlý a tupouhlý zároveň c) rovnoramenný s uhlom 100° d) rovnostranný pravouhlý e) rovnoramenný s dvoma uhlami 100°",
        "answer": "a) nie (súčet 170°)<br>b) nie (dva uhly aspoň 90°)<br>c) áno (100°, 40°, 40°)<br>d) nie (rovnostranný má 60°)<br>e) nie (súčet by bol viac ako 180°)"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Rovnoramenný trojuholník má obvod 26 cm. Základňa je o 4 cm kratšia ako rameno. Vypočítaj strany. Over trojuholníkovú nerovnosť.",
        "answer": "Rameno r, základňa r − 4: 2r + r − 4 = 26, 3r = 30, r = 10. Strany 10, 10, 6. Overenie: 10 + 6 > 10 aj 10 + 10 > 6."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Koľko rôznych trojuholníkov s celočíselnými stranami (v cm) a obvodom 12 cm existuje? Vypíš ich a rozhodni, ktorý je rovnoramenný a ktorý rovnostranný.",
        "answer": "Najdlhšia strana je menšia ako 6. Trojuholníky: (2, 5, 5) rovnoramenný, (3, 4, 5) rôznostranný, (4, 4, 4) rovnostranný. Spolu 3."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 5,
        "text": "Uhly trojuholníka sú v pomere 2 : 3 : 4. Vypočítaj ich a klasifikuj trojuholník.",
        "answer": "9 dielov = 180°, 1 diel = 20°. Uhly 40°, 60°, 80°. Ostrouhlý."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Vysvetli: a) Prečo je súčet dvoch uhlov trojuholníka vždy menší ako 180°? b) Ak má trojuholník tupý uhol, aké sú ostatné dva uhly?",
        "answer": "a) Tretí uhol je kladný, a preto 180° − (súčet dvoch) > 0.<br>b) Obidva sú ostré: súčet zvyšných dvoch je menší ako 90°, takže každý je menší ako 90°."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 5,
        "text": "Trojuholník má strany 7, 7, c (c je celé číslo v cm). Aké hodnoty c prichádzajú do úvahy? Pre ktoré c je trojuholník rovnostranný?",
        "answer": "0 < c < 14, teda c = 1, 2, …, 13 (13 hodnôt). Rovnostranný pre c = 7."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Žiak tvrdí: „V každom rovnoramennom trojuholníku sú všetky uhly ostré.“ Vyvráť to. Kedy je rovnoramenný trojuholník ostrouhlý?",
        "answer": "Protipríklad: uhly 100°, 40°, 40°. Uhly pri základni sú vždy ostré, o type rozhoduje uhol pri vrchole γ. Trojuholník je ostrouhlý práve vtedy, keď γ < 90°."
      }
    ]
  }
});
