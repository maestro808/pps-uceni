window.STUDY_MODULES = window.STUDY_MODULES || [];

// 1. MULTIPLEX, AGREGACE, FUP, QoS
window.STUDY_MODULES.push({
  id: 'multiplex',
  order: 1,
  badge: 'Okruhy 1–2',
  title: 'Multiplexy (TDM, FDM, CDM), Agregace, FUP a QoS',
  shortTitle: '1. Multiplexy, FUP, QoS',
  subtitle: 'Jak se dělí přenosové médium (čas, frekvence, kód), FDD vs. TDD, výpočet agregace, FUP a záruky QoS.',
  learnHtml: `
    <div class="card">
      <h2>🔀 1. Přístupové metody a multiplexy</h2>
      <p class="lead">Multiplex umožňuje přenášet po jednom médiu (kabelu nebo vzduchu) více komunikací současně. Koncovka <strong>-A (Access)</strong> u FDMA, TDMA, CDMA znamená <em>vícenásobný přístup</em> pomocí daného multiplexu.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Metoda</th><th>Princip</th><th>Jak si to představit</th><th>Kde se používá</th></tr></thead>
          <tbody>
            <tr><td><strong>FDM / FDMA</strong><br/><em>Frequency Division</em></td><td>Pásmo je rozděleno na <strong>odlišné frekvenční kanály</strong>.</td><td>Rádiové stanice – každá vysílá na své frekvenci.</td><td>GSM (124/374 RK po 200 kHz), DSL, CATV</td></tr>
            <tr><td><strong>TDM / TDMA</strong><br/><em>Time Division</em></td><td>Časový úsek je rozdělen na pravidelně se opakující <strong>stejně dlouhé časové sloty (TS)</strong>.</td><td>Střídání u jednoho mikrofonu – každý má přesně 1 vteřinu.</td><td>GSM (8 TS v rámci), ISDN</td></tr>
            <tr><td><strong>CDM / CDMA</strong><br/><em>Code Division</em></td><td><strong>Vícenásobný přístup pomocí kódového dělení:</strong> všichni vysílají <strong>ve stejný čas na stejné frekvenci</strong>, každé koncové zařízení má přidělen <strong>jiný kódový klíč</strong>.</td><td>Lidé v místnosti mluví současně různými jazyky.</td><td>UMTS / WCDMA, CDMA2000 <em>(NE v GSM!)</em></td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>💡 Podmínka pro CDM/CDMA:</strong> Aby základová stanice dokázala signály od více mobilů rozkódovat, musí mít všechny signály na základové stanici <strong>přibližně stejnou intenzitu</strong> (jinak by bližší mobil „překřičel“ vzdálenější – tzv. near-far efekt).
      </div>
      <h3>Duplexní přenos: FDD vs. TDD</h3>
      <ul>
        <li><strong>FDD (Frequency Division Duplex):</strong> Příjem (DL) a vysílání (UL) běží současně na <strong>odlišných frekvencích</strong> (např. GSM 900 MHz má odstup 45 MHz: UL 890–915 MHz, DL 935–960 MHz).</li>
        <li><strong>TDD (Time Division Duplex):</strong> Vysílání a příjem běží na <strong>stejné frekvenci</strong> a střídají se v čase.</li>
      </ul>
      <h3>Modulace (počet bitů v jednom okamžiku)</h3>
      <ul>
        <li><strong>GMSK:</strong> přenese <strong>1 bit</strong> v daném okamžiku (GSM hovory, GPRS).</li>
        <li><strong>8-PSK:</strong> 8 fázových stavů (2³ = 8) → přenese <strong>3 bity</strong> v daném okamžiku (EDGE).</li>
      </ul>
    </div>

    <div class="card">
      <h2>📊 2. Agregace, FUP a QoS</h2>
      <ul>
        <li><strong>Agregace (overbooking):</strong> Poměr mezi <strong>očekávanou skutečnou zátěží</strong> (kapacitou linky providera) a <strong>součtem teoretických maximálních zátěží</strong> všech připojených účastníků. Zapisuje se jako poměr <strong>1 : X</strong> (kde X ≥ 1).
          <br/><em>Výpočet:</em> <code>X = (počet účastníků × rychlost 1 účastníka) / odchozí linka providera</code>.
          <br/><em>Příklad 1:</em> 4 účastníci × 2 Mb/s = 8 Mb/s celkem; provider má 4 Mb/s → 8 / 4 = 2 → agregace <strong>1:2</strong>.
          <br/><em>Příklad 2:</em> 20 účastníků × 2 Gb/s = 40 Gb/s; provider má 2 Gb/s → 40 / 2 = 20 → agregace <strong>1:20</strong>.
          <br/><em>Příklad 3:</em> 10 účastníků × 1 Gb/s = 10 Gb/s; provider má 1 Gb/s → agregace <strong>1:10</strong> <em>(když má linka providera stejnou kapacitu jako 1 účastník, platí zkrátka 1 : počet účastníků)</em>.
        </li>
        <li><strong>FUP (Fair Use Policy):</strong> <strong>Omezení rychlosti přenosu dat</strong> (nebo jiné restrikce) po překročení stanoveného datového limitu do konce období (týden, měsíc).</li>
        <li><strong>QoS (Quality of Service):</strong> Garantuje 3 věci:
          <ol>
            <li><strong>Dostupnou přenosovou kapacitu</strong></li>
            <li><strong>Maximální přenosové zpoždění (latenci)</strong></li>
            <li><strong>Rozptyl přenosového zpoždění (jitter)</strong> – klíčový pro živý hlas a video!</li>
          </ol>
          V hlavičce 3. vrstvy OSI (IP) využívá položku <strong>ToS (Type of Service)</strong> u směrovačů a L3/L4 přepínačů.
        </li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Multiplexy & Duplex',
      items: [
        { label: 'TDM / FDM / CDM', value: 'Čas (stejné sloty) / Frekvence / Kód (jiný klíč)' },
        { label: 'CDMA znamená', value: 'Vícenásobný přístup pomocí kódového dělení' },
        { label: 'Podmínka pro CDMA', value: 'Přibližně stejná intenzita signálu všech mobilů na BTS' },
        { label: 'GSM multiplex & rámec', value: 'FDM + TDM (NE CDM!) · 8 TS v 1 rámci' },
        { label: 'FDD vs. TDD', value: 'Různé frekvence / Střídání v čase' },
        { label: 'GMSK / 8-PSK', value: '1 bit / 3 bity v okamžiku' }
      ]
    },
    {
      title: 'Agregace, FUP, QoS',
      items: [
        { label: 'Definice agregace', value: 'Očekávaná skutečná zátěž : součet max. zátěží (1:X)' },
        { label: 'Vzorec agregace 1:X', value: 'X = (N × rychlost) / linka ISP' },
        { label: 'FUP', value: 'Omezení rychlosti po limitu do konce období' },
        { label: 'QoS garantuje', value: 'Kapacitu + max. zpoždění + rozptyl (jitter)' },
        { label: 'QoS v IP hlavičce', value: 'Pole ToS (3. vrstva OSI)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Multiplex', front: 'Jaký je rozdíl mezi FDD a TDD?', answer: 'FDD vysílá a přijímá na různých frekvencích; TDD na stejné frekvenci se střídáním v čase.', note: 'GSM 900 MHz používá FDD s odstupem 45 MHz.' },
    { tag: 'Agregace', front: 'Provider má 4 účastníky po 2 Mb/s a sám má linku 4 Mb/s. Jaká je agregace?', answer: '1:2', note: 'Součet = 4 × 2 = 8 Mb/s. Poměr 4 : 8 = 1 : 2.' },
    { tag: 'FUP', front: 'Co přesně je FUP (Fair Use Policy)?', answer: 'Omezení rychlosti přenosu dat po překročení datového limitu do konce období.', note: 'Neomezuje konkrétní servery ani denní dobu.' },
    { tag: 'QoS', front: 'Které 3 parametry garantuje QoS?', answer: 'Dostupnou kapacitu, maximální zpoždění (latenci) a rozptyl zpoždění (jitter).', note: 'Využívá pole ToS na L3.' },
    { tag: 'Modulace', front: 'Kolik bitů v jednom okamžiku přenese GMSK a kolik 8-PSK?', answer: 'GMSK = 1 bit, 8-PSK = 3 bity.', note: '2³ = 8 fázových stavů.' }
  ]
});

// 3. CATV A ETHERNET PŘES 230 V (PLC)
window.STUDY_MODULES.push({
  id: 'catv-plc',
  order: 3,
  badge: 'Okruhy 5 & 9',
  title: 'CATV (kabelovka) & Ethernet přes rozvody 230 V',
  shortTitle: '3. CATV & Rozvody 230 V',
  subtitle: 'Kabelový internet po koaxiálu (DOCSIS/CableDSL) a rozšiřování LAN po silových rozvodech 230 V (Powerline).',
  learnHtml: `
    <div class="card">
      <h2>📺 1. CATV (Community Access Television)</h2>
      <p class="lead">Trvalé připojení k internetu přes rozvody kabelové televize – tedy po <strong>koaxiálním kabelu</strong> (impedance <strong>75 Ω</strong>, šroubovací <strong>F-konektor</strong>).</p>
      <ul>
        <li><strong>Co potřebuješ doma:</strong> <strong>kabelový modem</strong> + <strong>upravenou účastnickou TV zásuvku</strong> (dvoj- nebo trojzásuvka: data, TV, rádio – má <strong>vestavěný splitter</strong>!).</li>
        <li><strong>Kde se oddělují signály pro PC a TV:</strong> Přímo <strong>v účastnické zásuvce</strong> (ne v externím splitteru jako u ADSL!).</li>
        <li><strong>Propojení kabelového modemu s PC:</strong> <strong>Ethernet</strong> nebo <strong>USB</strong> (případně Wi-Fi).</li>
        <li><strong>Rychlost v ČR (DL):</strong> Řádově <strong>stovky Mb/s</strong> (u Vodafonu dnes až 1000–2000 Mb/s DL, 50 Mb/s UL).</li>
      </ul>
    </div>

    <div class="card">
      <h2>⚡ 2. Ethernet přes rozvody 230 V (Powerline / PLC)</h2>
      <p class="lead"><strong>Pozor:</strong> Nejde o metodu připojení do Internetu od providera, ale o <strong>rozšíření lokální ethernetové sítě</strong> tam, kde nelze natáhnout UTP kabel ani použít Wi-Fi (tlusté zdi).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Parametr</th><th>Hodnota (přímo do testu)</th></tr></thead>
          <tbody>
            <tr><td><strong>Vrstvy modelu OSI</strong></td><td><strong>1. a 2. vrstva</strong> (fyzická a linková)</td></tr>
            <tr><td><strong>Přístupová metoda</strong></td><td><strong>CSMA/CA</strong> (stejná jako u Wi-Fi)</td></tr>
            <tr><td><strong>Frekvenční pásmo a nosné</strong></td><td><strong>84 nosných</strong> v pásmu <strong>4,3 – 20,9 MHz</strong></td></tr>
            <tr><td><strong>Maximální vzdálenost</strong></td><td><strong>200 m</strong> (prakticky až 300 m) – řádově <strong>stovky metrů</strong></td></tr>
            <tr><td><strong>Maximální rychlost (DL)</strong></td><td>Až <strong>1200 Mb/s</strong> (1,2 Gb/s) – řádově <strong>tisíce Mb/s</strong></td></tr>
            <tr><td><strong>Šifrování</strong></td><td>Přenos je <strong>vždy šifrovaný</strong>! Dříve <strong>56bit DES</strong>, dnes <strong>128bit AES</strong></td></tr>
            <tr><td><strong>Podporované síťové protokoly</strong></td><td>Protože pracuje na L1/L2, je nezávislý na L3 → podporuje <strong>TCP/IP, IPX/SPX i NetBEUI</strong></td></tr>
            <tr><td><strong>Připojení adaptéru k PC</strong></td><td><strong>Ethernet</strong> nebo <strong>USB</strong></td></tr>
            <tr><td><strong>Překážky signálu</strong></td><td>Signál nemusí projít přes <strong>transformátor (trafo)</strong> ani přes <strong>elektroměr</strong> (mezi různými fázemi je nutno použít <strong>signálový bočník</strong>).</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Typy adaptérů do zásuvky 230 V:</strong> Ethernet adaptér (1 port), Switch (4 ethernet porty), USB adaptér.</p>
    </div>
  `,
  cheatGroups: [
    {
      title: 'CATV',
      items: [
        { label: 'Médium & konektor', value: 'Koaxiál 75 Ω, F-konektor' },
        { label: 'Výbava pro CATV', value: 'Kabelový modem + upravená TV zásuvka' },
        { label: 'Oddělení TV a PC', value: 'V účastnické zásuvce (vestavěný splitter)' },
        { label: 'Modem ↔ PC', value: 'Ethernet, USB' },
        { label: 'Max. DL v ČR', value: 'Stovky Mb/s (až 1–2 Gb/s)' }
      ]
    },
    {
      title: 'Ethernet přes 230 V',
      items: [
        { label: 'Vrstvy OSI', value: '1. a 2. vrstva' },
        { label: 'Přístupová metoda', value: 'CSMA/CA' },
        { label: 'Nosné & pásmo', value: '84 nosných · 4,3 – 20,9 MHz' },
        { label: 'Max. rychlost DL', value: '1200 Mb/s (řádově tisíce Mb/s)' },
        { label: 'Dosah', value: '200–300 m (řádově stovky metrů)' },
        { label: 'Šifrování', value: 'Vždy šifrovaný (56b DES → 128b AES)' },
        { label: 'Adaptér ↔ PC', value: 'Ethernet, USB' },
        { label: 'Podporované protokoly', value: 'TCP/IP, IPX/SPX, NetBEUI' },
        { label: 'Nemusí projít přes', value: 'Transformátor (trafo), elektroměr (bočník)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'CATV', front: 'Kde se u CATV oddělují signály pro TV a PC?', answer: 'V účastnické (upravené televizní) zásuvce s vestavěným splitterem.', note: 'Na rozdíl od ADSL, kde je externí splitter.' },
    { tag: '230 V', front: 'Jakou přístupovou metodu a které vrstvy OSI používá Ethernet přes 230 V?', answer: 'CSMA/CA, 1. a 2. vrstva OSI.', note: 'Používá 84 nosných v pásmu 4,3–20,9 MHz.' },
    { tag: '230 V', front: 'Proč signál 230 V neprojde mezi různými fázemi a jak se to řeší?', answer: 'Neprojde přes trafo / rozdílné fáze → použije se signálový bočník (vazební člen).', note: 'Dosah je 200 m (prakticky až 300 m).' },
    { tag: '230 V', front: 'Jaké šifrování používá Ethernet přes 230 V?', answer: 'Dříve 56bit DES, dnes 128bit AES.', note: 'Chrání data před sousedy na stejném rozvodu.' }
  ]
});

// 5. LTE A 5G
window.STUDY_MODULES.push({
  id: 'lte-5g',
  order: 5,
  badge: 'Okruh 7',
  title: 'LTE (4G) a 5G',
  shortTitle: '5. LTE a 5G',
  subtitle: 'OFDMA / SC-FDMA, LTE-Advanced, VoLTE, standardizace 3GPP, 8 podmínek 5G a čeští operátoři.',
  learnHtml: `
    <div class="card">
      <h2>📶 1. LTE (Long Term Evolution – 4G)</h2>
      <p class="lead">Trvalé mobilní připojení <strong>4. generace</strong> (striktně dle ITU až od <strong>LTE-Advanced</strong>). Přístupová metoda: pro stahování <strong>DL: OFDMA</strong>, pro odesílání <strong>UL: SC-FDMA</strong> (šetří baterii mobilu).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Verze</th><th>Generace</th><th>Teoretické max. DL / UL</th><th>Latence</th></tr></thead>
          <tbody>
            <tr><td><strong>LTE</strong> (základní)</td><td>3,9G / 4G</td><td><strong>300 Mb/s DL</strong> (MIMO 4×4) / <strong>170 Mb/s UL</strong></td><td>do <strong>30 ms</strong></td></tr>
            <tr><td><strong>LTE-Advanced</strong></td><td><strong>4G</strong></td><td>až <strong>3 Gb/s (3000 Mb/s – řádově tisíce Mb/s)</strong> DL / 1 Gb/s UL</td><td><strong>10 ms</strong></td></tr>
            <tr><td><strong>LTE-Advanced Pro / pre-5G</strong></td><td><strong>4,5G</strong> (4 ½)</td><td><strong>&gt; 3 Gb/s DL</strong> (32 agregací nosných)</td><td><strong>2 ms</strong></td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Jen data:</strong> Klasické hovory a SMS běží datově přes <strong>VoLTE (Voice over LTE)</strong>.</li>
        <li><strong>Architektura sítě LTE:</strong> Základové stanice se jmenují <strong>eNodeB</strong> a čistě paketové jádro sítě se označuje <strong>EPC (Evolved Packet Core)</strong> – klíčový poznávací znak na obrázku v testu!</li>
        <li><strong>Frekvenční pásma v ČR:</strong> 800, 900, 1800, 2100, 2600 MHz.</li>
        <li><strong>Maximální dosah:</strong> Řádově <strong>jednotky km</strong> – konkrétně <strong>3,2 km</strong> (900 MHz), jen <strong>1,4 km</strong> (2600 MHz).</li>
        <li><strong>Spolupráce s ostatními sítěmi:</strong> LTE je připraveno spolupracovat se sítěmi <strong>UMTS, GPRS/EDGE (GSM), WiMax a Wi-Fi</strong> (příp. CDMA2000) – handover podle <strong>3GPP</strong>.</li>
      </ul>
      <div class="diagram-box">
        <img class="learn-img" src="images/lte_epc_schema.svg" alt="Architektura sítě LTE s jádrem EPC" loading="lazy" />
        <div class="diagram-caption">Poznávací znak architektury <strong>LTE</strong> na obrázku: základové stanice <strong>eNodeB</strong> a čistě paketové jádro <strong>EPC (Evolved Packet Core)</strong>.</div>
      </div>
    </div>

    <div class="card">
      <h2>⚡ 2. 5G (Fifth Generation) & Operátoři v ČR</h2>
      <p>5G je <strong>5. generace</strong> mobilních sítí (<strong>HW a SW nadstavba na sítě LTE</strong>), standardizována v roce <strong>2018</strong> asociací <strong>3GPP</strong> (3rd Generation Partnership Project). Přenáší <strong>jen data</strong>. Aukce frekvencí v ČR (2020): pásma <strong>700 MHz, 3,4 a 3,6 GHz</strong>.</p>
      <ul>
        <li>Teoretická rychlost až <strong>20 Gb/s DL</strong> (řádově <strong>desítky Gb/s</strong>), latence <strong>1 ms</strong>.</li>
      </ul>
      <div class="callout tip">
        <strong>8 podmínek 5G sítě (často v testu!):</strong>
        1) reálná rychlost <strong>1–10 Gb/s</strong> · 2) odezva <strong>1 ms</strong> · 3) <strong>1000×</strong> větší kapacita na BTS · 4) <strong>10–100×</strong> více zařízení · 5) dostupnost <strong>99,999 %</strong> · 6) <strong>100%</strong> pokrytí · 7) <strong>90%</strong> snížení spotřeby vysílačů · 8) až <strong>10 let</strong> výdrže baterie IoT senzorů.
      </div>
      <h3>Datové sítě mobilních operátorů v ČR</h3>
      <ul>
        <li><strong>T-Mobile, O2, Vodafone:</strong> <strong>GPRS/EDGE (GSM), LTE, 5G</strong></li>
        <li><strong>Nordic Telecom (bývalý U:fon):</strong> <strong>LTE, 5G</strong> (nemá GSM/GPRS!)</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'LTE (4G)',
      items: [
        { label: 'Generace & architektura', value: '4. generace · eNodeB + EPC (Evolved Packet Core)' },
        { label: 'Přístup DL / UL', value: 'DL: OFDMA · UL: SC-FDMA' },
        { label: 'LTE max. DL / UL / latence', value: '300 / 170 Mb/s · do 30 ms' },
        { label: 'LTE-Advanced max. DL / lat.', value: '3 Gb/s (tisíce Mb/s) · 10 ms' },
        { label: 'LTE-Adv. Pro (4,5G)', value: '> 3 Gb/s · 2 ms' },
        { label: 'Hlas v LTE', value: 'VoLTE (Voice over LTE)' },
        { label: 'Dosah LTE', value: 'Jednotky km (3,2 km / 1,4 km)' },
        { label: 'Spolupráce LTE s', value: 'UMTS, GPRS/EDGE, WiMax, Wi-Fi' }
      ]
    },
    {
      title: '5G & Operátoři',
      items: [
        { label: '5G je', value: 'HW a SW nadstavba na sítě LTE' },
        { label: 'Max. DL / latence 5G', value: '20 Gb/s (desítky Gb/s) / 1 ms' },
        { label: 'Standardizace', value: '3GPP (dokončena 2018)' },
        { label: 'Pásma 5G v ČR (2020)', value: '700 MHz, 3,4 a 3,6 GHz' },
        { label: 'Dostupnost 5G', value: '99,999 %' },
        { label: 'O2, T-Mobile, Vodafone', value: 'GPRS/EDGE (GSM), LTE, 5G' },
        { label: 'Nordic Telecom nabízí', value: 'LTE, 5G' }
      ]
    }
  ],
  flashcards: [
    { tag: 'LTE', front: 'Jakou přístupovou metodu používá LTE pro DL a jakou pro UL?', answer: 'DL: OFDMA, UL: SC-FDMA', note: 'SC-FDMA má nižší špičkový výkon a šetří baterii telefonu.' },
    { tag: '5G', front: 'Jaká je teoretická rychlost a latence 5G a kdo ho standardizoval?', answer: 'Až 20 Gb/s DL, latence 1 ms, standardizace 3GPP (2018).', note: 'Aukce v ČR 2020: 700 MHz, 3,4 a 3,6 GHz.' },
    { tag: 'Operátoři', front: 'Jaké typy připojení nabízí Nordic Telecom (bývalý U:fon)?', answer: 'LTE a 5G', note: 'O2, T-Mobile a Vodafone mají navíc GPRS/EDGE.' }
  ]
});

// 6. DOPLŇKOVÉ SÍTĚ: UMTS, WIMAX, DIAL-UP, ISDN, CDMA
window.STUDY_MODULES.push({
  id: 'umts-wimax-isdn',
  order: 6,
  badge: 'Doplňkové okruhy',
  title: 'UMTS (3G), CDMA2000, WiMax, Dial-up a ISDN',
  shortTitle: '6. UMTS, WiMax, ISDN',
  subtitle: 'Starší a doplňkové přístupové technologie, které se stále hojně objevují v testových otázkách.',
  learnHtml: `
    <div class="card">
      <h2>📡 1. UMTS (3G) a CDMA2000</h2>
      <p class="lead"><strong>UMTS</strong> je <strong>3. generace (3G)</strong> mobilních sítí vyvinutá především <strong>k rychlým datovým přenosům</strong>. Používá přístupovou metodu <strong>WCDMA</strong>, multiplexy <strong>FDM + CDM</strong> a modulace <strong>QPSK / 16-QAM / 64-QAM</strong>. Přenáší protokol <strong>TCP/IP</strong>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>GSM blok</th><th>Ekvivalent v UMTS</th><th>Význam</th></tr></thead>
          <tbody>
            <tr><td><strong>Rádiová přístupová síť</strong></td><td><strong>UTRAN</strong></td><td>UMTS Terrestrial Radio Access Network</td></tr>
            <tr><td><strong>BSS</strong></td><td><strong>RNS</strong></td><td>Radio Network Subsystem (zcela nahrazuje GSM BSS!)</td></tr>
            <tr><td><strong>BTS</strong></td><td><strong>Node B</strong></td><td>Základová stanice</td></tr>
            <tr><td><strong>BSC</strong></td><td><strong>RNC</strong></td><td>Řídicí stanice základových stanic (Radio Network Controller)</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Přechod z GSM na UMTS:</strong> Část <strong>BSS</strong> musí být <strong>zcela nahrazena</strong> (za RNS / UTRAN). Stávající části GSM – <strong>NSS, OSS, SGSN a GGSN</strong> – se po úpravě nadále využívají!</li>
        <li><strong>Šířka kanálu a pásmo:</strong> V ČR v pásmu <strong>2100 MHz</strong>; šířka jednoho RK je <strong>5 MHz</strong>, což je přesně <strong>25× více</strong> než u GSM (5 MHz / 200 kHz = 25).</li>
        <li><strong>Duplexní metody WCDMA (FDD a TDD):</strong>
          <ul>
            <li><strong>FDD:</strong> vysílání a příjem na <strong>odlišných frekvencích (párové pásmo)</strong> – v současné době používají operátoři v ČR.</li>
            <li><strong>TDD:</strong> střídavě vysílání a příjem na <strong>stejné frekvenci (nepárové pásmo)</strong> – v testu se historicky ptá: <em>kterou duplexní metodu používá T-Mobile u sítě UMTS → <strong>TDD</strong></em>!</li>
          </ul>
        </li>
        <li><strong>Operátoři v ČR:</strong> UMTS podporovali všichni tři velcí operátoři – <strong>O2, Vodafone, T-Mobile</strong>. Jako první umožnil v UMTS přenášet kromě dat i hlas, obraz a video operátor <strong>O2 (tehdy Eurotel)</strong>.</li>
        <li><strong>Nadstavby UMTS:</strong> <strong>HSDPA (3 ½ G)</strong> u O2 – DL řádově <strong>desítky Mb/s</strong> (14,4 Mb/s); <strong>HSUPA (3 ¾ G)</strong> u O2 – rychlejší UL; <strong>HSPA+</strong> (nejrychlejší UMTS) – teoreticky řádově <strong>stovky Mb/s</strong> (42–168 Mb/s).</li>
        <li><strong>Dosah a rychlost pohybu UMTS:</strong> Max. dosah základové stanice Node B je <strong>30 km</strong> (řádově <strong>desítky km</strong>). Max. rychlost pohybu terminálu: <strong>120 km/h</strong> (u novější otázky „rychlost pohybující se stanice u UMTS“ se uvádí <strong>220 km/h</strong>).</li>
        <li><strong>CDMA2000:</strong> V ČR nabízeli <strong>Telefónica O2</strong> a <strong>U:fon (MobilKom)</strong>. Revize A = <strong>jednotky Mb/s</strong> (3,1 Mb/s), Revize B = <strong>desítky Mb/s</strong> (až 14,7 Mb/s). Dosah základové stanice: <strong>desítky kilometrů</strong>.</li>
      </ul>
    </div>

    <div class="card">
      <h2>🌐 2. WiMax (IEEE 802.16)</h2>
      <ul>
        <li>Standardizován doporučením <strong>IEEE 802.16</strong>, řadí se ke <strong>4. generaci</strong> mobilních sítí. V ČR se používá v <strong>licencovaném pásmu (3,5 GHz)</strong>.</li>
        <li><strong>Kanály a rychlost:</strong> Maximální šířka jednoho RK je <strong>20 MHz</strong>; rádiové kanály lze <strong>slučovat i rozdělovat</strong>. Rychlost na jeden 20 MHz kanál je řádově <strong>desítky Mb/s</strong> (~75 Mb/s). Agregovaná kapacita <strong>375 Mb/s</strong> je realizována pomocí <strong>5</strong> kanálů po 20 MHz (5 × 75 = 375).</li>
        <li><strong>Dosah a viditelnost:</strong> <strong>Ne všechny verze vyžadují přímou viditelnost</strong> (novější pracují i v NLOS!).
          <ul>
            <li>V <strong>otevřeném terénu</strong> (LOS): až <strong>50 km</strong> (řádově <strong>desítky kilometrů</strong>).</li>
            <li>V <strong>husté zástavbě</strong> (NLOS): řádově <strong>kilometry</strong> – střed intervalu je <strong>4 km</strong> (cca 2–6 km).</li>
          </ul>
        </li>
        <li><strong>Mobilita:</strong> Navržen do maximální rychlosti pohybujícího se zařízení <strong>150 km/h</strong>.</li>
      </ul>
    </div>

    <div class="card">
      <h2>☎️ 3. Dial-up (analogová linka) a ISDN</h2>
      <ul>
        <li><strong>Dial-up (vytáčené připojení po analogové pevné lince s analogovým modemem):</strong> Max. rychlost pro DL <strong>56 kb/s</strong> (V.90/V.92). V témže okamžiku lze <strong>buď jen telefonovat, nebo jen přenášet data</strong> (nikdy obojí najednou!). Běžné typy modemů pro PC: <strong>interní PCI, externí COM, externí USB, PCMCIA</strong>.</li>
        <li><strong>ISDN (Integrated Services Digital Network):</strong> Plně digitální pevná linka, která je <strong>tarifikována impulsy</strong> a využívá <strong>S/T sběrnici</strong>. Dva typy přípojek:
          <ul>
            <li><strong>BRI / BRA (základní):</strong> <strong>2× B-kanál</strong> (každý <strong>64 kb/s</strong> pro hlas/data) + <strong>1× D-kanál</strong> (<strong>16 kb/s</strong> signalizace) → celkem 128 kb/s.</li>
            <li><strong>PRI / PRA (primární):</strong> <strong>30× B-kanál</strong> (64 kb/s) + <strong>1× D-kanál</strong> (<strong>64 kb/s</strong>) → celkem 2 Mb/s (pro firmy). <em>(Pozor na test: D-kanál má tedy rychlosti <strong>16 i 64 kb/s</strong>!)</em></li>
          </ul>
        </li>
        <li><strong>Současný provoz u ISDN (na rozdíl od Dial-up):</strong> V témže okamžiku lze <strong>přenášet data do Internetu a zároveň telefonovat</strong>, nebo <strong>pouze telefonovat</strong>, nebo <strong>pouze přenášet data do Internetu</strong>.</li>
        <li><strong>Hardware pro ISDN a S/T sběrnice:</strong> Pro připojení PC potřebuješ <strong>telefonní linku + ukončovací zařízení NT-1 + ISDN modem</strong>. Přímo na <strong>S/T sběrnici</strong> lze připojit <strong>ISDN modem</strong> a <strong>ISDN telefon</strong> (pro klasický analogový telefon je potřeba TA adaptér).</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'UMTS (3G) & CDMA2000',
      items: [
        { label: 'Generace & účel', value: '3. generace · rychlé datové přenosy (TCP/IP)' },
        { label: 'Přístup, multiplex, modulace', value: 'WCDMA · FDM + CDM · QPSK / 16-QAM / 64-QAM' },
        { label: 'GSM → UMTS bloky', value: 'Síť: UTRAN · BSS→RNS · BTS→Node B · BSC→RNC' },
        { label: 'Implementace do GSM', value: 'BSS nahradit · NSS, OSS, SGSN, GGSN zůstanou' },
        { label: 'Pásmo & šířka RK', value: '2100 MHz · 5 MHz (= 25× širší než GSM)' },
        { label: 'FDD vs. TDD', value: 'FDD párové (v ČR dnes) · TDD nepárové (T-Mobile)' },
        { label: 'Dosah & rychlost pohybu', value: '30 km (desítky km) · 120 km/h (stanice 220 km/h)' },
        { label: '3,5G / 3,75G / HSPA+', value: 'HSDPA (desítky) / HSUPA / HSPA+ (stovky Mb/s)' },
        { label: 'Operátoři UMTS', value: 'O2 (1. hlas+video), Vodafone, T-Mobile' },
        { label: 'CDMA2000 v ČR & dosah', value: 'Telefónica O2, U:fon · dosah desítky km' },
        { label: 'CDMA Rev. A / Rev. B', value: 'Jednotky Mb/s / Desítky Mb/s' }
      ]
    },
    {
      title: 'WiMax, Dial-up & ISDN',
      items: [
        { label: 'WiMax standard, gen., pásmo', value: 'IEEE 802.16 · 4G · ČR licencované (3,5 GHz)' },
        { label: 'WiMax RK & agregace', value: 'Max. 20 MHz · slučovat i rozdělovat · 375 Mb/s = 5×20 MHz' },
        { label: 'WiMax 1×20 MHz & rychlost', value: 'Desítky Mb/s (~75) · pohyb do 150 km/h' },
        { label: 'WiMax dosah (LOS / NLOS)', value: 'Otevř. 50 km (desítky) / Zástavba 4 km (km) · ne vždy LOS' },
        { label: 'Dial-up rychlost & modemy', value: '56 kb/s (hlas NEBO data) · PCI, COM, USB, PCMCIA' },
        { label: 'ISDN tarifikace & sběrnice', value: 'Impulsy · S/T sběrnice (ISDN modem, ISDN telefon)' },
        { label: 'ISDN BRA / PRA kanály', value: 'BRA: 2B + 1D (16 kb/s) · PRA: 30B + 1D (64 kb/s) · B = 64 kb/s' },
        { label: 'ISDN připojení PC', value: 'Tel. linka + NT-1 + ISDN modem (data + hlas současně)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'UMTS', front: 'Jak se v UMTS jmenují ekvivalenty GSM bloků BSS, BTS a BSC?', answer: 'BSS → UTRAN, BTS → Node B, BSC → RNC', note: 'Často zkoušené zkratky!' },
    { tag: 'ISDN', front: 'Co potřebuješ k připojení přes ISDN a kolik kanálů má základní přípojka?', answer: 'NT-1 + ISDN modem (příp. TA adaptér); základní přípojka má 2B (64 kb/s) + 1D (16 kb/s).', note: 'Díky 2 B-kanálům lze současně telefonovat i přenášet data (nebo 2 hovory).' },
    { tag: 'WiMax', front: 'Pomocí kolika 20 MHz kanálů je realizována kapacita 375 Mb/s u WiMaxu?', answer: '5 kanálů (5 × 75 Mb/s = 375 Mb/s).', note: 'Kanály u WiMaxu lze slučovat i rozdělovat.' },
    { tag: 'Analog', front: 'Lze u klasické analogové telefonní linky (Dial-up) současně volat a přenášet data?', answer: 'Ne – buď jen telefonovat, nebo jen přenášet data.', note: 'Současný provoz umí až ISDN nebo ADSL.' }
  ]
});
