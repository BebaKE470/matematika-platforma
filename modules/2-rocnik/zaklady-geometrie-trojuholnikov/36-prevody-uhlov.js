MathPlatform.registerModule({
  "id": "2-u05-h036",
  "teacher": {
    "placement": "2. ročník · Základy geometrie trojuholníkov · 36. hodina: Prevody uhlov",
    "prerequisites": [
      "predchádzajúca hodina (35): pojem radiánu, vzťah 180° = π rad"
    ],
    "planContent": [
      "Tematický plán pre tento celok nemá bunku obsahového štandardu vyplnenú. Modul vychádza z názvu hodiny."
    ],
    "planPerformance": [
      "Téma hodiny podľa plánu: „Prevody uhlov“. Hodina precvičuje výpočtový prevod medzi stupňovou a oblúkovou mierou zavedený na minulej hodine."
    ],
    "goals": [
      "Kognitívny cieľ: žiak prevedie veľkosť uhla zo stupňov na radiány a naopak pomocou vzťahu 180° = π rad.",
      "Afektívny cieľ: žiak si postup overuje na známych uhloch (90°, 180°, 360°) pred riešením všeobecného prípadu.",
      "Praktický cieľ: žiak vypočíta prevod pre ľubovoľný uhol v stupňoch aj v radiánoch.",
      "Kritérium úspechu: žiak správne vyrieši aspoň 4 z 5 úloh."
    ],
    "competencies": [
      "matematická komunikácia a presné používanie symboliky",
      "aplikácia úmery (pomeru) pri prevode jednotiek",
      "sebakontrola na známych hodnotách",
      "digitálna kompetencia pri účelnom použití interaktívnej platformy"
    ],
    "enrichment": [
      "Návrh nového maturitného štandardu zaraďuje prevod veľkosti uhla medzi stupňovou a oblúkovou mierou medzi postupy celku Závislosti, funkcie a práca s údajmi (Periodické deje a cyklickosť). Slúži iba ako orientačné obohatenie — presne zodpovedá zameraniu tejto hodiny."
    ],
    "flow": [
      "0–6 min – zopakovať vzťah 180° = π rad z minulej hodiny.",
      "6–16 min – odvodiť prevodový vzorec: α[rad] = α[°] · π/180, a opačne α[°] = α[rad] · 180/π.",
      "16–24 min – spoločné riešenie príkladov na tabuli (prevod oboma smermi).",
      "24–38 min – platforma: precvičenie prevodov v oboch smeroch.",
      "38–43 min – tri úlohy v zošite bez aplikácie.",
      "43–45 min – sebahodnotenie."
    ],
    "diagnostics": [
      "či žiak správne použije prevodový vzorec v správnom smere (stupne→radiány alebo naopak)",
      "či si výsledok overuje na jednoduchých známych uhloch"
    ],
    "partialUse": [
      "Zbierku úloh (taskList) a pracovný list (worksheet.tasks, základ/rozšírenie/bonus) možno zadať ako domácu úlohu alebo samostatnú prácu; mobil nenahrádza ručné počítanie.",
      "Metódy a formy: riadený rozhovor, demonštrácia s otázkami, samostatná práca a formatívna spätná väzba.",
      "Pomôcky: tabuľa, zošit, písacie potreby, projektor/interaktívna tabuľa a platforma; kalkulačka na kontrolu.",
      "Medzipredmetové vzťahy: fyzika a technická prax – uhlová rýchlosť, goniometrické funkcie v radiánoch.",
      "ŠVVP: podľa žiaka predĺžiť čas, znížiť počet položiek bez zníženia jadra cieľa, ponechať oba prevodové vzorce viditeľné.",
      "Hodnotenie: priebežná slovná spätná väzba a záverečné sebahodnotenie; XP v platforme nie sú známka."
    ]
  },
  "student": {
    "title": "Prevody uhlov",
    "subtitle": "Téma 36 · Základy geometrie trojuholníkov",
    "intro": "Naučíme sa prevádzať uhol zo stupňov na radiány a naopak, rýchlo aj presne. Pomôžu nám dva postupy: úvaha so vzťahom 180° = π a vzorec.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "recap",
        "type": "explain",
        "phase": "OPAKUJ",
        "title": "Čo už vieme",
        "html": "<p>Z minulej hodiny už poznáš pojem radián a základný vzťah <strong>180° = π rad</strong>.</p><p>Dnes z tohto jedného vzťahu odvodíme prevodový vzorec pre <strong>ľubovoľný</strong> uhol, nielen pre 90°, 180° a 360°.</p>"
      },
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "previesť uhol zo stupňov na radiány",
          "previesť uhol z radiánov na stupne"
        ]
      },
      {
        "id": "bridge",
        "type": "info",
        "phase": "POCHOP",
        "title": "Zo známeho vzťahu k všeobecnému vzorcu",
        "html": "<p>Vieš, že 180° = π rad. Z tohto vzťahu vieme odvodiť prevod pre ľubovoľný uhol.</p>",
        "continueLabel": "Pokračovať"
      },
      {
        "id": "rule-convert",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prevodové vzorce",
        "html": "<div class=\"formula\"><span class=\"mini-label\">STUPNE → RADIÁNY</span>α[rad] = α[°] · <span class=\"frac\"><span class=\"frac-num\">π</span><span class=\"frac-den\">180</span></span></div><div class=\"formula\"><span class=\"mini-label\">RADIÁNY → STUPNE</span>α[°] = α[rad] · <span class=\"frac\"><span class=\"frac-num\">180</span><span class=\"frac-den\">π</span></span></div><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>60° = 60 · <span class=\"frac\"><span class=\"frac-num\">π</span><span class=\"frac-den\">180</span></span> = <span class=\"frac\"><span class=\"frac-num\">π</span><span class=\"frac-den\">3</span></span> rad. Opačne: <span class=\"frac\"><span class=\"frac-num\">π</span><span class=\"frac-den\">4</span></span> rad = 45°.</p></div>",
        "remember": "stupne → radiány: ·π/180.  radiány → stupne: ·180/π."
      },
      {
        "id": "prevod-uvaha",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prevod úvahou: aká časť z 180°?",
        "html": "<p>Vzorec nemusíš pamätať, ak chápeš, že <strong>180° = π</strong>. Stačí zistiť, aká časť zo 180° uhol je, a rovnakú časť vziať z π.</p><ol class=\"steps\"><li>Zisti, aká časť zo 180° je zadaný uhol (zlomok).</li><li>Vynásob týmto zlomkom číslo π.</li><li>Zlomok zjednoduš.</li></ol><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>150°: 150/180 = 5/6, teda 150° = 5π/6.</p><p>45°: 45/180 = 1/4, teda 45° = π/4.</p><p>270°: 270/180 = 3/2, teda 270° = 3π/2.</p><p>15°: 15/180 = 1/12, teda 15° = π/12.</p></div><p>Zlomok zjednodušíš tak, že čitateľa aj menovateľa vydelíš ich <strong>najväčším spoločným deliteľom</strong> (150 a 180 sú deliteľné 30).</p>"
      },
      {
        "id": "rad-na-stupne",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Z radiánov na stupne: nahraď π číslom 180°",
        "html": "<p>Ak je uhol zapísaný ako násobok π, stačí <strong>dosadiť π = 180°</strong> a vypočítať.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p><span class=\"frac\"><span class=\"frac-num\">5π</span><span class=\"frac-den\">6</span></span> = <span class=\"frac\"><span class=\"frac-num\">5 · 180°</span><span class=\"frac-den\">6</span></span> = 150°</p><p><span class=\"frac\"><span class=\"frac-num\">3π</span><span class=\"frac-den\">4</span></span> = <span class=\"frac\"><span class=\"frac-num\">3 · 180°</span><span class=\"frac-den\">4</span></span> = 135°</p><p><span class=\"frac\"><span class=\"frac-num\">7π</span><span class=\"frac-den\">18</span></span> = 7 · 10° = 70°</p></div><p>Ak je uhol dané číslo bez π (napríklad 2 rad), použijeme vzorec: 2 · 180° : π ≈ 2 · 57,3° ≈ 114,6°.</p><div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>uhol</th><th>postup</th><th>výsledok</th></tr></thead><tbody><tr><td>1 rad</td><td>180° : π</td><td>≈ 57,3°</td></tr><tr><td>2 rad</td><td>2 · 57,3°</td><td>≈ 114,6°</td></tr><tr><td>0,5 rad</td><td>0,5 · 57,3°</td><td>≈ 28,6°</td></tr><tr><td>1°</td><td>π : 180</td><td>≈ 0,01745 rad</td></tr></tbody></table></div><div class=\"warning\"><strong>Pozor:</strong> Výsledok bez π v radiánoch nie je stupňové číslo. 1,05 rad je asi 60°, nie 1,05°. Vždy si napíš jednotku.</div>",
        "remember": "Stupne → radiány: α · π/180 (zlomok zo 180°, potom π). Radiány → stupne: nahraď π číslom 180°."
      },
      {
        "id": "prevody-okolo",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Väčšie uhly a trojuholník",
        "html": "<p>Uhly môžu byť aj väčšie ako plný uhol (viac otáčok): 540° = 3π (jedna a pol otáčky), 720° = 4π (dve otáčky).</p><p>Pre trojuholník platí α + β + γ = 180°, čo v radiánoch znamená <strong>α + β + γ = π</strong>. Ak v trojuholníku poznáme π/4 a π/3, tretí uhol je π − π/4 − π/3 = 5π/12 (čo je 75°).</p><p><strong>Kalkulačka</strong> má dva režimy: <strong>DEG</strong> (stupne) a <strong>RAD</strong> (radiány). Pred výpočtom skontroluj, v ktorom režime je.</p>"
      },
      {
        "id": "q-to-rad",
        "type": "choice",
        "phase": "OVER SI",
        "skill": "prevod na radiány",
        "question": "Preveď 45° na radiány.",
        "options": [
          "π/4 rad",
          "π/3 rad",
          "π/6 rad"
        ],
        "answer": 0,
        "correct": "Správne. 45 · π/180 = π/4.",
        "hint": "Vynásob 45 zlomkom π/180 a zjednoduš."
      },
      {
        "id": "q-to-deg",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "prevod na stupne",
        "question": "Preveď π/6 rad na stupne.",
        "options": [
          "60°",
          "30°",
          "45°"
        ],
        "answer": 1,
        "correct": "Správne. (π/6) · 180/π = 180/6 = 30°.",
        "hint": "Vynásob π/6 zlomkom 180/π — π sa vykráti."
      },
      {
        "id": "q-150",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "prevod na radiány",
        "question": "Preveď 150° na radiány.",
        "options": [
          "3π/4 rad",
          "5π/6 rad",
          "2π/3 rad"
        ],
        "answer": 1,
        "correct": "Správne. 150 : 180 = 5/6, teda 5π/6.",
        "hint": "Zisti, aká časť zo 180° je 150°, a zlomok zjednoduš."
      },
      {
        "id": "q-5pi3",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "prevod na stupne",
        "question": "Preveď 5π/3 rad na stupne.",
        "options": [
          "300°",
          "240°",
          "150°"
        ],
        "answer": 0,
        "correct": "Správne. Za π dosadíme 180°: 5 · 180° : 3 = 300°.",
        "hint": "Dosaď π = 180° a vypočítaj 5 · 180 : 3."
      },
      {
        "id": "q-2rad",
        "type": "choice",
        "phase": "PRENES",
        "skill": "prevod na stupne",
        "question": "Aký veľký je uhol 2 rad v stupňoch približne?",
        "options": [
          "2°",
          "114,6°",
          "360°"
        ],
        "answer": 1,
        "correct": "Správne. 2 · 57,3° ≈ 114,6°.",
        "hint": "1 rad je asi 57,3°."
      },
      {
        "id": "q-triangle",
        "type": "choice",
        "phase": "PRENES",
        "skill": "prevod uhlov",
        "question": "Aký je súčet vnútorných uhlov trojuholníka v radiánoch?",
        "options": [
          "2π",
          "π/2",
          "π"
        ],
        "answer": 2,
        "correct": "Správne. 180° = π rad.",
        "hint": "Súčet uhlov trojuholníka je 180°."
      },
      {
        "id": "sort-prevody",
        "type": "sortChoice",
        "phase": "PRECVIČ",
        "skill": "prevod uhlov",
        "title": "Je prevod správny?",
        "question": "Rozhodni, či je napísaný prevod správny.",
        "labels": [
          "Správny",
          "Nesprávny"
        ],
        "items": [
          {
            "text": "60° = π/3",
            "answer": true,
            "why": "60 : 180 = 1/3."
          },
          {
            "text": "90° = π/4",
            "answer": false,
            "why": "90° = π/2, lebo 90 : 180 = 1/2."
          },
          {
            "text": "3π/4 = 135°",
            "answer": true,
            "why": "3 · 180° : 4 = 135°."
          },
          {
            "text": "π/6 = 60°",
            "answer": false,
            "why": "π/6 = 180° : 6 = 30°."
          },
          {
            "text": "270° = 3π/2",
            "answer": true,
            "why": "270 : 180 = 3/2."
          },
          {
            "text": "45° = π/2",
            "answer": false,
            "why": "45° = π/4."
          }
        ]
      },
      {
        "id": "matrix-prevody",
        "type": "matrix",
        "phase": "PRECVIČ",
        "skill": "prevod na radiány",
        "title": "Priraď radiány",
        "labels": [
          "π/12",
          "π/10",
          "π/9",
          "π/5",
          "2π/5"
        ],
        "items": [
          {
            "text": "15°",
            "answer": "π/12"
          },
          {
            "text": "18°",
            "answer": "π/10"
          },
          {
            "text": "20°",
            "answer": "π/9"
          },
          {
            "text": "36°",
            "answer": "π/5"
          },
          {
            "text": "72°",
            "answer": "2π/5"
          }
        ]
      },
      {
        "id": "n-multi",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "prevod na stupne",
        "title": "Viac otáčok",
        "prompt": "Preveď uhol 3π rad na stupne.",
        "validate": "exact",
        "answer": 540,
        "success": "Správne. 3 · 180° = 540°, to je jedna a pol otáčky.",
        "hint": "Dosaď π = 180°.",
        "reveal": "Správne je 540: 3 · 180°."
      },
      {
        "id": "n-tri",
        "type": "numberInput",
        "phase": "PRENES",
        "skill": "prevod na stupne",
        "title": "Uhol v trojuholníku",
        "prompt": "Dva uhly trojuholníka sú π/4 a π/3. Aký veľký je tretí uhol v stupňoch?",
        "validate": "exact",
        "answer": 75,
        "success": "Správne. π/4 = 45°, π/3 = 60°, tretí uhol je 180° − 105° = 75° (5π/12).",
        "hint": "Najprv oba uhly preveď na stupne a potom použi súčet 180°.",
        "reveal": "Správne je 75: 180° − 45° − 60°."
      },
      {
        "id": "q-error",
        "type": "choice",
        "phase": "NÁJDI CHYBU",
        "skill": "kritické myslenie",
        "question": "Žiak prevádza 90° na radiány a vynásobí 90 zlomkom 180/π (namiesto π/180), dostane 90·180/π ≈ 5157. Kde je chyba?",
        "options": [
          "Použil opačný prevodový zlomok — pri prevode zo stupňov NA radiány sa násobí π/180, nie 180/π.",
          "Žiadna chyba, výsledok 5157 je správna hodnota v radiánoch.",
          "Mal namiesto násobenia použiť sčítanie."
        ],
        "answer": 0,
        "correct": "Presne. Smer prevodu (stupne→radiány alebo radiány→stupne) určuje, ktorý zo zlomkov (π/180 alebo 180/π) sa použije.",
        "hint": "Over si na jednoduchom známom uhle (napr. 180°), ktorý zlomok dáva rozumný výsledok."
      },
      {
        "id": "q-eval",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "prevod na stupne",
        "title": "Preveď na stupne",
        "prompt": "Preveď π/2 rad na stupne.",
        "validate": "exact",
        "answer": 90,
        "success": "Správne. (π/2)·180/π = 180/2 = 90°.",
        "hint": "Vynásob π/2 zlomkom 180/π, π sa vykráti.",
        "reveal": "(π/2)·(180/π) = 90°."
      },
      {
        "id": "argument",
        "type": "selfWrite",
        "phase": "ARGUMENTUJ",
        "skill": "argumentácia",
        "title": "Vysvetli vlastnými slovami",
        "prompt": "Ako si zapamätáš, ktorý zo zlomkov (π/180 alebo 180/π) patrí ku ktorému smeru prevodu?",
        "model": "Keď prevádzam <span class=\"hl\">zo</span> stupňov <span class=\"hl\">na</span> radiány, výsledné číslo má byť oveľa menšie (radiány sú „väčšia“ jednotka), preto násobím malým zlomkom π/180. Opačne, keď prevádzam z radiánov na stupne, výsledné číslo má byť väčšie, preto násobím väčším zlomkom 180/π. Alebo si to jednoducho overím na 180° = π rad — ktorý zlomok z 180 dá π, ten patrí k prevodu na radiány."
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Riešenie bez mobilu",
        "html": "<p>V zošite preveď: <strong>a) 30° na radiány  b) 120° na radiány  c) 3π/4 rad na stupne  d) π rad na stupne</strong>.</p>",
        "continueLabel": "Mám zapísané"
      },
      {
        "id": "final-check",
        "type": "choice",
        "phase": "OVER",
        "skill": "prevod uhlov",
        "question": "Preveď 120° na radiány.",
        "options": [
          "π/3 rad",
          "3π/2 rad",
          "2π/3 rad"
        ],
        "answer": 2,
        "correct": "Správne. 120 · π/180 = 120π/180 = 2π/3.",
        "hint": "Vynásob 120 zlomkom π/180 a zjednoduš zlomok."
      },
      {
        "id": "zbierka",
        "type": "taskList",
        "phase": "PRECVIČ",
        "skill": "zbierka: prevody uhlov",
        "title": "Zbierka úloh (na papieri)",
        "html": "<p>Riešenia píš do zošita. Hotovú úlohu odškrtni. „Zobraz riešenie“ použi až na kontrolu. Úlohy sú rozdelené podľa náročnosti: základ, rozšírenie, bonus.</p>",
        "items": [
          {
            "level": "zaklad",
            "text": "Preveď na radiány: a) 30° b) 60° c) 90° d) 180°",
            "answer": "a) π/6<br>b) π/3<br>c) π/2<br>d) π"
          },
          {
            "level": "zaklad",
            "text": "Preveď na stupne: a) π/4 b) 2π/3 c) 3π/4 d) 2π",
            "answer": "a) 45°<br>b) 120°<br>c) 135°<br>d) 360°"
          },
          {
            "level": "zaklad",
            "text": "Preveď na radiány: a) 120° b) 135° c) 150° d) 210°",
            "answer": "a) 2π/3<br>b) 3π/4<br>c) 5π/6<br>d) 7π/6"
          },
          {
            "level": "zaklad",
            "text": "Doplň: α[rad] = α[°] · ___ a α[°] = α[rad] · ___",
            "answer": "π/180 a 180/π"
          },
          {
            "level": "rozsirenie",
            "text": "Preveď na radiány a zlomok zjednoduš: a) 15° b) 18° c) 36° d) 72° e) 100°",
            "answer": "a) π/12<br>b) π/10<br>c) π/5<br>d) 2π/5<br>e) 5π/9"
          },
          {
            "level": "rozsirenie",
            "text": "Preveď na stupne: a) 5π/6 b) 7π/4 c) 11π/6 d) 4π/3",
            "answer": "a) 150°<br>b) 315°<br>c) 330°<br>d) 240°"
          },
          {
            "level": "rozsirenie",
            "text": "Uhly trojuholníka sú 50°, 60°, 70°. Zapíš ich v radiánoch. Aký je súčet?",
            "answer": "5π/18, π/3 (= 6π/18), 7π/18. Súčet 18π/18 = π."
          },
          {
            "level": "rozsirenie",
            "text": "Preveď na stupne na 1 desatinné miesto (1 rad ≈ 57,3°): a) 1 rad b) 2 rad c) 0,5 rad d) 3 rad",
            "answer": "a) 57,3°<br>b) 114,6°<br>c) 28,6°<br>d) 171,9°"
          },
          {
            "level": "bonus",
            "text": "Preveď 1° na radiány (zlomok s π aj približne).",
            "answer": "π/180 ≈ 0,01745 rad"
          },
          {
            "level": "bonus",
            "text": "Uhly trojuholníka sú v pomere 1 : 2 : 3. Zapíš ich v radiánoch a klasifikuj trojuholník.",
            "answer": "6 dielov = π, 1 diel = π/6. Uhly π/6, π/3, π/2. Pravouhlý trojuholník."
          },
          {
            "level": "bonus",
            "text": "Preveď na radiány: a) 540° b) 720° c) 900°",
            "answer": "a) 3π<br>b) 4π<br>c) 5π"
          },
          {
            "level": "bonus",
            "text": "Žiak píše: „π/3 rad = 3,14 : 3 = 1,05°.“ Nájdi chybu a oprav ju.",
            "answer": "Číslo 1,05 je veľkosť uhla v radiánoch, nie v stupňoch. π/3 rad = 180° : 3 = 60°."
          }
        ]
      },
      {
        "id": "reflection",
        "type": "reflection",
        "phase": "ZÁVER",
        "title": "Ako som na tom?",
        "skills": [
          "prevod stupne na radiány",
          "prevod radiány na stupne",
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
        "text": "Preveď na radiány: a) 45° b) 90° c) 135° d) 180° e) 225°",
        "answer": "a) π/4<br>b) π/2<br>c) 3π/4<br>d) π<br>e) 5π/4"
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 3,
        "text": "Preveď na stupne: a) π/6 b) π/3 c) π/2 d) 2π/3 e) π",
        "answer": "a) 30°<br>b) 60°<br>c) 90°<br>d) 120°<br>e) 180°"
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Rovnostranný trojuholník má každý uhol 60°. Zapíš ho v radiánoch a vypočítaj súčet všetkých uhlov v radiánoch.",
        "answer": "60° = π/3. Súčet 3 · π/3 = π."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 5,
        "text": "Preveď na radiány a zjednoduš: a) 10° b) 20° c) 40° d) 75° e) 105°",
        "answer": "a) π/18<br>b) π/9<br>c) 2π/9<br>d) 5π/12<br>e) 7π/12"
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 5,
        "text": "Preveď na stupne: a) π/9 b) 2π/9 c) 5π/12 d) 7π/18 e) 11π/12",
        "answer": "a) 20°<br>b) 40°<br>c) 75°<br>d) 70°<br>e) 165°"
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 5,
        "text": "V pravouhlom trojuholníku je jeden ostrý uhol π/5. Aký je druhý ostrý uhol v radiánoch a v stupňoch?",
        "answer": "Súčet ostrých uhlov je π/2. π/2 − π/5 = 3π/10 = 54°. (Prvý uhol je 36°.)"
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 5,
        "text": "Dva uhly trojuholníka sú π/4 a π/3. Vypočítaj tretí uhol v radiánoch aj v stupňoch.",
        "answer": "π − π/4 − π/3 = 5π/12 = 75°."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 5,
        "text": "Preveď približne na stupne (1 desatinné miesto, 1 rad ≈ 57,3°): a) 1,5 rad b) 2,5 rad c) 0,1 rad d) 4 rad",
        "answer": "a) 85,9°<br>b) 143,2°<br>c) 5,7°<br>d) 229,2°"
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Ktorý uhol je väčší? a) 1 rad alebo 50° b) 2π/5 alebo 70° c) 1,2 rad alebo 70° d) 5π/12 alebo 1,3 rad",
        "answer": "a) 1 rad (57,3° > 50°)<br>b) 2π/5 = 72° > 70°<br>c) 1,2 rad ≈ 68,8° &lt; 70°, väčší je 70°<br>d) 5π/12 = 75° > 1,3 rad ≈ 74,5°"
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 5,
        "text": "Rozhodni, či je tvrdenie pravdivé: a) 60° = π/3 b) 3π/4 = 150° c) 2 rad > 90° d) 1 rad < 60° e) π/12 = 15°",
        "answer": "a) áno<br>b) nie, 3π/4 = 135°<br>c) áno (≈ 114,6°)<br>d) áno (≈ 57,3°)<br>e) áno"
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 6,
        "text": "Uhly štvoruholníka sú v pomere 1 : 2 : 3 : 4. Súčet uhlov štvoruholníka je 2π. Zapíš ich v radiánoch a v stupňoch.",
        "answer": "10 dielov = 2π, 1 diel = π/5 = 36°. Uhly π/5 (36°), 2π/5 (72°), 3π/5 (108°), 4π/5 (144°)."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 5,
        "text": "Preveď bez kalkulačky na stupne: a) π/8 b) π/10 c) 3π/20 d) 7π/30",
        "answer": "a) 22,5°<br>b) 18°<br>c) 27°<br>d) 42°"
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 6,
        "text": "Žiak urobil chyby. Oprav ich: a) 30° = 30π rad b) π/6 rad = 6 · 180 = 1080° c) 180° = π/180 rad",
        "answer": "a) 30° = 30 · π/180 = π/6 rad<br>b) π/6 rad = 180° : 6 = 30°<br>c) 180° = π rad (π/180 je 1°)"
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 6,
        "text": "Kružnica má polomer 12 cm. Vypočítaj dĺžku oblúka so stredovým uhlom 75° (najprv preveď na radiány).",
        "answer": "75° = 5π/12. s = 12 · 5π/12 = 5π ≈ 15,7 cm."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 5,
        "text": "Aký uhol zvierajú ručičky na hodinách o 7:00 (menší z dvoch uhlov)? Zapíš v stupňoch aj v radiánoch.",
        "answer": "Medzi dvoma číslami na ciferníku je 30°. O 7:00 je to 150° (päť dielov) menší uhol, teda 5π/6 rad."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 5,
        "text": "Koľkokrát sa uhol 1 rad zmestí do plného uhla? Koľkokrát sa tam zmestí uhol π/3?",
        "answer": "2π : 1 ≈ 6,28, takže šesťkrát a ešte kúsok. π/3 sa zmestí presne 6-krát (2π : π/3 = 6)."
      }
    ]
  }
});
