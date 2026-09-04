// ---------------------------------------------------------------------------
// NFLG — site content (English). Single source of truth for all copy & media.
// All facts/specs paraphrased from the official English site en.nflg.com.
// ---------------------------------------------------------------------------

export const IMG = {
  logo: '/img/logo.png',
  heroConcrete: '/img/hero-concrete.webp',
  heroAsphalt: '/img/hero-asphalt.webp',
  heroDryMortar: '/img/hero-drymortar.webp',
  heroSand: '/img/hero-sand.webp',
  heroMobile: '/img/hero-mobile.png',
  heroStatic: '/img/hero-static.webp',
  solWaste: '/img/hero-solwaste.webp',
  solGreen: '/img/hero-solgreen.png',
  conc1: '/img/conc-1.webp',
  asph1: '/img/asph-1.webp',
  dry1: '/img/dry-1.jpg',
  sand1: '/img/sand-1.jpg',
  mobile1: '/img/mobile-1.jpg',
  caseDaxing: '/img/case-daxing.webp',
  caseHebei: '/img/case-hebei.webp',
  greenHero: '/img/green-hero.webp',
  factory: '/img/factory.webp',
  contact: '/img/contact.webp',
  m1997: '/img/m1997.webp',
  m2003: '/img/m2003.webp',
  m2007: '/img/m2007.webp',
  m2015: '/img/m2015.webp',
  m2018: '/img/m2018.webp',
  m2022: '/img/m2022.webp',
} as const;

// ---------------------------------------------------------------- identity --
export const BRAND = {
  wordmarkA: 'NFLG',
  wordmarkB: 'SOUTH ROAD MACHINERY',
  cn: '南方路机',
  legal: 'Fujian South Highway Machinery Co., Ltd.',
  stock: '603280.SH',
  founded: 1997,
  headline: 'Defining a New Future for Material Processing',
  subhead:
    'Green building material processing & recycling system provider — one-stop comprehensive solutions and services.',
  motto: 'Be Professional, Be Specialized, Do Better, Go Further.',
  sectors: ['Material processing', 'Engineering mixing', 'Solid waste treatment'],
};

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'solutions', label: 'Solutions' },
  { id: 'about', label: 'About' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
] as const;

// Top navigation shown in the header (Home lives on the logo only).
export const HEADER_NAV = [
  { id: 'about', label: 'About Us' },
  { id: 'news', label: 'News' },
  { id: 'contact', label: 'Contact' },
] as const;

// "Products & Solutions" mega menu — labels copied from the official EN site (en.nflg.com).
export const DROPDOWN = {
  headline: 'Products & Solutions',
  equipment: [
    { label: 'Concrete Mixing Plant', to: '#/products/concrete' },
    { label: 'Asphalt Mixing Plant', to: '#/products/asphalt' },
    { label: 'Dry Mortar Mixing Plant', to: '#/products/dry-mortar' },
    { label: 'Aggregate shaping & sand making', to: '#/products/sand' },
    { label: 'Mobile crushing and screening', to: '#/products/mobile' },
    { label: 'Static crushing and screening', to: '#/products/static' },
  ],
  solutions: [
    { label: 'Overall solution for solid waste resource utilization', to: '#/solutions/waste' },
    { label: 'Green building materials overall solution', to: '#/solutions/green' },
  ],
} as const;

// ------------------------------------------------------------- contact info --
export const CONTACT = {
  salesTel: '+86 595 2290 5555',
  salesTelHref: 'tel:+8659522905555',
  afterSalesTel: '+86 595 2290 1111',
  afterSalesHref: 'tel:+8659522901111',
  hotline400: '400-887-7788',
  whatsapp: '+86 189 5976 5881',
  whatsappHref: 'https://wa.me/8618959765881',
  fax: '+86 595 2290 1888',
  address: 'NO.700, Tiyu Street, High-Tech Industrial Zone, Fengze, Quanzhou, Fujian, P.R. China 362021',
  addressShort: 'Quanzhou · Fujian · China',
  icp: '闽ICP备11015874号',
  // official enquiry hub (no email is published on en.nflg.com)
  officialContact: 'https://en.nflg.com/contact.htm',
};

export const SOCIALS = [
  { name: 'Facebook', url: 'https://www.facebook.com/nflgglobal' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/company/nflgglobal' },
  { name: 'Instagram', url: 'https://www.instagram.com/nflgglobal/' },
  { name: 'YouTube', url: 'https://www.youtube.com/channel/UC3EwzD1I4PPC6fHDQLFkgdQ' },
] as const;

// ------------------------------------------------------------------- stats --
export const STATS = [
  { value: '1997', label: 'Founded in Quanzhou, China' },
  { value: '1200+', label: 'Employees' },
  { value: '1200+', label: 'Authorized patents' },
  { value: '25%+', label: 'R&D personnel' },
  { value: '70+', label: 'Countries & regions served' },
  { value: '603280.SH', label: 'Listed on SSE main board' },
] as const;

// ---------------------------------------------------------- product lines --
export interface SpecRow { label: string; value: string }
export interface Metric { value: string; label: string }

export interface ProductLine {
  id: string;
  index: string;
  code: string;
  title: string;
  tagline: string;
  intro: string;
  image: string;
  accent: string;
  url: string;
  metrics: Metric[];
  features: string[];
  spec: SpecRow[];
}

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: 'concrete',
    index: '01',
    code: 'HZS',
    title: 'Concrete Mixing Plant',
    tagline: 'Wisdom leads the unmanned mixing industrial park.',
    intro:
      'Commercial & engineering concrete mixing plants from modular container-ready units to high-output top-mounted stations — built for precise weighing, low dust and low noise, with twin-shaft mixing that never lets material stick to the shaft.',
    image: IMG.heroConcrete,
    accent: '#E60012',
    url: 'https://en.nflg.com/product/64.htm',
    metrics: [
      { value: '300 m³/h', label: 'Top output (HZS360D)' },
      { value: 'JS6000', label: 'Twin-shaft mixer' },
      { value: 'Low dust / noise', label: 'Green station' },
    ],
    features: [
      'HZS-D top-mounted series: HZS180D – HZS360D, 150 – 300 m³/h theoretical productivity',
      'HZS Modular M-series: 60 – 210 m³/h, container design for quick overseas installation & relocation',
      'Dual-computer synchronization with remote service — avoid downtime',
      'Options for nuclear-power, high-speed-rail and offshore engineering',
    ],
    spec: [
      { label: 'Series', value: 'HZS180D · HZS240D · HZS270D · HZS300D · HZS360D' },
      { label: 'Output', value: '150 / 200 / 225 / 250 / 300 m³/h' },
      { label: 'Mixer', value: 'JS3000 · JS4000 · JS4500 · JS5000 · JS6000' },
      { label: 'Mixer power', value: 'up to 420 kW' },
      { label: 'Reference', value: 'GB/T 9142-2021' },
    ],
  },
  {
    id: 'asphalt',
    index: '02',
    code: 'LBGZ',
    title: 'Asphalt Mixing Plant',
    tagline: 'High-quality asphalt mixture production — hot recycling integrated.',
    intro:
      'Integrated virgin + reclaimed-asphalt plants with counter-flow recycling drums, patented low-energy drying and intelligent CNC burners — the choice for premium asphalt mixtures and sustainable road maintenance.',
    image: IMG.heroAsphalt,
    accent: '#FF453A',
    url: 'https://en.nflg.com/product/4211.htm',
    metrics: [
      { value: '400 t/h', label: 'Top rated capacity (LBGZ5000)' },
      { value: '≥95%', label: 'Screening efficiency' },
      { value: '10%', label: 'Energy saved by patented drum' },
    ],
    features: [
      'LBGZ series: 160 – 400 t/h with hot-mix silos up to 30+30 m³',
      'Counter-flow heating of recycled material — high thermal efficiency, low consumption',
      'Patented drying drum technology saves up to 10% energy',
      'Intelligent CNC burner with patented aggregate-temperature measurement',
    ],
    spec: [
      { label: 'Series', value: 'LBGZ2000 · LBGZ3000 · LBGZ4000 · LBGZ5000' },
      { label: 'Rated capacity', value: '160 / 240 / 320 / 400 t/h' },
      { label: 'Hot-mix silo', value: '14+14 … 30+30 m³' },
      { label: 'Recycling drum', value: 'up to 2.5 × 14 m' },
      { label: 'Screening efficiency', value: '≥ 95%' },
    ],
  },
  {
    id: 'dry-mortar',
    index: '03',
    code: 'FBT',
    title: 'Dry-Mortar Mixing Plant',
    tagline: 'The choice of leading mortar companies domestically and internationally.',
    intro:
      'Tower-type dry-mix mortar plants with plough mixing systems, precision dosing to 1:10,000, and drying technology that discharges below 0.5% moisture — from economic units to 42 m high-capacity towers.',
    image: IMG.heroDryMortar,
    accent: '#FF2D55',
    url: 'https://en.nflg.com/product/41.htm',
    metrics: [
      { value: '110 t/h', label: 'Top output (FBT6000)' },
      { value: '1:10000', label: 'Mixing ratio capability' },
      { value: '42 m', label: 'Tower height' },
    ],
    features: [
      'FBT tower / FBJ step / FBC workshop / FBE economic / FBK quick-install series',
      'Plough mixing system accurate to a 1:10,000 mixing ratio',
      'Drying drum: discharge moisture < 0.5%, temperature < 65 °C',
      'Automatic packaging and palletizing options',
    ],
    spec: [
      { label: 'Series', value: 'FBT1200 … FBT6000' },
      { label: 'Capacity', value: '10 – 20 up to 80 – 110 t/h' },
      { label: 'Installed power', value: '240 – 390 kW' },
      { label: 'Tower height', value: 'up to 42 m' },
    ],
  },
  {
    id: 'sand',
    index: '04',
    code: 'V7',
    title: 'Aggregate Shaping & Sand Making',
    tagline: 'Sand made to the standard of major engineering projects.',
    intro:
      'Stone-on-stone vertical-shaft crushing with air screening delivers dry, precisely graded manufactured sand — fineness modulus stable to ±0.1 — for concrete aggregates on national mega-projects.',
    image: IMG.heroSand,
    accent: '#FF3B30',
    url: 'https://en.nflg.com/product/25.htm',
    metrics: [
      { value: '150 t/h', label: 'Top feed (V7-150)' },
      { value: '±0.1', label: 'Fineness-modulus stability' },
      { value: '≥99%', label: 'Dust removal efficiency' },
    ],
    features: [
      'V7-60 / V7-100 / V7-150 dry sand-making systems',
      'Fineness modulus stability ±0.1 vs. national standard ±0.2',
      'Dust removal efficiency ≥ 99%; emission concentration ≤ 20 mg/m³',
      'Rotor life 5× that of ordinary rotors; sand-formation rate up to 80%',
    ],
    spec: [
      { label: 'Models', value: 'V7-60 · V7-100 · V7-150' },
      { label: 'Max feed', value: '60 / 100 / 150 t/h' },
      { label: 'Installed power', value: '430 / 800 / 980 kW' },
      { label: 'Crushers', value: 'US7-474H / US7-636H' },
      { label: 'Emission', value: '≤ 20 mg/m³ dust' },
    ],
  },
  {
    id: 'mobile',
    index: '05',
    code: 'NFJ',
    title: 'Mobile Crushing & Screening',
    tagline: 'Multiple power modes, multiple movement modes.',
    intro:
      'Tracked and wheeled jaw, cone and screen plants engineered for granite, basalt and diabase — diesel, electric or dual-power, moved on tracks, wheels or trailers to wherever the job is.',
    image: IMG.heroMobile,
    accent: '#C7000B',
    url: 'https://en.nflg.com/product/88.htm',
    metrics: [
      { value: '750 t/h', label: 'Top throughput (NFJ1480)' },
      { value: 'Electric', label: 'E-series & dual power' },
      { value: '70 t', label: 'Heaviest tracked unit' },
    ],
    features: [
      'NFJ tracked jaw crushers: 350 – 750 t/h across 1060 → 1480 models',
      'NFJ960DP dual-power & E-series all-electric versions',
      'NFW wheeled, frame-mounted and tracking variants',
      'Purpose-built for granite, basalt and diabase hard rock',
    ],
    spec: [
      { label: 'Models', value: 'NFJ1060 · NFJ1175 · NFJ1280 · NFJ1480' },
      { label: 'Feed opening', value: '1000×660 … 1400×820 mm' },
      { label: 'Max feed size', value: '550 – 700 mm' },
      { label: 'Throughput', value: '350 / 475 / 610 / 750 t/h' },
      { label: 'Operating weight', value: '36 – 80 t' },
    ],
  },
  {
    id: 'static',
    index: '06',
    code: 'ST',
    title: 'Static Crushing & Screening',
    tagline: 'Intelligent, low-carbon fixed crushing and screening.',
    intro:
      'Fixed crushing & screening plants and their key components — jaw crushers, circular vibrating screens, scrubbers and sand-recovery units — engineered for intelligent, low-carbon aggregate production.',
    image: IMG.heroStatic,
    accent: '#B00011',
    url: 'https://en.nflg.com/product/4305.htm',
    metrics: [
      { value: 'JW series', label: 'Jaw crushers' },
      { value: 'NYK', label: 'Circular vibrating screens' },
      { value: 'Full plant', label: 'Turnkey fixed lines' },
    ],
    features: [
      'JW-series jaw crushers and NYK circular vibrating screens',
      'XSJ stone scrubbers, FWB bucket-wheel sand recovery, NZK/TSS dewatering screens',
      'Component-level sales or complete turnkey plant engineering',
      'Smart control for low-carbon, unmanned operation',
    ],
    spec: [
      { label: 'Crushers', value: 'JW jaw crusher series' },
      { label: 'Screens', value: 'NYK circular vibrating · NZK/TSS dewatering' },
      { label: 'Washing', value: 'XSJ scrubber · FWB sand recovery' },
      { label: 'Deployment', value: 'Turnkey static plants' },
    ],
  },
];

// -------------------------------------------------------------- solutions --
export interface Solution {
  id: string;
  index: string;
  title: string;
  tagline: string;
  intro: string;
  image: string;
  url: string;
  bullets: { title: string; text: string }[];
}

export const SOLUTIONS: Solution[] = [
  {
    id: 'waste',
    index: '01',
    title: 'Solid Waste Resource Utilization',
    tagline: 'From diverse solid waste to green building materials — high-value recycling.',
    intro:
      'End-to-end systems that turn construction & demolition waste, residual sludge and complex soils into graded aggregates, recycled concrete and inorganic mixtures — closing the loop on urban material flows.',
    image: IMG.solWaste,
    url: 'https://en.nflg.com/product/solution/gufeiziyuanhua.htm',
    bullets: [
      {
        title: 'C&D waste',
        text: 'Multi-stage impurity removal producing clean, saleable recycled aggregate.',
      },
      {
        title: 'Residual sludge',
        text: 'Granulation & recycling solutions that give mud cake a second life.',
      },
      {
        title: 'Complex soil',
        text: 'Improvement and fluidized-solidification systems for difficult in-situ materials.',
      },
      {
        title: 'Proven scale',
        text: 'Beijing Daxing park treats 1,000,000 t/y — recycled concrete + 700,000 t inorganic mixture.',
      },
    ],
  },
  {
    id: 'green',
    index: '02',
    title: 'Green Building Materials Solution',
    tagline: 'One-stop comprehensive solutions and services.',
    intro:
      'Material processing, engineering mixing and construction-waste treatment combined into a circular building-materials ecology — with 5G IoT powering a green, intelligent industrial park.',
    image: IMG.solGreen,
    url: 'https://en.nflg.com/product/solution/lvsejiancai.htm',
    bullets: [
      {
        title: 'Circular ecology',
        text: 'Virgin + recycled aggregates and mixes in one integrated campus.',
      },
      {
        title: '5G IoT',
        text: 'Smart control and digital management across the whole park.',
      },
      {
        title: 'Six configurations',
        text: 'Combinable 0.1 – 0.6 plants: concrete, crushing, sand, mortar, asphalt recycling, stabilized soil.',
      },
      {
        title: 'One-stop',
        text: 'Engineering, equipment, commissioning, training and after-sales service.',
      },
    ],
  },
];

// -------------------------------------------------------------- milestones --
export interface Milestone { year: string; title: string; note: string; image?: string }

export const MILESTONES: Milestone[] = [
  { year: '1980', title: 'The road begins', note: 'NFLG’s founder starts in asphalt mixing — China’s first double-drum mobile intermittent asphalt plant.', image: undefined },
  { year: '1997', title: 'Company founded', note: 'Fujian South Highway Machinery Co., Ltd. (NFLG) is established in Quanzhou, focused on engineering mixing.', image: IMG.m1997 },
  { year: '2003', title: 'First twin-spiral plant', note: 'China’s first twin-spiral concrete mixing plant leaves the NFLG factory.', image: IMG.m2003 },
  { year: '2007', title: 'Export to Italy', note: 'The first domestic LB2000 asphalt plant is exported to Italy — the start of global reach.', image: IMG.m2007 },
  { year: '2015', title: 'Hong Kong–Zhuhai–Macao Bridge', note: 'NFLG supplies high-quality aggregates for the world’s longest sea crossing.', image: IMG.m2015 },
  { year: '2016', title: 'Circular economy pioneer', note: 'Beijing Daxing C&D-waste project and the first asphalt plant shipped to Sweden.', image: undefined },
  { year: '2018', title: 'Nuclear-grade mixing', note: 'First domestic-brand concrete plant for the nuclear power industry.', image: IMG.m2018 },
  { year: '2022', title: 'Public listing', note: 'NFLG lists on the Shanghai Stock Exchange main board (603280.SH), repositioned to green recycling building materials.', image: IMG.m2022 },
  { year: '2023', title: 'Electric mobile range', note: 'E-series electric tracked mobile crushers launch across the world.', image: undefined },
  { year: '2024', title: '20 years of hot recycling', note: 'China celebrates two decades of hot-mix asphalt recycling — started by NFLG equipment.', image: undefined },
];

// ----------------------------------------------------------------- honors --
export const HONORS = [
  'China Top 100 Mining Machinery Manufacturers',
  'China Top 50 Specialized Construction & Mining Machinery Manufacturers',
  'Top 100 Private Enterprises of Quanzhou (#51, 2023)',
  'Fujian Province Premium Mining Brand',
  'Mining Equipment Product of the Year — NFC1100RSE',
  'Outstanding Asphalt Mixing Equipment Manufacturer',
  '2023 Premixed Mortar Industry Influential Brand',
  'National Enterprise Technology R&D Center',
  'Post-doctoral research station',
];

// ------------------------------------------------------------------- news --
export interface NewsItem { title: string; date: string; cat: string; url: string }

export const NEWS: NewsItem[] = [
  { title: 'Perfect Concrete Starts with Mixing', date: '2026-08-21', cat: 'NFLG News', url: 'https://en.nflg.com/news/113104.htm' },
  { title: 'NFLG NFJ960DP Dual-Power Mobile Jaw Crusher', date: '2026-08-03', cat: 'NFLG News', url: 'https://en.nflg.com/news/113089.htm' },
  { title: 'NFLG NFS550CZ Flip-Flow Screen', date: '2026-07-28', cat: 'NFLG News', url: 'https://en.nflg.com/news/113085.htm' },
  { title: 'NFJ960DP delivers tangible benefits in demanding environments', date: '2026-07-22', cat: 'NFLG News', url: 'https://en.nflg.com/news/113081.htm' },
  { title: 'People of NFLG | Every Journey Starts Somewhere', date: '2026-07-18', cat: 'People', url: 'https://en.nflg.com/news/113080.htm' },
  { title: 'Cleaner Aggregates. Better Result.', date: '2026-07-15', cat: 'NFLG News', url: 'https://en.nflg.com/news/113078.htm' },
  { title: 'Precision in every screen. Performance in every tonne.', date: '2026-07-14', cat: 'NFLG News', url: 'https://en.nflg.com/news/113076.htm' },
  { title: 'Compact by Design. Built to Perform.', date: '2026-07-11', cat: 'NFLG News', url: 'https://en.nflg.com/news/113075.htm' },
];

// news categories the official site uses
export const NEWS_CATS = ['All', 'NFLG News', 'People'];

// ------------------------------------------------------------ page images --
export const PAGE_IMAGES = {
  homePlantGallery: [IMG.conc1, IMG.asph1, IMG.dry1, IMG.sand1, IMG.mobile1],
};
