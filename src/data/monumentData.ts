export const ARTICLE_SLUGS = [
  'visibility-is-not-the-problem-perception-is',
  'prepd-manipal-fresh-meals-real-people',
  'inside-kulture-pro-boxing-fight-nights',
  'your-digital-storefront-nair-construction',
  'mash-bloc-creating-identity-before-product',
  'uva-meridian-bay-destination-weddings',
  'the-create-playbook-clear-over-clever',
] as const;

export type ArticleSlug = (typeof ARTICLE_SLUGS)[number];

export type PageRoute =
  | '/'
  | '/work'
  | '/about'
  | '/team'
  | '/talent'
  | '/casting'
  | '/press'
  | '/privacy-policy'
  | `/${ArticleSlug}`;

export type DrawerIndex = 0 | 1 | 2 | 3 | 4;

export type PressCategory = 'Behind The Scenes' | 'Insights' | 'Client Drops';

export const MONUMENT_MEDIA = {
  heroSizzleMp4: 'https://monument.tv/wp-content/uploads/2025/08/Monument-Sizzle_15s-Loop-2.mp4',
  heroSizzleVimeoId: '1103544820',
  navDrawerPhoto:
    'https://monument.tv/wp-content/uploads/2026/05/IMG_0216-scaled-e1778796461264.webp',
  aboutTeamBanner: 'https://monument.tv/wp-content/uploads/2025/08/team-1536x1025.webp',
  utahFull: `${import.meta.env.BASE_URL}images/manipal-layer-0.webp`,
  utahThird: `${import.meta.env.BASE_URL}images/manipal-layer-1.webp`,
  utahSecond: `${import.meta.env.BASE_URL}images/manipal-layer-2.webp`,
  utahFirst: `${import.meta.env.BASE_URL}images/manipal-layer-3.webp`,
};

export const MONUMENT_INFO = {
  name: 'CREATE Studios',
  handle: '@notcreating',
  address: 'MANIPAL, UDUPI, KARNATAKA 576104, INDIA',
  email: 'HELLO@NOTCREATING.COM',
  timezone: 'Asia/Kolkata',
  tzLabel: 'IST',
  tagline: ['Building brands', 'people value'],
  socials: [
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/notcreating/' },
    { label: 'VIMEO', href: 'https://vimeo.com/notcreating' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/company/notcreating/' },
  ],
};

export const MONUMENT_NAV: { label: string; route: PageRoute }[] = [
  { label: 'WORK', route: '/work' },
  { label: 'ABOUT', route: '/about' },
  { label: 'TEAM', route: '/team' },
  { label: 'TALENT', route: '/talent' },
  { label: 'JOURNAL', route: '/press' },
];

export const CREATE_CLIENTS: { name: string; tag: string; style: 'display' | 'serif' | 'boxed' | 'italic' }[] = [
  { name: "PREP'D", tag: 'D2C MEAL PREP', style: 'display' },
  { name: 'INSIDE KULTURE', tag: 'PRO BOXING', style: 'boxed' },
  { name: 'UVA MERIDIAN', tag: 'RESORT & WEDDINGS', style: 'serif' },
  { name: 'NAIR CONSTRUCTION', tag: 'EST. 1958', style: 'display' },
  { name: 'MASH BLOC', tag: 'STREETWEAR', style: 'italic' },
  { name: 'EWA PROPERTIES', tag: 'LUXURY VILLAS', style: 'serif' },
  { name: 'MOVE COMMUNITY', tag: 'OUTDOOR & RUN', style: 'boxed' },
  { name: '@NOTCREATING', tag: 'MANIPAL · UDUPI', style: 'italic' },
];

export interface TeamMember {
  num: string;
  name: string;
  role: string;
  image: string | null;
}

export const FEATURED_TEAM_HOME: TeamMember[] = [
  {
    num: '1',
    name: 'Member 01',
    role: 'Founder & Creative Director',
    image: 'https://monument.tv/wp-content/uploads/2025/08/marty-patch.webp',
  },
  {
    num: '2',
    name: 'Member 02',
    role: 'Head of Brand Strategy',
    image: 'https://monument.tv/wp-content/uploads/2025/08/ashley-hamen-1-e1789759250709.webp',
  },
  {
    num: '3',
    name: 'Member 03',
    role: 'Business Automation Lead',
    image: 'https://monument.tv/wp-content/uploads/2025/08/kevin-blood.webp',
  },
  {
    num: '4',
    name: 'Member 04',
    role: 'Executive Producer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/nancy-moore.webp',
  },
  {
    num: '5',
    name: 'Member 05',
    role: 'Film & Motion Director',
    image: 'https://monument.tv/wp-content/uploads/2025/08/sean-baker.webp',
  },
  {
    num: '6',
    name: 'Member 06',
    role: 'Co-Founder & Design Lead',
    image: 'https://monument.tv/wp-content/uploads/2025/08/jessica-patch.webp',
  },
];

export const TEAM_SLIDES: TeamMember[] = [
  {
    num: '1',
    name: 'MEMBER 01',
    role: 'Founder & Creative Director',
    image: 'https://monument.tv/wp-content/uploads/2025/08/marty-patch.webp',
  },
  {
    num: '2',
    name: 'MEMBER 02',
    role: 'Co-Founder & Design Lead',
    image: 'https://monument.tv/wp-content/uploads/2025/08/jessica-patch.webp',
  },
  {
    num: '3',
    name: 'MEMBER 03',
    role: 'Business Automation Lead',
    image: 'https://monument.tv/wp-content/uploads/2025/08/kevin-blood.webp',
  },
  {
    num: '4',
    name: 'MEMBER 04',
    role: 'Executive Producer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/nancy-moore.webp',
  },
  {
    num: '5',
    name: 'MEMBER 05',
    role: 'Head of Brand Strategy',
    image: 'https://monument.tv/wp-content/uploads/2025/08/ashley-hamen-1-e1789759250709.webp',
  },
  {
    num: '6',
    name: 'MEMBER 06',
    role: 'Film & Motion Director',
    image: 'https://monument.tv/wp-content/uploads/2025/08/sean-baker.webp',
  },
];

export const REST_OF_TEAM: TeamMember[] = [
  {
    num: '01',
    name: 'Team Member 01',
    role: 'Finance & Ops Manager',
    image: 'https://monument.tv/wp-content/uploads/2025/08/Alexandra-laiz.webp',
  },
  {
    num: '02',
    name: 'Team Member 02',
    role: 'Content Strategist',
    image: 'https://monument.tv/wp-content/uploads/2025/08/Ashley-Cabulagan.webp',
  },
  {
    num: '03',
    name: 'Team Member 03',
    role: 'Camera Operator',
    image: 'https://monument.tv/wp-content/uploads/2025/08/bryan-mccallson.webp',
  },
  {
    num: '04',
    name: 'Team Member 04',
    role: 'Assistant Editor',
    image: 'https://monument.tv/wp-content/uploads/2025/08/cody-muehlstine.webp',
  },
  {
    num: '05',
    name: 'Team Member 05',
    role: 'Senior Editor',
    image: 'https://monument.tv/wp-content/uploads/2025/08/danny-hunt.webp',
  },
  {
    num: '06',
    name: 'Team Member 06',
    role: 'Lead Producer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/elizabeth-mathis.webp',
  },
  {
    num: '07',
    name: 'Team Member 07',
    role: 'Studio Coordinator',
    image: 'https://monument.tv/wp-content/uploads/2025/08/genevieve-purdy.webp',
  },
  {
    num: '08',
    name: 'Team Member 08',
    role: 'Production Assistant',
    image: 'https://monument.tv/wp-content/uploads/2025/08/grace-moore.webp',
  },
  {
    num: '09',
    name: 'Team Member 09',
    role: 'Motion Designer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/jed-hansen.webp',
  },
  {
    num: '10',
    name: 'Team Member 10',
    role: 'Head of Production',
    image: 'https://monument.tv/wp-content/uploads/2025/08/john-williams.webp',
  },
  {
    num: '11',
    name: 'Team Member 11',
    role: 'Automation Specialist',
    image: 'https://monument.tv/wp-content/uploads/2025/08/laudith-miles.webp',
  },
  {
    num: '12',
    name: 'Team Member 12',
    role: 'Creative Producer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/lautel-myler.webp',
  },
  {
    num: '13',
    name: 'Team Member 13',
    role: 'Motion Editor',
    image: 'https://monument.tv/wp-content/uploads/2025/08/morgan-akana.webp',
  },
  {
    num: '14',
    name: 'Team Member 14',
    role: 'Director of Photography',
    image: 'https://monument.tv/wp-content/uploads/2025/08/pitch-patch.webp',
  },
  {
    num: '15',
    name: 'Team Member 15',
    role: 'Growth & Performance',
    image: 'https://monument.tv/wp-content/uploads/2025/08/shulina-schnoor.webp',
  },
  {
    num: '16',
    name: 'Team Member 16',
    role: 'Web Developer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/taylor-lyman.webp',
  },
  {
    num: '17',
    name: 'Team Member 17',
    role: 'Executive Producer',
    image: 'https://monument.tv/wp-content/uploads/2025/08/trey-tagliaferri.webp',
  },
  { num: '18', name: 'Team Member 18', role: 'Production Assistant', image: null },
  { num: '19', name: 'Team Member 19', role: 'Colorist & Editor', image: null },
];

export interface TrailerShowcase {
  id: string;
  title: string;
  subtitle: string;
  copy: string;
  videoMp4: string;
  vimeoId: string;
  network: string;
}

export const WORK_TRAILERS: TrailerShowcase[] = [
  {
    id: 'prepd',
    title: "PREP'D",
    subtitle: 'D2C BRANDING & REELS · MANIPAL',
    copy: "Fresh meals. Real people. No shortcuts. Manipal gives you too many choices already—food doesn't have to be one of them. From raw behind-the-scenes delivery vlogs to high-engagement launch reels and viral meme carousels built for student culture.",
    videoMp4: 'https://monument.tv/wp-content/uploads/2025/08/Botched-Homes-Trailer.mp4',
    vimeoId: '1103549721',
    network: '@PREPD.LIFE',
  },
  {
    id: 'inside-kulture',
    title: 'INSIDE KULTURE',
    subtitle: 'PRO FIGHT NIGHTS · MANIPAL',
    copy: "High-octane event films and social momentum for Indian Boxing Council pro fight nights—capturing the energy, crowd roar, and raw moments you would've never experienced before.",
    videoMp4: 'https://monument.tv/wp-content/uploads/2025/08/Artful_15s-Loop.mp4',
    vimeoId: '1103555051',
    network: '@INSIDEKULTURE',
  },
  {
    id: 'uva-meridian',
    title: 'UVA MERIDIAN',
    subtitle: 'HOSPITALITY & WEDDINGS · UDUPI',
    copy: 'If your wedding mood board looks anything like this, you already know where to book. Destination wedding positioning, editorial cinema, and social direction for Uva Meridian Bay Resort.',
    videoMp4: 'https://monument.tv/wp-content/uploads/2025/08/The-Piece-Maker_15s-Loop.mp4',
    vimeoId: '1087147687',
    network: '@UVAMERIDIANBAYRESORT',
  },
];

export interface ShowCard {
  id: string;
  title: string;
  image: string;
  vimeoId: string;
}

export const MONUMENT_COLLECTION: ShowCard[] = [
  {
    id: 'prepd-vlogs',
    title: "PREP'D VLOGS",
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-1-1.webp',
    vimeoId: '443170138',
  },
  {
    id: 'inside-kulture',
    title: 'INSIDE KULTURE',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-2-1.webp',
    vimeoId: '704626700',
  },
  {
    id: 'uva-meridian-bay',
    title: 'UVA MERIDIAN BAY',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-9.webp',
    vimeoId: '1103555793',
  },
  {
    id: 'nair-construction',
    title: 'NAIR CONSTRUCTION',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-6.webp',
    vimeoId: '1103553720',
  },
  {
    id: 'mash-bloc',
    title: 'MASH BLOC',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-3.webp',
    vimeoId: '1103554264',
  },
  {
    id: 'ewa-velika-villa',
    title: 'EWA VELIKA VILLA',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-7.webp',
    vimeoId: '1111793240',
  },
  {
    id: 'move-community',
    title: 'MOVE COMMUNITY',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-4.webp',
    vimeoId: '1103546401',
  },
  {
    id: 'digital-storefronts',
    title: 'DIGITAL STOREFRONTS',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-8.webp',
    vimeoId: '1103547058',
  },
  {
    id: 'automation-systems',
    title: 'AUTOMATION SYSTEMS',
    image: 'https://monument.tv/wp-content/uploads/2025/08/work-5.webp',
    vimeoId: '1103546664',
  },
  {
    id: 'manipal-experience',
    title: 'MANIPAL EXPERIENCE',
    image: 'https://monument.tv/wp-content/uploads/2026/09/CraigKAS2026-1536x900.webp',
    vimeoId: '1227857053',
  },
];

export const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'STRATEGY & CONTENT',
    serif: 'Clear > clever.',
    copy: 'Brand Strategy (No direction? No point.), Social Media (We build presence, not posts.), and Content Marketing (Content that actually works.)—structured to make people care, stay, and act.',
    image: 'https://monument.tv/wp-content/uploads/2025/08/steps-1.webp',
  },
  {
    num: '02',
    title: 'DESIGN & VISUALS',
    serif: 'Perception is everything.',
    copy: 'Visibility is not the problem—perception is. We craft visuals that speak, high-converting digital storefronts, and identity before product so strong brands command attention and value.',
    image: 'https://monument.tv/wp-content/uploads/2025/08/steps-2.webp',
  },
  {
    num: '03',
    title: 'SYSTEMS & SCALE',
    serif: 'Growth that compounds.',
    copy: 'Performance Marketing (Data meets execution.), Email & Business Automation Systems (Systems that sell.), and Influencer Marketing (No fluff, just impact.)—turning momentum into repeatable growth.',
    image: 'https://monument.tv/wp-content/uploads/2025/08/steps-3.webp',
  },
];

export const CREATE_SERVICES_AND_PROCESS = [
  {
    label: '01 — UNDERSTAND',
    subtitle: 'No assumptions.',
    copy: 'We dive straight into your market, audience perception, and bottlenecks before designing a single pixel or shooting a single frame.',
  },
  {
    label: '02 — STRATEGIZE',
    subtitle: 'Clear > clever.',
    copy: 'Every brand needs a sharp spine: clear positioning, structured content pillars, and high-converting digital funnels built to sell.',
  },
  {
    label: '03 — CREATE',
    subtitle: 'Work that cuts through.',
    copy: 'Identity before product, editorial reels, digital storefronts like Nair Construction, and pop-culture campaigns tailored to your crowd.',
  },
  {
    label: '04 — SCALE',
    subtitle: 'Double down on results.',
    copy: 'Performance marketing, email automations, and business automation systems that replace scattered marketing with compounding growth.',
  },
];

export const CASTING_SHOWS: {
  id: string;
  title: string;
  serif: string;
  paragraphs: string[];
  bullets?: string[];
  footnote?: string;
  image: string;
  drawerIndex: DrawerIndex;
}[] = [
  {
    id: 'filmmakers-creators',
    title: 'FILMMAKERS & CONTENT CREATORS',
    serif: 'Manipal / Udupi & Remote — shoot work that actually hits.',
    paragraphs: [
      'From IBC pro fight nights with Inside Kulture to coastal villas and raw behind-the-scenes D2C vlogs, CREATE Studios shoots high-energy visual stories with zero corporate stiffness.',
      'If you have an unmistakable eye, move fast on set, and love turning local energy into standout digital moments—we want to see your sharpest work.',
    ],
    bullets: [
      'Showreel or 3 strongest recent edits/reels',
      'Based near Manipal/Udupi or open to travel',
      'Fluent in pacing, sound design, and natural-light shoots',
    ],
    footnote: 'We review every link personally—DM @notcreating or apply directly here.',
    image: 'https://monument.tv/wp-content/uploads/2025/08/casting-2-1.webp',
    drawerIndex: 3,
  },
  {
    id: 'designers-automation',
    title: 'DESIGNERS, WEB & AUTOMATION BUILDERS',
    serif: 'Identity, storefronts, and systems that actually sell.',
    paragraphs: [
      'CREATE Studios pairs sharp brand design with business automation systems and conversion-first web experiences. If you care about typography, layout rhythm, and building systems that turn attention into revenue, pull up a chair.',
    ],
    bullets: [
      'Brand identity, social systems, UI/web, or automation portfolios',
      'Obsessed with clarity over clutter (Clear > clever)',
      'Open to full-time, freelance, and project collaborators',
    ],
    footnote: 'Remote-friendly across India & worldwide.',
    image: 'https://monument.tv/wp-content/uploads/2025/08/casting-3-1.webp',
    drawerIndex: 4,
  },
];

export interface FeaturedPressItem {
  id: string;
  title: string;
  date: string;
  author: string;
  href: string;
  image: string;
}

export const FEATURED_PRESS: FeaturedPressItem[] = [
  {
    id: 'pinned-manifesto',
    title: 'Inside CREATE Studios: Brands People Talk About',
    date: '09.08.2026',
    author: 'Editorial Team',
    href: 'https://www.instagram.com/notcreating/',
    image:
      'https://monument.tv/wp-content/uploads/2026/09/Charlie-e1789746435194-1536x958.jpeg',
  },
  {
    id: 'perception-deck',
    title: 'Visibility Is Not the Problem. Perception Is.',
    date: '14.07.2026',
    author: 'CREATE Studios',
    href: 'https://www.instagram.com/notcreating/',
    image: 'https://monument.tv/wp-content/uploads/2026/09/stanupdosomething.jpg',
  },
];

export interface ArticleParagraphSegment {
  text: string;
  href?: string;
}

export interface PressArticle {
  slug: ArticleSlug;
  title: string;
  date: string;
  shortDate: string;
  author: string;
  categories: PressCategory[];
  cardImage: string;
  leadImages: { src: string; alt: string; caption?: ArticleParagraphSegment[] }[];
  leadSubheading?: string;
  paragraphs: ArticleParagraphSegment[][];
  relatedSlugs: ArticleSlug[];
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    slug: 'visibility-is-not-the-problem-perception-is',
    title: 'Visibility Is Not the Problem. Perception Is.',
    date: '15.06.2026',
    shortDate: '15.06.26',
    author: 'CREATE Studios',
    categories: ['Insights', 'Client Drops'],
    cardImage: 'https://monument.tv/wp-content/uploads/2026/10/charlie-film-slate.jpg',
    leadImages: [
      {
        src: 'https://monument.tv/wp-content/uploads/2026/10/charlie-triptych-1024x442.jpg',
        alt: 'CREATE Studios brand perception study',
        caption: [{ text: 'From @notcreating — Brand Perception Deck' }],
      },
    ],
    paragraphs: [
      [
        {
          text: 'People see your business. They don’t value it. Visibility is not the problem. Perception is.',
        },
      ],
      [
        {
          text: 'A weak brand makes a great business look ordinary. Strong brands command attention. Strong brands command value. The difference isn’t what you sell. It’s how people perceive it.',
        },
      ],
      [
        {
          text: 'At CREATE Studios, creativity sparks attention. Strategy gives it purpose. Execution turns it into momentum. Everything aligned to move brands forward.',
        },
      ],
      [
        {
          text: 'If you’re ready to build something people remember—follow ',
        },
        { text: '@notcreating on Instagram', href: 'https://www.instagram.com/notcreating/' },
        { text: ' and let’s CREATE.' },
      ],
    ],
    relatedSlugs: [
      'prepd-manipal-fresh-meals-real-people',
      'your-digital-storefront-nair-construction',
      'the-create-playbook-clear-over-clever',
    ],
  },
  {
    slug: 'prepd-manipal-fresh-meals-real-people',
    title: "Prep'D Manipal: Fresh Meals, Real People, No Shortcuts",
    date: '02.09.2026',
    shortDate: '02.09.26',
    author: 'Editorial Team',
    categories: ['Behind The Scenes', 'Client Drops'],
    cardImage: 'https://monument.tv/wp-content/uploads/2026/09/Artboard-252-copy-1536x864.jpg',
    leadSubheading:
      'Manipal gives you too many choices already. Food doesn’t have to be one of them.',
    leadImages: [
      {
        src: 'https://monument.tv/wp-content/uploads/2026/09/Artboard-252-copy-4@2x-100-1024x576.jpeg',
        alt: "Behind the scenes with Prep'D Manipal",
        caption: [{ text: "On the ground filming Prep'D Vlogs across Manipal" }],
      },
    ],
    paragraphs: [
      [
        {
          text: "To launch Prep'D into Manipal's crowded student food scene, we skipped sterile studio ads completely. Instead we put the camera directly inside the delivery runs—raw vlogs, honest reactions, and zero shortcuts.",
        },
      ],
      [
        {
          text: 'Paired with pop-art meme carousels and local creator collaborations, the campaign built instant cultural recall and drove organic engagement straight into DMs.',
        },
      ],
      [
        { text: 'Presence over posts. Always.' },
      ],
    ],
    relatedSlugs: [
      'inside-kulture-pro-boxing-fight-nights',
      'mash-bloc-creating-identity-before-product',
      'visibility-is-not-the-problem-perception-is',
    ],
  },
  {
    slug: 'inside-kulture-pro-boxing-fight-nights',
    title: 'Inside Kulture: Capturing Pro Boxing Fight Nights in Manipal',
    date: '01.09.2026',
    shortDate: '01.09.26',
    author: 'Editorial Team',
    categories: ['Client Drops', 'Insights'],
    cardImage: 'https://monument.tv/wp-content/uploads/2026/09/Screenshot-2026-09-17-133436.webp',
    leadImages: [
      {
        src: 'https://monument.tv/wp-content/uploads/2026/09/Screenshot-2026-09-17-133436-1024x592.png',
        alt: 'Inside Kulture event coverage',
        caption: [{ text: 'Fight night energy captured for @insidekulture' }],
      },
    ],
    paragraphs: [
      [
        {
          text: 'When Indian Boxing Council pro fight nights hit Manipal, our camera crew stepped right into the chaos—capturing crowd energy, ring walks, and raw venue atmosphere that made scrolling viewers feel like they were ringside.',
        },
      ],
      [
        {
          text: 'Fast cuts, crisp pacing, and real cultural momentum turned Inside Kulture into one of the sharpest event reels out of coastal Karnataka.',
        },
      ],
    ],
    relatedSlugs: [
      'prepd-manipal-fresh-meals-real-people',
      'uva-meridian-bay-destination-weddings',
      'the-create-playbook-clear-over-clever',
    ],
  },
  {
    slug: 'your-digital-storefront-nair-construction',
    title: 'Your Digital Storefront: Nair Construction (Est. 1958)',
    date: '28.08.2026',
    shortDate: '28.08.26',
    author: 'CREATE Studios',
    categories: ['Insights', 'Client Drops'],
    cardImage: 'https://monument.tv/wp-content/uploads/2026/08/1280x720.webp',
    leadImages: [
      {
        src: 'https://assets.byub.org/images/5ef2a15f-af14-4f9d-9013-e4464a2741ec/1280x720.webp',
        alt: 'Nair Construction digital storefront showcase',
      },
    ],
    paragraphs: [
      [
        {
          text: 'Your website should do more than exist—it should sell, connect, and leave a lasting impression.',
        },
      ],
      [
        {
          text: 'For Nair Construction Company—building legacy since 1958—we redesigned their digital storefront to mirror decades of engineering scale, spotlighting flagship infrastructure including the Ambrai Lift Irrigation Project.',
        },
      ],
      [
        {
          text: 'From sleek portfolios to high-converting business websites, we build digital experiences that work as hard as you do.',
        },
      ],
    ],
    relatedSlugs: [
      'visibility-is-not-the-problem-perception-is',
      'mash-bloc-creating-identity-before-product',
      'the-create-playbook-clear-over-clever',
    ],
  },
  {
    slug: 'mash-bloc-creating-identity-before-product',
    title: 'Mash Bloc: Creating Identity Before Creating Product',
    date: '31.05.2026',
    shortDate: '31.05.26',
    author: 'Editorial Team',
    categories: ['Client Drops', 'Insights'],
    cardImage:
      'https://monument.tv/wp-content/uploads/2026/05/ron-press-_1573-e1789763799752.avif',
    leadImages: [
      {
        src: 'https://monument.tv/wp-content/uploads/2026/06/Screenshot-2026-06-11-163025.jpg',
        alt: 'Mash Bloc identity process',
      },
    ],
    paragraphs: [
      [
        {
          text: 'Most streetwear labels drop a hoodie and scramble to figure out their brand later. With Mash Bloc, we locked in the identity first—brand guidelines, creative direction, and community voice—before a single product hit the rack.',
        },
      ],
      [
        {
          text: 'When the audience already believes in the world you’re building, launch day becomes a movement instead of a sales pitch.',
        },
      ],
    ],
    relatedSlugs: [
      'visibility-is-not-the-problem-perception-is',
      'prepd-manipal-fresh-meals-real-people',
      'uva-meridian-bay-destination-weddings',
    ],
  },
  {
    slug: 'uva-meridian-bay-destination-weddings',
    title: 'Uva Meridian Bay Resort: Turning Hospitality Into a Mood Board',
    date: '20.07.2025',
    shortDate: '20.07.25',
    author: 'Editorial Team',
    categories: ['Client Drops'],
    cardImage:
      'https://monument.tv/wp-content/uploads/2025/07/CFA_532734_KindandSeek26_ForYouCard_CFA_App_800x500-1.webp',
    leadImages: [
      {
        src: 'https://monument.tv/wp-content/uploads/2026/07/Kind-and-Seek-1024x373.jpg',
        alt: 'Uva Meridian Bay Resort campaign',
      },
    ],
    paragraphs: [
      [
        {
          text: 'If your wedding mood board looks anything like this, you already know where to book. Uva Meridian.',
        },
      ],
      [
        {
          text: 'Positioned along the coast of Kundapura / Udupi, our campaign traded generic hotel walkthroughs for atmospheric, mood-board-ready cinema designed to stop brides, planners, and families mid-scroll.',
        },
      ],
    ],
    relatedSlugs: [
      'inside-kulture-pro-boxing-fight-nights',
      'your-digital-storefront-nair-construction',
      'prepd-manipal-fresh-meals-real-people',
    ],
  },
  {
    slug: 'the-create-playbook-clear-over-clever',
    title: 'The CREATE Playbook: Understand, Strategize, Create, Scale',
    date: '09.05.2026',
    shortDate: '09.05.26',
    author: 'CREATE Studios',
    categories: ['Insights'],
    cardImage: 'https://monument.tv/wp-content/uploads/2026/06/dowdle.jpg',
    leadImages: [
      {
        src: 'https://monument.tv/wp-content/uploads/2026/06/dowdle-1-1024x683.jpg',
        alt: 'CREATE Studios 4-step process',
      },
    ],
    paragraphs: [
      [
        {
          text: 'CREATE Studios was built for brands that want more than content. More than trends. More than temporary attention.',
        },
      ],
      [
        {
          text: 'We replace scattered marketing with structured, strategy-led execution across four relentless phases: Understand (No assumptions), Strategize (Clear > clever), Create (Work that cuts through), and Scale (Double down on results).',
        },
      ],
      [
        {
          text: 'We don’t chase trends. We clear the whole maze. If you’re ready to build something people remember—let’s CREATE it!',
        },
      ],
    ],
    relatedSlugs: [
      'visibility-is-not-the-problem-perception-is',
      'your-digital-storefront-nair-construction',
      'mash-bloc-creating-identity-before-product',
    ],
  },
];

// Homepage Journal carousel displays the 4 latest articles
export const HOME_STORIES = PRESS_ARTICLES.slice(0, 4);

export const PRIVACY_POLICY = {
  title: 'Privacy Policy',
  lastUpdated: 'Last Updated: January 01, 2026',
  paragraphs: [
    'CREATE Studios (@notcreating) (“we,” “us,” or “our”) respects your privacy. This Privacy Policy explains how we collect, use, and protect information from users of our website.',
    'We collect information you voluntarily provide through forms (such as Contact, Brand Audit, or Talent submissions) and automatically through analytics tools (like IP address, browser, and device information). Embedded content from third parties, such as YouTube or Vimeo, may also collect information in accordance with their privacy policies.',
    'We use this information to respond to inquiries, review submissions, operate and improve the Site, and protect security. We do not sell or rent personal information. We may share data with service providers who support our Site or as required by law.',
    'You have the right to request access to or deletion of personal information. To exercise these rights or for privacy questions, contact us at hello@notcreating.com.',
    'We retain personal information only as long as necessary. While we take reasonable steps to protect your data, no system is completely secure. The Site is not directed to children under 13, and we do not knowingly collect information from minors.',
    'By using our Site, you agree to this Privacy Policy. Updates will be posted here, and continued use constitutes acceptance.',
  ],
};

export const CONTACT_STRIP_ITEMS: {
  drawerIndex: DrawerIndex;
  collapsedLabel: string;
  expandedLabel: string;
  ctaLabel: string;
  bg: string;
  fg: string;
}[] = [
  {
    drawerIndex: 0,
    collapsedLabel: 'CONTACT',
    expandedLabel: "LET'S CREATE TOGETHER",
    ctaLabel: 'START A PROJECT',
    bg: '#760000',
    fg: '#f85e34',
  },
  {
    drawerIndex: 1,
    collapsedLabel: 'BRAND AUDIT',
    expandedLabel: 'PERCEPTION IS EVERYTHING',
    ctaLabel: 'GET AN AUDIT',
    bg: '#3b758b',
    fg: '#eee3d1',
  },
  {
    drawerIndex: 2,
    collapsedLabel: 'JOIN US',
    expandedLabel: 'WANT TO BUILD WITH CREATE?',
    ctaLabel: "LET'S COLLAB",
    bg: '#f8a351',
    fg: '#bd6623',
  },
];

export const DRAWER_CONFIGS: Record<
  DrawerIndex,
  {
    bg: string;
    fg: string;
    title: string;
    subtitle?: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
  }
> = {
  0: {
    bg: '#760000',
    fg: '#f85e34',
    title: "LET'S CREATE SOMETHING UNFORGETTABLE",
    subtitle: 'Branding, marketing, business automation systems, design & strategy.',
    nameLabel: 'YOUR NAME',
    emailLabel: 'YOUR EMAIL',
    messageLabel: 'TELL US ABOUT YOUR BRAND',
  },
  1: {
    bg: '#3b758b',
    fg: '#020202',
    title: 'VISIBILITY IS NOT THE PROBLEM. PERCEPTION IS.',
    subtitle: 'Share your brand or website link—we’ll send back sharp, zero-fluff feedback.',
    nameLabel: 'YOUR NAME',
    emailLabel: 'YOUR EMAIL',
    messageLabel: 'BRAND / INSTAGRAM / WEBSITE LINK',
  },
  2: {
    bg: '#f8a351',
    fg: '#020202',
    title: 'BUILD WITH CREATE STUDIOS.',
    nameLabel: 'YOUR NAME',
    emailLabel: 'YOUR EMAIL',
    messageLabel: 'PORTFOLIO & WHAT YOU DO',
  },
  3: {
    bg: '#f85e34',
    fg: '#020202',
    title: 'FILMMAKERS & CONTENT CREATORS',
    subtitle: 'Drop your reel, your sharpest edits, and tell us what you want to shoot next.',
    nameLabel: 'NAME',
    emailLabel: 'EMAIL',
    messageLabel: 'LINK TO REEL & NOTE',
  },
  4: {
    bg: '#f8a351',
    fg: '#020202',
    title: 'DESIGNERS, WEB & AUTOMATION BUILDERS',
    subtitle: 'Send your portfolio, live storefronts, or systems—we look at every single link.',
    nameLabel: 'NAME',
    emailLabel: 'EMAIL',
    messageLabel: 'PORTFOLIO & NOTE',
  },
};

export function getRouteTitle(route: PageRoute): string {
  switch (route) {
    case '/':
      return 'Home - CREATE Studios';
    case '/work':
      return 'Work - CREATE Studios';
    case '/about':
      return 'About - CREATE Studios';
    case '/team':
      return 'Team - CREATE Studios';
    case '/talent':
    case '/casting':
      return 'Talent - CREATE Studios';
    case '/press':
      return 'Journal - CREATE Studios';
    case '/privacy-policy':
      return 'Privacy Policy - CREATE Studios';
    default: {
      const slug = route.replace(/^\//, '');
      const article = PRESS_ARTICLES.find((a) => a.slug === slug);
      return article ? `${article.title} - CREATE Studios` : 'CREATE Studios';
    }
  }
}
