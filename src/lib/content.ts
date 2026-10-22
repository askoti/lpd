/**
 * Përmbajtja e faqes. Çdo pretendim për kapacitetet e firmës vjen nga faqja
 * ekzistuese ose nga fotot reale; gjërat e pakonfirmuara janë shkruar si pyetje
 * që klienti i sqaron me ne, jo si fakte. Listat "price" dhe "beforeOrder" janë
 * këshilla të përgjithshme të zanatit, jo premtime të firmës.
 */

export type Photo = { src: string; alt: string; width: number; height: number; caption: string };

/**
 * Vetëm foto reale të punës. Fotot stock/AI në /public nuk përdoren; aaa.jpg
 * (strehë çeliku për vetura) nuk përdoret sepse firma nuk ofron konstruksione çeliku.
 */
export const PHOTOS = {
  canopy: {
    src: "/strehe-llamarine-ulluqe.jpg",
    alt: "Shtëpi me strehë hyrjeje të veshur me llamarinë ngjyrë antracit, me ulluqe dhe gypa vertikalë në ngjyrë të errët",
    width: 1560,
    height: 2208,
    caption: "Strehë hyrjeje e veshur me llamarinë, me ulluqe dhe gypa vertikalë.",
  },
} satisfies Record<string, Photo>;

export type Service = {
  slug: string;
  index: string;
  title: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  card: string;
  /** Përgjigjja e drejtpërdrejtë në krye të faqes */
  answer: string;
  work: string[];
  forWhom: string[];
  /** Situatat kur klienti ka nevojë për këtë shërbim */
  problems: string[];
  /** Lidhje kontekstuale me shërbimet e tjera */
  related: { slug: string; why: string }[];
  price: string[];
  beforeOrder: string[];
  quote: string[];
  faq: { q: string; a: string }[];
  photo?: Photo;
};

export const SERVICES: Service[] = [
  {
    slug: "llamarine",
    index: "01",
    title: "Punime dhe montim i llamarinës",
    h1: "Punime dhe montim i llamarinës",
    metaTitle: "Montim i llamarinës për çati në Kosovë",
    metaDescription:
      "Matje, përpunim sipas përmasave dhe montim i llamarinës për çati, strehë dhe veshje. Pranojmë punë në të gjithë Kosovën. Ofertë pas matjeve: 044 636 753.",
    card: "Matje, përpunim sipas përmasave dhe montim i llamarinës për çati, strehë dhe detaje të objektit.",
    answer:
      "Llamarinë Punues Doni merret me punime me llamarinë nga fillimi deri në fund: matim në objekt, e përpunojmë llamarinën sipas përmasave dhe e montojmë në çati, strehë ose pjesë të tjera të objektit.",
    work: [
      "Matje në objekt para se të përgatitet oferta",
      "Përpunim i llamarinës sipas përmasave dhe kërkesave të projektit",
      "Montim i llamarinës në çati, sipas strukturës ekzistuese",
      "Veshje e strehëve dhe detajeve me llamarinë",
    ],
    forWhom: [
      "Shtëpi private që ndërtojnë ose rinovojnë çatinë",
      "Biznese dhe objekte afariste",
      "Objekte industriale dhe depo",
    ],
    problems: [
      "Çatia rrjedh, ose llamarina e vjetër është ndryshkur e shpuar",
      "Po ndërtoni shtëpi ose objekt dhe ju duhet mbulesa e çatisë",
      "Strehët dhe skajet e çatisë duhen veshur e mbyllur mirë",
      "Streha e hyrjes ose pjesë të fasadës duhen veshur me llamarinë",
    ],
    related: [
      { slug: "ulluqe", why: "Nëse po e ndërroni mbulesën, ulluqet planifikohen më mirë në të njëjtën kohë." },
      { slug: "panele-sanduic", why: "Për depo, hale dhe lokale ku çatia ose muret duhet të jenë edhe të izoluara." },
    ],
    price: [
      "Sipërfaqja e çatisë ose e veshjes, në metra katrorë",
      "Lloji, trashësia dhe ngjyra e llamarinës",
      "Forma e çatisë: sa kënde, kulme, lugje dhe depërtime (oxhaqe, dritare) ka",
      "A duhet hequr mbulesa e vjetër para montimit",
      "Lartësia e objektit dhe qasja për shkallë ose skelë",
      "Detajet shtesë, si strehët dhe veshjet anësore",
    ],
    beforeOrder: [
      "Kontrolloni strukturën nën mbulesë. Llamarina e re nuk e rregullon një konstruksion të kalbur ose të lëvizur.",
      "Pyesni si lidhet mbulesa e re me oxhakun, muret dhe dritaret e çatisë: aty rrjedh uji më shpesh.",
      "Zgjidhni ngjyrën duke pasur parasysh fasadën dhe ulluqet, që objekti të duket i njëtrajtshëm.",
      "Nëse çatia prek objektin e fqinjit, sqarojeni para fillimit të punës.",
    ],
    quote: [
      "Lokacioni i objektit (qyteti ose fshati)",
      "Çfarë punimi ju duhet: çati e re, rinovim, strehë apo veshje",
      "Përmasat e përafërta ose sipërfaqja në metra katrorë",
      "Disa foto të objektit ose të çatisë ekzistuese",
      "Nëse keni preferencë për ngjyrën ose llojin e llamarinës",
    ],
    faq: [
      {
        q: "A vini për matje para se të jepni ofertë?",
        a: "Po. Matjet dhe vlerësimi janë hapi i parë pas kontaktit. Pas matjeve ju japim ofertën dhe afatin e parashikuar.",
      },
      {
        q: "A mund të montohet llamarina mbi mbulesën e vjetër?",
        a: "Varet nga gjendja e mbulesës dhe e strukturës. Këtë e vlerësojmë në objekt. Nëse struktura nuk e mban peshën ose mbulesa e vjetër mban lagështi, është më mirë që të hiqet.",
      },
      {
        q: "Cilat ngjyra dhe lloje të llamarinës mund të zgjedh?",
        a: "Ngjyrën dhe llojin i sqarojmë për secilin projekt, sipas materialit në dispozicion dhe nevojës së objektit. Na tregoni preferencën tuaj kur kërkoni ofertë.",
      },
    ],
    photo: PHOTOS.canopy,
  },
  {
    slug: "panele-sanduic",
    index: "02",
    title: "Montim i paneleve sanduiç",
    h1: "Montim i paneleve sanduiç",
    metaTitle: "Montim i paneleve sanduiç në Kosovë",
    metaDescription:
      "Montim i paneleve sanduiç për çati dhe mure të objekteve afariste, halleve dhe depove. Pranojmë punë në të gjithë Kosovën. Thirrni 044 636 753.",
    card: "Montim i paneleve sanduiç për objekte afariste dhe industriale — matje, vendosje dhe përshtatje sipas projektit.",
    answer:
      "Montojmë panele sanduiç për objekte afariste dhe industriale. Kujdesemi për matjen, vendosjen dhe përshtatjen e paneleve sipas projektit, në mënyrë që mbulesa të jetë e mbyllur mirë dhe e qëndrueshme.",
    work: [
      "Matje dhe planifikim i vendosjes së paneleve",
      "Montim i paneleve sanduiç në objekt",
      "Përshtatje e paneleve sipas strukturës së objektit",
      "Përfundim i detajeve në skaje dhe lidhje",
    ],
    forWhom: [
      "Objekte afariste dhe dyqane",
      "Hale prodhimi dhe objekte industriale",
      "Depo dhe magazina",
    ],
    problems: [
      "Po ndërtoni depo, hale ose lokal dhe ju duhet mbulesë e izoluar që montohet shpejt",
      "Objekti ka mbulesë të vjetër pa izolim dhe humb ngrohtësinë",
      "Po zgjeroni një objekt afarist dhe ju duhen çati e mure të reja",
    ],
    related: [
      { slug: "ulluqe", why: "Edhe çatitë me panele kanë nevojë për ulluqe që e largojnë ujin nga muret." },
      { slug: "llamarine", why: "Për çati shtëpish, strehë dhe veshje ku nuk nevojitet shtresë izoluese." },
    ],
    price: [
      "Sipërfaqja e çatisë dhe/ose e mureve",
      "Lloji dhe trashësia e panelit",
      "Kush e siguron materialin: ju apo ne",
      "Lartësia e objektit dhe nevoja për pajisje ngritëse",
      "Numri i hapjeve: dyer, dritare, kapakë drite",
      "Detajet e skajeve, të kulmit dhe të lidhjeve",
    ],
    beforeOrder: [
      "Struktura mbajtëse duhet të jetë gati dhe e matur saktë para se të porositen panelet.",
      "Trashësia zgjidhet sipas përdorimit: një depo e pangrohur ka nevojë tjetër nga një objekt që ngrohet.",
      "Planifikoni hapjet për dyer dhe dritare që në fillim, para prerjes së paneleve.",
      "Sigurohuni që kamioni me panele mund të arrijë afër objektit dhe që ka vend për shkarkim.",
    ],
    quote: [
      "Lloji i objektit dhe për çfarë do të përdoret",
      "Sipërfaqja e përafërt e çatisë dhe/ose mureve",
      "A keni projekt ose skicë të objektit",
      "A i keni siguruar panelet apo kërkoni ofertë edhe për materialin",
      "Lokacioni dhe afati kur dëshironi të fillojë puna",
    ],
    faq: [
      {
        q: "Çfarë janë panelet sanduiç?",
        a: "Panelet sanduiç janë elemente ndërtimi me dy fletë metalike dhe një shtresë izoluese në mes. Përdoren shpesh për çati dhe mure të objekteve afariste, halleve dhe depove, sepse montohen shpejt dhe izolojnë objektin.",
      },
      {
        q: "A e siguroni edhe materialin?",
        a: "Kjo sqarohet për secilin projekt. Na tregoni nëse i keni panelet apo kërkoni ofertë edhe për materialin, dhe ne ju sqarojmë mundësitë.",
      },
      {
        q: "Sa zgjat montimi i paneleve?",
        a: "Varet nga sipërfaqja, numri i hapjeve dhe nga gatishmëria e strukturës mbajtëse. Pas matjeve ju japim afatin e parashikuar.",
      },
    ],
  },
  {
    slug: "ulluqe",
    index: "03",
    title: "Ulluqe dhe gypa vertikalë",
    h1: "Ulluqe metalike dhe gypa vertikalë",
    metaTitle: "Ulluqe metalike dhe gypa vertikalë në Kosovë",
    metaDescription:
      "Punim dhe montim i ulluqeve metalike dhe gypave vertikalë sipas çatisë suaj. Pranojmë punë në të gjithë Kosovën. Dërgoni foto në WhatsApp për ofertë.",
    card: "Punim dhe montim i ulluqeve metalike dhe gypave vertikalë, të përshtatura sipas çatisë dhe objektit.",
    answer:
      "Punojmë dhe montojmë ulluqe metalike të përshtatura sipas çatisë dhe strukturës së objektit, që uji i shiut të mblidhet nga çatia dhe të largohet si duhet përmes gypave vertikalë.",
    work: [
      "Matje e strehëve dhe e pjerrësisë së nevojshme",
      "Punim i ulluqeve sipas gjatësisë së strehëve",
      "Montim i ulluqeve dhe i gypave vertikalë",
    ],
    forWhom: [
      "Shtëpi private, të reja ose në rinovim",
      "Banesa, lokale dhe objekte afariste",
      "Objekte industriale dhe depo",
    ],
    problems: [
      "Uji i shiut derdhet mbi fasadë dhe e lag ose e njollos murin",
      "Ulluqet e vjetra rrjedhin në lidhje, janë përkulur ose kanë rënë",
      "Uji mblidhet te themelet ose para hyrjes",
      "Po përfundoni çatinë e re dhe ju duhen ulluqet",
    ],
    related: [
      { slug: "llamarine", why: "Nëse edhe mbulesa e çatisë është e vjetër, të dyja punët mund të bëhen bashkë." },
      { slug: "panele-sanduic", why: "Për objekte afariste dhe depo me çati nga panele sanduiç." },
    ],
    price: [
      "Gjatësia e strehëve në metra",
      "Numri i gypave vertikalë dhe i cepave të çatisë",
      "Materiali dhe ngjyra",
      "Lartësia e objektit",
      "A duhen hequr ulluqet e vjetra",
    ],
    beforeOrder: [
      "Mendoni ku do të derdhet uji: gypat vertikalë duhet ta largojnë atë nga muret dhe themelet.",
      "Kontrolloni skajin e çatisë ku fiksohen ulluqet; nëse është i dëmtuar, rregullohet para montimit.",
      "Zgjidhni ngjyrën bashkë me ngjyrën e çatisë dhe të fasadës.",
      "Nëse keni pemë afër çatisë, ulluqet mbushen më shpejt me gjethe dhe duhen pastruar më shpesh.",
    ],
    quote: [
      "Gjatësia e përafërt e strehëve në metra",
      "Sa gypa vertikalë ju duhen, ose sa cepa ka çatia",
      "Ngjyra e dëshiruar",
      "A ka ulluqe ekzistuese që duhen hequr",
      "Disa foto të çatisë nga jashtë",
    ],
    faq: [
      {
        q: "Pse janë të rëndësishme ulluqet e montuara mirë?",
        a: "Ulluqet largojnë ujin e shiut nga muret dhe themelet. Nëse nuk kanë pjerrësinë e duhur ose rrjedhin në lidhje, uji derdhet mbi fasadë dhe mund të dëmtojë muret dhe themelet me kohë.",
      },
      {
        q: "A mund t'i ndërroni vetëm ulluqet pa e prekur çatinë?",
        a: "Varet nga gjendja e strehës dhe e ulluqeve ekzistuese. Na dërgoni disa foto dhe ju tregojmë çfarë mund të bëhet.",
      },
      {
        q: "Sa gypa vertikalë i duhen një shtëpie?",
        a: "Varet nga sipërfaqja e çatisë që shkarkon në secilin ulluk dhe nga gjatësia e strehës. Numrin dhe vendin e gypave i përcaktojmë gjatë matjeve.",
      },
    ],
    photo: PHOTOS.canopy,
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** Nevoja e klientit → shërbimi që e zgjidh. */
export const NEEDS = [
  { need: "Çatia rrjedh ose llamarina e vjetër është ndryshkur", slug: "llamarine" },
  { need: "Po ndërtoni shtëpi dhe ju duhet mbulesa e çatisë ose e strehës", slug: "llamarine" },
  { need: "Po ndërtoni depo, hale ose lokal dhe ju duhen çati e mure të izoluara", slug: "panele-sanduic" },
  { need: "Uji i shiut derdhet mbi fasadë ose mblidhet te themelet", slug: "ulluqe" },
] as const;

export const PRICE_FACTORS = [
  "Sipërfaqja e punimit ose gjatësia e strehëve",
  "Lloji, trashësia dhe ngjyra e materialit",
  "Sa e ndërlikuar është çatia ose objekti",
  "Heqja e mbulesës ose e ulluqeve të vjetra",
  "Lartësia e objektit dhe qasja në të",
] as const;

export const QUOTE_CHECKLIST = [
  "Lokacionin e objektit (qyteti ose fshati)",
  "Llojin e punimit: çati, strehë, panele apo ulluqe",
  "Përmasat e përafërta: metra katrorë ose metra strehë",
] as const;

export const PROCESS_STEPS = [
  {
    title: "Na kontaktoni",
    description: "Na thirrni ose na shkruani në WhatsApp. Tregoni çfarë punimi ju duhet dhe ku ndodhet objekti.",
  },
  {
    title: "Matje dhe ofertë",
    description: "Sipas lokacionit caktojmë matjet në objekt, pastaj ju japim një ofertë të qartë me afatin e parashikuar.",
  },
  {
    title: "Përpunimi",
    description: "Materiali përpunohet sipas përmasave dhe kërkesave të projektit tuaj.",
  },
  {
    title: "Montimi",
    description: "E montojmë me kujdes dhe e përfundojmë punën me detajet e pastra.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Çfarë shërbimesh ofron Llamarinë Punues Doni?",
    a: "Punime dhe montim të llamarinës për çati, strehë dhe veshje; montim të paneleve sanduiç për objekte afariste dhe industriale; si dhe punim e montim të ulluqeve metalike dhe gypave vertikalë.",
  },
  {
    q: "Ku ndodheni?",
    a: "Baza jonë është në Podujevë. Lokacionin e saktë e gjeni në hartën më poshtë ose në Google Maps.",
  },
  {
    q: "A punoni në Prishtinë, Prizren, Pejë apo në qytete të tjera?",
    a: "Po. Pranojmë punë në të gjithë Kosovën, jo vetëm në Podujevë. Na tregoni lokacionin dhe detajet e punës në telefon ose WhatsApp, dhe ju konfirmojmë matjen dhe afatin për objektin tuaj.",
  },
  {
    q: "Si mund të kërkoj një ofertë?",
    a: "Na thirrni në 044 636 753 ose 046 150 933, ose na shkruani në WhatsApp në 046 150 933. Oferta përfundimtare jepet pas matjeve në objekt.",
  },
  {
    q: "Sa kohë zgjat një projekt?",
    a: "Varet nga madhësia e projektit, lloji i punimeve dhe kushtet në terren. Pas matjeve ju tregojmë kohën e parashikuar të përfundimit.",
  },
] as const;
