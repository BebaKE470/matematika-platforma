MathPlatform.registerModule({
  "id": "2-u05-h033",
  "teacher": {
    "placement": "2. ročník · Základy geometrie trojuholníkov · 33. hodina: Zhodnosť a podobnosť trojuholníkov",
    "prerequisites": [
      "učivo ZŠ: trojuholník a jeho základné prvky (vrcholy, strany, uhly), neformálna predstava o zhodných a podobných útvaroch",
      "1. ročník: presný matematický zápis, pomer a mierka (celok Čísla, premenné, výrazy)"
    ],
    "planContent": [
      "Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Modul vychádza z názvu hodiny; obsah je doplnený podľa štandardnej stredoškolskej osnovy geometrie trojuholníkov."
    ],
    "planPerformance": [
      "Téma hodiny podľa plánu: „Zhodnosť a podobnosť trojuholníkov“. Hodina zavádza vety o zhodnosti (sss, sus, usu) a podobnosti trojuholníkov a koeficient podobnosti ako formalizáciu doterajšej neformálnej predstavy zo ZŠ."
    ],
    "goals": [
      "Kognitívny cieľ: žiak rozhodne, či sú dva trojuholníky zhodné (podľa vety sss, sus, usu) alebo podobné (podľa kritéria sss, sus, uu), a vypočíta koeficient podobnosti.",
      "Afektívny cieľ: žiak si overuje zhodnosť/podobnosť porovnaním konkrétnych údajov, nie vzhľadom „na oko“.",
      "Praktický cieľ: žiak z daných údajov (strany, uhly) rozhodne o zhodnosti/podobnosti dvoch trojuholníkov a vypočíta chýbajúcu stranu podobného trojuholníka.",
      "Kritérium úspechu: žiak správne vyrieši aspoň 4 z 5 úloh a vysvetlí rozdiel medzi zhodnosťou a podobnosťou."
    ],
    "competencies": [
      "matematická komunikácia a presné používanie terminológie (zhodnosť, podobnosť, koeficient podobnosti)",
      "systematické overovanie vlastnosti podľa kritérií, nie odhadom",
      "aplikácia pomeru a mierky (nadväzuje na 1. ročník)",
      "digitálna kompetencia pri účelnom použití interaktívnej platformy"
    ],
    "enrichment": [
      "Návrh nového maturitného štandardu zaraďuje zhodné a podobné trojuholníky, pomer/koeficient podobnosti a zhodné/podobné zobrazenia do celku Geometria a meranie (Planimetria), s dôrazom na využitie pri riešení konštrukčných úloh a úloh z praxe. Slúži iba ako orientačné obohatenie, nie záväzný obsah."
    ],
    "flow": [
      "0–6 min – zopakovať neformálnu predstavu zhodnosti/podobnosti zo ZŠ (rovnaký tvar, rôzna/rovnaká veľkosť).",
      "6–16 min – zaviesť vety o zhodnosti trojuholníkov (sss, sus, usu) a kritériá podobnosti (sss, sus, uu); zaviesť koeficient podobnosti k.",
      "16–24 min – spoločné riešenie príkladov na tabuli — rozhodovanie o zhodnosti/podobnosti z konkrétnych údajov.",
      "24–38 min – platforma: precvičenie rozhodovania a výpočtu koeficientu podobnosti.",
      "38–43 min – tri úlohy v zošite bez aplikácie.",
      "43–45 min – sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak rozlišuje zhodnosť (rovnaké rozmery) od podobnosti (rovnaký tvar, rôzna veľkosť)",
      "či správne aplikuje kritériá sss/sus/usu na konkrétne údaje",
      "či správne vypočíta koeficient podobnosti ako pomer zodpovedajúcich strán"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu; mobil nenahrádza ručné počítanie.",
      "Metódy a formy: riadený rozhovor, demonštrácia s otázkami, samostatná práca a formatívna spätná väzba.",
      "Pomôcky: tabuľa, zošit, písacie potreby, projektor/interaktívna tabuľa a platforma; pravítko a uhlomer na overenie náčrtu.",
      "Medzipredmetové vzťahy: geodézia a kartografia – mierka mapy, meranie na diaľku pomocou podobných trojuholníkov.",
      "ŠVVP: podľa žiaka predĺžiť čas, znížiť počet položiek bez zníženia jadra cieľa, ponechať prehľad kritérií zhodnosti/podobnosti viditeľný.",
      "Hodnotenie: priebežná slovná spätná väzba a záverečné sebahodnotenie; XP v platforme nie sú známka."
    ]
  },
  "student": {
    "title": "Zhodnosť a podobnosť trojuholníkov",
    "subtitle": "Téma 33 · Základy geometrie trojuholníkov",
    "intro": "Presne si určíme, kedy sú dva trojuholníky zhodné (rovnaké) a kedy iba podobné (rovnaký tvar, iná veľkosť). Potom sa naučíme rátať s koeficientom podobnosti.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Zo základnej školy poznáš trojuholník a jeho základné prvky — vrcholy, strany, uhly — a máš neformálnu predstavu o tom, kedy sú dva útvary „rovnaké“ a kedy len „podobné“.</p><p>Z 1. ročníka už vieš pracovať s pomerom a mierkou.</p><p>Dnes tieto poznatky spresníme: presne určíme, kedy sú dva trojuholníky <strong>zhodné</strong> a kedy iba <strong>podobné</strong>.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "rozhodnúť, či sú dva trojuholníky zhodné (sss, sus, usu) alebo podobné (sss, sus, uu)",
          "vypočítať koeficient podobnosti"
        ]
      },
      {
        "id": "bridge",
        "type": "info",
        "phase": "POCHOP",
        "title": "Rovnaký tvar, iná veľkosť",
        "html": "<p>Dva trojuholníky sú <strong>zhodné</strong>, ak majú rovnaký tvar aj rovnakú veľkosť — dali by sa preložiť jeden na druhý.</p><p>Dva trojuholníky sú <strong>podobné</strong>, ak majú rovnaký tvar, no môžu mať rôznu veľkosť — jeden je zväčšenou/zmenšenou kópiou druhého.</p>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "new-concept",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Vety o zhodnosti a kritériá podobnosti",
        "html": "<div class=\"term-list\"><div class=\"term-item no-symbol\"><div class=\"term-name\">Zhodnosť trojuholníkov</div><p class=\"term-rule\">Trojuholníky sú zhodné, ak sa zhodujú v: <strong>sss</strong> (všetky tri strany), <strong>sus</strong> (dve strany a uhol nimi zovretý), alebo <strong>usu</strong> (strana a dva priľahlé uhly).</p></div><div class=\"term-item no-symbol\"><div class=\"term-name\">Podobnosť trojuholníkov</div><p class=\"term-rule\">Trojuholníky sú podobné, ak majú strany v rovnakom pomere (<strong>sss</strong> podobnosť), dve strany v rovnakom pomere so zhodným uhlom medzi nimi (<strong>sus</strong>), alebo sa zhodujú v dvoch uhloch (<strong>uu</strong>).</p></div></div><p><strong>Koeficient podobnosti k</strong> je pomer zodpovedajúcich strán podobných trojuholníkov.</p>",
        "remember": "Zhodnosť: sss, sus, usu. Podobnosť: sss, sus, uu. Koeficient podobnosti k = pomer zodpovedajúcich strán."
      },
      {
        "id": "zhodnost-podrobne",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Zhodnosť: stačia tri správne údaje",
        "html": "<p>Trojuholníky ABC a A′B′C′ sú <strong>zhodné</strong>, ak sa dajú presne prekryť. Zapisujeme △ABC ≅ △A′B′C′. Písmená píšeme v poradí, v akom si zodpovedajú.</p><p>Nemusíme porovnávať všetkých šesť údajov (3 strany a 3 uhly). Stačí jedna z troch trojíc:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Veta</th><th>Čo sa musí zhodovať</th><th>Poznámka</th></tr></thead><tbody><tr><td>sss</td><td>všetky tri strany</td><td>uhly sa potom zhodujú samy</td></tr><tr><td>sus</td><td>dve strany a uhol <strong>medzi nimi</strong></td><td>uhol musí byť zovretý týmito stranami</td></tr><tr><td>usu</td><td>strana a dva uhly pri nej</td><td>tretí uhol dopočítame z 180°</td></tr></tbody></table></div><div class=\"warning\"><strong>Pozor:</strong> Údaj „všetky tri uhly“ (uuu) na zhodnosť <strong>nestačí</strong>. Trojuholníky s uhlami 60°, 60°, 60° môžu mať strany 3 cm aj 6 cm. Sú podobné, ale nie zhodné. Ani zhoda dvoch strán a uhla, ktorý nie je medzi nimi, nezaručí zhodnosť.</div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Trojuholník 1 má strany 5, 6, 7 cm a trojuholník 2 má strany 7, 5, 6 cm. Po usporiadaní sú všetky tri strany rovnaké, teda podľa vety sss sú zhodné. Poradie, v akom ich vymenujeme, nehrá rolu.</p></div>",
        "remember": "Na zhodnosť stačí sss, sus (uhol medzi stranami) alebo usu. Samotné uhly (uuu) nestačia."
      },
      {
        "id": "podobnost-k",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Podobnosť a koeficient podobnosti k",
        "html": "<p>Trojuholníky sú <strong>podobné</strong> (△ABC ∼ △A′B′C′), ak majú rovnaký tvar. Jeden je zväčšená alebo zmenšená kópia druhého. Platí, že <strong>všetky strany sa zväčšia rovnako veľakrát</strong>:</p><div class=\"logic-visual\"><div class=\"logic-visual\" style=\"display:flex;gap:18px;flex-wrap:wrap;justify-content:center\"><svg viewBox=\"0 0 300 200\" role=\"img\" aria-label=\"Trojuholník ABC\" style=\"max-width:300px\"><polygon points=\"20,190 140,190 20,100\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"1.1999999999999993\" y=\"205.6\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">A</text><text x=\"148.9812668411047\" y=\"201.61797506541427\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">B</text><text x=\"5.124796860396334\" y=\"92.6871952905945\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">C</text><text x=\"89.4299033358289\" y=\"209.14485500374334\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">4</text><text x=\"93.6\" y=\"139.8\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">5</text><text x=\"4.082403981326243\" y=\"144.03090149299734\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">3</text></svg><svg viewBox=\"0 0 300 200\" role=\"img\" aria-label=\"Trojuholník A'B'C'\" style=\"max-width:300px\"><polygon points=\"20,190 260,190 20,10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"/><text x=\"1.1999999999999993\" y=\"205.6\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">A'</text><text x=\"268.9812668411047\" y=\"201.61797506541427\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">B'</text><text x=\"5.124796860396334\" y=\"2.6871952905945005\" font-family=\"system-ui\" font-size=\"18\" font-weight=\"700\" fill=\"currentColor\">C'</text><text x=\"149.4299033358289\" y=\"209.14485500374334\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">8</text><text x=\"153.6\" y=\"94.8\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">10</text><text x=\"4.082403981326243\" y=\"99.03090149299734\" text-anchor=\"middle\" font-family=\"system-ui\" font-size=\"16\" fill=\"currentColor\">6</text></svg></div></div><div class=\"formula\">k = <span class=\"frac\"><span class=\"frac-num\">a′</span><span class=\"frac-den\">a</span></span> = <span class=\"frac\"><span class=\"frac-num\">b′</span><span class=\"frac-den\">b</span></span> = <span class=\"frac\"><span class=\"frac-num\">c′</span><span class=\"frac-den\">c</span></span><span class=\"formula-note\">k je koeficient podobnosti (z △ABC na △A′B′C′). Tu k = 8 : 4 = 10 : 5 = 6 : 3 = 2.</span></div><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>k</th><th>Význam</th></tr></thead><tbody><tr><td>k > 1</td><td>zväčšenie (druhý trojuholník je väčší)</td></tr><tr><td>k &lt; 1</td><td>zmenšenie</td></tr><tr><td>k = 1</td><td>trojuholníky sú zhodné</td></tr></tbody></table></div><p>Podobnosť zistíš, ak platí jedno z kritérií:</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>Kritérium</th><th>Podmienka</th></tr></thead><tbody><tr><td>uu</td><td>dva uhly sa zhodujú (tretí sa dopočíta, pretože súčet je 180°)</td></tr><tr><td>sss</td><td>všetky tri dvojice strán majú rovnaký pomer k</td></tr><tr><td>sus</td><td>dve dvojice strán majú rovnaký pomer a uhol medzi nimi je rovnaký</td></tr></tbody></table></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Ak △ABC ∼ △A′B′C′, AB = 6, BC = 9 a A′B′ = 8, tak k = 8 : 6 = 4/3. Potom B′C′ = 9 · 4/3 = 12.</p></div>",
        "remember": "Pri podobnosti sa všetky strany zväčšia (zmenšia) k-krát. k = nová strana : pôvodná strana."
      },
      {
        "id": "k-obvod-obsah",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Čo sa stane s obvodom a obsahom",
        "html": "<p>Ak sú trojuholníky podobné s koeficientom k, tak:</p><ul><li><strong>obvod</strong> sa zväčší k-krát (sčítame strany, každá je k-krát väčšia),</li><li><strong>obsah</strong> sa zväčší <strong>k²-krát</strong> (zväčšia sa základňa aj výška).</li></ul><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Trojuholník 3, 4, 5 cm má obvod 12 cm a obsah 3 · 4 : 2 = 6 cm². Pre k = 2 má strany 6, 8, 10 cm, obvod 24 cm (2-krát) a obsah 6 · 8 : 2 = 24 cm² (4-krát, lebo 2² = 4).</p></div><div class=\"warning\"><strong>Pozor:</strong> Obsah sa nezväčšuje k-krát, ale k²-krát. Dvojnásobné strany dávajú štvornásobný obsah.</div>"
      },
      {
        "id": "tien-postup",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Použitie v praxi: výška podľa tieňa",
        "html": "<p>Slnečné lúče dopadajú v tej istej chvíli pod rovnakým uhlom. Predmet a jeho tieň tvoria s lúčom trojuholník. Takéto trojuholníky sú podľa kritéria uu podobné.</p><ol class=\"steps\"><li>Zapíš, čo poznáš: výška a tieň známeho predmetu, tieň hľadaného predmetu.</li><li>Zostav pomer: výška : tieň je pre oba predmety rovnaký.</li><li>Z pomeru vypočítaj neznámu výšku.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Palica 1,5 m vrhá tieň 2 m. Strom vrhá tieň 12 m. Výška stromu v: 1,5 : 2 = v : 12, teda v = 1,5 · 12 : 2 = 9 m.</p></div>"
      },
      {
        "id": "q-congruence",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "zhodnosť trojuholníkov",
        "question": "Dva trojuholníky majú zhodné všetky tri strany (a=5cm, b=4cm, c=3cm v oboch). Podľa ktorej vety sú zhodné?",
        "options": [
          "sus",
          "usu",
          "sss"
        ],
        "answer": 2,
        "correct": "Správne. Zhoda všetkých troch strán zodpovedá vete sss.",
        "hint": "Skratka vety hovorí, ktoré prvky (strana/uhol) sa zhodujú, a v akom poradí."
      },
      {
        "id": "q-similarity-coef",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "koeficient podobnosti",
        "question": "Trojuholník ABC má stranu a=6cm, podobný trojuholník A'B'C' má zodpovedajúcu stranu a'=3cm. Aký je koeficient podobnosti k (z ABC na A'B'C')?",
        "options": [
          "k=2",
          "k=1/2",
          "k=3"
        ],
        "answer": 1,
        "correct": "Správne. k = a'/a = 3/6 = 1/2 — druhý trojuholník je zmenšený na polovicu.",
        "hint": "Koeficient podobnosti je pomer zodpovedajúcej strany druhého trojuholníka k strane prvého."
      },
      {
        "id": "q-sim-decide",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "podobnosť trojuholníkov",
        "question": "Trojuholník ABC má strany 6, 8, 10 cm a trojuholník A′B′C′ má strany 3, 4, 5 cm. Sú podobné? Aký je koeficient podobnosti k z ABC na A′B′C′?",
        "options": [
          "Sú zhodné, k = 1",
          "Sú podobné, k = 2",
          "Sú podobné, k = 1/2"
        ],
        "answer": 2,
        "correct": "Správne. 3 : 6 = 4 : 8 = 5 : 10 = 1/2, trojuholník A′B′C′ je zmenšený na polovicu.",
        "hint": "Vydeľ každú stranu druhého trojuholníka zodpovedajúcou stranou prvého. Ak vyjde stále to isté číslo, sú podobné."
      },
      {
        "id": "q-not-enough",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "zhodnosť trojuholníkov",
        "question": "Ktorý údaj o dvoch trojuholníkoch NESTAČÍ na to, aby boli zhodné?",
        "options": [
          "zhodujú sa dve strany a uhol medzi nimi",
          "zhodujú sa všetky tri uhly",
          "zhodujú sa všetky tri strany"
        ],
        "answer": 1,
        "correct": "Správne. Rovnaké uhly zaručujú len rovnaký tvar (podobnosť), nie rovnakú veľkosť.",
        "hint": "Skús nájsť dva trojuholníky s uhlami 60°, 60°, 60° a rôznymi stranami."
      },
      {
        "id": "sort-podobne",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "podobnosť trojuholníkov",
        "title": "Sú podobné?",
        "question": "Rozhodni, či sú dva trojuholníky podľa údajov podobné.",
        "labels": [
          "Podobné",
          "Nie sú podobné"
        ],
        "items": [
          {
            "text": "strany 3, 4, 5 cm a 6, 8, 10 cm",
            "answer": true,
            "why": "Pomery 6 : 3 = 8 : 4 = 10 : 5 = 2."
          },
          {
            "text": "strany 2, 3, 4 cm a 4, 6, 9 cm",
            "answer": false,
            "why": "4 : 2 = 6 : 3 = 2, ale 9 : 4 nie je 2."
          },
          {
            "text": "uhly 40°, 60°, 80° a 80°, 60°, 40°",
            "answer": true,
            "why": "Zhodujú sa všetky uhly (kritérium uu)."
          },
          {
            "text": "uhly 50°, 60°, 70° a 50°, 50°, 80°",
            "answer": false,
            "why": "Uhly sa nezhodujú, napríklad 60° v druhom trojuholníku nie je."
          },
          {
            "text": "dva rovnostranné trojuholníky so stranami 3 cm a 7 cm",
            "answer": true,
            "why": "Oba majú všetky uhly 60°, rôzna veľkosť nevadí."
          },
          {
            "text": "strany 3, 3, 5 cm a 6, 6, 9 cm",
            "answer": false,
            "why": "6 : 3 = 2, ale 9 : 5 nie je 2."
          }
        ]
      },
      {
        "id": "n-side",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "koeficient podobnosti",
        "title": "Chýbajúca strana",
        "prompt": "Trojuholník má strany 6 cm, 9 cm, 12 cm. Podobný trojuholník má najkratšiu stranu 8 cm. Aká dlhá je jeho najdlhšia strana (v cm)?",
        "validate": "exact",
        "answer": 16,
        "success": "Správne. k = 8 : 6 = 4/3 a 12 · 4/3 = 16 cm.",
        "hint": "Najprv vypočítaj k z dvojice najkratších strán a potom ním vynásob najdlhšiu stranu.",
        "reveal": "Správne je 16: k = 8 : 6 = 4/3, 12 · 4/3 = 16."
      },
      {
        "id": "n-shadow",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "aplikácia podobnosti",
        "title": "Výška stromu",
        "prompt": "Palica vysoká 1,5 m vrhá tieň 2 m. V tej istej chvíli vrhá strom tieň 12 m. Aká je výška stromu v metroch?",
        "validate": "exact",
        "answer": 9,
        "success": "Správne. 1,5 : 2 = v : 12, teda v = 9 m.",
        "hint": "Pomer výška : tieň je pre palicu aj pre strom rovnaký.",
        "reveal": "Správne je 9 m: v = 1,5 · 12 : 2 = 9."
      },
      {
        "id": "n-area",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "obsah podobných trojuholníkov",
        "title": "Obsah po zväčšení",
        "prompt": "Trojuholník má obsah 12 cm². Zväčšíme ho s koeficientom podobnosti k = 3. Aký obsah (v cm²) má väčší trojuholník?",
        "validate": "exact",
        "answer": 108,
        "success": "Správne. Obsah sa zväčší k² = 9-krát: 12 · 9 = 108 cm².",
        "hint": "Obsah sa mení k²-krát, nie k-krát.",
        "reveal": "Správne je 108: 12 · 3² = 12 · 9 = 108."
      },
      {
        "id": "q-error",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "rozlíšenie zhodnosti a podobnosti",
        "question": "Žiak tvrdí, že dva trojuholníky s rovnakými uhlami (60°, 60°, 60°), ale rôznymi dĺžkami strán (jeden má stranu 3cm, druhý 6cm) sú zhodné. Kde je chyba?",
        "options": [
          "Majú rovnaký tvar, ale rôznu veľkosť — sú iba podobné, nie zhodné.",
          "Žiadna chyba, sú naozaj zhodné.",
          "Nie sú ani zhodné, ani podobné."
        ],
        "answer": 0,
        "correct": "Presne. Zhodnosť vyžaduje rovnakú veľkosť aj tvar; tu majú rovnaký tvar (rovnaké uhly), ale rôznu veľkosť strán — to je podobnosť.",
        "hint": "Zhodnosť vyžaduje <span class=\"hl\">rovnakú</span> veľkosť, nielen rovnaký tvar."
      },
      {
        "id": "q-application",
        "type": "choice",
        "phase": "PRENES",
        "skill": "aplikácia podobnosti",
        "question": "Geodet chce zmerať výšku stromu pomocou podobných trojuholníkov (strom a jeho tieň, palica a jej tieň). Prečo to funguje?",
        "options": [
          "Trojuholník tvorený stromom a jeho tieňom je podobný trojuholníku tvorenému palicou a jej tieňom (rovnaký uhol slnečných lúčov), preto sú strany úmerné.",
          "Funguje to len vtedy, keď je strom aj palica presne rovnako vysoká.",
          "Podobnosť trojuholníkov sa v praxi nedá takto využiť."
        ],
        "answer": 0,
        "correct": "Správne. Slnečné lúče dopadajú pod rovnakým uhlom, preto sú oba trojuholníky (predmet-tieň) podobné a ich strany sú v rovnakom pomere.",
        "hint": "Rozmysli si, prečo majú oba trojuholníky (strom-tieň a palica-tieň) rovnaký uhol."
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Vysvetli vlastnými slovami",
        "prompt": "Prečo je zhodnosť trojuholníkov špeciálnym prípadom podobnosti (s akým koeficientom podobnosti)?",
        "model": "Zhodné trojuholníky majú rovnakú veľkosť aj tvar, čo znamená, že pomer zodpovedajúcich strán je presne 1 (strany sa nezväčšujú ani nezmenšujú). Zhodnosť je teda podobnosť s koeficientom podobnosti k = 1."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Riešenie bez mobilu",
        "html": "<p>V zošite: <strong>a)</strong> Trojuholník má strany 8cm, 6cm, 5cm. Podobný trojuholník má koeficient podobnosti k=1,5. Vypočítaj jeho strany. <strong>b)</strong> Rozhodni, podľa ktorej vety sú zhodné dva trojuholníky so zhodnou stranou a dvoma priľahlými uhlami.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "final-check",
        "type": "choice",
        "phase": "OVER",
        "skill": "koeficient podobnosti",
        "question": "Trojuholník má stranu a=4cm, podobný trojuholník má zodpovedajúcu stranu a'=12cm. Aký je koeficient podobnosti k?",
        "options": [
          "k=4",
          "k=3",
          "k=1/3"
        ],
        "answer": 1,
        "correct": "Správne. k = a'/a = 12/4 = 3.",
        "hint": "Vydeľ dĺžku strany druhého trojuholníka dĺžkou zodpovedajúcej strany prvého."
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: zhodnosť a podobnosť",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu. Úlohy sú rozdelené podľa náročnosti: základ, rozšírenie, bonus.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Rozhodni, či sú trojuholníky zhodné, podobné (nie zhodné), alebo ani jedno: a) strany 4, 5, 6 a 6, 4, 5 b) strany 3, 4, 5 a 6, 8, 10 c) strany 5, 5, 6 a 5, 5, 6",
            "answer": "a) zhodné (sss, poradie nezáleží)<br>b) podobné, k = 2, nie zhodné<br>c) zhodné"
          },
          {
            "level": "zaklad",
            "text": "Trojuholník má strany 3, 5, 7 cm. Podobný trojuholník má k = 2. Vypočítaj jeho strany.",
            "answer": "6 cm, 10 cm, 14 cm"
          },
          {
            "level": "zaklad",
            "text": "Vypočítaj koeficient podobnosti, ak sa strana zmení: a) zo 4 cm na 10 cm b) z 9 cm na 3 cm c) zo 7 cm na 7 cm",
            "answer": "a) k = 10 : 4 = 2,5<br>b) k = 3 : 9 = 1/3<br>c) k = 1 (trojuholníky sú zhodné)"
          },
          {
            "level": "zaklad",
            "text": "Jeden trojuholník má uhly 40°, 70°, 70° a druhý 70°, 40°, 70°. Sú podobné? Sú zhodné?",
            "answer": "Podobné áno (zhodujú sa uhly, kritérium uu). O zhodnosti sa z uhlov rozhodnúť nedá, treba aj údaj o stranách."
          },
          {
            "level": "rozsirenie",
            "text": "Trojuholník má strany 6, 8, 10 cm. Podobný trojuholník má obvod 60 cm. Vypočítaj a) koeficient k b) strany c) pomer obsahov.",
            "answer": "a) obvod 24 cm, k = 60 : 24 = 2,5<br>b) 15, 20, 25 cm<br>c) obsahy 24 cm² a 150 cm², pomer 150 : 24 = 6,25 = 2,5²"
          },
          {
            "level": "rozsirenie",
            "text": "Palica 2 m vrhá tieň 3 m. V tej istej chvíli vrhá stĺp tieň 12 m a budova tieň 45 m. Aká je výška stĺpa a budovy?",
            "answer": "Pomer výška : tieň = 2 : 3.<br>Stĺp: 12 · 2 : 3 = 8 m<br>Budova: 45 · 2 : 3 = 30 m"
          },
          {
            "level": "rozsirenie",
            "text": "Mierka mapy je 1 : 50 000. a) Vzdialenosť na mape je 6,4 cm. Aká je v skutočnosti? b) Skutočná vzdialenosť je 12 km. Aká je na mape?",
            "answer": "a) 6,4 · 50 000 = 320 000 cm = 3,2 km<br>b) 12 km = 1 200 000 cm, 1 200 000 : 50 000 = 24 cm"
          },
          {
            "level": "rozsirenie",
            "text": "Žiak tvrdí: „Trojuholníky so stranami 3, 4, 6 a 6, 8, 10 sú podobné, lebo 3 · 2 = 6 a 4 · 2 = 8.“ Nájdi chybu.",
            "answer": "Treba skontrolovať všetky tri dvojice strán. Tretia dvojica: 6 · 2 = 12, ale druhý trojuholník má 10. Pomery nie sú rovnaké (2; 2; 10/6), preto podobné nie sú."
          },
          {
            "level": "bonus",
            "text": "Dva podobné trojuholníky majú obsahy 20 cm² a 45 cm². Aký je koeficient podobnosti?",
            "answer": "k² = 45 : 20 = 9/4, teda k = 3/2 = 1,5."
          },
          {
            "level": "bonus",
            "text": "Trojuholník so stranami 12, 16, 20 cm má obsah 96 cm². Podobný trojuholník má najkratšiu stranu 9 cm. Vypočítaj ostatné strany a jeho obsah.",
            "answer": "k = 9 : 12 = 3/4. Strany 9, 12, 15 cm. Obsah 96 · (3/4)² = 96 · 9/16 = 54 cm²."
          },
          {
            "level": "bonus",
            "text": "Vysvetli, prečo na podobnosť trojuholníkov stačí zhoda dvoch uhlov.",
            "answer": "Súčet uhlov v trojuholníku je 180°, takže tretí uhol je určený: 180° mínus dva známe uhly. Ak sa dva uhly zhodujú, zhoduje sa aj tretí, teda majú rovnaký tvar."
          },
          {
            "level": "bonus",
            "text": "V trojuholníkoch ABC a A′B′C′ je AB = 4, AC = 6, ∠A = 50° a A′B′ = 6, A′C′ = 9, ∠A′ = 50°. Sú podobné? Podľa ktorého kritéria? Aké je k z ABC na A′B′C′?",
            "answer": "A′B′ : AB = 6 : 4 = 3/2 a A′C′ : AC = 9 : 6 = 3/2, uhol medzi stranami je rovnaký (50°). Podobné podľa sus, k = 3/2."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "zhodnosť trojuholníkov (sss, sus, usu)",
          "podobnosť trojuholníkov a koeficient podobnosti",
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
        "text": "Rozhodni, či sú trojuholníky zhodné, podobné (nie zhodné), alebo ani jedno: a) strany 5, 6, 7 a 7, 5, 6 b) 2, 3, 4 a 4, 6, 8 c) 3, 3, 3 a 5, 5, 5 d) 4, 5, 6 a 4, 5, 7",
        "answer": "a) zhodné<br>b) podobné, k = 2<br>c) podobné, k = 5/3<br>d) ani jedno"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 4,
        "text": "Trojuholník má strany 4, 6, 8 cm. Vypočítaj strany podobného trojuholníka pre a) k = 1,5 b) k = 1/2 c) k = 2,5",
        "answer": "a) 6, 9, 12 cm<br>b) 2, 3, 4 cm<br>c) 10, 15, 20 cm"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Vypočítaj koeficient podobnosti, ak sa strana zmení: a) z 5 na 20 b) z 12 na 8 c) z 0,5 na 2",
        "answer": "a) 4<br>b) 8 : 12 = 2/3<br>c) 4"
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Trojuholník ABC má strany 9, 12, 15 cm a trojuholník A′B′C′ má strany 6, 8, 10 cm. a) Sú podobné? b) Aký je koeficient k z ABC na A′B′C′? c) Aký je k z A′B′C′ na ABC?",
        "answer": "a) 6 : 9 = 8 : 12 = 10 : 15 = 2/3, áno<br>b) 2/3<br>c) 3/2 (prevrátená hodnota)"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Platí △ABC ∼ △A′B′C′. a) AB = 6, BC = 9, A′B′ = 8. Vypočítaj B′C′. b) AB = 15, CA = 9, A′B′ = 10. Vypočítaj C′A′. c) Obvod ABC je 24, obvod A′B′C′ je 18, AB = 10. Vypočítaj A′B′.",
        "answer": "a) k = 8 : 6 = 4/3, B′C′ = 12<br>b) k = 10 : 15 = 2/3, C′A′ = 9 · 2/3 = 6<br>c) k = 18 : 24 = 3/4, A′B′ = 7,5"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Určuj výšku podľa tieňa: a) človek 1,8 m vrhá tieň 2,4 m, strom vrhá tieň 16 m b) tyč 3 m vrhá tieň 4,5 m, veža vrhá tieň 60 m c) žiačka 1,6 m vrhá tieň 2 m, budova je vysoká 15 m. Aký je jej tieň?",
        "answer": "a) 1,8 : 2,4 = 3/4, 16 · 3/4 = 12 m<br>b) 3 : 4,5 = 2/3, 60 · 2/3 = 40 m<br>c) 1,6 : 2 = 0,8, tieň = 15 : 0,8 = 18,75 m"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Prepočítaj pomocou mierky: a) mierka 1 : 25 000, na mape 8 cm, skutočnosť? b) mierka 1 : 25 000, skutočne 3,5 km, na mape? c) mierka 1 : 200 000, na mape 1,5 cm, skutočnosť?",
        "answer": "a) 8 · 25 000 = 200 000 cm = 2 km<br>b) 350 000 : 25 000 = 14 cm<br>c) 1,5 · 200 000 = 300 000 cm = 3 km"
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Trojuholník 3, 4, 5 cm má obsah 6 cm². Podobný trojuholník má k = 4. Vypočítaj strany, obvod a obsah.",
        "answer": "Strany 12, 16, 20 cm, obvod 48 cm (pôvodný 12 cm, 4-krát). Obsah 6 · 4² = 96 cm² (kontrola: 12 · 16 : 2 = 96)."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 5,
        "text": "Rozhodni, či je tvrdenie pravdivé: a) Každé dva rovnostranné trojuholníky sú podobné. b) Každé dva rovnoramenné trojuholníky sú podobné. c) Zhodné trojuholníky sú podobné s k = 1. d) Dva pravouhlé trojuholníky s rovnakým ostrým uhlom sú podobné.",
        "answer": "a) pravda (všetky uhly 60°)<br>b) nepravda (napr. uhly 50°, 50°, 80° a 70°, 70°, 40°)<br>c) pravda<br>d) pravda (pravý uhol a ostrý uhol, kritérium uu)"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Sú trojuholníky podobné? a) uhly 35° a 65° | 65° a 80° b) uhly 40° a 60° | 60° a 70° c) uhly 50° a 50° | 80° a 50°",
        "answer": "a) tretie uhly 80° a 35°; množiny uhlov {35°, 65°, 80°} sú rovnaké, podobné<br>b) {40°, 60°, 80°} a {60°, 70°, 50°}, nie<br>c) {50°, 50°, 80°} a {80°, 50°, 50°}, podobné"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Podobné trojuholníky majú obsahy 18 cm² a 50 cm². Vypočítaj k z menšieho na väčší. Strana menšieho je 6 cm. Aká je zodpovedajúca strana väčšieho?",
        "answer": "k² = 50 : 18 = 25/9, k = 5/3. Strana väčšieho: 6 · 5/3 = 10 cm."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 6,
        "text": "Obvod trojuholníka ABC je 20 cm a jeho najdlhšia strana je 9 cm. Podobný trojuholník má obvod 35 cm. Aká je jeho najdlhšia strana?",
        "answer": "k = 35 : 20 = 7/4. Najdlhšia strana 9 · 7/4 = 15,75 cm."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Trojuholník so stranami 6, 8, 10 cm má obsah 24 cm². Výška na stranu 10 cm je 4,8 cm. Podobný trojuholník má k = 2,5. Over, že jeho výška na zodpovedajúcu stranu je tiež k-krát väčšia, a vysvetli prečo.",
        "answer": "Strana 25 cm, obsah 24 · 6,25 = 150 cm². Výška: 2 · 150 : 25 = 12 cm = 4,8 · 2,5. Výška je tiež dĺžka v obrázku, a pri podobnosti sa všetky dĺžky zväčšia k-krát."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Rovnoramenný trojuholník má ramená 10 cm a základňu 12 cm. Podobný rovnoramenný trojuholník má základňu 18 cm. Vypočítaj jeho ramená a obvod.",
        "answer": "k = 18 : 12 = 3/2. Ramená 10 · 3/2 = 15 cm. Obvod 15 + 15 + 18 = 48 cm (pôvodný 32 cm · 1,5 = 48 cm)."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 5,
        "text": "Pre ktoré k sú dva podobné trojuholníky zhodné? Môže byť pre jednu dvojicu trojuholníkov k = 2 aj k = 1/2? Vysvetli.",
        "answer": "Zhodné sú pre k = 1. Áno: ak je k = 2 z prvého na druhý, tak z druhého na prvý je k = 1/2."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 6,
        "text": "Máme trojuholníky T1 (3, 4, 5), T2 (6, 8, 10) a T3 (9, 12, 15). Zapíš koeficienty T1 → T2, T2 → T3, T1 → T3. Aký je vzťah medzi nimi?",
        "answer": "k12 = 2, k23 = 9 : 6 = 3/2, k13 = 3. Platí k13 = k12 · k23 = 2 · 3/2 = 3."
      }
    ]
  }
});
