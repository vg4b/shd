import { Language } from './translations';

interface TrustPage {
  title: string;
  description: string;
  heading: string;
  paragraphs: string[];
}

interface ContactPage extends TrustPage {
  operatorLabel: string;
  idLabel: string;
  addressLabel: string;
  emailLabel: string;
}

export const OPERATOR = {
  name: 'Bc. Václav Gabriel',
  companyId: '88350207',
  address: 'Krkoškova 37, Brno, Česká republika',
  email: 'shd@fixweb.cz',
};

export const aboutPage: Record<Language, TrustPage> = {
  cs: {
    title: 'O projektu | slevy-hosting-domeny.cz',
    description: 'Kdo stojí za webem slevy-hosting-domeny.cz, jak ověřujeme slevové kódy Vedos (WEDOS) a jak se web financuje.',
    heading: 'O projektu slevy-hosting-domeny.cz',
    paragraphs: [
      'Slevy-hosting-domeny.cz je nezávislý přehled slevových kódů na hostingové služby VEDOS (vedos.cz), které provozuje česká společnost WEDOS. Najdete tu kupóny na Hosting AI², Mailhosting AI², domény, virtuální servery VPS ON a VPS SSD, zálohovací úložiště Disk i kód na prodloužení služeb.',
      'Web provozuje Václav Gabriel, webový vývojář z Brna (FixWeb.cz). Každý kód před zveřejněním ověřujeme přímo v objednávkovém formuláři VEDOS: zkontrolujeme, na které tarify se sleva vztahuje, o kolik sníží cenu a do kdy platí. Když služba skončí nebo kód přestane platit, kupón z webu stáhneme a stránku aktualizujeme.',
      'Projekt se financuje přes partnerský (affiliate) program WEDOS. Když si přes náš odkaz objednáte službu, dostaneme provizi; vy přitom platíte stejně, s kupónem dokonce méně. Na výběr kódů ani na obsah článků nemá WEDOS vliv a nejsme oficiálním webem VEDOS ani WEDOS.',
    ],
  },
  sk: {
    title: 'O projekte | slevy-hosting-domeny.cz',
    description: 'Kto stojí za webom slevy-hosting-domeny.cz, ako overujeme zľavové kódy Vedos (WEDOS) a ako sa web financuje.',
    heading: 'O projekte slevy-hosting-domeny.cz',
    paragraphs: [
      'Slevy-hosting-domeny.cz je nezávislý prehľad zľavových kódov na hostingové služby VEDOS (vedos.cz), ktoré prevádzkuje česká spoločnosť WEDOS. Nájdete tu kupóny na Hosting AI², Mailhosting AI², domény, virtuálne servery VPS ON a VPS SSD, zálohovacie úložisko Disk aj kód na predĺženie služieb.',
      'Web prevádzkuje Václav Gabriel, webový vývojár z Brna (FixWeb.cz). Každý kód pred zverejnením overujeme priamo v objednávkovom formulári VEDOS: skontrolujeme, na ktoré tarify sa zľava vzťahuje, o koľko zníži cenu a do kedy platí. Keď služba skončí alebo kód prestane platiť, kupón z webu stiahneme a stránku aktualizujeme.',
      'Projekt sa financuje cez partnerský (affiliate) program WEDOS. Keď si cez náš odkaz objednáte službu, dostaneme províziu; vy pritom platíte rovnako, s kupónom dokonca menej. Na výber kódov ani na obsah článkov nemá WEDOS vplyv a nie sme oficiálnym webom VEDOS ani WEDOS.',
    ],
  },
  en: {
    title: 'About | slevy-hosting-domeny.cz',
    description: 'Who runs slevy-hosting-domeny.cz, how we verify Vedos (WEDOS) discount codes and how the site is funded.',
    heading: 'About slevy-hosting-domeny.cz',
    paragraphs: [
      'Slevy-hosting-domeny.cz is an independent overview of discount codes for VEDOS (vedos.cz) hosting services, run by the Czech company WEDOS. You will find coupons for Hosting AI², Mailhosting AI², domains, VPS ON and VPS SSD virtual servers, Disk backup storage and a renewal code.',
      'The site is run by Václav Gabriel, a web developer from Brno, Czech Republic (FixWeb.cz). Before publishing, every code is checked directly in the VEDOS order form: which plans it covers, how much it takes off the price and how long it is valid. When a service is discontinued or a code expires, we remove the coupon and update the page.',
      'The project is funded through the WEDOS affiliate programme. If you order a service through our link, we receive a commission; you pay the same price, or less with a coupon. WEDOS has no say over which codes we list or what our articles say, and this is not an official VEDOS or WEDOS website.',
    ],
  },
  pl: {
    title: 'O projekcie | slevy-hosting-domeny.cz',
    description: 'Kto prowadzi slevy-hosting-domeny.cz, jak sprawdzamy kody rabatowe Vedos (WEDOS) i jak finansowana jest strona.',
    heading: 'O projekcie slevy-hosting-domeny.cz',
    paragraphs: [
      'Slevy-hosting-domeny.cz to niezależny przegląd kodów rabatowych na usługi hostingowe VEDOS (vedos.cz), prowadzone przez czeską firmę WEDOS. Znajdziesz tu kupony na Hosting AI², Mailhosting AI², domeny, serwery wirtualne VPS ON i VPS SSD, magazyn kopii zapasowych Disk oraz kod na przedłużenie usług.',
      'Stronę prowadzi Václav Gabriel, programista stron internetowych z Brna (FixWeb.cz). Każdy kod przed publikacją sprawdzamy bezpośrednio w formularzu zamówienia VEDOS: których planów dotyczy, o ile obniża cenę i do kiedy jest ważny. Gdy usługa zostanie wycofana lub kod wygaśnie, usuwamy kupon i aktualizujemy stronę.',
      'Projekt jest finansowany z programu partnerskiego (affiliate) WEDOS. Jeśli zamówisz usługę przez nasz link, otrzymamy prowizję, a Ty zapłacisz tyle samo, z kuponem nawet mniej. WEDOS nie ma wpływu na wybór kodów ani treść artykułów i nie jest to oficjalna strona VEDOS ani WEDOS.',
    ],
  },
  de: {
    title: 'Über uns | slevy-hosting-domeny.cz',
    description: 'Wer slevy-hosting-domeny.cz betreibt, wie wir Vedos (WEDOS) Gutscheincodes prüfen und wie die Seite finanziert wird.',
    heading: 'Über slevy-hosting-domeny.cz',
    paragraphs: [
      'Slevy-hosting-domeny.cz ist eine unabhängige Übersicht über Gutscheincodes für die Hosting-Dienste von VEDOS (vedos.cz), betrieben vom tschechischen Unternehmen WEDOS. Sie finden hier Gutscheine für Hosting AI², Mailhosting AI², Domains, die virtuellen Server VPS ON und VPS SSD, den Backup-Speicher Disk sowie einen Verlängerungscode.',
      'Betrieben wird die Seite von Václav Gabriel, Webentwickler aus Brno, Tschechien (FixWeb.cz). Jeden Code prüfen wir vor der Veröffentlichung direkt im Bestellformular von VEDOS: für welche Tarife er gilt, wie viel er vom Preis abzieht und wie lange er gültig ist. Wird ein Dienst eingestellt oder läuft ein Code ab, entfernen wir den Gutschein und aktualisieren die Seite.',
      'Finanziert wird das Projekt über das Partnerprogramm (Affiliate) von WEDOS. Bestellen Sie über unseren Link, erhalten wir eine Provision; Sie zahlen denselben Preis, mit Gutschein sogar weniger. WEDOS hat keinen Einfluss auf die Auswahl der Codes oder den Inhalt der Artikel, und dies ist keine offizielle Website von VEDOS oder WEDOS.',
    ],
  },
  it: {
    title: 'Chi siamo | slevy-hosting-domeny.cz',
    description: 'Chi gestisce slevy-hosting-domeny.cz, come verifichiamo i codici sconto Vedos (WEDOS) e come si finanzia il sito.',
    heading: 'Chi siamo: slevy-hosting-domeny.cz',
    paragraphs: [
      "Slevy-hosting-domeny.cz è una panoramica indipendente dei codici sconto per i servizi di hosting VEDOS (vedos.cz), gestiti dall'azienda ceca WEDOS. Qui trovi coupon per Hosting AI², Mailhosting AI², domini, server virtuali VPS ON e VPS SSD, lo spazio di backup Disk e un codice per i rinnovi.",
      "Il sito è gestito da Václav Gabriel, sviluppatore web di Brno, Repubblica Ceca (FixWeb.cz). Prima della pubblicazione verifichiamo ogni codice direttamente nel modulo d'ordine VEDOS: a quali piani si applica, quanto riduce il prezzo e fino a quando è valido. Quando un servizio viene ritirato o un codice scade, rimuoviamo il coupon e aggiorniamo la pagina.",
      "Il progetto si finanzia con il programma di affiliazione WEDOS. Se ordini un servizio tramite il nostro link riceviamo una commissione, mentre tu paghi lo stesso prezzo, o meno con il coupon. WEDOS non influisce sulla scelta dei codici né sul contenuto degli articoli e questo non è un sito ufficiale VEDOS o WEDOS.",
    ],
  },
};

export const contactPage: Record<Language, ContactPage> = {
  cs: {
    title: 'Kontakt | slevy-hosting-domeny.cz',
    description: 'Kontakt na provozovatele webu slevy-hosting-domeny.cz: e-mail, IČO a adresa. Kam se obrátit s nefunkčním kódem a kam s dotazy k objednávce.',
    heading: 'Kontakt',
    operatorLabel: 'Provozovatel',
    idLabel: 'IČO',
    addressLabel: 'Adresa',
    emailLabel: 'E-mail',
    paragraphs: [
      'Narazili jste na slevový kód, který nefunguje, nebo na neaktuální informaci? Napište nám na e-mail níže – nejlépe s názvem služby, kódem a snímkem obrazovky z objednávky. Kódy průběžně ověřujeme, ale VEDOS může akci ukončit i před uvedeným datem platnosti, a každé upozornění nám pomůže web rychle opravit.',
      'Jsme nezávislý web se slevovými kódy, nikoli zákaznická podpora VEDOS nebo WEDOS. S dotazy k objednávce, fakturaci, technickému nastavení hostingu nebo domén se proto obracejte přímo na podporu VEDOS na vedos.cz, která má přístup k vašemu účtu. My vám rádi poradíme, který kupón se na jakou službu hodí.',
      'Ozvat se můžete i s nabídkou spolupráce nebo s nápadem na článek.',
    ],
  },
  sk: {
    title: 'Kontakt | slevy-hosting-domeny.cz',
    description: 'Kontakt na prevádzkovateľa webu slevy-hosting-domeny.cz: e-mail, IČO a adresa. Kam sa obrátiť s nefunkčným kódom a kam s otázkami k objednávke.',
    heading: 'Kontakt',
    operatorLabel: 'Prevádzkovateľ',
    idLabel: 'IČO',
    addressLabel: 'Adresa',
    emailLabel: 'E-mail',
    paragraphs: [
      'Narazili ste na zľavový kód, ktorý nefunguje, alebo na neaktuálnu informáciu? Napíšte nám na e-mail nižšie – najlepšie s názvom služby, kódom a snímkou obrazovky z objednávky. Kódy priebežne overujeme, ale VEDOS môže akciu ukončiť aj pred uvedeným dátumom platnosti, a každé upozornenie nám pomôže web rýchlo opraviť.',
      'Sme nezávislý web so zľavovými kódmi, nie zákaznícka podpora VEDOS alebo WEDOS. S otázkami k objednávke, fakturácii, technickému nastaveniu hostingu alebo domén sa preto obracajte priamo na podporu VEDOS na vedos.cz, ktorá má prístup k vášmu účtu. My vám radi poradíme, ktorý kupón sa hodí na akú službu.',
      'Ozvať sa môžete aj s ponukou spolupráce alebo s nápadom na článok.',
    ],
  },
  en: {
    title: 'Contact | slevy-hosting-domeny.cz',
    description: 'Contact the operator of slevy-hosting-domeny.cz: email, company ID and address. Where to report a broken code and where to ask about an order.',
    heading: 'Contact',
    operatorLabel: 'Operator',
    idLabel: 'Company ID (IČO)',
    addressLabel: 'Address',
    emailLabel: 'Email',
    paragraphs: [
      'Found a discount code that does not work, or information that is out of date? Email us at the address below – ideally with the service name, the code and a screenshot of the order. We check codes regularly, but VEDOS can end a promotion before the stated expiry date, and every report helps us fix the site quickly.',
      'We are an independent discount code website, not VEDOS or WEDOS customer support. For questions about an order, invoicing or the technical setup of hosting or domains, please contact VEDOS support at vedos.cz directly, as they can access your account. We are happy to advise which coupon fits which service.',
      'You can also get in touch about a partnership or an article idea.',
    ],
  },
  pl: {
    title: 'Kontakt | slevy-hosting-domeny.cz',
    description: 'Kontakt z operatorem slevy-hosting-domeny.cz: e-mail, numer firmy i adres. Gdzie zgłosić niedziałający kod, a gdzie pytać o zamówienie.',
    heading: 'Kontakt',
    operatorLabel: 'Operator',
    idLabel: 'Numer firmy (IČO)',
    addressLabel: 'Adres',
    emailLabel: 'E-mail',
    paragraphs: [
      'Trafiłeś na kod rabatowy, który nie działa, albo na nieaktualną informację? Napisz do nas na adres poniżej – najlepiej z nazwą usługi, kodem i zrzutem ekranu zamówienia. Kody sprawdzamy na bieżąco, ale VEDOS może zakończyć promocję przed podaną datą ważności, a każde zgłoszenie pomaga nam szybko poprawić stronę.',
      'Jesteśmy niezależną stroną z kodami rabatowymi, a nie obsługą klienta VEDOS czy WEDOS. W sprawie zamówień, faktur lub technicznej konfiguracji hostingu i domen kontaktuj się bezpośrednio z pomocą techniczną VEDOS na vedos.cz, która ma dostęp do Twojego konta. Chętnie doradzimy, który kupon pasuje do jakiej usługi.',
      'Możesz też napisać w sprawie współpracy lub pomysłu na artykuł.',
    ],
  },
  de: {
    title: 'Kontakt | slevy-hosting-domeny.cz',
    description: 'Kontakt zum Betreiber von slevy-hosting-domeny.cz: E-Mail, Firmennummer und Adresse. Wo Sie einen defekten Code melden und wo Sie Fragen zur Bestellung stellen.',
    heading: 'Kontakt',
    operatorLabel: 'Betreiber',
    idLabel: 'Firmennummer (IČO)',
    addressLabel: 'Adresse',
    emailLabel: 'E-Mail',
    paragraphs: [
      'Sie haben einen Gutscheincode gefunden, der nicht funktioniert, oder eine veraltete Information? Schreiben Sie uns an die unten stehende Adresse – am besten mit Dienstname, Code und einem Screenshot der Bestellung. Wir prüfen die Codes laufend, doch VEDOS kann eine Aktion auch vor dem angegebenen Ablaufdatum beenden, und jeder Hinweis hilft uns, die Seite schnell zu korrigieren.',
      'Wir sind eine unabhängige Gutscheinseite und nicht der Kundensupport von VEDOS oder WEDOS. Bei Fragen zu Bestellung, Rechnung oder der technischen Einrichtung von Hosting und Domains wenden Sie sich bitte direkt an den VEDOS-Support auf vedos.cz, der Zugriff auf Ihr Konto hat. Gerne beraten wir Sie, welcher Gutschein zu welchem Dienst passt.',
      'Sie können uns auch wegen einer Zusammenarbeit oder einer Artikelidee kontaktieren.',
    ],
  },
  it: {
    title: 'Contatti | slevy-hosting-domeny.cz',
    description: 'Contatti del gestore di slevy-hosting-domeny.cz: email, numero aziendale e indirizzo. Dove segnalare un codice non funzionante e dove chiedere informazioni su un ordine.',
    heading: 'Contatti',
    operatorLabel: 'Gestore',
    idLabel: 'Numero aziendale (IČO)',
    addressLabel: 'Indirizzo',
    emailLabel: 'Email',
    paragraphs: [
      "Hai trovato un codice sconto che non funziona o un'informazione non aggiornata? Scrivici all'indirizzo qui sotto, possibilmente con il nome del servizio, il codice e uno screenshot dell'ordine. Verifichiamo i codici regolarmente, ma VEDOS può terminare una promozione prima della data di scadenza indicata, e ogni segnalazione ci aiuta a correggere il sito in fretta.",
      "Siamo un sito indipendente di codici sconto, non l'assistenza clienti di VEDOS o WEDOS. Per domande su ordini, fatturazione o configurazione tecnica di hosting e domini contatta direttamente l'assistenza VEDOS su vedos.cz, che ha accesso al tuo account. Siamo felici di consigliarti quale coupon è adatto a quale servizio.",
      'Puoi scriverci anche per una collaborazione o un\'idea per un articolo.',
    ],
  },
};
