window.STUDY_MODULES = window.STUDY_MODULES || [];

// 13. FIREWALLY
window.STUDY_MODULES.push({
  id: 'firewall',
  order: 13,
  badge: 'Okruh 19',
  title: 'Firewally',
  shortTitle: '13. Firewally',
  subtitle: 'Hardwarové vs. softwarové firewally; paketové, stavové, aplikační (proxy) a hloubkové/inteligentní firewally – vrstvy OSI a co který kontroluje.',
  learnHtml: `
    <div class="card">
      <h2>🛡️ Typy firewallů (podle provedení a funkčnosti)</h2>
      <p class="lead">Podle provedení dělíme firewally na <strong>hardwarové</strong> (jednoúčelová síťová zařízení) a <strong>softwarové</strong> (běží jako program pod operačním systémem). Podle toho, jak hluboko síťový provoz kontrolují, rozlišujeme <strong>4 základní typy</strong>:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ firewallu</th><th>Vrstva OSI</th><th>Typická činnost (co kontroluje)</th><th>Kontroluje obsah paketů?</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Paketový</strong> (ACL v routerech)</td>
              <td><strong>3. (IP) a 4. (TCP/UDP)</strong></td>
              <td><strong>Kontroluje IP adresy</strong> a <strong>kontroluje porty</strong> jednotlivých paketů (bez paměti na předchozí provoz).</td>
              <td>❌ Ne</td>
            </tr>
            <tr>
              <td><strong>Stavový</strong> (Stateful Inspection)</td>
              <td><strong>3. a 4. vrstva</strong></td>
              <td><strong>Kontroluje IP adresy</strong>, <strong>kontroluje porty</strong> a navíc <strong>kontroluje stav spojení</strong> (pamatuje si jej dokonce i u bezstavových protokolů <strong>UDP a ICMP</strong>).</td>
              <td>❌ Ne</td>
            </tr>
            <tr>
              <td><strong>Aplikační</strong> (Proxy)</td>
              <td>Aplikační (L7)</td>
              <td>Obsahuje klientskou i serverovou část aplikace – <strong>navazuje nové spojení a v něm dodržuje komunikační standardy</strong>.</td>
              <td>❌ Ne <em>(dle přednášky!)</em></td>
            </tr>
            <tr>
              <td><strong>Hloubkový a inteligentní</strong></td>
              <td>Stavová inspekce + L7 obsah</td>
              <td><strong>Kontroluje datovou část paketů na známé řetězce</strong> (signatury útoků) a <strong>ověřuje dodržování standardů protokolů a standardů aplikací</strong>.</td>
              <td>✅ <strong>Ano!</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="callout tip">
        <strong>Pozor na rozdíl v testu:</strong> <strong>Paketový</strong> kontroluje jen <em>IP adresy + porty</em>. <strong>Stavový</strong> kontroluje <em>IP adresy + porty + stav spojení</em>. <strong>Aplikační</strong> <em>navazuje nové spojení</em> a dodržuje v něm komunikační standardy. Teprve <strong>hloubkový a inteligentní</strong> kontroluje <em>datovou část paketů na známé řetězce</em> a ověřuje standardy protokolů i aplikací.
      </div>
      <p>Nejvíce napadány jsou webové služby <strong>HTTP (TCP port 80)</strong> a <strong>HTTPS (TCP port 443)</strong>.</p>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Firewally',
      items: [
        { label: 'Dělení firewallů', value: 'Hardwarové a Softwarové' },
        { label: 'Paketový firewall (L3/L4)', value: 'Kontroluje IP adresy a porty (nečte obsah)' },
        { label: 'Stavový firewall (L3/L4)', value: 'Kontroluje IP adresy, porty a stav spojení (i UDP/ICMP)' },
        { label: 'Aplikační firewall (Proxy)', value: 'Navazuje nové spojení a dodržuje v něm komunikační standardy' },
        { label: 'Hloubkový a inteligentní', value: 'Kontroluje datovou část paketů na známé řetězce + ověřuje standardy protokolů a aplikací' },
        { label: 'Nejvíce napadané porty', value: 'HTTP (80) a HTTPS (443)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Firewally', front: 'Který typ firewallu kontroluje datovou část paketů na známé řetězce a ověřuje standardy protokolů i aplikací?', answer: 'Hloubkový a inteligentní firewall.', note: 'Paketový, stavový ani běžný aplikační proxy vlastní obsah paketů nekontrolují.' },
    { tag: 'Stavový', front: 'Co přesně kontroluje stavový firewall (a na jakých vrstvách pracuje)?', answer: 'Kontroluje IP adresy, porty a stav spojení (3. a 4. vrstva OSI; stav sleduje i u bezstavových UDP a ICMP).', note: 'Paketový naproti tomu kontroluje jen IP adresy a porty.' },
    { tag: 'Aplikační', front: 'Jaká je typická činnost aplikačního firewallu (proxy)?', answer: 'Navazuje nové spojení a v něm dodržuje komunikační standardy.', note: 'Obsahuje klientskou i serverovou část aplikace.' }
  ]
});

// 14. UPS A ZÁKLADNÍ SÍŤOVÉ PŘÍKAZY
window.STUDY_MODULES.push({
  id: 'ups-cmd',
  order: 14,
  badge: 'Okruhy 20–21',
  title: 'UPS & Základní síťové příkazy',
  shortTitle: '14. UPS & Příkazy',
  subtitle: 'Typy UPS (Off-line, Line-interactive, On-line), AVR (boost/buck/bypass), VRLA akumulátory a diagnostické příkazy (ping, tracert, nslookup, ipconfig, route).',
  learnHtml: `
    <div class="card">
      <h2>🔋 1. UPS (Uninterruptible Power Supply)</h2>
      <p class="lead">Základní typy UPS jsou tři: <strong>Off-line</strong>, <strong>Line-interactive</strong> (Line-interaktiv) a <strong>On-line</strong>. Výstupní výkon UPS se uvádí ve <strong>VA</strong> (voltampérech), kapacita akumulátoru v <strong>Ah</strong>.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Typ UPS</th><th>Princip a blokové schéma</th><th>Klíčové vlastnosti do testu</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>Off-line</strong><br/>(Standby)</td>
              <td>Při napájení ze sítě jde proud přímo (přes filtr F) na výstup; při výpadku se relé přepne na střídač (S) napájený z akumulátoru.</td>
              <td>Nejlevnější, malá prodleva při přepnutí; pro běžná PC.</td>
            </tr>
            <tr>
              <td><strong>Line-interactive</strong><br/>(Line-interaktiv)</td>
              <td>V hlavní cestě má obvod <strong>AVR</strong> (Automatic Voltage Regulator) s <strong>1 transformátorem</strong>, který koriguje napětí: <strong>boost</strong> (korekce podpětí) a <strong>buck</strong> (korekce přepětí).</td>
              <td><strong>Nejlépe stabilizuje podpětí a přepětí, aniž by odebíral energii z akumulátoru!</strong></td>
            </tr>
            <tr>
              <td><strong>On-line</strong><br/>(Double conversion)</td>
              <td>Energie jde <strong>vždy</strong> přes usměrňovač (U) → DC meziobvod (s připojenou baterií) → střídač (S) → výstup (dvojitá konverze). <strong>Nulová doba přepnutí!</strong></td>
              <td><strong>Nejstabilnější hodnoty napětí (U), frekvence (f) i průběhu napětí</strong> na výstupu. Při stejném výkonu [VA] má <strong>„největší akumulátor“ a tím i největší rozměry</strong>. Pro servery.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="callout tip">
        <strong>Jak poznat schéma On-line UPS na obrázku v testu:</strong>
        <ul>
          <li><strong>On-line (normální provoz):</strong> Hlavní proudová cesta vede ze sítě do <strong>usměrňovače (U)</strong> a z něj přímo do <strong>střídače (S)</strong> na výstup; akumulátor je připojen na stejnosměrný meziobvod mezi U a S (dobíjí se jen, když není na 100 %).</li>
          <li><strong>On-line při vypnutém napájení ze sítě:</strong> Schéma je stejné (U + akumulátor + S + bypass větev), ale <strong>vstup ze sítě a usměrňovač (U) jsou neaktivní / přerušené</strong> – barevná (aktivní) cesta proudu vede <strong>jen z akumulátoru přímo do střídače (S) a na výstup</strong>.</li>
        </ul>
      </div>

      <ul>
        <li><strong>Přetížení UPS:</strong> Pokud UPS zatížíš nad stanovený výstupní výkon, signalizuje stav <strong>overload</strong> a aktivuje se obvod <strong>bypass</strong> (přemostění přímo na síť, aby se nepoškodil střídač).</li>
        <li><strong>Obvody AVR (1 transformátor):</strong> <strong>boost</strong> = korekce <strong>podpětí</strong>, <strong>buck</strong> = korekce <strong>přepětí</strong>, <strong>bypass</strong> = reakce na <strong>přetížení UPS</strong>.</li>
        <li><strong>Olověný akumulátor v UPS:</strong> Složení elektrod je <strong>Pb – PbO<sub>2</sub></strong>, jedná se o bezúdržbový akumulátor typu <strong>VRLA (Valve Regulated Lead Acid)</strong> – provedení <strong>AGM</strong> nebo <strong>gelové</strong> (NE automobilové zaplavené ani EFB!).</li>
        <li><strong>Komunikace UPS se serverem (pro bezpečné vypnutí):</strong> <strong>COM, USB nebo Ethernet</strong> (přes Ethernet lze vypnout více serverů z jedné UPS – ale na UPS musí být zapojen i <strong>switch</strong>!).</li>
      </ul>
    </div>

    <div class="card">
      <h2>💻 2. Základní příkazy pro ověření síťových funkcí</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Úkol</th><th>Windows</th><th>Linux</th><th>Poznámka</th></tr></thead>
          <tbody>
            <tr><td><strong>Ověření aktivity vzdáleného síťového rozhraní</strong></td><td><code>ping</code></td><td><code>ping</code></td><td><code>ping 127.0.0.1</code> = lokální rozhraní. První paket může vypršet (time out), než <strong>ARP</strong> zjistí MAC adresu!</td></tr>
            <tr><td><strong>Výpis routerů, přes které jdou data k cílovému počítači</strong></td><td><code>tracert</code></td><td><code>traceroute</code></td><td>Trasuje cestu paketů a vypíše jednotlivé směrovače (hopy) po cestě.</td></tr>
            <tr><td><strong>Ověření činnosti DNS serveru</strong> (přímý i reverzní překlad)</td><td><code>nslookup</code></td><td><code>nslookup</code></td><td>Vypíše výchozí DNS server a ověří překlad jmen na IP adresy (a zpět).</td></tr>
            <tr><td><strong>Výpis konfigurace síťových rozhraní</strong></td><td><code>ipconfig</code></td><td><code>ifconfig</code> (Wi-Fi: <code>iwconfig</code>)</td><td>Ve Windows <code>ipconfig /displaydns</code> vypíše DNS cache.</td></tr>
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
        { label: 'Typy UPS', value: 'Off-line · Line-interaktiv · On-line' },
        { label: 'Výstupní výkon / kapacita', value: 'VA / Ah' },
        { label: 'Složení akumulátoru', value: 'Pb – PbO₂ (VRLA – Valve Regulated Lead Acid: AGM / gel)' },
        { label: 'Line-interactive & AVR', value: '1 transformátor · stabilizuje podpětí/přepětí bez vybíjení baterie' },
        { label: 'boost / buck / bypass', value: 'Podpětí / Přepětí / Přetížení UPS (signalizuje overload)' },
        { label: 'On-line UPS (nejlepší)', value: 'Nejstabilnější U, f a průběh · nulové přepnutí · největší akumulátor a rozměry při stejném VA' },
        { label: 'Komunikace UPS ↔ server', value: 'COM, USB, Ethernet (+ switch na UPS!)' }
      ]
    },
    {
      title: 'Síťové příkazy',
      items: [
        { label: 'Aktivita vzdáleného rozhraní', value: 'ping (lokální karta: ping 127.0.0.1)' },
        { label: 'Výpis routerů po cestě', value: 'tracert (Win) / traceroute (Linux)' },
        { label: 'Ověření činnosti DNS', value: 'nslookup' },
        { label: 'Konfigurace síť. rozhraní', value: 'ipconfig (Win) / ifconfig, iwconfig (Linux)' },
        { label: 'Směrovací tabulka na PC', value: 'route print (Win) / route (Linux)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'UPS', front: 'Co znamená boost, buck, bypass a overload u UPS? Kolik transformátorů má AVR?', answer: 'boost = korekce podpětí, buck = korekce přepětí, bypass = přetížení UPS (signalizováno jako overload). AVR má 1 transformátor.', note: 'Line-interactive stabilizuje podpětí/přepětí bez odběru z akumulátoru.' },
    { tag: 'UPS', front: 'Která UPS má nejstabilnější U, f a průběh napětí, a zároveň největší akumulátor a rozměry při stejném výkonu [VA]?', answer: 'On-line UPS (dvojitá konverze).', note: 'Má nulovou dobu přepnutí.' },
    { tag: 'UPS', front: 'Jaké je složení olověného akumulátoru v UPS a co znamená zkratka VRLA?', answer: 'Pb – PbO₂; VRLA = Valve Regulated Lead Acid (provedení AGM nebo gelové).', note: 'Výkon se udává ve VA, kapacita v Ah.' },
    { tag: 'Příkazy', front: 'Které příkazy slouží pro: aktivitu rozhraní, DNS, IP konfiguraci a výpis routerů po cestě?', answer: 'ping · nslookup · ipconfig (ifconfig) · tracert / traceroute.', note: 'První ping paket může vypršet, než ARP zjistí MAC adresu.' }
  ]
});

// 15. SMĚROVÁNÍ V TCP/IP, CIDR A AUTONOMNÍ SYSTÉMY
window.STUDY_MODULES.push({
  id: 'routing',
  order: 15,
  badge: 'Okruhy 22–32',
  title: 'Směrování v TCP/IP, CIDR a autonomní systémy',
  shortTitle: '15. Směrování, CIDR, AS',
  subtitle: 'Cíl směrování, statické vs. dynamické, přímé vs. nepřímé doručování, CIDR a pořadí položek v tabulce, ICMP Redirect, Inter-VLAN, katenet, AS a peering (NIX).',
  learnHtml: `
    <div class="card">
      <h2>🧭 1. Základy směrování, statické vs. dynamické a Inter-VLAN</h2>
      <p class="lead"><strong>Router (směrovač)</strong> pracuje na <strong>3. vrstvě modelu OSI</strong> (síťová vrstva). <strong>Hlavním cílem směrování</strong> je <strong>volit směr pro další předání paketu/datagramu</strong>.</p>
      <ul>
        <li><strong>Co vše zahrnujeme pod směrování (4 činnosti):</strong>
          <ol>
            <li><strong>Předávání paketů (forwarding)</strong> – zajišťuje protokol IP,</li>
            <li><strong>Výpočet optimální cesty</strong>,</li>
            <li><strong>Uchovávání směrovacích informací</strong> (ve směrovací tabulce),</li>
            <li><strong>Udržování směrovacích informací</strong> (aktualizace při změnách v síti).</li>
          </ol>
        </li>
        <li><strong>Co může obsahovat směrovací tabulka routeru:</strong>
          <ul>
            <li><strong>adresu cílové sítě</strong>,</li>
            <li><strong>adresu cílového počítače</strong> (host-specific route),</li>
            <li><strong>adresu nejbližšího směrovače</strong> (next hop),</li>
            <li><strong>adresu sítě, na kterou je router přímo připojen</strong>.</li>
          </ul>
        </li>
        <li><strong>Dynamické směrování</strong> (v Internetu se tabulky naplňují <strong>nejčastěji dynamicky pomocí routovacího protokolu</strong>):
          <ul>
            <li><strong>Základ směrovacích tabulek vytvoří správce routeru při jeho konfiguraci</strong>,</li>
            <li>dále se <strong>směrovací tabulky dynamicky mění na základě informací z jiných routerů</strong>.</li>
          </ul>
        </li>
        <li><strong>K čemu se využívá statické směrování (4 důvody):</strong>
          <ul>
            <li>jako <strong>obrana proti nekorektním směrovacím informacím</strong>,</li>
            <li>pro <strong>zavedení směrů, které nejsou inzerovány</strong>,</li>
            <li>pro <strong>definování tzv. implicitních cest</strong> (default route),</li>
            <li>pro <strong>implementaci speciálních směrovacích politik</strong>.</li>
          </ul>
        </li>
        <li><strong>Propojení a směrování mezi různými VLANy</strong> lze realizovat třemi způsoby:
          <ul>
            <li>pomocí <strong>směrovače (routeru)</strong>,</li>
            <li>pomocí <strong>L3 přepínače s aktivovaným směrováním</strong>,</li>
            <li>pomocí <strong>L3 přepínače s aktivovaným směrováním nad L2 přepínači připojenými do TRUNKu</strong>.</li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>📬 2. Přímé vs. nepřímé doručování a ICMP zprávy</h2>
      <ul>
        <li><strong>Přímé doručování (přímé směrování):</strong> Podílí se na něm pouze <strong>odesílající počítač</strong> a <strong>přijímající počítač, který je na stejné LAN jako odesílající počítač</strong> (shodná síťová část IP). Odesílatel zjistí MAC přes <strong>ARP</strong> a doručí rámec přímo – <em>na obrázku v cestě není žádný router!</em></li>
        <li><strong>Nepřímé doručování (nepřímé směrování):</strong> Podílí se na něm <strong>odesílající počítač</strong>, <strong>router v cestě mezi odesílajícím a přijímajícím počítačem</strong> a <strong>přijímající počítač na jiné LAN, než ve které je odesílající počítač</strong>. Odesílatel pošle paket nejbližšímu routeru (next hop) – <em>na obrázku komunikace prochází přes router mezi dvěma různými sítěmi/LAN!</em></li>
        <li><strong>Multihomed host:</strong> Počítač připojený do více sítí současně – hostitelské počítače by <em>neměly</em> fungovat jako směrovače.</li>
        <li><strong>ICMP Redirect (zaslání dat na nevhodný router):</strong> Pokud je na síti s odesílajícím hostem připojeno více routerů a host pošle paket na router, který neleží na nejvhodnější cestě k cíli:
          <ol>
            <li><strong>Router data přepošle jinému vhodnějšímu směrovači</strong> a zároveň <strong>upozorní odesílatele zprávou ICMP Redirect</strong>, aby příště posílal data přes jiný router.</li>
            <li><strong>Odesílací host</strong> by si po obdržení ICMP Redirect měl <strong>zanést adresu vhodnějšího směrovače do své směrovací tabulky a příště posílat data přes něj</strong>.</li>
          </ol>
        </li>
        <li><strong>ICMP Destination Unreachable:</strong> Posílá router odesílajícímu hostovi v případě, že na paket <strong>není schopen uplatnit žádnou položku ze směrovací tabulky</strong> (chybí shoda i default route).</li>
      </ul>
    </div>

    <div class="card">
      <h2>📐 3. CIDR (1993) a pořadí položek ve směrovací tabulce</h2>
      <p>Beztřídní přidělování adres pomocí <strong>CIDR-bloků</strong> (supernetting) bylo zavedeno v roce <strong>1993</strong>. Řeší úbytek IPv4 adres i přetékání směrovacích tabulek (agregací sousedních sítí do jednoho většího bloku).</p>
      <div class="callout tip">
        <strong>Rozbor zápisu <code>195.178.88/23</code> (celý výraz = CIDR blok):</strong><br/>
        • Část před lomítkem (<code>195.178.88</code>) = <strong>adresa sítě</strong> (ve směrovací tabulce <strong>cílová síť</strong>).<br/>
        • Číslo za lomítkem (<code>23</code>) = <strong>prefix (délka prefixu)</strong> – počet jedničkových bitů masky zleva.
      </div>
      <ul>
        <li><strong>Důsledek CIDR při změně ISP:</strong> IP adresy jsou vázány na poskytovatele (agregace u ISP), takže při přechodu mezi providery si dnes uživatel <strong>NEMŮŽE</strong> ponechat svou IP adresu (tvrzení, že lze téměř vždy ponechat = <strong>Nepravda</strong>).</li>
        <li><strong>Pravidlo prohledávání směrovací tabulky (Longest Prefix Match):</strong> Tabulka se prochází <strong>od nejkonkrétnějších položek (CIDR prefix 32) k nejméně konkrétním (CIDR prefix 0)</strong>. Při stejné délce prefixu vzestupně dle hodnot bajtů IP zleva doprava.</li>
      </ul>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Pořadí v ukázkové routovací tabulce</th><th>Typ položky (přesný název do testu)</th><th>Příklad</th></tr></thead>
          <tbody>
            <tr><td><strong>1. položka</strong> (nejkonkrétnější)</td><td><strong>host-specific route</strong></td><td>konkrétní počítač (prefix <code>/32</code>)</td></tr>
            <tr><td><strong>2. položka</strong></td><td><strong>neagregovaná položka</strong></td><td>konkrétní síť (např. <code>/24</code>)</td></tr>
            <tr><td><strong>3. položka</strong></td><td><strong>agregovaná položka do CIDR bloku</strong></td><td>sloučený blok sítí (např. <code>/23</code>, <code>/22</code>)</td></tr>
            <tr><td><strong>Poslední položka</strong> (nejméně konkrétní)</td><td><strong>default route</strong> (implicitní cesta)</td><td><code>0.0.0.0/0</code> (prefix <code>/0</code>)</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h2>🌐 4. Modely sítí, vývoj Internetu, Autonomní systémy (AS) a Peering</h2>
      <p>V testu se často poznávají 4 typická schémata síťových modelů:</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Model / schéma na obrázku</th><th>Jak ho poznáš a co si pamatovat</th></tr></thead>
          <tbody>
            <tr><td><strong>Katenet</strong></td><td>Soustava samostatných sítí (LAN/WAN) oddělených a vzájemně propojených směrovači (routery).</td></tr>
            <tr><td><strong>Raný Internet</strong> (s kořenovými směrovači)</td><td>Používal <strong>stromovou topologii</strong> (2-úrovňová hierarchie): centrální <strong>kořenové směrovače (core gateways)</strong> s úplnou tabulkou (protokol <strong>GGP</strong>) + podřízené <strong>non-core gateways</strong> (protokol <strong>EGP</strong>).</td></tr>
            <tr><td><strong>Model s autonomními systémy (AS)</strong></td><td>Dekompozice sítě na samostatné oblasti (<strong>AS</strong>, čísla registruje <strong>IANA</strong>). Detailní topologie zůstává uvnitř AS (IGP), navenek AS inzerují jen dostupnost svých CIDR bloků (EGP/BGP).</td></tr>
            <tr><td><strong>Schéma moderního internetu</strong></td><td>Mezi autonomními systémy dnes převládá <strong>neomezená topologie</strong> (páteřní sítě + regionální ISP propojení mnoha cestami a přímými spoji).</td></tr>
          </tbody>
        </table>
      </div>
      <ul>
        <li><strong>Peering:</strong> Přímé propojení dvou autonomních systémů (AS), které obchází nadřazené páteřní sítě (na schématu bývá zvýrazněno šipkou přímo mezi dvěma AS/ISP).</li>
        <li><strong>NIX (NIX.CZ):</strong> Sdružení poskytovatelů internetových služeb v ČR, které zajišťuje vzájemné propojení (peering) jejich sítí.</li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'Směrování & ICMP',
      items: [
        { label: 'Vrstva OSI routeru / cíl', value: '3. vrstva / volit směr pro další předání paketu' },
        { label: 'Co zahrnuje směrování', value: 'Forwarding, výpočet optimální cesty, uchovávání a udržování směrovacích info' },
        { label: 'Obsah směrovací tabulky', value: 'Cílová síť, cílový počítač, nejbližší router, přímo připojená síť' },
        { label: 'Naplňování tabulek v Internetu', value: 'Nejčastěji dynamicky routovacím protokolem (základ vytvoří správce)' },
        { label: 'Nevhodný router → zpráva', value: 'ICMP Redirect (router přepošle vhodnějšímu + host si ho uloží do tabulky)' },
        { label: 'Žádná shoda v tabulce', value: 'ICMP Destination Unreachable' },
        { label: 'Směrování mezi VLANy', value: 'Router · L3 switch se směrováním · L3 switch nad L2 switchi v TRUNKu' }
      ]
    },
    {
      title: 'CIDR & Pořadí tabulky',
      items: [
        { label: 'CIDR zavedeno / výraz /23', value: 'Rok 1993 · 195.178.88/23 = CIDR blok (adresa/cílová síť + délka prefixu)' },
        { label: 'Procházení tabulky', value: 'Od nejkonkrétnějšího (prefix 32) k nejméně konkrétnímu (prefix 0)' },
        { label: '1. / 2. / 3. / poslední položka', value: 'host-specific → neagregovaná → agregovaná (CIDR) → default route' },
        { label: 'Přechod mezi ISP s CIDR', value: 'IP adresu si NELZE téměř vždy ponechat (Nepravda)' }
      ]
    },
    {
      title: 'Modely Internetu & AS',
      items: [
        { label: 'Katenet', value: 'Soustava sítí propojených směrovači' },
        { label: 'Raný Internet', value: 'Stromová topologie s kořenovými směrovači (GGP / EGP)' },
        { label: 'Dnešní topologie mezi AS', value: 'Neomezená topologie (registrace čísel AS: IANA)' },
        { label: 'Přímé propojení dvou AS', value: 'Peering · sdružení ISP v ČR: NIX (NIX.CZ)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'Tabulka', front: 'Jaké je přesné pořadí 4 typických položek v routovací tabulce (1., 2., 3., poslední)?', answer: '1. host-specific route (/32) → 2. neagregovaná položka → 3. agregovaná položka do CIDR bloku → poslední: default route (0.0.0.0/0).', note: 'Prochází se od nejkonkrétnějších (prefix 32) k nejméně konkrétním (prefix 0).' },
    { tag: 'ICMP', front: 'Co udělá router a co odesílající host, když host pošle paket na nevhodný router?', answer: 'Router paket přepošle vhodnějšímu routeru a pošle hostu ICMP Redirect. Host si uloží adresu vhodnějšího routeru do své tabulky a příště posílá přes něj.', note: 'Pokud v tabulce není žádná shoda, pošle router ICMP Destination Unreachable.' },
    { tag: 'CIDR', front: 'Od kterého roku funguje CIDR a co znamenají části výrazu 195.178.88/23?', answer: 'Od roku 1993. Celý výraz je CIDR blok; 195.178.88 je adresa sítě (cílová síť) a 23 je délka prefixu.', note: 'Při přechodu k jinému ISP si IP adresu nelze ponechat.' },
    { tag: 'Topologie', front: 'Jakou topologii měl raný Internet a jakou má dnešní Internet mezi AS?', answer: 'Raný Internet: stromovou (s kořenovými směrovači). Dnešní Internet mezi AS: neomezenou.', note: 'Přímé propojení dvou AS = peering (v ČR NIX).' }
  ]
});

// 16. SMĚROVACÍ PROTOKOLY: RIP, OSPF, IS-IS, BGP
window.STUDY_MODULES.push({
  id: 'routing-proto',
  order: 16,
  badge: 'Okruhy 37–40',
  title: 'Směrovací protokoly: RIP, OSPF, IS-IS a BGP',
  shortTitle: '16. RIP, OSPF, IS-IS, BGP',
  subtitle: 'IGP vs. EGP, Distance-Vector (RIP, RIP2, IGRP) vs. Link-State (OSPF, IS-IS) vs. Path-Vector (BGP) – principy, metriky, porty, časovače a oblasti.',
  learnHtml: `
    <div class="card">
      <h2>📊 1. Přehled směrovacích protokolů (IGP vs. EGP)</h2>
      <p class="lead"><strong>IGP (Interior Gateway Protocols)</strong> směrují <strong>uvnitř</strong> jednoho AS (RIP, RIP2, IGRP, OSPF, IS-IS). <strong>EGP (Exterior Gateway Protocols)</strong> směrují <strong>mezi</strong> AS (dnes výhradně <strong>BGP</strong>).</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Protokol</th><th>Typ / Algoritmus</th><th>Metrika</th><th>Transport / Adresa</th><th>Klíčová fakta do testu</th></tr></thead>
          <tbody>
            <tr>
              <td><strong>RIP / RIP2 / RIPng</strong><br/><em>(+ IGRP)</em></td>
              <td>IGP · <strong>Distance-Vector</strong> (Vector-distance)<br/>Bellman-Ford</td>
              <td><strong>Počet přeskoků v cestě</strong> (<strong>max. 15</strong>, <strong>16 = nekonečno</strong>)</td>
              <td><strong>UDP port 520</strong> (démon <code>routed</code>)<br/>v1: broadcast · v2: multicast <code>224.0.0.9</code></td>
              <td>Updaty každých <strong>30 s</strong>, po <strong>180 s</strong> = metrika 16, po dalších <strong>120 s</strong> odstraněno. <strong>RIP a RIP2 spolu MOHOU být v jednom AS!</strong> RIPv2 přidává CIDR, masky, autentizaci, Next Hop. RIPng = IPv6.</td>
            </tr>
            <tr>
              <td><strong>OSPF</strong><br/>(v2 IPv4, v3 IPv6)</td>
              <td>IGP · <strong>Link-State</strong><br/>(<strong>Dijkstra / SPF</strong>)</td>
              <td>Cena linky (z rychlosti)</td>
              <td>Přímo nad <strong>IP (protokol 89)</strong><br/>Multicast <code>224.0.0.5</code> (všichni) a <code>224.0.0.6</code> (DR/BDR)</td>
              <td><strong>Vyžaduje, aby Area 0 byla páteřní oblastí!</strong> Hello každých <strong>10 s</strong>, opakování LSA po <strong>30 min</strong>. 5 LSP paketů (Hello, DBD, LSR, LSU, LSAck). Podporuje load balancing.</td>
            </tr>
            <tr>
              <td><strong>IS-IS</strong></td>
              <td>IGP · <strong>Link-State</strong><br/>(Dijkstra)</td>
              <td>Cena linky</td>
              <td>Přímo na <strong>linkové vrstvě (L2)</strong></td>
              <td><strong>Nejvíce společných vlastností má s OSPF</strong> (oba IGP Link-State). Neutrální vůči IPv4/IPv6. <strong>Nevyžaduje Area 0</strong> (páteř tvoří směrovače Level 2, uvnitř oblasti Level 1, mezi nimi Level 1-2).</td>
            </tr>
            <tr>
              <td><strong>BGP</strong><br/>(BGP-4, BGP-MP)</td>
              <td>EGP · <strong>Path-Vector</strong> (Vector-Path)</td>
              <td><strong>AS-PATH</strong> + směrovací politiky (atributy)</td>
              <td><strong>TCP port 179</strong></td>
              <td>Sousedé (peers) konfigurováni <strong>ručně</strong>. Smyčky řeší zahozením cesty s vlastním číslem AS. <strong>KEEPALIVE každých 60 s</strong>. <strong>EBGP</strong> (mezi AS) vs. <strong>IBGP</strong> (uvnitř AS).</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h2>⚙️ 2. Jak přesně funguje RIP (Distance-Vector) vs. OSPF (Link-State)</h2>
      <div class="callout tip">
        <strong>Klíčový rozdíl výměny informací (často v testu!):</strong><br/>
        • <strong>RIP (Distance-Vector):</strong> Jen <strong>sousední směrovače</strong> si předávají <strong>celé své směrovací tabulky</strong> (obsahující „vzdálenostní vektory“).<br/>
        • <strong>OSPF (Link-State):</strong> <strong>Všechny směrovače navzájem</strong> si předávají <strong>jen údaje o průchodnosti cest k sousedům</strong> (link-state pakety).
      </div>
      <ul>
        <li><strong>Charakteristické vlastnosti protokolu RIP (všech 5 do testu):</strong>
          <ol>
            <li><strong>Aktualizace (updaty) se vysílají každých 30 sekund</strong>,</li>
            <li><strong>aktualizace se posílají jen k přímým sousedům</strong>,</li>
            <li><strong>updaty obsahují údaje o dostupnosti ostatních uzlů z daného uzlu</strong> (celou tabulku),</li>
            <li><strong>každý je závislý na ostatních – chyba jednoho ovlivňuje druhé</strong> (pomalá konvergence),</li>
            <li><strong>alternativní cesty nejsou uvažovány</strong> (cesty se stejným ohodnocením jsou ignorovány).</li>
          </ol>
        </li>
        <li><strong>Charakteristické vlastnosti protokolu OSPF (všechny 3 kroky do testu):</strong>
          <ol>
            <li><strong>Každý uzel testuje dostupnost svých sousedů</strong> (Hello pakety),</li>
            <li><strong>každý uzel sestavuje „link state paket“ (LSP)</strong>, ve kterém uvede údaje o dostupnosti svých sousedů,</li>
            <li><strong>„link state paket“ je rozesílán všem uzlům v síti/soustavě sítí</strong> (každý si pak Dijkstrou sám spočítá nejkratší cesty).</li>
          </ol>
        </li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'RIP & Distance-Vector',
      items: [
        { label: 'Vector-distance protokoly', value: 'RIP, RIP2 a IGRP (Bellman-Ford)' },
        { label: 'Metrika / max. přeskoků', value: 'Počet přeskoků v cestě / max. 15 (16 = nekonečno)' },
        { label: 'Co si předávají u RIP', value: 'Jen přímí sousedé celé své směrovací tabulky (každých 30 s)' },
        { label: 'Slabinou RIP je', value: 'Chyba jednoho ovlivňuje druhé · ignoruje alternativní cesty se stejným ohodnocením' },
        { label: 'RIP + RIP2 v jednom AS?', value: 'ANO (mohou koexistovat)' },
        { label: 'Port / časovače RIP', value: 'UDP 520 · 30 s / 180 s / +120 s (v2 multicast 224.0.0.9)' }
      ]
    },
    {
      title: 'OSPF, IS-IS & BGP',
      items: [
        { label: 'Link-state protokoly', value: 'OSPF (IP 89) a IS-IS (L2) – IS-IS má nejvíce společného s OSPF' },
        { label: 'Co si předávají u OSPF', value: 'Všechny směrovače navzájem jen údaje o dostupnosti/průchodnosti cest k sousedům (LSP)' },
        { label: 'OSPF páteřní oblast', value: 'Area 0 je POVINNÁ! (IS-IS Area 0 nevyžaduje)' },
        { label: 'OSPF Hello / multicast', value: '10 s · 224.0.0.5 (all) · 224.0.0.6 (DR/BDR)' },
        { label: 'Vector-Path / Path-Vector', value: 'BGP (TCP port 179 · KEEPALIVE 60 s)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'RIP', front: 'Jaké protokoly jsou Distance-Vector, jaká je metrika a max. přeskoků u RIP a jak často posílá updaty?', answer: 'RIP, RIP2, IGRP. Metrika = počet přeskoků (max 15), updaty každých 30 s jen přímým sousedům (celé tabulky).', note: 'RIP a RIP2 mohou být v jednom AS společně.' },
    { tag: 'OSPF', front: 'Jak přesně funguje OSPF (Link-State) a je Area 0 povinná?', answer: 'Každý uzel testuje dostupnost sousedů, sestaví link state paket a rozešle ho všem uzlům v síti. Area 0 JE povinná páteřní oblast.', note: 'IS-IS má s OSPF nejvíce společných vlastností, ale běží na L2 a Area 0 nevyžaduje.' },
    { tag: 'BGP', front: 'Na jakém algoritmu a portu pracuje BGP a jak brání smyčkám?', answer: 'Vector-Path (Path-Vector) nad TCP portem 179; smyčky vyloučí zahozením cesty, která v AS-PATH už obsahuje jeho vlastní číslo AS.', note: 'KEEPALIVE zprávy se posílají každých 60 s.' }
  ]
});

// 17. BONUS: NOVELL NETWARE, NDS A LDAP
window.STUDY_MODULES.push({
  id: 'netware',
  order: 17,
  badge: 'Starší okruhy (bonus)',
  title: 'Novell NetWare, NDS a LDAP',
  shortTitle: '17. NetWare, NDS, LDAP',
  subtitle: 'Kompletní průvodce všemi 32 zkouškovými otázkami k Novell NetWare: LDAP/X.500, NDS/eDirectory a UTB objekty, jádro SERVER.EXE, FAT/Turbo FAT vs. NSS, NDPS a klient ODI.',
  learnHtml: `
    <div class="card">
      <h2>🗄️ 1. Architektura NetWare, start, ovládání a synchronizace času</h2>
      <p class="lead">Toto téma je v databázi starších testů zastoupeno <strong>32 otázkami</strong> – níže najdeš úplně všechny fakty potřebné k 100 % úspěšnosti.</p>
      <ul>
        <li><strong>Typ sítě a serveru:</strong> Síť se softwarem NetWare je typu <strong>client-to-server</strong> (Pravda). Server s NetWare je <strong>dedikovaný</strong> (tvrzení, že je <em>nededikovaný</em> = <strong>Nepravda</strong>!).</li>
        <li><strong>Spouštění a jádro:</strong> NetWare na serveru se spouští <strong>z DOSu</strong>. Jádro NetWare na serveru se jmenuje <strong><code>SERVER.EXE</code></strong>.</li>
        <li><strong>Konfigurační soubory serveru:</strong> <strong><code>STARTUP.NCF</code></strong> a <strong><code>AUTOEXEC.NCF</code></strong>.</li>
        <li><strong>Spustitelné (strojový kód) a proveditelné (dávkové) soubory na serveru:</strong> <strong><code>EXE</code></strong> (strojový kód, např. <code>SERVER.EXE</code>) a <strong><code>NCF</code></strong> (dávkové soubory) <em>(moduly jádra mají příponu <code>.NLM</code>)</em>.</li>
        <li><strong>Ovládání NetWare serveru z konzoly:</strong>
          <ul>
            <li><strong>Systémové konzoly:</strong> řádkovými příkazy a dialogovými utilitami,</li>
            <li><strong>Grafické konzoly (X Server):</strong> <strong>ConsoleOne</strong>, <strong>NetWare Remote Manager</strong>.</li>
          </ul>
        </li>
        <li><strong>Licence NetWare 6.x:</strong> <strong>Nejsou</strong> vázány na server (tvrzení „jsou vázány na server“ = <strong>Nepravda</strong>; jsou vázány na uživatele/připojení).</li>
        <li><strong>Synchronizace času na NetWare (4 důvody/vlastnosti):</strong>
          <ul>
            <li>je nutná pro <strong>časové značky u událostí v NDS</strong>,</li>
            <li>je nutná pro <strong>služby NDS a některé síťové aplikace</strong>,</li>
            <li>udržuje <strong>stejný čas na serverech i přes časová pásma</strong>,</li>
            <li>udržuje <strong>stejný čas na stanicích i přes časová pásma</strong>.</li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>🌳 2. Adresářová služba NDS / eDirectory, LDAP a objekty UTB</h2>
      <ul>
        <li><strong>Zásadní změna struktury:</strong> Do <strong>verze 4</strong> doznal Novell NetWare zásadních změn ve struktuře (zavedení stromové adresářové služby <strong>NDS – Novell Directory Services</strong>).</li>
        <li><strong>Systémová databáze ve verzi 6:</strong> Jmenuje se <strong>eDirectory</strong>.</li>
        <li><strong>LDAP (Lightweight Directory Access Protocol):</strong> Zkratka protokolu, který umožňuje klientům vzdáleně přistupovat k informacím uchovávaným v adresářích (např. na NetWare). Je založen na doporučení <strong>X.500</strong>.</li>
        <li><strong>4 typy kontejnerových objektů (od verze 4):</strong> <strong>Root</strong>, <strong>Země</strong> (C), <strong>Organizace</strong> (O), <strong>Organizační jednotka</strong> (OU).</li>
        <li><strong>8 typů koncových (listových) objektů (od verze 4):</strong> <strong>Uživatel</strong>, <strong>Skupina</strong>, <strong>Šablona</strong>, <strong>Server</strong>, <strong>Logický disk</strong>, <strong>Tiskárna</strong>, <strong>Tisková fronta</strong>, <strong>Tiskový server</strong>.</li>
      </ul>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Objekt v NDS na UTB (přímo z testu!)</th><th>Typ objektu</th></tr></thead>
          <tbody>
            <tr><td><code>UTB</code></td><td><strong>Organizace</strong> (O)</td></tr>
            <tr><td><code>FAI-ST</code></td><td><strong>Organizační jednotka</strong> (OU)</td></tr>
            <tr><td><code>NW-ORION</code></td><td><strong>Server</strong></td></tr>
            <tr><td><code>NW-ORION_DATA</code></td><td><strong>Logický disk</strong> (svazek)</td></tr>
            <tr><td><code>SN: 301 645 920</code> <em>(začíná 3xx)</em></td><td><strong>Serverová licence</strong></td></tr>
            <tr><td><code>SN: 405 326 571</code> <em>(začíná 4xx)</em></td><td><strong>Uživatelská licence</strong></td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <h2>💾 3. Souborové systémy (Klasický DET/FAT/Turbo FAT vs. NSS)</h2>
      <ul>
        <li><strong>Klasický souborový systém NetWare:</strong> Je založen na technologii <strong>DET, FAT a Turbo FAT</strong>.
          <ul>
            <li>U tabulky <strong>DET</strong> (Directory Entry Table) používá NetWare pro rychlý odhad umístění adresářové položky <strong>hashovací algoritmus</strong>.</li>
            <li><strong>Turbo FAT</strong> vytváří NetWare u souborů <strong>větších jak 64 AB</strong> (alokačních bloků).</li>
          </ul>
        </li>
        <li><strong>Novější souborový systém NSS (Novell Storage Services):</strong>
          <ul>
            <li><strong>Správná posloupnost bloků v NSS (od fyzického k logickému):</strong><br/>
              <strong>Fyzické disky → diskové oblasti NSS → paměťové fondy → logické disky</strong>.
            </li>
            <li><strong>7 výhod NSS oproti klasickému souborovému systému:</strong>
              <ol>
                <li><strong>Nezávislost velikosti RAM na velikosti logických disků</strong>,</li>
                <li><strong>rychlý přístup k datům bez ohledu na velikost souboru</strong>,</li>
                <li><strong>přímá podpora dalších souborových systémů</strong>,</li>
                <li><strong>podpora nových generací paměťových médií</strong>,</li>
                <li><strong>výrazné zvýšení maximálních limitů</strong>,</li>
                <li><strong>velmi rychlé montování, odmontování a oprava</strong>,</li>
                <li><strong>možnost využít veškerý nevyužitý diskový prostor</strong>.</li>
              </ol>
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <div class="card">
      <h2>🖨️ 4. Tiskové systémy (klasický vs. NDPS) a klienti (ODI, Windows)</h2>
      <ul>
        <li><strong>Klasický tiskový systém na NetWare:</strong> Známe <strong>4 varianty</strong> připojení tiskárny.</li>
        <li><strong>Novější tiskový systém:</strong> Zkratka <strong>NDPS</strong> (Novell Distributed Print Services). <strong>6 výhod NDPS:</strong>
          <ol>
            <li><strong>Integrace se službami NDS</strong>,</li>
            <li><strong>jednoduchá centralizovaná správa tiskových prostředků</strong>,</li>
            <li><strong>automatická instalace ovladačů tiskáren</strong>,</li>
            <li><strong>nové volby pro konfiguraci tiskáren a tiskových úloh</strong>,</li>
            <li><strong>obousměrná výměna informací mezi klienty a tiskárnami</strong>,</li>
            <li><strong>nezávislost na komunikačním protokolu</strong>.</li>
          </ol>
        </li>
        <li><strong>NetWare klient ODI pro IPX/SPX protokol se skládá ze 3 součástí:</strong>
          <ul>
            <li><strong>Samostatný ovladač síťové karty</strong> (MLID),</li>
            <li><strong>Link Support Layer</strong> (LSL),</li>
            <li><strong>VLM moduly</strong>.</li>
          </ul>
        </li>
        <li><strong>Klienti pro Windows a přístup ke svazkům:</strong>
          <ul>
            <li><strong>Každá vývojová verze Windows má odlišného NetWare klienta</strong> (<strong>Pravda</strong>).</li>
            <li><strong>3 podmínky pro přístup do NetWare svazku z aplikací pod Windows:</strong> svazek <strong>musí být namontovaný</strong>, <strong>musí být namapovaný na DOSovské písmeno</strong> a uživatel <strong>musí mít k němu odpovídající přístupová práva</strong>.</li>
          </ul>
        </li>
      </ul>
    </div>
  `,
  cheatGroups: [
    {
      title: 'NetWare jádro, konzole & NDS',
      items: [
        { label: 'Typ sítě / serveru', value: 'Client-to-server / dedikovaný (NE nededikovaný!)' },
        { label: 'Spouštění / jádro / soubory', value: 'Z DOSu · SERVER.EXE · spustitelné/dávkové: EXE, NCF' },
        { label: 'Konfigurační soubory', value: 'STARTUP.NCF a AUTOEXEC.NCF' },
        { label: 'Ovládání z konzoly', value: 'Systémová (příkazy, dialogy) · Grafická X Server (ConsoleOne, NW Remote Mgr)' },
        { label: 'Verze změny / databáze v6', value: 'Verze 4 (NDS) / verze 6: eDirectory · licence v6 NEJSOU na server' },
        { label: 'LDAP protokol', value: 'Vzdálený přístup k adresářům · založen na X.500' }
      ]
    },
    {
      title: 'NDS objekty & UTB příklady',
      items: [
        { label: '4 kontejnerové objekty', value: 'Root, Země, Organizace, Organizační jednotka' },
        { label: '8 koncových objektů', value: 'Uživatel, Skupina, Šablona, Server, Logický disk, Tiskárna, Tisková fronta, Tiskový server' },
        { label: 'UTB / FAI-ST', value: 'Organizace / Organizační jednotka' },
        { label: 'NW-ORION / NW-ORION_DATA', value: 'Server / Logický disk' },
        { label: 'SN: 301 645 920 / 405 326 571', value: 'Serverová licence (3xx) / Uživatelská licence (4xx)' }
      ]
    },
    {
      title: 'Soubory (NSS), Tisk (NDPS) & Klient',
      items: [
        { label: 'Klasický FS / DET / Turbo FAT', value: 'DET, FAT, Turbo FAT · DET: hashovací alg. · Turbo FAT > 64 AB' },
        { label: 'Posloupnost bloků NSS', value: 'Fyzické disky → diskové oblasti NSS → paměťové fondy → logické disky' },
        { label: 'Tisk (klasický / novější)', value: '4 varianty připojení / NDPS (6 výhod: NDS, ovladače, obousměrnost…)' },
        { label: 'ODI klient (IPX/SPX)', value: 'Samostatný ovladač síťové karty + Link Support Layer + VLM moduly' },
        { label: 'Přístup ke svazku z Windows', value: 'Namontovaný + namapovaný na DOSovské písmeno + přístupová práva (každá verze Win má jiného klienta)' }
      ]
    }
  ],
  flashcards: [
    { tag: 'LDAP', front: 'Na jakém doporučení je založen protokol LDAP a k čemu slouží?', answer: 'X.500 – umožňuje klientům vzdáleně přistupovat k informacím uchovávaným v adresářích.', note: 'Databáze NetWare v6 se jmenuje eDirectory (zásadní změna od verze 4).' },
    { tag: 'NetWare', front: 'Jak se jmenuje jádro, konfigurační soubory a spustitelné/proveditelné typy souborů na NetWare?', answer: 'Jádro: SERVER.EXE (spouští se z DOSu) · Config: STARTUP.NCF, AUTOEXEC.NCF · Soubory: EXE a NCF.', note: 'Server je dedikovaný, síť je client-to-server.' },
    { tag: 'UTB NDS', front: 'Jakého typu jsou v NDS na UTB objekty SN: 301 645 920 a SN: 405 326 571?', answer: '301 645 920 = Serverová licence · 405 326 571 = Uživatelská licence.', note: 'UTB = Organizace, FAI-ST = Organizační jednotka, NW-ORION = Server, NW-ORION_DATA = Logický disk.' },
    { tag: 'NSS & FAT', front: 'Jaká je posloupnost bloků v NSS a kdy se vytváří Turbo FAT?', answer: 'Fyzické disky – diskové oblasti NSS – paměťové fondy – logické disky. Turbo FAT u souborů větších jak 64 AB.', note: 'Tabulka DET používá hashovací algoritmus.' },
    { tag: 'Tisk & ODI', front: 'Kolik variant připojení tiskárny měl klasický NetWare, jak se jmenuje novější systém a z čeho se skládá ODI klient?', answer: '4 varianty; novější = NDPS. ODI klient = Link Support Layer + VLM moduly + samostatný ovladač síťové karty.', note: 'Pro přístup z Windows musí být svazek namontovaný, namapovaný na DOSovské písmeno a s právy.' }
  ]
});
