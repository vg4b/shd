export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  language: "cs" | "en" | "pl" | "sk" | "de" | "it";
  publishedAt: string;
  updatedAt?: string;
  content: string[];
  productLinks: { label: string; url: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "vedos-wedos-slevovy-kod",
    title: "Vedos a WEDOS slevový kód: jak funguje a které kupóny teď platí",
    excerpt:
      "Hledáte vedos slevu nebo wedos slevový kupón? Vysvětlujeme, proč jde o stejné služby, které kódy aktuálně platí a jak je v objednávce uplatnit.",
    category: "Slevové kódy",
    language: "cs",
    publishedAt: "2026-12-14",
    content: [
      "Při hledání slevy na hosting narazíte na dva názvy: VEDOS a WEDOS. Nejde o konkurenty – VEDOS (vedos.cz) je značka, pod kterou česká společnost WEDOS prodává své hostingové služby. Kupóny proto fungují stejně, ať je najdete pod heslem „vedos slevový kód“, nebo „wedos sleva“.",
      "Slevový kód je krátký řetězec písmen a čísel, který při objednávce sníží cenu konkrétní služby. Každý kód má svůj rozsah: platí jen na určité tarify (například Hosting AI² LowCost, NoLimit a Extra, ale ne na multihosting WMS AI²), má datum platnosti a obvykle se vztahuje na nové objednávky. Prodloužení stávajících služeb má vlastní, samostatný kód.",
      "V prosinci 2026 VEDOS ukončil prodej původního Webhostingu, WordPress hostingu a služby WEDOS Website a nahradil je Hostingem AI². Staré kupóny na tyto služby tím přestaly platit, takže pokud vám starší kód z jiného webu nefunguje, je to nejspíš tento důvod.",
      "Aktuálně nejvýhodnější je 30% sleva na Hosting AI² a 30% sleva na firemní e-mail Mailhosting AI² Individual. U domén .online, .store, .tech, .site, .website, .space a .fun ušetříte 50 %, u virtuálních serverů VPS ON 33 % a u VPS SSD a zálohovacího úložiště Disk 25 %. Přesné kódy s datem platnosti najdete na hlavní stránce webu.",
      "Uplatnění je jednoduché: otevřete nabídku přes odkaz u kupónu, vyberte tarif a v souhrnu objednávky klikněte na „Mám slevový kód“. Po vložení kódu a kliknutí na Uplatnit se cena hned přepočítá – u tarifu NoLimit AI² například z 1 644 Kč na 1 150,80 Kč za rok bez DPH. Pokud se cena nezmění, kód se na zvolenou službu nevztahuje; objednávkový formulář to sám oznámí.",
      "Na co si dát pozor: objednávka ukazuje slevu na první fakturační období, takže si před nákupem zkontrolujte i běžnou cenu prodloužení v ceníku VEDOS. Kupóny se navzájem nesčítají – do jedné objednávky vložíte vždy jen kód odpovídající dané službě."
    ],
    productLinks: [
      {
        label: "Hosting AI² se slevou 30 %",
        url: "https://vedos.cz/webhosting/?ap=Lf2pCY"
      },
      {
        label: "Mailhosting AI² Individual",
        url: "https://vedos.cz/mailhosting/individual/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "nolimit-hosting-nolimit-ai2",
    title: "NoLimit hosting: co je NoLimit AI² a jak ho pořídit o 30 % levněji",
    excerpt:
      "Nejprodávanější tarif VEDOS má novou generaci. Co nabízí NoLimit AI², kolik stojí, čím se liší od LowCost a Extra a jak na něj uplatnit slevu.",
    category: "Webhosting",
    language: "cs",
    publishedAt: "2026-12-14",
    content: [
      "NoLimit byl roky nejoblíbenějším tarifem webhostingu VEDOS (WEDOS). V prosinci 2026 ho nahradil NoLimit AI² – prostřední tarif nové řady Hosting AI², kterou firma doporučuje pro běžné firemní weby, blogy na WordPressu i e-shopy.",
      "Co v tarifu dostanete: neomezený prostor pro web, e-mail na vlastní doméně s 10 GB a limitem 500 odeslaných zpráv denně, jednu doménu s jedním aliasem, až 10 databází MariaDB a PHP s 1 GB paměti, 120 sekundami na skript a 25 procesy. Zálohuje se 7 denních a 4 týdenní záloh. Pro vývojáře je k dispozici cache Valkey, nasazování z Gitu a staging, tedy testovací kopie webu.",
      "Novinkou je správa pomocí umělé inteligence. Od tarifu NoLimit AI² výš můžete web vytvářet a upravovat s AI a připojit hosting k asistentům jako Claude nebo ChatGPT přes MCP server – asistent pak umí upravit stránku, nasadit změny z Gitu, smazat cache nebo obnovit zálohu. Ve všech tarifech je v ceně ochrana WEDOS.protection a CDN.",
      "Cena NoLimit AI² je 137 Kč měsíčně bez DPH při roční platbě, tedy 1 644 Kč za rok. Se slevovým kódem na Hosting AI² se roční cena v objednávce sníží o 30 % na 1 150,80 Kč bez DPH. Při měsíční platbě je tarif o 25 % dražší, sleva se proto vyplatí nejvíc u roční objednávky.",
      "Jak vybrat mezi tarify: LowCost AI² (77 Kč měsíčně) stačí na jednoduchou prezentaci – má 10 GB prostoru, jednu databázi a bez AI správy. Extra AI² (299 Kč měsíčně) přidává Node.js, 4 GB paměti pro PHP a až 50 databází pro náročné e-shopy. Pro většinu webů je NoLimit AI² nejrozumnější kompromis mezi výkonem a cenou.",
      "Pokud přecházíte ze starého NoLimit nebo od jiného poskytovatele, od NoLimit AI² je k dispozici automatická migrace webu. Původní kupóny na Webhosting NoLimit už nefungují – použijte kód na Hosting AI², který najdete na hlavní stránce."
    ],
    productLinks: [
      {
        label: "NoLimit AI² a další tarify Hosting AI²",
        url: "https://vedos.cz/webhosting/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "nejlevnejsi-domeny",
    title: "Nejlevnější domény: jak ušetřit na registraci a na co si dát pozor",
    excerpt:
      "Levná doména se může vyplatit, ale jen když znáte cenu prodloužení. Praktický návod, jak vybrat koncovku a kdy se hodí slevový kupón.",
    category: "Domény",
    language: "cs",
    publishedAt: "2026-12-14",
    content: [
      "Hledání nejlevnější domény často končí u nových koncovek jako .online, .store nebo .site, které registrátoři nabízejí na první rok za zlomek běžné ceny. Taková nabídka dává smysl – jen je potřeba počítat s celou dobou, po kterou budete doménu používat.",
      "Nejdůležitější je cena prodloužení. Akční cena obvykle platí jen na první rok registrace a od druhého roku platíte standardní ceník, který bývá u nových koncovek vyšší než u .cz. Před registrací si proto vždy zjistěte, kolik bude stát druhý a další rok.",
      "Volba koncovky: pro český web nebo firmu je nejsrozumitelnější .cz, mezinárodní projekt ocení .com nebo .eu. Nové koncovky se hodí tam, kde dávají smysl obsahově – .store pro e-shop, .tech pro technologický projekt, .online nebo .site pro osobní stránku či testovací web.",
      "Na VEDOS (WEDOS) ušetříte se slevovým kupónem 50 % na registraci domén .online, .store, .tech, .site, .website, .space a .fun. Kód vložíte v objednávce do pole pro slevový kód a sleva se projeví hned v souhrnu ceny. Aktuální kód s datem platnosti najdete na stránce s doménami.",
      "Další tipy: zaregistrujte si doménu na co nejkratší a nejjasnější název bez diakritiky a pomlček, zapněte automatické prodlužování, aby vám o doménu nepřipravil zapomenutý termín, a hlídejte, na koho je doména vedená – vlastníkem by měla být vaše firma, ne dodavatel webu.",
      "Pokud zároveň zakládáte web, vyplatí se doménu objednat spolu s hostingem. U VEDOS ji vyberete přímo v objednávce Hosting AI², kde na hosting platí samostatný 30% kupón."
    ],
    productLinks: [
      {
        label: "Domény VEDOS",
        url: "https://www.vedos.cz/domeny/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "vedos-zlavovy-kod",
    title: "VEDOS zľavový kód: aktuálne zľavy a ako ich uplatniť",
    excerpt:
      "Prehľad platných zľavových kódov VEDOS (WEDOS) pre slovenských zákazníkov: Hosting AI², mailhosting, domény a VPS – a postup, ako kód použiť.",
    category: "Zľavové kódy",
    language: "sk",
    publishedAt: "2026-12-14",
    content: [
      "VEDOS (vedos.cz) je značka hostingových služieb českej spoločnosti WEDOS, ktorú využíva aj veľa slovenských firiem a tvorcov webov. Ceny sú uvedené aj v eurách a zľavové kódy fungujú rovnako ako pre zákazníkov z Česka.",
      "V decembri 2026 nahradil VEDOS pôvodný Webhosting, WordPress hosting a službu WEDOS Website novou generáciou Hosting AI². Staré kupóny na tieto služby už neplatia, preto si pri hľadaní zľavy overte, či je kód určený pre Hosting AI².",
      "Aktuálne zľavy: 30 % na Hosting AI² (tarify LowCost AI², NoLimit AI² a Extra AI²), 30 % na firemný e-mail Mailhosting AI² Individual, 50 % na domény .online, .store, .tech, .site, .website, .space a .fun, 33 % na VPS ON a 25 % na VPS SSD a úložisko Disk. Presné kódy s dátumom platnosti nájdete na hlavnej stránke.",
      "Tarif NoLimit AI² stojí 5,52 € mesačne bez DPH pri ročnej platbe a ponúka neobmedzený priestor, zálohy, ochranu WEDOS.protection, CDN a správu webu pomocou AI. S 30 % kódom vyjde prvý rok výrazne lacnejšie.",
      "Ako kód uplatniť: otvorte ponuku cez odkaz pri kupóne, vyberte tarif a v súhrne objednávky otvorte pole pre zľavový kód. Vložte kód a potvrďte ho – cena sa hneď prepočíta. Ak sa nezmení, kód sa na zvolenú službu nevzťahuje.",
      "Objednávka ukazuje zľavu na prvé fakturačné obdobie, preto si pred nákupom skontrolujte aj bežnú cenu predĺženia v cenníku VEDOS. Kupóny sa nedajú kombinovať – do objednávky vložte vždy kód určený pre danú službu."
    ],
    productLinks: [
      {
        label: "Hosting AI² so zľavou 30 %",
        url: "https://vedos.cz/sk/webhosting/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "wordpress-hosting-lowcost-vs-nolimit",
    title: "WP LowCost vs WP NoLimit: co vybrat pro WordPress v roce 2026",
    excerpt:
      "Srozumitelné srovnání dvou WordPress variant od VEDOS: kdy stačí LowCost a kdy se vyplatí jít do NoLimit.",
    category: "WordPress hosting",
    language: "cs",
    publishedAt: "2026-02-17",
    updatedAt: "2026-12-14",
    content: [
      "Aktualizace 14. 12. 2026: VEDOS ukončil prodej WordPress hostingu (WP LowCost, WP NoLimit) i klasického Webhostingu. Nahradil je Hosting AI² s tarify LowCost AI², NoLimit AI² a Extra AI², kde WordPress nainstalujete jedním kliknutím. Úvahy níže platí obdobně: LowCost AI² pro menší weby, NoLimit AI² pro rostoucí projekty. Aktuální slevu 30 % najdete u kupónu na Hosting AI².",
      "WordPress hosting je dnes nejrychlejší cesta, jak spustit blog, firemní web nebo menší e-shop. U VEDOS najdete dvě hlavní varianty: WP LowCost a WP NoLimit.",
      "WP LowCost je ideální pro menší projekty, kde je důležitá cena a jednoduchý start. Hodí se pro osobní blogy, weby živnostníků nebo menší prezentační stránky.",
      "WP NoLimit je lepší volba pro firemní weby a projekty, které rostou. Pokud očekáváte vyšší návštěvnost, více pluginů nebo náročnější šablonu, NoLimit vám dá větší rezervu výkonu.",
      "V obou případech dává smysl řešit i technické minimum: pravidelné zálohy, aktualizace WordPressu, bezpečnostní plugin a základní cachování.",
      "Praktické doporučení: začněte s variantou, která odpovídá aktuální velikosti projektu. Jakmile web poroste, přechod na vyšší variantu je obvykle jednodušší a levnější, než řešit dlouhodobé limity levnějšího tarifu.",
      "Pokud chcete ušetřit při startu, sledujte slevové kupóny. U WordPress hostingu se často vyplatí zejména první fakturační období."
    ],
    productLinks: [
      {
        label: "Hosting AI² (LowCost AI², NoLimit AI², Extra AI²)",
        url: "https://vedos.cz/webhosting/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "vps-on-vs-vps-ssd",
    title: "VPS ON vs VPS SSD: praktické rozdíly a rozhodovací checklist",
    excerpt:
      "Nevíte, jestli vzít VPS ON nebo VPS SSD? Tady je praktický přehled podle typu projektu, výkonu a flexibility.",
    category: "VPS",
    language: "cs",
    publishedAt: "2026-02-17",
    content: [
      "Výběr mezi VPS ON a VPS SSD není jen o ceně. Jde hlavně o to, jak moc potřebujete flexibilitu, garantovaný výkon a jak se bude projekt vyvíjet v čase.",
      "VPS ON je vhodné pro týmy, které chtějí konfiguraci více na míru a počítají s častějšími změnami parametrů. Dává smysl u aplikací, které se rychle vyvíjejí.",
      "VPS SSD je skvělá volba tam, kde potřebujete předvídatelné prostředí a stabilní výkon. Typicky firemní systémy, produkční weby nebo služby se stálou zátěží.",
      "Rozhodovací checklist: 1) Jak často měníte parametry serveru? 2) Potřebujete spíš pružnost, nebo konzistentní výkon? 3) Máte interní DevOps, nebo preferujete jednodušší provoz?",
      "Doporučení z praxe: pokud si nejste jistí, začněte variantou, která lépe sedí aktuálnímu provozu, a nastavte měření výkonu od prvního dne (CPU, RAM, disk I/O, response time).",
      "Správná volba VPS je ta, která vám dává rezervu na růst bez zbytečného přeplácení."
    ],
    productLinks: [
      {
        label: "VPS ON",
        url: "https://www.vedos.cz/vps-on/?ap=Lf2pCY"
      },
      {
        label: "VPS SSD",
        url: "https://www.vedos.cz/vps-ssd/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "jak-vybrat-domenu-a-neudelat-chybu",
    title: "Jak vybrat doménu a neudělat drahou chybu",
    excerpt:
      "5 praktických pravidel, jak vybrat doménu pro nový web tak, aby fungovala marketingově i dlouhodobě.",
    category: "Domény",
    language: "cs",
    publishedAt: "2026-02-17",
    content: [
      "Doména je základ značky. Pokud vyberete špatně, může vás to stát čas, důvěru i peníze při budoucím rebrandingu.",
      "Pravidlo 1: držte název krátký a zapamatovatelný. Čím méně znaků a bez komplikovaných spojovníků, tím lépe.",
      "Pravidlo 2: vybírejte koncovku podle trhu. Pro ČR obvykle .cz, pro mezinárodní projekty .com, případně tematické TLD jen tam, kde dávají jasný smysl.",
      "Pravidlo 3: ověřte kolize značky. Zkontrolujte dostupnost na sociálních sítích a ideálně i základní právní kolize názvu.",
      "Pravidlo 4: myslete na budoucí růst. Název by neměl být příliš úzký, pokud plánujete rozšíření služeb.",
      "Pravidlo 5: aktivujte hned po registraci správné DNS, přesměrování variant a základní ochranu e-mailové reputace (SPF, DKIM, DMARC).",
      "Dobře zvolená doména vám usnadní SEO, brand i důvěru zákazníků. Špatně zvolená doména vás bude brzdit roky."
    ],
    productLinks: [
      {
        label: "Domény (sleva 50 %)",
        url: "https://www.vedos.cz/domeny/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "how-to-choose-wordpress-hosting-2026",
    title: "How to Choose WordPress Hosting in 2026 (Without Overpaying)",
    excerpt:
      "A practical checklist for choosing the right WordPress hosting plan for blogs, business sites, and WooCommerce projects.",
    category: "WordPress Hosting",
    language: "en",
    publishedAt: "2026-02-17",
    content: [
      "Choosing WordPress hosting is mostly about matching performance to your real traffic and plugin stack. Most websites can start small and scale later.",
      "If your project is a small blog or a lightweight business site, entry plans are usually enough. For heavier themes, more plugins, and higher traffic, choose a stronger plan early.",
      "Always check what matters in real operations: storage type, PHP performance, backup options, SSL support, and support quality when something breaks.",
      "For WooCommerce stores, prioritize stability and response time. Slow checkout and admin can cost revenue quickly.",
      "Best practice: monitor performance from day one and upgrade before bottlenecks become business issues."
    ],
    productLinks: [
      {
        label: "Hosting AI² offer (WordPress ready)",
        url: "https://vedos.cz/en/webhosting/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "jak-wybrac-vps-na-start",
    title: "Jak wybrać VPS na start: praktyczny przewodnik",
    excerpt:
      "Krótki poradnik dla osób, które przechodzą z hostingu współdzielonego na VPS i chcą uniknąć typowych błędów.",
    category: "VPS",
    language: "pl",
    publishedAt: "2026-02-17",
    content: [
      "VPS daje większą kontrolę niż hosting współdzielony, ale wymaga lepszego planowania zasobów i podstaw administracji.",
      "Na start najważniejsze są trzy rzeczy: odpowiednia ilość RAM, szybki dysk SSD i możliwość łatwej zmiany parametrów.",
      "Jeśli projekt dynamicznie rośnie, wybierz rozwiązanie z prostym skalowaniem. Przy stałym ruchu bardziej opłaca się konfiguracja przewidywalna.",
      "Nie zapominaj o monitoringu (CPU, RAM, I/O) i automatycznych kopiach zapasowych. To oszczędza czas i nerwy.",
      "Dobrze dobrany VPS to taki, który nie ogranicza rozwoju, ale też nie powoduje nadpłaty za niewykorzystane zasoby."
    ],
    productLinks: [
      {
        label: "VPS ON",
        url: "https://www.vedos.cz/vps-on/?ap=Lf2pCY"
      },
      {
        label: "VPS SSD",
        url: "https://www.vedos.cz/vps-ssd/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "ako-vybrat-webhosting-pre-firemny-web",
    title: "Ako vybrať webhosting pre firemný web",
    excerpt:
      "Praktické kroky, podľa ktorých vyberiete webhosting s dobrým pomerom ceny, výkonu a podpory.",
    category: "Webhosting",
    language: "sk",
    publishedAt: "2026-02-17",
    content: [
      "Firemný web potrebuje hlavne stabilitu, rýchlosť a spoľahlivú podporu. Cena je dôležitá, ale nemala by byť jediné kritérium.",
      "Pred výberom si ujasnite, čo bude web robiť: prezentačný web, blog, alebo e-shop. Každý scenár má iné nároky.",
      "Sledujte technické parametre, dostupnosť záloh, SSL certifikáty a jednoduchosť správy hostingu.",
      "Ak plánujete rast obsahu alebo návštevnosti, vyberte službu, kde je prechod na vyšší plán jednoduchý.",
      "Kvalitný webhosting vám ušetrí čas pri prevádzke a zníži riziko výpadkov."
    ],
    productLinks: [
      {
        label: "Hosting AI²",
        url: "https://vedos.cz/sk/webhosting/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "domain-fuer-unternehmen-auswaehlen",
    title: "Die richtige Domain für Ihr Unternehmen auswählen",
    excerpt:
      "Kurzanleitung für eine Domain, die professionell wirkt und langfristig zur Marke passt.",
    category: "Domains",
    language: "de",
    publishedAt: "2026-02-17",
    content: [
      "Eine Domain ist ein zentraler Markenbaustein. Ein unpassender Name kann später teure Änderungen verursachen.",
      "Halten Sie den Namen kurz, klar und leicht merkbar. Vermeiden Sie komplizierte Schreibweisen und unnötige Bindestriche.",
      "Wählen Sie die Endung passend zum Markt: lokal, international oder thematisch nur dann, wenn es strategisch sinnvoll ist.",
      "Prüfen Sie frühzeitig die Verfügbarkeit auf sozialen Netzwerken und mögliche Markenkonflikte.",
      "Mit einer sauberen Domain-Strategie verbessern Sie Auffindbarkeit, Vertrauen und langfristige Marketingeffizienz."
    ],
    productLinks: [
      {
        label: "Domain-Angebot",
        url: "https://www.vedos.cz/en/domeny/?ap=Lf2pCY"
      }
    ]
  },
  {
    slug: "hosting-wordpress-guida-rapida",
    title: "Hosting WordPress: guida rapida per scegliere bene",
    excerpt:
      "Cosa controllare prima di acquistare un piano WordPress, con consigli pratici per evitare costi inutili.",
    category: "WordPress Hosting",
    language: "it",
    publishedAt: "2026-02-17",
    content: [
      "Per scegliere un hosting WordPress non basta guardare il prezzo: servono prestazioni stabili, backup e supporto affidabile.",
      "Per un blog o sito vetrina, un piano base spesso basta. Per e-commerce o siti con molti plugin, conviene partire con risorse maggiori.",
      "Valuta in anticipo SSL, velocità del database, gestione cache e facilità di upgrade del piano.",
      "Una buona regola: monitorare il sito fin da subito e aumentare risorse prima che i rallentamenti impattino utenti e vendite.",
      "Con la configurazione giusta all'inizio, risparmi tempo operativo e riduci i problemi tecnici nel lungo periodo."
    ],
    productLinks: [
      {
        label: "Offerta Hosting AI² (pronto per WordPress)",
        url: "https://vedos.cz/en/webhosting/?ap=Lf2pCY"
      }
    ]
  }
];

export const getBlogPostBySlug = (slug?: string): BlogPost | undefined =>
  blogPosts.find((post) => post.slug === slug);

const WORDS_PER_MINUTE = 260;

const countWords = (text: string): number =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

export const getEstimatedReadingMinutes = (post: BlogPost): number => {
  const fullText = [post.title, post.excerpt, ...post.content].join(" ");
  const totalWords = countWords(fullText);
  return totalWords / WORDS_PER_MINUTE;
};
