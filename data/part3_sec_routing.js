window.STUDY_MODULES = window.STUDY_MODULES || [];

// 13. FIREWALLY
window.STUDY_MODULES.push({
  id: 'firewall',
  order: 13,
  badge: 'Okruh 19',
  title: 'Firewally',
  shortTitle: '13. Firewally',
  subtitle: 'Paketové, stavové, aplikační (proxy) a hloubkové/inteligentní firewally – vrstvy OSI a co který kontroluje.',
  learnHtml: `
    <div class="card">
      <h2>🛡️ Typy firewallů (podle funkčnosti)</h2>
      <p class="lead">Podle provedení dělíme firewally na <strong>hardwarové</strong> (jednoúčelová zařízení) a <strong>softwarové</strong> (běží pod OS). Podle toho, jak hluboko provoz kontrolují, rozlišujeme 4 úrovně:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ firewallu</th><th>Vrstva OSI</th><th>Jak funguje</th><th>Kontroluje obsah paketů?</th></tr></thead>
          <tbody>
            <tr><td><strong>Paketový</strong> (ACL v routerech)</td><td><strong>3. (IP) a 4. (TCP/UDP)</strong></td><td>Povoluje/zakazuje jednotlivé pakety podle IP adres a portů.</td><td>❌ Ne</td></tr>
            <tr><td><strong>Stavový</strong> (Stateful Inspection)</td><td><strong>3. a 4. vrstva</strong></td><td>Pamatuje si <strong>stav spojení</strong> (dokonce i u bezstavových protokolů <strong>UDP a ICMP</strong>).</td><td>❌ Ne</td></tr>
            <tr><td><strong>Aplikační</strong> (Proxy)</td><td>Aplikační (L7)</td><td>Obsahuje klientskou i serverovou část aplikace, nově navázané spojení dodržuje standardy.</td><td>❌ Ne <em>(dle přednášky!)</em></td></tr>
            <tr><td><strong>Hloubkový / inteligentní</strong></td><td>Stavová inspekce + L7 obsah</td><td>Kontroluje provoz na <strong>výskyt známých řetězců</strong> a dodržování standardů protokolů i aplikací.</td><td>✅ <strong>Ano!</strong></td></tr>
          </tbody>
        </table>
      </div>
      <p>Nejvíce napadány jsou webové služby <strong>HTTP (TCP port 80)</strong> a <strong>HTTPS (TCP port 443)</strong>.</p>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Firewally',
      items: [
        { label: 'Paketový / Stavový', value: '3. a 4. vrstva OSI (nečtou obsah)' },
        { label: 'Stavový si pamatuje stav i u', value: 'UDP a ICMP' },
        { label: 'Aplikační firewall', value: 'Proxy (klientská + serverová část)' },
        { label: 'Obsah paketů kontroluje až', value: 'Hloubkový / inteligentní firewall' },
        { label: 'Nejvíce napadané porty', value: 'HTTP (80) a HTTPS (443)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Firewally', front: 'Který typ firewallu kontroluje vlastní obsah paketů (výskyt známých řetězců)?', answer: 'Hloubkový a inteligentní firewall.', note: 'Paketový, stavový ani běžný aplikační proxy obsah paketů nekontrolují.' },
    { tag: 'Stavový', front: 'Na kterých vrstvách pracuje stavový firewall a co si pamatuje?', answer: '3. a 4. vrstva OSI; pamatuje si stav spojení (i u bezstavových UDP a ICMP).', note: 'Základní systém ochrany dnešních firewallů.' }
  ]
});

// 14. UPS A ZÁKLADNÍ SÍŤOVÉ PŘÍKAZY
window.STUDY_MODULES.push({
  id: 'ups-cmd',
  order: 14,
  badge: 'Okruhy 20–21',
  title: 'UPS & Základní síťové příkazy',
  shortTitle: '14. UPS & Příkazy',
  subtitle: 'Typy UPS (Off-line, Line-interactive, On-line), VRLA akumulátory a diagnostické příkazy (ping, tracert, nslookup, ipconfig, route).',
  learnHtml: `
    <div class="card">
      <h2>🔋 1. UPS (Uninterruptible Power Supply)</h2>
      <p class="lead">Výkon UPS se udává ve <strong>VA</strong> (voltampérech), kapacita akumulátoru v <strong>Ah</strong>. Používají se bezúdržbové olověné akumulátory <strong>VRLA</strong> (<strong>AGM</strong> nebo <strong>gelové</strong> – NE automobilové zaplavené ani EFB!).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ UPS</th><th>Jak poznáš na schématu / jak funguje</th><th>Výhoda / použití</th></tr></thead>
          <tbody>
            <tr><td><strong>Off-line</strong> (Standby)</td><td>Při napájení ze sítě jde proud přímo (přes filtr F); při výpadku se přepne na střídač (S) z akumulátoru.</td><td>Nejlevnější, malá prodleva při přepnutí; pro běžná PC.</td></tr>
            <tr><td><strong>Line-interactive</strong></td><td>Navíc má <strong>AVR</strong> (jedno trafo s funkcemi <strong>boost</strong> = korekce podpětí, <strong>buck</strong> = korekce přepětí, <strong>bypass</strong> = přetížení).</td><td>Vyrovnává kolísání napětí bez vybíjení baterie.</td></tr>
            <tr><td><strong>On-line</strong> (Double conversion)</td><td>Proud jde <strong>vždy</strong> přes usměrňovač (U) → střídač (S) (dvojitá konverze). <strong>Nulová doba přepnutí!</strong></td><td>Nejspolehlivější – pro servery. <em>Pozn.:</em> ze sítě jde DC přímo z U do S, baterie se dobíjí jen když není na 100 %.</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Komunikace UPS se serverem (pro bezpečné vypnutí):</strong> <strong>COM, USB nebo Ethernet</strong> (přes Ethernet lze vypnout více serverů z jedné UPS – ale na UPS musí být zapojen i <strong>switch</strong>!).</p>
    </div>

    <div class="card">
      <h2>💻 2. Základní příkazy pro ověření síťových funkcí</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Úkol</th><th>Windows</th><th>Linux</th><th>Poznámka</th></tr></thead>
          <tbody>
            <tr><td>Ověření dostupnosti rozhraní</td><td><code>ping</code></td><td><code>ping</code></td><td><code>ping 127.0.0.1</code> = lokální rozhraní. První paket může vypršet (time out), než <strong>ARP</strong> zjistí MAC adresu!</td></tr>
            <tr><td>Trasování cesty přes routery</td><td><code>tracert</code></td><td><code>traceroute</code></td><td>Vypíše jednotlivé směrovače po cestě.</td></tr>
            <tr><td>Ověření DNS (přímý i reverzní)</td><td><code>nslookup</code></td><td><code>nslookup</code></td><td>Vypíše výchozí DNS server a provede překlad.</td></tr>
            <tr><td>Výpis IP konfigurace</td><td><code>ipconfig</code></td><td><code>ifconfig</code> (Wi-Fi: <code>iwconfig</code>)</td><td>Ve Windows <code>ipconfig /displaydns</code> vypíše DNS cache.</td></tr>
            <tr><td>Směrovací tabulka na PC</td><td><code>route print</code></td><td><code>route</code> / <code>ip route</code></td><td>Zobrazení i vkládání statických cest.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  cheatGroups: [
    {
      title: 'UPS',
      items: [
        { label: 'Výkon / kapacita', value: 'VA / Ah' },
        { label: 'Akumulátory v UPS', value: 'VRLA: AGM a gelové (NE EFB/zaplavené)' },
        { label: 'AVR (Line-interactive)', value: 'boost (podpětí), buck (přepětí), bypass' },
        { label: 'Nulová doba přepnutí', value: 'On-line UPS' },
        { label: 'Komunikace UPS ↔ server', value: 'COM, USB, Ethernet (+ switch na UPS!)' }
      ]
    },
    {
      title: 'Síťové příkazy',
      items: [
        { label: 'Trasování (Win / Linux)', value: 'tracert / traceroute' },
        { label: 'IP konfigurace (Win / Linux)', value: 'ipconfig / ifconfig (iwconfig)' },
        { label: 'DNS test / Směrovací tab.', value: 'nslookup / route print' },
        { label: 'Test lokální karty', value: 'ping 127.0.0.1' }
      ]
    }
  ],
  flashcards: [
    { tag: 'UPS', front: 'Co znamená boost, buck a bypass u Line-interactive UPS?', answer: 'boost = korekce podpětí, buck = korekce přepětí, bypass = reakce na přetížení.', note: 'Zajišťuje to AVR (Automatic Voltage Regulator).' },
    { tag: 'UPS', front: 'Jaké typy akumulátorů se používají v UPS a v jakých jednotkách se udává výkon a kapacita?', answer: 'VRLA (AGM a gelové); výkon ve VA, kapacita v Ah.', note: 'Přes Ethernet lze vypnout více serverů, pokud je na UPS i switch.' },
    { tag: 'Příkazy', front: 'Proč může první ping paket na novou adresu skončit time out?', answer: 'Pokud není známa MAC adresa, router první paket zahodí a teprve pomocí ARP zjistí MAC a uloží ji do ARP cache.', note: 'Další pakety už projdou.' }
  ]
});

// 15. SMĚROVÁNÍ V TCP/IP, CIDR A AUTONOMNÍ SYSTÉMY
window.STUDY_MODULES.push({
  id: 'routing',
  order: 15,
  badge: 'Okruhy 22–32',
  title: 'Směrování v TCP/IP, CIDR a autonomní systémy',
  shortTitle: '15. Směrování, CIDR, AS',
  subtitle: 'Katenet, přímé vs. nepřímé doručování, CIDR a agregace, pořadí vyhodnocování tabulky, ICMP Redirect, AS a peering (NIX.CZ).',
  learnHtml: `
    <div class="card">
      <h2>🧭 1. Základy směrování, katenet a doručování</h2>
      <p class="lead">Internet je budován na principu <strong>katenetu</strong> (soustava sítí oddělených směrovači). Samotné předávání paketů (forwarding) zajišťuje protokol <strong>IP</strong>.</p>
      <ul>
        <li><strong>Přímé doručování:</strong> Odesílatel a příjemce jsou ve <strong>stejné IP síti</strong> (shodná síťová část IP). Odesílatel zjistí MAC přes <strong>ARP</strong> a předá paket přímo příjemci na linkové vrstvě.</li>
        <li><strong>Nepřímé doručování:</strong> Příjemce je v <strong>jiné IP síti</strong>. Odesílatel najde ve směrovací tabulce <strong>next hop</strong> (adresu nejbližšího směrovače) a paket mu pošle (tento krok k routeru je pak přímé doručení).</li>
        <li><strong>Multihomed host:</strong> Počítač připojený do více sítí současně – hostitelské počítače by <em>neměly</em> fungovat jako směrovače.</li>
        <li><strong>ICMP Redirect:</strong> Pokud host pošle paket na nevhodný směrovač X (existuje kratší cesta přes směrovač Y), směrovač X paket předá na Y a pošle hostu zprávu <strong>ICMP Redirect</strong>, aby se „poučil“.</li>
        <li><strong>ICMP Destination Unreachable:</strong> Pokud ve směrovací tabulce není shoda ani implicitní cesta (<code>0.0.0.0/0</code>), paket se zahodí a vygeneruje se tato zpráva.</li>
      </ul>
    </div>

    <div class="card">
      <h2>📐 2. CIDR a pravidla prohledávání směrovací tabulky</h2>
      <p>Výraz <code>195.178.88.0/23</code> je <strong>CIDR blok</strong>: vlevo od lomítka je <strong>adresa bloku</strong>, číslo vpravo (<code>23</code>) je <strong>délka prefixu</strong> (počet jedničkových bitů masky zleva).</p>
      <ul>
        <li><strong>CIDR (1993, supernetting):</strong> Řeší úbytek IPv4 adres (beztřídní přidělování) i přetékání směrovacích tabulek (<strong>agregace</strong> sousedních sítí do jednoho většího bloku posunem hranice doleva).</li>
        <li><strong>Důsledek CIDR:</strong> IP adresy jsou <strong>závislé na místě připojení (providerovi)</strong> → při přechodu k jinému ISP si uživatel <strong>nemůže</strong> ponechat své IP adresy!</li>
        <li><strong>Pravidlo prohledávání směrovací tabulky (Longest Prefix Match):</strong>
          <ol>
            <li>Od <strong>nejvíce konkrétního k nejméně konkrétnímu</strong> (od největší délky prefixu k nejmenší).</li>
            <li>První se tedy vyhodnocuje <strong>host-specific route (<code>/32</code>)</strong>, pak konkrétní sítě (<code>/24</code>, <code>/22</code>…), a až jako <strong>poslední</strong> implicitní cesta <strong>default route (<code>0.0.0.0/0</code>)</strong>!</li>
            <li>Při stejné délce prefixu vzestupně dle hodnot bajtů IP adresy zleva doprava.</li>
          </ol>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>🌐 3. Vývoj Internetu, Autonomní systémy (AS) a Peering</h2>
      <ul>
        <li><strong>Raný Internet (2-úrovňová stromová struktura):</strong> Centrální <strong>core gateways</strong> (úplná informace, mluvily spolu protokolem <strong>GGP</strong>) + vnější <strong>non-core gateways</strong> (neúplná informace, mluvily s core protokolem <strong>EGP</strong>). Neškálovalo to!</li>
        <li><strong>Dnešní Internet – Autonomní systémy (AS):</strong> Dekompozice Internetu na oblasti (AS) s vlastním číslem (registruje <strong>IANA</strong>). Detailní topologie zůstává <strong>uvnitř AS</strong>, navenek AS inzeruje jen <strong>dostupnost svých rozsahů (CIDR bloků)</strong>.</li>
        <li><strong>Peering:</strong> Přímé propojení dvou AS, které obchází páteřní sítě (v ČR provozuje <strong>NIX.CZ</strong>).</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'CIDR & Tabulka',
      items: [
        { label: 'Číslo za lomítkem (/23)', value: 'Délka prefixu (bity masky)' },
        { label: 'Pořadí prohledávání tabulky', value: 'Od nejdelšího prefixu (/32 → /0)' },
        { label: 'První / poslední položka', value: 'Host-specific (/32) / Default (0.0.0.0/0)' },
        { label: 'Přechod k jinému ISP s CIDR', value: 'IP adresy se musí změnit' },
        { label: 'Nevhodný router → zpráva', value: 'ICMP Redirect' }
      ]
    },
    {
      title: 'Struktura Internetu',
      items: [
        { label: 'Raný Internet protokoly', value: 'Core↔Core: GGP · Core↔Non-core: EGP' },
        { label: 'Dnešní struktura', value: 'Autonomní systémy (AS) – neomezená topologie' },
        { label: 'Přímé propojení dvou AS', value: 'Peering (v ČR: NIX.CZ)' },
        { label: 'Registrace čísel AS', value: 'IANA' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Tabulka', front: 'V jakém pořadí se prohledává směrovací tabulka?', answer: 'Od nejvíce konkrétního (nejdelší prefix, např. /32 host-specific) k nejméně konkrétnímu (poslední je 0.0.0.0/0 default route).', note: 'Při shodném prefixu vzestupně po bajtech zleva.' },
    { tag: 'CIDR', front: 'Lze si dnes při přechodu k jinému providerovi téměř vždy ponechat IP adresy?', answer: 'Ne – díky CIDR a agregaci jsou IP adresy vázány na providera a při změně ISP se musí změnit.', note: 'Přidělování je hierarchické přes ISP.' },
    { tag: 'AS & Peering', front: 'Jak se jmenuje přímé propojení dvou autonomních systémů (a kdo ho v ČR provozuje)?', answer: 'Peering (v ČR sdružení NIX.CZ).', note: 'Obchází tranzit přes páteřní sítě.' }
  ]
});

// 16. SMĚROVACÍ PROTOKOLY: RIP, OSPF, IS-IS, BGP
window.STUDY_MODULES.push({
  id: 'routing-proto',
  order: 16,
  badge: 'Okruhy 37–40',
  title: 'Směrovací protokoly: RIP, OSPF, IS-IS a BGP',
  shortTitle: '16. RIP, OSPF, IS-IS, BGP',
  subtitle: 'IGP vs. EGP, Distance-Vector (RIP) vs. Link-State (OSPF, IS-IS) vs. Path-Vector (BGP) – metriky, porty, časovače a oblasti.',
  learnHtml: `
    <div class="card">
      <h2>📊 Přehled směrovacích protokolů (IGP vs. EGP)</h2>
      <p class="lead"><strong>IGP (Interior Gateway Protocols)</strong> směrují <strong>uvnitř</strong> jednoho AS (RIP, OSPF, IS-IS). <strong>EGP (Exterior Gateway Protocols)</strong> směrují <strong>mezi</strong> AS (dnes výhradně <strong>BGP</strong>).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Protokol</th><th>Typ / Algoritmus</th><th>Metrika</th><th>Transport / Adresa</th><th>Klíčová fakta do testu</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>RIPv1 / RIPv2 / RIPng</strong></td>
              <td>IGP · <strong>Distance-Vector</strong><br/>(Bellman-Ford)</td>
              <td>Počet přeskoků (<strong>max. 15</strong>, <strong>16 = nekonečno</strong>)</td>
              <td><strong>UDP port 520</strong> (démon <code>routed</code>)<br/>v1: broadcast · v2: multicast <code>224.0.0.9</code></td>
              <td>Updaty každých <strong>30 s</strong>, po <strong>180 s</strong> = metrika 16, po dalších <strong>120 s</strong> odstraněno. RIPv2 přidává <strong>CIDR, masky, autentizaci, Next Hop</strong>. RIPng = IPv6.</td>
            </tr>
            <tr>
              <td><strong>OSPF</strong> (v2 IPv4, v3 IPv6)</td>
              <td>IGP · <strong>Link-State</strong><br/>(<strong>Dijkstra / SPF</strong>)</td>
              <td>Cena linky (z rychlosti)</td>
              <td>Přímo nad <strong>IP (protokol 89)</strong><br/>Multicast <code>224.0.0.5</code> (všichni) a <code>224.0.0.6</code> (DR/BDR)</td>
              <td>Dělení na oblasti (<strong>Area 0 = povinná páteřní oblast!</strong>). Hello každých <strong>10 s</strong>, opakování LSA po <strong>30 min</strong>. 5 LSP paketů (Hello, DBD, LSR, LSU, LSAck). Podporuje load balancing.</td>
            </tr>
            <tr>
              <td><strong>IS-IS</strong></td>
              <td>IGP · <strong>Link-State</strong><br/>(Dijkstra)</td>
              <td>Cena linky</td>
              <td>Přímo na <strong>linkové vrstvě (L2)</strong></td>
              <td>Neutrální vůči IPv4/IPv6. <strong>Nevyžaduje Area 0</strong> (páteř tvoří směrovače Level 2, uvnitř oblasti Level 1, mezi nimi Level 1-2).</td>
            </tr>
            <tr>
              <td><strong>BGP</strong> (BGP-4, BGP-MP)</td>
              <td>EGP · <strong>Path-Vector</strong></td>
              <td><strong>AS-PATH</strong> + směrovací politiky (atributy)</td>
              <td><strong>TCP port 179</strong></td>
              <td>Sousedé (peers) konfigurováni <strong>ručně</strong>. Smyčky řeší zahozením cesty s vlastním číslem AS. <strong>KEEPALIVE každých 60 s</strong>. <strong>EBGP</strong> (mezi AS) vs. <strong>IBGP</strong> (uvnitř AS).</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  cheatGroups: [
    {
      title: 'RIP',
      items: [
        { label: 'Algoritmus / typ', value: 'Bellman-Ford / Distance-Vector' },
        { label: 'Max. přeskoků / nekonečno', value: '15 / 16' },
        { label: 'Port / démon', value: 'UDP 520 / routed' },
        { label: 'Časovače (update / timeout / GC)', value: '30 s / 180 s / +120 s' },
        { label: 'RIPv2 multicast / IPv6 verze', value: '224.0.0.9 / RIPng' }
      ]
    },
    {
      title: 'OSPF, IS-IS & BGP',
      items: [
        { label: 'OSPF algoritmus / IP číslo', value: 'Dijkstra (Link-State) / IP 89' },
        { label: 'OSPF páteřní oblast / Hello', value: 'Area 0 (povinná!) / 10 s' },
        { label: 'OSPF multicast', value: '224.0.0.5 (all) · 224.0.0.6 (DR/BDR)' },
        { label: 'IS-IS vrstva / Area 0', value: 'Linková (L2) / NEVYŽADUJE Area 0' },
        { label: 'BGP typ / port / keepalive', value: 'Path-Vector / TCP 179 / 60 s' }
      ]
    }
  ],
  flashcards: [
    { tag: 'RIP', front: 'Jakou metriku, port a časovače má RIP?', answer: 'Počet přeskoků (max 15, 16 = nedostupná), UDP port 520, update 30 s, nedostupnost 180 s, smazání +120 s.', note: 'RIPv2 používá multicast 224.0.0.9 a podporuje CIDR.' },
    { tag: 'OSPF vs IS-IS', front: 'Vyžaduje OSPF páteřní oblast Area 0? A co IS-IS?', answer: 'OSPF Area 0 vyžaduje (všechny oblasti se na ni připojují). IS-IS Area 0 nevyžaduje (páteř tvoří směrovače Level 2).', note: 'OSPF běží nad IP (89), IS-IS přímo na L2.' },
    { tag: 'BGP', front: 'Na jakém principu a portu pracuje BGP a jak brání smyčkám?', answer: 'Path-Vector nad TCP portem 179; smyčky vyloučí zahozením cesty, která v AS-PATH už obsahuje jeho vlastní číslo AS.', note: 'KEEPALIVE zprávy se posílají každých 60 s.' }
  ]
});

// 17. BONUS: NOVELL NETWARE, NDS A LDAP
window.STUDY_MODULES.push({
  id: 'netware',
  order: 17,
  badge: 'Starší okruhy (bonus)',
  title: 'Novell NetWare, NDS a LDAP',
  shortTitle: '17. NetWare, NDS, LDAP',
  subtitle: 'Doplňkové otázky ze starších zkoušek UTB: adresářová služba NDS, LDAP, jádro server.exe, NSS a tiskový systém NDPS.',
  learnHtml: `
    <div class="card">
      <h2>🗄️ Stručný přehled otázek k Novell NetWare & LDAP</h2>
      <p class="lead">Toto téma už není v hlavních moderních přednáškách, ale v databázi starších testů je k němu <strong>32 otázek</strong>. Tady máš rychlý klíč, abys je zvládl bez tipování:</p>
      <ul>
        <li><strong>LDAP (Lightweight Directory Access Protocol):</strong> Protokol umožňující klientům vzdáleně přistupovat k adresářovým informacím; je založen na doporučení <strong>X.500</strong>.</li>
        <li><strong>Základy NetWare:</strong> Síť typu <strong>client-to-server</strong>, server je <strong>dedikovaný</strong>. Jádro se jmenuje <code>server.exe</code> (spouští se z DOSu). Základní konfigurační soubory: <code>startup.ncf</code> a <code>autoexec.ncf</code>. Spustitelné soubory na serveru: <code>.nlm</code> (moduly) a <code>.ncf</code> (dávkové).</li>
        <li><strong>Systémová databáze a adresář:</strong> Od verze <strong>4.x</strong> zásadní změna → <strong>NDS (Novell Directory Services)</strong>, ve verzi 6 přejmenováno na <strong>eDirectory</strong>.
          <ul>
            <li><strong>Kontejnerové objekty:</strong> <code>C</code> (Country), <code>O</code> (Organization), <code>OU</code> (Organizational Unit).</li>
            <li><strong>Koncové (listové) objekty:</strong> uživatelé, servery, svazky, tiskárny… (např. na UTB: <code>UTB</code> = O, <code>FAI-ST</code> = OU, <code>NW-ORION</code> = server, <code>NW-ORION_DATA</code> = svazek, <code>SN: ...</code> = uživatel).</li>
          </ul>
        </li>
        <li><strong>Souborové systémy:</strong> Klasický založen na <strong>FAT</strong> (pro velké soubory vytváří <strong>Turbo FAT</strong>); novější je <strong>NSS (Novell Storage Services)</strong> – rychlejší připojení svazků, méně RAM, větší soubory/svazky.</li>
        <li><strong>Tisk:</strong> Klasický systém měl <strong>3 varianty</strong> připojení tiskárny; novější tiskový systém se jmenuje <strong>NDPS</strong> (Novell Distributed Print Services).</li>
        <li><strong>Klient ODI pro IPX/SPX:</strong> <code>MLID</code> + <code>LSL</code> + <code>IPXODI</code>. Licence NetWare 6.x jsou vázány na <strong>uživatele</strong> (ne na server).</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'NetWare & LDAP tahák',
      items: [
        { label: 'LDAP založen na', value: 'X.500' },
        { label: 'Jádro NetWare', value: 'server.exe' },
        { label: 'Konfigurační soubory', value: 'startup.ncf, autoexec.ncf' },
        { label: 'Databáze ve verzi 6', value: 'eDirectory (dříve NDS od v4)' },
        { label: 'Novější tiskový systém', value: 'NDPS (klasický měl 3 varianty)' },
        { label: 'Klient ODI', value: 'MLID + LSL + IPXODI' }
      ]
    }
  ],
  flashcards: [
    { tag: 'LDAP', front: 'Na jakém doporučení je založen protokol LDAP?', answer: 'X.500', note: 'Umožňuje vzdálený přístup k informacím v adresářové službě.' },
    { tag: 'NetWare', front: 'Jak se jmenuje jádro, konfigurační soubory a databáze NetWare 6?', answer: 'Jádro: server.exe · Config: startup.ncf, autoexec.ncf · Databáze v6: eDirectory', note: 'Spustitelné soubory na serveru jsou .nlm a .ncf.' }
  ]
});
