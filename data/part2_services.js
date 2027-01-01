window.STUDY_MODULES = window.STUDY_MODULES || [];

// 7. DNS A BIND
window.STUDY_MODULES.push({
  id: 'dns',
  order: 7,
  badge: 'Okruhy 10–12',
  title: 'DNS: adresace, servery a Unixová služba BIND',
  shortTitle: '7. DNS a BIND',
  subtitle: 'Hierarchie domén, iterativní vs. rekurzivní dotazy, typy serverů, soubory BINDu, záznamy (SOA, NS, MX, A, AAAA, CNAME, PTR) a DDNS.',
  learnHtml: `
    <div class="card">
      <h2>🌍 1. Princip DNS, domény a vyřizování dotazů</h2>
      <p class="lead"><strong>DNS (Domain Name System)</strong> převádí doménová jména na IP adresy (<strong>přímý převod</strong>) i IP adresy zpět na jména (<strong>reverzní převod</strong>). Pracuje na principu <strong>klient (resolver) – server (name server)</strong>.</p>
      <ul>
        <li><strong>Správa domén:</strong> Kořenovou doménu <code>.</code> spravuje <strong>IANA</strong> (zastřešuje <strong>ICANN</strong> v USA). Českou doménu <code>.cz</code> spravuje sdružení <strong>CZ.NIC</strong>.</li>
        <li><strong>Vyřizování dotazů:</strong>
          <ul>
            <li><strong>Iterativní:</strong> Pokud server nezná odpověď, <strong>odkáže klienta na jiný DNS server</strong> (dá mu „tip“, koho se ptát dál).</li>
            <li><strong>Rekurzivní:</strong> Server <strong>sám zjistí odpověď</strong> (zeptá se ostatních) a klientovi vrátí až <strong>konečný výsledek</strong>.</li>
          </ul>
        </li>
        <li><strong>3 kategorie DNS serverů:</strong>
          <ol>
            <li><strong>Primární (master):</strong> Určuje obsah domény, udržuje ho ručně správce, pro doménu právě <strong>jeden</strong>. Odpovědi jsou <strong>autoritativní</strong>.</li>
            <li><strong>Sekundární (slave):</strong> Záloha primárního (stahuje kopii zóny), nesmí data sám měnit. Odpovědi jsou také <strong>autoritativní</strong>.</li>
            <li><strong>Pomocný (caching):</strong> Pamatuje si minulé dotazy v cache; odpovědi jsou <strong>neautoritativní</strong> (bez záruky). Výpis cache ve Windows: <code>ipconfig /displaydns</code>.</li>
          </ol>
        </li>
        <li><strong>DDNS (Dynamický DNS):</strong> Databázi neplní správce, ale sám DDNS server podle IP adresy zasílané zařízením (např. domácí kamera na dynamické veřejné IP).</li>
      </ul>
    </div>

    <div class="card">
      <h2>🐧 2. Unixová služba BIND (démon <code>named</code>)</h2>
      <p><strong>BIND (Berkeley Internet Name Domain)</strong> je nejčastější DNS server na Linuxu/Unixu (démon <code>named</code>, verze 8/9).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Soubor</th><th>Kde patří</th><th>Co obsahuje</th></tr></thead>
          <tbody>
            <tr><td><code>/etc/resolv.conf</code></td><td>Klient (resolver)</td><td>Doména (<code>domain ...</code>) a IP adresy DNS serverů (<code>nameserver ...</code>) v pořadí dotazování.</td></tr>
            <tr><td><code>/etc/host.conf</code></td><td>Klient (resolver)</td><td>Pořadí prohledávání: <code>order hosts bind</code> (nejdřív /etc/hosts, pak DNS).</td></tr>
            <tr><td><code>/etc/hosts</code></td><td>Klient (lokální)</td><td>Lokální tabulka <code>IP adresa – doménové jméno – alias</code>.</td></tr>
            <tr><td><code>named.conf</code></td><td>Server (BIND 8/9)</td><td>Hlavní konfigurace serveru (příkazy <code>options, zone, include, logging</code>; zóny <code>master, slave, hint</code>). <em>Starší BIND 4 používal <code>named.boot</code>!</em></td></tr>
            <tr><td><code>named.root</code></td><td>Server (zóna hint)</td><td>Seznam 13 kořenových serverů <code>A.ROOT-SERVERS.NET</code> až <code>M.ROOT-SERVERS.NET</code>.</td></tr>
            <tr><td><code>named.hosts</code> / <code>named.rev</code></td><td>Server (zónové soubory)</td><td>Přímé převody (jméno → IP) / reverzní převody (IP → jméno, doména <code>in-addr.arpa</code> s obrácenými oktety).</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Typy DNS záznamů v zónovém souboru</h3>
      <p>Formát řádku: <code>jméno | platnost (TTL) | třída (IN) | typ | data</code>. <strong>Typ</strong> musí být uveden vždy; jméno bez tečky na konci se bere relativně k doméně.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ</th><th>Význam</th><th>Příklad / poznámka</th></tr></thead>
          <tbody>
            <tr><td><code>SOA</code></td><td>Start of Authority (hlavička zóny)</td><td>Obsahuje <code>mname, rname (místo @ je tečka!), serial, refresh, retry, expiry, minimum</code>. <strong>Po každé změně zóny nutno zvýšit <code>serial</code>!</strong></td></tr>
            <tr><td><code>NS</code></td><td>Name Server</td><td>Autoritativní DNS server pro doménu.</td></tr>
            <tr><td><code>MX</code></td><td>Mail Exchanger</td><td>Poštovní server pro doručování e-mailů domény.</td></tr>
            <tr><td><code>A</code> / <code>AAAA</code></td><td>Address</td><td><strong>A</strong> = IPv4 adresa, <strong>AAAA</strong> = IPv6 adresa.</td></tr>
            <tr><td><code>CNAME</code></td><td>Canonical Name</td><td>Alias (přezdívka) jiného doménového jména.</td></tr>
            <tr><td><code>PTR</code></td><td>Pointer</td><td>Reverzní záznam (IP adresa → jméno hosta).</td></tr>
            <tr><td><code>HINFO</code></td><td>Host Information</td><td>Hardware a operační systém hosta.</td></tr>
          </tbody>
        </table>
      </div>
      <p><strong>Direktivy zónového souboru:</strong> <code>$TTL</code> (výchozí platnost), <code>$ORIGIN</code> (změna aktuální domény pro <code>@</code>), <code>$INCLUDE</code> (vložení souboru). <strong>Ověření DNS:</strong> příkaz <code>nslookup</code>.</p>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Základy & Servery',
      items: [
        { label: 'Kořen / .cz spravuje', value: 'IANA (ICANN) / CZ.NIC' },
        { label: 'Iterativní vs. Rekurzivní', value: 'Odkáže dál / Zjistí sám výsledek' },
        { label: 'Autoritativní servery', value: 'Primární (master) + Sekundární (slave)' },
        { label: 'Neautoritativní server', value: 'Pomocný (caching)' },
        { label: 'Démon BINDu', value: 'named' }
      ]
    },
    {
      title: 'Konfigurace BIND',
      items: [
        { label: 'BIND 4 vs. BIND 8/9', value: 'named.boot vs. named.conf' },
        { label: 'Klientské soubory (3)', value: 'resolv.conf, host.conf, hosts' },
        { label: 'order hosts bind patří do', value: '/etc/host.conf' },
        { label: 'Po změně zóny nutno zvýšit', value: 'serial (v SOA)' },
        { label: 'Reverzní doména', value: 'in-addr.arpa (obrácené bajty IP)' }
      ]
    },
    {
      title: 'DNS záznamy',
      items: [
        { label: 'A / AAAA', value: 'IPv4 / IPv6 adresa' },
        { label: 'CNAME / PTR', value: 'Alias / Reverzní (IP → jméno)' },
        { label: 'MX / NS / SOA', value: 'Pošta / Name server / Hlavička zóny' },
        { label: 'HINFO', value: 'HW a OS hosta' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Dotazy', front: 'Jaký je rozdíl mezi iterativním a rekurzivním DNS dotazem?', answer: 'Iterativní: server odkáže klienta na jiný DNS server. Rekurzivní: server sám zjistí výsledek a vrátí ho klientovi.', note: 'Resolver posílá svému DNS serveru typicky rekurzivní dotaz.' },
    { tag: 'BIND', front: 'Jaký je rozdíl mezi named.boot a named.conf?', answer: 'named.boot patří ke starému BIND 4; named.conf k BIND 8 a 9.', note: 'V testu bývají ukázky syntaxe obou verzí (BIND 4 má „primary ...“, BIND 8/9 má „zone ... { type master; }“).' },
    { tag: 'Soubory', front: 'K čemu slouží /etc/resolv.conf a /etc/host.conf?', answer: 'resolv.conf: IP adresy DNS serverů a doména. host.conf: pořadí prohledávání (order hosts bind).', note: 'Lokální tabulka IP–jméno je /etc/hosts.' },
    { tag: 'Záznamy', front: 'K čemu slouží záznamy A, AAAA, CNAME, PTR a MX?', answer: 'A=IPv4, AAAA=IPv6, CNAME=alias, PTR=reverzní (IP→jméno), MX=poštovní server.', note: 'Po změně zóny se musí zvýšit serial v SOA.' }
  ]
});

// 8. DHCP
window.STUDY_MODULES.push({
  id: 'dhcp',
  order: 8,
  badge: 'Okruh 14',
  title: 'DHCP (IPv4 & IPv6)',
  shortTitle: '8. DHCP (IPv4 & IPv6)',
  subtitle: 'Statické i dynamické přidělování, předchůdce BootP, parametry, komunikace přes směrovač a 3 režimy v IPv6.',
  learnHtml: `
    <div class="card">
      <h2>🏷️ 1. IPv4 DHCP a jeho předchůdce BootP</h2>
      <p class="lead"><strong>DHCP (Dynamic Host Configuration Protocol, 1993, RFC 1531)</strong> automaticky přiděluje síťové parametry klientům. Je zpětně kompatibilní se starším <strong>BootP</strong>, který ale uměl přidělovat adresy <strong>pouze staticky</strong> (tabulka MAC → IP).</p>
      <ul>
        <li><strong>Dynamické přidělování:</strong> Klient dostane IP z rozsahu na omezenou <strong>dobu výpůjčky (lease)</strong>. Výpůjčka se obnovuje typicky po <strong>polovině pronajaté doby</strong>.</li>
        <li><strong>Parametry přidělované DHCP serverem:</strong>
          <ul>
            <li>Pro práci v <strong>izolované LAN</strong> stačí: <strong>IP adresa + maska sítě</strong>.</li>
            <li>Pro práci ve <strong>více sítích / Internetu</strong> navíc: <strong>IP výchozí brány (gateway)</strong> a <strong>IP DNS serveru</strong> (příp. název domény, WINS, NTP).</li>
          </ul>
        </li>
        <li><strong>Servery:</strong> U důležitých serverů se doporučuje nastavit IP <strong>ručně</strong> (aby při výpadku DHCP serveru nevypadly).</li>
        <li><strong>DHCP server pro více sítí:</strong> DHCP klient hledá server pomocí <strong>broadcastu</strong>, který směrovač běžně nepropustí. Na směrovači se proto povolí <strong>DHCP Relay (přenos DHCP broadcastů)</strong>, který broadcast převede na <strong>unicast</strong> s adresou DHCP serveru.</li>
      </ul>
    </div>

    <div class="card">
      <h2>🌐 2. Dynamické přidělování globální unicastové adresy v IPv6</h2>
      <p>V IPv6 existují <strong>3 způsoby</strong> – liší se podle toho, odkud host bere IP adresu a odkud DNS:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Režim IPv6</th><th>Odkud bere IPv6 adresu?</th><th>Odkud bere DNS a doménu?</th><th>Odkud bere bránu?</th></tr></thead>
          <tbody>
            <tr><td><strong>1. Bez DHCP (jen router / SLAAC)</strong></td><td>Prefix <code>/64</code> od routeru + host si dogeneruje část (<strong>EUI-64</strong> nebo náhodně)</td><td>V rozšířené verzi od routeru</td><td>Link-local od routeru</td></tr>
            <tr><td><strong>2. Bezstavový DHCPv6</strong></td><td>Od routeru (SLAAC) – bezstavový DHCP adresy <strong>nepřiděluje ani neeviduje</strong></td><td>Z <strong>bezstavového DHCP serveru</strong></td><td>Link-local od routeru</td></tr>
            <tr><td><strong>3. Stavový DHCPv6</strong></td><td>Ze <strong>stavového DHCP serveru</strong> (eviduje výpůjčky, obdoba IPv4 DHCP)</td><td>Ze <strong>stavového DHCP serveru</strong></td><td>Vždy link-local od routeru!</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  cheatGroups: [
    {
      title: 'IPv4 DHCP',
      items: [
        { label: 'Předchůdce (jen staticky)', value: 'BootP' },
        { label: 'Obnova výpůjčky', value: 'Po polovině doby výpůjčky' },
        { label: 'Izolovaná LAN potřebuje', value: 'IP adresa + maska' },
        { label: 'Více sítí / Internet navíc', value: 'Výchozí brána + DNS' },
        { label: 'Přes směrovač (DHCP relay)', value: 'Broadcast převeden na unicast' }
      ]
    },
    {
      title: 'IPv6 DHCP',
      items: [
        { label: 'Generování host části (SLAAC)', value: 'EUI-64 nebo náhodně' },
        { label: 'Bezstavový DHCPv6', value: 'Nedává IP, dává jen DNS/doménu' },
        { label: 'Stavový DHCPv6', value: 'Dává IP i DNS, eviduje výpůjčky' },
        { label: 'Adresu brány v IPv6 dává vždy', value: 'Router (link-local)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'BootP vs DHCP', front: 'Jaký je hlavní rozdíl mezi BootP a DHCP?', answer: 'BootP umí přidělovat IP jen staticky (tabulka MAC/IP); DHCP umí staticky i dynamicky na dobu výpůjčky.', note: 'DHCP je zpětně kompatibilní s BootP.' },
    { tag: 'Parametry', front: 'Jaké parametry stačí pro izolovanou LAN vs. pro přístup do více sítí/Internetu?', answer: 'Izolovaná LAN: IP + maska. Více sítí/Internet: navíc brána (gateway) a DNS server.', note: 'Lze předat i název domény pro LAN.' },
    { tag: 'IPv6', front: 'Jaký je rozdíl mezi bezstavovým a stavovým DHCPv6 serverem?', answer: 'Bezstavový nedává IP adresy (jen DNS/doménu), IP si host složí z prefixu routeru (EUI-64). Stavový přiděluje IP i eviduje výpůjčky.', note: 'Adresu brány (link-local) dostává host vždy od routeru.' }
  ]
});

// 9. ELEKTRONICKÁ POŠTA
window.STUDY_MODULES.push({
  id: 'mail',
  order: 9,
  badge: 'Okruh 15',
  title: 'Elektronická pošta (SMTP, POP3, IMAP4)',
  shortTitle: '9. E-mail (SMTP/POP3/IMAP)',
  subtitle: 'Odesílání vs. příjem zpráv, čísla šifrovaných i nešifrovaných portů a rozdíl mezi POP3 a IMAP4.',
  learnHtml: `
    <div class="card">
      <h2>✉️ Protokoly a porty elektronické pošty</h2>
      <p class="lead">E-mail funguje na principu <strong>klient – server</strong>. Zásadní je rozlišovat protokol pro <strong>odesílání (SMTP)</strong> a protokoly pro <strong>příjem (POP3, IMAP4)</strong>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Protokol</th><th>Směr / použití</th><th>Nešifrovaný port</th><th>Šifrovaný port</th><th>Klíčová vlastnost</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>SMTP</strong><br/><em>Simple Mail Transfer Protocol</em></td>
              <td>Odesílání (klient → server i <strong>server ↔ server</strong>)</td>
              <td><strong>25</strong> <em>(server–server, lze STARTTLS)</em></td>
              <td><strong>465</strong> <em>(klient–server, vždy šifrováno)</em></td>
              <td>Cílový server přijme mail pro doménu ze záznamu <strong>MX</strong>.</td>
            </tr>
            <tr>
              <td><strong>POP3</strong><br/><em>Post Office Protocol v3</em></td>
              <td>Příjem (server → klient)</td>
              <td><strong>110</strong></td>
              <td><strong>995</strong></td>
              <td>Ve výchozím nastavení po stažení zprávu <strong>na serveru smaže</strong>.</td>
            </tr>
            <tr>
              <td><strong>IMAP4</strong><br/><em>Internet Message Access Protocol v4</em></td>
              <td>Příjem (server → klient)</td>
              <td><strong>143</strong></td>
              <td><strong>993</strong></td>
              <td>Zprávy <strong>ponechá na serveru</strong> → synchronizace na více zařízeních! Smazání na jednom klientu ji smaže i na serveru a ostatních klientech.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>🧠 Mnemotechnika na porty:</strong>
        <br/>• <strong>SMTP:</strong> <code>25</code> (plain) / <code>465</code> (SSL)
        <br/>• <strong>POP3:</strong> <code>110</code> (plain) / <code>995</code> (SSL)
        <br/>• <strong>IMAP4:</strong> <code>143</code> (plain) / <code>993</code> (SSL) — všimni si: <em>IMAP má 4 písmena → 143, šifrovaný 993; POP3 má 3 → 995!</em>
      </div>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Porty a protokoly',
      items: [
        { label: 'SMTP (odesílání)', value: '25 (plain/STARTTLS) · 465 (SSL)' },
        { label: 'POP3 (příjem – maže)', value: '110 (plain) · 995 (SSL)' },
        { label: 'IMAP4 (příjem – sync)', value: '143 (plain) · 993 (SSL)' },
        { label: 'Přenos server ↔ server', value: 'SMTP (primárně port 25)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Porty', front: 'Jaké porty používají SMTP, POP3 a IMAP4 (nešifrovaný / šifrovaný)?', answer: 'SMTP: 25 / 465 · POP3: 110 / 995 · IMAP4: 143 / 993', note: 'Port 465 je určen pro klient→server a je vždy šifrovaný.' },
    { tag: 'POP3 vs IMAP', front: 'Jaký je hlavní rozdíl mezi POP3 a IMAP4?', answer: 'POP3 zprávu po stažení na serveru ve výchozím nastavení smaže; IMAP4 ji nechá na serveru a synchronizuje napříč klienty.', note: 'Oba jsou chráněny jménem a heslem.' }
  ]
});

// 10. NAT A PAT
window.STUDY_MODULES.push({
  id: 'nat',
  order: 10,
  badge: 'Okruh 16',
  title: 'NAT a PAT (překlad adres a portů)',
  shortTitle: '10. NAT a PAT',
  subtitle: 'Privátní vs. veřejné IP (RFC 1918), NAT 1:1 vs. NAT 1:N (PAT), kdy se mění zdrojový port a port forwarding.',
  learnHtml: `
    <div class="card">
      <h2>🔄 Jak funguje NAT a PAT</h2>
      <p class="lead"><strong>NAT (Network Address Translator, 1994, RFC 1631)</strong> za chodu překládá <strong>privátní (lokální) IP adresy</strong> (RFC 1918: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>) na <strong>veřejné (unikátní) IP adresy</strong> na rozhraní mezi LAN a Internetem.</p>
      <ul>
        <li><strong>Výhody:</strong> Šetří veřejné IPv4 adresy (u NAT 1:N / M:N) a zvyšuje bezpečnost (privátní adresy „nejsou vidět“ z Internetu).</li>
        <li><strong>Kde běží:</strong> Router, bezdrátový AP, proxy server, firewall, Linux (<code>iptables</code>), Windows (WinRoute).</li>
      </ul>
      <h3>NAT 1:N = PAT (Port Address Translator)</h3>
      <ul>
        <li>Všechny privátní adresy z LAN se překládají na <strong>1 jedinou veřejnou IP adresu</strong> (adresu WAN rozhraní routeru).</li>
        <li><strong>Kdy se mění i číslo zdrojového portu?</strong> Jen tehdy, když od 2 a více různých zařízení v LAN odejdou pakety se <strong>stejným zdrojovým portem</strong> dříve, než se vrátí odpovědi! (Cisco router pak přičte +1, např. <code>50000 → 50001</code>). Jinak se port nemění.</li>
        <li><strong>Port forwarding:</strong> Umožní zpřístupnit službu/server na neveřejné IP adrese z Internetu (přesměrování konkrétního portu veřejné IP dovnitř).</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'NAT & PAT',
      items: [
        { label: 'Privátní rozsahy (RFC 1918)', value: '10/8 · 172.16/12 · 192.168/16' },
        { label: 'NAT 1:N se nazývá', value: 'PAT (Port Address Translator)' },
        { label: 'Kdy PAT mění port?', value: 'Jen při kolizi stejných zdroj. portů' },
        { label: 'Zpřístupnění vnitřního serveru', value: 'Port forwarding' },
        { label: 'OS nástroje (přednáška)', value: 'Linux: IPTables · Win: WinRoute' }
      ]
    }
  ],
  flashcards: [
    { tag: 'PAT', front: 'Mění PAT (NAT 1:N) číslo zdrojového portu u každého paketu?', answer: 'Ne – jen když dojde ke kolizi (2 zařízení pošlou paket se stejným zdrojovým portem dřív, než přijde odpověď).', note: 'Cisco přičte +1 (např. 50000 → 50001).' },
    { tag: 'NAT', front: 'Jak zpřístupníš server s privátní IP adresou za NATem z Internetu?', answer: 'Pomocí Port forwardingu (přesměrování portu na směrovači).', note: 'Bez toho nejsou privátní adresy z Internetu dostupné.' }
  ]
});

// 11. VLAN A 802.1Q
window.STUDY_MODULES.push({
  id: 'vlan',
  order: 11,
  badge: 'Okruh 17',
  title: 'VLAN a rámec IEEE 802.1Q',
  shortTitle: '11. VLAN a 802.1Q',
  subtitle: 'Logické rozdělení LAN, přístupový port vs. trunk, tagování (4 B, 12bit VID = 4096 VLAN) a směrování mezi VLAN.',
  learnHtml: `
    <div class="card">
      <h2>🧩 1. Co jsou VLAN a k čemu slouží</h2>
      <p class="lead"><strong>VLAN (Virtual LAN)</strong> umožňuje <strong>logicky rozdělit</strong> fyzickou síť na více izolovaných sítí nezávisle na tom, kde jsou počítače fyzicky zapojené. Výchozí stav na switchi: všechny porty jsou <strong>přístupové (netagované)</strong> ve <strong>VLAN 1</strong>.</p>
      <ul>
        <li><strong>Přístupový port (Access):</strong> Pro připojení koncových uzlů, patří jen do <strong>jedné VLAN</strong> (výjimka: IP telefon s připojeným PC – simulace trunku se 2 VLAN: hlasová + datová).</li>
        <li><strong>Trunk port:</strong> Zařazen do <strong>více VLAN současně</strong> (propojení switch↔switch nebo switch↔router). Rámce v trunku nesou <strong>tag 802.1Q</strong>.</li>
        <li><strong>Směrování mezi VLAN:</strong> Různé VLAN jsou samostatné sítě → pro směrování mezi nimi <strong>musí mít různé IP podsítě</strong> a potřebují <strong>směrovač</strong> nebo <strong>L3 přepínač</strong>!</li>
        <li><strong>Výhody VLAN:</strong> menší broadcastová doména, vyšší bezpečnost, snazší správa (přesun bez přepojování kabelů), oddělení provozu (management, VoIP), lepší využití portů (ne však snížení celkového počtu portů, kromě VoIP).</li>
        <li><strong>Zařazování do VLAN:</strong> podle portu, podle zdrojové MAC, podle protokolu L3, nebo autentizací <strong>IEEE 802.1x (RADIUS)</strong>.</li>
      </ul>
    </div>

    <div class="card">
      <h2>🏷️ 2. Rámec IEEE 802.1Q</h2>
      <p>Ethernetový rámec se rozšíří o <strong>4 bajty</strong> vložené hned <strong>za zdrojovou MAC adresu</strong>:</p>
      <ul>
        <li><strong>TPI (Tag Protocol Identifier):</strong> <strong>2 B</strong> (hodnota <code>0x8100</code>)</li>
        <li><strong>TCI (Tag Control Info):</strong> <strong>2 B</strong> – obsahuje <code>Pri</code> (priorita 3b), <code>CFI</code> (1b) a <strong>VID (VLAN ID – 12 bitů)</strong> → teoreticky <strong>2¹² = 4096 VLAN</strong> na jedné fyzické LAN!</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'VLAN & 802.1Q',
      items: [
        { label: 'Výchozí VLAN všech portů', value: 'VLAN 1 (přístupové, netagované)' },
        { label: 'Access vs. Trunk', value: '1 VLAN (koncové uzly) / více VLAN (tag)' },
        { label: 'Standard tagování', value: 'IEEE 802.1Q (+4 B za zdroj. MAC)' },
        { label: 'Části 4B tagu', value: 'TPI (2 B) + TCI (2 B: Pri, CFI, VID)' },
        { label: 'Délka VID / max. VLAN', value: '12 bitů / 4096 VLAN' },
        { label: 'Komunikace mezi VLAN', value: 'Router nebo L3 switch + různé IP subsítě' }
      ]
    }
  ],
  flashcards: [
    { tag: '802.1Q', front: 'O kolik bajtů rozšíří 802.1Q ethernetový rámec, kam se vkládá a kolik VLAN umožňuje?', answer: 'O 4 bajty (TPI 2B + TCI 2B) za zdrojovou MAC adresu; 12bitový VID umožňuje teoreticky 4096 VLAN.', note: 'TCI obsahuje Pri, CFI a VID.' },
    { tag: 'Porty', front: 'Jaký je rozdíl mezi přístupovým (access) portem a trunkem?', answer: 'Access patří jen do 1 VLAN (netagované rámce pro PC); Trunk přenáší více VLAN (tagované rámce mezi přepínači/směrovači).', note: 'Výjimka u access: IP telefon + PC (2 VLAN).' }
  ]
});

// 12. VPN
window.STUDY_MODULES.push({
  id: 'vpn',
  order: 12,
  badge: 'Okruh 18',
  title: 'VPN (Virtual Private Network)',
  shortTitle: '12. VPN',
  subtitle: 'Síťové tunely přes veřejný Internet, rozdělení protokolů podle vrstev TCP/IP (L2TP, PPTP, IPsec, GRE, SSL/TLS) a scénáře použití.',
  learnHtml: `
    <div class="card">
      <h2>🔒 Princip VPN a vrstvy TCP/IP</h2>
      <p class="lead"><strong>VPN (Virtual Private Network)</strong> vytváří zabezpečený <strong>síťový tunel</strong> přes veřejnou nedůvěryhodnou síť (Internet), takže se počítače nebo pobočky chovají, jako by byly v jedné uzavřené privátní síti.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Vrstva TCP/IP</th><th>Protokoly VPN (přesně z přednášky!)</th></tr></thead>
          <tbody>
            <tr><td><strong>Linková vrstva (L2)</strong></td><td><strong>PPTP</strong> (Point-to-Point Tunneling Protocol), <strong>L2TP</strong> (Layer 2 Tunneling Protocol)</td></tr>
            <tr><td><strong>Internetová / síťová vrstva (L3)</strong></td><td><strong>IPsec</strong>, <strong>IPoverIP</strong>, <strong>GRE</strong> (Generic Routing Encapsulation – vyvinulo Cisco)</td></tr>
            <tr><td><strong>Transportní a aplikační vrstva (L4–L7)</strong></td><td><strong>SSL</strong> (Secure Socket Layer) a jeho nástupce <strong>TLS</strong> (Transport Layer Security)</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Scénáře použití:</strong>
          <ol>
            <li><strong>Vzdálený přístup (Remote Access):</strong> Notebook z Internetu se přes SW VPN klienta připojí na firemní VPN server (koncentrátor / router / chytrý firewall).</li>
            <li><strong>Propojení sítí (Site-to-Site / POP):</strong> Propojení dvou poboček firmy přes Internet. <em>Pozor:</em> v obou propojených pobočkách jsou typicky <strong>různé IP subsítě</strong> (směruje se mezi nimi přes tunel).</li>
          </ol>
        </li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'VPN podle vrstev',
      items: [
        { label: 'Linková vrstva (L2)', value: 'PPTP, L2TP' },
        { label: 'Síťová vrstva (L3)', value: 'IPsec, IPoverIP, GRE (Cisco)' },
        { label: 'Transportní / Aplikační', value: 'SSL, TLS' },
        { label: 'VPN server může být', value: 'VPN koncentrátor, router, firewall' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Vrstvy', front: 'Které VPN protokoly patří na linkovou, síťovou a transportní/aplikační vrstvu?', answer: 'Linková: PPTP, L2TP · Síťová: IPsec, IPoverIP, GRE · Transportní/aplikační: SSL, TLS', note: 'GRE vyvinula firma Cisco.' }
  ]
});
