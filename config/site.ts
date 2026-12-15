/**
 * ============================================================
 *  SITE SETTINGS — the only file you need to edit.
 *  Change your brand name, prices, offers and options here.
 * ============================================================
 */

export type PackageId = "basic" | "premium" | "ecosystem";

export type Upsell = {
  enabled: boolean;
  name: string;
  priceUsd: number; // total price if the client accepts (replaces the package price)
  pitch: string;
  includes: string[];
  revisionLimit: number | null; // revisions allowed with this option (null = unlimited)
};

export type Package = {
  id: PackageId;
  name: string;
  priceUsd: number;
  tagline: string;
  headline?: string; // short title shown under the package name (e.g. "Logo & Brand Identity")
  bestFor?: string; // who the package is for
  cta?: string; // order button label
  badge?: string; // e.g. "Most popular"
  highlighted?: boolean;
  concepts: string;
  revisions: string;
  delivery: string;
  deliveryDays?: number; // first concepts delay for this package (default: site.deliveryDays)
  includes: string[]; // shown with a check
  excludes: string[]; // shown greyed out (what the client is missing)
  revisionLimit: number | null; // revisions included (null = unlimited)
  upsell: Upsell;
};

export const site = {
  /* ---------- Brand ---------- */
  brandName: "Noirgild Studio",
  domain: "", // add your domain here once you buy it (e.g. "noirgildstudio.com"),
  contactEmail: "hello.noirgildstudio@gmail.com",
  /** Official social accounts (shown in the footer). Leave a link empty ("") to hide its icon. */
  socials: {
    instagram: "https://www.instagram.com/noirgildstudio/",
    tiktok: "https://www.tiktok.com/@noirgildstudio",
  },
  /* ---------- Legal (TO COMPLETE before the commercial launch, see docs/AVANT-LANCEMENT.md) ----------
     Leave "" (or a "[...]" placeholder) until the company is registered: the footer and emails then show
     only the brand name and hide the address. Never put invented information here. */
  legalName: "[Your company name]", // registered company name (e.g. the legal entity or sole trader name)
  legalAddress: "[Your company address]", // registered address
  legalId: "", // registration number (e.g. SIRET / RCS), shown once available

  /* ---------- SEO ---------- */
  seo: {
    title: "Professional Logo Design & Brand Identity | Noirgild Studio",
    description:
      "Distinctive brands, timeless design. Custom logo design and visual identity for ambitious businesses. Packages from $149, first concepts within 3 business days.",
    keywords: [
      "logo design",
      "professional logo design",
      "brand identity design",
      "custom logo",
      "logo design for small business",
      "startup branding",
      "brand guidelines",
    ],
  },

  /* ---------- Top banner ---------- */
  // First concepts delivered in X days (the date updates by itself every day).
  deliveryDays: 3,
  // Max orders you can handle per day. Leave at 0 to hide the "spots left" message.
  dailyCapacity: 2,
  // Book a call button: paste your Calendly (or similar) link. Leave empty to hide the button.
  bookCallUrl: "",

  /* ---------- Social proof (leave empty until you have REAL data) ---------- */
  stats: {
    customers: "", // e.g. "1,200+"
    rating: "", // e.g. "4.9"
    reviewCount: "", // e.g. "312"
  },
  // Real reviews only. While this list is empty, the reviews section is hidden.
  reviews: [] as { name: string; country: string; date: string; text: string }[],

  /* ---------- Portfolio ("Our recent work") ----------
     4 projects per industry, 1 moodboard image per project (landscape 3:2, e.g. 1536 x 1024).
     Put the images in /public/work/ with the exact file name below. Missing image = neutral placeholder.
     "featured: true" = shown in the first tab ("Featured"). One tab is created per industry automatically. */
  portfolio: [
    { name: "Veyra AI", industry: "AI startups", featured: true, image: "/work/veyra-ai.jpg" },
    { name: "Synthra", industry: "AI startups", featured: true, image: "/work/synthra.jpg" },
    { name: "Kairo", industry: "AI startups", featured: false, image: "/work/kairo.jpg" },
    { name: "Loopmind", industry: "AI startups", featured: false, image: "/work/loopmind.jpg" },
    { name: "Tasklane", industry: "SaaS", featured: true, image: "/work/tasklane.jpg" },
    { name: "Pulsebase", industry: "SaaS", featured: false, image: "/work/pulsebase.jpg" },
    { name: "Shiftly", industry: "SaaS", featured: false, image: "/work/shiftly.jpg" },
    { name: "Clearform", industry: "SaaS", featured: false, image: "/work/clearform.jpg" },
    { name: "Stride Lab", industry: "E-commerce", featured: true, image: "/work/stride-lab.jpg" },
    { name: "Hearth & Clay", industry: "E-commerce", featured: false, image: "/work/hearth-clay.jpg" },
    { name: "Wildtail", industry: "E-commerce", featured: false, image: "/work/wildtail.jpg" },
    { name: "Aurum Atelier", industry: "E-commerce", featured: false, image: "/work/aurum-atelier.jpg" },
    { name: "Solène", industry: "Beauty", featured: true, image: "/work/solene.jpg" },
    { name: "Velours", industry: "Beauty", featured: false, image: "/work/velours.jpg" },
    { name: "Nuda", industry: "Beauty", featured: false, image: "/work/nuda.jpg" },
    { name: "Ambre Botanics", industry: "Beauty", featured: false, image: "/work/ambre-botanics.jpg" },
    { name: "Kinesis Physio", industry: "Health & wellness", featured: true, image: "/work/kinesis-physio.jpg" },
    { name: "Calmora", industry: "Health & wellness", featured: false, image: "/work/calmora.jpg" },
    { name: "Vitalis Labs", industry: "Health & wellness", featured: false, image: "/work/vitalis-labs.jpg" },
    { name: "Haven Dental", industry: "Health & wellness", featured: false, image: "/work/haven-dental.jpg" },
    { name: "Stonegate Realty", industry: "Real estate", featured: true, image: "/work/stonegate-realty.jpg" },
    { name: "Meridian Homes", industry: "Real estate", featured: false, image: "/work/meridian-homes.jpg" },
    { name: "Arcadia Living", industry: "Real estate", featured: false, image: "/work/arcadia-living.jpg" },
    { name: "Keystone Lofts", industry: "Real estate", featured: false, image: "/work/keystone-lofts.jpg" },
    { name: "Halvorsen Partners", industry: "Consulting", featured: false, image: "/work/halvorsen-partners.jpg" },
    { name: "Northbridge Advisory", industry: "Consulting", featured: false, image: "/work/northbridge-advisory.jpg" },
    { name: "Clarity Strategy Group", industry: "Consulting", featured: false, image: "/work/clarity-strategy-group.jpg" },
    { name: "Lattice Tax & Advisory", industry: "Consulting", featured: false, image: "/work/lattice-tax-advisory.jpg" },
    { name: "Studio Kinsa", industry: "Agencies", featured: false, image: "/work/studio-kinsa.jpg" },
    { name: "Bolt Media", industry: "Agencies", featured: false, image: "/work/bolt-media.jpg" },
    { name: "Fable & Frame", industry: "Agencies", featured: false, image: "/work/fable-frame.jpg" },
    { name: "Outpost PR", industry: "Agencies", featured: false, image: "/work/outpost-pr.jpg" },
    { name: "Casa Albera", industry: "Hospitality", featured: true, image: "/work/casa-albera.jpg" },
    { name: "Ember & Oak", industry: "Hospitality", featured: false, image: "/work/ember-oak.jpg" },
    { name: "Salt House", industry: "Hospitality", featured: false, image: "/work/salt-house.jpg" },
    { name: "The Linden", industry: "Hospitality", featured: false, image: "/work/the-linden.jpg" },
  ] as { name: string; industry: string; featured: boolean; image: string }[],

  /* ---------- Hero images (the 4 cards under the title) ----------
     Put your images in /public/showcase/ and write the path. Empty = demo visual.
     first = tall card on the left, main = large card, third and fourth = the two cards on the right. */
  showcaseImages: {
    first: "",
    main: "",
    third: "",
    fourth: "",
  },

  /* ---------- "A logo is one piece" section images ----------
     Put your images in /public/included/ and write the path. Empty = demo visual. */
  includedImages: {
    directions: "",
    world: "",
    rules: "",
    tangible: "",
    social: "",
  },

  /* ---------- Packages ---------- */
  packages: [
    {
      id: "basic",
      name: "Essential",
      priceUsd: 149,
      headline: "Professional Logo Design",
      tagline: "A custom, professional logo designed to give your business a credible and memorable first impression.",
      bestFor: "Best for entrepreneurs and new businesses looking for a strong visual foundation.",
      cta: "Start with Essential",
      concepts: "1 logo concept",
      revisions: "1 revision round",
      delivery: "First concept within 3 business days",
      includes: [
        "1 custom logo concept",
        "1 revision round",
        "High-resolution PNG and JPG files",
        "Transparent PNG files",
        "Scalable SVG vector file",
        "Logo variations for light and dark backgrounds",
        "Commercial ownership rights to the approved final logo",
        "First concept within 3 business days",
      ],
      excludes: [],
      revisionLimit: 1,
      upsell: { enabled: false, name: "Essential+", priceUsd: 149, pitch: "", includes: [], revisionLimit: 1 }, // paid option turned off
    },
    {
      id: "premium",
      name: "Signature",
      priceUsd: 450,
      headline: "Logo & Brand Identity",
      tagline: "A distinctive logo supported by coordinated brand colors and typography, designed to create a consistent and recognizable visual identity.",
      bestFor: "Best for growing businesses ready to establish a professional and cohesive brand.",
      cta: "Choose Signature",
      badge: "Recommended",
      highlighted: true,
      concepts: "2 logo concepts",
      revisions: "2 revision rounds",
      delivery: "First concepts within 3 business days",
      includes: [
        "2 custom logo concepts to choose from",
        "2 revision rounds",
        "High-resolution PNG and JPG files",
        "Transparent PNG files",
        "Scalable SVG and vector PDF files",
        "Logo variations for light and dark backgrounds",
        "Brand color palette with HEX codes",
        "Brand typography selection",
        "Commercial ownership rights to the approved final logo",
        "First concepts within 3 business days",
      ],
      excludes: [],
      revisionLimit: 2,
      upsell: { enabled: false, name: "Signature+", priceUsd: 450, pitch: "", includes: [], revisionLimit: 2 }, // paid option turned off
    },
    {
      id: "ecosystem",
      name: "Elite",
      priceUsd: 687,
      headline: "Premium Brand Identity",
      tagline: "A premium visual identity with practical brand guidelines and coordinated digital assets, designed to support a confident and professional brand launch.",
      bestFor: "Best for ambitious businesses seeking a refined, cohesive, and versatile visual identity.",
      cta: "Choose Elite",
      concepts: "3 logo concepts",
      revisions: "3 revision rounds",
      delivery: "First concepts within 3 business days",
      includes: [
        "3 custom logo concepts to choose from",
        "3 revision rounds",
        "High-resolution PNG and JPG files",
        "Transparent PNG files",
        "Scalable SVG and vector PDF files",
        "Logo variations for light and dark backgrounds",
        "Brand color palette with HEX codes",
        "Brand typography selection",
        "Mini brand guidelines (PDF) covering logo usage, colors, and typography",
        "1 social media profile picture",
        "1 social media banner",
        "2 professional 3D mockups",
        "Commercial ownership rights to the approved final logo",
        "First concepts within 3 business days",
      ],
      excludes: [],
      revisionLimit: 3,
      upsell: { enabled: false, name: "Elite+", priceUsd: 687, pitch: "", includes: [], revisionLimit: 3 }, // paid option turned off
    },
  ] as Package[],

  /* ---------- "Compare packages" table (keep in line with the packages above) ---------- */
  comparison: [
    { label: "Custom logo concepts", values: ["1", "2", "3"] },
    { label: "Revision rounds", values: ["1", "2", "3"] },
    { label: "High-resolution PNG & JPG", values: [true, true, true] },
    { label: "Transparent PNG", values: [true, true, true] },
    { label: "Scalable SVG", values: [true, true, true] },
    { label: "Vector PDF", values: [false, true, true] },
    { label: "Light & dark variations", values: [true, true, true] },
    { label: "Brand color palette with HEX codes", values: [false, true, true] },
    { label: "Brand typography", values: [false, true, true] },
    { label: "Mini brand guidelines", values: [false, false, true] },
    { label: "Social media profile picture", values: [false, false, "1"] },
    { label: "Social media banner", values: [false, false, "1"] },
    { label: "Professional 3D mockups", values: [false, false, "2"] },
    { label: "Commercial ownership rights", values: [true, true, true] },
    { label: "Initial concept delivery", values: ["3 business days", "3 business days", "3 business days"] },
  ] as { label: string; values: (string | boolean)[] }[],

  // Working days (used for "business days" estimates). Time zone used for dates shown to clients.
  businessDays: {
    label: "Monday through Friday",
    // Time zone used to count business days and show estimated dates. TO CONFIRM: "America/New_York" or "Europe/Paris".
    timeZone: "America/New_York",
    // Days off that do not count as business days, format "YYYY-MM-DD". Empty until you decide which holidays apply.
    holidays: [] as string[],
  },
  weekendNote: "Noirgild operates Monday through Friday. Orders received during weekends are processed starting on the next business day.",
  timelineNote: "First concepts within 3 business days of payment confirmation and receipt of your completed brief.",
  // Included with every package (shown under the comparison table and in the FAQ)
  standards: [
    "Original, custom logo design",
    "High-resolution PNG exports, with the logo itself at least 3,000 px wide",
    "Clean, truly transparent PNG backgrounds",
    "Scalable vector logo files",
    "Variations for light and dark backgrounds",
    "Commercially licensed typography, with no hidden font fees",
    "Commercial ownership rights to your approved final logo, after full payment",
    "Professional quality control before final delivery",
  ],

  // Show the "spots left today" counter (based on today's paid orders and dailyCapacity)
  showSpotsLeft: false,

  /* ---------- Revisions & refunds ---------- */
  approvalScore: 6, // a revision rating of 6/10 or more approves the concept
};

export function getPackage(id: string): Package | undefined {
  return site.packages.find((p) => p.id === id);
}

/** A legal field is "set" only when it is filled in and is not a "[...]" placeholder. */
export function legalValue(value: string | undefined) {
  const v = (value || "").trim();
  return v && !/^\[.*\]$/.test(v) ? v : "";
}

/** Name shown in the footer and emails: the registered company name once set, otherwise the brand name. */
export function displayLegalName() {
  return legalValue(site.legalName) || site.brandName;
}

export function formatUsd(n: number) {
  return "$" + n.toLocaleString("en-US");
}
