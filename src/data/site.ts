/**
 * Content for the MindMarket home page.
 * Every text, link and asset path here was read from the live page
 * (see resources/index.html and evidence/notes.md).
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface NavAccordion {
  label: string;
  href: string;
  image: string;
  imageAlt: string;
  /** Columns shown in the desktop dropdown: 1 for a short list, 2 for a long one. */
  columns: 1 | 2;
  links: NavLink[];
  /** Link label at the end of the mobile list. */
  seeAllLabel?: string;
}

export const quoteCta = {
  label: "Get a quote",
  href: "/contact-us",
};

export const navAccordions: NavAccordion[] = [
  {
    label: "Services",
    href: "/services",
    image: "/assets/images/menu-services.webp",
    imageAlt:
      "Two researchers planning a study at a table covered with papers, one working beside a laptop",
    columns: 1,
    links: [
      { label: "Checking AI synthetic users", href: "/synthetic-users-real-people" },
      { label: "Participant recruitment", href: "/participant-recruitment" },
      { label: "Moderation", href: "/moderation" },
      { label: "See all services", href: "/services" },
    ],
  },
  {
    label: "Methodology",
    href: "/methodology",
    image: "/assets/images/menu-methodology.webp",
    imageAlt: "Moderator leading a qualitative research session",
    columns: 2,
    seeAllLabel: "See All",
    links: [
      { label: "Online Bulletin Boards", href: "/methodology/online-bulletin-board" },
      { label: "Online Communities", href: "/methodology/online-research-communities" },
      { label: "Focus Groups", href: "/methodology/focus-groups" },
      { label: "Taste Testing", href: "/methodology/taste-testing-market-research" },
      { label: "Central Location Testing", href: "/methodology/central-location-testing" },
      { label: "Customer Intercept", href: "/methodology/customer-intercept-research" },
      { label: "Online Diary", href: "/methodology/online-diary-research" },
      { label: "Mystery Shopping", href: "/methodology/mystery-shopping" },
      { label: "Shop-Along", href: "/methodology/shop-along-market-research" },
      { label: "UX Research", href: "/methodology/ux-research" },
      { label: "In-depth Interviews", href: "/methodology/in-depth-interviews" },
      { label: "Ethnographic Research", href: "/methodology/ethnographic-research" },
      { label: "Dyads and Triads", href: "/methodology/dyads-and-triads" },
    ],
  },
  {
    label: "Sectors",
    href: "/sectors",
    image: "/assets/images/menu-sectors.png",
    imageAlt: "A woman smiling during a conversation, a red pencil in her hand",
    columns: 2,
    seeAllLabel: "See All",
    links: [
      { label: "Automotive", href: "/sectors/automotive-market-research" },
      { label: "Technology", href: "/sectors/technology-market-research" },
      { label: "Sports", href: "/sectors/sports-market-research" },
      { label: "Gaming", href: "/sectors/gaming-market-research" },
      { label: "FMCG", href: "/sectors/fmcg-market-research" },
      { label: "Food & Beverage", href: "/sectors/food-beverage-market-research" },
      { label: "Financial Services", href: "/sectors/financial-market-research" },
      { label: "Beauty & Cosmetics", href: "/sectors/beauty-cosmetics" },
      { label: "Crypto", href: "/sectors/crypto-market-research" },
      { label: "Hospitality", href: "/sectors/hospitality-market-research" },
      { label: "Consulting", href: "/sectors/consulting-firms" },
      { label: "Pharmaceutical", href: "/sectors/pharmaceutical-medical-device-market-research" },
    ],
  },
  {
    label: "Strategy",
    href: "/customer-led-strategy",
    image: "/assets/images/menu-strategy.webp",
    imageAlt:
      "A client listening to the findings of a Customer-Led Strategy study, papers on the table",
    columns: 2,
    seeAllLabel: "See All",
    links: [
      { label: "Growth", href: "/customer-led-strategy/growth" },
      { label: "Market entry", href: "/customer-led-strategy/market-entry" },
      { label: "Brand repositioning", href: "/customer-led-strategy/brand-repositioning" },
      { label: "Premium pricing power", href: "/customer-led-strategy/pricing-power" },
      { label: "New concepts", href: "/customer-led-strategy/new-concepts" },
      { label: "Customer retention", href: "/customer-led-strategy/customer-retention" },
      { label: "New segments", href: "/customer-led-strategy/new-segments" },
      { label: "Portfolio choices", href: "/customer-led-strategy/portfolio-choices" },
      { label: "Experience investment", href: "/customer-led-strategy/experience-investment" },
      { label: "Innovation pipeline", href: "/customer-led-strategy/innovation-pipeline" },
      { label: "See all decisions", href: "/customer-led-strategy" },
    ],
  },
];

export const primaryNavLinks: NavLink[] = [
  ...navAccordions.map((group) => ({ label: group.label, href: group.href })),
  { label: "Pricing", href: "/pricing" },
];

/** Cards inside the desktop hamburger dropdown. */
export const burgerCtas: NavLink[] = [
  { label: "Network", href: "/network" },
  { label: "About Us", href: "/about-us" },
  { label: "Insights", href: "/articles" },
];

export const mobileNavLinks: NavLink[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "Network", href: "/network" },
  { label: "About Us", href: "/about-us" },
  { label: "Insights", href: "/articles" },
];

export const burgerImages: Record<string, { src: string; alt: string }> = {
  Network: {
    src: "/assets/images/menu-contact.webp",
    alt: "MindMarket team member ready to discuss a research brief",
  },
  "About Us": {
    src: "/assets/images/menu-about.webp",
    alt: "MindMarket team at work",
  },
  Insights: {
    src: "/assets/images/menu-insights.webp",
    alt: "Research team reviewing insights together",
  },
};

/* ------------------------------- Hero -------------------------------- */

export const hero = {
  title: "Real human insights",
  tagline: "One global partner",
  intro:
    "MindMarket delivers global qualitative market research through real people who understand local cultures. We connect you with the voices that matter, wherever they are, to help you make smarter, faster business decisions with confidence.",
};

/* --------------------------- Timeline cards -------------------------- */

export type TimelineColor = "red" | "yellow" | "blue" | "pink";

export interface TimelineCardData {
  title: string;
  description: string;
  cta: NavLink;
  color: TimelineColor;
}

export const timelineCards: TimelineCardData[] = [
  {
    title: "No more chaos.",
    description:
      "Managing multiple vendors, juggling time zones, translating insights across cultures: it adds up fast. At MindMarket, we bring it all under one roof. No misalignment, no friction, just seamless collaboration from start to finish.",
    cta: { label: "Services", href: "/services" },
    color: "red",
  },
  {
    title: "One brief. One team.",
    description:
      "You brief us once and we take it from there. From methodology design and recruitment to local moderation and reporting, everything is managed by a single point of contact who leads your study from start to finish. You get clear updates, fast turnarounds, and high-quality insights, without compromise.",
    cta: { label: "Methodology", href: "/methodology" },
    color: "yellow",
  },
  {
    title: "Speak their language.",
    description:
      "From gaming to fintech, hospitality to consumer goods, each industry speaks its own language. Our in-market experts don’t just understand people, they understand the context. We bring cultural insight shaped by the sector you’re in, so your message hits home in every market.",
    cta: { label: "Industry Sectors", href: "/sectors" },
    color: "blue",
  },
  {
    title: "Global, for real.",
    description:
      "Whether you’re researching one market or launching in ten, we scale with you. One partner. Global reach. Consistent quality. Our global network spans regions and industries, giving you on-demand access to the right participants in the right places, without starting from scratch.",
    cta: { label: "Our Network", href: "/network" },
    color: "pink",
  },
];

/* --------------------------- Deluxe callout -------------------------- */

export const deluxeCallout = {
  titleTop: "Ready when",
  titleBottom: "you are!",
  text: "Whether you’re launching in one market or ten, we’re here to make your research simple, smart, and human from day one. Let’s talk about your next project.",
  points: [
    "Fast, high-quality insights",
    "One seamless project lead",
    "Built for multi-market studies",
  ],
};

/* ---------------------------- Numbers stack -------------------------- */

export type StatColor = "blue" | "green" | "red";

export interface StatCard {
  stat: string;
  description: string;
  color: StatColor;
  icon: "globe" | "check" | "heart";
}

export const numbersStack = {
  title: {
    before: "A few numbers behind the ",
    highlight: "insights",
    after: " we deliver",
  },
  text: "These numbers are more than just milestones. They represent the strength of our connections, the consistency of our work, and the real-world impact we help create for you.",
  cards: [
    {
      stat: "60+",
      description:
        "Our network spans over 60 countries, giving you local insight with global consistency.",
      color: "blue",
      icon: "globe",
    },
    {
      stat: "400+",
      description:
        "We’ve successfully delivered more than 400 research projects around the world, and counting.",
      color: "green",
      icon: "check",
    },
    {
      stat: "50+",
      description:
        "From global brands to growing startups, more than 50 clients have partnered with us.",
      color: "red",
      icon: "heart",
    },
  ] as StatCard[],
};

/* --------------------------- Featured articles ----------------------- */

export interface Article {
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  /** CSS aspect-ratio of the source image, e.g. "1536 / 768". */
  aspectRatio: string;
  objectPosition: string;
  tags: string[];
}

export const articles: Article[] = [
  {
    title: "The Complete Guide to International Qualitative Research 2026",
    href: "/articles/international-qualitative-research-guide",
    image: "/assets/images/article-international.webp",
    imageAlt:
      "Diverse research team in cross-cultural focus group discussion around wooden table with natural daylight",
    aspectRatio: "1536 / 768",
    objectPosition: "50% 50%",
    tags: ["Worldwide", "Educational", "Methodology"],
  },
  {
    title: "How Much Does Qualitative Market Research Cost in 2026?",
    href: "/articles/how-much-does-market-research-cost",
    image: "/assets/images/article-cost-guide.webp",
    imageAlt:
      "A brand director reads a research quote at a sunlit desk, a plant on the windowsill",
    aspectRatio: "1600 / 900",
    objectPosition: "72% 45%",
    tags: [],
  },
  {
    title: "How Apple Understood the Mac Purchase Journey Across Desktop, Mobile, and App",
    href: "/articles/apple-mac-purchase-ux-research",
    image: "/assets/images/article-apple-mac.webp",
    imageAlt: "Woman using MacBook in warm natural light: Mac purchase UX research case study",
    aspectRatio: "1344 / 896",
    objectPosition: "50% 50%",
    tags: ["North America", "Case Studies"],
  },
  {
    title:
      "Amazon Prime Video Ethnographic Research: How In-Home Studies Revealed What Teen Streaming Data Couldn't",
    href: "/articles/amazon-prime-video-ethnographic-research",
    image: "/assets/images/article-amazon-prime.webp",
    imageAlt:
      "Teenager using smartphone on sofa with TV in background: in-home ethnographic research on teen streaming habits",
    aspectRatio: "1456 / 816",
    objectPosition: "50% 50%",
    tags: ["North America", "Asia-Pacific", "Europe", "Case Studies"],
  },
];

/* ------------------------------ Brands ------------------------------- */

export interface Brand {
  name: string;
  logo: string;
}

export const brandsTitle = "Brands that choose MindMarket";

export const brandRails: Brand[][] = [
  [
    { name: "Discord", logo: "/assets/brands/discord-icon-1.svg" },
    { name: "PayPal", logo: "/assets/brands/logo-paypal.png" },
    { name: "Walmart", logo: "/assets/brands/logo-walmart.png" },
    { name: "Moët & Chandon", logo: "/assets/brands/logo-moet-chandon.png" },
    { name: "Coinbase", logo: "/assets/brands/logo-coinbase.png" },
    { name: "Airbnb", logo: "/assets/brands/logo-airbnb.png" },
    { name: "Apple", logo: "/assets/brands/apple-logo.webp" },
    { name: "Epiphany RBC", logo: "/assets/brands/epiphany-logo.jpeg" },
  ],
  [
    { name: "Google", logo: "/assets/brands/logo-google.png" },
    { name: "YouTube", logo: "/assets/brands/logo-youtube.png" },
    { name: "Uber", logo: "/assets/brands/logo-uber.png" },
    { name: "Meta", logo: "/assets/brands/logo-meta.png" },
    { name: "Citizens Bank", logo: "/assets/brands/logo-citizens-bank.svg" },
    { name: "American Express", logo: "/assets/brands/american-express.png" },
    { name: "Pernod Ricard", logo: "/assets/brands/pernod-ricard-logo.png" },
  ],
  [
    { name: "Amazon", logo: "/assets/brands/logo-amazon.svg" },
    { name: "WhatsApp", logo: "/assets/brands/logo-whatsapp.png" },
    { name: "NielsenIQ", logo: "/assets/brands/logo-nielseniq.png" },
    { name: "HP", logo: "/assets/brands/logo-hp.png" },
    { name: "AnswerLab", logo: "/assets/brands/logo-answerlab.png" },
    { name: "Starbucks", logo: "/assets/brands/starbucks-edited.png" },
    { name: "The July", logo: "/assets/brands/the-july-logo-2.jpeg" },
  ],
];

/* ------------------------------ Footer ------------------------------- */

export const footer = {
  intro:
    "Have a project in mind? We'd love to hear what you're working on and show you how we can help. Whether you're exploring a new market or launching your next product, we're ready when you are.",
  navColumns: [
    [
      { label: "Services", href: "/services" },
      { label: "Methodology", href: "/methodology" },
      { label: "Sectors", href: "/sectors" },
      { label: "Strategy", href: "/customer-led-strategy" },
      { label: "Pricing", href: "/pricing" },
      { label: "Network", href: "/network" },
      { label: "About Us", href: "/about-us" },
    ],
    [
      { label: "Insights", href: "/articles" },
      { label: "Contact", href: "/contact-us" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  ] as NavLink[][],
  connectTitle: { first: "Let’s", second: "Connect" },
  offices: [
    {
      city: "Dubai",
      lines: [
        {
          label: "Dubai Silicon Oasis, DDP,",
          href: "https://www.google.com/maps/place/MindMarket+International/@25.1250606,55.3811616,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f641453924383:0x65ced4061ca04ee4!8m2!3d25.1250606!4d55.3837419!16s%2Fg%2F11w1zfn2jd?entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D",
        },
        {
          label: "Building A2, 341041 Dubai, UAE",
          href: "https://www.google.com/maps/place/MindMarket+International/@25.1250606,55.3811616,17z/data=!3m1!4b1!4m6!3m5!1s0x3e5f641453924383:0x65ced4061ca04ee4!8m2!3d25.1250606!4d55.3837419!16s%2Fg%2F11w1zfn2jd?entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D",
        },
      ],
      hours: "Mon-Fri 10:00 am - 7:00 pm (GST)",
    },
    {
      city: "London",
      lines: [
        {
          label: "3rd Floor, 86-90 Paul Street,",
          href: "https://www.google.com/maps/place/MindMarket/@51.5256447,-0.0862333,17z/data=!3m1!4b1!4m6!3m5!1s0x48761de09ccaac9d:0xd47ba82b0cbcae7d!8m2!3d51.5256447!4d-0.083653!16s%2Fg%2F11w3kg12zx?entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D",
        },
        {
          label: "London EC2A 4NE, UK",
          href: "https://www.google.com/maps/place/MindMarket/@51.5256447,-0.0862333,17z/data=!3m1!4b1!4m6!3m5!1s0x48761de09ccaac9d:0xd47ba82b0cbcae7d!8m2!3d51.5256447!4d-0.083653!16s%2Fg%2F11w3kg12zx?entry=ttu&g_ep=EgoyMDI1MTAxNC4wIKXMDSoASAFQAw%3D%3D",
        },
      ],
      hours: "Mon-Fri 9:00 am - 6:00 pm (GMT)",
    },
  ],
  email: "curious@mindmarket.com",
  copyright: "Copyright © 2026 MindMarket International",
  esomarLogo: "/assets/brands/esomar.png",
  linkedin: "https://www.linkedin.com/company/mindmarket-world",
};

export const brandLogoAlt: Record<string, string> = {
  Discord: "Discord",
  PayPal: "PayPal logo",
  Walmart: "Walmart logo",
  "Moët & Chandon": "Moët & Chandon logo",
  Coinbase: "Coinbase logo",
  Airbnb: "Airbnb logo",
  Apple: "Apple logo",
  "Epiphany RBC": "Epiphany RBC logo",
  Google: "Google logo",
  YouTube: "YouTube logo",
  Uber: "Uber logo",
  Meta: "Meta logo",
  "Citizens Bank": "Citizens Bank logo",
  "American Express": "American Express logo",
  "Pernod Ricard": "Pernod Ricard logo",
  Amazon: "Amazon logo",
  WhatsApp: "WhatsApp logo",
  NielsenIQ: "NielsenIQ logo",
  HP: "HP logo",
  AnswerLab: "AnswerLab logo",
  Starbucks: "Starbucks logo",
  "The July": "The July logo",
};
