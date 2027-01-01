// Automaticky vygenerováno z testy/testy_komplet.md + explanations.json + mcq_overrides.json
window.STUDY_QUESTIONS_BY_MODULE = {
  "multiplex": [
    {
      "id": "q-1",
      "origNum": "1",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "Jaký multiplex používají sítě založené na „technologii“ CDMA: (1)",
      "type": "single",
      "options": [
        "vícenásobný přístup pomocí kódového dělení",
        "časový multiplex",
        "frekvenční multiplex",
        "ani jeden z uvedených"
      ],
      "correct": [
        0
      ],
      "hint": "Rozlož si samotnou zkratku CDMA: C znamená kód, D dělení a MA vícenásobný přístup.",
      "explanation": "Zkratka CDMA (Code Division Multiple Access) doslova znamená vícenásobný přístup s kódovým dělením. Na rozdíl od frekvenčního či časového dělení tu všechny stanice vysílají současně na stejném pásmu a rozlišují se unikátním kódem."
    },
    {
      "id": "q-2",
      "origNum": "2",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "Na kolik TS (time slotů) je rozdělen pomocí TDM jeden rámec u GSM (číslo)",
      "type": "input",
      "accepted": [
        "8"
      ],
      "displayAnswer": "8",
      "hint": "Vzpomeň si, kolik běžných (Full Rate) hovorů se současně vejde na jeden rádiový kanál GSM.",
      "explanation": "Jeden TDMA rámec v GSM je rozdělen na 8 stejně dlouhých časových slotů (TS 0 až TS 7). Každý slot představuje datové kvantum pro jeden terminál, takže na jednom rádiovém kanálu může v základu běžet až 8 hovorů najednou."
    },
    {
      "id": "q-3",
      "origNum": "3",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "Kolik bitů přeneseme v daném okamžiku 8PSK modulací (číslo)",
      "type": "input",
      "accepted": [
        "3"
      ],
      "displayAnswer": "3",
      "hint": "Spočítej dvojkový logaritmus z počtu fázových stavů uvedených přímo v názvu modulace.",
      "explanation": "Modulace 8PSK rozlišuje 8 různých fázových stavů signálu, což odpovídá 2³ kombinacím. Každým symbolem tedy v daném okamžiku přeneseš přesně 3 bity (proto je EDGE zhruba třikrát rychlejší než GPRS)."
    },
    {
      "id": "q-4",
      "origNum": "4",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "Kolik bitů přeneseme v daném okamžiku GMSK modulací (číslo)",
      "type": "input",
      "accepted": [
        "1"
      ],
      "displayAnswer": "1",
      "hint": "GMSK je binární modulace odvozená od klíčování minimálním posuvem – má jen dva stavy.",
      "explanation": "GMSK (Gaussian Minimum Shift Keying) rozlišuje pouze 2 stavy signálu (0 a 1), tedy 2¹ kombinací. V jednom symbolovém okamžiku proto přenese právě 1 bit, ale na oplátku je velmi odolná proti rušení."
    },
    {
      "id": "q-5",
      "origNum": "5",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "Které multiplexy využívá síť GSM",
      "type": "multi",
      "options": [
        "FDM",
        "CDM",
        "TDM",
        "WDM"
      ],
      "correct": [
        0,
        2
      ],
      "hint": "GSM kombinuje dělení rádiového spektra na kanály a následné střídání uživatelů na jednom kanálu v čase.",
      "explanation": "GSM využívá kombinaci FDM (rozdělení pásma na rádiové kanály o šířce 200 kHz) a TDM (rozdělení každého kanálu na 8 časových slotů). Kódové dělení (CDM) nastoupilo až u novějších technologií jako UMTS/CDMA2000."
    },
    {
      "id": "q-6",
      "origNum": "6",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "CDM (Code Division Multiplex) můžeme popsat takto",
      "type": "single",
      "hint": "Představ si místnost plnou lidí mluvících najednou, kde každý pár používá jiný jazyk.",
      "explanation": "Při kódovém multiplexu (CDM) sdílejí všechna zařízení stejnou frekvenci i stejný čas a jejich signály se rozlišují pomocí unikátního ortogonálního kódového klíče. Přijímač si z přijaté směsi vybere jen data zakódovaná příslušným klíčem.",
      "options": [
        "Časový úsek je rozdělen na pravidelně se opakující časové sloty",
        "Každé koncové zařízení má přidělen jiný kódový klíč",
        "Každé zařízení vysílá pouze tehdy, když detekuje volné médium bez kolize",
        "Frekvenční pásmo je rozděleno na několik nepřekrývajících se kanálů"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-7",
      "origNum": "7",
      "subtopic": "1. Pristupove metody TDM, FDM, CDM a duplexni kanaly",
      "question": "TDM (Time Division Multiplex) muzeme popsat takto:",
      "type": "single",
      "hint": "Přemýšlej nad tím, jak se více stanic střídá na jednom kanálu v pravidelných časových okénkách.",
      "explanation": "Časový multiplex (TDM) dělí časovou osu na pevné rámce složené ze stejně dlouhých časových úseků (slotů), které se cyklicky opakují. Každému zařízení je přidělen jeho slot, takže linku využívá vždy jen po vymezený zlomek času.",
      "options": [
        "Signály jsou odděleny různou polarizací antén v prostoru",
        "Casovy usek je rozdelen na vice mensich casovych useku o stejne delce, ktere se pravidelne opakuji",
        "Každé koncové zařízení má přidělen unikátní ortogonální kódový klíč",
        "Přenosové pásmo je rozděleno na více různých frekvenčních kanálů"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-8",
      "origNum": "8",
      "subtopic": "2. Agregace, FUP a QoS",
      "question": "Má-li provider 4 účastníky s kapacitou linky 2Mb/s a sám má odchozí linku do Internetu o kapacitě 4Mb/s, jde o agregaci: (1)",
      "type": "single",
      "options": [
        "4:1",
        "8:1",
        "2:1",
        "1:8",
        "1:2",
        "1:4"
      ],
      "correct": [
        4
      ],
      "hint": "Sečti maximální kapacity všech účastníků a vyděl je kapacitou odchozí linky providera.",
      "explanation": "Čtyři účastníci po 2 Mb/s dávají dohromady teoretickou špičku 8 Mb/s, zatímco odchozí linka má 4 Mb/s. Poměr reálné kapacity k součtu maximálních rychlostí je 4 : 8, po zkrácení tedy agregace 1:2."
    },
    {
      "id": "q-9",
      "origNum": "9",
      "subtopic": "2. Agregace, FUP a QoS",
      "question": "FUP je (1)",
      "type": "single",
      "options": [
        "omezení připojení na některé servery po překročení stanoveného limitu pro přenos dat do konce období",
        "omezení délky denního připojení po překročení stanoveného limitu pro přenos dat do konce období",
        "omezení denní doby, v které může být účastník připojen po překročení stanoveného limitu pro přenos dat do konce období",
        "omezení rychlosti přenosu dat po překročení stanoveného limitu pro přenos dat do konce období"
      ],
      "correct": [
        3
      ],
      "hint": "Zkratka Fair Use Policy znamená „politika férového využívání“ a hlídá objem přenesených dat za období.",
      "explanation": "FUP (Fair Use Policy) chrání sdílenou síť před zahlcením několika málo uživateli tím, že po vyčerpání datového limitu sníží rychlost připojení (případně aplikuje jinou restrikci) do konce zúčtovacího období."
    },
    {
      "id": "q-10",
      "origNum": "10",
      "subtopic": "2. Agregace, FUP a QoS",
      "question": "Má-li provider 20 účastníků, každý s kapacitou linky 2Gb/s a sám má odchozí linku do Intrernetu o kapacitě 2Gb/sjde o?",
      "type": "single",
      "options": [
        "1:25",
        "1:10",
        "1:20",
        "1:2",
        "1:5",
        "1:1"
      ],
      "correct": [
        2
      ],
      "hint": "Vyděl součet kapacit všech dvaceti účastníků kapacitou odchozí linky providera.",
      "explanation": "Dvacet účastníků s linkou 2 Gb/s má celkový teoretický součet 40 Gb/s, ale provider má ven jen 2 Gb/s. Poměr 2 : 40 se zkrátí na 1:20, protože všech 20 uživatelů se v praxi dělí o jednu stejně rychlou linku."
    },
    {
      "id": "q-11",
      "origNum": "11",
      "subtopic": "2. Agregace, FUP a QoS",
      "question": "QoS garantuje",
      "type": "multi",
      "hint": "Zamysli se, co hlavně potřebují živé přenosy hlasu a videa kromě samotné šířky pásma.",
      "explanation": "QoS (Quality of Service) zaručuje klíčové parametry přenosu: dostupnou přenosovou kapacitu, maximální zpoždění (latenci) a rozptyl zpoždění (jitter), který je nejcitlivější pro VoIP a video. Na 3. vrstvě k tomu směrovače využívají pole ToS v hlavičce paketu.",
      "options": [
        "Překlad privátních IP adres na veřejné",
        "Šifrování přenášených dat na aplikační vrstvě",
        "Maximální přenosové zpoždění",
        "Rozptyl přenosového zpoždění",
        "Dostupnou přenosovou kapacitu",
        "Automatické přidělování IP adres koncovým stanicím"
      ],
      "correct": [
        2,
        3,
        4
      ]
    },
    {
      "id": "q-12",
      "origNum": "12",
      "subtopic": "2. Agregace, FUP a QoS",
      "question": "Definuj agregaci",
      "type": "single",
      "hint": "Jde o poměr mezi tím, kolik síť reálně unese, a součtem všech nasmlouvaných maxim uživatelů.",
      "explanation": "Agregace (overbooking) vyjadřuje poměr mezi očekávanou skutečnou zátěží (kapacitou sdílené linky) a součtem teoretických maximálních rychlostí všech připojených uživatelů. Zapisuje se jako 1:X (kde X ≥ 1) a využívá toho, že všichni nestahují naplno ve stejný okamžik.",
      "options": [
        "Rozdíl mezi rychlostí stahování (DL) a odesílání (UL) na asymetrické lince",
        "Poměr mezi ztracenými a úspěšně doručenými pakety za sekundu",
        "Poměr mezi očekávanou skutečnou zátěží a součtem teoretických maximálních zátěží, uvádí se jako poměr 1:X",
        "Součet všech přenosových rychlostí aktivních uživatelů v jedné buňce"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-275",
      "origNum": "275",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Nutnou podmínkou rozkódovatelnosti signálu z více mobilních stanic vysílaných ve stejný okamžik na základové stanici je:",
      "type": "single",
      "hint": "Vzpomeň si na efekt „near-far“ u CDMA – co se stane, když jeden telefon blízko vysílače „překřičí“ vzdálenější?",
      "explanation": "U kódového dělení (CDMA) se signály všech stanic na základnové stanici sčítají na stejné frekvenci. Pokud by blízký telefon vysílal mnohem silněji než vzdálený, slabší signál by zanikl v šumu, proto základnová stanice průběžně řídí vysílací výkon mobilů tak, aby k ní dorazily s přibližně stejnou intenzitou.",
      "options": [
        "maximální možný vysílací výkon všech mobilních stanic bez ohledu na vzdálenost",
        "použití odlišných nosných frekvencí pro každou mobilní stanici",
        "vysílání každé mobilní stanice v jiném časovém slotu TDMA",
        "přibližně stejná intenzita signálu od všech mobilních stanic na základové stanici"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-324",
      "origNum": "324",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Má-li provider 10 účastníků, každý s kapacitou linky 1Gb/s a sám má odchozí linku do Internetu o kapacitě 1Gb/s, jde o agregaci:",
      "type": "single",
      "options": [
        "10:1",
        "1:1",
        "1:20",
        "1:10"
      ],
      "correct": [
        3
      ],
      "hint": "Každý z 10 uživatelů má stejnou rychlost jako celá odchozí linka – jaký poměr to dá?",
      "explanation": "Deset účastníků po 1 Gb/s tvoří teoretický součet 10 Gb/s sdílející jedinou 1Gb/s odchozí linku. Poměr skutečné kapacity k součtu maxim je tedy 1 : 10."
    }
  ],
  "dsl": [
    {
      "id": "q-13",
      "origNum": "13",
      "subtopic": "3. DSL",
      "question": "Které seřazení variant DSL od nejnižší po nejvyšší teoretickou hodnotu DL je správné (zleva doprava)",
      "type": "single",
      "options": [
        "VDSL2, VDSL, ADSL++, ADSL+, ADSL",
        "ADSL, ADSL+, ADSL++, VDSL, VDSL2",
        "VDSL, VDSL2, ADSL, ADSL+, ADSL++"
      ],
      "correct": [
        1
      ],
      "hint": "Asymetrické varianty (A) jsou pomalejší než velmi rychlé (V), a každé plus nebo vyšší číslo rychlost dál posouvá.",
      "explanation": "Vývoj DSL šel postupně od základního ADSL přes rychlejší verze s plusy (ADSL+, ADSL++) k vysokorychlostnímu VDSL a nakonec k VDSL2, které na krátké vzdálenosti využívá mnohem širší frekvenční spektrum (až 30–35 MHz)."
    },
    {
      "id": "q-14",
      "origNum": "14",
      "subtopic": "3. DSL",
      "question": "Jaká je maximální přenosová rychlost ADSL2++ pro DL v Mb/s (celé číslo bez znaménka)?",
      "type": "input",
      "accepted": [
        "40"
      ],
      "displayAnswer": "40",
      "hint": "Klasické ADSL2+ má strop kolem 24 Mb/s a tato verze s dvěma plusy ho ještě posouvá k hranici desítek Mb/s.",
      "explanation": "Varianta ADSL2++ rozšiřuje frekvenční pásmo oproti ADSL2+ a dosahuje teoretického maxima 40 Mb/s pro download (na velmi krátkou vzdálenost od ústředny)."
    },
    {
      "id": "q-15",
      "origNum": "15",
      "subtopic": "3. DSL",
      "question": "Je možné u ADSL připojení v témže okamžiku: (1)",
      "type": "single",
      "options": [
        "pouze přenášet data do Internetu",
        "nepřerušovaně přenášet data do Internetu a zároveň telefonovat",
        "telefonovat i přenášet data do Internetu pomocí TDM",
        "pouze telefonovat"
      ],
      "correct": [
        1
      ],
      "hint": "Hlas a data u ADSL běží na téže telefonní lince, ale v úplně jiných frekvenčních pásmech.",
      "explanation": "ADSL odděluje frekvenční spektrum: klasický analogový hovor (PSTN) zabírá nízké frekvence 300 Hz až 3,4 kHz, zatímco data DSL využívají vyšší pásma. Díky tomu můžeš nepřerušovaně surfovat a zároveň telefonovat."
    },
    {
      "id": "q-16",
      "origNum": "16",
      "subtopic": "3. DSL",
      "question": "Pro připojení PC a telefonu u ADSL potřebujeme: (+)",
      "type": "multi",
      "options": [
        "DSL modem",
        "splitter",
        "ISDN modem",
        "ukončovací zařízení NT-1",
        "TA adaptér"
      ],
      "correct": [
        0,
        1
      ],
      "hint": "Jedno zařízení oddělí hlas od dat na lince a druhé převede digitální signál pro počítač.",
      "explanation": "K provozu PC i pevného telefonu na jedné ADSL lince je nutný splitter (frekvenční rozbočovač oddělující hlasové pásmo PSTN od datového) a DSL modem, který komunikuje s DSLAMem na ústředně."
    },
    {
      "id": "q-17",
      "origNum": "17",
      "subtopic": "3. DSL",
      "question": "Je možné provozovat na jedné telefonní lince ISDN i ADSL ve stejný okamžik: (1)",
      "type": "single",
      "options": [
        "jen u některých verzí ADSL",
        "v daný okamžik buď ISDN nebo ADSL ve všech verzích ADSL",
        "nelze na jedné telefonní lince provozovat ISDN a ADSL",
        "u všech verzí ADSL"
      ],
      "correct": [
        0
      ],
      "hint": "ISDN zabírá širší nízkofrekvenční pásmo než analogový telefon, takže se data musí posunout výš.",
      "explanation": "Digitální linka ISDN využívá vyšší frekvence než klasické analogové PSTN, proto vyžaduje speciální variantu ADSL (Annex B), která posouvá datové pásmo nad spektrum ISDN. Ne každá verze ADSL (např. běžný Annex A pro PSTN) tedy s ISDN souběžně funguje."
    },
    {
      "id": "q-18",
      "origNum": "18",
      "subtopic": "3. DSL",
      "question": "Jaký typ přenosu je možný u VDSL/VDSL2?",
      "type": "single",
      "options": [
        "Pouze symetrický",
        "Asymetrický i symetrický",
        "Pouze asymetrický"
      ],
      "correct": [
        1
      ],
      "hint": "Na rozdíl od ADSL nemá VDSL v názvu slovo „Asymmetric“.",
      "explanation": "Standardy VDSL a VDSL2 podporují flexibilní rozdělení frekvenčního pásma mezi download a upload, takže umožňují jak asymetrický provoz (běžný pro domácnosti), tak symetrický provoz (vhodný pro firmy)."
    },
    {
      "id": "q-19",
      "origNum": "19",
      "subtopic": "3. DSL",
      "question": "Jaká je řadově maximální přenosová rychlost Dl u VDSL2 v Mb/s:",
      "type": "single",
      "options": [
        "jednotky",
        "stovky",
        "desítky",
        "tisíce"
      ],
      "correct": [
        1
      ],
      "hint": "Vzpomeň si na současné nabídky operátorů s VDSL2 35b (Super VDSL) na krátkou vzdálenost od rDSLAMu.",
      "explanation": "VDSL2 využívá široká pásma (až 30–35 MHz, případně bonding dvou linek), díky čemuž dosahuje maximální rychlosti downloadu v řádu stovek Mb/s (např. profil 35b až 250–500 Mb/s do 300 m od rDSLAMu)."
    },
    {
      "id": "q-20",
      "origNum": "20",
      "subtopic": "3. DSL",
      "question": "Jaká je maximální přenosová rychlost ADSL2++ pro DL řádově v Mb/s",
      "type": "single",
      "hint": "Připomeň si konkrétní maximum ADSL2++ (40 Mb/s) a zařaď ho do řádu.",
      "explanation": "Maximální rychlost ADSL2++ dosahuje zhruba 40 Mb/s, což spadá do řádu desítek Mb/s. Řád stovek Mb/s přinesly až novější generace VDSL2.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-21",
      "origNum": "21",
      "subtopic": "3. DSL",
      "question": "Jaká je maximální přenosová rychlost základní verze ADSL pro DL řádově v Mb/s",
      "type": "single",
      "hint": "Původní základní ADSL mělo teoretický strop kolem 8 Mb/s.",
      "explanation": "Základní (první) verze ADSL dosahovala pro download maximálně kolem 8 Mb/s, tedy řádově jednotek Mb/s. Až nástupci ADSL2+ a ADSL2++ posunuli rychlost do desítek Mb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-22",
      "origNum": "22",
      "subtopic": "3. DSL",
      "question": "Jaká je řádově maximální vzdálenost ADSL přípojky od ústředny s DSLAM u základní verze ADSL",
      "type": "single",
      "hint": "Telefonní vedení z ústředny k účastníkovi vede přes celé čtvrti či vesnice, ne jen stovky metrů.",
      "explanation": "Základní ADSL pracuje na nižších frekvencích s menším útlumem, takže spolehlivě funguje na vzdálenosti v řádu kilometrů od ústředny s DSLAMem (prakticky přibližně do 3,5–5 km podle kvality vedení).",
      "options": [
        "Desítky metrů",
        "Stovky metrů",
        "Kilometry",
        "Desítky kilometrů"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-23",
      "origNum": "23",
      "subtopic": "3. DSL",
      "question": "Které verze ADSL mohou být provozovány současně s jiným typem digitálního přenosu dat na jedné telefonní lince:",
      "type": "multi",
      "hint": "Uvažuj běžné generace asymetrického DSL, které mají varianty určené pro souběh s ISDN (Annex B).",
      "explanation": "Rodina standardů ADSL, ADSL2+ a ADSL2++ počítá s provozem souběžně s jiným digitálním přenosem (typicky ISDN) na jedné metalické lince – ve variantě Annex B nechávají spodní část spektra volnou právě pro ISDN.",
      "options": [
        "SDSL",
        "ADSL2++",
        "HDSL",
        "ADSL2+",
        "ADSL",
        "SHDSL"
      ],
      "correct": [
        1,
        3,
        4
      ]
    },
    {
      "id": "q-24",
      "origNum": "24",
      "subtopic": "3. DSL",
      "question": "Typicky je zvyšována výrazně rychlost u novějších verzí ADSL",
      "type": "single",
      "hint": "Běžní uživatelé mnohem víc stahují data ze sítě, než kolik jich odesílají.",
      "explanation": "Asymetrické DSL (ADSL) alokuje drtivou většinu nově přidaného frekvenčního spektra pro směr k uživateli (downlink, DL), protože domácí provoz je silně asymetrický ve prospěch stahování.",
      "options": [
        "u DL",
        "pouze v hlasovém pásmu PSTN",
        "u UL",
        "symetricky u DL i UL současně"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-277",
      "origNum": "277",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Seřaďte metody připojení do Internetu dle frekvencí použitých u těchto metod - od nejnižších frekvencí k nejvyšším:",
      "type": "single",
      "hint": "Úplně dole je analogový hlas (PSTN), hned nad ním digitální telefonie a nejvýš je stahování dat.",
      "explanation": "Na telefonní lince je spektrum rozděleno od nejnižších frekvencí k nejvyšším v pořadí: PSTN (hlas) → ISDN → DSL uplink (UL) → DSL downlink (DL). Downlink potřebuje nejširší pásmo, proto leží na nejvyšších frekvencích.",
      "options": [
        "DSL DL, DSL UL a ISDN",
        "ISDN, DSL UL a DSL DL",
        "DSL UL, ISDN a DSL DL",
        "ISDN, DSL DL a DSL UL"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-380",
      "origNum": "380",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Se zvyšující se přenosovou rychlostí u technologie DSL se maximální vzdálenost od DSLAMu:",
      "type": "single",
      "options": [
        "Zkracuje",
        "Prodlužuje",
        "Je stále stejná"
      ],
      "correct": [
        0
      ],
      "hint": "Vyšší rychlost vyžaduje vyšší frekvence a ty v měděném kabelu mnohem rychleji slábnou.",
      "explanation": "Pro dosažení vyšších rychlostí používají novější DSL standardy vyšší frekvence, které mají na metalickém vedení výrazně větší útlum a přeslechy. Proto se maximální použitelná vzdálenost od DSLAMu se zvyšující se rychlostí zkracuje (z kilometrů u ADSL na stovky metrů u VDSL2)."
    }
  ],
  "catv-plc": [
    {
      "id": "q-25",
      "origNum": "25",
      "subtopic": "5. CATV",
      "question": "Jaké přenosové technologie se používají pro přenos dat mezi kabelovým modemem a PC (CATV):",
      "type": "multi",
      "options": [
        "Ethernet",
        "LPT",
        "USB",
        "COM",
        "IrDA"
      ],
      "correct": [
        0,
        2
      ],
      "hint": "Podívej se na zadní stranu běžného kabelového modemu – kromě síťového konektoru RJ-45 mívaly i univerzální sériové rozhraní.",
      "explanation": "Kabelový modem přijímá signál po koaxiálním kabelu a směrem k počítači převádí data nejčastěji na Ethernet (RJ-45) nebo USB (novější modemy přidávají i Wi-Fi)."
    },
    {
      "id": "q-26",
      "origNum": "26",
      "subtopic": "5. CATV",
      "question": "V kterém zařízení se oddělují signály pro PC a TV u přípojky CATV: (1)",
      "type": "single",
      "options": [
        "signály obecně není nutné oddělovat",
        "v kabelovém modemu",
        "v externím splitteru",
        "v účastnické zásuvce"
      ],
      "correct": [
        3
      ],
      "hint": "U CATV nepotřebuješ samostatnou krabičku splitteru jako u ADSL – rozdělení je přímo ve zdi.",
      "explanation": "U kabelové televize (CATV) zajišťuje oddělení frekvencí pro TV, rádio a datový modem přímo upravená účastnická zásuvka (dvoj- či trojzásuvka s vestavěným frekvenčním splitterem)."
    },
    {
      "id": "q-27",
      "origNum": "27",
      "subtopic": "5. CATV",
      "question": "K připojení CATV potřebujete: (+)",
      "type": "multi",
      "options": [
        "analogový modem",
        "neupravenou televizní zásuvku",
        "splitter",
        "zařízení NT-1",
        "kabelový modem",
        "upravenou televizní zásuvku (vestavěný splitter)"
      ],
      "correct": [
        4,
        5
      ],
      "hint": "Potřebuješ speciální zásuvku ve zdi s oddělovačem a zařízení, které převede koaxiální signál na síťový.",
      "explanation": "Připojení přes CATV vyžaduje upravenou televizní zásuvku s vestavěným splitterem (která oddělí datový F-konektor od TV/rádia) a kabelový modem připojený koaxiálním kabelem."
    },
    {
      "id": "q-28",
      "origNum": "28",
      "subtopic": "5. CATV",
      "question": "Jaká maximální přenosová rychlost DL (nabízená poskytovateli připojení) u CATV v ČR",
      "type": "single",
      "hint": "Kabelovka (např. dříve UPC, dnes Vodafone) patří mezi nejrychlejší domácí přípojky a běžně se pohybuje kolem půl gigabitu až gigabitu.",
      "explanation": "Koaxiální kabel má velkou šířku pásma a moderní standard DOCSIS umožňuje v ČR nabízet rychlosti downloadu v řádu stovek Mb/s (dnes až kolem 1000 Mb/s).",
      "options": [
        "Jednotky Mb/s",
        "Desítky Mb/s",
        "Stovky Mb/s",
        "Desítky Gb/s"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-81",
      "origNum": "81",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Jaké přenosové technologie se používají pro přenos dat mezi adaptérem pro rozvody 230V a PC: (+)",
      "type": "multi",
      "options": [
        "COM",
        "USB",
        "Ethernet",
        "IrDA",
        "LPT"
      ],
      "correct": [
        1,
        2
      ],
      "hint": "Jde o stejná dvě kabelová rozhraní k PC jako u kabelového modemu CATV.",
      "explanation": "Powerline adaptéry pro rozvody 230 V se připojují do elektrické zásuvky a k počítači se běžně napojují přes Ethernet (RJ-45) nebo u starších/speciálních adaptérů přes USB."
    },
    {
      "id": "q-82",
      "origNum": "82",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Jaká je maximální rychlost u přípojky pomocí 230V pro DL v Mb/s (celé číslo bez znaménka)?",
      "type": "input",
      "accepted": [
        "1200"
      ],
      "displayAnswer": "1200",
      "hint": "Podle přednášky je to lehce přes 1 Gb/s – zkus si vybavit hodnotu 1,2 Gb/s přepočtenou na Mb/s.",
      "explanation": "Moderní Powerline adaptéry pro rozvody 230 V dosahují podle přednášky přenosové rychlosti až 1,2 Gb/s, tedy 1200 Mb/s. (Pozor: ve starším zkouškovém klíči se pro starší generaci adaptérů uvádělo 85 Mb/s.)"
    },
    {
      "id": "q-83",
      "origNum": "83",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Přes které zařízení nemusí projít signál pro přípojku pomocí rozvodů 230V: (+)",
      "type": "multi",
      "options": [
        "jistič",
        "transformátor",
        "tavnou pojistku",
        "elektroměr"
      ],
      "correct": [
        1,
        3
      ],
      "hint": "Vysokofrekvenční signál po elektrických drátech zastaví cívky a měřicí prvky na rozhraní sítě.",
      "explanation": "Vysokofrekvenční datový signál v rozvodech 230 V neprojde přes transformátor (tím je přirozeně omezen v rámci jednoho okruhu) a často ho výrazně tlumí či blokují některé typy elektroměrů nebo přechod mezi různými fázemi (kde je nutný signálový bočník)."
    },
    {
      "id": "q-84",
      "origNum": "84",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Jaká přístupová metoda se používá u přenosu síťových dat přes rozvody 230 V",
      "type": "single",
      "options": [
        "Aloha",
        "CSMS/CD",
        "CSMA/CA",
        "Token ring"
      ],
      "correct": [
        2
      ],
      "hint": "Protože elektrické rozvody jsou silně zarušené sdílené médium, stanice se kolizím snaží předcházet stejně jako u Wi-Fi.",
      "explanation": "Přenos po rozvodech 230 V používá přístupovou metodu CSMA/CA (Carrier Sense Multiple Access with Collision Avoidance). Na silových vodičích nelze spolehlivě detekovat kolize během vysílání jako u klasického Ethernetu, proto se jim stanice předem vyhýbají."
    },
    {
      "id": "q-85",
      "origNum": "85",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Jakou maximální vzdálenost řádově v metrech můžete přenášet data pomocí rozvodů 230 V?",
      "type": "single",
      "options": [
        "Stovky",
        "Desítky",
        "Tisíce",
        "Jednotky"
      ],
      "correct": [
        0
      ],
      "hint": "Dosah po domácích zásuvkách je kolem 200 až 300 metrů – jaký je to řád?",
      "explanation": "Maximální dosah přenosu dat po rozvodech 230 V je kolem 200 m (prakticky až 300 m), tedy řádově stovky metrů. Na delší vzdálenosti je signál v silových kabelech příliš utlumen a zarušen."
    },
    {
      "id": "q-86",
      "origNum": "86",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Jaká je maximální přenosová rychlost u přípojky pomocí 230V pro DL řádově v Mb/s",
      "type": "single",
      "hint": "Když je maximum 1,2 Gb/s (1200 Mb/s), do jakého řádu v Mb/s to spadá?",
      "explanation": "Při maximální rychlosti 1,2 Gb/s (1200 Mb/s) se dnešní adaptéry pro rozvody 230 V dostávají do řádu tisíců Mb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-87",
      "origNum": "87",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "Které síťové protokoly podporuje zařízení pro připojení přes rozvod přes 230V",
      "type": "multi",
      "hint": "Powerline funguje na 1. a 2. vrstvě OSI, takže přenese libovolný běžný síťový protokol – včetně dvou historických ze sítí Windows a Novell.",
      "explanation": "Zařízení pro přenos přes 230 V pracuje na fyzické a linkové vrstvě (L1/L2 OSI) jako rozšíření Ethernetu, takže je nezávislé na vyšších vrstvách a podporuje TCP/IP, ale i starší protokoly NetBEUI a IPX/SPX.",
      "options": [
        "NetBEUI",
        "TCP/IP",
        "ISDN Q.931",
        "IPX/SPX",
        "SS7 (signalizace mobilních sítí)"
      ],
      "correct": [
        0,
        1,
        3
      ]
    },
    {
      "id": "q-88",
      "origNum": "88",
      "subtopic": "9. Ethernet pres rozvody 230 V",
      "question": "U přenosu síťových dat přes síťové rozvody 230V je přenos",
      "type": "single",
      "hint": "Elektrické rozvody mohou být sdílené v rámci domu – jak je zajištěno, aby soused neodposlouchával tvůj provoz?",
      "explanation": "Protože elektrické vedení je sdílené médium a signál by mohl proniknout k sousedům na stejné fázi, je přenos přes rozvody 230 V vždy šifrovaný (dříve 56bitovým DES, dnes 128bitovým AES).",
      "options": [
        "Vždy šifrovaný",
        "Šifrovaný pouze u třífázových průmyslových rozvodů",
        "Šifrovaný pouze při použití protokolu HTTPS",
        "Vždy nešifrovaný"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-313",
      "origNum": "313",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké frekvenční pásmo používá připojení pomocí rozvodů 230V:",
      "type": "single",
      "hint": "Síťové napětí má 50 Hz, ale data běží na desítkách nosných v řádu jednotek až zhruba dvaceti megahertzů.",
      "explanation": "Technologie HomePlug/Powerline pro rozvody 230 V využívá 84 nosných ve vysokofrekvenčním pásmu 4,3 – 20,9 MHz, které je bezpečně oddělené od silového kmitočtu 50 Hz.",
      "options": [
        "50 Hz – 4 kHz",
        "88 – 108 MHz",
        "4,3 – 20,9 MHz",
        "2,4 – 2,4835 GHz"
      ],
      "correct": [
        2
      ]
    }
  ],
  "gsm": [
    {
      "id": "q-29",
      "origNum": "29",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Maximálně kolik TS používá GPRS/EDGE v běžně používaných třídách 1 až 12 (celé číslo bez znaménka)? (písemná odpověď)",
      "type": "input",
      "accepted": [
        "5"
      ],
      "displayAnswer": "5",
      "hint": "V multislot třídách 1 až 12 platí omezení celkového součtu současně použitých slotů (DL + UL), typicky třeba 4+1 nebo 3+2.",
      "explanation": "V nejběžnějších multislot třídách 1 až 12 (např. třída 8, 10 a 12) dokáže telefon v jednom TDMA rámci obsloužit maximálně 5 časových slotů celkem (součet DL + UL, např. 4+1 nebo 3+2), protože zbytek rámce potřebuje na přeladění a měření okolních buněk."
    },
    {
      "id": "q-30",
      "origNum": "30",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Z kterých částí se skládá systém GSM: (+)",
      "type": "multi",
      "hint": "Podívej se na systém z nejvyššího pohledu: samotná mobilní síť buněk, její provozovatelé a okolní sítě, se kterými se propojuje.",
      "explanation": "Na nejvyšší úrovni se systém GSM skládá z vlastního celulárního systému GSM, operátorů, kteří jej spravují a provozují, a externích telekomunikačních sítí (např. pevná síť PSTN, ISDN nebo Internet), s nimiž je propojen.",
      "options": [
        "satelitního navigačního segmentu GPS",
        "lokální televizní kabelové sítě CATV",
        "operátorů",
        "externích telekomunikačních sítí",
        "celulárního systému GSM"
      ],
      "correct": [
        2,
        3,
        4
      ]
    },
    {
      "id": "q-31",
      "origNum": "31",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je maximální přenosová rychlost u EDGE na 1 TS v kb/s (číslo bez znaménka):",
      "type": "input",
      "accepted": [
        "59,2",
        "59.2"
      ],
      "displayAnswer": "59,2",
      "hint": "Je to těsně pod 60 kb/s – přesně hodnota nejvyššího kódovacího schématu MCS-9.",
      "explanation": "Při nejlepších signálových podmínkách používá EDGE kódovací schéma MCS-9 s modulací 8PSK (3 bity na symbol), které na jediném časovém slotu (TS) dosahuje maxima 59,2 kb/s."
    },
    {
      "id": "q-32",
      "origNum": "32",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Na kolik radiových kanálů je rozděleno pásmo 1800 MHz (celé číslo bez znaménka):",
      "type": "input",
      "accepted": [
        "374"
      ],
      "displayAnswer": "374",
      "hint": "Pásmo 1800 MHz má šířku 75 MHz pro každý směr a jeden kanál má 200 kHz – vyděl to a odečti jeden ochranný kanál.",
      "explanation": "Pásmo GSM 1800 MHz má pro uplink i downlink vyhrazeno po 75 MHz. Při šířce jednoho rádiového kanálu 200 kHz (0,2 MHz) vyjde 75 / 0,2 = 375 kanálů, přičemž jeden okrajový se vynechává jako ochranný, takže zbývá přesně 374 duplexních kanálů."
    },
    {
      "id": "q-33",
      "origNum": "33",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "U sítí GSM s GPRS je skupina zařízení B charakterizována: (1)",
      "type": "single",
      "options": [
        "při připojení pomocí GPRS, pokud nepřenášíme data, umí přijímat hovory i SMS, při přenosu dat pomocí GPRS je pro další komunikaci nedostupný. Většina telefonů s GPRS",
        "telefon umí přijímat hovory i SMS společně s daty GPRS",
        "zařízení umožňuje pouze přenos GPRS dat, není možné přes něj provozovat hlasové služby",
        "při připojení pomocí GPRS je pro hlasové služby nedostupný (nikdo se vám nedovolá), např. PCMCIA GPRS karty"
      ],
      "correct": [
        0
      ],
      "hint": "Třída A umí obojí najednou, třída C jen jedno z toho; třída B je zlatý střed většiny telefonů.",
      "explanation": "Zařízení třídy B dokážou být současně přihlášena do GSM i GPRS, ale neumějí přenášet hlas a data ve stejný okamžik. Při nečinnosti dat tedy přijmou hovor i SMS (data se pozastaví), ale během aktivního přenosu dat bývají pro hlas nedostupná."
    },
    {
      "id": "q-34",
      "origNum": "34",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaký typ modulace používá GSM pro EDGE?",
      "type": "single",
      "options": [
        "OFDM",
        "QAM",
        "GMSK, PSK",
        "QPSK"
      ],
      "correct": [
        2
      ],
      "hint": "EDGE si nechává původní modulaci GSM pro horší signál a přidává novou fázovou pro vysokou rychlost.",
      "explanation": "EDGE využívá adaptivně dvě modulace podle kvality signálu: pro nižší kódovací schémata (MCS1–MCS4) osvědčenou GMSK (1 bit/symbol) a pro vyšší rychlosti (MCS5–MCS9) fázovou modulaci 8-PSK (3 bity/symbol)."
    },
    {
      "id": "q-35",
      "origNum": "35",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaké frekvenční pásma využívá GSM v Evropě: (+)",
      "type": "multi",
      "options": [
        "850 MHz",
        "1900 MHz",
        "900 MHz",
        "1800 MHz"
      ],
      "correct": [
        2,
        3
      ],
      "hint": "V Americe je to 850 a 1900 MHz, v Evropě dvě „kulatější“ pásma (jedno je dvojnásobkem druhého).",
      "explanation": "V Evropě používá GSM pásmo 900 MHz (lepší pokrytí a dosah až 35 km) a 1800 MHz (větší kapacita kanálů vhodná do hustě obydlených měst, dosah do 8 km)."
    },
    {
      "id": "q-36",
      "origNum": "36",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kterými parametry je určen fyzický kanál u GSM sítí:",
      "type": "multi",
      "options": [
        "typem přenášeného burstu",
        "pořadovým číslem TS",
        "číslem RK",
        "pořadovým číslem v logickém kanálu"
      ],
      "correct": [
        1,
        2
      ],
      "hint": "GSM kombinuje FDM a TDM – k jednoznačnému určení fyzického kanálu tedy potřebuješ obě souřadnice.",
      "explanation": "Protože GSM používá současně frekvenční (FDM) i časový multiplex (TDM), je každý fyzický kanál jednoznačně dán číslem rádiového kanálu (RK, tj. frekvencí) a pořadovým číslem časového slotu (TS 0–7)."
    },
    {
      "id": "q-37",
      "origNum": "37",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik hovorů můžeme u HR GSM obecně přenést přes 1 RK (celé číslo bez znaménka):",
      "type": "input",
      "accepted": [
        "16"
      ],
      "displayAnswer": "16",
      "hint": "HR znamená Half Rate (poloviční rychlost) – oproti běžnému Full Rate se tak kapacita jednoho kanálu zdvojnásobí.",
      "explanation": "Jeden rádiový kanál má 8 časových slotů (TS). Zatímco u Full Rate (FR) zabere každý hovor celý 1 TS (max. 8 hovorů), u Half Rate (HR) sdílejí dva hovory jeden TS střídáním ob rámec, takže se na 1 RK vejde až 16 hovorů."
    },
    {
      "id": "q-38",
      "origNum": "38",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "V jaké fázi vývoje se nachází klasická síť GSM (TDMA + FDMA): (1)",
      "type": "single",
      "options": [
        "2.5",
        "3",
        "2.75",
        "4",
        "2"
      ],
      "correct": [
        4
      ],
      "hint": "1G byly analogové sítě (NMT), 3G pak UMTS – kam patří klasické digitální GSM?",
      "explanation": "Klasická síť GSM (TDMA + FDMA) představuje 2. generaci (2G) mobilních sítí, která přinesla plně digitální přenos hlasu a SMS. Rozšíření GPRS pak tvoří 2,5G a EDGE 2,75G."
    },
    {
      "id": "q-39",
      "origNum": "39",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaký typ modulace používá GSM pro GPRS?",
      "type": "single",
      "options": [
        "GMSK",
        "QAM",
        "OFDM",
        "QPSK",
        "8-PSK"
      ],
      "correct": [
        0
      ],
      "hint": "GPRS používá stejnou modulaci jako běžné hovory v GSM – teprve EDGE přidalo 8-PSK.",
      "explanation": "GPRS je paketová nadstavba nad klasickým GSM a na fyzické vrstvě nemění modulaci – využívá výhradně GMSK (1 bit na symbol), přičemž rychlost zvyšuje pouze spojováním více časových slotů a méně robustním kódováním CS1–CS4."
    },
    {
      "id": "q-40",
      "origNum": "40",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Logické kanály u GSM dělíme na: (1)",
      "type": "multi",
      "options": [
        "signalizační kanály - SC",
        "radiové kanály",
        "provozní kanály - TCH",
        "fyzické kanály"
      ],
      "correct": [
        0,
        2
      ],
      "hint": "Jedny kanály nesou samotný hlas či data uživatele, druhé slouží síti k řízení a spojování.",
      "explanation": "Logické kanály GSM se dělí do dvou základních skupin: provozní kanály (TCH – Traffic Channels), které přenášejí uživatelský hlas a data, a signalizační/řídicí kanály (SC – Signalling Channels), které obsluhují synchronizaci, vyhledávání a správu spojení."
    },
    {
      "id": "q-41",
      "origNum": "41",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je maximální rychlost pohybující se GSM stanice v km/h (celé číslo bez znaménka):",
      "type": "input",
      "accepted": [
        "250"
      ],
      "displayAnswer": "250",
      "hint": "Je to rychlost odpovídající zhruba rychlovlaku – nad ní už Dopplerův posuv ztěžuje příjem GSM.",
      "explanation": "Standard GSM je navržen pro bezproblémovou funkci a předávání spojení (handover) až do rychlosti pohybu mobilní stanice 250 km/h. Při vyšších rychlostech už výrazně roste Dopplerův frekvenční posuv signálu."
    },
    {
      "id": "q-42",
      "origNum": "42",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Na kolik radiových kanálů je rozděleno pásmo 900 MHz (celé číslo bez znaménka)? (písemná odpověď)",
      "type": "input",
      "accepted": [
        "124"
      ],
      "displayAnswer": "124",
      "hint": "Pásmo 900 MHz má šířku 25 MHz pro každý směr a šířka jednoho kanálu je 200 kHz – vyděl to a odečti 1 ochranný kanál.",
      "explanation": "V pásmu P-GSM 900 MHz je pro každý směr vyhrazeno 25 MHz (UL 890–915 MHz, DL 935–960 MHz). Při šířce kanálu 200 kHz (0,2 MHz) dostaneš 25 / 0,2 = 125 kanálů, z nichž 1 slouží jako ochranný, takže zbývá 124 duplexních rádiových kanálů."
    },
    {
      "id": "q-43",
      "origNum": "43",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Stanovte správné pořadí priorit u GSM sítí (od nejvyšší priority k nejnižší): (1)",
      "type": "single",
      "options": [
        "hovory/CSD -> HSCSD -> GPRS/EDGE",
        "HSCSD ->hovory/CSD -> GPRS/EDGE",
        "GPRS/EDGE -> HSCSD ->hovory/CSD",
        "HSCSD -> GPRS/EDGE ->hovory/CSD"
      ],
      "correct": [
        0
      ],
      "hint": "Hlas má v GSM vždy přednost, po něm jdou okruhově přepínaná data a nakonec paketové přenosy.",
      "explanation": "Síť GSM primárně upřednostňuje hlasové hovory a základní okruhová data (CSD), za nimi následuje vícenasobné okruhové HSCSD a nejnižší prioritu mají paketové přenosy GPRS/EDGE, které využívají jen aktuálně volné sloty."
    },
    {
      "id": "q-44",
      "origNum": "44",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Které typy GSM signalizačních kanálů znáte: (+)",
      "type": "multi",
      "options": [
        "BCCH",
        "TCH/H",
        "DCCH",
        "CCCH",
        "TCH/F"
      ],
      "correct": [
        0,
        2,
        3
      ],
      "hint": "Všechny tři zkratky končí na CCH (Control Channel) a liší se prvním písmenem: Broadcast, Common a Dedicated.",
      "explanation": "Signalizační kanály GSM se dělí na tři skupiny: BCCH (Broadcast – všesměrové vysílání parametrů buňky), CCCH (Common – společné pro navazování spojení a paging) a DCCH (Dedicated – vyhrazené pro konkrétní komunikující telefon)."
    },
    {
      "id": "q-45",
      "origNum": "45",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik hovorů můžeme u FR GSM obecně přenést přes 1 RK (celé číslo bez znaménka):",
      "type": "input",
      "accepted": [
        "8"
      ],
      "displayAnswer": "8",
      "hint": "FR (Full Rate) přiděluje každému hovoru přesně jeden časový slot v TDMA rámci.",
      "explanation": "Jeden rádiový kanál GSM má v každém TDMA rámci 8 časových slotů (TS). Při plné rychlosti (FR) potřebuje každý hovor celý 1 TS, takže jeden RK unese maximálně 8 současných hovorů."
    },
    {
      "id": "q-46",
      "origNum": "46",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Které konfigurace slotů patří k multislot třídě 10 GPRS/EDGE: (1)",
      "images": [
        "images/site_vypracovane_upraveno2019/image1.jpeg"
      ],
      "type": "single",
      "options": [
        "4+1, 3+2",
        "3+1",
        "4+1",
        "4+1, 3+2, 2+3, 1+4",
        "2+1"
      ],
      "correct": [
        0
      ],
      "hint": "Třída 10 umí maximálně 5 slotů celkem, nejvýše 4 pro DL a nejvýše 2 pro UL.",
      "explanation": "Multislot třída 10 povoluje maximálně 4 sloty pro download, 2 pro upload a nejvýše 5 slotů dohromady v jednom rámci. Jediné přípustné maximální kombinace jsou tedy 4+1 (DL+UL) a 3+2."
    },
    {
      "id": "q-47",
      "origNum": "47",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Která organizace v současné době vyvíjí sítě GSM:(1)",
      "images": [
        "images/site_vypracovane_upraveno2019/image2.png"
      ],
      "type": "single",
      "options": [
        "GSM",
        "ETSI",
        "ANSI",
        "IEEE"
      ],
      "correct": [
        1
      ],
      "hint": "Jde o evropský institut pro telekomunikační standardy (čtyřpísmenná zkratka začínající na E).",
      "explanation": "Standardizaci a vývoj sítí GSM má na starosti Evropský institut pro telekomunikační normy – ETSI (European Telecommunications Standards Institute), později ve spolupráci s konsorciem 3GPP."
    },
    {
      "id": "q-48",
      "origNum": "48",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaký je maximální vysílací výkon mobilní stanice v pásmu 1800 MHz ve W?",
      "type": "single",
      "hint": "Na 1800 MHz je povolený maximální výkon přesně poloviční oproti pásmu 900 MHz (kde jsou 2 W).",
      "explanation": "V pásmu GSM 1800 MHz je maximální vysílací výkon mobilní stanice omezen na 1 W (30 dBm), což je polovina oproti 2 W v pásmu 900 MHz a souvisí i s menšími buňkami v tomto pásmu. (Ve starších testových podkladech se někdy uváděla hodnota 0,8 W.)",
      "options": [
        "0,1",
        "1",
        "2",
        "10"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-49",
      "origNum": "49",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Maximálně kolik TS používá GPRS/EDGE v multislot třídě 12 pro UL (celé číslo bez znaménka)?",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Třída 12 je nejflexibilnější ze tříd 1 až 12 – pro upload dovolí stejně vysoké maximum jako pro download (při součtu nejvýše 5 slotů).",
      "explanation": "Multislot třída 12 podporuje kombinace 4+1, 3+2, 2+3 a 1+4 (celkem max. 5 slotů). Pro uplink (UL) tedy dokáže využít až 4 časové sloty najednou."
    },
    {
      "id": "q-50",
      "origNum": "50",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Pomocí kolika TS se přenese u GSM sítí 1 burst (celé číslo):",
      "type": "input",
      "accepted": [
        "1"
      ],
      "displayAnswer": "1",
      "hint": "Burst je přesně ta „dávka“ bitů, která vyplní jedno časové okénko v TDMA rámci.",
      "explanation": "Jeden burst (shluk dat) má délku 156,25 bitu a přesně odpovídá jednomu časovému slotu (TS) o trvání 0,577 ms. Jeden burst se tedy přenese během právě 1 TS."
    },
    {
      "id": "q-51",
      "origNum": "51",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "U sítí GSM a GPRS je skupina zařízení C charakterizována: (1)",
      "type": "single",
      "options": [
        "telefon umí přijímat hovory i SMS společně s daty GPRS",
        "zařízení umožňuje pouze přenos GPRS dat, není možnost přes něj provozovat hlasové služby",
        "při připojení pomocí GPRS, pokud nepřenášíme data, umí přijímat hovory i SMS, při přenosu dat pomocí GPRS je pro další komunikaci nedostupný. Většina telefonů s GPRS",
        "při připojení pomocí GPRS je pro hlasové služby nedostupný (nikdo se vám nedovolá), např. PCMCIA GPRS karty"
      ],
      "correct": [
        3
      ],
      "hint": "Třída C je nejjednodušší – zařízení umí být v jednu chvíli přihlášeno buď jen k hlasu, nebo jen k datům.",
      "explanation": "Zařízení skupiny C neumějí být současně registrována v okruhové (hlasové) i paketové (GPRS) části sítě. Jakmile se připojí přes GPRS, jsou pro hlasové hovory zcela nedostupná – typickým příkladem jsou čistě datové PCMCIA/USB GPRS modemy."
    },
    {
      "id": "q-52",
      "origNum": "52",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaký typ modulace používá GSM pro hovory: (1)",
      "images": [
        "images/site_vypracovane_upraveno2019/image3.png"
      ],
      "type": "single",
      "options": [
        "GMSK",
        "QPSK",
        "QAM",
        "OFDM",
        "8-PSK"
      ],
      "correct": [
        0
      ],
      "hint": "Stejná binární modulace jako u GPRS – přenáší 1 bit na symbol.",
      "explanation": "Pro klasické hovory používá GSM modulaci GMSK (Gaussian Minimum Shift Keying). Má sice nižší spektrální účinnost (1 bit/symbol), ale vyznačuje se konstantní obálkou signálu, což šetří baterii mobilu a zvyšuje odolnost proti rušení."
    },
    {
      "id": "q-53",
      "origNum": "53",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik základových stanic s jinou frekvencí musí být umístěno mezi základovými stanicemi se stejnou frekvencí? (písemná odpověď)",
      "type": "input",
      "accepted": [
        "2"
      ],
      "displayAnswer": "2",
      "hint": "Aby se dvě buňky se stejnou frekvencí vzájemně nerušily, musí mezi nimi být dostatečný prostorový rozestup.",
      "explanation": "Kvůli zamezení spolukanálového rušení se stejná frekvence v sousedních buňkách neopakuje – podle přednáškových podkladů musí mezi dvěma základnovými stanicemi se stejnou frekvencí ležet alespoň 2 základnové stanice s jinou frekvencí. (V jednom ze starších zdrojů je uvedena hodnota 3.)"
    },
    {
      "id": "q-54",
      "origNum": "54",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Která kódovací schémata používá GSM GPRS",
      "type": "single",
      "options": [
        "Mcs5-mcs9",
        "MCS1-MCS9",
        "CS1-CS4",
        "MCS1-MCS4"
      ],
      "correct": [
        2
      ],
      "hint": "EDGE má MCS1–MCS9, starší GPRS má jen čtyři schémata bez písmene M na začátku.",
      "explanation": "GPRS definuje čtyři kódovací schémata CS1 až CS4 (Coding Scheme), která se liší poměrem užitečných a zabezpečovacích bitů – od nejodolnějšího CS1 (9,05 kb/s na TS) až po nejrychlejší CS4 (21,4 kb/s na TS) prakticky bez opravného kódování."
    },
    {
      "id": "q-55",
      "origNum": "55",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je doba trvání 1 TDMA rámce u GSM v ms (celé číslo bez znaménka)",
      "type": "input",
      "accepted": [
        "4,615 ms (4615 µs)",
        "4,615",
        "4.615",
        "4,615 ms"
      ],
      "displayAnswer": "4,615 ms (4615 µs)",
      "hint": "Jeden TDMA rámec tvoří 8 slotů po zhruba 0,577 ms – vynásob si to.",
      "explanation": "Osm časových slotů po 0,577 ms (přesně 15/26 ms) dává dohromady délku jednoho TDMA rámce 4,615 ms (4615 µs, přesně 120/26 ms)."
    },
    {
      "id": "q-56",
      "origNum": "56",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je doba trvání 1 TS u GSM v ms (celé číslo bez znaménka)",
      "type": "input",
      "accepted": [
        "0,577 ms (577 µs)",
        "0,577",
        "0.577",
        "0,577 ms"
      ],
      "displayAnswer": "0,577 ms (577 µs)",
      "hint": "Vyděl délku celého TDMA rámce (4,615 ms) osmi sloty.",
      "explanation": "TDMA rámec o délce 4,615 ms se dělí na 8 stejných časových slotů, takže jeden TS trvá 4,615 / 8 ≈ 0,577 ms (577 µs). Za tuto dobu se přenese jeden burst."
    },
    {
      "id": "q-57",
      "origNum": "57",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je maximální přenosová rychlost u GPRS na 1 TS v kb/s (číslo bez znaménka)",
      "type": "input",
      "accepted": [
        "21.4"
      ],
      "displayAnswer": "21.4",
      "hint": "Jde o rychlost nejvyššího kódovacího schématu CS4 – o něco málo přes 20 kb/s.",
      "explanation": "Nejrychlejší kódovací schéma GPRS (CS4) vypouští zabezpečovací kódy a dosahuje na jednom časovém slotu teoretického maxima 21,4 kb/s (vyžaduje však velmi dobrý signál u vysílače)."
    },
    {
      "id": "q-58",
      "origNum": "58",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je maximální přenosová rychlost u HSCSD na 1 TS v kb/s (číslo bez znaménka)",
      "type": "input",
      "accepted": [
        "14,4",
        "14.4"
      ],
      "displayAnswer": "14,4",
      "hint": "Oproti základnímu CSD (9,6 kb/s) zvedlo HSCSD rychlost na jednom slotu o polovinu.",
      "explanation": "HSCSD (High-Speed Circuit-Switched Data) zlepšilo kanálové kódování oproti 9,6 kb/s u CSD a dosahuje až 14,4 kb/s na jeden časový slot (TS). (Ve starších testových podkladech se uvádělo 43,2 kb/s, což je ale celková rychlost při spojení 3 TS.)"
    },
    {
      "id": "q-59",
      "origNum": "59",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká je šířka RK u GSM v kHz (číslo)",
      "type": "input",
      "accepted": [
        "200"
      ],
      "displayAnswer": "200",
      "hint": "Připomeň si, jak z 25 MHz v pásmu 900 MHz vznikne 124 kanálů (+ 1 ochranný): 25 000 kHz / 125.",
      "explanation": "Každý rádiový kanál (RK) v síti GSM má pevně definovanou šířku pásma 200 kHz (0,2 MHz), a to jak v pásmu 900 MHz, tak v pásmu 1800 MHz."
    },
    {
      "id": "q-60",
      "origNum": "60",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaká kódovací schémata používá GSM EDGE",
      "type": "single",
      "hint": "Oproti GPRS (CS1–CS4) přibylo na začátku M (Modulation) a schémat je celkem devět.",
      "explanation": "EDGE používá devět modulačně-kódovacích schémat MCS1 až MCS9 (Modulation and Coding Scheme). Schémata MCS1–MCS4 využívají modulaci GMSK a MCS5–MCS9 přepínají na rychlejší 8-PSK.",
      "options": [
        "QAM1 – QAM4",
        "MCS1 – MCS9",
        "CS1 – CS4",
        "GMSK1 – GMSK8"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-61",
      "origNum": "61",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaký je maximální vysílací výkon mobilní stanice v pásmu 900 MHz ve W",
      "type": "single",
      "hint": "V pásmu 900 MHz smí telefon vysílat dvojnásobným výkonem oproti pásmu 1800 MHz (1 W).",
      "explanation": "Maximální vysílací výkon mobilní stanice v pásmu GSM 900 MHz jsou 2 W (33 dBm). Vyšší povolený výkon a nižší útlum v tomto pásmu umožňují dosah buňky až 35 km.",
      "options": [
        "0,5",
        "1",
        "2",
        "5"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-62",
      "origNum": "62",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Jaký je odstup mezi příjmem a vysíláním u mobilní stanice v TS (číslo)",
      "type": "input",
      "accepted": [
        "3"
      ],
      "displayAnswer": "3",
      "hint": "Telefon v GSM nevysílá a nepřijímá ve stejném slotu – kolik slotů po příjmu počká, než odvysílá svůj uplink?",
      "explanation": "Mobilní stanice má uplink posunutý o 3 časové sloty (TS) za downlinkem. Díky tomu nepotřebuje drahý duplexní filtr pro současný příjem a vysílání a mezi oběma režimy jen přepíná."
    },
    {
      "id": "q-63",
      "origNum": "63",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik multirámců tvoří superrámec u provozního kanálu (číslo)",
      "type": "input",
      "accepted": [
        "51"
      ],
      "displayAnswer": "51",
      "hint": "Provozní multirámec má 26 TDMA rámců a celý superrámec jich má vždy 1326 – kolikrát se tam tedy vejde?",
      "explanation": "U provozního kanálu (TCH) má multirámec 26 TDMA rámců, takže aby superrámec měl vždy stejnou délku 1326 TDMA rámců (6,12 s), musí se skládat z 51 takových multirámců (26 × 51 = 1326)."
    },
    {
      "id": "q-64",
      "origNum": "64",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik multirámců tvoří superrámec u signalizačního kanálu (číslo)",
      "type": "input",
      "accepted": [
        "26"
      ],
      "displayAnswer": "26",
      "hint": "Signalizační multirámec má 51 TDMA rámců a celý superrámec má vždy 1326 rámců – spočítej podíl.",
      "explanation": "Signalizační multirámec má 51 TDMA rámců, proto superrámec signalizačního kanálu tvoří právě 26 multirámců. Výsledná délka superrámce (51 × 26 = 1326 TDMA rámců) je tak u obou typů kanálů totožná."
    },
    {
      "id": "q-65",
      "origNum": "65",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik superrámců tvoří jeden hyperrámec (číslo)",
      "type": "input",
      "accepted": [
        "2048"
      ],
      "displayAnswer": "2048",
      "hint": "Jde o mocninu dvojky (2¹¹), která určuje celý cyklus číslování rámců pro šifrování v GSM (cca 3,5 hodiny).",
      "explanation": "Jeden hyperrámec se skládá z 2048 (2¹¹) superrámců, což představuje 2 715 648 TDMA rámců (přibližně 3 hodiny 28 minut). Takto dlouhý cyklus slouží jako čítač pro šifrovací algoritmus a přeskakování frekvencí."
    },
    {
      "id": "q-66",
      "origNum": "66",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik TDMA rámců tvoří multirámec u provozního kanálu (číslo)",
      "type": "input",
      "accepted": [
        "26"
      ],
      "displayAnswer": "26",
      "hint": "Provozní multirámec má 24 rámců pro hovor/data, 1 pro pomalou signalizaci a 1 prázdný – sečti je.",
      "explanation": "Multirámec provozního kanálu (TCH) tvoří 26 TDMA rámců (trvá 120 ms): 24 rámců nese samotný hovor/data, 1 slouží pro pomalou přidruženou signalizaci (SACCH) a 1 je prázdný (využívá se např. k měření sousedních buněk)."
    },
    {
      "id": "q-67",
      "origNum": "67",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik TDMA rámců tvoří multirámec u signalizačního kanálu (číslo)",
      "type": "input",
      "accepted": [
        "51"
      ],
      "displayAnswer": "51",
      "hint": "Signalizační multirámec je téměř dvakrát delší než provozní (26 rámců) – je to těsně nad padesátkou.",
      "explanation": "Multirámec signalizačního kanálu se skládá z 51 TDMA rámců (trvá 235,4 ms). Větší počet rámců dovoluje pružněji poskládat různé řídicí kanály (synchronizační, kmitočtové, pagingové aj.)."
    },
    {
      "id": "q-68",
      "origNum": "68",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Kolik typů burstů znáte u GSM sítí (celé číslo)",
      "type": "input",
      "accepted": [
        "5"
      ],
      "displayAnswer": "5",
      "hint": "Kromě normálního burstu existují čtyři speciální: synchronizační, pro kmitočtovou korekci, přístupový a prázdný.",
      "explanation": "Standard GSM definuje celkem 5 typů burstů podle jejich funkce: normální (přenos dat/hovoru), synchronizační, pro kmitočtovou korekci, přístupový (kratší, pro první oslovení BTS) a prázdný (výplňový)."
    },
    {
      "id": "q-69",
      "origNum": "69",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Napište základní jednotkou přenosu v GSM sítích (jedno slovo)",
      "type": "input",
      "accepted": [
        "Burst"
      ],
      "displayAnswer": "Burst",
      "hint": "Anglický výraz pro krátký „shluk“ nebo „dávku“ bitů vyslanou během jednoho časového slotu.",
      "explanation": "Základní fyzickou jednotkou přenosu v GSM je burst – krátký blok 156,25 bitu (včetně ochranného intervalu), který se odvysílá během jednoho časového slotu (0,577 ms)."
    },
    {
      "id": "q-70",
      "origNum": "70",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "U HR GSM je hovor přenášen",
      "type": "single",
      "hint": "Half Rate využívá jen polovinu kapacity slotu – jak se tedy v čase střídají dva hovory na stejném TS?",
      "explanation": "U Half Rate (HR) GSM zabírá každý hovor jen poloviční datový tok, takže se jeho data posílají v každém druhém TDMA rámci. Dva HR hovory tak sdílejí stejný časový slot (TS) střídáním po rámcích, čímž se zdvojnásobí hlasová kapacita buňky.",
      "options": [
        "V každém druhém rámci (dva HR hovory sdílí 1 TS střídáním po rámcích)",
        "V každém TDMA rámci v plné délce časového slotu",
        "Pouze v řídicím slotu TS0 na nosné frekvenci C0",
        "Současně ve dvou sousedních časových slotech jednoho rámce"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-71",
      "origNum": "71",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Z kterých bloků se skládá GSM BSS",
      "type": "multi",
      "hint": "BSS je rádiová (základnová) část sítě: samotné vysílače a jejich řídicí jednotka.",
      "explanation": "Podsystém základnových stanic BSS (Base Station Subsystem) tvoří základnové stanice BTS (vlastní rádiové vysílače/přijímače v buňkách) a jejich řídicí jednotka BSC (Base Station Controller), která spravuje rádiové kanály a handovery.",
      "options": [
        "BTS",
        "BSC",
        "HLR",
        "VLR",
        "MSC"
      ],
      "correct": [
        0,
        1
      ]
    },
    {
      "id": "q-72",
      "origNum": "72",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Zkratka GSM znamená",
      "type": "single",
      "hint": "Původně francouzská Groupe Spécial Mobile byla přejmenována na anglický „globální systém pro mobilní komunikaci“.",
      "explanation": "Zkratka GSM znamená Global System for Mobile Communication (původně Groupe Spécial Mobile) – celosvětově nejrozšířenější standard 2. generace digitálních mobilních sítí.",
      "options": [
        "Global Standard for Multimedia Cellular",
        "Group Service for Mobile Connectivity",
        "General System for Multiplexed Communication",
        "Global System for Mobile Communication"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-73",
      "origNum": "73",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "Z kterých bloků se skládá GSM NSS:",
      "type": "multi",
      "hint": "Patří sem hlavní spojovací ústředna, čtyři databáze/registry (domovský, návštěvnický, autentizační, registr zařízení) a centrum pro textovky.",
      "explanation": "Síťový a spojovací podsystém NSS (Network and Switching Subsystem) tvoří ústředna MSC, domovský registr HLR, návštěvnický registr VLR, autentizační centrum AuC, registr IMEI zařízení EiR a středisko pro SMS zprávy SMSC.",
      "options": [
        "BSC",
        "VLR",
        "BTS",
        "EiR",
        "MSC",
        "HLR",
        "AuC",
        "SMSC"
      ],
      "correct": [
        1,
        3,
        4,
        5,
        6,
        7
      ]
    },
    {
      "id": "q-74",
      "origNum": "74",
      "subtopic": "6. GSM, GPRS, EDGE",
      "question": "O které uzly je třeba rozšířit GSM pro paketové přenosy:",
      "type": "multi",
      "hint": "Jde o dva „podpůrné uzly GPRS“ – jeden obsluhující (Serving) a druhý bránový (Gateway).",
      "explanation": "Klasické GSM je okruhově přepínané, proto pro paketové přenosy (GPRS/EDGE) potřebuje dva nové uzly: SGSN (Serving GPRS Support Node – sleduje polohu a doručuje pakety mobilům) a GGSN (Gateway GPRS Support Node – slouží jako brána do externích IP sítí/Internetu).",
      "options": [
        "HLR",
        "SGSN",
        "MSC",
        "GGSN",
        "BSC"
      ],
      "correct": [
        1,
        3
      ]
    },
    {
      "id": "q-217",
      "origNum": "217",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které typy rozhraní se používají pro komunikaci mezi mobilním telefonem a PC: (+)",
      "type": "multi",
      "hint": "Vzpomeň si na tři klasické cesty, jak připojit mobil k PC: drátem, bezdrátově rádiem a dříve i infračerveným paprskem.",
      "explanation": "Pro propojení mobilního telefonu s počítačem (např. při použití telefonu jako modemu nebo přenosu dat) se používá kabelové rozhraní USB, bezdrátový Bluetooth a u starších telefonů i optické infračervené rozhraní IrDA.",
      "options": [
        "PS/2",
        "USB",
        "Bluetooth",
        "IrDA",
        "VGA",
        "SATA"
      ],
      "correct": [
        1,
        2,
        3
      ]
    },
    {
      "id": "q-239",
      "origNum": "239",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální přenosová rychlost HSCSD pro DL řádově v kb/s",
      "type": "single",
      "hint": "Jeden slot HSCSD dá 14,4 kb/s a běžně se spojovaly 2 až 4 sloty – jaký je to řád v kb/s?",
      "explanation": "HSCSD spojuje více časových slotů po 14,4 kb/s (typicky 3–4 TS, tj. 43,2 až 57,6 kb/s), takže maximální rychlost downloadu se pohybuje v řádu desítek kb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-245",
      "origNum": "245",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které konfigurace slotů patří k multislot třídě 12 GPRS/EDGE",
      "type": "multi",
      "hint": "Třída 12 umí max. 4 sloty pro DL, max. 4 pro UL a součet DL + UL nejvýše 5 – vypiš všechny kombinace dávající 5.",
      "explanation": "Multislot třída 12 umožňuje využít až 4 TS pro download i pro upload při celkovém limitu 5 TS v rámci. Proto zahrnuje všechny čtyři maximální konfigurace: 4+1, 3+2, 2+3 a 1+4.",
      "options": [
        "3+2",
        "4+1",
        "1+4",
        "2+3",
        "5+1",
        "4+2"
      ],
      "correct": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "q-246",
      "origNum": "246",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které konfigurace slotů patří k multislot třídě 8 GPRS/EDGE",
      "type": "single",
      "hint": "Třída 8 je čistě asymetrická: pro stahování povolí maximum 4 sloty, pro odesílání jen 1.",
      "explanation": "Multislot třída 8 má limity max. 4 TS pro download, max. 1 TS pro upload a max. 5 TS celkem. Její jedinou maximální konfigurací je proto 4+1.",
      "options": [
        "4+1",
        "2+2",
        "3+2",
        "4+2"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-247",
      "origNum": "247",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které typy burstů v GSM sítích znáte",
      "type": "multi",
      "hint": "Je jich pět: jeden na běžná data, dva na naladění času a frekvence, jeden na první zaklepání do sítě a jeden výplňový.",
      "explanation": "V GSM existuje 5 typů burstů: normální burst (uživatelská data a signalizace), synchronizační burst (časová synchronizace), burst pro kmitočtovou korekci (naladění frekvence), přístupový burst (první požadavek telefonu na BTS) a prázdný burst (výplň nevyužitých slotů).",
      "options": [
        "Přístupový burst",
        "Konfigurační burst",
        "Šifrovací burst",
        "Burst pro kmitočtovou korekci",
        "Normální burst",
        "Synchronizační burst",
        "Prázdný burst"
      ],
      "correct": [
        0,
        3,
        4,
        5,
        6
      ]
    },
    {
      "id": "q-248",
      "origNum": "248",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které typy GSM provozních kanálů znáte",
      "type": "multi",
      "hint": "Provozní kanály (TCH) se dělí podle rychlosti přenosu hlasu na plnou (Full) a poloviční (Half).",
      "explanation": "Provozní kanály (Traffic Channels) se dělí na TCH/F (Full Rate – plná rychlost, 1 hovor na 1 TS) a TCH/H (Half Rate – poloviční rychlost, 2 hovory sdílejí 1 TS střídáním ob rámec).",
      "options": [
        "TCH/H",
        "SCH",
        "BCCH",
        "RACH",
        "TCH/F"
      ],
      "correct": [
        0,
        4
      ]
    },
    {
      "id": "q-251",
      "origNum": "251",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik TS používá GPRS/EDGE v multislot třídě 10 pro DL (číslo)",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Třída 10 povoluje celkem max. 5 slotů a nejméně jeden potřebuje pro zpětný směr – kolik tedy zbývá maximálně pro download?",
      "explanation": "Multislot třída 10 podporuje konfigurace 4+1 a 3+2, takže pro směr download (DL) dokáže využít maximálně 4 časové sloty."
    },
    {
      "id": "q-252",
      "origNum": "252",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik TS používá GPRS/EDGE v multislot třídě 8 pro DL (číslo)",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Třída 8 má celkem max. 5 slotů a jen jediný je vyhrazen pro upload – kolik jich tedy zbývá pro stahování?",
      "explanation": "Multislot třída 8 pracuje v konfiguraci 4+1 (DL+UL), což znamená maximálně 4 časové sloty pro download."
    },
    {
      "id": "q-253",
      "origNum": "253",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik TS používá GPRS/EDGE v multislot třídě 8 pro UL (celé číslo bez znaménka)",
      "type": "input",
      "accepted": [
        "1"
      ],
      "displayAnswer": "1",
      "hint": "Třída 8 je silně asymetrická ve prospěch stahování (4 sloty DL z celkových 5) – kolik zbývá pro upload?",
      "explanation": "Multislot třída 8 je navržena čistě pro stahování v konfiguraci 4+1, takže pro směr upload (UL) povoluje maximálně 1 časový slot."
    },
    {
      "id": "q-255",
      "origNum": "255",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Napište zkratku GSM pomalého signalizačního kanálu, přes které jsou posílány SMS během hovoru (1 zkratka)",
      "type": "input",
      "accepted": [
        "SACCH"
      ],
      "displayAnswer": "SACCH",
      "hint": "Vzpomeň si na anglickou zkratku pro „Slow Associated Control Channel“ — pomalý přidružený řídicí kanál.",
      "explanation": "Během probíhajícího hovoru přenáší GSM doprovodnou signalizaci (měření kvality signálu, řízení výkonu i SMS zprávy) po pomalém přidruženém kanálu SACCH (Slow Associated Control Channel), aniž by bylo nutné hovor přerušit."
    },
    {
      "id": "q-262",
      "origNum": "262",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Plné znění zkratky GPRS je",
      "type": "single",
      "hint": "Zkratka popisuje „obecnou paketovou rádiovou službu“ nad sítí GSM.",
      "explanation": "GPRS znamená General Packet Radio Service (v testovém podkladu psáno „Paket“) — přineslo do hlasové sítě GSM přepojování paketů, díky čemuž se platí za přenesená data místo času spojení.",
      "options": [
        "Global Protocol for Radio Switching",
        "General Paket Radio Service",
        "GSM Personal Routing System",
        "Guided Packet Relay Standard"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-266",
      "origNum": "266",
      "subtopic": "Doplňková ze zkoušky",
      "question": "U sítí GSM s GPRS je skupina zařízení A charakterizována",
      "type": "single",
      "hint": "Třídy mobilů pro GPRS jsou A, B a C — áčko je ta nejvyšší a nejkomfortnější, co zvládá všechno naráz.",
      "explanation": "Zařízení třídy A (Class A) podporují současný provoz hlasových hovorů/SMS (GSM) i paketových dat (GPRS) v jeden okamžik, zatímco běžnější třída B data při hovoru pozastaví a třída C umí v danou chvíli jen jedno z toho.",
      "options": [
        "Telefon umí přijímat hovory i SMS společně s daty GPRS",
        "Telefon při příchozím hovoru datový přenos GPRS dočasně pozastaví",
        "Telefon nepodporuje hlasové hovory a slouží výhradně jako datový modem",
        "Telefon dokáže v daném okamžiku pracovat pouze v režimu GSM nebo pouze v režimu GPRS (ruční přepínání)"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-268",
      "origNum": "268",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Z kterých bloků se skládá GSM OSS",
      "type": "multi",
      "hint": "Podpůrný subsystém (OSS) zastřešuje tři centra končící na „C“: provoz a údržbu, administraci a řízení celé sítě.",
      "explanation": "GSM OSS (Operation and Support Subsystem) sdružuje bloky OMC (Operation and Maintenance Center), ADC (Administration Center) a NMC (Network Management Center), které společně zajišťují dohled, konfiguraci a správu sítě.",
      "options": [
        "OMC",
        "SGSN",
        "HLR",
        "ADC",
        "NMC",
        "BTS"
      ],
      "correct": [
        0,
        3,
        4
      ]
    },
    {
      "id": "q-274",
      "origNum": "274",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká pásma využívá GSM v Americe",
      "type": "multi",
      "options": [
        "850 MHz",
        "1900 MHz",
        "900 MHz",
        "1800 MHz"
      ],
      "correct": [
        0,
        1
      ],
      "hint": "Evropa používá 900 a 1800 MHz — v Americe jsou obě pásma posunutá o 50/100 MHz jinam.",
      "explanation": "V Severní a Jižní Americe byly evropské kmitočty 900 a 1800 MHz obsazeny jinými službami, proto tamní sítě GSM využívají pásma 850 MHz a 1900 MHz (PCS)."
    },
    {
      "id": "q-281",
      "origNum": "281",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kolik TS používá HSCSD v třídě 4 a 5 (číslo)?",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Třída 4 a 5 u HSCSD umí spojit tolik časových slotů, kolik je polovina jednoho celého TDMA rámce GSM.",
      "explanation": "HSCSD (High-Speed Circuit-Switched Data) zvyšuje rychlost agregací více časových slotů (TS) v jednom TDMA rámci (který má 8 TS); ve třídách 4 a 5 dokáže mobil současně využít až 4 TS."
    },
    {
      "id": "q-285",
      "origNum": "285",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Který síťový protokol přenáší síť GSM/GPRS?",
      "type": "single",
      "hint": "GPRS propojuje mobil přímo s internetem, takže přenáší stejnou rodinu protokolů jako běžný počítač.",
      "explanation": "Paketová nadstavba GPRS nad GSM byla navržena pro přímé propojení s veřejným internetem, a proto přenáší standardní síťové pakety rodiny TCP/IP (případně X.25).",
      "options": [
        "TCP/IP",
        "NetBEUI",
        "AppleTalk",
        "IPX/SPX"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-290",
      "origNum": "290",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Který síťový protokol přenáší síť GSM/EDGE?",
      "type": "single",
      "hint": "EDGE mění jen modulaci na rádiové vrstvě, síťový protokol pro přístup k internetu zůstává stejný jako u GPRS.",
      "explanation": "EDGE (Enhanced Data Rates for GSM Evolution) pouze zrychluje rádiový přenos pomocí modulace 8-PSK, ale na síťové vrstvě nadále přenáší standardní pakety TCP/IP.",
      "options": [
        "TCP/IP",
        "DECnet",
        "IPX/SPX",
        "NetBEUI"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-292",
      "origNum": "292",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální rychlost pohybující se stanice u sítě GPRS/EDGE v km/h?",
      "type": "single",
      "hint": "Představ si rychlost vysokorychlostního vlaku — přesně na tu byla mobilita GSM/GPRS/EDGE navržena.",
      "explanation": "Kvůli Dopplerovu posuvu a nutnosti předávat spojení mezi buňkami (handover) je maximální podporovaná rychlost pohybu stanice v sítích GSM/GPRS/EDGE stanovena na 250 km/h.",
      "options": [
        "120",
        "250",
        "350",
        "500"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-293",
      "origNum": "293",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik aktivních TS používá GPRS/EDGE v multislot třídě 10 pro UL (číslo)?",
      "type": "input",
      "accepted": [
        "2"
      ],
      "displayAnswer": "2",
      "hint": "Multislot třída 10 má konfiguraci 4+2 (max. 5 celkem) — menší z obou čísel patří směru od mobilu k vysílači.",
      "explanation": "V GPRS/EDGE multislot třídě 10 může zařízení využít nejvýše 4 TS pro downlink a 2 TS pro uplink (při limitu maximálně 5 aktivních slotů současně), což odpovídá asymetrickému internetovému provozu."
    },
    {
      "id": "q-294",
      "origNum": "294",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik aktivních TS používá GPRS/EDGE v multislot třídě 32 pro DL (číslo)?",
      "type": "input",
      "accepted": [
        "5"
      ],
      "displayAnswer": "5",
      "hint": "Třída 32 má konfiguraci 5+3 — pro stahování (DL) využívá vyšší z obou čísel.",
      "explanation": "Multislot třída 32 umožňuje použít až 5 časových slotů (TS) pro downlink (stahování), což výrazně zvyšuje maximální rychlost příjmu dat v sítích GPRS/EDGE."
    },
    {
      "id": "q-295",
      "origNum": "295",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik aktivních TS používá GPRS/EDGE v multislot třídě 32 pro UL (číslo)?",
      "type": "input",
      "accepted": [
        "3"
      ],
      "displayAnswer": "3",
      "hint": "Třída 32 má konfiguraci 5+3 — pro odesílání (UL) patří to menší číslo.",
      "explanation": "Ve třídě 32 může mobilní stanice přidělit pro uplink (odesílání) maximálně 3 časové sloty (TS), při celkovém omezení nejvýše 6 aktivních slotů najednou."
    },
    {
      "id": "q-298",
      "origNum": "298",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Signalizační kanál GSM je vysílán v rámci:",
      "type": "single",
      "hint": "Signalizace má v GSM pevně vyhrazený úplně první časový slot na úplně prvním (majákovém) rádiovém kanálu.",
      "explanation": "Základní společné signalizační a řídicí kanály GSM (např. BCCH, FCCH, SCH) se vysílají v nultém časovém slotu (TS0) na základním majákovém rádiovém kanálu C0 (RK C0), který mobil po zapnutí vyhledává jako první.",
      "options": [
        "TS0, RK C0",
        "TS1, RK C0",
        "TS0 až TS7 na všech nosných kanálech současně",
        "TS7, RK C1"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-300",
      "origNum": "300",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Maximálně kolik aktivních TS používá GPRS/EDGE (součet pro DL a UL) v dnes již používané třídě 32 (číslo):",
      "type": "input",
      "accepted": [
        "6"
      ],
      "displayAnswer": "6",
      "hint": "Pozor: i když třída 32 umí 5 DL a 3 UL, telefon nemůže použít 5+3 najednou — celkový součet je nižší.",
      "explanation": "Multislot třída 32 má sice limity 5 TS pro DL a 3 TS pro UL, ale hardwarové přepínání mezi vysíláním a příjmem omezuje celkový součet současně aktivních časových slotů na maximálně 6 (např. 5+1, 4+2 nebo 3+3)."
    },
    {
      "id": "q-303",
      "origNum": "303",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaký je maximální vysílací výkon mobilní stanice v pásmu 900 MHz ve W řádově?",
      "type": "single",
      "hint": "U mobilu do kapsy v pásmu 900 MHz určitě nejde o desítky ani stovky wattů, ale ani o setiny.",
      "explanation": "Ruční mobilní stanice v pásmu GSM 900 MHz mají maximální vysílací výkon řádově v jednotkách wattů (konkrétně 2 W, v pásmu 1800 MHz 1 W). (Poznámka: v jednom ze starších studijních zdrojů bylo chybně uvedeno 10.)",
      "options": [
        "Desetiny (0,2 W)",
        "Jednotky (2 W)",
        "Stovky (200 W)",
        "Desítky (20 W)"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-304",
      "origNum": "304",
      "subtopic": "Doplňková ze zkoušky",
      "question": "V jaké fázi vývoje se nachází současná síť GSM (TDMA + FDMA) v ČR:",
      "type": "single",
      "hint": "Klasické GSM je 2G, GPRS je 2,5G — a s nadstavbou EDGE jsme ještě o čtvrt generace dál.",
      "explanation": "Současné sítě GSM v ČR podporují technologii EDGE (EGPRS), která se označuje jako 2,75G (2 a ¾ generace) — tedy mezistupeň mezi GPRS (2,5G) a UMTS (3G).",
      "options": [
        "2",
        "2 a ½",
        "2 a ¾",
        "3 a ½"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-354",
      "origNum": "354",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je nakreslena struktura: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_3.jpg"
      ],
      "type": "single",
      "options": [
        "provozního kanálu",
        "zpětnovazebního kanálu",
        "signalizačních kanálů",
        "synchronizačního kanálu"
      ],
      "correct": [
        2
      ],
      "hint": "Sleduj na schématu délku multirámce (51 rámců) a zkratky jako BCCH, CCCH nebo SDCCH.",
      "explanation": "Multirámec o délce 51 TDMA rámců slouží v GSM pro přenos společných a vyhrazených signalizačních kanálů (BCCH, FCCH, SCH, CCCH/SDCCH), zatímco provozní kanály používají 26rámcový multirámec."
    },
    {
      "id": "q-355",
      "origNum": "355",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je znázorněn: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_4.png"
      ],
      "type": "single",
      "options": [
        "normální burst",
        "synchronizační burst",
        "přístupový burst",
        "burst pro kmitočtovou korekci",
        "prázdný burst"
      ],
      "correct": [
        3
      ],
      "hint": "Hledej na obrázku dlouhou nepřerušenou řadu samých nul (142 nulových bitů uprostřed burstu).",
      "explanation": "Burst pro kmitočtovou korekci (Frequency Correction Burst, FB) obsahuje 142 pevných nulových bitů, což při GMSK modulaci vytvoří čistou sinusovou vlnu, na kterou mobil přesně doladí svůj lokální oscilátor."
    },
    {
      "id": "q-356",
      "origNum": "356",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je zakreslena struktura: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-7_1.jpg"
      ],
      "type": "single",
      "options": [
        "provozního kanálu",
        "signalizačních kanálů",
        "zpětnovazebního kanálu",
        "synchronizačního kanálu"
      ],
      "correct": [
        0
      ],
      "hint": "Všímej si na schématu 26rámcového multirámce složeného převážně z bloků TCH (Traffic Channel).",
      "explanation": "Provozní kanál (TCH) v GSM má 26rámcový multirámec, kde 24 rámců nese samotná hlasová/uživatelská data, jeden rámec patří pomalému řídicímu kanálu SACCH a jeden je prázdný (Idle)."
    },
    {
      "id": "q-366",
      "origNum": "366",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Která třídy (multiclass) se běžně používají u mobilních telefonů pro přenos dat pomocí EDGE: (+)",
      "type": "multi",
      "hint": "Jde o trojici po sobě jdoucích sudých čísel kolem desítky, které dominovaly běžným EDGE telefonům.",
      "explanation": "U běžných mobilních telefonů s EDGE se nejčastěji nasazovaly multislot třídy 8 (4+1), 10 (4+2, max. 5) a 12 (4+4, max. 5), které nabízely dobrý kompromis mezi rychlostí a cenou čipsetu.",
      "options": [
        "12",
        "4",
        "8",
        "2",
        "10",
        "18"
      ],
      "correct": [
        0,
        2,
        4
      ]
    },
    {
      "id": "q-369",
      "origNum": "369",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je znázorněn: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_1.jpg"
      ],
      "type": "single",
      "options": [
        "normální burst",
        "synchronizační burst",
        "přístupový burst",
        "burst pro kmitočtovou korekci",
        "prázdný burst"
      ],
      "correct": [
        0
      ],
      "hint": "Rozpoznáš ho podle symetrického rozložení: 2× 57 bitů uživatelských dat a uprostřed 26bitová trénovací sekvence.",
      "explanation": "Normální burst (Normal Burst, NB) je základní přenosová jednotka GSM pro hlas i běžnou signalizaci — obsahuje 3 okrajové bity, 2× 57 bitů dat, 2 příznakové bity (stealing flags) a 26bitovou trénovací sekvenci uprostřed pro ekvalizaci kanálu."
    },
    {
      "id": "q-370",
      "origNum": "370",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je znázorněn: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_2.jpg"
      ],
      "type": "single",
      "options": [
        "normální burst",
        "synchronizační burst",
        "přístupový burst",
        "burst pro kmitočtovou korekci",
        "prázdný burst"
      ],
      "correct": [
        1
      ],
      "hint": "Má nápadně dlouhou 64bitovou trénovací sekvenci uprostřed a po stranách jen 2× 39 bitů šifrovaných dat.",
      "explanation": "Synchronizační burst (Synchronization Burst, SB) slouží k přesné časové synchronizaci mobilu se základnovou stanicí; delší 64bitová synchronizační sekvence usnadňuje zachycení časování a přenáší číslo TDMA rámce i kód stanice (BSIC)."
    },
    {
      "id": "q-371",
      "origNum": "371",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je znázorněn: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-8_3.jpg"
      ],
      "type": "single",
      "options": [
        "normální burst",
        "synchronizační burst",
        "přístupový burst",
        "burst pro kmitočtovou korekci",
        "prázdný burst"
      ],
      "correct": [
        2
      ],
      "hint": "Poznáš ho podle mimořádně dlouhého ochranného intervalu (68,25 bitu) na konci, protože mobil ještě nezná svou vzdálenost od vysílače.",
      "explanation": "Přístupový burst (Access Burst, AB) posílá mobil při prvním pokusu o spojení na kanálu RACH; dlouhý ochranný interval 68,25 bitu zabraňuje kolizi s dalším slotem, dokud síť nezměří zpoždění (Timing Advance) dané vzdáleností mobilu."
    },
    {
      "id": "q-378",
      "origNum": "378",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kteří mobilní operátoři využívají datové přenosy pomocí GPRS/EDGE:",
      "type": "multi",
      "options": [
        "T-mobile",
        "Nordic telecom (bývalý U:fon)",
        "O2",
        "Vodafone"
      ],
      "correct": [
        0,
        2,
        3
      ],
      "hint": "Jde o všechny tři tradiční velké české operátory s vlastní 2G sítí.",
      "explanation": "Všichni tři hlavní čeští mobilní operátoři (T-Mobile, O2 i Vodafone) nadále udržují svou 2G síť GSM včetně datových přenosů GPRS/EDGE — zejména kvůli hlasovým hovorům a IoT/M2M zařízením."
    }
  ],
  "lte-5g": [
    {
      "id": "q-75",
      "origNum": "75",
      "subtopic": "7. LTE a 5G",
      "question": "Na jakou maximální vzdálenost se lze připojit u LTE (km)",
      "type": "single",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        0
      ],
      "hint": "Z přednášky si vybav reálné dosahy v pásmu 900 MHz (kolem 3 km) a 2600 MHz (kolem 1,4 km) — jaký je to řád?",
      "explanation": "Maximální dosah buňky LTE se pohybuje řádově v jednotkách kilometrů — podle přednášky konkrétně 3,2 km v pásmu 900 MHz a 1,4 km ve vysokém pásmu 2600 MHz."
    },
    {
      "id": "q-76",
      "origNum": "76",
      "subtopic": "7. LTE a 5G",
      "question": "Mobilní sítě 5G jsou:",
      "type": "single",
      "options": [
        "samostaně budované sítě",
        "HW a SW nadstavbou na sítě GSM",
        "HW a SW nadstavbou na sítě LTE",
        "HW a SW nadstavbou na sítě UMTS"
      ],
      "correct": [
        2
      ],
      "hint": "5G nevznikalo úplně na zelené louce — z pohledu přednášky staví přímo na předchozí generaci 4G.",
      "explanation": "Mobilní sítě 5G jsou hardwarovou a softwarovou nadstavbou na stávající sítě LTE (zvláště v režimu NSA – Non-Standalone), což umožňuje plynulé nasazení i handover mezi oběma generacemi."
    },
    {
      "id": "q-77",
      "origNum": "77",
      "subtopic": "7. LTE a 5G",
      "question": "Řádově maximální rychlost DL u 5G sítě v Gb/s",
      "type": "single",
      "hint": "Teoretické maximum 5G pro stahování se uvádí až 20 Gb/s — v jakém řádu Gb/s se tedy pohybujeme?",
      "explanation": "Teoretická maximální rychlost stahování (DL) v sítích 5G dosahuje až 20 Gb/s (v reálném provozu 1–10 Gb/s), tedy řádově desítek Gb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-78",
      "origNum": "78",
      "subtopic": "7. LTE a 5G",
      "question": "Jaká je řádově rychlost v Mb/s u LTE-Advanced",
      "type": "single",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        3
      ],
      "hint": "LTE-Advanced posouvá rychlost z jednotek stovek Mb/s až do gigabitů za sekundu — kolik je to v Mb/s?",
      "explanation": "LTE-Advanced dosahuje díky agregaci nosných a MIMO teoretické rychlosti až 3 Gb/s na downlinku (a 1 Gb/s na uplinku), což odpovídá řádově tisícům Mb/s."
    },
    {
      "id": "q-79",
      "origNum": "79",
      "subtopic": "7. LTE a 5G",
      "question": "Jaké typy sítí provozuje O2",
      "type": "multi",
      "options": [
        "GPRS/EDGE (GSM)",
        "LTE",
        "5G",
        "UMTS"
      ],
      "correct": [
        0,
        1,
        2
      ],
      "hint": "Vzpomeň si, kterou ze čtyř generací mobilních sítí čeští operátoři vypnuli už v roce 2021.",
      "explanation": "O2 provozuje sítě 2G (GPRS/EDGE na GSM), 4G (LTE) a 5G; 3G síť UMTS byla kvůli uvolnění frekvencí pro LTE a 5G v roce 2021 trvale vypnuta."
    },
    {
      "id": "q-80",
      "origNum": "80",
      "subtopic": "7. LTE a 5G",
      "question": "Kterou generaci mobilních sítí můžeme přiřadit sítí LTE (číslo)?",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Po 2G (GSM) a 3G (UMTS) přišla čistě paketová mobilní síť LTE.",
      "explanation": "LTE (Long Term Evolution) reprezentuje 4. generaci mobilních sítí (4G), která přinesla čistě paketovou architekturu (EPC) a mnohem nižší latenci než 3G."
    },
    {
      "id": "q-305",
      "origNum": "305",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jakou přístupovou metodu používá mobilní síť skutečné 4. generace (neuvažujte nesprávně označenou síť 4. generací u operátora T-Mobile):",
      "type": "single",
      "hint": "4G (LTE) opustilo kódové dělení z 3G a přešlo na ortogonální frekvenční multiplex — s úspornější variantou pro baterii mobilu na uplinku.",
      "explanation": "Skutečná 4. generace (LTE) využívá OFDMA pro downlink (vysoká spektrální účinnost) a SC-FDMA pro uplink (nižší poměr špičkového a středního výkonu šetří baterii telefonu). (Poznámka: ve starších testových podkladech bylo chybně uvedeno WCDMA, které patří k 3G/UMTS.)",
      "options": [
        "TDMA / FDMA",
        "WCDMA",
        "OFDMA (DL) / SC-FDMA (UL)",
        "CSMA/CA"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-306",
      "origNum": "306",
      "subtopic": "Doplňková ze zkoušky",
      "question": "S kterými sítěmi je síť LTE připravena nebo schopna spolupracovat?",
      "type": "multi",
      "hint": "LTE bylo od počátku navrženo pro plynulou koexistenci se staršími 2G/3G sítěmi i bezdrátovými sítěmi standardů IEEE 802.11 a 802.16.",
      "explanation": "Architektura LTE (3GPP) podporuje spolupráci a předávání provozu (interworking/handover) se staršími mobilními sítěmi GPRS/EDGE (2G) a UMTS (3G) i s ne-3GPP bezdrátovými technologiemi Wi-Fi a WiMAX.",
      "options": [
        "UMTS",
        "NMT 450",
        "GPRS/EDGE",
        "WiMax",
        "Wi-Fi",
        "Token Ring"
      ],
      "correct": [
        0,
        2,
        3,
        4
      ]
    },
    {
      "id": "q-319",
      "origNum": "319",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je struktura sítě: (3 věže na oranžovém podstavci a asi se dívej po Packet switched EPC nahoře)",
      "type": "single",
      "hint": "Zkratka EPC (Evolved Packet Core) je klíčový poznávací znak čistě paketového jádra 4. generace.",
      "explanation": "Jádro sítě označené jako EPC (Evolved Packet Core) je charakteristickou součástí architektury 4G sítě LTE, která na rozdíl od 2G/3G opustila okruhové přepojování a vše přenáší paketově.",
      "options": [
        "WiMAX",
        "UMTS (3G)",
        "GSM / GPRS",
        "LTE"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-379",
      "origNum": "379",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které typy připojení do Internetu nabízí Nordic telecom?",
      "type": "multi",
      "options": [
        "CDMA2000",
        "LTE",
        "5G",
        "EDGE",
        "GPRS",
        "UMTS"
      ],
      "correct": [
        1,
        2
      ],
      "hint": "Jde o bývalého U:fona — klasické 2G GSM nikdy neměl, dnes nabízí jen moderní rychlé mobilní sítě.",
      "explanation": "Nordic Telecom (historicky U:fon) provozuje podle aktuálního přehledu z přednášky pouze datové sítě LTE a 5G, nikoliv starší 2G (GPRS/EDGE) ani 3G."
    }
  ],
  "dns": [
    {
      "id": "q-89",
      "origNum": "89",
      "subtopic": "10. DNS: adresace a vyrizovani dotazu",
      "question": "Pokud DNS server sám nezná odpověď na DNS dotaz a klientovi posílá odkaz na další DNS server, jedná se o ...",
      "type": "single",
      "hint": "Server ti jen „ukáže prstem“ na dalšího a práci nechá na tobě — postupuješ krok za krokem (iterace).",
      "explanation": "Při iterativním dotazu DNS server sám neodpovídá za cizí doménu, ale vrátí tazateli odkaz (referral) na nejbližší známý nadřazený či autoritativní server, kterého se klient musí zeptat sám.",
      "options": [
        "Autoritativní",
        "Iterativní",
        "Rekurzivní",
        "Reverzní"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-90",
      "origNum": "90",
      "subtopic": "10. DNS: adresace a vyrizovani dotazu",
      "question": "Pokud DNS server nezná odpověď na DNS dotaz, ale sám se ujme jeho vyřízení a klientovi posílá až výslednou odpověď, jedná se o ... postup (slovo v kladném významu):",
      "type": "input",
      "accepted": [
        "rekurzivní"
      ],
      "displayAnswer": "rekurzivní",
      "hint": "Server vezme celý úkol na sebe, oběhne ostatní servery a tobě dodá hotový výsledek — podobně jako funkce volající sama sebe.",
      "explanation": "Při rekurzivním dotazu se dotázaný DNS server (typicky resolver ISP) ujme celého vyřízení, sám osloví potřebné autoritativní servery a klientovi vrátí až finální IP adresu (nebo chybu)."
    },
    {
      "id": "q-91",
      "origNum": "91",
      "subtopic": "10. DNS: adresace a vyrizovani dotazu",
      "question": "Rekurzivní postup vyřízení DNS dotazu má v porovnání s iterativním tyto vlastnosti:",
      "type": "multi",
      "options": [
        "tazatel si může uložit získanou odpověď do Cache paměti",
        "více zatěžuje dotazovaný DNS server",
        "opakované dotazy nezpůsobují vyšší síťový provoz v Internetu",
        "tazatel si nemůže uložit získanou odpověď do Cache paměti",
        "méně zatěžuje dotazovaný DNS server",
        "opakované dotazy způsobují vyšší síťový provoz v Internetu"
      ],
      "correct": [
        0,
        1,
        2
      ],
      "hint": "Zamysli se, co to znamená, když si dotazovaný server všechno zjišťuje sám: víc se nadře, ale výsledek si pak může pamatovat.",
      "explanation": "Rekurzivní postup více zatěžuje dotazovaný DNS server (musí sám vyřizovat poddotazy), ale umožňuje ukládat zjištěné odpovědi do cache, takže opakované dotazy vyřídí lokálně a nezvyšují provoz v internetu."
    },
    {
      "id": "q-92",
      "origNum": "92",
      "subtopic": "10. DNS: adresace a vyrizovani dotazu",
      "question": "Iterativní postup vyřízení DNS dotazu má v porovnání s rekurzivním tyto vlastnosti: (+)",
      "type": "multi",
      "options": [
        "nemůže uložit získanou odpověď do cache paměti",
        "opakované dotazy způsobují vyšší síťový provoz v Internetu",
        "opakované dotazy nezpůsobují vyšší síťový provoz v Internetu",
        "méně zatěžuje DNS server",
        "více zatěžuje DNS server",
        "může uložit získanou odpověď do cache paměti"
      ],
      "correct": [
        0,
        1,
        3
      ],
      "hint": "Všechny vlastnosti jsou přesně opačné než u rekurzivního postupu — kořenové a TLD servery tak zůstávají rychlé a nezahltí se.",
      "explanation": "Iterativní server jen vrátí odkaz na další server, čímž šetří vlastní výkon, ale nezískává finální odpověď do cache a každý opakovaný dotaz tak generuje další síťový provoz v internetu."
    },
    {
      "id": "q-93",
      "origNum": "93",
      "subtopic": "11. DNS: servery",
      "question": "Jaké typy DNS serverů znáte: (+)",
      "type": "multi",
      "options": [
        "záložní",
        "pomocný - caching",
        "primární",
        "sekundární"
      ],
      "correct": [
        1,
        2,
        3
      ],
      "hint": "Dva typy drží autoritativní data domény (hlavní a záložní) a třetí si odpovědi jen pamatuje v mezipaměti.",
      "explanation": "DNS rozlišuje primární server (master, správce v něm ručně upravuje zónové soubory), sekundární server (slave, autoritativní záloha stahující kopii z primárního) a pomocný – caching server (poskytuje neautoritativní odpovědi z cache)."
    },
    {
      "id": "q-94",
      "origNum": "94",
      "subtopic": "11. DNS: servery",
      "question": "DNS resolver je obsažen: (1)",
      "type": "single",
      "options": [
        "jen na DNS serveru",
        "jen na kořenových DNS serverech",
        "jen na pracovní stanici v DNS systému",
        "na DNS serveru i na pracovní stanici v DNS systému"
      ],
      "correct": [
        3
      ],
      "hint": "I samotný DNS server se občas musí zeptat jiných DNS serverů — k tomu potřebuje klientskou složku stejně jako běžný počítač.",
      "explanation": "Resolver je klientská část DNS (knihovní funkce) přítomná na každé pracovní stanici, ale zároveň i na samotných DNS serverech, protože ty se potřebují dotazovat dalších name serverů v hierarchii."
    },
    {
      "id": "q-95",
      "origNum": "95",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jakým typem záznamu je popsán odkaz na poštovní server v zónovém souboru DNS systému: (1)\n> *Poznámka z dokumentu: Od tadyma promazává Vojta*",
      "type": "single",
      "options": [
        "MX",
        "PTR",
        "A",
        "SOA",
        "NS",
        "CNAME"
      ],
      "correct": [
        0
      ],
      "hint": "Zkratka vychází z anglického „Mail eXchanger“.",
      "explanation": "Záznam typu MX (Mail Exchanger) v zónovém souboru určuje poštovní server(y) odpovědné za příjem e-mailů pro danou doménu (včetně priority doručování)."
    },
    {
      "id": "q-96",
      "origNum": "96",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jak se jmenuje DNS služba pod UNIXem?(1)",
      "type": "single",
      "options": [
        "BIND",
        "DNS",
        "RESOLV",
        "NAMED"
      ],
      "correct": [
        0
      ],
      "hint": "Nejrozšířenější unixová implementace DNS pochází z univerzity v Berkeley (Berkeley Internet Name Domain).",
      "explanation": "BIND (Berkeley Internet Name Domain) je dlouhodobě nejpoužívanější implementace DNS serveru a nástrojů na operačních systémech UNIX a Linux."
    },
    {
      "id": "q-97",
      "origNum": "97",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jak se jmenuje démon na Linuxu, který zabezpečuje DNS server: (1)",
      "type": "single",
      "options": [
        "NAMED",
        "BIND",
        "RESOLV",
        "DNS"
      ],
      "correct": [
        0
      ],
      "hint": "Jméno démona vzniklo jednoduše spojením „name“ (jmenný) a „d“ (daemon).",
      "explanation": "Serverovou část balíku BIND na Linuxu/UNIXu tvoří systémový démon named (Name Daemon), který naslouchá DNS dotazům a obsluhuje zónové soubory."
    },
    {
      "id": "q-98",
      "origNum": "98",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jaké typy zón používá BIND 8: (+)",
      "type": "multi",
      "options": [
        "hint",
        "master",
        "slave",
        "primary",
        "secondary",
        "cache"
      ],
      "correct": [
        0,
        1,
        2
      ],
      "hint": "Dva typy odpovídají primárnímu a sekundárnímu serveru, třetí ukazuje „nápovědu“ na kořenové servery.",
      "explanation": "V konfiguraci BIND 8 (a 9) se zóny definují jako master (primární zdroj dat), slave (sekundární kopie z masteru) a hint (seznam kořenových DNS serverů pro zahájení překladu)."
    },
    {
      "id": "q-99",
      "origNum": "99",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Z kterých souborů se skládá démon DNS serveru na Linuxu: (+)",
      "type": "multi",
      "options": [
        "host.conf",
        "named.root",
        "hosts",
        "named.local",
        "named.conf",
        "named.hosts",
        "resolv.conf"
      ],
      "correct": [
        1,
        3,
        4,
        5
      ],
      "hint": "Všechny čtyři soubory začínají jménem démona (named.) — jde o konfiguraci, kořenové servery, lokální smyčku a přímé záznamy hostů.",
      "explanation": "Serverový démon named na Linuxu pracuje s konfiguračním souborem named.conf a zónovými soubory: named.root (kořenové servery), named.local (reverzní zóna pro localhost 127.0.0.1) a named.hosts (přímé mapování jmen na IP)."
    },
    {
      "id": "q-100",
      "origNum": "100",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Z kterých souborů se skládá resolver na Linuxu:",
      "type": "multi",
      "options": [
        "named.local",
        "named.conf",
        "named.hosts",
        "hosts",
        "host.conf",
        "named.root",
        "resolv.conf"
      ],
      "correct": [
        3,
        4,
        6
      ],
      "hint": "V adresáři /etc jsou tři známé soubory: lokální tabulka IP–jméno, pořadí vyhledávání a adresy DNS serverů.",
      "explanation": "Klientský resolver na Linuxu tvoří soubory /etc/hosts (lokální statická tabulka), /etc/host.conf (pořadí prohledávání, např. order hosts bind) a /etc/resolv.conf (výchozí doména a IP adresy DNS serverů)."
    },
    {
      "id": "q-101",
      "origNum": "101",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jakým typem záznamu je popsán odkaz na DNS server v zónovém souboru DNS systému: (1)",
      "type": "single",
      "options": [
        "MX",
        "PTR",
        "CNAME",
        "SOA",
        "NS",
        "A"
      ],
      "correct": [
        4
      ],
      "hint": "Dvoupísmenná zkratka pro „Name Server“.",
      "explanation": "Záznam typu NS (Name Server) označuje autoritativní jmenné servery, které spravují danou DNS zónu nebo na něž je delegována poddoména."
    },
    {
      "id": "q-102",
      "origNum": "102",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jakým typem záznamu je popsán odkaz na IP adresu v zónovém souboru DNS systému:",
      "type": "single",
      "options": [
        "MX",
        "NS",
        "SOA",
        "PTR",
        "CNAME",
        "A"
      ],
      "correct": [
        5
      ],
      "hint": "Jediné písmeno ze slova „Address“ (pro IPv4; pro IPv6 by se opakovalo čtyřikrát).",
      "explanation": "Záznam typu A (Address) mapuje doménové jméno přímo na 32bitovou IPv4 adresu hosta (pro 128bitovou IPv6 adresu slouží záznam AAAA)."
    },
    {
      "id": "q-103",
      "origNum": "103",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "DNS server BIND obsahuje tyto typy souborů: (+)",
      "type": "multi",
      "options": [
        "zónové soubory",
        "HTML soubory",
        "konfigurační soubor",
        "XML soubory"
      ],
      "correct": [
        0,
        2
      ],
      "hint": "Jedna skupina souborů říká, jak se má server chovat a kde co najde, druhá obsahuje samotné DNS záznamy domén.",
      "explanation": "Architektura BINDu odděluje hlavní konfigurační soubor (named.conf, dříve named.boot), který definuje nastavení a seznam zón, od zónových souborů obsahujících vlastní záznamy (SOA, NS, A, MX, PTR…)."
    },
    {
      "id": "q-104",
      "origNum": "104",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jakým typem záznamu je popsán odkaz na doménové jméno v reverzním zónovém záznamu souboru DNS systému: (+)",
      "type": "multi",
      "options": [
        "MX",
        "PTR",
        "SOA",
        "A",
        "CNAME",
        "NS"
      ],
      "correct": [
        1
      ],
      "hint": "Zkratka pro „Pointer“ — ukazatel z IP adresy zpět na doménové jméno.",
      "explanation": "Záznam typu PTR (Pointer) se používá v reverzních zónových souborech (doména in-addr.arpa) k opačnému převodu IP adresy na kanonické doménové jméno."
    },
    {
      "id": "q-105",
      "origNum": "105",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Jakým typem záznamu je popsán odkaz na alias (přezdívku) v zónovém souboru DNS systému:",
      "type": "single",
      "options": [
        "MX",
        "PTR",
        "CNAME",
        "SOA",
        "NS",
        "A"
      ],
      "correct": [
        2
      ],
      "hint": "Zkratka pro „Canonical Name“ — propojuje přezdívku se skutečným jménem hosta.",
      "explanation": "Záznam typu CNAME (Canonical Name) definuje alias (přezdívku), který odkazuje na jiné doménové jméno, takže např. www.domena.cz může směřovat na hlavní záznam domena.cz."
    },
    {
      "id": "q-106",
      "origNum": "106",
      "subtopic": "12. DNS: Unixova sluzba BIND",
      "question": "Která verze BIND na Linuxu je dnes nejnovější (číslo)",
      "type": "input",
      "accepted": [
        "9"
      ],
      "displayAnswer": "9",
      "hint": "BIND prošel velkým skokem ze 4 na 8 a současná dlouhodobě používaná řada má o jedničku vyšší číslo.",
      "explanation": "Současná hlavní verze DNS serveru BIND na Linuxu je BIND 9 (syntaxí navazuje na BIND 8, ale byla kompletně přepsána a podporuje např. DNSSEC či IPv6)."
    },
    {
      "id": "q-213",
      "origNum": "213",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jakým typem záznamu je popsán odkaz na hlavičku v zónovém souboru DNS systému:",
      "type": "single",
      "options": [
        "A",
        "CNAME",
        "SOA",
        "NS",
        "PTR",
        "MX"
      ],
      "correct": [
        2
      ],
      "hint": "Třípísmenná zkratka pro „Start of Authority“ — stojí vždy na samotném začátku zónového souboru.",
      "explanation": "Záznam SOA (Start of Authority) tvoří povinnou hlavičku zónového souboru a definuje globální parametry zóny (primární server, kontakt na správce, sériové číslo a časovače synchronizace)."
    },
    {
      "id": "q-216",
      "origNum": "216",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Který příkaz slouží k identifikaci DNS serveru, jež je dotazován Vaším resolverem",
      "type": "single",
      "hint": "Klasický řádkový nástroj (Name Server Lookup) dostupný ve Windows i v Linuxu.",
      "explanation": "Příkaz nslookup vypíše výchozí DNS server dotazovaný tvým resolverem a umožňuje ručně testovat přímé i reverzní překlady doménových jmen a IP adres.",
      "options": [
        "Netstat",
        "Tracert",
        "Nslookup",
        "Ping"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-223",
      "origNum": "223",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Základ dynamického doménového jména si mohu zvolit",
      "type": "single",
      "options": [
        "Musím použít ještě neexistující základ doménového jména",
        "Dle doménových jmen DDNS (dynamic DNS) poskytovatelů",
        "Libovolně",
        "Musím použít již existující statický základ"
      ],
      "correct": [
        1
      ],
      "hint": "U dynamického DNS si volíš jen subdoménu (hosta) — kořenová část domény patří službě, která DDNS provozuje.",
      "explanation": "U služeb DDNS (např. dyndns.org) si uživatel volí vlastní jméno pod doménou nabízenou daným poskytovatelem DDNS, jehož server pak dynamicky aktualizuje IP adresu zařízení."
    },
    {
      "id": "q-227",
      "origNum": "227",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které typy informací obsahuje hlavička (SOA) zónového souboru služby BIND na Linuxu (+)",
      "type": "multi",
      "hint": "Hlavička SOA má přesně 7 údajů: kdo zónu spravuje (server + e-mail), verzi (serial) a čtveřici časovačů (refresh, retry, expiry, minimum).",
      "explanation": "Záznam SOA obsahuje 7 polí: jméno primárního serveru (mname), e-mail správce (rname), sériové číslo (serial) a časovače refresh (kontrola změn), retry (opakování pokusu), expiry (zrušení zóny při výpadku) a minimum (TTL v cache).",
      "options": [
        "seznam všech otevřených TCP portů na serveru",
        "délku intervalu, po kterém zruší sekundární server doménu, pokud se mu nepodařilo spojit s primárním serverem",
        "délku intervalu, po kterém si má sekundární server zjistit na primárním, jestli nedošlo ke změnám v doméně",
        "MAC adresu primárního DNS serveru",
        "e-mailovou adresu správce domény",
        "sériové číslo",
        "délku intervalu, pro opakovaný pokus o kontakt s primárním serverem",
        "délku intervalu, po kterém musí být údaj ze zónového souboru odstraněn z cache serverů",
        "jméno primárního serveru pro doménu"
      ],
      "correct": [
        1,
        2,
        4,
        5,
        6,
        7,
        8
      ]
    },
    {
      "id": "q-235",
      "origNum": "235",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Ke které verzi BINDu (Berkeley Internet Name Domain) patří níže uvedené řádky (číslo)?\n```\nZone \"194.27.81.in-addr.arpa\" {\nType slave;\nFile \"81.27.194.\";\nMasters { 81.27.194.102; };\n};\n```",
      "type": "input",
      "accepted": [
        "8"
      ],
      "displayAnswer": "8",
      "hint": "Všimni si složených závorek `{ ... }` a klíčových slov `zone`, `type slave`, `masters` — tuhle syntaxi zavedla novější generace BINDu.",
      "explanation": "Bloková syntaxe se složenými závorkami a klíčovými slovy `zone`, `type slave` a `masters` patří do souboru `named.conf`, který byl zaveden ve verzi BIND 8 (a převzat do BIND 9), na rozdíl od jednořádkového `named.boot` v BIND 4."
    },
    {
      "id": "q-269",
      "origNum": "269",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Zařízení, která nemají statickou IP adresu",
      "type": "single",
      "options": [
        "Nemohou mít funkční doménové jméno v kterémkoliv okamžiku",
        "Mohou mít funkční doménové jméno v kterémkoliv okamžiku pouze v DDNS (Dynamic DNS)",
        "Mohou mít statické doménové jméno bez DDNS"
      ],
      "correct": [
        1
      ],
      "hint": "Když se IP adresa mění, klasický statický DNS záznam přestane sedět — potřebuješ dynamickou aktualizaci.",
      "explanation": "Zařízení bez statické IP adresy může mít trvale funkční doménové jméno jen přes DDNS (Dynamic DNS), kde samotné zařízení nebo směrovač automaticky hlásí změnu své IP adresy DDNS serveru."
    },
    {
      "id": "q-314",
      "origNum": "314",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Ke které verzi BINDu (Berkeley Internet Name Domain) patří níže uvedené řádky (číslo)? primary firma.cz firma.named secondary podnik.cz 192.168.42.68 podnik.named",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Jednoduchý jednořádkový zápis bez složených závorek se slovy `primary` a `secondary` — to je starší předchůdce BINDu 8.",
      "explanation": "Klíčová slova `primary` a `secondary` na samostatných řádcích bez složených závorek pocházejí ze souboru `named.boot`, který používala starší verze BIND 4 (BIND 8 zavedl `named.conf` s `master`/`slave`)."
    },
    {
      "id": "q-315",
      "origNum": "315",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Ke které verzi BINDu (Berkeley Internet Name Domain) patří níže uvedené řádky (číslo)? primary 101.168.192.in-addr.arpa firma.rev secondary 42.168.192.in-addr.arpa 192.168.42.68 podnik.rev",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "I když jde tentokrát o reverzní doménu `in-addr.arpa`, syntaxe s `primary` a `secondary` bez závorek ukazuje na stejnou starou verzi.",
      "explanation": "Jednořádková syntaxe `primary`/`secondary` bez složených závorek patří do konfiguračního souboru `named.boot` verze BIND 4 (zde pro reverzní zóny `in-addr.arpa`)."
    },
    {
      "id": "q-317",
      "origNum": "317",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Níže uvedené řádky patří do: (hledej: order bind hosts a order hosts bind)",
      "type": "single",
      "hint": "Klíčové slovo `order hosts bind` určuje pořadí, v jakém klientská část DNS hledá překlad (soubor `/etc/host.conf`).",
      "explanation": "Direktiva `order hosts bind` (či `order bind hosts`) patří do souboru `/etc/host.conf`, který je jedním ze tří konfiguračních souborů klientského resolveru na Linuxu.",
      "options": [
        "směrovací tabulky jádra systému",
        "zónového souboru DNS serveru BIND",
        "konfiguračního souboru DHCP serveru",
        "konfiguračního souboru resolveru"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-320",
      "origNum": "320",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Níže uvedené řádky definují v DNS systému:\n```\nzone \".\" { type hint; file \"named.root\"; };\n```",
      "type": "single",
      "options": [
        "kořenovou doménu",
        "primární zónu",
        "sekundární zónu",
        "reverzní zónu"
      ],
      "correct": [
        0
      ],
      "hint": "Podívej se na jméno zóny v uvozovkách — samotná tečka `\".\"` a typ `hint` se souborem `named.root`.",
      "explanation": "Zóna pojmenovaná tečkou (`\".\"`) typu `hint` odkazuje na soubor `named.root` se seznamem kořenových DNS serverů (A–M), tedy definuje kořenovou doménu hierarchie DNS."
    },
    {
      "id": "q-362",
      "origNum": "362",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Níže uvedené řádky patří do:",
      "images": [
        "images/site_vypracovane_upraveno2019/image10.png",
        "images/site_vypracovane_upraveno2019/image11.png",
        "images/site_vypracovane_upraveno2019/image9.png"
      ],
      "type": "single",
      "options": [
        "Zónového souboru pro reverzní převody",
        "Konfiguračního souboru resolveru",
        "Konfiguračního souboru name serveru",
        "Zónového souboru pro přímé převody"
      ],
      "correct": [
        1
      ],
      "hint": "Všímej si direktiv jako `domain`, `nameserver` nebo `order hosts bind` — to jsou typická nastavení klientské strany DNS.",
      "explanation": "Řádky v zadání odpovídají souborům `/etc/resolv.conf` nebo `/etc/host.conf`, které na Linuxu tvoří konfigurační soubory klientského DNS resolveru."
    },
    {
      "id": "q-372",
      "origNum": "372",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na uvedeném obrázku fungují dotazy DNS serverů: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-9_2.jpg"
      ],
      "type": "single",
      "options": [
        "lokálního rekurzivně, kořenového iterativně",
        "lokálního iterativně, kořenového rekurzivně",
        "obou rekurzivně",
        "obou iterativně"
      ],
      "correct": [
        0
      ],
      "hint": "Tvůj lokální DNS server (ISP) za tebe vše oběhne sám, ale kořenový server jen vrátí odkaz na TLD server.",
      "explanation": "V praxi funguje lokální DNS server vůči klientovi rekurzivně (vyřídí celý překlad až po výslednou IP), zatímco kořenový server odpovídá výhradně iterativně (vrátí jen odkaz na server domény nejvyšší úrovně), aby se nezahltil."
    },
    {
      "id": "q-373",
      "origNum": "373",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Níže uvedené řádky patří: (1)\n```\nwww.fyzika IN CNAME fyzika\npps2000    IN CNAME fyzika\nastra      IN A 195.178.91.130\ndulik-pc   IN A 195.113.96.28\n```",
      "type": "single",
      "options": [
        "k zónovému souboru",
        "ke konfiguračnímu souboru name serveru",
        "ke konfiguračnímu souboru resolveru",
        "k zónovému souboru pro reverzní převody"
      ],
      "correct": [
        0
      ],
      "hint": "Řádky obsahují záznamy třídy `IN` s typy `CNAME` a `A` — tedy samotná mapování jmen na IP adresy.",
      "explanation": "Zápisy ve formátu `jméno IN CNAME/A hodnota` jsou zdrojové záznamy (Resource Records) patřící přímo do zónového souboru DNS (např. `named.hosts`), nikoliv do hlavní konfigurace serveru."
    },
    {
      "id": "q-374",
      "origNum": "374",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Níže uvedené řádky patří: (1)\n```\nzone \"96.113.195.in-addr.arpa\" { type master; file \"195.113.96\"; };\n```",
      "type": "single",
      "options": [
        "k zónovému souboru pro přímé převody",
        "k zónovému souboru pro reverzní převody",
        "ke konfiguračnímu souboru resolveru",
        "ke konfiguračnímu souboru name serveru"
      ],
      "correct": [
        3
      ],
      "hint": "Blok `zone \"...\" { type master; file \"...\"; };` neobsahuje samotné záznamy, ale jen odkazuje na příslušný soubor.",
      "explanation": "Deklarace zóny pomocí příkazu `zone` (zde primární reverzní zóna) patří do hlavního konfiguračního souboru name serveru (`named.conf`), který ukazuje démonu `named`, kde najde zónové soubory."
    },
    {
      "id": "q-375",
      "origNum": "375",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Níže uvedené řádky patří: (1)\n```\nzone \"spszl.cz\" { type slave; file \"spszl.cz\"; masters { 195.113.174.2; }; };\n```",
      "type": "single",
      "options": [
        "ke konfiguračnímu souboru name serveru",
        "k zónovému souboru pro přímé převody",
        "k zónovému souboru pro reverzní převody",
        "ke konfiguračnímu souboru resolveru"
      ],
      "correct": [
        0
      ],
      "hint": "Stejně jako předchozí příklad jde o deklaraci `zone { ... }` — tentokrát pro sekundární (slave) zónu s IP adresou masteru.",
      "explanation": "Příkaz `zone` s parametry `type slave` a `masters` definuje sekundární zónu v hlavním konfiguračním souboru name serveru (`named.conf`), aby démon věděl, odkud má zónu synchronizovat."
    },
    {
      "id": "q-384",
      "origNum": "384",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které dotazy na obrázku jsou odpovězeny iterativně:",
      "type": "multi",
      "options": [
        "ns.eunet.cz na ns.cuni.cz",
        "cas.fai.utb.cz na sun.utb.cz",
        "sun.utb.cz na ns.eunet.cz",
        "sun.utb.cz na [.]"
      ],
      "correct": [
        0,
        3
      ],
      "hint": "Na diagramu vyřizování dotazu pro `www.cuni.cz` hledej šipky, kde server nevrátí finální IP, ale jen odkaz na další server v řadě.",
      "explanation": "Na schématu z přednášky odpovídají iterativně (vracením odkazu na další server) kořenový server `[.]` dotazovaný z `sun.utb.cz` a server `ns.eunet.cz` odkazující dál na `ns.cuni.cz`."
    }
  ],
  "dhcp": [
    {
      "id": "q-107",
      "origNum": "107",
      "subtopic": "14. DHCP",
      "question": "Jaký parametr musí správce přidělit k IP adrese koncového zařízení v případě statíckého přidělování sítových parametrů na DHCP (Dynamic Host Configuration Protocol) serveru:",
      "type": "single",
      "options": [
        "IP adresu DNS serveru",
        "Ip adresu nejbližší brány",
        "ethernetovou adresu nejbližší brány",
        "MAC adresu koncového zařízení"
      ],
      "correct": [
        3
      ],
      "hint": "Podle jakého jedinečného fyzického identifikátoru síťové karty pozná DHCP server, komu má dát rezervovanou IP?",
      "explanation": "Pro statickou rezervaci na DHCP serveru musí správce svázat konkrétní IP adresu s fyzickou MAC adresou síťové karty koncového zařízení, podle které server klienta jednoznačně identifikuje."
    },
    {
      "id": "q-108",
      "origNum": "108",
      "subtopic": "14. DHCP",
      "question": "DHCP je zpětně kompatibilní s BootP?",
      "type": "single",
      "hint": "DHCP v roce 1993 přímo navázalo na starší BootP a rozšířilo ho o dynamické výpůjčky.",
      "explanation": "DHCP (RFC 1531) vzniklo jako přímý nástupce protokolu BootP, používá stejné UDP porty (67/68) i formát hlavičky a je s ním plně zpětně kompatibilní.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-109",
      "origNum": "109",
      "subtopic": "14. DHCP",
      "question": "Které parametry musí přidělit DHCP server koncovému zařízení, aby mohlo pracovat ve více LAN pod protokolem TCP/IP s připojením do internetu:",
      "type": "multi",
      "options": [
        "IP adresu",
        "masku sítě / délku prefixu",
        "IP adresu brány",
        "IP adresu DNS serveru",
        "IP adresu WINS serveru",
        "IP adresu NTP serveru"
      ],
      "correct": [
        0,
        1,
        2,
        3
      ],
      "hint": "Pro samotnou LAN stačí IP + maska, pro více LAN (směrování) přidej bránu a pro internet s doménami ještě překlad jmen.",
      "explanation": "Aby zařízení komunikovalo přes více LAN až do internetu pomocí doménových jmen, potřebuje IP adresu a masku (pro vlastní podsíť), IP adresu výchozí brány (pro směrování ven) a IP adresu DNS serveru (pro překlad jmen)."
    },
    {
      "id": "q-110",
      "origNum": "110",
      "subtopic": "14. DHCP",
      "question": "BootP (Boot Protocol) přiděluje sítové parametry.",
      "type": "single",
      "options": [
        "staticky i dynamicky",
        "pouze staticky",
        "pouze dynamicky"
      ],
      "correct": [
        1
      ],
      "hint": "BootP ještě neznalo bazén (pool) adres ani dobu výpůjčky — správce musel ručně zapsat každou dvojici MAC–IP.",
      "explanation": "Starší protokol BootP umí přidělovat síťové parametry pouze staticky na základě správcem ručně vytvořené tabulky dvojic MAC adresa / IP adresa; dynamické přidělování přineslo až DHCP."
    },
    {
      "id": "q-111",
      "origNum": "111",
      "subtopic": "14. DHCP",
      "question": "DHCP server nemůže pracovat pro více LAN",
      "type": "single",
      "hint": "Vzpomeň si na DHCP Relay (převod broadcastu na unicast na směrovači) — musí být v každé podsíti vlastní DHCP server?",
      "explanation": "Jeden DHCP server dokáže obsluhovat více různých LAN najednou — buď běží přímo na směrovači pro více rozhraní, nebo směrovač přeposílá DHCP broadcasty jako unicast na centrální DHCP server (DHCP Relay / ip helper-address).",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-112",
      "origNum": "112",
      "subtopic": "14. DHCP",
      "question": "Dynamické přidělování síťových parametrů pomocí DHCP není možné použít v případě, že:",
      "type": "single",
      "options": [
        "koncové zařízení má záznam ve WINS (Windows Internet Naming Service)",
        "koncové zařízení má záznam v DDNS",
        "koncové zařízení má záznam v DNS",
        "nelíbí se nám, že v čase může mít naše koncové zařízení různé MAC adresy"
      ],
      "correct": [
        2
      ],
      "hint": "Co se stane, když má server pevný A/PTR záznam ve statickém DNS a pak mu DHCP přidělí úplně jinou IP adresu?",
      "explanation": "Pokud má koncové zařízení statický záznam v DNS (A/AAAA/PTR) a má být dostupné pod svým doménovým jménem, nesmí se jeho IP měnit dynamicky — je nutné použít statické přidělení (rezervaci MAC/IP) nebo ruční konfiguraci."
    },
    {
      "id": "q-272",
      "origNum": "272",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které parametry musí přidělit DHCP server koncovému zařízení, aby mohlo pracovat ve více LAN pod protokolem TCP/IP bez připojení do internetu, bez využití jmenné služby a časové synchronizace?",
      "type": "multi",
      "hint": "Potřebuješ komunikovat mezi více LAN (takže potřebuješ směrovač), ale zadání výslovně škrtá DNS (jmennou službu) i NTP (čas).",
      "explanation": "Pro komunikaci napříč více LAN bez DNS a NTP stačí trojice základních parametrů TCP/IP: IP adresa, maska sítě (pro rozlišení lokální podsítě) a IP adresa výchozí brány (pro odeslání paketů do jiných LAN).",
      "options": [
        "IP adresu DNS serveru",
        "Název domény",
        "IP adresu",
        "IP adresu NTP serveru",
        "IP adresu brány",
        "Síťovou masku / submasku"
      ],
      "correct": [
        2,
        4,
        5
      ]
    },
    {
      "id": "q-327",
      "origNum": "327",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Pomocí DHCP systému není možné předat doménové jméno pro LAN:",
      "type": "single",
      "hint": "Vzpomeň si na seznam volitelných parametrů DHCP z přednášky — umí předat třeba `fai.utb.cz`?",
      "explanation": "DHCP běžně předává klientům i název domény pro danou LAN (např. `fai.utb.cz`, DHCP option 15), stejně jako adresy DNS, NTP nebo WINS serverů, takže tvrzení v zadání je nepravdivé.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-328",
      "origNum": "328",
      "subtopic": "Doplňková ze zkoušky",
      "question": "DHCP (Dynamic Host Configuration Protocol) přiděluje síťové parametry:",
      "type": "single",
      "options": [
        "staticky i dynamicky",
        "pouze staticky",
        "pouze dynamicky"
      ],
      "correct": [
        0
      ],
      "hint": "DHCP zdědilo původní režim z BootP a přidalo k němu moderní pronájem adres z rozsahu.",
      "explanation": "DHCP podporuje oba režimy: statické přidělování převzaté z BootP (pevné dvojice MAC/IP) i dynamické přidělování IP adres z definovaného rozsahu na omezenou dobu výpůjčky (lease)."
    },
    {
      "id": "q-383",
      "origNum": "383",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které parametry musí přidělit DHCP server koncovému zařízení, aby mohlo pracovat v izolované LAN pod protokolem TCP/IP s Linuxy bez časové synchronizace a bez využití doménových jmen:",
      "type": "multi",
      "options": [
        "IP adresu WINS (Windows Internet Naming Service) serveru",
        "IP adresu",
        "IP adresu brány",
        "IP adresu DNS serveru",
        "masku sítě / délku prefixu",
        "IP adresu NTP (Network Time Protocol) serveru"
      ],
      "correct": [
        1,
        4
      ],
      "hint": "Síť je úplně izolovaná (žádné jiné LAN ani internet), bez DNS a bez NTP — potřebuješ jen absolutní minimum pro lokální TCP/IP.",
      "explanation": "V jediné izolované LAN bez směrování ven, bez DNS a bez NTP potřebuje každá stanice k vzájemné komunikaci pouze vlastní IP adresu a masku sítě (délku prefixu); výchozí brána ani DNS server nejsou potřeba."
    }
  ],
  "mail": [
    {
      "id": "q-113",
      "origNum": "113",
      "subtopic": "15. Elektronicka posta",
      "question": "Které poštovní protokoly umožňují šifrovaný přenos dat",
      "type": "multi",
      "hint": "Všechny tři hlavní e-mailové protokoly (jeden pro odesílání a dva pro příjem) dnes existují i v zabezpečené šifrované variantě.",
      "explanation": "Všechny tři standardní poštovní protokoly podporují šifrovaný přenos (TLS/SSL): SMTP (port 465 nebo STARTTLS na portu 25/587), POP3 (port 995) i IMAP4 (port 993).",
      "options": [
        "TFTP",
        "Telnet",
        "SMTP",
        "IMAP4",
        "POP3"
      ],
      "correct": [
        2,
        3,
        4
      ]
    },
    {
      "id": "q-114",
      "origNum": "114",
      "subtopic": "15. Elektronicka posta",
      "question": "Které poštovní protokoly jsou určeny k přenosu pošty mezi poštovními servery",
      "type": "single",
      "hint": "Simple Mail Transfer Protocol — jediný z trojice, který poštu neposílá jen z klienta, ale přeposílá ji i mezi servery.",
      "explanation": "K přenosu elektronické pošty mezi poštovními servery (a také k odesílání z klienta na server) slouží protokol SMTP (Simple Mail Transfer Protocol), primárně na portu 25.",
      "options": [
        "SNMP",
        "POP3",
        "SMTP",
        "IMAP4"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-115",
      "origNum": "115",
      "subtopic": "15. Elektronicka posta",
      "question": "Za jakých podmínek může fungovat SMTP šifrování",
      "type": "single",
      "hint": "Zvláště u STARTTLS na portu 25 nestačí, že šifrování zapne jen odesílatel — co musí podporovat druhá strana?",
      "explanation": "Šifrovaný přenos přes SMTP (zejména oportunistický STARTTLS na portu 25 mezi servery) funguje pouze tehdy, pokud šifrování podporují a mají povolené oba konce komunikace.",
      "options": [
        "Šifrování SMTP funguje výhradně uvnitř privátní sítě LAN",
        "Musí být šifrované oba konce",
        "Stačí, aby měl šifrování zapnuté pouze poštovní klient příjemce",
        "Stačí, aby šifrování podporoval pouze odesílající server"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-116",
      "origNum": "116",
      "subtopic": "15. Elektronicka posta",
      "question": "Který protokol slouží ke stažení e-mailů z poštovního serveru do poštovního klienta:",
      "type": "multi",
      "options": [
        "SMTP",
        "POP3",
        "IMAP4",
        "SNMP"
      ],
      "correct": [
        1,
        2
      ],
      "hint": "Pro příjem pošty do klienta existují dva klasické protokoly — jeden zprávu spíš stáhne a smaže, druhý ji synchronizuje.",
      "explanation": "Ke stažení a přístupu k e-mailům z poštovního serveru do klienta slouží protokoly POP3 (port 110/995) a IMAP4 (port 143/993)."
    },
    {
      "id": "q-117",
      "origNum": "117",
      "subtopic": "15. Elektronicka posta",
      "question": "Který protokol slouží k odesílání e-mailů z poštovního klienta na poštovní server:",
      "type": "single",
      "options": [
        "POP3",
        "IMAP4",
        "SMTP",
        "SNMP"
      ],
      "correct": [
        2
      ],
      "hint": "Stejný protokol, který zajišťuje přenos mezi servery, používá i klient při kliknutí na „Odeslat“.",
      "explanation": "Odesílání e-mailů z poštovního klienta (MUA) na odchozí poštovní server (MTA) zajišťuje protokol SMTP (nešifrovaně port 25, šifrovaně port 465)."
    },
    {
      "id": "q-218",
      "origNum": "218",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Při přeposílání e-mailu mezi poštovními servery, cílový poštovní server přijme mail za těchto podmínek:",
      "type": "multi",
      "hint": "Server musí být pro cílovou doménu určený, adresát (nebo rozesílací seznam) musí existovat a schránka nesmí být plná.",
      "explanation": "Cílový SMTP server přijme zprávu jen tehdy, když obsluhuje danou doménu, příjemce má na serveru odpovídající účet (nebo je veden v rozesílacím seznamu) a jeho schránka nemá překročenou kvótu (není plná).",
      "options": [
        "cílový poštovní server pracuje pro doménu v cílové mailové adrese",
        "cílová poštovní adresa je vedena v rozesílacím seznamu na cílovém poštovním serveru",
        "adresát nemá plný účet na cílovém poštovním serveru",
        "odesílatel je připojen ze stejné lokální sítě (LAN) jako cílový server",
        "zpráva neobsahuje žádnou binární přílohu",
        "adresát má na cílovém poštovním serveru účet roven jménu v cílové poštovní adrese"
      ],
      "correct": [
        0,
        1,
        2,
        5
      ]
    },
    {
      "id": "q-220",
      "origNum": "220",
      "subtopic": "Doplňková ze zkoušky",
      "question": "K čemu slouží IMAP4",
      "type": "single",
      "hint": "Internet Message Access Protocol patří do stejné rodiny aplikací jako POP3 a SMTP.",
      "explanation": "IMAP4 (Internet Message Access Protocol verze 4) je aplikační protokol sloužící k přenosu a přístupu k elektronické poště ze schránky na poštovním serveru.",
      "options": [
        "K překladu doménových jmen na IP adresy",
        "K automatickému přidělování IP adres stanicím",
        "K monitorování a správě síťových prvků",
        "K přenosu elektronické pošty"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-234",
      "origNum": "234",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Protokol IMAP4 má následující vlastnosti ve výchozím nastavení:",
      "type": "multi",
      "options": [
        "protokol umožňuje pomocí poštovního serveru synchronizaci mailů na všech poštovních klientech se stejným účtem",
        "po smazání e-mailu na klientovi se mail nemaže na serveru a po připojení dalších klientů na server zůstává na všech ostatních klientech",
        "po stažení e-mailu ze serveru na klienta se mail na serveru nemaže",
        "po stažení e-mailu ze serveru na klienta se mail na serveru maže",
        "protokol neumožňuje pomocí poštovního serveru synchronizaci mailů na všech poštovních klientech se stejným účtem",
        "po smazání e-mailu na klientovi se mail maže i na serveru a po připojení dalších klientů na server i na všech ostatních klientech"
      ],
      "correct": [
        0,
        2,
        5
      ],
      "hint": "Na rozdíl od POP3 zůstává „pravda“ uložená na serveru, takže všechna tvá zařízení (mobil, notebook, web) vidí stejný stav schránky.",
      "explanation": "IMAP4 ve výchozím nastavení po stažení zprávy na klienta nechává originál na serveru, čímž umožňuje plnou synchronizaci mezi více zařízeními; smazání zprávy na jednom klientu se proto propíše na server a následně i na ostatní klienty."
    },
    {
      "id": "q-381",
      "origNum": "381",
      "subtopic": "Doplňková ze zkoušky",
      "question": "E-mailový provoz je obecně typu:",
      "type": "single",
      "options": [
        "peer to peer",
        "client to server"
      ],
      "correct": [
        1
      ],
      "hint": "Poštovní klient (např. Thunderbird nebo mobil) se vždy připojuje k centrálnímu poštovnímu serveru, nikoliv napřímo k jinému uživateli.",
      "explanation": "Elektronická pošta je postavena na architektuře klient–server (client to server): poštovní klienti odesílají i stahují zprávy prostřednictvím poštovních serverů (SMTP, POP3/IMAP4)."
    }
  ],
  "nat": [
    {
      "id": "q-118",
      "origNum": "118",
      "subtopic": "16. NAT a PAT",
      "question": "V praxi se nejvíce používá typ NATu:",
      "type": "single",
      "options": [
        "1:1 dynamický",
        "1:N",
        "1:1 statický",
        "1:0"
      ],
      "correct": [
        1
      ],
      "hint": "Celá domácnost nebo firma s mnoha zařízeními se schová za jedinou veřejnou IP adresu od operátora.",
      "explanation": "V praxi se drtivě nejvíce používá NAT 1:N (PAT / overload), protože umožňuje připojit celou privátní síť (desítky až tisíce zařízení) přes jedinou veřejnou IPv4 adresu."
    },
    {
      "id": "q-119",
      "origNum": "119",
      "subtopic": "16. NAT a PAT",
      "question": "Statický NAT 1:1 můžeme popsat takto: (+)",
      "type": "multi",
      "options": [
        "privátní adresy nemohou být přístupné z vnější sítě",
        "nešetří veřejné adresy",
        "čísla portů se nemění",
        "privátní adresy mohou být přístupné z vnější sítě",
        "mění se i čísla portů",
        "může šetřit veřejné adresy",
        "privátní adresy jsou pevně přiřazeny k vnějším adresám",
        "privátní adresy jsou dynamicky přiřazovány k vnějším adresám",
        "všechny privátní adresy jsou překládány na 1 vnější adresu"
      ],
      "correct": [
        1,
        2,
        3,
        6
      ],
      "hint": "Každá privátní adresa má svou vlastní dedikovanou veřejnou adresu — nic se nesdílí a porty se nemusí měnit.",
      "explanation": "Statický NAT 1:1 pevně mapuje jednu privátní IP na jednu veřejnou IP: nešetří veřejné adresy, nemění čísla portů a díky jednoznačnému mapování mohou být vnitřní adresy dostupné i z vnější sítě."
    },
    {
      "id": "q-120",
      "origNum": "120",
      "subtopic": "16. NAT a PAT",
      "question": "Které údaje se překládají u NATu 1:1? (1)",
      "type": "single",
      "options": [
        "v některém případě jen IP adresy, v některém případě jen porty",
        "IP adresy i porty",
        "jen IP adresy",
        "jen porty"
      ],
      "correct": [
        2
      ],
      "hint": "Protože má každé zařízení svou vlastní veřejnou IP, není důvod sahat na transportní vrstvu.",
      "explanation": "U NATu 1:1 existuje jednoznačný pár privátní a veřejné IP adresy, takže router překládá pouze IP adresy v hlavičce paketu a čísla TCP/UDP portů zůstávají beze změny."
    },
    {
      "id": "q-121",
      "origNum": "121",
      "subtopic": "16. NAT a PAT",
      "question": "PAT můžeme popsat takto: (+)",
      "type": "multi",
      "options": [
        "nešetří veřejné adresy",
        "šetří veřejné adresy",
        "všechny privátní adresy jsou překládány na 1 vnější adresu",
        "privátní adresy nemohou být přístupné z vnější sítě",
        "čísla portů se nemění",
        "privátní adresy mohou být přístupné z vnější sítě",
        "mění se i čísla portů",
        "privátní adresy jsou pevně přiřazeny k vnějším adresám"
      ],
      "correct": [
        1,
        2,
        3,
        6
      ],
      "hint": "PAT sdílí jednu veřejnou IP pro celou síť — aby router poznal, komu patří vracející se odpověď, musí sledovat i porty.",
      "explanation": "PAT (NAT 1:N) překládá všechny privátní adresy na jedinou veřejnou adresu a při kolizích mění i zdrojové porty; tím výrazně šetří veřejné IP adresy a brání přímé dostupnosti vnitřních stanic zvenčí (bez port forwardingu)."
    },
    {
      "id": "q-122",
      "origNum": "122",
      "subtopic": "16. NAT a PAT",
      "question": "Vnitřní privátní adresy jsou dostupné z vnější sítě u NATu: (1)",
      "type": "single",
      "options": [
        "u žádného typu NATu",
        "pouze u dynamického NATu 1:1",
        "u všech typů NATu",
        "pouze u statického NATu 1:1",
        "pouze u dynamického NATu 1:N"
      ],
      "correct": [
        3
      ],
      "hint": "Bez ručního port forwardingu je přímé oslovení zvenčí možné jen tehdy, když veřejná IP jednoznačně patří jedinému vnitřnímu stroji.",
      "explanation": "Pouze u statického NATu 1:1 existuje trvalé a jednoznačné mapování mezi vnější veřejnou a vnitřní privátní IP adresou, takže pakety z internetu lze doručit přímo na vnitřní zařízení."
    },
    {
      "id": "q-123",
      "origNum": "123",
      "subtopic": "16. NAT a PAT",
      "question": "Které údaje se překládají u PATu? (1)",
      "type": "single",
      "options": [
        "IP adresy i porty",
        "jen porty",
        "v některém případě jen IP adresy, v některém případě jen porty",
        "jen IP adresy"
      ],
      "correct": [
        0
      ],
      "hint": "Napoví už samotné první písmeno zkratky PAT (Port Address Translation).",
      "explanation": "PAT (Port Address Translation) překládá nejen zdrojové/cílové IP adresy, ale v případě potřeby (kolize stejných zdrojových portů z různých PC) i čísla TCP/UDP portů, aby odlišil jednotlivá spojení."
    },
    {
      "id": "q-124",
      "origNum": "124",
      "subtopic": "16. NAT a PAT",
      "question": "NAT můžeme charakterizovat následujícími vlastnostmi: (+)",
      "type": "multi",
      "hint": "Vzpomeň si na čtyři základní odrážky ze slidu o NATu: kde leží, co šetří, jak skryje vnitřní síť a čeho bývá součástí.",
      "explanation": "NAT pracuje na rozhraní mezi privátní sítí (RFC 1918) a veřejným internetem, šetří veřejné IP adresy, zvyšuje zabezpečení skrytím vnitřní adresace a bývá součástí proxy serverů, routerů či AP.",
      "options": [
        "poskytuje zabezpečení",
        "NAT je součástí proxyserverů",
        "šetří veřejné IP adresy",
        "používá se na rozhraní mezi privátní sítí a veřejným internetem",
        "pracuje výhradně na fyzické vrstvě modelu OSI",
        "zvyšuje celkový počet veřejných IPv4 adres ve světě"
      ],
      "correct": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "q-125",
      "origNum": "125",
      "subtopic": "16. NAT a PAT",
      "question": "PAT je: (1)",
      "type": "single",
      "options": [
        "NAT 1:N",
        "NAT N:1",
        "dynamický NAT 1:1",
        "statický NAT 1:1"
      ],
      "correct": [
        0
      ],
      "hint": "Kolik privátních adres se u PATu mapuje na jednu veřejnou?",
      "explanation": "PAT (Port Address Translation) je synonymem pro NAT 1:N (overload), kdy se jedna veřejná IP adresa sdílí pro N privátních adres pomocí rozlišení čísly portů."
    },
    {
      "id": "q-126",
      "origNum": "126",
      "subtopic": "16. NAT a PAT",
      "question": "Plné znění zkratky NAT je:",
      "type": "single",
      "options": [
        "Network Access Table",
        "Node Address Transfer",
        "Net Allocation Table",
        "Network Address Translation"
      ],
      "correct": [
        3
      ],
      "hint": "Anglicky „překlad síťových adres“.",
      "explanation": "NAT je zkratka pro Network Address Translation (v přednášce také Network Address Translator, RFC 1631) — mechanismus překládající za chodu privátní IP adresy na veřejné a zpět."
    },
    {
      "id": "q-222",
      "origNum": "222",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje softwarová součást Windows Microsoft, která realizuje ve Windows NAT (1slovo):",
      "type": "input",
      "accepted": [
        "WinRoute"
      ],
      "displayAnswer": "WinRoute",
      "hint": "Z přednášky: u Linuxu byl jako příklad uveden IPTables, u Windows známý nástroj začínající na „Win…“.",
      "explanation": "V přehledu softwarových implementací NATu v přednášce je pro Linux uveden IPTables a pro operační systém Windows produkt WinRoute (historicky oblíbený softwarový router/NAT od Kerio)."
    },
    {
      "id": "q-237",
      "origNum": "237",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Dynamický NAT 1:1 můžeme popsat takto",
      "type": "multi",
      "hint": "Představ si bazén veřejných IP adres, ze kterého si privátní stanice půjčují vždy celou jednu adresu jen po dobu komunikace.",
      "explanation": "Dynamický NAT 1:1 přiřazuje privátním zařízením volné veřejné IP adresy ze sdíleného fondu, takže šetří veřejné adresy oproti statickému 1:1 a přitom nepotřebuje přepisovat porty. Protože mapování vzniká až při odchozím spojení, privátní stanice nejsou zvenčí přímo dostupné.",
      "options": [
        "Privátní adresy jsou dynamicky přiřazovány k vnějším adresám",
        "Každá privátní adresa má trvale pevně přidělenou stejnou veřejnou IP adresu",
        "Přepisuje zdrojové porty TCP/UDP pro sdílení jediné veřejné IP adresy",
        "Privátní adresy nemohou být přístupné z vnější sítě",
        "Může šetřit veřejné adresy",
        "Čísla portů se nemění"
      ],
      "correct": [
        0,
        3,
        4,
        5
      ]
    },
    {
      "id": "q-242",
      "origNum": "242",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Je NAT 1:N řešením v nedostatku IP veřejných adres ve verzi 4",
      "type": "single",
      "hint": "Zamysli se, jestli překlad adres opravdu rozšiřuje adresní prostor IPv4, nebo jen kupuje čas před přechodem na IPv6.",
      "explanation": "NAT 1:N (PAT) sice výrazně zpomalil vyčerpání veřejných IPv4 adres, ale neodstraňuje samotný limit 32bitového adresního prostoru a komplikuje end-to-end komunikaci. Trvalým řešením nedostatku adres je až přechod na IPv6.",
      "options": [
        "Dočasným",
        "Nefunkčním",
        "Jediným možným",
        "Trvalým"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-267",
      "origNum": "267",
      "subtopic": "Doplňková ze zkoušky",
      "question": "V kterých zařízeních můžete najít NAT nebo PAT",
      "type": "multi",
      "hint": "Přemýšlej, která síťová zařízení typicky sedí na hranici mezi privátní LAN a vnějším internetem.",
      "explanation": "Překlad adres (NAT/PAT) se nasazuje na rozhraní privátní a veřejné sítě, proto je běžnou součástí směrovačů (routerů), bezdrátových AP/routerů i proxy serverů.",
      "options": [
        "Proxy serveru",
        "Bezdrátovém AP",
        "Směrovači",
        "Rozbočovači (hubu)",
        "Opakovači (repeateru)"
      ],
      "correct": [
        0,
        1,
        2
      ]
    }
  ],
  "vlan": [
    {
      "id": "q-127",
      "origNum": "127",
      "subtopic": "17. VLAN",
      "question": "Pokud budu chtít směřovat data mezi dvěmi VLAN na jednom přepínači, musím použít:",
      "type": "multi",
      "hint": "Vzpomeň si, jaká síťová vrstva je potřeba k přeposílání paketů mezi dvěma oddělenými podsítěmi.",
      "explanation": "Každá VLAN tvoří samostatnou logickou síť (broadcastovou doménu), takže komunikace mezi nimi vyžaduje směrování na 3. vrstvě OSI. To zajistí buď samotný L3 přepínač, nebo L2 přepínač připojený k routeru či L3 switchi přes trunk (případně pro každou VLAN zvlášť netagovanou linkou).",
      "options": [
        "L2 přepínač napojený pomocí dvou netrankovaných linek na směrovač",
        "L3 přepínač",
        "L2 přepínač napojený trunkem na L3 přepínač",
        "L2 přepínač napojený trunkem na směrovač",
        "samotný L2 přepínač bez směrovače",
        "rozbočovač (hub) připojený mezi dva porty přepínače"
      ],
      "correct": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "q-128",
      "origNum": "128",
      "subtopic": "17. VLAN",
      "question": "K čemu slouží VLAN",
      "type": "single",
      "hint": "Přemýšlej, jak můžeš oddělit oddělení firmy na stejném switchi bez tahání nových kabelů.",
      "explanation": "Virtuální LAN (VLAN) umožňuje vytvářet oddělené logické sítě nad jednou fyzickou infrastrukturou přepínačů. Díky tomu lze seskupovat uživatele podle oddělení či služeb bez ohledu na to, kde fyzicky sedí.",
      "options": [
        "K prodloužení maximální délky metalického kabelu nad 100 m",
        "K překladu privátních IP adres na veřejné IP adresy",
        "K šifrování bezdrátového přenosu v sítích Wi-Fi",
        "K logickému rozdělení sítě nezávisle na fyzickém uspořádání sítě"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-129",
      "origNum": "129",
      "subtopic": "17. VLAN",
      "question": "Informace o VLAN se přenáší pomocí",
      "type": "single",
      "hint": "Když rámec cestuje po trunku, musí mít v hlavičce podle 802.1Q přilepenou 4bajtovou „jmenovku“.",
      "explanation": "Standard IEEE 802.1Q vkládá do ethernetového rámce za zdrojovou MAC adresu 4bajtový tag obsahující 12bitový identifikátor VLAN (VID). Přepínače díky němu na trunkových portech poznají, do které VLAN rámec patří.",
      "options": [
        "Tagu",
        "Checksummu",
        "TTL pole",
        "ARP hlavičky"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-130",
      "origNum": "130",
      "subtopic": "17. VLAN",
      "question": "Na přepínači L2 mohu směrovat data mezi VLAN:",
      "type": "single",
      "hint": "Zamysli se, na které vrstvě modelu OSI pracuje čistě L2 switch a jestli umí číst IP adresy.",
      "explanation": "L2 přepínač pracuje jen na linkové vrstvě s MAC adresami a drží provoz striktně uvnitř každé VLAN. Ke směrování mezi různými VLAN je nutná 3. vrstva (router nebo L3 přepínač).",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-131",
      "origNum": "131",
      "subtopic": "17. VLAN",
      "question": "Zavedením VLAN se",
      "type": "single",
      "hint": "Představ si, co se stane s rozsahem jedné velké společné domény, když ji rozsekáš na menší izolované celky.",
      "explanation": "Každá VLAN tvoří vlastní izolovanou broadcastovou doménu, takže všesměrové rámce (např. ARP) se šíří jen uvnitř dané VLAN. Tím se v síti výrazně sníží celkový objem broadcastového provozu.",
      "options": [
        "Zvýší počet broadcastů",
        "Sníží počet broadcastů",
        "Zdvojnásobí maximální velikost MTU rámce",
        "Zruší potřeba směrování mezi podsítěmi"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-132",
      "origNum": "132",
      "subtopic": "17. VLAN",
      "question": "Na přepínači L3 mohu data směřovat mezi VLAN",
      "type": "single",
      "hint": "Podívej se na číslo vrstvy v názvu přepínače — co všechno na této vrstvě zařízení zvládá?",
      "explanation": "L3 přepínač kombinuje funkce přepínače a směrovače, takže umí pracovat s IP adresami a směrovacími tabulkami. Díky tomu dokáže přímo směrovat provoz mezi jednotlivými VLAN bez externího routeru.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-263",
      "origNum": "263",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Podle jakých kritérií zařazujeme komunikaci do VLAN",
      "type": "multi",
      "hint": "Vzpomeň si na čtyři způsoby, jak může switch rozhodnout, do které virtuální sítě zařízení zařadí — od pevného portu až po ověření uživatele.",
      "explanation": "Zařazení do VLAN může být statické podle fyzického portu přepínače, nebo dynamické podle zdrojové MAC adresy, protokolu 3. vrstvy (IP, IPX…) či na základě ověření uživatele přes IEEE 802.1X a RADIUS server.",
      "options": [
        "Podle portu na přepínači",
        "Podle protokolu (3. vrstva OSI), TCP/IP, IPX/SPX, AppleTalk, ...",
        "Podle zdrojové MAC adresy",
        "Podle autentizace – uživatel se ověří pomocí protokolu IEEE 802.1x (RADIUS server) a přiřadí do VLANy",
        "Podle vytížení procesoru koncové stanice",
        "Podle typu použitého metalického kabelu (UTP/STP)"
      ],
      "correct": [
        0,
        1,
        2,
        3
      ]
    },
    {
      "id": "q-325",
      "origNum": "325",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Pokud budu mít ve firemní síti dvě izolované VLAN, IP adresy sítí ve VLANech:",
      "type": "single",
      "options": [
        "musím použít odlišné v každém případě",
        "musí být stejné v každém případě",
        "nemohu použít odlišné",
        "mohu použít odlišné, ale nemusím"
      ],
      "correct": [
        3
      ],
      "hint": "Když jsou dvě sítě zcela oddělené a nikdy spolu nekomunikují, může mezi jejich IP rozsahy dojít ke kolizi?",
      "explanation": "Izolované VLAN se chovají jako dvě úplně oddělené fyzické sítě bez vzájemného směrování. V praxi se sice doporučují odlišné podsítě pro přehlednost, ale technicky mohou mít i stejný adresní rozsah, protože se jejich pakety nikdy nepotkají."
    },
    {
      "id": "q-382",
      "origNum": "382",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Pokud budu mít ve firemní síti dvě propojené VLAN (data se budou posílat mezi počítači v obou VLAN), IP adresy sítí ve VLANech:",
      "type": "single",
      "options": [
        "musím použít odlišné v každém případě",
        "mohu použít odlišné, ale nemusí",
        "musí být stejné v každém případě",
        "nemusím použít odlišné, mohou být stejné"
      ],
      "correct": [
        0
      ],
      "hint": "Zkus si představit směrovací tabulku routeru mezi těmito dvěma VLAN — jak by poznal, na kterou stranu paket poslat?",
      "explanation": "Pokud mají počítače v různých VLAN spolu komunikovat přes směrovač nebo L3 přepínač, musí každá VLAN odpovídat jiné IP podsíti. Se shodným IP rozsahem by směrovač nedokázal jednoznačně určit cílovou síť ani směrovat pakety."
    }
  ],
  "vpn": [
    {
      "id": "q-133",
      "origNum": "133",
      "subtopic": "18. VPN",
      "question": "Které protokoly se používají u sítí VPN na 4 a 5 vrstvě 5 vrstvého modelu TCP/IP.",
      "type": "multi",
      "options": [
        "TLS (Transport Layer Security)",
        "GRE (Generic Routing Encapsulation)",
        "IPsec",
        "L2TP (Layer 2 Tunnering Protocol)",
        "SSL (Secure Socket Layer)",
        "PPTP (Point-to-Point Tunnering Protocol)",
        "IPoverIP"
      ],
      "correct": [
        0,
        4
      ],
      "hint": "Vzpomeň si na bezpečnostní protokoly, které znáš i z HTTPS a které chrání komunikaci nad transportní vrstvou.",
      "explanation": "Pro VPN na transportní (4.) a aplikační (5.) vrstvě modelu TCP/IP se využívá protokol TLS a jeho starší předchůdce SSL. Umožňují snadno vytvářet šifrované tunely například pro vzdálený přístup uživatelů bez zásahu do nižších vrstev."
    },
    {
      "id": "q-134",
      "origNum": "134",
      "subtopic": "18. VPN",
      "question": "Na který vrstvách modelu TCP/IP je možné provozovat VPN:",
      "type": "multi",
      "options": [
        "transportní",
        "linkové",
        "internetové",
        "fyzické",
        "aplikační"
      ],
      "correct": [
        0,
        1,
        2,
        4
      ],
      "hint": "V 5vrstvém modelu TCP/IP vyřaď jen tu úplně nejnižší vrstvu, kde tečou samotné bity a signály po kabelu.",
      "explanation": "VPN tunel lze vytvořit na všech logických vrstvách modelu TCP/IP: linkové (PPTP, L2TP), internetové (IPsec, GRE, IPoverIP), transportní i aplikační (SSL/TLS). Pouze fyzická vrstva řeší čistě přenos signálu a tunelování neprovádí."
    },
    {
      "id": "q-135",
      "origNum": "135",
      "subtopic": "18. VPN",
      "question": "Jaké protokoly se používají u VPN na 3. vrstvě 5-ti vrstvého modelu TCP/IP:",
      "type": "multi",
      "hint": "Hledej trojici protokolů z přednášky, která zapouzdřuje nebo šifruje přímo IP pakety (jeden vymyslelo Cisco).",
      "explanation": "Na 3. (internetové) vrstvě modelu TCP/IP pracují VPN protokoly IPoverIP (prosté zapouzdření IP do IP), GRE (Generic Routing Encapsulation od Cisca) a IPsec, který navíc přidává kryptografické šifrování a autentizaci paketů.",
      "options": [
        "GRE",
        "PPTP",
        "L2TP",
        "SSL/TLS",
        "IPsec",
        "IPoverIP"
      ],
      "correct": [
        0,
        4,
        5
      ]
    },
    {
      "id": "q-136",
      "origNum": "136",
      "subtopic": "18. VPN",
      "question": "VPN slouží",
      "type": "single",
      "hint": "Rozlož si zkratku Virtual Private Network — jakou síť využívá jako přenosové médium pro soukromé spojení?",
      "explanation": "VPN umožňuje bezpečně propojit jednotlivé počítače nebo celé firemní sítě prostřednictvím veřejné nedůvěryhodné sítě (typicky Internetu). Připojené uzly pak komunikují, jako by byly v jediné uzavřené privátní síti.",
      "options": [
        "K urychlení překladu doménových jmen pomocí lokální cache",
        "K logickému rozdělení jednoho přepínače do více broadcastových domén",
        "K vzájemnému propojení počítačů nebo celých sítí pomocí veřejné sítě",
        "K přidělování dynamických IP adres v lokální síti"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-137",
      "origNum": "137",
      "subtopic": "18. VPN",
      "question": "Když používáme VPN k posílání citlivých firemních dat, tak šifrování",
      "type": "single",
      "hint": "Zvaž, jestli samotný tunel přes veřejný Internet chrání citlivá data před odposlechem, nebo je potřeba přidat kryptografii.",
      "explanation": "Samotný síťový tunel (např. čistý GRE) data jen zapouzdřuje a před odposlechem ve veřejné síti je nechrání. Při přenosu citlivých firemních dat by proto mělo být šifrování vždy zapnuté.",
      "options": [
        "Nesmí být zapnuté kvůli latenci",
        "Lze použít pouze v lokální síti LAN",
        "Není potřeba, protože tunel data automaticky chrání před odposlechem",
        "By mělo být"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-138",
      "origNum": "138",
      "subtopic": "18. VPN",
      "question": "VPN vytvářím prostřednictvím technologie",
      "type": "single",
      "hint": "Představ si virtuální „trubku“ vedoucí skrz veřejný Internet, uvnitř které prochází tvá privátní data.",
      "explanation": "VPN funguje na principu síťového tunelu — nad běžným síťovým spojením vytvoří virtuální linku zapouzdřením původních paketů do vnějších paketů, čímž izoluje soukromý provoz od okolní veřejné sítě.",
      "options": [
        "Síťový tunel",
        "Překlad adres (NAT)",
        "Všesměrové vysílání (broadcast)",
        "Kódový multiplex (CDM)"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-219",
      "origNum": "219",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Pokud spojím pomocí VPN dvě sítě v odlehlých pobočkách firmy, budu mít v obojích sítích pocit",
      "type": "single",
      "hint": "Přemýšlej o cíli VPN: má uživatel v pobočce poznat, že komunikuje přes veřejný Internet, nebo má mít komfort místní sítě?",
      "explanation": "Správně nakonfigurovaná site-to-site VPN transparentně propojí obě pobočky tak, že uživatelé přistupují ke sdíleným diskům, tiskárnám i interním serverům stejně, jako by pracovali v jedné společné lokální síti.",
      "options": [
        "Že přístup k tiskárnám a sdíleným diskům druhé pobočky není možný",
        "Ze pracuji v jedné síti u všech síťových služeb",
        "Že musím pro každou aplikaci ručně měnit IP adresu počítače",
        "Že mohu používat pouze webový prohlížeč (HTTP/HTTPS)"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-316",
      "origNum": "316",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké protokoly se používají u VPN na 2. vrstvě 5-ti vrstvého modelu TCP/IP (napiště zkratku jednoho libovolného protokolu):",
      "type": "input",
      "accepted": [
        "PPTP"
      ],
      "displayAnswer": "PPTP",
      "hint": "Vzpomeň si na dva linkové tunelovací protokoly z přednášky — jeden je Point-to-Point a druhý má v názvu Layer 2.",
      "explanation": "Na 2. (linkové) vrstvě modelu TCP/IP se pro VPN používají tunelovací protokoly PPTP (Point-to-Point Tunneling Protocol) nebo L2TP (Layer 2 Tunneling Protocol), které přenášejí linkové rámce přes veřejnou síť."
    },
    {
      "id": "q-326",
      "origNum": "326",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Pokud budu chtít spojit dvě sítě pomocí VPN, budu k tomu potřebovat:",
      "type": "single",
      "options": [
        "1 přepínač",
        "2 přepínače",
        "2 směrovače",
        "2 rozbočovače (huby)"
      ],
      "correct": [
        2
      ],
      "hint": "Když buduješ tunel mezi dvěma pobočkovými sítěmi, na obou jeho koncích musí sedět brána.",
      "explanation": "Propojení dvou sítí pomocí site-to-site VPN vyžaduje na okraji každé sítě směrovač (případně firewall/VPN bránu), který pakety z lokální sítě zabalí do tunelu a na druhé straně je druhý směrovač rozbalí."
    },
    {
      "id": "q-386",
      "origNum": "386",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké platformy se používají u VPN na 2. vrstvě 5-ti vrstvého modelu TCP/IP v současné době:",
      "type": "multi",
      "options": [
        "Frame Relay",
        "Token ring",
        "ATM (Asynchronous Transfer Mode)",
        "X.25"
      ],
      "correct": [
        0,
        2
      ],
      "hint": "Pozor na chyták ze starších testových podkladů — vzpomeň si na historické WAN technologie s buňkami a rámci, než je nahradil Ethernet.",
      "explanation": "Historicky se pro L2 VPN přes sítě operátorů využívaly přepínané WAN technologie Frame Relay a ATM (Asynchronous Transfer Mode). Pozor: jde o zaškrtnutou odpověď ze starší fotky testu; podle aktuálního slidu 116 přednášky se dnes pro přenos dat využívá platforma Ethernet."
    }
  ],
  "firewall": [
    {
      "id": "q-139",
      "origNum": "139",
      "subtopic": "19. Firewally",
      "question": "Firewally dělíme na",
      "type": "multi",
      "hint": "Podívej se na základní rozdělení podle toho, jestli firewall běží jako samostatná krabička v racku, nebo jako program v operačním systému.",
      "explanation": "Z hlediska realizace se firewally dělí na hardwarové (jednoúčelová síťová zařízení na okraji sítě) a softwarové (programy běžící přímo na operačním systému koncové stanice nebo serveru).",
      "options": [
        "Hardwarové",
        "Softwarové",
        "Analogové",
        "Pasivní (kabelové)"
      ],
      "correct": [
        0,
        1
      ]
    },
    {
      "id": "q-140",
      "origNum": "140",
      "subtopic": "19. Firewally",
      "question": "Paketový firewall (typická činnost pro uvedený typ): (+)",
      "type": "multi",
      "options": [
        "kontroluje datovou část paketů na známé řetězce",
        "kontroluje stav spojení",
        "kontroluje porty",
        "navazuje nové spojení a v něm dodržuje komunikační standardy",
        "ověřuje dodržování standardů protokolů a standardů aplikací",
        "kontroluje IP adresy"
      ],
      "correct": [
        2,
        5
      ],
      "hint": "Základní filtr na routeru (ACL) se dívá jen do hlaviček 3. a 4. vrstvy — jaké dva údaje tam čte?",
      "explanation": "Paketový firewall filtruje jednotlivé pakety izolovaně podle pravidel (access listů) na základě IP adres (3. vrstva) a čísel TCP/UDP portů (4. vrstva). Nesleduje stav spojení ani nezkoumá datový obsah paketu."
    },
    {
      "id": "q-141",
      "origNum": "141",
      "subtopic": "19. Firewally",
      "question": "Hloubkový a inteligentní firewall (typická činnost pro uvedený typ): (+)",
      "type": "multi",
      "options": [
        "kontroluje datovou část paketů na známé řetězce",
        "kontroluje stav spojení",
        "navazuje nové spojení a v něm dodržuje komunikační standardy",
        "ověřuje dodržování standardů protokolů a standardů aplikací",
        "kontroluje porty",
        "kontroluje IP adresy"
      ],
      "correct": [
        0,
        3
      ],
      "hint": "Tenhle typ nejde jen po hlavičkách, ale nahlíží až dovnitř samotných dat (DPI) a hlídá správnost protokolů.",
      "explanation": "Hloubkový a inteligentní firewall staví na stavové inspekci, ale navíc provádí hloubkovou kontrolu datové části paketů (hledá známé útočné řetězce/signatury) a ověřuje dodržování standardů síťových protokolů i aplikací."
    },
    {
      "id": "q-142",
      "origNum": "142",
      "subtopic": "19. Firewally",
      "question": "Stavový firewall (typická činnost pro uvedený typ): (+)",
      "type": "multi",
      "options": [
        "navazuje nové spojení a v něm dodržuje komunikační standardy",
        "kontroluje porty",
        "kontroluje stav spojení",
        "kontroluje datovou část paketů na známé řetězce",
        "ověřuje dodržování standardů protokolů a standardů aplikací",
        "kontroluje IP adresy"
      ],
      "correct": [
        1,
        2,
        5
      ],
      "hint": "Kromě toho, co umí obyčejný paketový firewall, si tento typ pamatuje, která spojení jsou právě navázaná.",
      "explanation": "Stavový firewall kontroluje IP adresy a porty (3. a 4. vrstva) a navíc si v paměti vede tabulku aktivních spojení (včetně pseudo-stavů pro UDP a ICMP), takže automaticky pustí jen legitimní odpovědi na navázanou komunikaci."
    },
    {
      "id": "q-143",
      "origNum": "143",
      "subtopic": "19. Firewally",
      "question": "Aplikační firewall (typická činnost pro uvedený typ): (+)",
      "type": "multi",
      "options": [
        "ověřuje dodržování standardů protokolů a standardů aplikací",
        "kontroluje stav spojení",
        "kontroluje datovou část paketů na známé řetězce",
        "kontroluje porty",
        "navazuje nové spojení a v něm dodržuje komunikační standardy",
        "kontroluje IP adresy"
      ],
      "correct": [
        4
      ],
      "hint": "Představ si ho jako proxy prostředníka, který komunikaci rozpojí na dvě samostatné části a mluví jazykem dané aplikace.",
      "explanation": "Aplikační firewall funguje jako proxy obsahující klientskou i serverovou část dané aplikace — ukončí spojení od klienta, naváže nové spojení k cíli a hlídá přitom dodržování komunikačních standardů."
    }
  ],
  "ups-cmd": [
    {
      "id": "q-144",
      "origNum": "144",
      "subtopic": "20. UPS",
      "question": "Jaké typy UPS znáte:(+)",
      "type": "multi",
      "options": [
        "On-line",
        "Buck-line",
        "Boost-line",
        "Off-line",
        "Line-interaktiv",
        "Power-line"
      ],
      "correct": [
        0,
        3,
        4
      ],
      "hint": "Zkus si vybavit tři hlavní konstrukční třídy záložních zdrojů: základní záložní, s regulací napětí a s trvalou dvojitou konverzí.",
      "explanation": "UPS se podle způsobu napájení zátěže a regulace dělí na tři základní typy: Off-line (přepíná na baterii až při výpadku), Line-interactive (doplněná o automatickou regulaci napětí AVR) a On-line (trvalá dvojitá konverze bez prodlevy přepnutí)."
    },
    {
      "id": "q-145",
      "origNum": "145",
      "subtopic": "20. UPS",
      "question": "V jakých jednotkách je uváděn výstupní výkon u UPS: (1)",
      "type": "single",
      "options": [
        "Coulomb",
        "W",
        "VAr",
        "VA"
      ],
      "correct": [
        3
      ],
      "hint": "U zdrojů střídavého napětí se výkon uvádí jako zdánlivý výkon (součin napětí a proudu), ne čistě ve wattech.",
      "explanation": "Výstupní výkon UPS se standardně udává ve voltampérech (VA), což vyjadřuje zdánlivý výkon. Skutečný činný výkon ve wattech (W) je pak dán účiníkem připojené zátěže (kapacita akumulátoru se udává v Ah)."
    },
    {
      "id": "q-146",
      "origNum": "146",
      "subtopic": "20. UPS",
      "question": "Který typ UPS nejlépe stabilizuje podpětí a přepětí, aniž by odebíral energii z akumulátoru: (+)",
      "type": "multi",
      "options": [
        "Boost-line",
        "Off-line",
        "Buck-line",
        "On-line",
        "Power-line",
        "Line-interaktiv"
      ],
      "correct": [
        5
      ],
      "hint": "Hledej prostřední typ UPS, který má v sobě zabudovaný automatický regulátor napětí (AVR) s obvody boost a buck.",
      "explanation": "Line-interactive UPS využívá systém AVR (autotransformátor s obvody boost a buck), díky kterému dokáže vyrovnávat výkyvy napětí v síti (podpětí i přepětí), aniž by musela přepínat na akumulátor a zbytečně jej opotřebovávat."
    },
    {
      "id": "q-147",
      "origNum": "147",
      "subtopic": "20. UPS",
      "question": "Která UPS má při stejném výstupním výkonu [VA] „největší akumulátor“ a tím pádem i rozměry: (1)",
      "type": "single",
      "options": [
        "Buck-line",
        "Line-interaktiv",
        "Off-line",
        "Boost-line",
        "On-line",
        "Power-line"
      ],
      "correct": [
        4
      ],
      "hint": "Přemýšlej, který typ má nejvyšší vnitřní ztráty kvůli nepřetržité dvojité konverzi a vyžaduje nejrobustnější zálohu.",
      "explanation": "On-line UPS pracuje s nepřetržitou dvojitou konverzí (AC → DC → AC), což znamená vyšší nároky na chlazení i vnitřní ztráty, a proto při stejném výstupním výkonu ve VA mívá největší akumulátor i celkové rozměry."
    },
    {
      "id": "q-148",
      "origNum": "148",
      "subtopic": "20. UPS",
      "question": "Co mě signalizuje UPS, pokud ji zatížím nad stanovený výstupní výkon: (1)",
      "type": "single",
      "options": [
        "bypass",
        "boost",
        "buck",
        "overload"
      ],
      "correct": [
        3
      ],
      "hint": "Jak se anglicky řekne „přetížení“ — přesně toto slovo najdeš na displeji nebo LED kontrolce UPS.",
      "explanation": "Při překročení jmenovitého výstupního výkonu UPS vyhlásí stav overload (přetížení), aby upozornila na riziko poškození měniče nebo aktivaci bypassu či nouzového vypnutí."
    },
    {
      "id": "q-149",
      "origNum": "149",
      "subtopic": "20. UPS",
      "question": "Obvod boost slouží ke korekci",
      "type": "single",
      "hint": "Anglické slovo „boost“ znamená zesílit nebo zvednout — kdy potřebuješ síťové napětí zvednout nahoru?",
      "explanation": "Obvod boost v systému AVR zvyšuje příliš nízké vstupní napětí zpět na jmenovitou hodnotu, takže koriguje podpětí bez nutnosti vybíjet akumulátor.",
      "options": [
        "Krátkodobého výpadku (blackoutu)",
        "Frekvenčního rušení",
        "Přepětí",
        "Podpětí"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-150",
      "origNum": "150",
      "subtopic": "20. UPS",
      "question": "Obvod buck u UPS slouží ke korekci",
      "type": "single",
      "hint": "Anglické „buck“ (případně buck converter) snižuje napětí dolů — jakou poruchu v síti tím napravuje?",
      "explanation": "Obvod buck v systému AVR snižuje příliš vysoké vstupní napětí na bezpečnou úroveň, čímž koriguje přepětí v napájecí síti.",
      "options": [
        "Zkratu na baterii",
        "Podpětí",
        "Harmonického zkreslení",
        "Přepětí"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-151",
      "origNum": "151",
      "subtopic": "20. UPS",
      "question": "Pokud se u UPS aktivuje bypass, znamená to",
      "type": "single",
      "hint": "Bypass znamená „obchvat“ — proč by UPS najednou přepojila zátěž přímo na síť kolem svého měniče?",
      "explanation": "Bypass přemostí vnitřní elektroniku (střídač) UPS a připojí zátěž přímo na rozvodnou síť, aby ochránil měnič před poškozením při přetížení UPS (případně při poruše měniče).",
      "options": [
        "Automatické zvýšení napětí pomocí obvodu boost",
        "Úplné vybití akumulátoru při výpadku sítě",
        "Normální režim napájení z baterie",
        "Přetížení UPS"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-152",
      "origNum": "152",
      "subtopic": "21. Zakladni prikazy pro overeni sitovych funkci",
      "question": "Který příkaz slouží k ověření aktivity vzdáleného síťového rozhraní",
      "type": "single",
      "hint": "Nejznámější diagnostický příkaz, který pošle ICMP Echo Request a čeká na ozvěnu jako sonar.",
      "explanation": "Příkaz ping odesílá pakety ICMP Echo Request na cílovou adresu a měří čas odpovědi, čímž ověřuje dostupnost a aktivitu vzdáleného (i lokálního) síťového rozhraní.",
      "options": [
        "Nslookup",
        "Route",
        "Ping",
        "Ipconfig"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-153",
      "origNum": "153",
      "subtopic": "21. Zakladni prikazy pro overeni sitovych funkci",
      "question": "Který příkaz slouží k ověření činnosti DNS serveru:",
      "type": "single",
      "options": [
        "traceroute, tracert",
        "nslookup",
        "ping",
        "ipconfig"
      ],
      "correct": [
        1
      ],
      "hint": "Název příkazu je složenina z „name server“ a „lookup“ (vyhledání).",
      "explanation": "Příkaz nslookup (Name Server Lookup) slouží k dotazování DNS serverů a ověření správnosti přímých i reverzních převodů mezi doménovými jmény a IP adresami."
    },
    {
      "id": "q-154",
      "origNum": "154",
      "subtopic": "21. Zakladni prikazy pro overeni sitovych funkci",
      "question": "Který příkaz slouží k výpisu konfigurace síťových rozhraní",
      "type": "single",
      "hint": "Ve Windows ti tenhle příkaz okamžitě vypíše IP adresu, masku, bránu i DNS server tvé síťovky.",
      "explanation": "Příkaz ipconfig (ve Windows; v Linuxu obdoba ifconfig/ip) zobrazuje aktuální IP konfiguraci lokálních síťových rozhraní, včetně adres, masek, výchozí brány a případně i DNS cache.",
      "options": [
        "Tracert",
        "Nslookup",
        "Ipconfig",
        "Ping"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-155",
      "origNum": "155",
      "subtopic": "21. Zakladni prikazy pro overeni sitovych funkci",
      "question": "Který příkaz slouží k výpisu routerů, přes které jdou data k cílovému počítači",
      "type": "single",
      "hint": "Hledej příkaz, který postupně zvyšuje TTL, aby „vystopoval trasu“ (trace route) po jednotlivých skocích.",
      "explanation": "Příkaz traceroute (v Linuxu) / tracert (ve Windows) postupně odesílá pakety se zvyšující se hodnotou TTL (1, 2, 3…), takže každý router po cestě vrátí ICMP Time Exceeded a odhalí svou IP adresu.",
      "options": [
        "Nslookup",
        "Ipconfig",
        "Traceroute/tracert",
        "Netstat"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-214",
      "origNum": "214",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku vpravo je UPS typu: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-9_1.jpg"
      ],
      "type": "single",
      "options": [
        "Off-line",
        "Line-interaktiv",
        "On-line",
        "Boost-line"
      ],
      "correct": [
        2
      ],
      "hint": "Podívej se na blokové schéma z přednášky: pokud proud teče pořád přes usměrňovač a střídač bez přepínacího kontaktu v hlavní větvi, o jaký typ jde?",
      "explanation": "Ve schématu On-line UPS jde energie ze sítě trvale přes filtr, usměrňovač (U) a střídač (S) až na výstup, přičemž akumulátor je připojen na stejnosměrný meziobvod bez mechanického přepínání."
    },
    {
      "id": "q-243",
      "origNum": "243",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kolik transformátorů má UPS se systémem AVR",
      "type": "single",
      "hint": "Korekci podpětí (boost) i přepětí (buck) zvládá společný autotransformátor s odbočkami — kolik kusů tedy stačí?",
      "explanation": "UPS se systémem AVR (Automatic Voltage Regulator) používá pouze 1 (auto)transformátor s přepínatelnými odbočkami, který dokáže napětí podle potřeby jak zvyšovat (boost), tak snižovat (buck).",
      "options": [
        "0",
        "1",
        "2",
        "3"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-273",
      "origNum": "273",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Složení olověného akumulátoru",
      "type": "single",
      "hint": "Vzpomeň si na chemickou značku olova a jeho oxidu na elektrodách a na zkratku bezúdržbové ventilem řízené baterie ze slidu 130.",
      "explanation": "V UPS se používají bezúdržbové olověné akumulátory typu VRLA (Valve Regulated Lead Acid — AGM nebo gelové) s elektrodami Pb a PbO2, které mají řízený ventil a minimalizují vývin plynů.",
      "options": [
        "Ni – Cd (nikl-kadmiový akumulátor)",
        "Li – FePO4 (lithium-železo-fosfátový akumulátor)",
        "Pb – PbO2 (akumulátor typu VRLA – Valve Regulated Lead Acid)",
        "Zn – MnO2 (zinko-manganový primární článek)"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-323",
      "origNum": "323",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Který typ UPS má nejstabilnější hodnoty U, f a průběhu napětí na výstupu:",
      "type": "single",
      "options": [
        "Boost-line",
        "Off-line",
        "Buck-line",
        "Line-interaktiv",
        "Power-line",
        "On-line"
      ],
      "correct": [
        5
      ],
      "hint": "Který typ UPS úplně oddělí výstup od vstupní sítě a vždy si sama generuje čistou sinusovku přes střídač?",
      "explanation": "On-line UPS díky trvalé dvojité konverzi (AC → DC → AC) zcela izoluje zátěž od poruch v rozvodné síti a na výstupu nepřetržitě generuje dokonale stabilní napětí, frekvenci i sinusový průběh."
    },
    {
      "id": "q-377",
      "origNum": "377",
      "subtopic": "Doplňková ze zkoušky",
      "question": "UPS - na obrázku je znázorněn: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-11_1.jpg"
      ],
      "type": "single",
      "options": [
        "On-Line při normálním napájení ze sítě",
        "On-Line při vypnutém napájení ze sítě",
        "Off-Line při normálním napájení ze sítě",
        "Line-interaktiv při vypnutém napájení ze sítě"
      ],
      "correct": [
        1
      ],
      "hint": "Sleduj zvýrazněnou cestu proudu ve schématu: pokud je vstup odpojen a energii dodává akumulátor přímo do střídače bez přepnutí hlavní větve, jde o jaký stav?",
      "explanation": "U On-line UPS při výpadku síťového napájení usměrňovač přestane napájet meziobvod a proud plynule a bez jakékoliv prodlevy přebírá akumulátor napojený přímo na střídač."
    }
  ],
  "routing": [
    {
      "id": "q-156",
      "origNum": "156",
      "subtopic": "22-32. Smerovani",
      "question": "Dynamické směrování můžeme typicky popsat takto: (+)",
      "type": "multi",
      "options": [
        "směrovací tabulky se mění dynamicky na základě informací z okolních přepínačů",
        "směrovací tabulky se mění dynamicky správcem routeru",
        "směrovací tabulky se dynamicky mění na základě informací z jiných routerů",
        "základ směrovacích tabulek vytvoří správce routeru při jeho konfiguraci"
      ],
      "correct": [
        2,
        3
      ],
      "hint": "Zamysli se, kdo routeru nastaví úplně první výchozí konfiguraci a odkud pak čerpá průběžné změny v síti.",
      "explanation": "Při dynamickém směrování správce obvykle ručně nastaví základní konfiguraci (např. rozhraní či implicitní cestu), ale samotné směrovací tabulky se pak průběžně automaticky upravují podle informací vyměňovaných mezi routery."
    },
    {
      "id": "q-157",
      "origNum": "157",
      "subtopic": "22-32. Smerovani",
      "question": "K čemu se využívá statické směrování: (+)",
      "type": "multi",
      "hint": "Přemýšlej, kdy nechceš, aby se router spoléhal na automatické protokoly — třeba u výchozí brány, tajných sítí nebo speciálních pravidel.",
      "explanation": "Statické směrování se v praxi nasazuje cíleně: pro nastavení implicitní cesty (default route), pro směry schválně neinzerované (např. u firewallů), pro speciální směrovací politiky a jako ochrana proti falešným či chybným směrovacím informacím.",
      "options": [
        "jako obrana proti nekorektním směrovacím informacím",
        "pro automatické zjišťování výpadků vzdálených linek v reálném čase",
        "pro zavedení směrů, které nejsou inzerovány",
        "pro definování tzv. implicitních cest",
        "pro periodickou výměnu link-state databází mezi routery",
        "pro implementaci speciálních směrovacích politik"
      ],
      "correct": [
        0,
        2,
        3,
        5
      ]
    },
    {
      "id": "q-158",
      "origNum": "158",
      "subtopic": "22-32. Smerovani",
      "question": "Směrovací tabulka se prochází: (1)",
      "type": "single",
      "options": [
        "od nejkonkrétnějších položek (CIDR prefix 32) k nejméně konkrétním (CIDR prefix 0)",
        "od nejkonkrétnějších položek(CIDR prefix 0) k nejméně konkrétním (CIDR prefix 32)",
        "od nejméně konkrétních (CIDR prefix 0) k nejkonkrétnějším položkám (CIDR prefix 32)",
        "od nejméně konkrétních (CIDR prefix 32) k nejkonkrétnějším položkám (CIDR prefix 0)"
      ],
      "correct": [
        0
      ],
      "hint": "Platí pravidlo „longest prefix match“ — hledáš nejdřív přesnou adresu jednoho počítače, nebo obecný zbytek světa?",
      "explanation": "Směrovací tabulka se vždy prohledává podle pravidla nejdelší shody prefixu: od nejkonkrétnějších záznamů (/32 pro jediný uzel) přes menší a větší sítě až po nejméně konkrétní výchozí cestu 0.0.0.0/0."
    },
    {
      "id": "q-159",
      "origNum": "159",
      "subtopic": "22-32. Smerovani",
      "question": "Směrovací tabulka routeru může obsahovat:",
      "type": "multi",
      "hint": "Vybav si sloupce směrovací tabulky: kam paket míří (síť, konkrétní stroj, přímo připojená síť) a kudy se tam dostane.",
      "explanation": "Směrovací tabulka obsahuje záznamy o cílových sítích, přímo připojených sítích i případně konkrétních uzlech (host-specific route) spolu s adresou nejbližšího směrovače (next hop), přes který má paket pokračovat.",
      "options": [
        "MAC adresu cílového počítače ve vzdálené síti",
        "adresu cílové sítě",
        "adresu cílového počítače",
        "adresu nejbližšího směrovače",
        "číslo TCP/UDP portu cílové aplikace",
        "adresu sítě, na kterou je router přímo připojen"
      ],
      "correct": [
        1,
        2,
        3,
        5
      ]
    },
    {
      "id": "q-160",
      "origNum": "160",
      "subtopic": "22-32. Smerovani",
      "question": "Pod směrování můžeme zahrnout: (+)",
      "type": "multi",
      "options": [
        "zesílení a obnova signálu",
        "udržování směrovacích informací",
        "předávání paketů (forwarding)",
        "udržování tabulek MAC adres na připojených sítích",
        "výpočet optimální cesty",
        "kontrola příchozích rámců na CRC",
        "uchovávání směrovacích informací"
      ],
      "correct": [
        1,
        2,
        4,
        6
      ],
      "hint": "Směrování není jen samotné přeposlání paketu — zahrnuje i počítání cest, jejich ukládání do tabulek a reagování na výpadky.",
      "explanation": "V širším pojetí směrování zahrnuje čtyři činnosti: výpočet optimálních cest, uchovávání výsledků ve směrovacích tabulkách, průběžné udržování (aktualizaci) těchto údajů při změnách a samotné předávání paketů (forwarding)."
    },
    {
      "id": "q-161",
      "origNum": "161",
      "subtopic": "22-32. Smerovani",
      "question": "Co je hlavním cílem směrování: (1)",
      "type": "single",
      "options": [
        "volit směr pro další předání paketu/datagramu",
        "rozdělit síť na více menších sítí",
        "rozšířit počet přípojných míst pro PC v původní síti",
        "oddělit kolizně sítě"
      ],
      "correct": [
        0
      ],
      "hint": "Když na router dorazí paket, jaké jedno klíčové rozhodnutí musí udělat?",
      "explanation": "Hlavním cílem směrování je na základě cílové IP adresy a směrovací tabulky zvolit správný odchozí směr (rozhraní a next-hop směrovač) pro další předání paketu."
    },
    {
      "id": "q-162",
      "origNum": "162",
      "subtopic": "22-32. Smerovani",
      "question": "Které části sítě se podílí na nepřímém směrování:",
      "type": "multi",
      "options": [
        "přijímající počítač, který je na stejné LAN jako odesílající počítač",
        "router, který neleží v cestě mezi odesílajícím a přijímajícím počítačem",
        "přijímající počítač na jiné LAN, než v které je odesílající počítač",
        "router v cestě mezi odesílajícím a přijímajícím počítačem",
        "odesílající počítač"
      ],
      "correct": [
        2,
        3,
        4
      ],
      "hint": "Když si posílají data dva počítače v různých sítích, kdo všechno kromě nich musí stát uprostřed cesty?",
      "explanation": "Při nepřímém směrování leží odesílatel a příjemce v různých IP sítích, takže se na doručení podílí odesílající počítač, jeden či více routerů po cestě a přijímající počítač v cílové LAN."
    },
    {
      "id": "q-163",
      "origNum": "163",
      "subtopic": "22-32. Smerovani",
      "question": "Na které vrstvě modelu OSI pracuje router (číslo):",
      "type": "input",
      "accepted": [
        "3"
      ],
      "displayAnswer": "3",
      "hint": "Směrovač rozhoduje podle IP adres — kolikátá vrstva referenčního modelu OSI je síťová?",
      "explanation": "Router pracuje na 3. (síťové) vrstvě modelu OSI, kde čte IP hlavičky paketů a na základě směrovací tabulky rozhoduje o jejich dalším předání mezi různými sítěmi."
    },
    {
      "id": "q-164",
      "origNum": "164",
      "subtopic": "22-32. Smerovani",
      "question": "Jak se jmenuje sdružení poskytovatelů internetových služeb v ČR, které zajišťuje propojení jejich sítí: (1)",
      "type": "single",
      "options": [
        "NIC",
        "NIX",
        "FIC",
        "FIX"
      ],
      "correct": [
        1
      ],
      "hint": "Třípísmenná zkratka z „Neutral Internet eXchange“ — český uzel, kde si ISP přímo vyměňují provoz.",
      "explanation": "NIX.CZ (Neutral Internet eXchange) je sdružení českých poskytovatelů internetových služeb, které provozuje neutrální propojovací uzel pro přímou výměnu dat (peering) v rámci ČR."
    },
    {
      "id": "q-165",
      "origNum": "165",
      "subtopic": "22-32. Smerovani",
      "question": "Výraz 195.178.88/23 je:",
      "type": "single",
      "options": [
        "adresa subsítě",
        "CIDRblok",
        "prefix",
        "cílová síť"
      ],
      "correct": [
        1
      ],
      "hint": "Zápis s lomítkem a délkou prefixu nahradil staré síťové třídy A, B, C — jak se takovému bloku adres říká?",
      "explanation": "Zápis `195.178.88/23` (zkrácený 3bajtový tvar adresy `195.178.88.0/23`) označuje CIDR blok — beztřídní rozsah IP adres definovaný adresou sítě a délkou prefixu za lomítkem."
    },
    {
      "id": "q-166",
      "origNum": "166",
      "subtopic": "22-32. Smerovani",
      "question": "Co by měl udělat odesílací host po obdržení zprávy od routeru o \"zaslání dat na nevhodný router\": (1)",
      "type": "single",
      "options": [
        "měl by si zanést adresu vhodnějšího směrovače do své směrovací tabulky a příště by měl posílat data přes něj",
        "měl by paket zahodit a ukončit komunikaci",
        "měl by změnit svou IP adresu",
        "měl by zprávu ignorovat a pokračovat přes původní router"
      ],
      "correct": [
        0
      ],
      "hint": "Router ho „poučil“, že existuje kratší cesta přes jiný směrovač na stejné síti — co by měl rozumný host udělat pro příští pakety?",
      "explanation": "Odesílající počítač by se měl ze zprávy poučit, zapsat si adresu vhodnějšího směrovače do své směrovací tabulky a další pakety pro daný cíl posílat rovnou přes něj."
    },
    {
      "id": "q-167",
      "origNum": "167",
      "subtopic": "22-32. Smerovani",
      "question": "Jak se jmenuje zpráva odeslaná routerem odesílajícímu hostu, v kterém ho informuje o \"zaslání dat na nevhodný router\":",
      "type": "single",
      "options": [
        "ICMP direct",
        "ICMP redirect",
        "IGMP echo",
        "IGMP direct",
        "ICMP echo",
        "IGMP redirect"
      ],
      "correct": [
        1
      ],
      "hint": "Řídicí protokol pro hlášení a chyby na síťové vrstvě (ICMP) + anglické slovo pro „přesměrování“.",
      "explanation": "Pokud směrovač zjistí, že host poslal paket přes něj místo přes vhodnější router ve stejné síti, paket sice přepošle, ale zároveň odesílateli vrátí řídicí zprávu ICMP Redirect s adresou lepšího směrovače."
    },
    {
      "id": "q-168",
      "origNum": "168",
      "subtopic": "22-32. Smerovani",
      "question": "Jaký typ ICMP zprávy posílá router odesílajícímu hostovi v případě, že na paket není schopen uplatnit žádnou položku ze směrovací tabulky",
      "type": "single",
      "hint": "Když router paket zahodí, protože nezná cestu (nemá ani default route), pošle anglickou hlášku, že „cíl je nedosažitelný“.",
      "explanation": "Pokud v tabulce neexistuje žádná odpovídající položka ani implicitní cesta (default route), router paket zahodí a odešle odesílateli chybovou zprávu ICMP Destination Unreachable.",
      "options": [
        "Time Exceeded",
        "Redirect",
        "Destination Unreachable",
        "Echo Reply"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-169",
      "origNum": "169",
      "subtopic": "22-32. Smerovani",
      "question": "Od kterého roku bylo zavedeno beztřídní přidělování adres pomocí CIDR-bloků? (číslo)",
      "type": "input",
      "accepted": [
        "1993"
      ],
      "displayAnswer": "1993",
      "hint": "Začátek 90. let — stejný rok, kdy vzniklo i DHCP a RIPv2, aby se zachránil rychle rostoucí Internet.",
      "explanation": "Beztřídní směrování CIDR (Classless Inter-Domain Routing) bylo zavedeno v roce 1993 s cílem zpomalit vyčerpávání IPv4 adres a omezit nekontrolovaný růst směrovacích tabulek."
    },
    {
      "id": "q-215",
      "origNum": "215",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Směřovací tabulky routerů se v Internetu naplňují nejčastěji",
      "type": "single",
      "hint": "Představ si, že by správci museli ručně přepisovat tabulky pro statisíce sítí při každém výpadku kabelu.",
      "explanation": "V rozsáhlém a neustále se měnícím prostředí Internetu se směrovací tabulky plní a aktualizují převážně dynamicky pomocí směrovacích protokolů (jako OSPF, IS-IS, BGP), které umí automaticky reagovat na výpadky.",
      "options": [
        "Ručně administrátorem u všech směrovačů v Internetu",
        "Dynamicky pomocí routovacího protokolu",
        "Pomocí protokolu ARP při každém odeslání paketu",
        "Stahováním tabulek ze serverů DNS"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-224",
      "origNum": "224",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké směrování je uvedeno na obrázku (slovo)? (písemná odpověď)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-3_1.jpg"
      ],
      "type": "input",
      "accepted": [
        "nepřímé"
      ],
      "displayAnswer": "nepřímé",
      "hint": "Podívej se, jestli jsou odesílatel a příjemce ve stejné podsíti, nebo mezi nimi stojí směrovač.",
      "explanation": "Pokud spolu komunikují uzly v různých IP sítích a paket musí projít přes směrovač, jedná se o nepřímé směrování (doručování)."
    },
    {
      "id": "q-228",
      "origNum": "228",
      "subtopic": "Doplňková ze zkoušky",
      "question": "U výrazu 195.178.88/23 je zvýrazněná část: (1)",
      "type": "single",
      "options": [
        "CIDR prefix",
        "adresa sítě",
        "prefix"
      ],
      "correct": [
        1
      ],
      "hint": "V CIDR zápisu `adresa/prefix` odděluje lomítko dvě informace — co stojí vlevo od lomítka?",
      "explanation": "Část vlevo od lomítka (`195.178.88`, tj. `195.178.88.0`) představuje adresu sítě (adresu CIDR bloku), zatímco číslo za lomítkem udává délku prefixu."
    },
    {
      "id": "q-229",
      "origNum": "229",
      "subtopic": "Doplňková ze zkoušky",
      "question": "U výrazu `195.178.88`/23 z routovací tabulky je červeně zvýrazněná část: (1)",
      "type": "single",
      "options": [
        "prefix",
        "cílová síť",
        "CIDR blok",
        "adresa subsítě"
      ],
      "correct": [
        1
      ],
      "hint": "V routovací tabulce je první sloupec věnován tomu, kam se paket snaží dostat — co tedy část vlevo od lomítka určuje?",
      "explanation": "V kontextu položky routovací tabulky označuje část před lomítkem (`195.178.88`) cílovou síť, pro kterou daný záznam platí."
    },
    {
      "id": "q-230",
      "origNum": "230",
      "subtopic": "Doplňková ze zkoušky",
      "question": "U výrazu 195.178.88/`23` z routovací tabulky je červeně zvýrazněná část:",
      "images": [
        "images/site_vypracovane_upraveno2019/image6.jpeg"
      ],
      "type": "single",
      "options": [
        "cílová síť",
        "adresa subsítě",
        "CIDR blok",
        "prefix (délka prefixu)"
      ],
      "correct": [
        3
      ],
      "hint": "Číslo za lomítkem říká, kolik nejvyšších bitů zleva patří síťové části (jedničky v masce).",
      "explanation": "Číslo `23` za lomítkem je délka prefixu (často zkráceně nazývaná prefix), která udává počet bitů síťové části adresy a zároveň počet jedničkových bitů síťové masky zleva."
    },
    {
      "id": "q-231",
      "origNum": "231",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Třetí položka v routovací tabulce je:",
      "type": "single",
      "options": [
        "default route",
        "neagregovaná položka",
        "host-specific route",
        "agregovaná položka do CIDR bloku"
      ],
      "correct": [
        3
      ],
      "hint": "Vzpomeň si na pořadí řádků ukázkové routovací tabulky ze slidu 171: /32, pak /24, pak kratší /22 a nakonec /0.",
      "explanation": "V klasické seřazené routovací tabulce z přednášky následuje za konkrétním uzlem (/32) a jednotlivou sítí (/24) položka s kratším prefixem (např. `/22`), která vznikla agregací více sousedních sítí do jednoho CIDR bloku."
    },
    {
      "id": "q-232",
      "origNum": "232",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Dnes je možné téměř vždy si ponechat IP adresu při přechodu mezi providery Internetu:",
      "type": "single",
      "hint": "Přemýšlej, jak funguje agregace CIDR u poskytovatelů — patří běžné IP adresy zákazníkovi, nebo bloku jeho ISP?",
      "explanation": "Kvůli hierarchické agregaci směrovacích tabulek pomocí CIDR jsou IP adresy vázány na místo připojení (blok přidělený konkrétnímu providerovi). Při změně ISP si proto běžný zákazník původní IP adresy ponechat nemůže.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-233",
      "origNum": "233",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké topologie používal raný Internet s kořenovými směrovači: (+)",
      "type": "multi",
      "options": [
        "do hvězdy",
        "sběrnicovou",
        "úplnou (mesh)",
        "páteřní",
        "neomezenou",
        "stromovou",
        "kruhovou"
      ],
      "correct": [
        5
      ],
      "hint": "Představ si hierarchii s centrálními „kořenovými“ směrovači nahoře a podřízenými větvemi pod nimi.",
      "explanation": "Raný Internet měl 2úrovňovou stromovou topologii: v kořeni (páteři) stály centrální „core“ směrovače s úplnou znalostí sítě a pod nimi visely „non-core“ směrovače s implicitní cestou směrem nahoru."
    },
    {
      "id": "q-236",
      "origNum": "236",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Co musí udělat router po obdržení datového paketu od odesílajícího hosta, když zjistí, že neleží na nejvhodnější cestě k cílovému hostu (předpokládejme, že na síť s odesílajícím počítačem je připojen více jak jeden router)",
      "type": "single",
      "hint": "Router nesmí paket zahodit, když cestu zná — musí zařídit doručení hned teď a zároveň zabránit tomu, aby se chyba opakovala.",
      "explanation": "Router nejprve sám zajistí doručení tak, že paket přepošle vhodnějšímu směrovači na stejné síti, a současně odešle odesílateli zprávu ICMP Redirect, aby si upravil směrovací tabulku a příště posílal data rovnou správně.",
      "options": [
        "Paket okamžitě zahodí a odešle zprávu ICMP Destination Unreachable",
        "Data přepošle jinému vhodnějšímu směrovači a upozorní odesílatele, aby příště posílal data přes jiný router",
        "Paket vrátí zpět odesílateli beze změny a požádá o nové odeslání",
        "Paket rozešle všesměrově (broadcastem) do celé lokální sítě"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-238",
      "origNum": "238",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je dnes nejtypičtější topologie používaná v Internetu mezi autonomními systémy",
      "type": "single",
      "hint": "Dnešní autonomní systémy už nemusí tvořit přísný strom — mohou se propojovat prakticky křížem krážem (např. peeringem).",
      "explanation": "Moderní Internet mezi autonomními systémy využívá neomezenou (obecnou) topologii, která umožňuje přímý peering i více alternativních páteřních cest bez omezení na původní stromovou strukturu.",
      "options": [
        "Stromová",
        "Kruhová",
        "Neomezená",
        "Sběrnicová"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-254",
      "origNum": "254",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na přímém doručování se podílí:",
      "type": "multi",
      "hint": "Když jsou dva počítače ve stejné lokální síti, potřebují ke komunikaci nějakého prostředníka na 3. vrstvě?",
      "explanation": "Při přímém doručování mají odesílatel i příjemce shodnou síťovou část IP adresy (jsou na stejné LAN), takže odesílatel zjistí MAC adresu cíle (např. přes ARP) a pošle rámec přímo příjemci bez účasti směrovače.",
      "options": [
        "Výchozí brána (směrovač)",
        "Odesílající počítač",
        "Směrovač v cílové síti",
        "Přijímající počítač, který je na stejné LAN jako odesílající počítač",
        "DNS server"
      ],
      "correct": [
        1,
        3
      ]
    },
    {
      "id": "q-265",
      "origNum": "265",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Propojení směrovaní mezi různými VLANy může být pomocí",
      "type": "multi",
      "hint": "Vzpomeň si na zařízení pracující na 3. vrstvě OSI, která umí směrovat mezi oddělenými virtuálními sítěmi.",
      "explanation": "Směrování mezi různými VLAN vyžaduje prvek 3. vrstvy: buď klasický směrovač (router), nebo L3 přepínač s aktivovaným směrováním (samostatně či napojený trunkem na L2 přepínače).",
      "options": [
        "Směrovače (routeru)",
        "Rozbočovače (hubu)",
        "L3 přepínače s aktivovaným směrováním",
        "L2 přepínače bez směrovacích funkcí",
        "L3 přepínače s aktivovaným směrováním nad L2 přepínači připojenými do TRUNKu",
        "Opakovače (repeateru)"
      ],
      "correct": [
        0,
        2,
        4
      ]
    },
    {
      "id": "q-318",
      "origNum": "318",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je model směrování (šedé obláčky s písmeny jako B C E O a modré obláčky s azbukou)",
      "type": "single",
      "hint": "Vybav si schéma ze slidu o 2úrovňové stromové struktuře s páteří a protokoly GGP/EGP z počátků sítě.",
      "explanation": "Schéma s centrální páteří (core gateways) a podřízenými sítěmi napojenými do stromové struktury znázorňuje model směrování v raném Internetu před zavedením moderních autonomních systémů a BGP.",
      "options": [
        "v moderním Internetu s protokolem BGP",
        "v raném Internetu",
        "v lokální síti s protokolem STP",
        "v mobilní síti UMTS"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-357",
      "origNum": "357",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké směrování je uvedeno na obrázku (slovo): (písemná odpověď)",
      "images": [
        "images/site_vypracovane_upraveno2019/image4.jpeg"
      ],
      "type": "input",
      "accepted": [
        "přímé"
      ],
      "displayAnswer": "přímé",
      "hint": "Zkontroluj na obrázku, jestli paket putuje jen uvnitř jediné IP sítě bez průchodu routerem.",
      "explanation": "Odesílatel a příjemce leží ve stejné IP síti, takže se o doručení postará přímo linková vrstva bez zapojení směrovače — jde o přímé směrování (doručování)."
    },
    {
      "id": "q-358",
      "origNum": "358",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké směrování je uvedeno na obrázku (slovo): (písemná odpověď)",
      "images": [
        "images/site_vypracovane_upraveno2019/image5.jpeg"
      ],
      "type": "input",
      "accepted": [
        "nepřímé"
      ],
      "displayAnswer": "nepřímé",
      "hint": "Sleduj cestu paketu na obrázku: musí opustit vlastní síť a přejít přes směrovač do jiné sítě?",
      "explanation": "Protože odesílatel a příjemce mají odlišnou síťovou část IP adresy, odesílatel předá paket směrovači jako mezistupni — jedná se tedy o nepřímé směrování."
    },
    {
      "id": "q-359",
      "origNum": "359",
      "subtopic": "Doplňková ze zkoušky",
      "question": "První položka v routovací tabulce je:",
      "type": "single",
      "options": [
        "agregovaná položka do CIDR bloku",
        "host-specific route",
        "default route",
        "neagregovaná položka"
      ],
      "correct": [
        1
      ],
      "hint": "Směrovací tabulka se řadí od nejdelšího prefixu (/32) dolů — jak se anglicky jmenuje cesta určená jen pro jeden konkrétní uzel?",
      "explanation": "Jako první se v tabulce vyhodnocuje nejkonkrétnější záznam s prefixem `/32`, tedy host-specific route směřující na jediný konkrétní uzel."
    },
    {
      "id": "q-360",
      "origNum": "360",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Druhá položka v routovací tabulce je:",
      "images": [
        "images/site_vypracovane_upraveno2019/image7.jpeg"
      ],
      "type": "single",
      "options": [
        "default route",
        "agregovaná položka do CIDR bloku",
        "neagregovaná položka",
        "host-specific route"
      ],
      "correct": [
        2
      ],
      "hint": "Pod /32 v ukázkové tabulce následuje klasická jednotlivá podsíť (/24), která ještě nebyla sloučena do většího CIDR bloku.",
      "explanation": "Druhá položka v ukázkové směrovací tabulce ze slidu 171 (např. `/24`) je neagregovaná položka pro konkrétní jednotlivou síť, než tabulka přejde k širším agregovaným blokům (`/22`) a výchozí cestě."
    },
    {
      "id": "q-361",
      "origNum": "361",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Poslední položka v routovací tabulce je:",
      "images": [
        "images/site_vypracovane_upraveno2019/image8.png"
      ],
      "type": "single",
      "options": [
        "host-specific route",
        "default route",
        "neagregovaná položka",
        "agregovaná položka do CIDR bloku"
      ],
      "correct": [
        1
      ],
      "hint": "Úplně na konci tabulky čeká záchranná síť `0.0.0.0/0` pro všechno, co nesedlo výš.",
      "explanation": "Poslední položkou v seřazené směrovací tabulce je vždy implicitní cesta (default route, `0.0.0.0/0`), která má nulovou délku prefixu a zachytí všechny pakety bez konkrétnější shody."
    },
    {
      "id": "q-363",
      "origNum": "363",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je model sítě?",
      "images": [
        "images/site_vypracovane_upraveno2019/image12.png",
        "images/site_vypracovane_upraveno2019/image13.png",
        "images/site_vypracovane_upraveno2019/image14.png",
        "images/site_vypracovane_upraveno2019/image15.png",
        "images/site_vypracovane_upraveno2019/image16.png",
        "images/site_vypracovane_upraveno2019/image17.png",
        "images/site_vypracovane_upraveno2019/image18.png",
        "images/site_vypracovane_upraveno2019/image19.png",
        "images/site_vypracovane_upraveno2019/image20.png",
        "images/site_vypracovane_upraveno2019/image21.png",
        "images/site_vypracovane_upraveno2019/image22.png",
        "images/site_vypracovane_upraveno2019/image23.png",
        "images/site_vypracovane_upraveno2019/image24.png",
        "images/site_vypracovane_upraveno2019/image25.png",
        "images/site_vypracovane_upraveno2019/image26.png"
      ],
      "type": "single",
      "options": [
        "S autonomními systémy",
        "Bez autonomních systémů",
        "S neatonomními systémy"
      ],
      "correct": [
        0
      ],
      "hint": "Když na schématu vidíš seskupené sítě rozdělené do samostatných oblastí (AS1, AS2…), jak se tento model nazývá?",
      "explanation": "Rozdělení rozsáhlé sítě do samostatně spravovaných oblastí, které navenek skrývají svou vnitřní topologii a inzerují jen dostupnost svých bloků, představuje model s autonomními systémy (AS)."
    },
    {
      "id": "q-364",
      "origNum": "364",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké směrování je uvedeno na obrázku (slovo): (písemná odpověď)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-2_1.jpg"
      ],
      "type": "input",
      "accepted": [
        "přímé"
      ],
      "displayAnswer": "přímé",
      "hint": "Podívej se na obrázek, zda oba komunikující uzly sdílí jednu IP síť a obejdou se bez routeru.",
      "explanation": "Komunikace probíhá mezi dvěma stanicemi v téže IP síti, takže odesílatel doručí rámec rovnou příjemci po linkové vrstvě — jde o přímé směrování."
    },
    {
      "id": "q-367",
      "origNum": "367",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je model: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_1.jpg",
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_2.jpg"
      ],
      "type": "single",
      "options": [
        "katenetu",
        "moderního internetu",
        "raného internetu",
        "autonomního systému"
      ],
      "correct": [
        0
      ],
      "hint": "Vzpomeň si na odborný pojem z úvodu kapitoly o koncepci Internetu pro „soustavu vzájemně propojených sítí oddělených směrovači“.",
      "explanation": "Katenet (catenet) je základní koncepční model Internetu, který jej popisuje jako soustavu samostatných IP sítí vzájemně propojených a oddělených směrovači."
    },
    {
      "id": "q-368",
      "origNum": "368",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na obrázku je schéma: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-6_4.jpg"
      ],
      "type": "single",
      "options": [
        "moderního internetu",
        "katenetu",
        "raného internetu",
        "lokální sítě LAN"
      ],
      "correct": [
        0
      ],
      "hint": "Schéma s více alternativními páteřními sítěmi, uzly NAP a přímým peeringem mezi AS — jde o minulost, nebo současnost?",
      "explanation": "Schéma znázorňuje strukturu moderního Internetu s více vzájemně alternativními páteřními sítěmi, body NAP a možností přímého peeringu mezi autonomními systémy."
    },
    {
      "id": "q-376",
      "origNum": "376",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Propojení označené modrou šipkou se jmenuje: (1)",
      "images": [
        "images/zkouskaPocitacoveSite_otazky/zkouska_with_imgs-10_1.jpg"
      ],
      "type": "single",
      "options": [
        "rooming",
        "handover",
        "piercing",
        "peering"
      ],
      "correct": [
        3
      ],
      "hint": "Jak se říká přímému propojení dvou autonomních systémů (např. přes NIX), aby provoz nemusel zbytečně přes nadřazenou páteř?",
      "explanation": "Přímé propojení dvou autonomních systémů, které obchází tranzit přes nadřazené páteřní sítě (NAP), se označuje jako peering."
    },
    {
      "id": "q-385",
      "origNum": "385",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké doručování je uvedeno na obrázku (1 slovo)?",
      "images": [
        "images/PPS_vzorove_otazky1/uloha_24.jpg"
      ],
      "type": "input",
      "accepted": [
        "nepřímé"
      ],
      "displayAnswer": "nepřímé",
      "hint": "Sleduj na obrázku, jestli datagram cestuje v rámci jedné LAN, nebo musí projít přes směrovač do cizí sítě.",
      "explanation": "Odesílatel porovnáním masek zjistí, že příjemce je v jiné IP síti, a proto paket předá zvolenému směrovači — jedná se o nepřímé doručování."
    }
  ],
  "routing-proto": [
    {
      "id": "q-170",
      "origNum": "170",
      "subtopic": "37. RIP",
      "question": "Které protokoly pracují na bázi algoritmu Vector-distance: (+)",
      "type": "multi",
      "options": [
        "BGP",
        "OSPF",
        "RIP a IGRP",
        "RIP2"
      ],
      "correct": [
        2,
        3
      ],
      "hint": "Hledej starší směrovací protokoly, kde si sousedé posílají celé směrovací tabulky s „vzdáleností“ k cílům (ne OSPF ani BGP).",
      "explanation": "Na principu distance-vector (Bellman-Fordův algoritmus) pracují protokoly RIP, RIP2 a Cisco IGRP, které si mezi přímými sousedy periodicky vyměňují vektory vzdáleností k cílovým sítím."
    },
    {
      "id": "q-171",
      "origNum": "171",
      "subtopic": "37. RIP",
      "question": "U protokolu RIP se jako metrika používá: (+)",
      "type": "multi",
      "options": [
        "zpoždění na cestě",
        "okamžité zatížení cesty",
        "MTU na cestě",
        "spolehlivost cesty",
        "maximální rychlost cesty",
        "počet přeskoků v cestě"
      ],
      "correct": [
        5
      ],
      "hint": "RIP vůbec nezajímá rychlost ani zatížení linky — umí jen obyčejně počítat, kolika routery paket projde.",
      "explanation": "Protokol RIP používá jako jedinou metriku počet přeskoků (hop count) k cílové síti, aniž by zohledňoval šířku pásma nebo zpoždění jednotlivých linek."
    },
    {
      "id": "q-172",
      "origNum": "172",
      "subtopic": "37. RIP",
      "question": "Aktualizace směrovacích tabulek u protokolu RIP se standardně provádí každých: (1)",
      "type": "single",
      "options": [
        "180 sekund",
        "120 sekund",
        "30 sekund",
        "90 sekund"
      ],
      "correct": [
        2
      ],
      "hint": "Je to přesně půl minuty — docela častý interval, který v síti vytváří znatelnou režii.",
      "explanation": "RIP standardně rozesílá kompletní aktualizace své směrovací tabulky přímým sousedům každých 30 sekund (pokud update nepřijde do 180 s, označí cestu za nedostupnou)."
    },
    {
      "id": "q-173",
      "origNum": "173",
      "subtopic": "37. RIP",
      "question": "Maximální počet realizovatelných přeskoků (metrika) u směrovacího protokolu RIP je (číslo)",
      "type": "input",
      "accepted": [
        "15"
      ],
      "displayAnswer": "15",
      "hint": "Šestnáctka už v RIPu znamená „nekonečno“ (nedostupnou síť) — jaké je tedy nejvyšší ještě platné číslo?",
      "explanation": "Maximální platná metrika (počet přeskoků) u RIP je 15; hodnota 16 slouží k označení nekonečna, tedy nedostupné sítě, což omezuje RIP jen na malé až střední sítě."
    },
    {
      "id": "q-174",
      "origNum": "174",
      "subtopic": "37. RIP",
      "question": "U protokolu RIP",
      "type": "single",
      "hint": "Představ si „tichou poštu“: router nezná mapu celé sítě, jen slyší od bezprostředních sousedů jejich kompletní tabulky.",
      "explanation": "U protokolu RIP (distance-vector) si pouze přímo sousedící směrovače periodicky předávají celé své směrovací tabulky obsahující vzdálenostní vektory, takže žádný router nemá přehled o celé topologii sítě.",
      "options": [
        "Každý směrovač zná kompletní topologii celé sítě a počítá nejkratší cesty Dijkstrovým algoritmem",
        "Jen sousední směrovače si předávají celé své směrovací tabulky (obsahující \"vzdálenostní vektory\")",
        "Směrovací tabulky se aktualizují pouze ručně administrátorem",
        "Směrovače si vyměňují informace pouze při změně stavu linky v rámci jedné oblasti Area 0"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-175",
      "origNum": "175",
      "subtopic": "38. OSPF",
      "question": "U protokolu OSPF: (1)",
      "type": "single",
      "options": [
        "jen sousední směrovače si předávají celé své směrovací tabulky (obsahující „vzdálenostní vektory“)",
        "jen sousední směrovače si předávají údaje o průchodnosti cest k sousedům",
        "všechny směrovače si navzájem předávají celé své směrovací tabulky (obsahující „vzdálenostní vektory“)",
        "všechny směrovače navzájem si předávají jen údaje o průchodnosti cest k sousedům"
      ],
      "correct": [
        3
      ],
      "hint": "Na rozdíl od RIPu neposílá OSPF celé tabulky jen sousedům, ale sdílí stav jednotlivých linek po celé oblasti.",
      "explanation": "OSPF pracuje na principu link-state: směrovače si vzájemně rozesílají pouze informace o stavu a průchodnosti (ceně) linek ke svým sousedům, ze kterých si pak každý sám sestaví mapu sítě a spočítá nejkratší cesty."
    },
    {
      "id": "q-176",
      "origNum": "176",
      "subtopic": "38. OSPF",
      "question": "OSPF protokol můžeme charakterizovat takto:",
      "type": "multi",
      "options": [
        "aktualizace se posílají jen k přímým sousedům",
        "výpočet cest je distribuovaný – každý počítá kousek",
        "maximální metrika je 15 přeskoků",
        "každý uzel sestavuje \"link state paket\", ve kterém uvede údaje o dostupnosti svých sousedů",
        "\"link state paket\" je rozesílán všem uzlům v síti/soustavě sítí",
        "každý uzel testuje dostupnost svých sousedů"
      ],
      "correct": [
        3,
        4,
        5
      ],
      "hint": "Rozlož si fungování link-state protokolu do tří kroků: otestovat sousedy → sepsat o nich balíček → rozeslat ho všem.",
      "explanation": "V OSPF každý směrovač nejprve ověřuje dostupnost sousedů (Hello pakety), poté sestavuje link-state pakety s údaji o jejich dostupnosti a ceně linek a nakonec je záplavově šíří všem uzlům v síti/oblasti."
    },
    {
      "id": "q-177",
      "origNum": "177",
      "subtopic": "38. OSPF",
      "question": "Které protokoly pracují na bázi algoritmu Link-state: (+)",
      "type": "multi",
      "options": [
        "OSPF",
        "BGP",
        "RIP2",
        "RIP"
      ],
      "correct": [
        0
      ],
      "hint": "Hledej otevřený IGP protokol, který využívá Dijkstrův algoritmus a má v názvu „Shortest Path First“.",
      "explanation": "Protokol OSPF (Open Shortest Path First) je hlavním představitelem link-state protokolů — každý router si z přijatých informací o linkách vytvoří shodnou topologickou databázi a Dijkstrovým algoritmem určí nejkratší cesty."
    },
    {
      "id": "q-178",
      "origNum": "178",
      "subtopic": "40. BGP",
      "question": "Které protokoly pracují na bázi algoritmu Vector-Path",
      "type": "single",
      "options": [
        "RIP",
        "OSPF",
        "BGP",
        "RIP2"
      ],
      "correct": [
        2
      ],
      "hint": "Hledej hraniční protokol spojující autonomní systémy v Internetu, který si pamatuje celou posloupnost prošlých AS.",
      "explanation": "BGP (Border Gateway Protocol) pracuje na principu path-vector: ke každé cestě přikládá seznam čísel autonomních systémů (AS PATH), kterými trasa prochází, což spolehlivě brání vzniku směrovacích smyček."
    },
    {
      "id": "q-221",
      "origNum": "221",
      "subtopic": "Doplňková ze zkoušky",
      "question": "RIP protokol můžeme charakterizovat takto:",
      "type": "multi",
      "options": [
        "podporuje load balancing",
        "alternativní cesty nejsou uvažovány (cesty se stejným ohodnocením jsou ignorovány)",
        "update obsahují údaje o dostupnosti ostatních uzlů z daného uzlu",
        "umožňuje rozdělení sítě na měnší „areas“, které jsou analogické autonomním systému",
        "každý je závislý na ostatních, chyba jednoho ovlivnuje druhé",
        "aktualizace se posílají jen k přímým sousedům",
        "každý počítá „za sebe“ chybou ovlivni jen sebe sama",
        "umožnuje definovat různé cesty pro různé druhy provozu",
        "aktualizace (updaty) se vysílají každých 30 sekund"
      ],
      "correct": [
        1,
        2,
        4,
        5,
        8
      ],
      "hint": "Vzpomeň si na typické vlastnosti i slabiny RIPu: 30s interval, posílání jen sousedům, žádný load-balancing stejných cest a šíření chyb.",
      "explanation": "RIP rozesílá každých 30 s přímým sousedům přehled dostupnosti ostatních uzlů, ignoruje alternativní cesty se stejnou metrikou (kvůli prevenci oscilací) a kvůli distribuovanému výpočtu je každý router závislý na správnosti údajů od ostatních."
    },
    {
      "id": "q-271",
      "origNum": "271",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Můžou spolu v jednom AS být RIP a RIP2",
      "type": "single",
      "hint": "Vzpomeň si na zpětnou kompatibilitu — kam RIPv2 schovává svá nová data (masku, next hop) ve zprávě?",
      "explanation": "RIPv2 byl navržen se zpětnou kompatibilitou a svá rozšířená data ukládá do dříve nevyužitých polí zpráv RIPv1, takže oba protokoly mohou v jednom autonomním systému bez problémů koexistovat.",
      "options": [
        "Ano",
        "Ne"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-321",
      "origNum": "321",
      "subtopic": "Doplňková ze zkoušky",
      "question": "OSPF nevyžaduje, aby Area 0 byla páteřní oblastí:",
      "type": "single",
      "hint": "Pozor na zápor v otázce a na rozdíl mezi OSPF a IS-IS — který z nich tvoří hvězdici kolem páteřní oblasti 0?",
      "explanation": "Na rozdíl od IS-IS protokol OSPF striktně vyžaduje existenci páteřní oblasti Area 0 (backbone), na kterou jsou napojeny všechny ostatní oblasti a přes kterou proudí mezioblastní provoz.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-322",
      "origNum": "322",
      "subtopic": "Doplňková ze zkoušky",
      "question": "S kterým směrovacím protokolem má protokol IS-IS nejvíce společných vlastností?",
      "type": "single",
      "options": [
        "RIP",
        "BGP",
        "OSPF",
        "IGRP"
      ],
      "correct": [
        2
      ],
      "hint": "Oba jsou to moderní link-state IGP protokoly postavené na Dijkstrově algoritmu.",
      "explanation": "IS-IS sdílí nejvíce společných vlastností s protokolem OSPF — oba jsou link-state protokoly pro směrování uvnitř AS využívající Dijkstrův algoritmus a topologickou databázi (liší se hlavně vrstvou přenosu a strukturou oblastí)."
    }
  ],
  "umts-wimax-isdn": [
    {
      "id": "q-179",
      "origNum": "179",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Kterou duplexní metodu používá T-Mobile u sítě UMTS: (1)",
      "type": "single",
      "options": [
        "TDD",
        "FDD",
        "MDD",
        "LDD"
      ],
      "correct": [
        0
      ],
      "hint": "Rozhoduj mezi frekvenčním a časovým dělením duplexu — T-Mobile v ČR u UMTS nasadil právě tu časovou variantu.",
      "explanation": "T-Mobile v ČR provozoval síť UMTS s časovým duplexem TDD (Time Division Duplex), kde uplink a downlink sdílejí stejné frekvenční pásmo a střídají se v časových slotech."
    },
    {
      "id": "q-180",
      "origNum": "180",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jaká je řadově maximální teoretická přenosová rychlost u DL u nejrychlejší UMTS verze v MB/s",
      "type": "single",
      "options": [
        "Tisíce",
        "Desítky",
        "Jednotky",
        "Stovky"
      ],
      "correct": [
        3
      ],
      "hint": "Vzpomeň si na nejnovější evoluci 3G (HSPA+ s MIMO a spojováním nosných) — v řádech rychlosti už šlape na paty 4G.",
      "explanation": "Pokročilé verze UMTS (HSPA+ Release 10/11 s agregací nosných a MIMO) dosahují teoreticky až stovek Mb/s (až kolem 168–336 Mb/s). V zadání je sice překlep „MB/s“ místo „Mb/s“, ale řádově jde o stovky."
    },
    {
      "id": "q-181",
      "origNum": "181",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Které multiplexy využívá síť UMTS:",
      "type": "multi",
      "options": [
        "WDM",
        "FDM",
        "CDM",
        "TDM"
      ],
      "correct": [
        1,
        2
      ],
      "hint": "Uživatelé v UMTS se rozlišují pomocí kódů a zároveň se spektrum dělí na samostatné 5MHz kmitočtové kanály.",
      "explanation": "UMTS kombinuje frekvenční multiplex (FDM – rozdělení spektra na 5MHz nosné a párové FDD pásmo) s kódovým multiplexem (CDM – rozlišení uživatelů pomocí rozprostíracích kódů v WCDMA), na rozdíl od GSM nepoužívá TDMA."
    },
    {
      "id": "q-182",
      "origNum": "182",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jak se jmenuje (zkratkou) odpovídající blok mobilní sítě GSM BTS u mobilní sítě UMTS",
      "type": "input",
      "accepted": [
        "Node B"
      ],
      "displayAnswer": "Node B",
      "hint": "V UMTS se základové stanici říká jednoduše „uzel“ plus druhé písmeno abecedy.",
      "explanation": "V architektuře UTRAN plní úlohu rádiového vysílače a přijímače (obdoby GSM BTS) základová stanice zvaná Node B. Řídí ji nadřazená jednotka RNC."
    },
    {
      "id": "q-183",
      "origNum": "183",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jak se jmenuje (zkratkou) radiová přístupová síť u mobilní sítě UMTS",
      "type": "input",
      "accepted": [
        "UTRAN"
      ],
      "displayAnswer": "UTRAN",
      "hint": "Zkratka vznikne spojením „UMTS Terrestrial“ a klasického označení rádiové přístupové sítě (RAN).",
      "explanation": "UTRAN (UMTS Terrestrial Radio Access Network) je celá pozemní rádiová přístupová síť UMTS, která sdružuje základové stanice Node B a jejich řídicí jednotky RNC."
    },
    {
      "id": "q-184",
      "origNum": "184",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jak se jmenuje řídicí stanice základových stanic v síti UMTS",
      "type": "single",
      "hint": "Hledej třípísmennou anglickou zkratku pro „Radio Network Controller“ — obdobu GSM BSC.",
      "explanation": "RNC (Radio Network Controller) spravuje přidělování rádiových zdrojů, řízení výkonu a handover mezi více stanicemi Node B, čímž v UMTS nahrazuje kontrolér BSC ze sítí GSM.",
      "options": [
        "BSC",
        "RNC",
        "MSC",
        "Node B"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-185",
      "origNum": "185",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jakou přístupovou metodu používá mobilní síť 3. generace",
      "type": "single",
      "hint": "Je to širokopásmová („Wideband“) varianta kódového vícenásobného přístupu.",
      "explanation": "Sítě 3. generace (UMTS) používají přístupovou metodu WCDMA (Wideband Code Division Multiple Access), která rozprostírá signál do širokého 5MHz kanálu a rozlišuje uživatele unikátními kódy.",
      "options": [
        "TDMA",
        "OFDMA",
        "WCDMA",
        "CSMA/CA"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-186",
      "origNum": "186",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jaký je maximální dosah základové stanice NodeB u sítě UMTS v km (číslo)",
      "type": "input",
      "accepted": [
        "30"
      ],
      "displayAnswer": "30",
      "hint": "Dosah je o kousek kratší než klasických 35 km u GSM — kulaté číslo v desítkách kilometrů.",
      "explanation": "Maximální dosah jedné základové stanice Node B v optimálních podmínkách otevřeného prostoru dosahuje zhruba 30 km, v praxi se ale buňky kvůli zátěži a efektu „dýchání buňky“ dělají menší."
    },
    {
      "id": "q-187",
      "origNum": "187",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Kolikrát je větší šířka jednoho RK u sítě UMTS ve srovnání se sítí GSM",
      "type": "single",
      "hint": "Vyděl šířku kanálu UMTS (5 MHz) šířkou jednoho kanálu GSM (200 kHz = 0,2 MHz).",
      "explanation": "Jeden rádiový kanál GSM má šířku 200 kHz (0,2 MHz), zatímco kanál UMTS má 5 MHz. Poměr 5 / 0,2 vychází přesně 25×.",
      "options": [
        "5",
        "10",
        "25",
        "50"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-188",
      "origNum": "188",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Která část sítě GSM musí být zcela nahrazena při implementaci sítě UMTS do stávající sítě GSM",
      "type": "single",
      "hint": "Jádro sítě (NSS/GPRS) lze z velké části zachovat a upgradovat, ale celou rádiovou část GSM musíš vyměnit.",
      "explanation": "Při přechodu z GSM na UMTS se původní rádiový subsystém BSS (BTS + BSC) zcela nahrazuje novou sítí UTRAN (Node B + RNC), protože WCDMA používá zcela jinou rádiovou vrstvu.",
      "options": [
        "NSS",
        "OSS",
        "BSS",
        "GGSN"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-189",
      "origNum": "189",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Které metody WCDMA používá mobilní síť UMTS",
      "type": "multi",
      "hint": "Vzpomeň si na oba způsoby, jak v bezdrátové komunikaci oddělit vysílání a příjem — frekvencí i časem.",
      "explanation": "WCDMA ve standardu UMTS definuje oba duplexní režimy: FDD (párové pásmo, odlišné frekvence pro UL a DL) i TDD (nepárové pásmo, střídání vysílání a příjmu v čase).",
      "options": [
        "FDMA",
        "FDD",
        "OFDMA",
        "TDD",
        "TDMA"
      ],
      "correct": [
        1,
        3
      ]
    },
    {
      "id": "q-190",
      "origNum": "190",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Maximální rychlost pohybu terminálu při používání UMTS v km/h je",
      "type": "single",
      "hint": "Představ si rychlost jízdy po dálnici v nižší testové hranici pro stabilní datový přenos.",
      "explanation": "Dopplerův posuv při vyšších rychlostech zhoršuje příjem WCDMA signálu; tato otázka cílí na konzervativní limit 120 km/h pro spolehlivý provoz. Poznámka: v jiných testových podkladech se uvádí také 220 nebo 250 km/h (viz otázka 286).",
      "options": [
        "60",
        "120",
        "350",
        "500"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-191",
      "origNum": "191",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Na jakém principu pracuje metoda FDD (WCDMA)",
      "type": "single",
      "hint": "Písmeno „F“ v názvu metody znamená Frequency — zamysli se, co to znamená pro uplink a downlink.",
      "explanation": "FDD (Frequency Division Duplex) odděluje směr vysílání (uplink) a příjmu (downlink) do dvou samostatných kmitočtových pásem (tzv. párové spektrum), takže oba směry běží současně bez vzájemného rušení.",
      "options": [
        "Střídavě vysílání a příjem na stejné frekvenci v nepárovém pásmu",
        "Vysílání a příjem na odlišných frekvencích, párové pásmo",
        "Přidělování časových slotů jednotlivým uživatelům na jediné nosné",
        "Frekvenční přeskakování mezi 200kHz kanály podle klíče SIM"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-192",
      "origNum": "192",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Především k jakému účelu byla vyvinuta síť UMTS",
      "type": "single",
      "hint": "2G (GSM) bylo primárně na hlas a SMS; co lidem na přelomu tisíciletí nejvíc chybělo?",
      "explanation": "Hlavním důvodem vývoje 3G/UMTS byla potřeba výrazně rychlejších mobilních datových přenosů (multimédia, videohovory, mobilní internet), na které už GSM ani GPRS/EDGE kapacitně nestačily.",
      "options": [
        "Výhradně k přenosu analogového hlasu",
        "K náhradě lokálních ethernetových sítí v budovách",
        "K rychlým datovým přenosům",
        "K jednosměrnému televiznímu vysílání"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-193",
      "origNum": "193",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Kteří operátoři podporují UMTS sítě",
      "type": "multi",
      "options": [
        "O2",
        "Vodafone",
        "T-Mobile",
        "Nordic (dříve U:fon)"
      ],
      "correct": [
        0,
        1,
        2
      ],
      "hint": "Vzpomeň si na velkou trojku českých mobilních operátorů — měli UMTS všichni?",
      "explanation": "Všichni tři hlavní čeští síťoví operátoři — O2, Vodafone i T-Mobile — získali licence na pásmo 2100 MHz a postupně v ČR provozovali 3G (UMTS) sítě."
    },
    {
      "id": "q-194",
      "origNum": "194",
      "subtopic": "DOPLNEK: UMTS",
      "question": "UMTS je síť generace:",
      "type": "single",
      "hint": "GSM bylo 2G, LTE je 4G — kam přesně zapadá UMTS?",
      "explanation": "UMTS (Universal Mobile Telecommunications System) je hlavní evropský standard 3. generace (3G) mobilních sítí, který navázal na 2G GSM.",
      "options": [
        "2",
        "3",
        "4",
        "5"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-195",
      "origNum": "195",
      "subtopic": "DOPLNEK: UMTS",
      "question": "Jaká je šířka jednoho RK v MHz u sítě UMTS?",
      "type": "single",
      "hint": "Je to 25× více než 200 kHz u GSM — jednociferné číslo v MHz.",
      "explanation": "Širokopásmový signál WCDMA v síti UMTS využívá rádiový kanál o šířce 5 MHz, což umožňuje vysokou přenosovou kapacitu a sdílení kanálu mnoha uživateli pomocí kódů.",
      "options": [
        "0,2",
        "1,25",
        "5",
        "20"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-196",
      "origNum": "196",
      "subtopic": "DOPLNEK: WiMax",
      "question": "V jakém pásmu se používá WiMax v ČR?",
      "type": "single",
      "options": [
        "Licencovaném (3,5 GHz)",
        "Ani v jednom z vyjmenovaných",
        "bezlicenčním"
      ],
      "correct": [
        0
      ],
      "hint": "V ČR nešlo o volné Wi-Fi pásmo 2,4 ani 5 GHz, ale o placené pásmo kolem tří a půl gigahertzu.",
      "explanation": "V České republice přidělil ČTÚ pro sítě WiMax licencované kmitočtové pásmo 3,5 GHz, což operátorům zaručovalo ochranu před rušením z volných pásem."
    },
    {
      "id": "q-197",
      "origNum": "197",
      "subtopic": "DOPLNEK: WiMax",
      "question": "Které doporučení IEEE popisuje síť WiMax",
      "type": "single",
      "options": [
        "802.16",
        "802.11",
        "802.6",
        "802.9",
        "802.3"
      ],
      "correct": [
        0
      ],
      "hint": "Wi-Fi je 802.11, Bluetooth/WPAN 802.15 — WiMax má hned následující číslo v řadě 802.x.",
      "explanation": "Standard IEEE 802.16 definuje bezdrátové metropolitní sítě (WMAN), jejichž komerční a certifikovanou podobou je právě technologie WiMax."
    },
    {
      "id": "q-198",
      "origNum": "198",
      "subtopic": "DOPLNEK: WiMax",
      "question": "Jaký je maximální dosah přístupového bodu u sítě WiMax v otevřeném terénu v km (celé číslo bez znaménka): (písemná odpověď)",
      "type": "input",
      "accepted": [
        "50"
      ],
      "displayAnswer": "50",
      "hint": "WiMax se proslavil velkým dosahem v desítkách kilometrů — půl stovky na přímou viditelnost.",
      "explanation": "Při přímé viditelnosti (LoS) a použití směrových antén v otevřeném terénu dosahuje základová stanice WiMax teoreticky až 50 km, proto se hodil pro pokrývání venkova."
    },
    {
      "id": "q-199",
      "origNum": "199",
      "subtopic": "DOPLNEK: WiMax",
      "question": "Do jaké maximální rychlosti mobilního zařízení je navržena síť WiMax v km/hod (číslo):",
      "type": "input",
      "accepted": [
        "150"
      ],
      "displayAnswer": "150",
      "hint": "Mobilní WiMax (802.16e) zvládá rychlost srovnatelnou s rychlým autem na dálnici — zhruba mezi 120 a 160 km/h.",
      "explanation": "Mobilní varianta WiMax (IEEE 802.16e) je navržena tak, aby udržela spojení a zvládla přepínání mezi buňkami až do rychlosti pohybu kolem 150 km/h."
    },
    {
      "id": "q-200",
      "origNum": "200",
      "subtopic": "DOPLNEK: WiMax",
      "question": "Jaká je maximální šířka RK u sítě WiMax v MHz (číslo)",
      "type": "input",
      "accepted": [
        "20"
      ],
      "displayAnswer": "20",
      "hint": "Stejná šířka kanálu jako u klasického Wi-Fi (802.11g/n) — dvě desítky MHz.",
      "explanation": "WiMax podporuje proměnlivou šířku rádiového kanálu (např. 1,25 až 20 MHz), přičemž maximum jednoho kanálu je 20 MHz pro dosažení nejvyšší propustnosti."
    },
    {
      "id": "q-201",
      "origNum": "201",
      "subtopic": "DOPLNEK: WiMax",
      "question": "Jaký je maximální dosah přístupového bodu u sítě WiMax v husté zástavbě v km, zadejte střed intervalu (číslo)",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "V husté městské zástavbě dosah prudce klesá na jednotky kilometrů (interval zhruba 3–5 km).",
      "explanation": "V husté zástavbě bez přímé viditelnosti (NLoS) tlumí signál budovy a překážky, takže se reálný dosah WiMaxu pohybuje kolem 3–5 km (střed intervalu 4 km)."
    },
    {
      "id": "q-202",
      "origNum": "202",
      "subtopic": "DOPLNEK: WiMax",
      "question": "Všechny verze WiMax vyžadují přímou viditelnost mezi mobilním zařízením a základovou stanicí",
      "type": "single",
      "hint": "První verze (10–66 GHz) přímou viditelnost potřebovaly, ale pozdější 802.16a/d/e v nižších pásmech už pracovaly s odrazy.",
      "explanation": "Pouze původní verze WiMaxu pro vysoká pásma (10–66 GHz) vyžadovala přímou viditelnost (LoS); novější verze pro pásma 2–11 GHz (např. 802.16d/e) využívají OFDM a fungují i bez přímé viditelnosti (NLoS).",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-203",
      "origNum": "203",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Je možné u ISDN připojení v témže okamžiku na rozdíl od Dial-up:",
      "type": "single",
      "options": [
        "přenášet data do Internetu a zároveň telefonovat",
        "pouze telefonovat",
        "ISDN připojení je určeno pouze pro přenos dat, není možné přes něj vést hovory",
        "ISDN připojení je určeno pouze pro přenos hovorů, není možné přes něj přenášet data",
        "pouze přenášet data do Internetu"
      ],
      "correct": [
        0
      ],
      "hint": "ISDN má dva nezávislé přenosové B-kanály, na rozdíl od jediné analogové linky u Dial-up.",
      "explanation": "Protože základní ISDN linka (BRA) poskytuje dva samostatné 64kb/s B-kanály, může jeden kanál přenášet internetová data a druhý souběžně sloužit k telefonování."
    },
    {
      "id": "q-204",
      "origNum": "204",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Které připojení do Internetu je tarifikováno impulsy.",
      "type": "single",
      "options": [
        "UTMS",
        "CATV",
        "GSM GPRS/EDGE",
        "ISDN",
        "LTE",
        "DSL"
      ],
      "correct": [
        3
      ],
      "hint": "Vybav si starší vytáčená digitální připojení přes telefonní síť, kde se platilo za dobu spojení.",
      "explanation": "ISDN funguje jako komutované (vytáčené) spojení v telefonní síti, takže se u něj účtoval čas připojení pomocí telefonních impulsů. Poznámka: v jiném zadání testu se jako správná odpověď uvádí také Dial-up."
    },
    {
      "id": "q-205",
      "origNum": "205",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Připojení počítače pomocí pevné linky a analogového modemu se jmenuje: (1)",
      "type": "single",
      "options": [
        "ATM",
        "ADSL",
        "Dial-up",
        "ISDN"
      ],
      "correct": [
        2
      ],
      "hint": "Anglický název pro „vytáčené“ připojení, u kterého modem pískal do klasické telefonní linky.",
      "explanation": "Dial-up je vytáčené připojení přes běžnou analogovou telefonní linku (PSTN), kde analogový modem převádí digitální data počítače na zvukové signály v hlasovém pásmu."
    },
    {
      "id": "q-206",
      "origNum": "206",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Jakou rychlost má B kanál u ISDN: (1)",
      "type": "single",
      "options": [
        "384",
        "1536",
        "64",
        "16",
        "1920"
      ],
      "correct": [
        2
      ],
      "hint": "Vzpomeň si na rychlost jednoho PCM hlasového kanálu (8 kHz × 8 bitů) — klasická mocnina dvojky v kb/s.",
      "explanation": "Jeden nosný (Bearer) B-kanál v ISDN odpovídá standardnímu digitálnímu PCM telefonnímu kanálu (8000 vzorků/s × 8 bitů), takže má rychlost přesně 64 kb/s."
    },
    {
      "id": "q-207",
      "origNum": "207",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "ISDN BRA přípojka má tyto kanály: (1)",
      "type": "single",
      "options": [
        "5xH0 a 1D",
        "2xB a 1D",
        "1xH12 a 1D",
        "30xB a 1D"
      ],
      "correct": [
        1
      ],
      "hint": "Základní přípojka pro domácnosti (BRA/BRI) má dva datové/hlasové kanály a jeden signalizační.",
      "explanation": "Přípojka ISDN BRA (Basic Rate Access) poskytuje dva nosné B-kanály (2 × 64 kb/s) pro hlas či data a jeden řídicí D-kanál (16 kb/s) pro signalizaci."
    },
    {
      "id": "q-208",
      "origNum": "208",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Na S/T sběrnici u ISDN je možné přímo připojit: (+)",
      "type": "multi",
      "options": [
        "ISDN modem",
        "ISDN telefon",
        "analogový telefon",
        "PC"
      ],
      "correct": [
        0,
        1
      ],
      "hint": "Sběrnice S/T je čistě digitální — analogový telefon by potřeboval převodník (a/b adaptér), ale digitální zařízení jdou napřímo.",
      "explanation": "Na čtyřdrátovou digitální sběrnici S/T za ukončovací jednotkou NT1 lze přímo připojit pouze nativní ISDN koncová zařízení (TE1), tedy ISDN telefon nebo ISDN modem (až 8 zařízení)."
    },
    {
      "id": "q-209",
      "origNum": "209",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Připojení počítače pomocí pevné linky využívající S/T sběrnici se jmenuje:",
      "type": "single",
      "options": [
        "ATM",
        "ADSL",
        "ISDN",
        "Dial-up"
      ],
      "correct": [
        2
      ],
      "hint": "Sběrnice S/T je typickým rozhraním za síťovým ukončením NT1 u digitální telefonní linky.",
      "explanation": "ISDN (Integrated Services Digital Network) využívá za ukončovacím zařízením NT1 vnitřní čtyřdrátovou sběrnici S/T, na kterou se připojují digitální telefony a modemy."
    },
    {
      "id": "q-210",
      "origNum": "210",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Jaká je maximální přenosová rychlost Dial-up pro DL v kb/s (celé číslo bez znaménka)",
      "type": "input",
      "accepted": [
        "56"
      ],
      "displayAnswer": "56",
      "hint": "Legendární číslo na krabicích posledních analogových modemů (standard V.90 / V.92) v kb/s.",
      "explanation": "Maximální teoretická rychlost stahování u Dial-up (standardy V.90/V.92) je 56 kb/s — blíží se limitu 64kb/s digitální ústředny sníženému o režii a omezení analogové místní smyčky."
    },
    {
      "id": "q-211",
      "origNum": "211",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "Jaké rychlosti v kb/s má D kanál u ISDN",
      "type": "multi",
      "hint": "D-kanál má jinou rychlost u malé přípojky BRA a jinou (shodnou s B-kanálem) u velké firemní přípojky PRA.",
      "explanation": "Signalizační D-kanál má u základní přípojky BRA rychlost 16 kb/s, zatímco u primární přípojky PRA (PRI) má rychlost 64 kb/s, aby zvládl signalizaci pro všech 30 B-kanálů.",
      "options": [
        "16",
        "32",
        "64",
        "128",
        "256"
      ],
      "correct": [
        0,
        2
      ]
    },
    {
      "id": "q-212",
      "origNum": "212",
      "subtopic": "DOPLNEK: Dial-up a ISDN",
      "question": "ISDN (Integrated Services Digital Network) PRI (PRA) přípojka má tyto kanály:",
      "type": "single",
      "hint": "Evropská primární přípojka (E1) má třicet přenosových kanálů a jeden společný signalizační.",
      "explanation": "Evropská primární přípojka ISDN PRI/PRA vychází z 2Mb/s rámce E1 a obsahuje 30 nosných B-kanálů (po 64 kb/s) plus 1 signalizační D-kanál (64 kb/s).",
      "options": [
        "2xB a 1D",
        "15xB a 1D",
        "30xB a 1D",
        "64xB a 2D"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-225",
      "origNum": "225",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Je možné u analogové telefonní linky v témže okamžiku provozovat následující druhy provozu v různých časových úsecích: (+)",
      "type": "multi",
      "options": [
        "linka slouží jen pro přenos dat, analogový telefon není možné připojit",
        "pouze přenášet data do Internetu",
        "přenášet data do Internetu a zároveň telefonovat",
        "pouze telefonovat"
      ],
      "correct": [
        1,
        3
      ],
      "hint": "Analogová linka má jen jeden jediný kanál, takže v jednu chvíli musíš zvolit jen jednu činnost.",
      "explanation": "Běžná analogová telefonní linka (PSTN) nabízí pouze jedno hlasové pásmo, takže v daný okamžik můžeš buď jen telefonovat, nebo jen přenášet data přes Dial-up modem — nikoli obojí najednou."
    },
    {
      "id": "q-226",
      "origNum": "226",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké typy běžně používaných Dial-up modemů pro PC znáte: (+)",
      "type": "multi",
      "options": [
        "interní PCI",
        "interní AMR",
        "externí COM",
        "externí IEEE 1394",
        "PCMCIA",
        "externí USB",
        "interní AGP"
      ],
      "correct": [
        0,
        2,
        4,
        5
      ],
      "hint": "Vzpomeň si na všechny běžné sběrnice a porty starších PC i notebooků (slot v desce, sériový port, karta do notebooku i modernější konektor).",
      "explanation": "Dial-up modemy se vyráběly jako interní PCI karty do desktopu, externí modemy do sériového portu COM i do USB a jako PCMCIA karty do notebooků. Poznámka: v některých podkladech bývá externí USB uváděno s poznámkou, že je také zaškrtnuto."
    },
    {
      "id": "q-240",
      "origNum": "240",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální přenosová rychlost HSDPA pro DL řádově v Mb/s",
      "type": "single",
      "hint": "HSDPA (3.5G) výrazně zrychlilo základní UMTS (384 kb/s) — běžně nabízelo 7,2 nebo 14,4 Mb/s.",
      "explanation": "HSDPA (High-Speed Downlink Packet Access) přineslo adaptivní modulaci (16-QAM) a rychlé plánování, čímž zvedlo teoretický downlink až na 14,4 Mb/s (tedy řádově desítky Mb/s).",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-241",
      "origNum": "241",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální rychlost pro DL u CDMA Revize A řádově v Mb/s",
      "type": "single",
      "hint": "CDMA2000 EV-DO Rev. A dosahovalo maxima kolem 3,1 Mb/s — jaký je to řád?",
      "explanation": "CDMA2000 EV-DO Revize A má maximální teoretickou rychlost stahování 3,1 Mb/s, což spadá řádově do jednotek Mb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-244",
      "origNum": "244",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které části sítě GSM (po úpravě) se využívají při implementaci sítě UMTS do stávající sítě GSM:",
      "type": "multi",
      "hint": "Zatímco BSS se nahradí UTRANem, jádro sítě (hlasové i paketové GPRS uzly) a dohled zůstávají po upgradu v provozu.",
      "explanation": "Při nasazení UMTS nad stávající GSM/GPRS sítí se po softwarové či hardwarové úpravě znovu využijí prvky jádra sítě — hlasová část NSS, paketové uzly SGSN a GGSN i správní systém OSS.",
      "options": [
        "GGSN",
        "BSS",
        "OSS",
        "SGSN",
        "BTS",
        "NSS"
      ],
      "correct": [
        0,
        2,
        3,
        5
      ]
    },
    {
      "id": "q-249",
      "origNum": "249",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kteří operátoři nabízejí připojení přes CDMA",
      "type": "multi",
      "options": [
        "Telefónica O2",
        "Vodafone",
        "U:fon",
        "T-Mobile"
      ],
      "correct": [
        0,
        2
      ],
      "hint": "Kromě nástupce Eurotelu tu byl v ČR menší operátor se žlutým logem a dvojtečkou v názvu.",
      "explanation": "Mobilní internet přes technologii CDMA2000 (v pásmu 450 MHz, resp. 410–430 MHz) provozovali v České republice operátoři Telefónica O2 (původně Eurotel) a U:fon."
    },
    {
      "id": "q-264",
      "origNum": "264",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Pomocí kolika 20Mhz kanálů je realizovaná agregovaná kapacita 375 Mb/s u WiMaxu",
      "type": "single",
      "hint": "Jeden 20MHz kanál WiMaxu dává kolem 75 Mb/s — kolik jich potřebuješ na 375 Mb/s?",
      "explanation": "Jeden 20MHz kanál WiMaxu má teoretickou kapacitu přibližně 75 Mb/s, takže spojením (agregací) 5 takových kanálů získáš celkovou kapacitu 5 × 75 = 375 Mb/s.",
      "options": [
        "2",
        "4",
        "5",
        "10"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-270",
      "origNum": "270",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jakou modulaci používají 3G sítě",
      "type": "single",
      "hint": "Jde o kvadraturní fázovou a amplitudovou modulaci (začíná na QPSK a s HSPA přechází na vyšší QAM).",
      "explanation": "Základní 3G/UMTS používá modulaci QPSK a nadstavby HSPA/HSPA+ přidávají 16-QAM a 64-QAM (přístupovou metodou je WCDMA). Poznámka: v původních testových podkladech byla chybně uvedena odpověď UMTS.",
      "options": [
        "GMSK (používaná v GSM)",
        "QPSK / 16-QAM / 64-QAM (přístupová metoda WCDMA)",
        "8-PSK (používaná v EDGE)",
        "DBPSK / DQPSK (používaná v IEEE 802.11b)"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-276",
      "origNum": "276",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Na jakém principu pracuje metoda TDD (WCDMA):",
      "type": "single",
      "hint": "Písmeno „T“ v TDD znamená Time — oba směry se tedy dělí o čas na jediné frekvenci.",
      "explanation": "TDD (Time Division Duplex) využívá jediné nepárové frekvenční pásmo a rychle v čase střídá úseky pro vysílání a příjem, což umožňuje pružně měnit poměr mezi downlinkem a uplinkem.",
      "options": [
        "vysílání a příjem na odlišných frekvencích, párové pásmo",
        "střídavě vysílání a příjem na stejné frekvenci, nepárové pásmo",
        "současné vysílání na dvou odlišných polarizacích téže antény",
        "oddělení směru přenosu pouze pomocí různých rozprostíracích kódů"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-278",
      "origNum": "278",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které části ISDN (Integrated Services Digital Network) přípojky budete potřebovat pro připojení PC do internetu:",
      "type": "multi",
      "hint": "Jdi po cestě signálu od zdi až k počítači: drát od operátora → krabička ukončující linku → zařízení k PC.",
      "explanation": "Pro ISDN připojení počítače potřebuješ fyzickou telefonní linku, síťové ukončení NT1 (NT-I), které převádí dvoudrátovou linku na sběrnici S/T, a samotný ISDN modem (terminálový adaptér).",
      "options": [
        "Telefonní linku",
        "ADSL splitter",
        "Ukončovací zařízení NT-I",
        "Kabelový modem DOCSIS",
        "ISDN modem",
        "Optický převodník ONT"
      ],
      "correct": [
        0,
        2,
        4
      ]
    },
    {
      "id": "q-279",
      "origNum": "279",
      "subtopic": "Doplňková ze zkoušky",
      "question": "U analogové telefonní linky je možné:",
      "type": "single",
      "hint": "Starý dobrý problém z dob vytáčeného internetu: když jsi byl na webu, nikdo se domů nedovolal.",
      "explanation": "Analogová telefonní linka přenáší pouze jedno hlasové pásmo, takže ji nelze rozdělit na dva nezávislé kanály — v jeden okamžik můžeš buď jen telefonovat, nebo jen přenášet data.",
      "options": [
        "současně telefonovat i přenášet data rychlostí 128 kb/s",
        "buď jen přenášet data do PC nebo jen telefonovat",
        "vést dva nezávislé telefonní hovory současně",
        "přenášet data po samostatném signalizačním D-kanálu"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-280",
      "origNum": "280",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje (zkratkou) odpovídající blok mobilní sítě GSM BSS u mobilní sítě UMTS:",
      "type": "input",
      "accepted": [
        "RNS"
      ],
      "displayAnswer": "RNS",
      "hint": "V GSM je BSS = BSC + BTS; v UMTS je to RNC + Node B a třípísmenná zkratka znamená „Radio Network Subsystem“.",
      "explanation": "RNS (Radio Network Subsystem) sdružuje jednu řídicí stanici RNC a k ní připojené základové stanice Node B, takže přímo odpovídá subsystému BSS v síti GSM."
    },
    {
      "id": "q-282",
      "origNum": "282",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je řádově maximální dosah základové stanice v základní verzi UMTS v km?",
      "type": "single",
      "hint": "Konkrétní maximum bývá kolem 30 km — jaký je to řád?",
      "explanation": "Maximální dosah základové stanice Node B v základní verzi UMTS dosahuje až přibližně 30 km, tedy řádově desítek kilometrů.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-283",
      "origNum": "283",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální teoretická rychlost u UMTS HSPA+ řádově v Mb/s?",
      "type": "single",
      "hint": "HSPA+ je nejrychlejší evoluce UMTS a rychlostí už sahá nad 100 Mb/s.",
      "explanation": "Standard HSPA+ (Evolved HSPA) díky 64-QAM, MIMO a slučování nosných dosahuje teoretických rychlostí přes 100 Mb/s (až 168–336 Mb/s), tedy řádově stovek Mb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-284",
      "origNum": "284",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Který síťový protokol přenáší síť UMTS?",
      "type": "single",
      "hint": "Je to základní rodina protokolů, na které stojí celý dnešní Internet.",
      "explanation": "Paketová část sítě UMTS je navržena přímo pro přenos internetového provozu, takže přenáší standardní rodinu síťových protokolů TCP/IP.",
      "options": [
        "IPX/SPX",
        "TCP/IP",
        "AppleTalk",
        "NetBEUI"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-286",
      "origNum": "286",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální rychlost pohybující se stanice u sítě UMTS v km/h?",
      "type": "single",
      "hint": "Tato verze otázky míří na vyšší hodnotu — rychlost rychlovlaku (přes dvě stě km/h).",
      "explanation": "Specifikace UMTS počítají s udržením spojení i v rychlovlacích při rychlostech kolem 220 km/h (při nižší přenosové rychlosti dat). Poznámka: v jiných testových zdrojích se pro stejnou otázku uvádí 250 km/h (a v otázce 190 jen 120 km/h).",
      "options": [
        "60",
        "100",
        "220",
        "500"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-287",
      "origNum": "287",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je maximální rychlost pro DL u CDMA2000 (Code Division Multiple Access) Revize B řádově v Mb/s?",
      "type": "single",
      "hint": "Revize A byla v jednotkách Mb/s (3,1), ale Revize B slučuje více nosných a dostává se nad 10 Mb/s (až ~14,7 / 73,5 Mb/s).",
      "explanation": "CDMA2000 EV-DO Revize B agreguje více 1,25MHz kanálů (typicky 3 a více), čímž zvyšuje maximální rychlost stahování na desítky Mb/s (14,7 Mb/s u 3 kanálů, teoreticky až 73,5 Mb/s).",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-288",
      "origNum": "288",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kterou duplexní metodu používají operátoři v ČR v současné době u sítě UMTS?",
      "type": "single",
      "hint": "Čeští operátoři vydražili párové spektrum kolem 2100 MHz — oddělují směry frekvencí, ne časem.",
      "explanation": "Všichni operátoři v ČR provozovali UMTS v párovém pásmu 2100 MHz, pro které je určena frekvenční duplexní metoda FDD (oddělené frekvence pro uplink a downlink).",
      "options": [
        "TDD",
        "FDD",
        "HDX",
        "CSMA"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-289",
      "origNum": "289",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje základová stanice v síti UMTS:",
      "type": "single",
      "hint": "Obdoba GSM BTS — „uzel“ s písmenem B.",
      "explanation": "Základová stanice (vysílač/přijímač na stožáru) se v terminologii 3GPP pro síť UMTS označuje jako Node B.",
      "options": [
        "BTS",
        "eNodeB",
        "Node B",
        "RNC"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-291",
      "origNum": "291",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaký je řádově maximální dosah základové stanice u připojení do Internetu pomocí CDMA2000 (Code Division Multiple Access):",
      "type": "single",
      "hint": "V ČR běželo CDMA v nízkém pásmu 450 MHz, které se šíří daleko podobně jako GSM/UMTS.",
      "explanation": "Díky provozu v nízkých kmitočtových pásmech (v ČR 450 MHz) mají základové stanice CDMA2000 velmi dobrý dosah — řádově desítky kilometrů (často kolem 20–30 km).",
      "options": [
        "Desítky metrů",
        "Stovky metrů",
        "Kilometry",
        "Desítky kilometrů"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-296",
      "origNum": "296",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje 3 3/4 generace mobilních sítí, kterou používá operátor O2?",
      "type": "single",
      "hint": "3,5G zrychlilo download (D); 3,75G k němu přidalo rychlý upload (U).",
      "explanation": "HSUPA (High-Speed Uplink Packet Access) bývá označována jako 3,75G (3 3/4G), protože po zrychlení stahování (HSDPA) přidala rychlý paketový přenos i ve směru k síti (uplink).",
      "options": [
        "HSDPA",
        "HSUPA",
        "EDGE",
        "LTE"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-297",
      "origNum": "297",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje 3 1/2 generace mobilních sítí, kterou používá operátor O2?",
      "type": "single",
      "hint": "První velké zrychlení UMTS se zaměřilo na směr k uživateli — tedy „Downlink“.",
      "explanation": "HSDPA (High-Speed Downlink Packet Access) je označována jako 3,5G (3 1/2G), protože výrazně zvýšila rychlost stahování dat v sítích UMTS oproti základnímu Rel-99.",
      "options": [
        "GPRS",
        "EDGE",
        "HSDPA",
        "HSUPA"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-299",
      "origNum": "299",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Který mobilní operátor v ČR první umožnil v síti UMTS přenášet mimo dat i hlas, obraz a video:",
      "type": "single",
      "options": [
        "O2 (tehdy Eurotel)",
        "Vodafone",
        "T-Mobile",
        "U:fon"
      ],
      "correct": [
        0
      ],
      "hint": "První komerční 3G síť v ČR spustil modrý operátor ještě pod svým původním názvem na E.",
      "explanation": "Prvním operátorem v ČR, který komerčně spustil plnohodnotnou síť UMTS (včetně hlasu, dat a videohovorů), byl v roce 2005 Eurotel, později přejmenovaný na O2. Poznámka: v jednom ze starších testových zdrojů je chybně uvedeno Vodafone."
    },
    {
      "id": "q-301",
      "origNum": "301",
      "subtopic": "Doplňková ze zkoušky",
      "question": "V jakých frekvenčních pásmech se uskutečňují přenosy v mobilních sítích UMTS v ČR (MHz):",
      "type": "single",
      "hint": "Klasické evropské „IMT“ pásmo pro 3G — těsně nad dvěma gigahertzy.",
      "explanation": "V Evropě včetně ČR bylo pro komerční sítě UMTS primárně vyčleněno licencované pásmo 2100 MHz (1920–1980 MHz uplink a 2110–2170 MHz downlink).",
      "options": [
        "450",
        "900",
        "1800",
        "2100"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-302",
      "origNum": "302",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje (zkratkou) odpovídající blok mobilní sítě GSM BSC u mobilní sítě UMTS:",
      "type": "input",
      "accepted": [
        "RNC"
      ],
      "displayAnswer": "RNC",
      "hint": "V GSM řídí vysílače BSC; v UMTS má tuto roli „Radio Network Controller“.",
      "explanation": "Bloku BSC (Base Station Controller) v síti GSM odpovídá v síti UMTS jednotka RNC (Radio Network Controller), která řídí více stanic Node B."
    },
    {
      "id": "q-307",
      "origNum": "307",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Radiové kanály u WiMaxu je možné slučovat.",
      "type": "single",
      "hint": "Vzpomeň si na otázku o pěti 20MHz kanálech pro 375 Mb/s — WiMax umí kanály spojovat pro vyšší rychlost.",
      "explanation": "WiMax podporuje agregaci (slučování) více rádiových kanálů, aby bylo možné dosáhnout vyšší celkové přenosové kapacity.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-308",
      "origNum": "308",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Radiové kanály u WiMaxu je možné rozdělovat.",
      "type": "single",
      "hint": "Šířka kanálu WiMaxu je flexibilní (1,25 až 20 MHz) podle toho, kolik spektra má operátor k dispozici.",
      "explanation": "Díky škálovatelné technologii SOFDMA lze rádiové kanály WiMaxu pružně dělit na užší podkanály podle dostupného frekvenčního pásma a potřeb sítě.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-309",
      "origNum": "309",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je řádově maximální přenosová rychlost u WiMaxu na jeden 20 MHz kanál v Mb/s:",
      "type": "single",
      "hint": "Kolem 70–75 Mb/s na jeden 20MHz kanál — jaký je to řád?",
      "explanation": "Jeden 20MHz kanál v síti WiMax poskytuje teoretickou rychlost přibližně 70–75 Mb/s, což představuje řádově desítky Mb/s.",
      "options": [
        "Jednotky",
        "Desítky",
        "Stovky",
        "Tisíce"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-310",
      "origNum": "310",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaký je řádově maximální dosah základové stanice u připojení do Internetu pomocí WiMax v otevřeném terénu:",
      "type": "single",
      "hint": "Konkrétní hodnota pro otevřený terén je až 50 km — vyjádři ji řádově.",
      "explanation": "V otevřeném terénu s přímou viditelností dosahuje WiMax až kolem 50 km, tedy řádově desítek kilometrů.",
      "options": [
        "Desítky metrů",
        "Stovky metrů",
        "Kilometry",
        "Desítky kilometrů"
      ],
      "correct": [
        3
      ]
    },
    {
      "id": "q-311",
      "origNum": "311",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaký je řádově maximální dosah základové stanice u připojení do Internetu pomocí WiMax v husté zástavbě:",
      "type": "single",
      "hint": "Ve městě je střed intervalu kolem 4 km — jaký je to řád?",
      "explanation": "V husté zástavbě s překážkami (bez přímé viditelnosti) klesá dosah základové stanice WiMax na jednotky kilometrů (typicky 3–5 km).",
      "options": [
        "Desítky metrů",
        "Stovky metrů",
        "Kilometry",
        "Desítky kilometrů"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-312",
      "origNum": "312",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kterou generaci mobilních sítí můžeme přiřadit sítí WiMax (číslo)?",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Mobilní WiMax (802.16e/m) soupeřil přímo s technologií LTE.",
      "explanation": "WiMax (zejména pokročilé mobilní verze 802.16e/m) se řadí do 4. generace (4G) mobilních bezdrátových sítí jako konkurent standardu LTE."
    },
    {
      "id": "q-365",
      "origNum": "365",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Je možné u ISDN připojení v témže okamžiku (zvolte všechny možné kombinace provozu): (+)",
      "type": "multi",
      "options": [
        "ISDN připojení je určeno pouze pro přenos dat, není možné přes něj vést hovory",
        "přenášet data do Internetu a zároveň telefonovat",
        "ISDN připojení je určeno pouze pro přenos hovorů, není možné přes něj přenášet data",
        "pouze telefonovat",
        "nelze přenášet data ani telefonovat",
        "pouze přenášet data do Internetu"
      ],
      "correct": [
        1,
        3,
        5
      ],
      "hint": "ISDN má dva nezávislé B-kanály — můžeš využít jen jeden z nich, oba na data, nebo každý na něco jiného.",
      "explanation": "Díky dvěma nezávislým B-kanálům (2 × 64 kb/s) umožňuje ISDN BRA libovolnou kombinaci: pouze telefonovat, pouze přenášet data (klidně spojením obou kanálů na 128 kb/s), i obojí současně."
    }
  ],
  "netware": [
    {
      "id": "q-250",
      "origNum": "250",
      "subtopic": "Doplňková ze zkoušky",
      "question": "LDAP protokol je založen na doporučení",
      "type": "single",
      "hint": "Je to známý standard ITU-T pro adresářové služby řady X.xxx — kulatá pětistovka.",
      "explanation": "LDAP (Lightweight Directory Access Protocol) vznikl jako odlehčený přístupový protokol nad protokolem TCP/IP k adresářovým službám definovaným standardem ITU-T X.500.",
      "options": [
        "X.25",
        "X.400",
        "X.500",
        "X.509"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-256",
      "origNum": "256",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Objekt FAI-ST v NDS naší univerzity je typu",
      "type": "single",
      "hint": "FAI-ST značí fakultu/ústav uvnitř univerzity — jaký kontejnerový objekt NDS se používá pod Organizací?",
      "explanation": "Ve stromové struktuře NDS na UTB reprezentují fakulty a jejich části (jako FAI-ST) kontejnerové objekty typu Organizační jednotka (OU – Organizational Unit) pod nadřazenou organizací.",
      "options": [
        "Organizace",
        "Organizační jednotka",
        "Server",
        "Skupina"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-257",
      "origNum": "257",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Objekt NW-ORION v NDS naší univerzity je typu",
      "type": "single",
      "hint": "Předpona „NW-“ napovídá, že jde o samotný stroj běžící na NetWare.",
      "explanation": "Objekt NW-ORION představuje v adresáři NDS fyzický NetWare server (koncový objekt typu Server), který poskytuje síťové a souborové služby.",
      "options": [
        "Organizační jednotka",
        "Logický disk",
        "Server",
        "Tiskový server"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-258",
      "origNum": "258",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Objekt NW-ORION_DATA v NDS naší univerzity je typu",
      "type": "single",
      "hint": "Když je za jménem serveru podtržítko a „DATA“ (nebo „SYS“), jde o svazek na tom serveru.",
      "explanation": "V NDS se svazky (logické disky) na NetWare serveru pojmenovávají ve tvaru <NázevServeru>_<NázevSvazku>, takže NW-ORION_DATA je koncový objekt typu Logický disk (Volume).",
      "options": [
        "Server",
        "Logický disk",
        "Organizační jednotka",
        "Skupina"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-259",
      "origNum": "259",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Objekt SN: 301 645 920 v NDS naší univerzity je typu",
      "type": "single",
      "hint": "Prefix „SN:“ značí sériové číslo licence; číslo začínající trojkou patří samotnému serveru.",
      "explanation": "V ukázkovém stromu NDS na UTB představuje objekt SN: 301 645 920 licenční certifikát typu Serverová licence (opravňující k provozu samotného NetWare serveru).",
      "options": [
        "Uživatelská licence",
        "Serverová licence",
        "Certifikační autorita",
        "Logický disk"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-260",
      "origNum": "260",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Objekt SN: 405 326 571 v NDS naší univerzity je typu",
      "type": "single",
      "hint": "Opět sériové číslo licence („SN:“), ale na rozdíl od 301... jde u řady 405... o licence pro připojované lidi.",
      "explanation": "V ukázkovém stromu NDS na UTB představuje objekt SN: 405 326 571 licenční certifikát typu Uživatelská licence (určující počet současně připojených uživatelů).",
      "options": [
        "Serverová licence",
        "Skupinová politika",
        "Uživatelská licence",
        "Tisková fronta"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-261",
      "origNum": "261",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Objekt UTB v NDS naší univerzity je typu",
      "type": "single",
      "hint": "UTB je celá univerzita — nejvyšší běžný kontejner hned pod kořenem (Root) nebo zemí.",
      "explanation": "V hierarchii NDS stojí celá instituce (Univerzita Tomáše Bati – UTB) jako kontejnerový objekt typu Organizace (O), do kterého se dále vnořují organizační jednotky.",
      "options": [
        "Země",
        "Organizační jednotka",
        "Organizace",
        "Root"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-329",
      "origNum": "329",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaká je zkratka protokolu, který umožňuje klientům vzdáleně přistupovat k informacím uchovávaným v adresářích (např. NSS na NetWare)",
      "type": "input",
      "accepted": [
        "LDAP"
      ],
      "displayAnswer": "LDAP",
      "hint": "Čtyřpísmenná zkratka pro „Lightweight Directory Access Protocol“.",
      "explanation": "LDAP (Lightweight Directory Access Protocol) je standardní síťový protokol nad TCP/IP pro dotazování a správu informací v adresářových službách, jako jsou Novell NDS/eDirectory nebo Active Directory."
    },
    {
      "id": "q-330",
      "origNum": "330",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje jádro NetWare na serveru",
      "type": "single",
      "hint": "NetWare startoval z DOSu spuštěním jediného hlavního EXE souboru s velmi přímočarým názvem.",
      "explanation": "Jádro operačního systému Novell NetWare se spouští z DOSového prostředí příkazem SERVER.EXE, který převezme kontrolu nad hardwarem a zavede síťový operační systém.",
      "options": [
        "KERNEL.NLM",
        "NETWARE.SYS",
        "SERVER.EXE",
        "NDS.EXE"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-331",
      "origNum": "331",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Synchronizace času na NetWare",
      "type": "multi",
      "hint": "Vzpomeň si, proč distribuovaná databáze NDS potřebuje přesná časová razítka napříč všemi servery i stanicemi.",
      "explanation": "Synchronizace času v NetWare udržuje jednotný čas na serverech i stanicích napříč časovými pásmy, protože NDS a další síťové služby potřebují přesné časové značky pro správné řazení a replikaci událostí.",
      "options": [
        "Je nutná pro časové značky u událostí v NDS",
        "Vyžaduje, aby všechny servery ležely ve stejném časovém pásmu",
        "Udržuje stejný čas na stanicích i přes časová pásma",
        "Udržuje stejný čas na serverech i přes časová pásma",
        "Slouží pouze k zobrazení času na spořiči obrazovky serveru",
        "Je nutná pro služby NDS a některé síťové aplikace"
      ],
      "correct": [
        0,
        2,
        3,
        5
      ]
    },
    {
      "id": "q-332",
      "origNum": "332",
      "subtopic": "Doplňková ze zkoušky",
      "question": "NetWare server je možné z konzoly serveru ovládat pomocí",
      "type": "multi",
      "hint": "Kromě textového příkazového řádku (a NLM utilit) umí novější NetWare i grafické rozhraní s X Serverem.",
      "explanation": "NetWare server lze ovládat přes textovou systémovou konzolu (řádkové příkazy a dialogové NLM utility) i přes grafickou konzolu (X Server) s nástroji jako ConsoleOne nebo NetWare Remote Manager.",
      "options": [
        "Systémové konzoly: řádkovými příkazy a dialogovými utilitami",
        "Rozhraní PowerShell integrovaného v jádru NetWare",
        "Grafické konzoly (X Server): ConsoleOne, NetWare Remote Manager",
        "Správce služeb Active Directory (ADUC)",
        "Konfiguračního nástroje systemd-ctl"
      ],
      "correct": [
        0,
        2
      ]
    },
    {
      "id": "q-333",
      "origNum": "333",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Každá vývojová verze Windows má odlišného NetWare klienta",
      "type": "single",
      "hint": "Rozdíly mezi jádry Windows (9x, NT, 2000/XP, Vista…) vyžadovaly vždy odpovídající síťový klient.",
      "explanation": "Protože se architektura síťové vrstvy a přihlašování mezi jednotlivými vývojovými větvemi Windows zásadně lišila, dodával Novell pro každou řadu Windows samostatnou verzi NetWare klienta.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-334",
      "origNum": "334",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které základní konfigurační soubory používá vlastní NetWare na serveru",
      "type": "multi",
      "hint": "Jeden se spouští při startu jádra (ovladače disků), druhý po naběhnutí systému (síť a služby) — oba mají třípísmennou příponu pro NetWare Command File.",
      "explanation": "NetWare používá dva základní konfigurační skripty: STARTUP.NCF (zavádí diskové ovladače a základní parametry při startu) a AUTOEXEC.NCF (konfiguruje jméno serveru, síťové protokoly a spouští NLM služby).",
      "options": [
        "CONFIG.SYS",
        "AUTOEXEC.NCF",
        "SYSTEM.INI",
        "STARTUP.NCF",
        "AUTOEXEC.BAT"
      ],
      "correct": [
        1,
        3
      ]
    },
    {
      "id": "q-335",
      "origNum": "335",
      "subtopic": "Doplňková ze zkoušky",
      "question": "NetWare na serveru se spouští",
      "type": "single",
      "hint": "Před naběhnutím SERVER.EXE musí na serveru nejprve nabootovat starý známý diskový operační systém.",
      "explanation": "NetWare na serveru startuje z malého DOSového oddílu — nejprve naběhne DOS a z něj se spustí jádro SERVER.EXE, které převezme řízení systému.",
      "options": [
        "přímo z BIOSu bez dalšího operačního systému",
        "z DOSu",
        "z jádra Linuxu",
        "z Windows NT"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-336",
      "origNum": "336",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké typy kontejnerových objektů u Novellu od verze 4 znáte",
      "type": "multi",
      "hint": "Jsou čtyři hlavní „složky“ stromu NDS: kořen, stát, celá firma/škola a její pododdělení.",
      "explanation": "Od NetWare 4 (zavedení NDS) tvoří hierarchii stromu kontejnerové objekty: Root (kořen), Země (Country – C), Organizace (Organization – O) a Organizační jednotka (Organizational Unit – OU).",
      "options": [
        "Root",
        "Uživatel",
        "Země",
        "Organizace",
        "Logický disk",
        "Organizační jednotka"
      ],
      "correct": [
        0,
        2,
        3,
        5
      ]
    },
    {
      "id": "q-337",
      "origNum": "337",
      "subtopic": "Doplňková ze zkoušky",
      "question": "U kterých souborů vytváří NetWare u klasického souborového systému Turbo FAT",
      "type": "single",
      "hint": "Turbo FAT se zapíná až u větších souborů, které zabírají víc než 64 alokačních jednotek (AB).",
      "explanation": "U souborů větších než 64 alokačních bloků (AB) vytváří klasický souborový systém NetWare indexovou tabulku Turbo FAT v paměti RAM, aby k jejich blokům nemusel procházet celý řetězec FAT sekvenčně.",
      "options": [
        "U všech souborů na svazku bez rozdílu",
        "U souborů větších jak 64 AB",
        "U souborů menších jak 4 KB",
        "Pouze u spustitelných souborů .NLM"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-338",
      "origNum": "338",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Síť se softwarem Netware je síť typu client to server",
      "type": "single",
      "hint": "NetWare je klasický centrální serverový OS, nikoli peer-to-peer síť.",
      "explanation": "Síť s Novell NetWare funguje v architektuře klient–server, kde dedikované servery centrálně spravují soubory, tisk, uživatele a adresářové služby pro připojené klientské stanice.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        0
      ]
    },
    {
      "id": "q-339",
      "origNum": "339",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jak se jmenuje systémová databáza Netware ve verzi 6",
      "type": "single",
      "hint": "NDS se ve verzi 6 přejmenovala — před „Directory“ přibylo moderní malé písmeno „e“.",
      "explanation": "Novell přejmenoval svou adresářovou službu NDS (Novell Directory Services) na eDirectory, která v NetWare 6 slouží jako hlavní multiplatformní adresářová a systémová databáze.",
      "options": [
        "Bindery",
        "Active Directory",
        "eDirectory",
        "OpenLDAP"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-340",
      "origNum": "340",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Klasický souborový systém Netware na serveru je založen na technologii",
      "type": "single",
      "hint": "Kombinuje tabulku adresářových položek (DET), alokační tabulku (FAT) a její zrychlenou variantu pro velké soubory.",
      "explanation": "Klasický souborový systém NetWare (NWFS) stojí na tabulce adresářových položek DET (Directory Entry Table), alokační tabulce FAT (File Allocation Table) a indexu Turbo FAT pro rychlý přístup k velkým souborům.",
      "options": [
        "NTFS, MFT a žurnálování",
        "DET, FAT a turbo FAT",
        "Inode, superblok a ext3",
        "NSS, paměťové fondy a svazky"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-341",
      "origNum": "341",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Které typy souborů jsou spustitelné (strojový kód) nebo proveditelé (dávkové soubory) na NetWare serveru",
      "type": "multi",
      "hint": "Vzpomeň si na příponu dávkových skriptů NetWare (NetWare Command File) a na klasickou DOSovskou příponu spustitelných programů.",
      "explanation": "Na NetWare serveru se jako proveditelné dávkové skripty používají soubory .NCF (NetWare Command File) a jako spustitelný strojový kód z DOSového základu soubory .EXE (samotné moduly v běžícím jádru pak mají příponu .NLM).",
      "options": [
        "DLL",
        "NCF",
        "INI",
        "EXE",
        "CFG"
      ],
      "correct": [
        1,
        3
      ]
    },
    {
      "id": "q-342",
      "origNum": "342",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Do které verze doznal Novell Netware zásadních změn ve struktuře",
      "type": "single",
      "hint": "Právě v této verzi Novell opustil starou plochou databázi Bindery a přišel se stromovou NDS.",
      "explanation": "Verze Novell NetWare 4 přinesla největší architektonický zlom — nahradila lokální serverovou databázi Bindery distribuovanou stromovou adresářovou službou NDS (Novell Directory Services).",
      "options": [
        "2",
        "3",
        "4",
        "6"
      ],
      "correct": [
        2
      ]
    },
    {
      "id": "q-343",
      "origNum": "343",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Kolik variant připojení tiskárny u klasického tiskového systému na Netware znáte (číslo)",
      "type": "input",
      "accepted": [
        "4"
      ],
      "displayAnswer": "4",
      "hint": "Vzpomeň si na kombinace: přímo k serveru, k pracovní stanici, přes dedikovaný tiskový server nebo síťovou tiskárnu — celkem čtyři.",
      "explanation": "Klasický tiskový systém NetWare (založený na tiskových frontách) umožňoval 4 základní varianty připojení tiskárny: přímo k souborovému serveru, k pracovní stanici (NPRINTER), k dedikovanému tiskovému serveru nebo přímo do sítě přes integrovanou síťovou kartu."
    },
    {
      "id": "q-344",
      "origNum": "344",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Licence NetWare 6.x jsou vázány na server",
      "type": "single",
      "hint": "V NetWare 6 se licencování přesunulo ze serverů přímo na lidi (uživatelské objekty v eDirectory).",
      "explanation": "NetWare 6.x zavedl uživatelské licencování (User-based licensing), kde jsou licence vázány na uživatelské účty v eDirectory, nikoli na jednotlivé servery, takže jeden uživatel může bez dalších licencí přistupovat k více serverům.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-345",
      "origNum": "345",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaký algoritmus používá NetWare u tabulky DET pro rychlý odhad umístění adresářové položky",
      "type": "single",
      "hint": "Jde o matematický výpočet, který ze jména souboru rovnou spočítá přibližnou pozici v tabulce (stejně jako u slovníků v programování).",
      "explanation": "Pro bleskové vyhledávání v adresářové tabulce DET používá NetWare hashovací algoritmus (directory hashing), který ze jména souboru vypočítá přímý index do paměti bez nutnosti procházet celou tabulku.",
      "options": [
        "Binární vyhledávání",
        "Hashovací",
        "Bublinkové řazení",
        "Sekvenční průchod"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-346",
      "origNum": "346",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké typy koncových objektů u Novellu od verze 4 znáte",
      "type": "multi",
      "hint": "Listové (koncové) objekty jsou konkrétní lidé, stroje, svazky a tiskové prvky v síti — nic dalšího už do nich nevnoříš.",
      "explanation": "Koncové (listové) objekty v NDS nemohou obsahovat další objekty a reprezentují konkrétní síťové zdroje: Uživatel, Skupina, Šablona, Server, Logický disk, Tiskárna, Tisková fronta a Tiskový server.",
      "options": [
        "Tiskárna",
        "Organizační jednotka",
        "Logický disk",
        "Skupina",
        "Tisková fronta",
        "Šablona",
        "Organizace",
        "Tiskový server",
        "Server",
        "Uživatel"
      ],
      "correct": [
        0,
        2,
        3,
        4,
        5,
        7,
        8,
        9
      ]
    },
    {
      "id": "q-347",
      "origNum": "347",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké jsou výhody NDPS pro tisky na NetWare",
      "type": "multi",
      "hint": "NDPS nahradilo staré tiskové fronty — přineslo hlavně napojení na NDS, centrální správu, automatické ovladače a obousměrnou komunikaci.",
      "explanation": "NDPS (Novell Distributed Print Services) modernizovalo tisk díky plné integraci do NDS, centralizované správě, automatické instalaci ovladačů na klienty, obousměrné komunikaci s tiskárnou (hlášení chyb/papíru), rozšířenému nastavení úloh a nezávislosti na protokolu.",
      "options": [
        "Integrace se službami NDS",
        "Jednoduchá centralizovaná správa tiskových prostředků",
        "Vyžaduje ruční instalaci ovladačů na každé klientské stanici",
        "Automatická instalace ovladačů tiskáren",
        "Nové volby pro konfiguraci tiskáren a tiskových úloh",
        "Podporuje výhradně jednosměrný tisk přes paralelní port LPT",
        "Obousměrná výměna informací mezi klienty a tiskárnami",
        "Nezávislost na komunikačním protokolu"
      ],
      "correct": [
        0,
        1,
        3,
        4,
        6,
        7
      ]
    },
    {
      "id": "q-348",
      "origNum": "348",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Správná posloupnost bloků v NetWare NSS souborového systému je",
      "type": "single",
      "hint": "Postupuj od hardwaru nahoru: fyzické disky → oddíly NSS → společný bazén (fond) → finální svazky.",
      "explanation": "Souborový systém NSS (Novell Storage Services) vrství úložiště od hardwaru k uživateli v pořadí: fyzické disky → diskové oblasti NSS (partitions) → paměťové fondy (pools) → logické disky (volumes), které sdílejí volné místo ve fondu.",
      "options": [
        "Fyzické disky – paměťové fondy – diskové oblasti NSS – logické disky",
        "Fyzické disky – diskové oblasti NSS – paměťové fondy – logické disky",
        "Diskové oblasti NSS – fyzické disky – logické disky – paměťové fondy",
        "Logické disky – paměťové fondy – diskové oblasti NSS – fyzické disky"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-349",
      "origNum": "349",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Z kterých součástí se skládá NetWare klient ODI pro IPX/SPX protokol",
      "type": "multi",
      "hint": "Vrstvená architektura ODI odděluje hardware od protokolů: dole ovladač síťovky, uprostřed spojovací vrstva a nahoře virtuální načitatelné moduly.",
      "explanation": "NetWare klient ODI (Open Data-Link Interface) pro IPX/SPX se skládá ze samostatného ovladače síťové karty (MLID), propojovací vrstvy Link Support Layer (LSL) a virtuálních načitatelných modulů VLM (Virtual Loadable Modules).",
      "options": [
        "Link Support Layer",
        "NDIS wrapper pro Windows",
        "VLM moduly",
        "Bindery emulátor",
        "Samostatný ovladač síťové karty"
      ],
      "correct": [
        0,
        2,
        4
      ]
    },
    {
      "id": "q-350",
      "origNum": "350",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Uveďte zkraktu novějšího tiskového systému na NetWare",
      "type": "single",
      "hint": "Čtyřpísmenná zkratka pro „Novell Distributed Print Services“.",
      "explanation": "NDPS (Novell Distributed Print Services) je novější distribuovaný tiskový systém v NetWare, který nahradil složitý klasický systém tiskových front a přinesl obousměrnou komunikaci i automatickou distribuci ovladačů.",
      "options": [
        "NDS",
        "NDPS",
        "NCP",
        "NWFS"
      ],
      "correct": [
        1
      ]
    },
    {
      "id": "q-351",
      "origNum": "351",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Abych mohl mít přístup do NetWare svazku z aplikací pod Windows",
      "type": "multi",
      "hint": "Z pohledu serveru musí svazek běžet (být připojený), musíš mít oprávnění a Windows aplikace potřebují písmeno jednotky (např. F:).",
      "explanation": "Aby mohla aplikace ve Windows pracovat se svazkem NetWare, musí být svazek na serveru namontovaný (mounted), uživatel k němu musí mít přidělená přístupová práva a na stanici musí být namapovaný na DOSovské písmeno disku.",
      "options": [
        "Musí být namapovaný na DOSovské písmeno",
        "Musí být naformátován souborovým systémem NTFS",
        "Musím mít k němu odpovídající přístupová práva",
        "Musí být namontovaný",
        "Musí být sdílen výhradně přes protokol FTP"
      ],
      "correct": [
        0,
        2,
        3
      ]
    },
    {
      "id": "q-352",
      "origNum": "352",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Jaké výhody má NSS NetWare oproti klasickému souborovému systému",
      "type": "multi",
      "hint": "NSS řešilo hlavní slabiny starého NWFS: obří spotřebu RAM, pomalé startování/opravy a pevně rozdělené místo na svazcích.",
      "explanation": "NSS (Novell Storage Services) na rozdíl od klasického NWFS nevyžaduje nárůst RAM s velikostí disků, umožňuje rychlé montování i opravy, dramaticky zvyšuje limity velikostí a počtu souborů, sdílí volný prostor v paměťových fondech a podporuje moderní média i další souborové systémy.",
      "options": [
        "Nezávislost velikosti RAM na velikosti logických disků",
        "Rychlý přístup k datům bez ohledu na velikost souboru",
        "Přímá podpora dalších souborových systémů",
        "Omezení maximální velikosti svazku na 4 GB",
        "Podpora nových generací paměťových médií",
        "Výrazné zvýšení maximálních limitů",
        "Velmi rychlé montování, odmontování a oprava",
        "Nutnost načítat celou tabulku FAT do operační paměti",
        "Možnost využít veškerý nevyužitý diskový prostor"
      ],
      "correct": [
        0,
        1,
        2,
        4,
        5,
        6,
        8
      ]
    },
    {
      "id": "q-353",
      "origNum": "353",
      "subtopic": "Doplňková ze zkoušky",
      "question": "Server s NetWare je nededikovaný server",
      "type": "single",
      "hint": "Na NetWare serveru se nepracuje jako na běžném kancelářském PC — slouží výhradně k poskytování síťových služeb.",
      "explanation": "Server s Novell NetWare je dedikovaný (vyhrazený) server, který nelze současně používat jako běžnou pracovní stanici pro uživatelské aplikace; veškerý jeho výkon slouží síťovým službám.",
      "options": [
        "Pravda",
        "Nepravda"
      ],
      "correct": [
        1
      ]
    }
  ]
};
