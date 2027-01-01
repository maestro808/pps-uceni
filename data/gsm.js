window.STUDY_MODULES = window.STUDY_MODULES || [];

window.STUDY_MODULES.push({
  id: 'gsm',
  order: 4,
  badge: 'Okruh 6',
  title: 'GSM, GPRS a EDGE',
  shortTitle: '4. GSM / GPRS / EDGE',
  subtitle: 'Pásma, FDM + TDM, rámce a hierarchie, kanály, architektura sítě, datové přenosy a typy burstů.',
  learnHtml: `
    <div class="card">
      <h2>📱 1. Základy GSM, generace a pásma</h2>
      <p class="lead">
        <strong>GSM (Global System for Mobile Communication)</strong> je klasická <strong>2. generace (2G)</strong> mobilních sítí, kterou vyvíjí organizace <strong>ETSI</strong>.
        V ČR dnes síť GSM běží s nadstavbou EDGE, tedy ve fázi <strong>2 ¾ (2,75G)</strong>.
      </p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Oblast / Pásmo</th>
              <th>Počet RK (rádiových kanálů)</th>
              <th>Max. výkon mobilu</th>
              <th>Max. dosah BTS</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Evropa: 900 MHz</strong></td>
              <td><strong>124</strong> duplexních RK</td>
              <td><strong>2 W</strong> (řádově <strong>jednotky W</strong>)</td>
              <td>až <strong>35 km</strong></td>
            </tr>
            <tr>
              <td><strong>Evropa: 1800 MHz</strong></td>
              <td><strong>374</strong> duplexních RK</td>
              <td><strong>1 W</strong> <em>(staré testy: 0,8 W / řádově 1 W)</em></td>
              <td>až <strong>8 km</strong></td>
            </tr>
            <tr>
              <td><strong>Amerika: 850 a 1900 MHz</strong></td>
              <td>—</td>
              <td>—</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li>Šířka jednoho rádiového kanálu (RK): <strong>200 kHz</strong>.</li>
        <li>Duplexní režim je <strong>FDD</strong> (vysílání a příjem na různých frekvencích, u 900 MHz odstup <strong>45 MHz</strong>: UL 890–915 MHz, DL 935–960 MHz).</li>
        <li>Maximální rychlost pohybující se GSM/GPRS/EDGE stanice: <strong>250 km/h</strong> (proto to zvládne i rychlovlak).</li>
        <li>Plánování buněk: mezi dvěma BTS se stejnou frekvencí musí být alespoň <strong>2</strong> BTS s jinou frekvencí (aby se nerušily).</li>
      </ul>
    </div>

    <div class="card">
      <h2>⏱️ 2. Jak GSM dělí prostor: FDM + TDM a rámce</h2>
      <p>
        GSM kombinuje <strong>dva multiplexy</strong>: <strong>FDM</strong> (rozdělí pásmo na rádiové kanály po 200 kHz) a <strong>TDM</strong> (každý RK rozdělí v čase na <strong>8 time slotů – TS0 až TS7</strong>).
        <em>(Pozor: CDM používá až 3G/UMTS, ne GSM!)</em>
      </p>

      <div class="diagram-box">
        <svg viewBox="0 0 760 175" width="100%" height="175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GSM TDMA rámec a 8 time slotů">
          <text x="20" y="24" fill="currentColor" font-size="13" font-weight="700">1 TDMA rámec = 8 TS = 4,615 ms (1 TS = 0,577 ms = 1 Burst)</text>
          <!-- 8 time slots -->
          <rect x="20" y="38" width="84" height="58" rx="6" fill="#fa5252" opacity="0.25" stroke="#fa5252" stroke-width="2"/>
          <text x="62" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 0</text>
          <text x="62" y="83" text-anchor="middle" fill="currentColor" font-size="10">Signalizace (C0)</text>

          <rect x="110" y="38" width="84" height="58" rx="6" fill="#4c6ef5" opacity="0.2" stroke="#4c6ef5" stroke-width="2"/>
          <text x="152" y="72" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 1</text>

          <rect x="200" y="38" width="84" height="58" rx="6" fill="#4c6ef5" opacity="0.2" stroke="#4c6ef5" stroke-width="2"/>
          <text x="242" y="72" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 2</text>

          <rect x="290" y="38" width="84" height="58" rx="6" fill="#4c6ef5" opacity="0.2" stroke="#4c6ef5" stroke-width="2"/>
          <text x="332" y="72" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 3</text>

          <rect x="380" y="38" width="84" height="58" rx="6" fill="#12b886" opacity="0.24" stroke="#12b886" stroke-width="2"/>
          <text x="422" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 4</text>
          <text x="422" y="83" text-anchor="middle" fill="currentColor" font-size="10">odstup 3 TS</text>

          <rect x="470" y="38" width="84" height="58" rx="6" fill="#4c6ef5" opacity="0.2" stroke="#4c6ef5" stroke-width="2"/>
          <text x="512" y="72" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 5</text>

          <rect x="560" y="38" width="84" height="58" rx="6" fill="#4c6ef5" opacity="0.2" stroke="#4c6ef5" stroke-width="2"/>
          <text x="602" y="72" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 6</text>

          <rect x="650" y="38" width="84" height="58" rx="6" fill="#4c6ef5" opacity="0.2" stroke="#4c6ef5" stroke-width="2"/>
          <text x="692" y="72" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">TS 7</text>

          <!-- Hierarchy bar -->
          <rect x="20" y="114" width="714" height="48" rx="8" fill="currentColor" opacity="0.06"/>
          <text x="377" y="135" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">
            Hierarchie rámců (zapamatuj si zrcadlovou dvojici 26 ↔ 51!):
          </text>
          <text x="377" y="153" text-anchor="middle" fill="currentColor" font-size="12">
            Provozní: 26 TDMA = 1 multirámec, 51 multirámců = 1 superrámec  |  Signalizační: 51 TDMA = 1 multirámec, 26 multirámců = 1 superrámec  |  2048 superrámců = 1 hyperrámec
          </text>
        </svg>
      </div>

      <ul>
        <li><strong>Fyzický kanál</strong> je jednoznačně určen 2 parametry: <strong>číslem RK</strong> + <strong>pořadovým číslem TS</strong>.</li>
        <li><strong>Full Rate (FR)</strong> = <strong>8 hovorů</strong> na 1 RK (každý hovor má svůj TS v každém rámci). <strong>Half Rate (HR)</strong> = <strong>16 hovorů</strong> na 1 RK (dva hovory se střídají v každém druhém rámci).</li>
        <li><strong>Odstup mezi příjmem a vysíláním</strong> u mobilu jsou <strong>3 TS</strong> (mobil tak nemusí vysílat a přijímat přesně v téže milisekundě).</li>
        <li>Základní přenosová jednotka je <strong>Burst</strong> (1 burst = 1 TS). Existuje <strong>5 typů burstů</strong> (viz níže!).</li>
      </ul>
    </div>

    <div class="card">
      <h2>🏗️ 3. Logické kanály a architektura GSM</h2>
      <p><strong>Logické kanály</strong> dělíme do dvou větví:</p>
      <ul>
        <li><strong>Provozní kanály (TCH)</strong> – přenášejí hovor: <code>TCH/F</code> (Full rate) a <code>TCH/H</code> (Half rate).</li>
        <li><strong>Signalizační kanály (SC)</strong> – řízení sítě (vysílány v <code>TS0, RK C0</code>): <strong>BCCH</strong> (broadcast), <strong>CCCH</strong> (common control), <strong>DCCH</strong> (dedicated control).
          <br/>👉 <em>Testový hit:</em> SMS během probíhajícího hovoru se posílají přes pomalý signalizační kanál <strong>SACCH</strong>!</li>
      </ul>

      <div class="burst-gallery">
        <div class="burst-item">
          <div><strong>Struktura signalizačních kanálů:</strong> <strong>51 TDMA rámců</strong> v multirámci (zkratky <em>BCCH, CCCH, FCCH, SCH, SDCCH</em>).</div>
          <img class="learn-img" src="images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_3.jpg" alt="Struktura signalizačních kanálů GSM" loading="lazy" />
        </div>
        <div class="burst-item">
          <div><strong>Struktura provozního kanálu (TCH):</strong> <strong>26 TDMA rámců</strong> v multirámci (24× <em>TCH</em> + 1× <em>SACCH</em> + 1× <em>Idle</em>).</div>
          <img class="learn-img" src="images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-7_1.jpg" alt="Struktura provozního kanálu GSM" loading="lazy" />
        </div>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Část sítě GSM</th>
              <th>Co má na starosti</th>
              <th>Bloky (zkratky do testu)</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>BSS</strong> (Base Station Subsystem)</td>
              <td>Rádiová část – antény a jejich řízení</td>
              <td><strong>BTS</strong> + <strong>BSC</strong></td>
            </tr>
            <tr>
              <td><strong>NSS</strong> (Network Switching Subsystem)</td>
              <td>Ústředna, databáze SIM a ověřování</td>
              <td><strong>MSC, HLR, VLR, AuC, EiR, SMSC</strong></td>
            </tr>
            <tr>
              <td><strong>OSS</strong> (Operation Support Subsystem)</td>
              <td>Dohled, správa a administrace sítě</td>
              <td><strong>OMC, ADC, NMC</strong></td>
            </tr>
            <tr>
              <td><strong>Rozšíření pro pakety (GPRS/EDGE)</strong></td>
              <td>Připojení k internetu (přenos <strong>TCP/IP</strong>)</td>
              <td><strong>SGSN</strong> + <strong>GGSN</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p><em>Celý systém GSM se obecně skládá z:</em> <strong>celulárního systému GSM + operátorů + externích telekomunikačních sítí</strong>.</p>
    </div>

    <div class="card">
      <h2>🚀 4. Datové přenosy: CSD → HSCSD → GPRS → EDGE</h2>
      <p><strong>Priorita služeb v GSM (od nejvyšší k nejnižší):</strong> <code>hovory / CSD → HSCSD → GPRS / EDGE</code> (hlas má vždy přednost před paketovými daty!).</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Technologie</th>
              <th>Generace</th>
              <th>Max. rychlost na 1 TS</th>
              <th>Modulace</th>
              <th>Kódovací schémata</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>GSM hovory / CSD</strong></td>
              <td>2G</td>
              <td>9,6 – 14,4 kb/s</td>
              <td><strong>GMSK</strong> (1 bit/symbol)</td>
              <td>—</td>
            </tr>
            <tr>
              <td><strong>HSCSD</strong></td>
              <td>2G+</td>
              <td><strong>14,4 kb/s</strong> (třída 4/5 = 4 TS → desítky kb/s)</td>
              <td>GMSK</td>
              <td>—</td>
            </tr>
            <tr>
              <td><strong>GPRS</strong><br/><em>General Packet Radio Service</em></td>
              <td><strong>2,5G</strong></td>
              <td><strong>21,4 kb/s</strong></td>
              <td><strong>GMSK</strong></td>
              <td><strong>CS1 – CS4</strong></td>
            </tr>
            <tr>
              <td><strong>EDGE</strong></td>
              <td><strong>2,75G</strong> (2 ¾)</td>
              <td><strong>59,2 kb/s</strong></td>
              <td><strong>GMSK</strong> (MCS1–4) + <strong>8-PSK</strong> (MCS5–9, 3 bity/symbol)</td>
              <td><strong>MCS1 – MCS9</strong></td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>Multislot třídy (kolik TS může mobil spojit najednou)</h3>
      <p>Běžně používané třídy u telefonů pro EDGE jsou <strong>8, 10 a 12</strong> (v třídách 1–12 je součet max. <strong>5 TS</strong>; novější třída <strong>32</strong> umí max. <strong>6 TS</strong>):</p>
      <div class="table-wrap">
        <table>
          <thead>
            <tr><th>Třída</th><th>Max. DL</th><th>Max. UL</th><th>Max. součet (DL+UL)</th><th>Konfigurace slotů</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Třída 8</strong></td><td>4</td><td>1</td><td>5</td><td><code>4+1</code></td></tr>
            <tr><td><strong>Třída 10</strong></td><td>4</td><td>2</td><td>5</td><td><code>4+1, 3+2</code></td></tr>
            <tr><td><strong>Třída 12</strong></td><td>4</td><td>4</td><td>5</td><td><code>4+1, 3+2, 2+3, 1+4</code></td></tr>
            <tr><td><strong>Třída 32</strong></td><td>5</td><td>3</td><td>6</td><td>až 5 DL / 3 UL (max 6)</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Skupiny zařízení GPRS (A, B, C), operátoři a připojení k PC</h3>
      <ul>
        <li><strong>Skupina A (All at once):</strong> Umí přijímat hovory i SMS <strong>současně</strong> s přenosem dat GPRS.</li>
        <li><strong>Skupina B (Běžné telefony):</strong> Pokud zrovna nepřenáší data, přijme hovor/SMS; <strong>při přenosu dat je pro další komunikaci nedostupný</strong> (většina telefonů s GPRS).</li>
        <li><strong>Skupina C (Card – datové karty):</strong> Při připojení k GPRS je <strong>pro hlasové služby nedostupný</strong> (nikdo se vám nedovolá, např. PCMCIA GPRS karty).</li>
        <li><strong>Operátoři v ČR s GPRS/EDGE:</strong> <strong>T-Mobile, O2, Vodafone</strong>.</li>
        <li><strong>Rozhraní mezi mobilním telefonem a PC:</strong> <strong>USB, Bluetooth, IrDA</strong>.</li>
      </ul>
    </div>

    <div class="card">
      <h2>🧩 5. Jak poznat 5 typů burstů na obrázku</h2>
      <p>U zkoušky se objevují tyto 4 obrázky burstů. Stačí se podívat na <strong>prostředek / výrazný prvek</strong>:</p>
      <div class="burst-gallery">
        <div class="burst-item">
          <div><strong>1. Normální burst:</strong> Symetrický, uprostřed <em>Tréninková sekvence</em>, po stranách <em>SF</em> (Stealing Flags), <em>DATA</em> a <em>TB</em> (začíná na 2).</div>
          <img class="learn-img" src="images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_1.jpg" alt="Normální burst" loading="lazy" />
        </div>
        <div class="burst-item">
          <div><strong>2. Burst pro kmitočtovou korekci (FCCH):</strong> Jeden obrovský blok s nápisem <strong>Nulové bity</strong> (142 nul) – poznáš na první pohled!</div>
          <img class="learn-img" src="images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_4.png" alt="Burst pro kmitočtovou korekci" loading="lazy" />
        </div>
        <div class="burst-item">
          <div><strong>3. Synchronizační burst:</strong> Uprostřed dlouhá <strong>Rozšířená tréninková sekvence</strong> (64 bitů), kolem ní <em>Kódovaná data</em> a <em>TB</em>.</div>
          <img class="learn-img" src="images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_2.jpg" alt="Synchronizační burst" loading="lazy" />
        </div>
        <div class="burst-item">
          <div><strong>4. Přístupový burst (Access):</strong> Výrazně kratší s velkou <strong>přídavnou ochrannou dobou</strong> na konci (aby se trefil do slotu, když mobil ještě nezná svou vzdálenost od BTS).</div>
          <img class="learn-img" src="images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_3.jpg" alt="Přístupový burst" loading="lazy" />
        </div>
        <div class="burst-item">
          <div><strong>5. Prázdný burst (Dummy):</strong> Vyplňuje nevyužité sloty (nemá samostatný obrázek v testech).</div>
        </div>
      </div>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Pásma, kanály & dosah',
      items: [
        { label: 'GSM / vývoj / fáze', value: 'Global System for Mobile Comm. · ETSI · 2G (v ČR 2 ¾)' },
        { label: 'Evropa / Amerika pásma', value: '900 & 1800 MHz / 850 & 1900 MHz' },
        { label: 'Počet RK (900 / 1800 MHz)', value: '124 / 374 (šířka 1 RK = 200 kHz)' },
        { label: 'Výkon mobilu (900 / 1800)', value: '2 W (jednotky W) / 1 W' },
        { label: 'Max. rychlost stanice', value: '250 km/h (GSM, GPRS i EDGE)' },
        { label: 'BTS mezi stejnou frekvencí', value: '2' },
        { label: 'Rozhraní mobil ↔ PC', value: 'USB, Bluetooth, IrDA' }
      ]
    },
    {
      title: 'Rámce & časování',
      items: [
        { label: 'TS v 1 TDMA rámci', value: '8 TS (1 TS = 1 Burst · 5 typů burstů)' },
        { label: 'Fyzický kanál určen', value: 'Číslem RK + pořadovým číslem TS' },
        { label: 'Délka 1 TDMA rámce / 1 TS', value: '4,615 ms (4615 µs) / 0,577 ms (577 µs)' },
        { label: 'Odstup příjem ↔ vysílání', value: '3 TS' },
        { label: 'Hovorů na 1 RK (FR / HR)', value: '8 / 16 (HR v každém 2. rámci)' },
        { label: 'Provozní multi / superrámec', value: '26 TDMA / 51 multi' },
        { label: 'Signaliz. multi / superrámec', value: '51 TDMA / 26 multi' },
        { label: 'Superrámců v hyperrámci', value: '2048' }
      ]
    },
    {
      title: 'GPRS, EDGE & Multislot',
      items: [
        { label: 'GPRS (General Packet Radio S.)', value: '21,4 kb/s na 1 TS · CS1–CS4 · GMSK' },
        { label: 'EDGE', value: '59,2 kb/s na 1 TS · MCS1–MCS9 · GMSK + 8-PSK' },
        { label: 'HSCSD', value: '14,4 kb/s na 1 TS · tř. 4–5 = 4 TS (desítky kb/s)' },
        { label: 'Priorita služeb GSM', value: 'Hovory/CSD → HSCSD → GPRS/EDGE' },
        { label: 'Běžné EDGE třídy (max 5 TS)', value: '8 (4+1), 10 (4+1, 3+2), 12 (4+1, 3+2, 2+3, 1+4)' },
        { label: 'Třída 32 (DL / UL / sum)', value: '5 / 3 / 6' },
        { label: 'Skupiny GPRS A / B / C', value: 'A: obojí naráz · B: při datech nedostupný · C: bez hlasu' },
        { label: 'Operátoři GPRS/EDGE v ČR', value: 'T-Mobile, O2, Vodafone (protokol TCP/IP)' }
      ]
    },
    {
      title: 'Architektura & kanály',
      items: [
        { label: 'Systém GSM tvoří', value: 'Celulární systém GSM + operátoři + ext. sítě' },
        { label: 'BSS / NSS', value: 'BTS+BSC / MSC, HLR, VLR, AuC, EiR, SMSC' },
        { label: 'OSS / Paketové uzly', value: 'OMC+ADC+NMC / SGSN+GGSN' },
        { label: 'Logické kanály', value: 'Provozní (TCH/F, TCH/H) + Signalizační (BCCH, CCCH, DCCH)' },
        { label: 'SMS během hovoru', value: 'SACCH' },
        { label: 'Signalizační kanál v rámci', value: 'TS0, RK C0' },
        { label: '5 typů burstů', value: 'Normální, synchr., přístupový, kmit. korekce, prázdný' }
      ]
    }
  ],
  flashcards: [
    {
      tag: 'Pásma',
      front: 'Kolik rádiových kanálů (RK) má pásmo 900 MHz a kolik 1800 MHz? Jaká je šířka 1 RK?',
      answer: '900 MHz: 124 RK | 1800 MHz: 374 RK | šířka 1 RK = 200 kHz',
      note: 'V Evropě 900 & 1800 MHz, v Americe 850 & 1900 MHz.'
    },
    {
      tag: 'Rámce',
      front: 'Jaká je hierarchie rámců u provozního vs. signalizačního kanálu?',
      answer: 'Provozní: 26 TDMA → 51 multirámců | Signalizační: 51 TDMA → 26 multirámců | 2048 superrámců = hyperrámec',
      note: 'Zrcadlová pomůcka: 26 × 51 je vždy stejné (1326 TDMA rámců v superrámci).'
    },
    {
      tag: 'Modulace',
      front: 'Kolik bitů v jednom okamžiku přenese GMSK a kolik 8-PSK? Kde se používají?',
      answer: 'GMSK = 1 bit (hovory, GPRS, EDGE MCS1–4) | 8-PSK = 3 bity (EDGE MCS5–9)',
      note: 'Proto je EDGE skoro 3× rychlejší než GPRS (59,2 vs 21,4 kb/s na 1 TS)!'
    },
    {
      tag: 'Multislot',
      front: 'Jaké konfigurace slotů mají třídy 8, 10 a 12 a jaký je max. součet TS?',
      answer: 'Tř. 8: 4+1 | Tř. 10: 4+1, 3+2 | Tř. 12: 4+1, 3+2, 2+3, 1+4 (vše max 5 TS)',
      note: 'Novější třída 32 má max 5 DL, 3 UL, součet 6 TS.'
    },
    {
      tag: 'Skupiny A/B/C',
      front: 'Jaký je rozdíl mezi skupinami GPRS zařízení A, B a C?',
      answer: 'A = hovor i data současně | B = běžný mobil (při datech nedostupný, jinak OK) | C = při GPRS nedostupný pro hlas (karty)',
      note: 'A = All at once, B = Běžný telefon, C = Card.'
    },
    {
      tag: 'Architektura',
      front: 'Z čeho se skládá BSS, NSS, OSS a o co se GSM rozšiřuje pro GPRS/EDGE?',
      answer: 'BSS: BTS+BSC | NSS: MSC,HLR,VLR,AuC,EiR,SMSC | OSS: OMC,ADC,NMC | Pakety: SGSN+GGSN',
      note: 'SGSN a GGSN zajišťují paketový přenos TCP/IP.'
    },
    {
      tag: 'Kanály',
      front: 'Jaký pomalý signalizační kanál přenáší SMS během hovoru a kde se vysílá hlavní signalizace?',
      answer: 'SMS během hovoru: SACCH | Hlavní signalizace: TS0, RK C0',
      note: 'Logické kanály = Provozní (TCH/F, TCH/H) + Signalizační (BCCH, CCCH, DCCH).'
    },
    {
      tag: 'Priorita & rychlost',
      front: 'Jaké je pořadí priorit v GSM a jaká je max. rychlost pohybující se stanice?',
      answer: 'Priorita: hovory/CSD → HSCSD → GPRS/EDGE | Max. rychlost: 250 km/h',
      note: 'Hlas má v GSM vždy nejvyšší prioritu.'
    }
  ],
  questions: [
    // --- ZÁKLADY A PÁSMA ---
    {
      id: 'gsm-1',
      origNum: '76 / 377',
      subtopic: 'Základy',
      type: 'single',
      question: 'Co znamená zkratka GSM?',
      options: [
        'Global System for Mobile Communication',
        'General Service for Mobile Networks',
        'Global Standard for Modulation',
        'General Switching Module'
      ],
      correct: [0],
      hint: 'Celosvětový systém pro mobilní komunikaci.',
      explanation: 'GSM = Global System for Mobile Communication.'
    },
    {
      id: 'gsm-2',
      origNum: '49 / 80',
      subtopic: 'Základy',
      type: 'single',
      question: 'Která organizace v současné době vyvíjí sítě GSM?',
      options: ['GSM', 'ETSI', 'ANSI', 'IEEE'],
      correct: [1],
      hint: 'Evropský ústav pro telekomunikační normy.',
      explanation: 'Standardy GSM vyvíjí evropská organizace ETSI (European Telecommunications Standards Institute).'
    },
    {
      id: 'gsm-3',
      origNum: '40',
      subtopic: 'Základy',
      type: 'single',
      question: 'V jaké fázi vývoje (generaci) se nachází klasická síť GSM (TDMA + FDMA)?',
      options: ['2.5', '3', '2.75', '4', '2'],
      correct: [4],
      hint: 'Klasické GSM bez GPRS/EDGE je základní digitální generace po analogovém 1G.',
      explanation: 'Klasické GSM je 2. generace (2G). GPRS je 2,5G a EDGE je 2,75G (2 ¾).'
    },
    {
      id: 'gsm-4',
      origNum: '378',
      subtopic: 'Základy',
      type: 'single',
      question: 'V jaké fázi vývoje se nachází současná síť GSM (TDMA + FDMA) v ČR?',
      options: ['2', '2,5', '2 a ¾ (2,75)', '3'],
      correct: [2],
      hint: 'Všichni velcí operátoři v ČR provozují nad GSM nadstavbu EDGE.',
      explanation: 'Současná síť GSM v ČR podporuje EDGE, což je 2 ¾ (2,75) generace.'
    },
    {
      id: 'gsm-5',
      origNum: '37',
      subtopic: 'Pásma a výkony',
      type: 'multi',
      question: 'Jaká frekvenční pásma využívá GSM v Evropě?',
      options: ['850 MHz', '1900 MHz', '900 MHz', '1800 MHz'],
      correct: [2, 3],
      hint: 'Dvě kulatá čísla, kde druhé je přesně dvojnásobek prvního.',
      explanation: 'V Evropě GSM používá 900 MHz a 1800 MHz. Pásma 850 MHz a 1900 MHz se používají v Americe.'
    },
    {
      id: 'gsm-6',
      origNum: '328',
      subtopic: 'Pásma a výkony',
      type: 'multi',
      question: 'Jaká frekvenční pásma využívá GSM v Americe?',
      options: ['850 MHz', '1900 MHz', '900 MHz', '1800 MHz'],
      correct: [0, 1],
      hint: 'Ta dvě pásma, která se nepoužívají v Evropě.',
      explanation: 'Na amerických kontinentech využívá GSM pásma 850 MHz a 1900 MHz.'
    },
    {
      id: 'gsm-7',
      origNum: '44',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Na kolik rádiových kanálů (RK) je rozděleno pásmo 900 MHz? (celé číslo)',
      accepted: ['124'],
      displayAnswer: '124',
      hint: 'Šířka pásma je 25 MHz (= 125 kanálů po 200 kHz) minus 1 ochranný kanál.',
      explanation: 'Pásmo 900 MHz má 124 duplexních rádiových kanálů o šířce 200 kHz.'
    },
    {
      id: 'gsm-8',
      origNum: '34',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Na kolik rádiových kanálů (RK) je rozděleno pásmo 1800 MHz? (celé číslo)',
      accepted: ['374'],
      displayAnswer: '374',
      hint: 'Má 3× širší pásmo než 900 MHz (75 MHz = 375 kanálů minus 1 ochranný).',
      explanation: 'Pásmo 1800 MHz má 374 duplexních rádiových kanálů (každý o šířce 200 kHz).'
    },
    {
      id: 'gsm-9',
      origNum: '61',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Jaká je šířka jednoho rádiového kanálu (RK) u GSM v kHz? (číslo)',
      accepted: ['200'],
      displayAnswer: '200 kHz',
      hint: 'Kulaté číslo v řádu stovek kHz.',
      explanation: 'Každý rádiový kanál GSM má šířku přesně 200 kHz.'
    },
    {
      id: 'gsm-10',
      origNum: '64 / 376',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Jaký je maximální vysílací výkon mobilní stanice v pásmu 900 MHz ve W?',
      accepted: ['2'],
      displayAnswer: '2 W',
      hint: 'Pásmo 900 MHz má dvojnásobný max. výkon oproti 1800 MHz (1 W).',
      explanation: 'V pásmu 900 MHz může mobilní stanice vysílat výkonem až 2 W (33 dBm). V pásmu 1800 MHz je to 1 W (30 dBm).'
    },
    {
      id: 'gsm-11',
      origNum: '50 / 63',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Jaký je maximální vysílací výkon mobilní stanice v pásmu 1800 MHz ve W?',
      accepted: ['1', '0.8', '0,8'],
      displayAnswer: '1 W (ve starších testech 0,8 W)',
      hint: 'Polovina oproti 900 MHz (2 W).',
      explanation: 'Dle standardu GSM 1800 je max. výkon mobilu 1 W (30 dBm). Pozor: ve starším testovém klíči se objevila hodnota 0,8 W.'
    },
    {
      id: 'gsm-12',
      origNum: '43 / 245 / 361',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Jaká je maximální rychlost pohybující se stanice GSM / GPRS / EDGE v km/h?',
      accepted: ['250'],
      displayAnswer: '250 km/h',
      hint: 'Zvládne to i rychlovlak – čtvrtina z 1000.',
      explanation: 'GSM (i GPRS/EDGE) zvládá pohyb stanice až do 250 km/h (při vyšší rychlosti už Dopplerův jev narušuje synchronizaci).'
    },
    {
      id: 'gsm-13',
      origNum: '55',
      subtopic: 'Pásma a výkony',
      type: 'input',
      question: 'Kolik základových stanic s jinou frekvencí musí být umístěno mezi základovými stanicemi se stejnou frekvencí?',
      accepted: ['2'],
      displayAnswer: '2',
      hint: 'Stačí jedna, nebo alespoň dvě?',
      explanation: 'Aby se sousední buňky na stejné frekvenci nerušily, musí mezi nimi ležet minimálně 2 základové stanice s jinými frekvencemi.'
    },

    // --- RÁMCE, TS A HIERARCHIE ---
    {
      id: 'gsm-14',
      origNum: '2 / 222 / 317',
      subtopic: 'Rámce a TS',
      type: 'input',
      question: 'Na kolik TS (time slotů) je rozdělen pomocí TDM jeden rámec u GSM?',
      accepted: ['8'],
      displayAnswer: '8',
      hint: 'Stejné číslo jako počet bitů v bajtu (TS0 až TS7).',
      explanation: 'Jeden TDMA rámec GSM se skládá z 8 time slotů (TS0 až TS7).'
    },
    {
      id: 'gsm-15',
      origNum: '38 / 460',
      subtopic: 'Rámce a TS',
      type: 'multi',
      question: 'Kterými parametry je určen fyzický kanál u GSM sítí?',
      options: [
        'Typem přenášeného burstu',
        'Pořadovým číslem TS',
        'Číslem RK (rádiového kanálu)',
        'Pořadovým číslem v logickém kanálu'
      ],
      correct: [1, 2],
      hint: 'GSM používá FDM (která frekvence?) + TDM (který časový slot?).',
      explanation: 'Fyzický kanál je průsečík frekvence (číslo RK) a času (pořadové číslo TS).'
    },
    {
      id: 'gsm-16',
      origNum: '47 / 488',
      subtopic: 'Rámce a TS',
      type: 'input',
      question: 'Kolik hovorů můžeme u Full Rate (FR) GSM obecně přenést přes 1 RK?',
      accepted: ['8'],
      displayAnswer: '8',
      hint: 'Každý z 8 time slotů v rámci nese 1 hovor.',
      explanation: 'U Full Rate (FR) připadá 1 hovor na 1 TS, tedy max. 8 hovorů na 1 rádiový kanál.'
    },
    {
      id: 'gsm-17',
      origNum: '39 / 66',
      subtopic: 'Rámce a TS',
      type: 'input',
      question: 'Kolik hovorů můžeme u Half Rate (HR) GSM obecně přenést přes 1 RK?',
      accepted: ['16'],
      displayAnswer: '16',
      hint: 'Half Rate = poloviční datový tok, takže se na 1 TS vejdou 2 hovory (střídají se po rámcích).',
      explanation: 'U Half Rate (HR) se dva hovory střídají na jednom TS v každém druhém rámci → 2 × 8 = 16 hovorů na 1 RK.'
    },
    {
      id: 'gsm-18',
      origNum: '74',
      subtopic: 'Rámce a TS',
      type: 'single',
      question: 'Jak je přenášen hovor u Half Rate (HR) GSM?',
      options: [
        'V každém rámci přes 2 TS',
        'V každém druhém rámci (dva HR hovory sdílí 1 TS střídáním po rámcích)',
        'Pouze na TS0',
        'Pomocí kódového multiplexu CDM'
      ],
      correct: [1],
      hint: 'Proč se to jmenuje Half Rate (poloviční rychlost)?',
      explanation: 'U HR GSM je každý hovor přenášen jen v každém druhém TDMA rámci, takže jeden TS obslouží dva hovory.'
    },
    {
      id: 'gsm-19',
      origNum: '57',
      subtopic: 'Rámce a TS',
      type: 'input',
      question: 'Jaká je doba trvání 1 TDMA rámce u GSM v ms?',
      accepted: ['4,615', '4.615', '4615'],
      displayAnswer: '4,615 ms (4615 µs)',
      hint: '8 × 0,577 ms ≈ 4,615 ms.',
      explanation: 'Jeden TDMA rámec (8 time slotů) trvá přesně 4,615 ms.'
    },
    {
      id: 'gsm-20',
      origNum: '58',
      subtopic: 'Rámce a TS',
      type: 'input',
      question: 'Jaká je doba trvání 1 TS u GSM v ms?',
      accepted: ['0,577', '0.577', '577'],
      displayAnswer: '0,577 ms (577 µs)',
      hint: '4,615 ms děleno 8.',
      explanation: 'Jeden time slot (1 burst) trvá 0,577 ms (577 µs).'
    },
    {
      id: 'gsm-21',
      origNum: '65',
      subtopic: 'Rámce a TS',
      type: 'input',
      question: 'Jaký je odstup mezi příjmem a vysíláním u mobilní stanice v TS?',
      accepted: ['3'],
      displayAnswer: '3 TS',
      hint: 'Mobil přijímá např. v TS0 a vysílá až v TS3.',
      explanation: 'Odstup mezi příjmem a vysíláním je 3 TS – díky tomu mobil nemusí přijímat a vysílat ve stejném okamžiku a zjednodušuje se jeho elektronika.'
    },
    {
      id: 'gsm-22',
      origNum: '70',
      subtopic: 'Hierarchie rámců',
      type: 'input',
      question: 'Kolik TDMA rámců tvoří multirámec u provozního kanálu?',
      accepted: ['26'],
      displayAnswer: '26',
      hint: 'Zrcadlová dvojice 26 ↔ 51. Provozní multirámec má to menší číslo.',
      explanation: 'U provozního kanálu: 26 TDMA rámců = 1 multirámec (a 51 multirámců = 1 superrámec).'
    },
    {
      id: 'gsm-23',
      origNum: '67',
      subtopic: 'Hierarchie rámců',
      type: 'input',
      question: 'Kolik multirámců tvoří superrámec u provozního kanálu?',
      accepted: ['51'],
      displayAnswer: '51',
      hint: 'Druhé číslo ze zrcadlové dvojice 26 ↔ 51.',
      explanation: 'Provozní superrámec se skládá z 51 multirámců (51 × 26 = 1326 TDMA rámců).'
    },
    {
      id: 'gsm-24',
      origNum: '71',
      subtopic: 'Hierarchie rámců',
      type: 'input',
      question: 'Kolik TDMA rámců tvoří multirámec u signalizačního kanálu?',
      accepted: ['51'],
      displayAnswer: '51',
      hint: 'Opak provozního kanálu (26 ↔ 51).',
      explanation: 'U signalizačního kanálu: 51 TDMA rámců = 1 multirámec (a 26 multirámců = 1 superrámec).'
    },
    {
      id: 'gsm-25',
      origNum: '68',
      subtopic: 'Hierarchie rámců',
      type: 'input',
      question: 'Kolik multirámců tvoří superrámec u signalizačního kanálu?',
      accepted: ['26'],
      displayAnswer: '26',
      hint: 'Opak provozního kanálu (51 × 26 = 1326).',
      explanation: 'Signalizační superrámec tvoří 26 multirámců.'
    },
    {
      id: 'gsm-26',
      origNum: '69',
      subtopic: 'Hierarchie rámců',
      type: 'input',
      question: 'Kolik superrámců tvoří jeden hyperrámec?',
      accepted: ['2048'],
      displayAnswer: '2048',
      hint: 'Mocnina dvojky (2¹¹), znáš ji z pamětí/informatiky.',
      explanation: 'Jeden hyperrámec tvoří 2048 superrámců (trvá cca 3 hodiny 28 minut a slouží pro synchronizaci šifrování).'
    },

    // --- KANÁLY A ARCHITEKTURA ---
    {
      id: 'gsm-27',
      origNum: '42',
      subtopic: 'Kanály',
      type: 'multi',
      question: 'Logické kanály u GSM dělíme na:',
      options: [
        'Signalizační kanály – SC',
        'Rádiové kanály',
        'Provozní kanály – TCH',
        'Fyzické kanály'
      ],
      correct: [0, 2],
      hint: 'Jedny přenášejí samotný hovor/data, druhé řídicí signály.',
      explanation: 'Logické kanály se dělí na provozní (TCH – Traffic Channel) a signalizační (SC).'
    },
    {
      id: 'gsm-28',
      origNum: '46',
      subtopic: 'Kanály',
      type: 'multi',
      question: 'Které typy GSM signalizačních kanálů znáte?',
      options: ['BCCH', 'TCH/H', 'DCCH', 'CCCH', 'TCH/F'],
      correct: [0, 2, 3],
      hint: 'TCH jsou provozní (Traffic). Všechny signalizační končí na CCH (Control Channel).',
      explanation: 'Signalizační kanály jsou BCCH, CCCH a DCCH. TCH/F a TCH/H jsou provozní kanály.'
    },
    {
      id: 'gsm-29',
      origNum: '370',
      subtopic: 'Kanály',
      type: 'single',
      question: 'Signalizační kanál GSM je vysílán v rámci:',
      options: ['TS0, RK C0', 'TS7, RK C1', 'Všech TS rovnoměrně', 'TS3, RK C0'],
      correct: [0],
      hint: 'Hned první slot prvního kanálu (obě čísla jsou nula).',
      explanation: 'Hlavní signalizace buňky se vysílá v prvním slotu TS0 na řídicím rádiovém kanálu C0.'
    },
    {
      id: 'gsm-30',
      origNum: '298 / 500 / 507',
      subtopic: 'Kanály',
      type: 'input',
      question: 'Napište zkratku GSM pomalého signalizačního kanálu, přes který jsou posílány SMS během hovoru:',
      accepted: ['sacch'],
      displayAnswer: 'SACCH',
      hint: 'Slow Associated Control Channel (5 písmen).',
      explanation: 'SMS během hovoru se přenášejí přes pomalý přidružený řídicí kanál SACCH (Slow Associated Control Channel).'
    },
    {
      id: 'gsm-31',
      origNum: '75',
      subtopic: 'Architektura',
      type: 'single',
      question: 'Z kterých bloků se skládá GSM BSS (Base Station Subsystem)?',
      options: ['BTS + BSC', 'SGSN + GGSN', 'OMC + ADC + NMC', 'MSC + HLR + VLR'],
      correct: [0],
      hint: 'Vše, co začíná na B (Base Transceiver Station + Base Station Controller).',
      explanation: 'BSS tvoří základové stanice BTS a jejich řídicí jednotka BSC.'
    },
    {
      id: 'gsm-32',
      origNum: '77',
      subtopic: 'Architektura',
      type: 'multi',
      question: 'Z kterých bloků se skládá GSM NSS (Network Switching Subsystem)?',
      options: ['MSC', 'HLR', 'VLR', 'AuC', 'EiR', 'SMSC', 'BTS'],
      correct: [0, 1, 2, 3, 4, 5],
      hint: 'Všechno kromě rádiové věže BTS (ta patří do BSS).',
      explanation: 'NSS (ústřednová část) obsahuje MSC, HLR, VLR, AuC, EiR a SMSC.'
    },
    {
      id: 'gsm-33',
      origNum: '316',
      subtopic: 'Architektura',
      type: 'single',
      question: 'Z kterých bloků se skládá GSM OSS (Operation Support Subsystem)?',
      options: ['OMC + ADC + NMC', 'BTS + BSC', 'SGSN + GGSN', 'HLR + VLR + AuC'],
      correct: [0],
      hint: 'Tři „Center“ bloky pro správu a dohled (končí na C).',
      explanation: 'OSS tvoří OMC (Operation & Maintenance Center), ADC (Administration Center) a NMC (Network Management Center).'
    },
    {
      id: 'gsm-34',
      origNum: '78',
      subtopic: 'Architektura',
      type: 'multi',
      question: 'O které uzly je třeba rozšířit síť GSM pro paketové přenosy (GPRS/EDGE)?',
      options: ['SGSN', 'GGSN', 'BTS', 'HLR'],
      correct: [0, 1],
      hint: 'Oba končí na GSN (GPRS Support Node).',
      explanation: 'Pro paketová data se GSM rozšiřuje o uzly SGSN (Serving GPRS Support Node) a GGSN (Gateway GPRS Support Node).'
    },

    // --- DATOVÉ PŘENOSY (GPRS, EDGE, HSCSD, MULTISLOT) ---
    {
      id: 'gsm-35',
      origNum: '45',
      subtopic: 'Datové přenosy',
      type: 'single',
      question: 'Stanovte správné pořadí priorit u GSM sítí (od nejvyšší priority k nejnižší):',
      options: [
        'hovory/CSD → HSCSD → GPRS/EDGE',
        'HSCSD → hovory/CSD → GPRS/EDGE',
        'GPRS/EDGE → HSCSD → hovory/CSD',
        'HSCSD → GPRS/EDGE → hovory/CSD'
      ],
      correct: [0],
      hint: 'Hlas má vždy absolutní přednost; paketová data berou až volné sloty.',
      explanation: 'Nejvyšší prioritu mají klasické hovory/CSD, pak HSCSD a nejnižší paketová data GPRS/EDGE.'
    },
    {
      id: 'gsm-36',
      origNum: '54 / 41',
      subtopic: 'Modulace a schémata',
      type: 'single',
      question: 'Jaký typ modulace používá GSM pro hovory i pro GPRS?',
      options: ['GMSK', 'QPSK', 'QAM', 'OFDM', '8-PSK'],
      correct: [0],
      hint: 'Gaussian Minimum Shift Keying – přenáší 1 bit v jednom okamžiku.',
      explanation: 'Klasické GSM hovory i GPRS používají modulaci GMSK (1 bit/symbol). 8-PSK přichází až s EDGE.'
    },
    {
      id: 'gsm-37',
      origNum: '36',
      subtopic: 'Modulace a schémata',
      type: 'single',
      question: 'Jaký typ modulace používá GSM pro EDGE?',
      options: ['OFDM', 'QAM', 'GMSK a 8-PSK', 'QPSK'],
      correct: [2],
      hint: 'EDGE kombinuje starší modulaci pro slabší signál (MCS1–4) a novou rychlejší pro dobrý signál (MCS5–9).',
      explanation: 'EDGE používá GMSK pro MCS1–MCS4 (1 bit/symbol) a 8-PSK pro MCS5–MCS9 (3 bity/symbol).'
    },
    {
      id: 'gsm-38',
      origNum: '56 / 228',
      subtopic: 'Modulace a schémata',
      type: 'single',
      question: 'Která kódovací schémata používá GSM GPRS?',
      options: ['MCS5–MCS9', 'MCS1–MCS9', 'CS1–CS4', 'MCS1–MCS4'],
      correct: [2],
      hint: 'GPRS má jen 4 schémata (bez písmena M na začátku).',
      explanation: 'GPRS používá 4 kódovací schémata CS1 až CS4. EDGE používá 9 schémat MCS1 až MCS9.'
    },
    {
      id: 'gsm-39',
      origNum: '62',
      subtopic: 'Modulace a schémata',
      type: 'input',
      question: 'Jaká kódovací schémata používá GSM EDGE? (např. X1-X9)',
      accepted: ['mcs1-mcs9', 'mcs1 - mcs9', 'mcs1–mcs9', 'mcs1 – mcs9', 'mcs1 až mcs9'],
      displayAnswer: 'MCS1 – MCS9',
      hint: 'Modulation and Coding Scheme 1 až 9.',
      explanation: 'EDGE používá 9 kódovacích schémat MCS1–MCS9 (MCS1–4 s GMSK, MCS5–9 s 8-PSK).'
    },
    {
      id: 'gsm-40',
      origNum: '59',
      subtopic: 'Datové přenosy',
      type: 'input',
      question: 'Jaká je maximální přenosová rychlost u GPRS na 1 TS v kb/s?',
      accepted: ['21,4', '21.4'],
      displayAnswer: '21,4 kb/s',
      hint: 'Kolem dvaceti jedna celá něco kb/s (schéma CS4).',
      explanation: 'GPRS dosahuje při nejvyšším schématu CS4 maxima 21,4 kb/s na jeden time slot.'
    },
    {
      id: 'gsm-41',
      origNum: '33 / 481',
      subtopic: 'Datové přenosy',
      type: 'input',
      question: 'Jaká je maximální přenosová rychlost u EDGE na 1 TS v kb/s?',
      accepted: ['59,2', '59.2'],
      displayAnswer: '59,2 kb/s',
      hint: 'Téměř 60 kb/s (schéma MCS9 s 8-PSK).',
      explanation: 'EDGE dosahuje při schématu MCS9 maxima 59,2 kb/s na 1 TS (téměř 3× více než GPRS).'
    },
    {
      id: 'gsm-42',
      origNum: '60',
      subtopic: 'Datové přenosy',
      type: 'input',
      question: 'Jaká je maximální přenosová rychlost u HSCSD na 1 TS v kb/s?',
      accepted: ['14,4', '14.4'],
      displayAnswer: '14,4 kb/s',
      hint: 'Stejná jako u vylepšeného CSD (14,4 kb/s na 1 TS).',
      explanation: 'HSCSD dosahuje 14,4 kb/s na 1 TS (ve třídě 4/5 používá 4 TS → řádově desítky kb/s). Starší testy občas uváděly 43,2 – to platí pro 3 TS.'
    },
    {
      id: 'gsm-43',
      origNum: '348 / 357',
      subtopic: 'Datové přenosy',
      type: 'single',
      question: 'Který síťový protokol přenáší síť GSM/GPRS i GSM/EDGE?',
      options: ['TCP/IP', 'IPX/SPX', 'AppleTalk', 'Pouze hlasový PCM'],
      correct: [0],
      hint: 'Standardní protokol internetu.',
      explanation: 'Paketové sítě GPRS i EDGE přenášejí standardní TCP/IP.'
    },
    {
      id: 'gsm-44',
      origNum: '31 / 369',
      subtopic: 'Multislot třídy',
      type: 'input',
      question: 'Maximálně kolik aktivních TS používá GPRS/EDGE (součet DL+UL) v běžných třídách 1 až 12?',
      accepted: ['5'],
      displayAnswer: '5',
      hint: 'Podívej se na konfigurace 4+1, 3+2, 2+3, 1+4 – jaký mají vždy součet?',
      explanation: 'V běžně používaných třídách 1 až 12 je maximální součet aktivních slotů (DL + UL) vždy 5.'
    },
    {
      id: 'gsm-45',
      origNum: '48 / 79',
      subtopic: 'Multislot třídy',
      type: 'single',
      question: 'Které konfigurace slotů patří k multislot třídě 10 GPRS/EDGE?',
      options: [
        '4+1, 3+2',
        '3+1',
        '4+1',
        '4+1, 3+2, 2+3, 1+4',
        '2+1'
      ],
      correct: [0],
      hint: 'Třída 8 má jen 4+1, třída 10 umí max 2 UL, třída 12 umí až 4 UL.',
      explanation: 'Třída 10 dovoluje max. 4 DL a max. 2 UL při součtu max. 5 → konfigurace 4+1 a 3+2.'
    },
    {
      id: 'gsm-46',
      origNum: '284 / 51',
      subtopic: 'Multislot třídy',
      type: 'single',
      question: 'Které konfigurace slotů patří k multislot třídě 12 GPRS/EDGE (max. 4 UL)?',
      options: [
        '4+1',
        '4+1, 3+2',
        '4+1, 3+2, 2+3, 1+4',
        '5+1, 4+2, 3+3'
      ],
      correct: [2],
      hint: 'Třída 12 má max 4 DL, max 4 UL, ale součet stále max 5.',
      explanation: 'Třída 12 dovoluje libovolnou kombinaci se součtem 5 až do 4 UL: 4+1, 3+2, 2+3, 1+4.'
    },
    {
      id: 'gsm-47',
      origNum: '363 / 364 / 372',
      subtopic: 'Multislot třídy',
      type: 'single',
      question: 'Jaké jsou maximální počty TS u novější multislot třídy 32 (DL / UL / celkem)?',
      options: [
        '4 DL / 2 UL / celkem 5',
        '5 DL / 3 UL / celkem 6',
        '6 DL / 2 UL / celkem 8',
        '4 DL / 4 UL / celkem 5'
      ],
      correct: [1],
      hint: 'Oproti třídě 10/12 se zvedl DL na 5 a celkový součet na 6.',
      explanation: 'Multislot třída 32 podporuje až 5 TS pro DL, 3 TS pro UL a maximálně 6 aktivních TS celkem.'
    },
    {
      id: 'gsm-48',
      origNum: '35 / 53 / 314',
      subtopic: 'Skupiny zařízení',
      type: 'single',
      question: 'Jak je charakterizována skupina zařízení B u sítí GSM s GPRS?',
      options: [
        'Telefon umí přijímat hovory i SMS současně s přenosem dat GPRS',
        'Pokud nepřenáší data, umí přijímat hovory i SMS; při přenosu dat je pro další komunikaci nedostupný (většina telefonů)',
        'Při připojení k GPRS je pro hlasové služby zcela nedostupný (např. PCMCIA karty)',
        'Zařízení umí jen hlas, neumí GPRS'
      ],
      correct: [1],
      hint: 'A = All at once, B = Běžné telefony, C = datové karty (Card).',
      explanation: 'Skupina B (většina telefonů) umí obojí, ale ne v témže okamžiku – při aktivním přenosu dat je pro hovory nedostupná. Skupina A umí obojí současně, skupina C je po připojení GPRS pro hlas nedostupná.'
    },

    // --- BURSTY (VČETNĚ OBRÁZKŮ) ---
    {
      id: 'gsm-49',
      origNum: '72 / 73 / 358',
      subtopic: 'Bursty',
      type: 'single',
      question: 'Jak se jmenuje základní přenosová jednotka v GSM (přenese se v 1 TS) a kolik jejích typů známe?',
      options: [
        'Rámec, 3 typy',
        'Burst, 5 typů',
        'Paket, 4 typy',
        'Slot, 8 typů'
      ],
      correct: [1],
      hint: 'Anglicky „shluk“ – normální, synchronizační, přístupový, kmitočtová korekce, prázdný.',
      explanation: 'Základní přenosovou jednotkou je Burst (1 burst = 1 TS) a existuje 5 typů burstů.'
    },
    {
      id: 'gsm-50',
      origNum: '496 / 412',
      subtopic: 'Bursty (obrázky)',
      type: 'single',
      question: 'Na obrázku je znázorněn:',
      image: 'images/zkouska_with_imgs-8_1.jpg',
      options: [
        'Normální burst',
        'Synchronizační burst',
        'Přístupový burst',
        'Burst pro kmitočtovou korekci',
        'Prázdný burst'
      ],
      correct: [0],
      hint: 'Podívej se na symetrickou strukturu: TB – DATA – SF – Tréninková sekvence – SF – DATA – TB.',
      explanation: 'Normální burst slouží pro běžný přenos hlasu/dat. Poznáš ho podle symetrických polí DATA + SF kolem 26bitové tréninkové sekvence.'
    },
    {
      id: 'gsm-51',
      origNum: '497 / 413',
      subtopic: 'Bursty (obrázky)',
      type: 'single',
      question: 'Na obrázku je znázorněn:',
      image: 'images/zkouska_with_imgs-8_2.jpg',
      options: [
        'Normální burst',
        'Synchronizační burst',
        'Přístupový burst',
        'Burst pro kmitočtovou korekci',
        'Prázdný burst'
      ],
      correct: [1],
      hint: 'Uprostřed má prodlouženou (rozšířenou) tréninkovou/synchronizační sekvenci (64 bitů).',
      explanation: 'Synchronizační burst má uprostřed dlouhou 64bitovou synchronizační (rozšířenou tréninkovou) sekvenci pro přesné časové sladění mobilu s BTS.'
    },
    {
      id: 'gsm-52',
      origNum: '498 / 414',
      subtopic: 'Bursty (obrázky)',
      type: 'single',
      question: 'Na obrázku je znázorněn:',
      image: 'images/zkouska_with_imgs-8_3.jpg',
      options: [
        'Normální burst',
        'Synchronizační burst',
        'Přístupový burst',
        'Burst pro kmitočtovou korekci',
        'Prázdný burst'
      ],
      correct: [2],
      hint: 'Na konci má velkou přídavnou ochrannou dobu (68,25 bitu).',
      explanation: 'Přístupový burst posílá mobil při prvním kontaktu s BTS, kdy ještě nezná přesné zpoždění signálu – proto potřebuje dlouhou ochrannou dobu na konci.'
    },
    {
      id: 'gsm-53',
      origNum: '462 / 396',
      subtopic: 'Bursty (obrázky)',
      type: 'single',
      question: 'Na obrázku je znázorněn:',
      image: 'images/zkouska_with_imgs-8_4.png',
      options: [
        'Normální burst',
        'Synchronizační burst',
        'Přístupový burst',
        'Burst pro kmitočtovou korekci',
        'Prázdný burst'
      ],
      correct: [3],
      hint: 'Jeden velký blok samých nulových bitů (142 nul).',
      explanation: 'Burst pro kmitočtovou korekci obsahuje 142 nulových bitů – při GMSK modulaci to vytvoří čistou sinusovku, podle které si mobil doladí frekvenci.'
    }
  ]
});
