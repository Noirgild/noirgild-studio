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
  legalName: "[Your company name]", // your company name, shown in the footer and legal pages
  legalAddress: "[Your company address]",

  /* ---------- SEO ---------- */
  seo: {
    title: "Professional Logo Design & Brand Identity | Noirgild Studio",
    description:
      "Distinctive brands, timeless design. Professional logo design and visual identity for ambitious businesses, from $149. Fixed prices, money-back guarantee.",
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
      tagline: "A custom, professional logo that gives your business a credible first impression.",
      bestFor: "Best for new businesses that need a strong visual identity to get started.",
      cta: "Start with Essential",
      concepts: "1 logo concept",
      revisions: "1 revision round",
      delivery: "First concept within 3 days of payment confirmation and receipt of your completed brief",
      includes: [
        "1 custom logo concept",
        "PNG & JPG files",
        "1 revision round",
        "First concept within 3 days of payment confirmation and receipt of your completed brief",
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
      tagline: "A distinctive logo, coordinated brand colors, and typography for a consistent, professional brand identity.",
      bestFor: "Best for growing businesses ready to build a recognizable brand.",
      cta: "Choose Signature",
      badge: "Recommended",
      highlighted: true,
      concepts: "2 logo concepts",
      revisions: "2 revision rounds",
      delivery: "First concepts within 3 days of payment confirmation and receipt of your completed brief",
      includes: [
        "2 custom logo concepts to choose from",
        "PNG, JPG, SVG & PDF files",
        "Scalable vector files",
        "Brand color palette",
        "Brand typography",
        "2 revision rounds",
        "First concepts within 3 days of payment confirmation and receipt of your completed brief",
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
      tagline: "A premium visual identity with brand guidelines and coordinated digital assets, designed to support a professional brand launch.",
      bestFor: "Best for ambitious businesses looking for a cohesive and refined brand identity.",
      cta: "Choose Elite",
      concepts: "3 logo concepts",
      revisions: "3 revision rounds",
      delivery: "First concepts within 3 days of payment confirmation and receipt of your completed brief",
      includes: [
        "3 custom logo concepts to choose from",
        "All file formats (PNG, JPG, SVG, PDF)",
        "Scalable vector files",
        "Brand color palette",
        "Brand typography",
        "Mini brand guidelines (logo usage, colors, and typography)",
        "Social media profile picture and banner",
        "3D mockups",
        "3 revision rounds",
        "First concepts within 3 days of payment confirmation and receipt of your completed brief",
      ],
      excludes: [],
      revisionLimit: 3,
      upsell: { enabled: false, name: "Elite+", priceUsd: 687, pitch: "", includes: [], revisionLimit: 3 }, // paid option turned off
    },
  ] as Package[],

  /* ---------- "Compare packages" table (keep in line with the packages above) ---------- */
  comparison: [
    { label: "Custom logo concepts", values: ["1", "2", "3"] },
    { label: "File formats", values: ["PNG & JPG", "PNG, JPG, SVG & PDF", "PNG, JPG, SVG & PDF"] },
    { label: "Scalable vector files", values: [false, true, true] },
    { label: "Brand color palette", values: [false, true, true] },
    { label: "Brand typography", values: [false, true, true] },
    { label: "Mini brand guidelines", values: [false, false, true] },
    { label: "Social media profile picture & banner", values: [false, false, true] },
    { label: "3D mockups", values: [false, false, true] },
    { label: "Revision rounds", values: ["1", "2", "3"] },
    { label: "First concepts", values: ["Within 3 days of payment confirmation and receipt of your completed brief", "Within 3 days of payment confirmation and receipt of your completed brief", "Within 3 days of payment confirmation and receipt of your completed brief"] },
  ] as { label: string; values: (string | boolean)[] }[],

  // Show the "spots left today" counter (based on today's paid orders and dailyCapacity)
  showSpotsLeft: false,

  /* ---------- Revisions & refunds ---------- */
  approvalScore: 6, // a revision rating of 6/10 or more approves the concept
};

export function getPackage(id: string): Package | undefined {
  return site.packages.find((p) => p.id === id);
}

export function formatUsd(n: number) {
  return "$" + n.toLocaleString("en-US");
}
