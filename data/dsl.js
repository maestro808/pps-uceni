window.STUDY_MODULES = window.STUDY_MODULES || [];

window.STUDY_MODULES.push({
  id: 'dsl',
  order: 2,
  badge: 'Okruh 3',
  title: 'DSL (ADSL, SDSL, VDSL2)',
  shortTitle: '2. DSL (ADSL / VDSL2)',
  subtitle: 'Trvalé připojení po telefonní lince, frekvenční pásma, splitter, DSLAM a generace DSL.',
  learnHtml: `
    <div class="card">
      <h2>💡 Jak si DSL představit (hlavní myšlenka)</h2>
      <p class="lead">
        <strong>DSL (Digital Subscriber Line)</strong> je trvalé připojení k internetu po klasické metalické telefonní lince.
        Trik je v tom, že lidský hlas (analogový telefon) využívá jen <strong>velmi nízké frekvence</strong>, zatímco nad nimi zůstává po drátě spousta nevyužitého místa pro digitální data.
      </p>
      <p>
        Díky tomu můžeš <strong>současně nepřerušovaně surfovat po internetu i telefonovat</strong> – hlas a data si vůbec nepřekážejí, protože každé běží v jiném frekvenčním pásmu (princip <strong>FDM</strong>).
      </p>

      <div class="diagram-box">
        <svg viewBox="0 0 760 155" width="100%" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Frekvenční pásma telefonní linky">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
            </marker>
          </defs>
          <!-- Axes -->
          <line x1="30" y1="120" x2="730" y2="120" stroke="currentColor" stroke-width="2" marker-end="url(#arrow)"/>
          <text x="685" y="142" fill="currentColor" font-size="12" font-weight="600">Frekvence →</text>

          <!-- PSTN -->
          <rect x="45" y="55" width="95" height="64" rx="8" fill="#4c6ef5" opacity="0.22" stroke="#4c6ef5" stroke-width="2"/>
          <text x="92" y="83" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">PSTN</text>
          <text x="92" y="102" text-anchor="middle" fill="currentColor" font-size="11">300 Hz – 3,4 kHz</text>
          <text x="92" y="139" text-anchor="middle" fill="currentColor" font-size="11">Analogový hlas</text>

          <!-- ISDN -->
          <rect x="158" y="55" width="115" height="64" rx="8" fill="#7950f2" opacity="0.22" stroke="#7950f2" stroke-width="2"/>
          <text x="215" y="83" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">ISDN</text>
          <text x="215" y="102" text-anchor="middle" fill="currentColor" font-size="11">do ~120 kHz</text>
          <text x="215" y="139" text-anchor="middle" fill="currentColor" font-size="11">Digitální linka</text>

          <!-- DSL UL -->
          <rect x="296" y="45" width="150" height="74" rx="8" fill="#f59f00" opacity="0.24" stroke="#f59f00" stroke-width="2"/>
          <text x="371" y="78" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">DSL Uplink (UL)</text>
          <text x="371" y="98" text-anchor="middle" fill="currentColor" font-size="11">od uživatele (užší)</text>

          <!-- DSL DL -->
          <rect x="466" y="30" width="235" height="89" rx="8" fill="#12b886" opacity="0.24" stroke="#12b886" stroke-width="2"/>
          <text x="583" y="72" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">DSL Downlink (DL)</text>
          <text x="583" y="93" text-anchor="middle" fill="currentColor" font-size="11">k uživateli (nejširší pásmo → nejrychlejší)</text>
        </svg>
        <div class="diagram-caption">Pořadí od nejnižších frekvencí po nejvyšší (často zkoušené!): <strong>PSTN → ISDN → DSL UL → DSL DL</strong></div>
      </div>
    </div>

    <div class="card">
      <h2>🔌 Co potřebuješ doma a jak vypadá cesta signálu</h2>
      <p>Pro připojení PC a telefonu přes ADSL potřebuješ doma <strong>dvě klíčové věci</strong>:</p>
      <ul>
        <li><strong>Splitter</strong> – jednoduchá krabička (frekvenční výhybka), která na vstupu linky <strong>oddělí</strong> nízkofrekvenční telefonní hovor (PSTN: <code>300 Hz – 3,4 kHz</code>) od vysokofrekvenčních digitálních dat DSL.</li>
        <li><strong>DSL modem</strong> – komunikuje s ústřednou, konkrétně se zařízením <strong>DSLAM</strong> (<em>DSL Access Multiplexer</em>) nebo bližším předsunutým <strong>rDSLAM</strong> (<em>remote DSLAM</em>). Dnes má modem na výstupu typicky 4portový Ethernet switch + router + Wi-Fi AP.</li>
      </ul>

      <div class="callout tip">
        <strong>💡 Fyzikální pravidlo vzdálenosti:</strong> Čím <strong>vyšší přenosovou rychlost</strong> u DSL chceš (vyšší frekvence na měděném drátu), tím víc signál po cestě slábne → <strong>maximální vzdálenost od DSLAMu se zkracuje</strong>!
        <br/>• Základní ADSL: <strong>kilometry</strong> (prakticky až ~3,5–5 km, ale jen jednotky Mb/s)
        <br/>• VDSL2 35b (Super VDSL): až <strong>500 Mb/s</strong>, ale jen do cca <strong>300 metrů</strong> od DSLAM/rDSLAM (navíc s bondingem = spojením 2 linek).
      </div>
    </div>

    <div class="card">
      <h2>📊 Přehled generací a variant DSL</h2>
      <p>Novější verze ADSL typicky výrazně zvyšují rychlost hlavně u <strong>Downlinku (DL)</strong> – stahování k uživateli.</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Varianta</th>
              <th>Typ přenosu</th>
              <th>Max. DL rychlost</th>
              <th>Řádově v Mb/s</th>
              <th>Poznámka ke zkoušce</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>ADSL</strong> (základní)</td>
              <td>Asymetrický (DL &gt; UL)</td>
              <td>~8 Mb/s</td>
              <td><strong>Jednotky</strong></td>
              <td>Vzdálenost od DSLAM: <strong>kilometry</strong></td>
            </tr>
            <tr>
              <td><strong>ADSL2+</strong> (ADSL+)</td>
              <td>Asymetrický</td>
              <td>~24 Mb/s</td>
              <td><strong>Desítky</strong></td>
              <td>Vyšší DL než základní ADSL</td>
            </tr>
            <tr>
              <td><strong>ADSL2++</strong> (ADSL++)</td>
              <td>Asymetrický</td>
              <td><strong>40 Mb/s</strong></td>
              <td><strong>Desítky</strong></td>
              <td>Číslo <strong>40</strong> je přímá testová otázka!</td>
            </tr>
            <tr>
              <td><strong>SDSL / SHDSL</strong></td>
              <td>Symetrický (DL = UL)</td>
              <td>stejný DL i UL</td>
              <td>Jednotky–desítky</td>
              <td>Pro firemní zákazníky</td>
            </tr>
            <tr>
              <td><strong>VDSL / VDSL2</strong></td>
              <td><strong>Asymetrický i symetrický</strong></td>
              <td>100 – 500 Mb/s (35b + bonding)</td>
              <td><strong>Stovky</strong></td>
              <td>Využívá FDD; pásma 12 / 18 / 30 MHz</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><strong>Seřazení od nejnižší po nejvyšší teoretickou rychlost DL:</strong><br/>
      <code>ADSL &lt; ADSL+ &lt; ADSL++ &lt; VDSL &lt; VDSL2</code></p>

      <div class="callout warn">
        <strong>⚠️ Pozor na dvě chytákové otázky ze starých testů:</strong>
        <br/>1) <strong>ISDN + ADSL na jedné lince současně:</strong> Jde to <strong>jen u některých verzí ADSL</strong> (konkrétně u variant s podporou Annex B / ADSL over ISDN – v obrázkových otázkách z testů jsou správně označeny <strong>ADSL, ADSL2+, ADSL2++</strong>). Ve starých podkladech byla u jedné otázky omylem zaškrtnuta odpověď „u všech verzí“, ale správně je <em>jen u některých</em>.
        <br/>2) <strong>Typ přenosu u VDSL/VDSL2:</strong> V přednáškách (slide 20) je výslovně napsáno: <em>„Je možný asymetrický i symetrický přenos.“</em> (Starý test měl chybně „pouze asymetrický“.)
      </div>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Klíčové zkratky',
      items: [
        { label: 'DSL', value: 'Digital Subscriber Line' },
        { label: 'ADSL / SDSL', value: 'Asymmetric / Symmetric DSL' },
        { label: 'VDSL', value: 'Very High Speed DSL' },
        { label: 'DSLAM', value: 'DSL Access Multiplexer (v ústředně)' },
        { label: 'rDSLAM', value: 'remote DSLAM (předsunutý blíž k lidem)' },
        { label: 'PSTN', value: 'Analogová pevná linka (300 Hz – 3,4 kHz)' }
      ]
    },
    {
      title: 'Rychlosti & vzdálenosti',
      items: [
        { label: 'ADSL (základní) DL řádově', value: 'Jednotky Mb/s' },
        { label: 'ADSL2++ max. DL přesně', value: '40 Mb/s' },
        { label: 'ADSL2++ DL řádově', value: 'Desítky Mb/s' },
        { label: 'VDSL2 DL řádově', value: 'Stovky Mb/s (až 500 Mb/s)' },
        { label: 'Vzdálenost základní ADSL', value: 'Kilometry (až ~3,5 km)' },
        { label: 'Vzdálenost VDSL2 35b (500 Mb/s)', value: 'Do 300 m (s bondingem)' }
      ]
    },
    {
      title: 'Pořadí a principy',
      items: [
        { label: 'Rychlost DL (od nejnižší)', value: 'ADSL → ADSL+ → ADSL++ → VDSL → VDSL2' },
        { label: 'Frekvence (od nejnižší)', value: 'PSTN → ISDN → DSL UL → DSL DL' },
        { label: 'Výbava doma pro ADSL', value: 'DSL modem + splitter' },
        { label: 'Hlas + data u ADSL', value: 'Současně a nepřerušovaně' },
        { label: 'ISDN + ADSL současně', value: 'Jen některé verze: ADSL, ADSL2+, ADSL2++' },
        { label: 'Typ přenosu VDSL/VDSL2', value: 'Asymetrický i symetrický' },
        { label: 'Vyšší rychlost DSL ⇒ vzdálenost', value: 'Zkracuje se' },
        { label: 'Novější ADSL zvyšují hlavně', value: 'Downlink (DL)' }
      ]
    }
  ],
  flashcards: [
    {
      tag: 'Princip',
      front: 'Proč jde u ADSL současně telefonovat i přenášet data?',
      answer: 'Hlas a data používají oddělená frekvenční pásma.',
      note: 'Hlas (PSTN) běží na 300 Hz – 3,4 kHz, data DSL na mnohem vyšších frekvencích. Odděluje je splitter.'
    },
    {
      tag: 'Hardware',
      front: 'Jaká 2 zařízení potřebuješ doma k připojení PC a telefonu přes ADSL?',
      answer: 'DSL modem a splitter',
      note: 'Pozor: NT-1 a TA adaptér patří k ISDN, ne k ADSL.'
    },
    {
      tag: 'Frekvence',
      front: 'Seřaď od nejnižších po nejvyšší frekvence na telefonní lince: DSL DL, ISDN, PSTN, DSL UL.',
      answer: 'PSTN → ISDN → DSL UL → DSL DL',
      note: 'Čím vyšší rychlost (DL), tím vyšší a širší frekvenční pásmo.'
    },
    {
      tag: 'Rychlosti',
      front: 'Jaká je maximální přenosová rychlost ADSL2++ pro DL (přesné číslo v Mb/s)?',
      answer: '40 Mb/s (řádově desítky Mb/s)',
      note: 'Základní ADSL = jednotky Mb/s, ADSL2++ = desítky (40 Mb/s), VDSL2 = stovky Mb/s.'
    },
    {
      tag: 'Rychlosti',
      front: 'Seřaď varianty DSL od nejnižší po nejvyšší teoretickou rychlost DL.',
      answer: 'ADSL → ADSL+ → ADSL++ → VDSL → VDSL2',
      note: 'ADSL (jednotky) → ADSL+/++ (desítky) → VDSL/VDSL2 (stovky Mb/s).'
    },
    {
      tag: 'VDSL2',
      front: 'Jaký typ přenosu je možný u VDSL / VDSL2?',
      answer: 'Asymetrický i symetrický',
      note: 'Na rozdíl od ADSL (jen asymetrické) umí VDSL/VDSL2 oba směry jak symetricky, tak asymetricky.'
    },
    {
      tag: 'Fyzika',
      front: 'Co se děje s maximální vzdáleností od DSLAMu, když zvyšujeme rychlost DSL?',
      answer: 'Vzdálenost se zkracuje.',
      note: 'Základní ADSL dosáhne kilometry (~3,5 km), VDSL2 35b (500 Mb/s) jen do ~300 m.'
    },
    {
      tag: 'ISDN + ADSL',
      front: 'Lze provozovat na jedné telefonní lince ISDN i ADSL současně?',
      answer: 'Ano, ale jen u některých verzí ADSL (ADSL, ADSL2+, ADSL2++ v příslušném Annexu).',
      note: 'Vyžaduje variantu ADSL over ISDN (Annex B), která posouvá DSL pásmo nad pásmo ISDN.'
    }
  ],
  questions: [
    {
      id: 'dsl-1',
      origNum: '16 / 242',
      subtopic: 'Princip ADSL',
      type: 'single',
      question: 'Je možné u ADSL připojení v témže okamžiku nepřerušovaně přenášet data a zároveň telefonovat?',
      options: [
        'Pouze přenášet data do internetu',
        'Ano, nepřerušovaně přenášet data do internetu a zároveň telefonovat',
        'Telefonovat i přenášet data jen střídavě pomocí TDM',
        'Pouze telefonovat'
      ],
      correct: [1],
      hint: 'Vzpomeň si na obrázek frekvenčních pásem – leží PSTN (hlas) a DSL (data) na stejné frekvenci, nebo vedle sebe?',
      explanation: 'Ano! Analogový telefon (PSTN) používá jen 300 Hz – 3,4 kHz, zatímco DSL běží na vyšších frekvencích. Díky frekvenčnímu oddělení (splitter) fungují oba přenosy současně a bez přerušení.'
    },
    {
      id: 'dsl-2',
      origNum: '17',
      subtopic: 'Hardware',
      type: 'multi',
      question: 'Pro připojení PC a telefonu u ADSL potřebujeme:',
      options: [
        'DSL modem',
        'Splitter',
        'ISDN modem',
        'Ukončovací zařízení NT-1',
        'TA adaptér'
      ],
      correct: [0, 1],
      hint: 'Jedna věc oddělí hlas od dat, druhá věc data přeloží pro počítač/router. NT-1 a TA patří k ISDN.',
      explanation: 'Splitter oddělí analogový hovor od digitálních dat DSL a DSL modem komunikuje s DSLAMem v ústředně. Zařízení NT-1 a TA adaptér se používají u ISDN.'
    },
    {
      id: 'dsl-3',
      origNum: '337',
      subtopic: 'Frekvenční pásma',
      type: 'single',
      question: 'Seřaďte metody připojení na telefonní lince dle použitých frekvencí od nejnižších k nejvyšším:',
      options: [
        'DSL DL, DSL UL, ISDN',
        'ISDN, DSL UL, DSL DL',
        'ISDN, DSL DL, DSL UL',
        'DSL UL, ISDN, DSL DL'
      ],
      correct: [1],
      hint: 'Nejnižší je analogový hlas (PSTN), hned nad ním digitální telefon (ISDN), a data DSL jsou nejvýš – přičemž stahování (DL) potřebuje nejširší a nejvyšší pásmo.',
      explanation: 'Správné pořadí od nejnižších frekvencí po nejvyšší je: PSTN → ISDN → DSL uplink (UL) → DSL downlink (DL).'
    },
    {
      id: 'dsl-4',
      origNum: '14',
      subtopic: 'Generace DSL',
      type: 'single',
      question: 'Které seřazení variant DSL od nejnižší po nejvyšší teoretickou hodnotu DL je správné (zleva doprava)?',
      options: [
        'VDSL2, VDSL, ADSL++, ADSL+, ADSL',
        'ADSL, ADSL+, ADSL++, VDSL, VDSL2',
        'VDSL, VDSL2, ADSL, ADSL+, ADSL++'
      ],
      correct: [1],
      hint: 'Začínáme starším ADSL a končíme nejnovějším Very High Speed DSL (VDSL2).',
      explanation: 'Historický i rychlostní vývoj jde jasně od ADSL (jednotky Mb/s) → ADSL+ → ADSL++ (40 Mb/s) → VDSL → VDSL2 (stovky Mb/s).'
    },
    {
      id: 'dsl-5',
      origNum: '22',
      subtopic: 'Rychlosti',
      type: 'single',
      question: 'Jaká je maximální přenosová rychlost základní verze ADSL pro DL řádově v Mb/s?',
      options: ['Jednotky', 'Desítky', 'Stovky', 'Tisíce'],
      correct: [0],
      hint: 'Základní ADSL dosahuje přibližně 8 Mb/s.',
      explanation: 'Základní ADSL má max. rychlost stahování okolo 8 Mb/s, tedy řádově jednotky Mb/s.'
    },
    {
      id: 'dsl-6',
      origNum: '15',
      subtopic: 'Rychlosti',
      type: 'input',
      question: 'Jaká je maximální přenosová rychlost ADSL2++ pro DL v Mb/s? (celé číslo)',
      accepted: ['40'],
      displayAnswer: '40 Mb/s',
      hint: 'Je to kulaté číslo z řádu desítek – zhruba polovina 80, nebo 5× víc než základní 8 Mb/s ADSL.',
      explanation: 'ADSL2++ dosahuje teoretického maxima 40 Mb/s pro downlink (řádově tedy desítky Mb/s).'
    },
    {
      id: 'dsl-7',
      origNum: '21',
      subtopic: 'Rychlosti',
      type: 'single',
      question: 'Jaká je maximální přenosová rychlost ADSL2++ pro DL řádově v Mb/s?',
      options: ['Jednotky', 'Desítky', 'Stovky', 'Tisíce'],
      correct: [1],
      hint: 'Maximum ADSL2++ je 40 Mb/s.',
      explanation: '40 Mb/s spadá do řádu desítek Mb/s.'
    },
    {
      id: 'dsl-8',
      origNum: '13 / 20',
      subtopic: 'Rychlosti',
      type: 'single',
      question: 'Jaká je řádově maximální přenosová rychlost DL u VDSL2 v Mb/s?',
      options: ['Jednotky', 'Desítky', 'Stovky', 'Tisíce'],
      correct: [2],
      hint: 'VDSL2 35b (Super VDSL) dosahuje až 500 Mb/s.',
      explanation: 'VDSL2 nabízí rychlosti v řádu stovek Mb/s (u VDSL2 35b s bondingem u O2 až 500 Mb/s DL).'
    },
    {
      id: 'dsl-9',
      origNum: '25',
      subtopic: 'Generace DSL',
      type: 'single',
      question: 'U novějších verzí ADSL je typicky výrazně zvyšována rychlost:',
      options: ['u DL (downlinku)', 'u UL (uplinku)', 'stejně u DL i UL'],
      correct: [0],
      hint: 'Písmeno A v ADSL znamená Asymmetric – uživatelé mnohem víc stahují než nahrávají.',
      explanation: 'ADSL je asymetrické, proto se u novějších generací (ADSL → ADSL2+ → ADSL2++) zvyšuje především rychlost stahování (DL).'
    },
    {
      id: 'dsl-10',
      origNum: '19',
      subtopic: 'VDSL / VDSL2',
      type: 'single',
      question: 'Jaký typ přenosu je možný u VDSL / VDSL2?',
      options: [
        'Pouze symetrický',
        'Asymetrický i symetrický',
        'Pouze asymetrický'
      ],
      correct: [1],
      hint: 'VDSL je flexibilnější než ADSL – pamatuj na poznámku z přednášky (slide 20).',
      explanation: 'VDSL i VDSL2 podporují jak asymetrický, tak symetrický přenos (výslovně uvedeno v přednášce na slidu 20). Pozor: ve starším testovém souboru byla u této otázky chybně označena možnost „pouze asymetrický“.'
    },
    {
      id: 'dsl-11',
      origNum: '23',
      subtopic: 'Vzdálenost',
      type: 'single',
      question: 'Jaká je řádově maximální vzdálenost ADSL přípojky od ústředny s DSLAM u základní verze ADSL?',
      options: ['Desítky metrů', 'Stovky metrů', 'Kilometry', 'Desítky kilometrů'],
      correct: [2],
      hint: 'Z přednášky: prakticky až 3,5 km (teoreticky až ~5 km).',
      explanation: 'Základní ADSL dosáhne od DSLAMu v řádu kilometrů (prakticky cca do 3,5 km). Oproti tomu rychlé VDSL2 35b potřebuje být do ~300 metrů.'
    },
    {
      id: 'dsl-12',
      origNum: '513',
      subtopic: 'Vzdálenost',
      type: 'single',
      question: 'Se zvyšující se přenosovou rychlostí u technologie DSL se maximální vzdálenost od DSLAMu:',
      options: ['Zkracuje', 'Prodlužuje', 'Je stále stejná'],
      correct: [0],
      hint: 'Porovnej základní ADSL (~3,5 km) a superrychlé VDSL2 35b (~300 m).',
      explanation: 'Vyšší rychlost vyžaduje vyšší frekvence, které mají na metalickém vedení mnohem větší útlum. Maximální dosah od DSLAMu se proto zkracuje.'
    },
    {
      id: 'dsl-13',
      origNum: '18 / 335',
      subtopic: 'ISDN + ADSL',
      type: 'single',
      question: 'Je možné provozovat na jedné telefonní lince ISDN i ADSL ve stejný okamžik?',
      options: [
        'Jen u některých verzí ADSL',
        'V daný okamžik buď ISDN nebo ADSL ve všech verzích ADSL',
        'Nelze na jedné telefonní lince provozovat ISDN a ADSL',
        'U všech verzí ADSL'
      ],
      correct: [0],
      hint: 'ISDN zabírá širší nízké pásmo než běžný analogový telefon (PSTN), takže to neumí úplně každá verze ADSL.',
      explanation: 'Souběžný provoz s ISDN podporují jen některé verze ADSL (tzv. ADSL over ISDN / Annex B), které posouvají začátek DSL pásma nad pásmo ISDN.'
    },
    {
      id: 'dsl-14',
      origNum: '24 / 290',
      subtopic: 'ISDN + ADSL',
      type: 'multi',
      question: 'Které verze ADSL mohou být provozovány současně s jiným typem digitálního přenosu dat (ISDN) na jedné telefonní lince?',
      options: ['ADSL', 'ADSL2+', 'ADSL2++', 'SDSL'],
      correct: [0, 1, 2],
      hint: 'Jde o všechny 3 hlavní generace ADSL.',
      explanation: 'V příslušné variantě (Annex B) mohou být současně s ISDN provozovány ADSL, ADSL2+ i ADSL2++.'
    }
  ]
});
