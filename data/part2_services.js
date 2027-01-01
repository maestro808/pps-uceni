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
      <p class="lead"><strong>DNS (Domain Name System)</strong> převádí doménová jména na IP adresy (<strong>přímý převod</strong>) i IP adresy zpět na jména (<strong>reverzní převod</strong>). Pracuje na principu <strong>klient (resolver) – server (name server)</strong>. Pozor: <strong>DNS resolver je obsažen na pracovní stanici i na samotném DNS serveru</strong> (protože DNS server se také dotazuje jiných DNS serverů).</p>
      <ul>
        <li><strong>Správa domén:</strong> Kořenovou doménu <code>.</code> spravuje <strong>IANA</strong> (zastřešuje <strong>ICANN</strong> v USA). Českou doménu <code>.cz</code> spravuje sdružení <strong>CZ.NIC</strong>.</li>
        <li><strong>Typický průběh dotazu:</strong> Pracovní stanice posílá <strong>lokálnímu DNS serveru dotaz rekurzivně</strong>; lokální DNS server se pak ptá <strong>kořenového serveru (<code>.</code>) a dalších nadřazených DNS serverů iterativně</strong> (odpovídají mu odkazy na další servery).</li>
      </ul>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Vlastnost dotazu</th><th>Rekurzivní postup</th><th>Iterativní postup</th></tr></thead>
          <tbody>
            <tr><td><strong>Jak funguje</strong></td><td>Server nezná odpověď, ale <strong>sám se ujme vyřízení</strong> a klientovi pošle až <strong>výslednou odpověď</strong>.</td><td>Server nezná odpověď a <strong>klientovi pošle jen odkaz na další DNS server</strong>.</td></tr>
            <tr><td><strong>Ukládání do cache</strong></td><td>Tazatel (i server) si <strong>může uložit získanou odpověď do cache paměti</strong>.</td><td><strong>Nemůže uložit</strong> výslednou odpověď do cache (dostal jen odkaz na jiný server).</td></tr>
            <tr><td><strong>Zátěž DNS serveru</strong></td><td><strong>Více zatěžuje</strong> dotazovaný DNS server.</td><td><strong>Méně zatěžuje</strong> dotazovaný DNS server.</td></tr>
            <tr><td><strong>Provoz v Internetu</strong></td><td>Opakované dotazy <strong>nezpůsobují vyšší síťový provoz</strong> v Internetu (vyřídí se z cache).</td><td>Opakované dotazy <strong>způsobují vyšší síťový provoz</strong> v Internetu.</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>3 typy DNS serverů:</strong>
          <ol>
            <li><strong>Primární (master):</strong> Určuje obsah domény, udržuje ho ručně správce, pro doménu právě <strong>jeden</strong>. Odpovědi jsou <strong>autoritativní</strong>.</li>
            <li><strong>Sekundární (slave):</strong> Záloha primárního (stahuje kopii zóny), nesmí data sám měnit. Odpovědi jsou také <strong>autoritativní</strong>.</li>
            <li><strong>Pomocný (caching):</strong> Pamatuje si minulé dotazy v cache; odpovědi jsou <strong>neautoritativní</strong> (bez záruky). Výpis cache ve Windows: <code>ipconfig /displaydns</code>.</li>
          </ol>
        </li>
        <li><strong>DDNS (Dynamický DNS):</strong> Zařízení, která <strong>nemají statickou IP adresu</strong>, mohou mít funkční doménové jméno v kterémkoliv okamžiku <strong>pouze v DDNS</strong> (zařízení samo hlásí svou aktuální IP serveru). <strong>Základ dynamického doménového jména</strong> si uživatel volí <strong>dle doménových jmen DDNS poskytovatelů</strong> (např. <code>mojekamera.ddns.net</code>).</li>
      </ul>
    </div>

    <div class="card">
      <h2>🐧 2. Unixová služba BIND (démon <code>named</code>)</h2>
      <p><strong>BIND (Berkeley Internet Name Domain)</strong> je DNS služba na Linuxu/Unixu. Zabezpečuje ji démon <strong><code>named</code></strong>. <strong>Nejnovější verze BINDu je verze 9</strong> (předcházely jí verze 8 a starý BIND 4). DNS server BIND používá <strong>2 hlavní typy souborů</strong>: <strong>konfigurační soubor</strong> a <strong>zónové soubory</strong>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Soubor</th><th>Kam patří</th><th>Co obsahuje</th></tr></thead>
          <tbody>
            <tr><td><code>/etc/resolv.conf</code></td><td>Resolver (klient)</td><td>Doména (<code>domain ...</code>) a IP adresy DNS serverů (<code>nameserver ...</code>) v pořadí dotazování.</td></tr>
            <tr><td><code>/etc/host.conf</code></td><td>Resolver (klient)</td><td>Pořadí prohledávání: <code>order hosts bind</code> nebo <code>order bind hosts</code>.</td></tr>
            <tr><td><code>/etc/hosts</code></td><td>Resolver (klient)</td><td>Lokální tabulka <code>IP adresa – doménové jméno – alias</code>.</td></tr>
            <tr><td><code>named.conf</code></td><td>Démon <code>named</code> (konfigurační soubor BIND 8/9)</td><td>Hlavní konfigurace serveru (<code>options, zone, include, logging</code>); typy zón v BIND 8/9: <strong><code>master</code>, <code>slave</code>, <code>hint</code></strong>. <em>Starší BIND 4 používal <code>named.boot</code>!</em></td></tr>
            <tr><td><code>named.root</code></td><td>Démon <code>named</code> (zóna <code>hint</code>)</td><td>Seznam 13 kořenových serverů (<code>A.ROOT-SERVERS.NET</code> až <code>M.ROOT-SERVERS.NET</code>) pro kořenovou doménu <code>"."</code>.</td></tr>
            <tr><td><code>named.local</code></td><td>Démon <code>named</code> (zónový soubor)</td><td>Reverzní zónový soubor pro lokální smyčku (<code>127.0.0.1</code> / <code>localhost</code>).</td></tr>
            <tr><td><code>named.hosts</code> / <code>named.rev</code></td><td>Démon <code>named</code> (zónové soubory)</td><td>Přímé převody (jméno → IP) / reverzní převody (IP → jméno, doména <code>in-addr.arpa</code> s obrácenými oktety).</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Jak v testu poznat ukázku konfigurace a verzi BINDu</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Ukázka v testu</th><th>Kam patří / verze</th></tr></thead>
          <tbody>
            <tr><td><code>order hosts bind</code> nebo <code>order bind hosts</code></td><td><strong>Konfigurační soubor resolveru</strong> (<code>/etc/host.conf</code>)</td></tr>
            <tr><td><code>primary firma.cz firma.named</code><br/><code>secondary podnik.cz 192.168.42.68 podnik.named</code><br/><code>primary 101.168.192.in-addr.arpa firma.rev</code></td><td>Konfigurační soubor name serveru – <strong>BIND 4</strong> (<code>named.boot</code>; klíčová slova <code>primary</code> / <code>secondary</code> / <code>cache</code> bez složených závorek)</td></tr>
            <tr><td><code>zone "spszl.cz" { type slave; file "spszl.cz"; masters { 195.113.174.2; }; };</code><br/><code>zone "96.113.195.in-addr.arpa" { type master; file "195.113.96"; };</code></td><td><strong>Konfigurační soubor name serveru</strong> – <strong>BIND 8</strong> (a 9, <code>named.conf</code>; bloky <code>zone "..." { type ...; };</code>)</td></tr>
            <tr><td><code>zone "." { type hint; file "named.root"; };</code></td><td>Definuje <strong>kořenovou doménu</strong> (<code>.</code>) v <code>named.conf</code></td></tr>
            <tr><td><code>www.fyzika IN CNAME fyzika</code><br/><code>astra IN A 195.178.91.130</code></td><td><strong>Zónový soubor</strong> (<code>named.hosts</code>)</td></tr>
          </tbody>
        </table>
      </div>

      <h3>Typy DNS záznamů a hlavička SOA</h3>
      <p>Formát řádku zónového souboru: <code>jméno | platnost (TTL) | třída (IN) | typ | data</code>. <strong>Typ</strong> musí být uveden vždy; jméno bez tečky na konci se bere relativně k doméně.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ</th><th>Význam</th><th>Příklad / poznámka</th></tr></thead>
          <tbody>
            <tr><td><code>SOA</code></td><td>Start of Authority (<strong>hlavička zónového souboru</strong>)</td><td>Obsahuje 7 povinných údajů (viz níže). <strong>Po každé změně zóny nutno zvýšit <code>serial</code>!</strong></td></tr>
            <tr><td><code>NS</code></td><td>Name Server</td><td>Odkaz na autoritativní DNS server pro doménu.</td></tr>
            <tr><td><code>MX</code></td><td>Mail Exchanger</td><td>Odkaz na poštovní server pro doručování e-mailů domény.</td></tr>
            <tr><td><code>A</code> / <code>AAAA</code></td><td>Address</td><td><strong>A</strong> = IPv4 adresa, <strong>AAAA</strong> = IPv6 adresa.</td></tr>
            <tr><td><code>CNAME</code></td><td>Canonical Name</td><td>Odkaz na alias (přezdívku) jiného doménového jména.</td></tr>
            <tr><td><code>PTR</code></td><td>Pointer</td><td>Odkaz na doménové jméno v reverzním zónovém souboru (IP → jméno).</td></tr>
            <tr><td><code>HINFO</code></td><td>Host Information</td><td>Hardware a operační systém hosta.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="callout info">
        <strong>📋 7 informací v hlavičce SOA (Start of Authority):</strong>
        <ol>
          <li><strong>Jméno primárního serveru</strong> pro doménu (<code>mname</code>)</li>
          <li><strong>E-mailová adresa správce domény</strong> (<code>rname</code> – místo <code>@</code> se píše tečka)</li>
          <li><strong>Sériové číslo</strong> zóny (<code>serial</code> – verze souboru)</li>
          <li><strong>Refresh:</strong> délka intervalu, po kterém si má sekundární server zjistit na primárním, zda nedošlo ke změnám v doméně</li>
          <li><strong>Retry:</strong> délka intervalu pro opakovaný pokus o kontakt s primárním serverem (když předchozí selhal)</li>
          <li><strong>Expiry:</strong> délka intervalu, po kterém sekundární server zruší (zneplatní) doménu, pokud se mu nepodařilo spojit s primárním serverem</li>
          <li><strong>Minimum (TTL):</strong> délka intervalu, po kterém musí být údaj ze zónového souboru odstraněn z cache serverů</li>
        </ol>
      </div>
      <p><strong>Direktivy zónového souboru:</strong> <code>$TTL</code> (výchozí platnost), <code>$ORIGIN</code> (změna aktuální domény pro <code>@</code>), <code>$INCLUDE</code> (vložení souboru). <strong>Identifikace dotazovaného DNS serveru a ověření DNS:</strong> příkaz <strong><code>nslookup</code></strong>.</p>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Základy & Dotazy',
      items: [
        { label: 'Kořen / .cz spravuje', value: 'IANA (ICANN) / CZ.NIC' },
        { label: 'Kde je DNS resolver?', value: 'Na pracovní stanici i na DNS serveru' },
        { label: 'Rekurzivní dotaz', value: 'Zjistí sám, lze cache, ↑ zátěž serveru, ↓ provoz' },
        { label: 'Iterativní dotaz', value: 'Odkáže dál, nelze cache, ↓ zátěž serveru, ↑ provoz' },
        { label: 'Lokální vs. kořenový dotaz', value: 'Lokální rekurzivně · Kořenový iterativně' },
        { label: '3 typy DNS serverů', value: 'Primární (master), Sekundární (slave), Pomocný (caching)' },
        { label: 'DDNS (dynamická IP)', value: 'Doména jen v DDNS; základ dle DDNS poskytovatelů' },
        { label: 'Příkaz k identifikaci DNS serveru', value: 'nslookup' }
      ]
    },
    {
      title: 'BIND & Soubory',
      items: [
        { label: 'Služba / Démon / Nejnovější verze', value: 'BIND / named / verze 9' },
        { label: '2 typy souborů BINDu', value: 'Konfigurační soubor + zónové soubory' },
        { label: 'Soubory démona named (4)', value: 'named.conf, named.root, named.local, named.hosts' },
        { label: 'Soubory resolveru (3)', value: 'hosts, host.conf, resolv.conf' },
        { label: 'Typy zón v BIND 8/9', value: 'master, slave, hint' },
        { label: 'BIND 4 vs. BIND 8/9 syntaxe', value: 'primary/secondary (4) vs. zone "..." { type ...; } (8/9)' },
        { label: 'zone "." { type hint; ... }', value: 'Kořenová doména (named.root)' },
        { label: 'order hosts bind / bind hosts', value: 'Konfigurační soubor resolveru (/etc/host.conf)' }
      ]
    },
    {
      title: 'DNS záznamy & SOA',
      items: [
        { label: 'A / AAAA / CNAME / PTR', value: 'IPv4 / IPv6 / Alias / Reverzní (IP → jméno)' },
        { label: 'MX / NS / SOA / HINFO', value: 'Pošta / DNS server / Hlavička zóny / HW+OS' },
        { label: 'SOA obsahuje (7 položek)', value: 'Primární DNS, e-mail správce, serial, refresh, retry, expiry, minimum (cache)' }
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
      <p class="lead"><strong>DHCP (Dynamic Host Configuration Protocol, 1993, RFC 1531)</strong> automaticky přiděluje síťové parametry klientům <strong>staticky i dynamicky</strong>. Je <strong>zpětně kompatibilní se starším BootP (Boot Protocol)</strong>, který uměl přidělovat adresy <strong>pouze staticky</strong>.</p>
      <ul>
        <li><strong>Statické přidělování na DHCP:</strong> Správce musí k IP adrese koncového zařízení přidělit jeho <strong>MAC adresu</strong> (rezervace <code>MAC → IP</code>).</li>
        <li><strong>Dynamické přidělování:</strong> Klient dostane IP z rozsahu na omezenou <strong>dobu výpůjčky (lease)</strong>; obnovuje se typicky po <strong>polovině pronajaté doby</strong>. <strong>Pozor:</strong> Dynamické přidělování <strong>nelze použít, pokud má koncové zařízení záznam v DNS</strong> (při změně IP by DNS ukazoval chybně). U důležitých serverů se doporučuje nastavit IP ručně.</li>
        <li><strong>Parametry přidělované DHCP serverem podle scénáře:</strong>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Scénář sítě</th><th>Povinné parametry od DHCP</th></tr></thead>
              <tbody>
                <tr><td><strong>Izolovaná LAN</strong> (1 síť, bez DNS a NTP)</td><td><strong>IP adresa</strong> + <strong>maska sítě (délka prefixu)</strong></td></tr>
                <tr><td><strong>Více LAN bez Internetu, bez DNS a NTP</strong></td><td><strong>IP adresa</strong> + <strong>maska sítě (submaska)</strong> + <strong>IP adresa brány (gateway)</strong></td></tr>
                <tr><td><strong>Více LAN s připojením do Internetu</strong></td><td><strong>IP adresa</strong> + <strong>maska sítě (délka prefixu)</strong> + <strong>IP adresa brány</strong> + <strong>IP adresa DNS serveru</strong></td></tr>
              </tbody>
            </table>
          </div>
          Pomocí DHCP <strong>je možné předat i doménové jméno pro LAN</strong> (a volitelně NTP, WINS aj.).
        </li>
        <li><strong>DHCP server může pracovat i pro více LAN:</strong> DHCP klient hledá server pomocí <strong>broadcastu</strong>, který směrovač běžně nepropustí. Na směrovači se proto povolí <strong>DHCP Relay (přenos DHCP broadcastů)</strong>, který broadcast převede na <strong>unicast</strong> s adresou DHCP serveru.</li>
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
        { label: 'DHCP vs. BootP', value: 'DHCP: staticky i dynamicky (kompatibilní s BootP) · BootP: jen staticky' },
        { label: 'Statické přidělení na DHCP', value: 'K IP adrese nutno přiřadit MAC adresu' },
        { label: 'Kdy nelze dynamické DHCP?', value: 'Pokud má koncové zařízení záznam v DNS' },
        { label: 'Izolovaná LAN potřebuje', value: 'IP adresa + maska (délka prefixu)' },
        { label: 'Více LAN bez DNS/Internetu', value: 'IP adresa + maska + brána (gateway)' },
        { label: 'Více LAN s Internetem', value: 'IP + maska + brána + DNS server' },
        { label: 'Doménové jméno / Více LAN', value: 'DHCP umí předat doménu i obsloužit více LAN (DHCP Relay)' }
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
      <p class="lead">E-mailový provoz je obecně typu <strong>klient – server (client to server)</strong>. Zásadní je rozlišovat protokol pro <strong>odesílání (SMTP)</strong> a protokoly pro <strong>příjem / přenos pošty ke klientovi (POP3, IMAP4)</strong>. <strong>Šifrovaný přenos dat umožňují všechny tři protokoly (SMTP, POP3 i IMAP4).</strong></p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Protokol</th><th>Směr / použití</th><th>Nešifrovaný port</th><th>Šifrovaný port</th><th>Klíčová vlastnost</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>SMTP</strong><br/><em>Simple Mail Transfer Protocol</em></td>
              <td>Odesílání (klient → server i <strong>přenos mezi poštovními servery</strong>)</td>
              <td><strong>25</strong> <em>(server–server, lze STARTTLS)</em></td>
              <td><strong>465</strong> <em>(klient–server, vždy šifrováno)</em></td>
              <td>Aby fungovalo <strong>SMTP šifrování</strong>, <strong>musí být šifrované oba konce</strong> komunikace!</td>
            </tr>
            <tr>
              <td><strong>POP3</strong><br/><em>Post Office Protocol v3</em></td>
              <td>Stažení pošty (server → klient)</td>
              <td><strong>110</strong></td>
              <td><strong>995</strong></td>
              <td>Ve výchozím nastavení po stažení zprávu <strong>na serveru smaže</strong>.</td>
            </tr>
            <tr>
              <td><strong>IMAP4</strong><br/><em>Internet Message Access Protocol v4</em></td>
              <td>Přenos a přístup k e-mailům (server → klient)</td>
              <td><strong>143</strong></td>
              <td><strong>993</strong></td>
              <td>Ve výchozím nastavení: <strong>po stažení se mail na serveru nemaže</strong>, umožňuje <strong>synchronizaci na všech klientech</strong> se stejným účtem, a <strong>po smazání na klientovi se smaže i na serveru a na všech ostatních klientech</strong>.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout info">
        <strong>📥 Kdy cílový poštovní server přijme e-mail při přeposílání mezi servery?</strong>
        <ul>
          <li>Cílový poštovní server <strong>pracuje pro doménu</strong> v cílové e-mailové adrese (dle záznamu <code>MX</code>).</li>
          <li>Adresát <strong>má na cílovém serveru účet roven jménu</strong> v cílové adrese <em>(nebo je cílová adresa <strong>vedena v rozesílacím seznamu</strong> na cílovém serveru)</em>.</li>
          <li>Adresát <strong>nemá plný účet</strong> (zaplněnou kvótu schránky) na cílovém poštovním serveru.</li>
        </ul>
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
        { label: 'Typ e-mailového provozu', value: 'Client to server (klient – server)' },
        { label: 'SMTP (odesílání & server↔server)', value: '25 (plain/STARTTLS) · 465 (SSL)' },
        { label: 'Podmínka SMTP šifrování', value: 'Musí být šifrované oba konce' },
        { label: 'POP3 (stažení – maže)', value: '110 (plain) · 995 (SSL)' },
        { label: 'IMAP4 (přenos pošty – sync)', value: '143 (plain) · 993 (SSL); nemaže po stažení, maže všude při smazání' },
        { label: 'Šifrování podporují', value: 'Všechny tři: SMTP, POP3, IMAP4' },
        { label: 'Přijetí mailu cílovým serverem', value: 'Správná doména + existuje účet (nebo rozesílací seznam) + není plný účet' }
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
      <p class="lead"><strong>NAT (Network Address Translation, 1994, RFC 1631)</strong> za chodu překládá <strong>privátní (lokální) IP adresy</strong> (RFC 1918: <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>) na <strong>veřejné (unikátní) IP adresy</strong> na <strong>rozhraní mezi privátní sítí a veřejným Internetem</strong>.</p>
      <ul>
        <li><strong>Vlastnosti NATu:</strong> <strong>Šetří veřejné IPv4 adresy</strong>, <strong>poskytuje zabezpečení</strong> (skrývá vnitřní síť), <strong>je součástí proxy serverů</strong> a používá se na rozhraní privátní sítě a Internetu. <strong>NAT 1:N je však pouze dočasným řešením nedostatku veřejných IPv4 adres</strong> (trvalým řešením je IPv6).</li>
        <li><strong>Kde najdeme NAT/PAT:</strong> <strong>Směrovač (router)</strong>, <strong>bezdrátové AP</strong>, <strong>proxy server</strong>, firewall, Linux (<code>iptables</code>), Windows (softwarová součást <strong>WinRoute</strong>).</li>
      </ul>
      <h3>Srovnání typů NAT: 1:1 (statický/dynamický) vs. 1:N (PAT)</h3>
      <p><strong>V praxi se nejvíce používá NAT 1:N, tedy PAT (Port Address Translation).</strong></p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ NAT</th><th>Mapování adres</th><th>Co se překládá</th><th>Šetří veřejné IP?</th><th>Dostupnost z vnější sítě</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Statický NAT 1:1</strong></td>
              <td>Privátní adresy jsou <strong>pevně přiřazeny</strong> k vnějším adresám (1 privátní = 1 veřejná)</td>
              <td><strong>Jen IP adresy</strong> (čísla portů se nemění)</td>
              <td><strong>Nešetří</strong></td>
              <td><strong>Ano – pouze u statického NATu 1:1</strong> mohou být vnitřní privátní adresy přímo přístupné z vnější sítě!</td>
            </tr>
            <tr>
              <td><strong>Dynamický NAT 1:1</strong></td>
              <td>Privátní adresy jsou <strong>dynamicky přiřazovány</strong> z poolu vnějších adres</td>
              <td><strong>Jen IP adresy</strong> (čísla portů se nemění)</td>
              <td><strong>Může šetřit</strong> (nekomunikují všichni naráz)</td>
              <td><strong>Ne</strong> (privátní adresy nejsou přístupné z vnější sítě)</td>
            </tr>
            <tr>
              <td><strong>PAT = NAT 1:N</strong><br/><em>(nejpoužívanější!)</em></td>
              <td>Všechny privátní adresy jsou překládány na <strong>1 jedinou vnější adresu</strong></td>
              <td><strong>IP adresy i porty</strong> (mění se i čísla portů)</td>
              <td><strong>Ano (šetří nejvíce)</strong></td>
              <td><strong>Ne</strong> (přístup jen přes <strong>Port forwarding</strong>)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Detail k PAT (kdy se mění zdrojový port):</strong> Zdrojový port se musí změnit, když od 2 a více různých zařízení v LAN odejdou pakety se <strong>stejným zdrojovým portem</strong> dříve, než se vrátí odpovědi (Cisco router pak přičte +1, např. <code>50000 → 50001</code>).</li>
        <li><strong>Port forwarding:</strong> Umožní zpřístupnit službu/server na neveřejné IP adrese z Internetu (přesměrování konkrétního portu veřejné IP dovnitř).</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'NAT & PAT',
      items: [
        { label: 'Zkratka NAT', value: 'Network Address Translation' },
        { label: 'Privátní rozsahy (RFC 1918)', value: '10/8 · 172.16/12 · 192.168/16' },
        { label: 'V praxi nejpoužívanější', value: 'NAT 1:N = PAT (dočasné řešení nedostatku IPv4)' },
        { label: 'Překlad u NAT 1:1 vs. PAT', value: 'NAT 1:1: jen IP · PAT: IP adresy i porty' },
        { label: 'Přístup z vnější sítě', value: 'Pouze u statického NATu 1:1 (u PAT jen port forwarding)' },
        { label: 'Kde najdeme NAT/PAT', value: 'Směrovač, bezdrátové AP, proxy server' },
        { label: 'OS nástroje (přednáška)', value: 'Windows: WinRoute · Linux: IPTables' }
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
      <p class="lead"><strong>VLAN (Virtual LAN)</strong> slouží k <strong>logickému rozdělení sítě nezávisle na fyzickém uspořádání sítě</strong>. Výchozí stav na switchi: všechny porty jsou <strong>přístupové (netagované)</strong> ve <strong>VLAN 1</strong>.</p>
      <ul>
        <li><strong>Přístupový port (Access):</strong> Pro připojení koncových uzlů, patří jen do <strong>jedné VLAN</strong> (výjimka: IP telefon s připojeným PC – simulace trunku se 2 VLAN: hlasová + datová).</li>
        <li><strong>Trunk port:</strong> Zařazen do <strong>více VLAN současně</strong> (propojení switch↔switch nebo switch↔router). Informace o VLAN se v trunku přenáší pomocí <strong>tagu (802.1Q)</strong>.</li>
        <li><strong>Výhody VLAN:</strong> <strong>Sníží se počet broadcastů</strong> (menší broadcastová doména), vyšší bezpečnost, snazší správa (přesun bez přepojování kabelů), oddělení provozu (management, VoIP).</li>
        <li><strong>4 kritéria zařazování komunikace do VLAN:</strong>
          <ol>
            <li><strong>Podle portu na přepínači</strong></li>
            <li><strong>Podle zdrojové MAC adresy</strong></li>
            <li><strong>Podle protokolu (3. vrstva OSI)</strong> – např. TCP/IP, IPX/SPX, AppleTalk</li>
            <li><strong>Podle autentizace</strong> – uživatel se ověří pomocí protokolu <strong>IEEE 802.1x (RADIUS server)</strong> a přiřadí do VLAN</li>
          </ol>
        </li>
        <li><strong>Směrování mezi VLAN:</strong>
          <ul>
            <li>Na <strong>L2 přepínači nelze</strong> směrovat data mezi VLAN; na <strong>L3 přepínači ano</strong>.</li>
            <li><strong>4 způsoby, jak směrovat mezi dvěma VLAN na jednom přepínači:</strong>
              (1) použít <strong>L3 přepínač</strong>,
              (2) <strong>L2 přepínač napojený trunkem na směrovač</strong>,
              (3) <strong>L2 přepínač napojený trunkem na L3 přepínač</strong>,
              (4) <strong>L2 přepínač napojený pomocí dvou netrunkovaných linek na směrovač</strong> (jedna linka za každou VLAN).
            </li>
          </ul>
        </li>
        <li><strong>IP adresy ve VLANech (častý chyták v testu!):</strong>
          <ul>
            <li><strong>Dvě izolované VLAN</strong> (nekomunikují spolu): IP adresy sítí <strong>mohou být odlišné, ale nemusí</strong> (klidně stejné rozsahy).</li>
            <li><strong>Dvě propojené VLAN</strong> (posílají si data): IP adresy sítí <strong>musí být odlišné v každém případě</strong>!</li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>🏷️ 2. Rámec IEEE 802.1Q</h2>
      <p>Ethernetový rámec se rozšíří o <strong>4 bajty (tag)</strong> vložené hned <strong>za zdrojovou MAC adresu</strong>:</p>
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
        { label: 'Účel / Efekt VLAN', value: 'Logické rozdělení sítě · Sníží počet broadcastů' },
        { label: 'Výchozí VLAN všech portů', value: 'VLAN 1 (přístupové, netagované)' },
        { label: 'Přenos info o VLAN / Standard', value: 'Tag · IEEE 802.1Q (+4 B za zdroj. MAC, VID 12 b = 4096 VLAN)' },
        { label: 'Zařazení do VLAN (4 kritéria)', value: 'Port · Zdrojová MAC · Protokol L3 · Autentizace 802.1x (RADIUS)' },
        { label: 'Směrování na L2 vs. L3 switchi', value: 'L2 neumí · L3 umí' },
        { label: 'Jak směrovat mezi 2 VLAN', value: 'L3 switch · L2+trunk→router/L3 switch · L2+2 netrunk. linky→router' },
        { label: 'IP adresy: izolované vs. propojené', value: 'Izolované: mohou/nemusí být různé · Propojené: MUSÍ být odlišné' }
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
      <p class="lead"><strong>VPN (Virtual Private Network)</strong> slouží k <strong>vzájemnému propojení počítačů nebo celých sítí pomocí veřejné sítě</strong> (Internetu) prostřednictvím technologie <strong>síťový tunel</strong>. Pokud spojíme dvě sítě v odlehlých pobočkách firmy, uživatelé mají v obou sítích pocit, <strong>že pracují v jedné síti u všech síťových služeb</strong>.</p>
      <p>VPN lze provozovat na <strong>4 vrstvách 5vrstvého modelu TCP/IP</strong>: <strong>linkové (2.)</strong>, <strong>internetové (3.)</strong>, <strong>transportní (4.)</strong> a <strong>aplikační (5.)</strong> (nikoli na fyzické 1. vrstvě).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Vrstva (5vrstvý TCP/IP)</th><th>Protokoly a platformy VPN (přesně z přednášky!)</th></tr></thead>
          <tbody>
            <tr><td><strong>2. Linková vrstva (L2)</strong></td><td><strong>Protokoly:</strong> <strong>PPTP</strong> (Point-to-Point Tunneling Protocol), <strong>L2TP</strong> (Layer 2 Tunneling Protocol)<br/><strong>Současné platformy:</strong> <strong>Frame Relay</strong>, <strong>ATM</strong> (Asynchronous Transfer Mode)</td></tr>
            <tr><td><strong>3. Internetová / síťová vrstva (L3)</strong></td><td><strong>IPsec</strong>, <strong>IPoverIP</strong>, <strong>GRE</strong> (Generic Routing Encapsulation – vyvinulo Cisco)</td></tr>
            <tr><td><strong>4. a 5. Transportní a aplikační vrstva</strong></td><td><strong>SSL</strong> (Secure Socket Layer) a jeho nástupce <strong>TLS</strong> (Transport Layer Security)</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Šifrování:</strong> Pokud VPN používáme k posílání <strong>citlivých firemních dat</strong>, <strong>šifrování by mělo být</strong> vždy zapnuto (samotný tunel, např. čistý GRE, totiž šifrování nezaručuje).</li>
        <li><strong>Scénáře použití:</strong>
          <ol>
            <li><strong>Vzdálený přístup (Remote Access):</strong> Notebook z Internetu se přes SW VPN klienta připojí na firemní VPN server (koncentrátor / router / chytrý firewall).</li>
            <li><strong>Propojení dvou sítí (Site-to-Site / POP):</strong> Ke spojení dvou sítí pomocí VPN potřebujeme <strong>2 směrovače</strong> (po jednom na každé straně tunelu). <em>Pozor:</em> v obou propojených pobočkách jsou typicky <strong>různé IP subsítě</strong> (směruje se mezi nimi přes tunel).</li>
          </ol>
        </li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'VPN: princip & vrstvy',
      items: [
        { label: 'Technologie / Účel VPN', value: 'Síťový tunel · Propojení PC nebo sítí přes veřejnou síť' },
        { label: 'Vrstvy TCP/IP pro VPN (4)', value: 'Linková (2.), Internetová (3.), Transportní (4.), Aplikační (5.)' },
        { label: '2. vrstva (protokoly / platformy)', value: 'PPTP, L2TP · Platformy: Frame Relay, ATM' },
        { label: '3. vrstva (internetová)', value: 'IPsec, IPoverIP, GRE (Cisco)' },
        { label: '4. a 5. vrstva (transp./aplik.)', value: 'SSL, TLS' },
        { label: 'Propojení 2 sítí / Citlivá data', value: 'Potřeba 2 směrovače · Šifrování by mělo být' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Vrstvy', front: 'Které VPN protokoly patří na linkovou, síťovou a transportní/aplikační vrstvu?', answer: 'Linková: PPTP, L2TP · Síťová: IPsec, IPoverIP, GRE · Transportní/aplikační: SSL, TLS', note: 'GRE vyvinula firma Cisco.' }
  ]
});
