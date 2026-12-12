MathPlatform.registerModule({
  "id": "3-u03-h048",
  "teacher": {
    "placement": "3. ročník · Stereometria metrické úlohy · 48. hodina: Riešenie úloh",
    "prerequisites": [
      "učivo ZŠ primerané téme",
      "všetko učivo prebrané v predchádzajúcich hodinách a ročníkoch, ktoré je pre úlohu potrebné"
    ],
    "planContent": [
      "Aktuálny tematický plán uvádza tému „Riešenie úloh“. Obsah modulu rešpektuje jej miesto a rozsah v pláne."
    ],
    "planPerformance": [
      "Plán uvádza: vedieť klasifikovať a opísať vlastnosti telies a poznať a používať vzťahy pre výpočet objemov a povrchov telies."
    ],
    "goals": [
      "porozumieť téme „Riešenie úloh“",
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
      "Návrh maturitného štandardu je použitý iba ako obohatenie spôsobu práce: interpretácia, modelovanie, reprezentácie a zdôvodnenie. Neurčuje poradie učiva."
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
    "title": "Riešenie úloh",
    "subtitle": "Téma 48 · Stereometria metrické úlohy",
    "intro": "Precvičíme slovné úlohy s valcom, kužeľom, ihlanom a hranolom, zložené telesá, telesá s dutinou a rotačné telesá.",
    "estimatedTime": "35–45 min",
    "activities": [
      {
        "id": "topic-intro",
        "type": "intro",
        "goals": [
          "rozlíšiť vzorce pre objem a povrch rôznych telies",
          "rozložiť zložené teleso na jednoduché časti",
          "riešiť úlohy s dutinou a rotáciou"
        ]
      },
      {
        "id": "tabulka",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Prehľad: valec, kužeľ, ihlan, hranol",
        "html": "<div class=\"table-wrap\"><table class=\"truth\"><thead><tr><th>teleso</th><th>objem</th><th>povrch</th><th>pomôcka</th></tr></thead><tbody><tr><td>hranol</td><td>Sp · v</td><td>2Sp + o·v</td><td>o je obvod podstavy</td></tr><tr><td>valec</td><td>πr²v</td><td>2πr(r + v)</td><td>plášť 2πrv</td></tr><tr><td>kužeľ</td><td>⅓πr²v</td><td>πr² + πrs</td><td>s² = r² + v²</td></tr><tr><td>ihlan</td><td>⅓Sp·v</td><td>Sp + Spl</td><td>vₛ² = v² + (a/2)²</td></tr></tbody></table></div><p>Kužeľ a ihlan majú vždy tretinu objemu zodpovedajúceho valca alebo hranola.</p>"
      },
      {
        "id": "zlozene",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Zložené telesá",
        "html": "<p>Zložené teleso rozdelíme na jednoduché časti. <strong>Objem</strong> sa sčíta (alebo odčíta pri dutine). <strong>Povrch</strong> nie je vždy súčet: plochy, kde sa telesá dotýkajú, do povrchu nepatria.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Valec (r = 3, v = 5) s kužeľom na vrchu (rovnaká podstava, v = 4, s = 5): V = 45π + 12π = 57π. Povrch: dolná podstava 9π + plášť valca 30π + plášť kužeľa 15π = 54π (horná podstava valca sa neráta).</p></div>"
      },
      {
        "id": "dutina",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Teleso s dutinou a odrezané časti",
        "html": "<p>Pri otvore alebo dutine objem odčítame. Do povrchu však pribudne plocha steny dutiny.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Kváder 10 × 6 × 4 s valcovým otvorom (r = 2) cez celú výšku 4: V = 240 − 16π. Povrch: pôvodný 248 − 2 · 4π (dve diery v podstavách) + plášť otvoru 2π · 2 · 4 = 16π, spolu 248 + 8π.</p></div>"
      },
      {
        "id": "rotacia",
        "type": "explain",
        "phase": "NOVÝ POJEM / PRAVIDLO",
        "title": "Rotačné telesá z trojuholníka a obdĺžnika",
        "html": "<p>Rotáciou obdĺžnika okolo strany vzniká valec, rotáciou pravouhlého trojuholníka okolo odvesny kužeľ. Rotačné teleso má os rotácie, na nej leží výška.</p><div class=\"example\"><span class=\"mini-label\">PRÍKLAD</span><p>Obdĺžnik 3 × 5 okolo strany 5: r = 3, v = 5, V = 45π. Okolo strany 3: r = 5, v = 3, V = 75π.</p></div>"
      },
      {
        "id": "n-1",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Kužeľ a valec",
        "prompt": "Kužeľ má rovnakú podstavu a výšku ako valec s objemom 90π cm³. Aký je objem kužeľa v násobkoch π?",
        "validate": "exact",
        "answer": 30,
        "success": "Tretina z 90π.",
        "hint": "Kužeľ je tretina valca.",
        "reveal": "Správny výsledok je 30. Tretina z 90π."
      },
      {
        "id": "n-2",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Zložené teleso",
        "prompt": "Teleso: valec r = 3, v = 5 a na ňom kužeľ r = 3, v = 4. Celkový objem je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 57,
        "success": "45π + 12π = 57π.",
        "hint": "Objemy sčítaj.",
        "reveal": "Správny výsledok je 57. 45π + 12π = 57π."
      },
      {
        "id": "n-3",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Dutina",
        "prompt": "Z kvádra 10 × 6 × 4 cm vyvŕtame valcový otvor r = 2 cm cez celú výšku 4 cm. Objem zvyšku je (240 − k · π) cm³. Koľko je k?",
        "validate": "exact",
        "answer": 16,
        "success": "Valec má V = π · 4 · 4 = 16π.",
        "hint": "Odčítaj objem valca.",
        "reveal": "Správny výsledok je 16. Valec má V = π · 4 · 4 = 16π."
      },
      {
        "id": "q-1",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Pravidelný štvorboký ihlan má a = 8 cm, v = 3 cm. Aký je jeho objem?",
        "options": [
          "192 cm³",
          "64 cm³",
          "24 cm³"
        ],
        "answer": 1,
        "correct": "V = ⅓ · 64 · 3 = 64.",
        "hint": "Použi tretinu."
      },
      {
        "id": "n-4",
        "type": "numberInput",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "title": "Rotácia",
        "prompt": "Obdĺžnik 3 cm × 5 cm sa otáča okolo dlhšej strany. Objem vzniknutého valca je k · π cm³. Koľko je k?",
        "validate": "exact",
        "answer": 45,
        "success": "r = 3, v = 5, V = 45π.",
        "hint": "Os rotácie je strana 5, polomer je druhá strana.",
        "reveal": "Správny výsledok je 45. r = 3, v = 5, V = 45π."
      },
      {
        "id": "q-chyba",
        "type": "choice",
        "phase": "PRECVIČ",
        "skill": "stereometria",
        "question": "Žiak počíta povrch valca s kužeľom na vrchu ako súčet povrchov oboch telies. Čo je zle?",
        "options": [
          "mal sčítať objemy namiesto povrchov",
          "zabudol deliť súčet povrchov tromi",
          "dotykové plochy sa do povrchu nerátajú"
        ],
        "answer": 2,
        "correct": "Spoločná podstava sa odpočíta.",
        "hint": "Dotykové plochy nie sú vonku."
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
            "text": "Objem zloženého telesa je súčet objemov jeho častí.",
            "answer": true,
            "why": "Platí pre telesá bez prekrytia."
          },
          {
            "text": "Povrch zloženého telesa je vždy súčet povrchov častí.",
            "answer": false,
            "why": "Dotykové plochy sa odpočítajú."
          },
          {
            "text": "Pri dutine sa objem odpočíta.",
            "answer": true,
            "why": "Dutina nie je vyplnená materiálom."
          },
          {
            "text": "Valec a kužeľ s rovnakou podstavou a výškou majú rovnaký objem.",
            "answer": false,
            "why": "Kužeľ má tretinu objemu."
          },
          {
            "text": "Pri pretavení sa objem nemení.",
            "answer": true,
            "why": "Zachová sa."
          }
        ]
      },
      {
        "id": "manual",
        "type": "notebook",
        "phase": "BEZ MOBILU",
        "title": "Ceruzka má posledné slovo",
        "html": "<p><span class=\"mini-label\">ÚLOHA</span><br>Vyrieš samostatne: Zložené teleso tvorí kváder 6 × 6 × 3 cm a na ňom pravidelný štvorboký ihlan s rovnakou podstavou a výškou 4 cm. Vypočítaj objem a povrch.</p>",
        "model": "<strong>KONTROLA:</strong> V = 108 + ⅓ · 36 · 4 = 156 cm³. vₛ = 5, S = 36 + 72 + 60 = 168 cm²."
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
            "text": "Valec s r = 3 cm a v = 5 cm a kužeľ s rovnakou podstavou a výškou 5 cm. Porovnaj objemy.",
            "answer": "Valec 45π, kužeľ 15π. Kužeľ je tretina."
          },
          {
            "level": "zaklad",
            "text": "Hranol so štvorcovou podstavou 6 cm a výškou 9 cm a ihlan s rovnakou podstavou a výškou. Vypočítaj objemy.",
            "answer": "Hranol 324 cm³, ihlan 108 cm³."
          },
          {
            "level": "zaklad",
            "text": "Obdĺžnik 4 × 6 cm sa otáča okolo strany 6 cm. Vypočítaj objem vzniknutého valca.",
            "answer": "r = 4, v = 6, V = 96π cm³."
          },
          {
            "level": "zaklad",
            "text": "Pravouhlý trojuholník s odvesnami 3 a 4 cm sa otáča okolo odvesny 4 cm. Vypočítaj objem a povrch kužeľa.",
            "answer": "r = 3, v = 4, s = 5. V = 12π cm³, S = 24π cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Teleso: valec r = 3, v = 5 a na ňom kužeľ r = 3, v = 4 (s = 5). Vypočítaj V a povrch.",
            "answer": "V = 45π + 12π = 57π cm³. S = 9π + 30π + 15π = 54π cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Kváder 10 × 6 × 4 cm s valcovým otvorom r = 2 cm (cez výšku 4 cm). Vypočítaj V a povrch.",
            "answer": "V = 240 − 16π ≈ 189,7 cm³. S = 248 + 8π ≈ 273,1 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Kváder 6 × 6 × 3 cm s ihlanom (v = 4 cm) na hornej stene. Vypočítaj V a povrch.",
            "answer": "V = 156 cm³. vₛ = √(16 + 9) = 5. S = 36 (spodok) + 72 (steny kvádra) + 60 (plášť ihlana) = 168 cm²."
          },
          {
            "level": "rozsirenie",
            "text": "Nádrž tvaru valca (r = 1 m, v = 2 m) sa napĺňa tak, že priteká 100 l za minútu. Za aký čas sa naplní?",
            "answer": "V = 2π m³ ≈ 6283 l. Čas ≈ 62,8 min."
          },
          {
            "level": "bonus",
            "text": "Obdĺžnik 3 × 5 otáčame raz okolo kratšej a raz okolo dlhšej strany. Porovnaj objemy a povrchy.",
            "answer": "Okolo 3: r = 5, v = 3, V = 75π, S = 2π · 5 · 8 = 80π. Okolo 5: r = 3, v = 5, V = 45π, S = 2π · 3 · 8 = 48π."
          },
          {
            "level": "bonus",
            "text": "Dva zhodné kužele s r = 3 cm a v = 4 cm sú spojené podstavami (dvojkužeľ). Vypočítaj V a povrch.",
            "answer": "V = 2 · 12π = 24π cm³. S = 2 · π · 3 · 5 = 30π cm² (podstavy sa neráta)."
          },
          {
            "level": "bonus",
            "text": "Pravouhlý trojuholník s odvesnami 6 a 8 cm sa otáča okolo prepony. Vzniknutý dvojkužeľ: r = 4,8 (výška k prepone), výška spolu = 10. Vypočítaj objem.",
            "answer": "V = ⅓π · 4,8² · 10 = 76,8π ≈ 241,3 cm³."
          },
          {
            "level": "bonus",
            "text": "Medený drôt (valec) r = 1 mm, dĺžka 100 m sa pretaví na kocku. Aká je hrana kocky (π = 3,14)?",
            "answer": "V = 3,14 · 0,01 · 10 000 = 314 cm³. Hrana ≈ 6,8 cm."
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
        "space": 3,
        "text": "Valec má V = 60π cm³. Aký je objem kužeľa s rovnakou podstavou a výškou?",
        "answer": "20π cm³."
      },
      {
        "id": "w2",
        "level": "zaklad",
        "space": 4,
        "text": "Pravidelný štvorboký ihlan a = 6, v = 4. Hranol má rovnakú podstavu a výšku. Vypočítaj objemy oboch.",
        "answer": "Ihlan 48, hranol 144."
      },
      {
        "id": "w3",
        "level": "zaklad",
        "space": 3,
        "text": "Obdĺžnik 2 × 5 sa otáča okolo strany 5. Vypočítaj V.",
        "answer": "V = π · 4 · 5 = 20π."
      },
      {
        "id": "w4",
        "level": "rozsirenie",
        "space": 6,
        "text": "Zmrzlinový kornút (kužeľ r = 3 cm, v = 8 cm) je naplnený zmrzlinou a navrchu je ešte valcová čapica zmrzliny r = 3 cm a v = 2 cm. Vypočítaj celkový objem.",
        "answer": "V = ⅓π · 9 · 8 + π · 9 · 2 = 24π + 18π = 42π ≈ 131,9 cm³."
      },
      {
        "id": "w5",
        "level": "rozsirenie",
        "space": 6,
        "text": "Teleso: kváder 6 × 6 × 3 s ihlanom na hornej stene (v = 4). Vypočítaj objem a hmotnosť pri hustote 2,5 g/cm³.",
        "answer": "V = 108 + 48 = 156 cm³. m = 390 g."
      },
      {
        "id": "w6",
        "level": "rozsirenie",
        "space": 6,
        "text": "Valcový sud r = 0,3 m, v = 1 m je z dreva s hrúbkou steny zanedbateľnou. Vypočítaj plochu dreva (plášť a dno, bez veka) a objem v litroch (π = 3,14).",
        "answer": "Plášť 2 · 3,14 · 0,3 · 1 = 1,884 m², dno 3,14 · 0,09 = 0,2826 m². Spolu 2,1666 ≈ 2,17 m². V = 0,2826 m³ = 282,6 l."
      },
      {
        "id": "w7",
        "level": "rozsirenie",
        "space": 6,
        "text": "Pravouhlý trojuholník s odvesnami 5 a 12 sa otáča okolo odvesny 12. Vypočítaj V a S.",
        "answer": "r = 5, v = 12, s = 13. V = 100π, S = 25π + 65π = 90π."
      },
      {
        "id": "w8",
        "level": "rozsirenie",
        "space": 6,
        "text": "Z kocky s hranou 12 cm odrežeme jeden roh ihlanom (rovina cez tri susedné vrcholy). Aký % objemu kocky sa odreže?",
        "answer": "Ihlan: ⅓ · 72 · 12 = 288. Kocka 1 728. Podiel 1/6 ≈ 16,7 %."
      },
      {
        "id": "w9",
        "level": "rozsirenie",
        "space": 6,
        "text": "Hranol 10 × 10 × 5 má dutinu valca r = 3 cm cez celú výšku. Vypočítaj V a povrch zvyšku.",
        "answer": "V = 500 − 45π ≈ 358,6 cm³. S = 2(100 − 9π) + 4 · 10 · 5 + 2π · 3 · 5 = 400 + 12π ≈ 437,7 cm²."
      },
      {
        "id": "w10",
        "level": "rozsirenie",
        "space": 6,
        "text": "Kovový valec r = 1 cm, v = 10 cm sa pretaví na kocku. Aká je hrana kocky (π = 3,14, na 0,1 cm)?",
        "answer": "V = 31,4 cm³, hrana ∛31,4 ≈ 3,2 cm."
      },
      {
        "id": "w11",
        "level": "bonus",
        "space": 7,
        "text": "Pravouhlý trojuholník s odvesnami 6 a 8 sa otáča okolo prepony. Vypočítaj objem a povrch vzniknutého telesa (dvojkužeľ, r = výška k prepone).",
        "answer": "Prepona 10, r = 6 · 8 : 10 = 4,8. V = ⅓π · 4,8² · 10 = 76,8π ≈ 241,3 cm³. Povrch π · 4,8 · (6 + 8) = 67,2π ≈ 211,1 cm²."
      },
      {
        "id": "w12",
        "level": "bonus",
        "space": 7,
        "text": "Obdĺžnik so stranami a, b sa otáča okolo strany b. Kedy má vzniknutý valec V = S (číselne)? Pre a = 4 nájdi b.",
        "answer": "πa²b = 2πa(a + b), ab = 2(a + b), pre a = 4: 4b = 8 + 2b, b = 4. Valec r = 4, v = 4: V = 64π, S = 64π."
      },
      {
        "id": "w13",
        "level": "bonus",
        "space": 7,
        "text": "Kužeľ je vpísaný do valca (rovnaká podstava a výška). Aký podiel objemu valca je kužeľ a aký podiel povrchu?",
        "answer": "Objem 1/3. Povrch: valec 2πr(r + v), kužeľ πr(r + s). Pre r = 3, v = 4: 42π a 24π, podiel 4/7 ≈ 57 %."
      },
      {
        "id": "w14",
        "level": "bonus",
        "space": 7,
        "text": "Kvapalina o objeme 1 liter sa naleje do kužeľovej nádoby s r = 5 cm a v = 12 cm. Pretečie? Aký je objem nádoby?",
        "answer": "V = 100π ≈ 314 cm³. 1 l = 1 000 cm³, pretečie ≈ 686 cm³."
      },
      {
        "id": "w15",
        "level": "bonus",
        "space": 7,
        "text": "Dve nádoby: valec r = 4 cm, v = 9 cm a kužeľ r = 6 cm, v = 12 cm. Ktorá má väčší objem a o koľko?",
        "answer": "Valec 144π, kužeľ 144π. Majú rovnaký objem."
      },
      {
        "id": "w16",
        "level": "bonus",
        "space": 7,
        "text": "Vyrobil si krabicu tvaru kvádra 20 × 20 × 30 cm. Do nej vložíš valec s priemerom 20 cm a výškou 30 cm. Koľko cm³ zostane voľných?",
        "answer": "12 000 − π · 100 · 30 = 12 000 − 3 000π ≈ 2575 cm³."
      }
    ]
  }
});
