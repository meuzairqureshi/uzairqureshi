/**
 * ─────────────────────────────────────────────────────────────
 *  EDIT EVERYTHING FROM THIS ONE FILE
 *  Name, email, social links, domains, services…
 *  Change it here and it updates across the whole website.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Uzair Qureshi",
  monogram: "UQ",
  role: "Domain Investor • Web Developer • Digital Entrepreneur",
  url: "https://uzairqureshi.com",
  location: "Pakistan",

  // ── YOUR DETAILS ────────────────────────────────────────────
  username: "meuzairqureshi", // same handle on every platform
  email: "meuzairqureshi@gmail.com",
  socials: {
    linkedin: "https://www.linkedin.com/in/meuzairqureshi",
    facebook: "https://www.facebook.com/meuzairqureshi",
    instagram: "https://www.instagram.com/meuzairqureshi",
    tiktok: "https://www.tiktok.com/@meuzairqureshi",
    x: "https://x.com/meuzairqureshi",
    youtube: "https://www.youtube.com/@meuzairqureshi",
  },
  // ────────────────────────────────────────────────────────────
} as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Ventures", href: "#ventures" },
  { label: "Domains", href: "#domains" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export const heroHighlights = [
  { value: "20+", label: "Countries Reached" },
  { value: "80+", label: "Happy Clients" },
  { value: "2020", label: "Freelancing Since" },
  { value: "Premium", label: "Digital Assets" },
] as const;

export type Stat = {
  /** numeric target for the animated counter, or null for text-only values */
  count: number | null;
  suffix?: string;
  text?: string;
  label: string;
  description: string;
};

export const stats: Stat[] = [
  {
    count: 20,
    suffix: "+",
    label: "Countries",
    description: "International client reach",
  },
  {
    count: 80,
    suffix: "+",
    label: "Happy Clients",
    description: "Projects and collaborations",
  },
  {
    count: 2020,
    label: "Started",
    description: "Freelancing journey began",
  },
  {
    count: null,
    text: "Global Vision",
    label: "Mindset",
    description: "Built in Pakistan, serving worldwide",
  },
];

export const expertise = [
  {
    icon: "globe",
    title: "Domain Investing",
    description:
      "Identifying, acquiring, and developing premium digital real estate with strong branding and commercial potential.",
  },
  {
    icon: "code",
    title: "Web Development",
    description:
      "Building fast, responsive, modern, and user-focused websites for businesses, founders, and digital products.",
  },
  {
    icon: "compass",
    title: "Digital Strategy",
    description:
      "Transforming early-stage ideas into clear, valuable, and market-ready online brands.",
  },
  {
    icon: "layers",
    title: "UI/UX & Visual Design",
    description:
      "Creating polished digital experiences that balance aesthetics, simplicity, and usability.",
  },
  {
    icon: "pen",
    title: "Content Creation",
    description:
      "Producing valuable digital and Islamic content designed to educate, inspire, and engage audiences.",
  },
] as const;

export const ventures = {
  featured: {
    name: "PDFConverter.io",
    url: "https://pdfconverter.io",
    description:
      "PDFConverter.io is a privacy-first platform offering fast and convenient browser-based PDF tools. Files are processed directly on the user's device, supporting a secure and simple document experience.",
    meta: [
      { label: "Role", value: "Co-Founder" },
      { label: "Focus", value: "Product Strategy & Development" },
      { label: "Website", value: "PDFConverter.io" },
    ],
    tools: ["Merge PDF", "Split PDF", "Compress", "Convert", "Rotate", "Protect"],
  },
} as const;

/**
 * Domain portfolio.
 * Add, remove, or reorder domains here — the grid updates automatically.
 *
 * `url` is the domain's own landing page, opened when someone clicks
 * "Make an Offer". Leave it out and the link is built automatically
 * (e.g. CloudGaming + .io  ->  https://cloudgaming.io).
 */
export type Domain = {
  name: string;
  tld: string;
  category: string;
  url?: string;
};

export const domains: Domain[] = [
  {
    name: "CloudGaming",
    tld: ".io",
    category: "Cloud Gaming & Technology",
  },
  {
    name: "WebsiteDevelopment",
    tld: ".io",
    category: "Web Development & Digital Services",
  },
  {
    name: "Business",
    tld: ".tokyo",
    category: "Business & Regional Branding",
  },
  {
    name: "InformationTechnology",
    tld: ".us",
    category: "Technology & Enterprise",
  },
];

/** Builds the landing-page link for a domain. */
export const domainUrl = (domain: Domain) =>
  domain.url ?? `https://${domain.name}${domain.tld}`.toLowerCase();

/** The "and more…" card shown after the featured domains. */
export const moreDomains = {
  title: "And more…",
  description:
    "The portfolio holds additional premium names beyond the ones featured here. Tell me the kind of name you're looking for and I'll share what's available.",
  cta: "Ask about the full portfolio",
};

export const trustPoints = [
  {
    title: "Clear Communication",
    description:
      "Updates in plain language, at every stage, so you always know where the project stands.",
  },
  {
    title: "Reliable Delivery",
    description:
      "Agreed scope, agreed timeline. Work is delivered the way it was discussed.",
  },
  {
    title: "Long-Term Collaboration",
    description:
      "Most projects turn into ongoing relationships, with support available when it is needed.",
  },
] as const;

export const process = [
  {
    step: "01",
    title: "Discover",
    description: "Understanding your goals, audience, and vision.",
  },
  {
    step: "02",
    title: "Plan",
    description: "Defining a clear strategy and practical direction.",
  },
  {
    step: "03",
    title: "Build",
    description: "Creating a polished and high-quality digital solution.",
  },
  {
    step: "04",
    title: "Deliver",
    description: "Testing, refining, and launching with confidence.",
  },
] as const;

export const trustSignals = [
  "80+ happy customers since 2020",
  "Clients across more than 20 countries",
  "Clear, documented project communication",
  "Professional and reliable delivery",
  "Continued support when required",
] as const;

/** Options shown in the contact form's "Service needed" select. */
export const services = [
  "Website Development",
  "Domain Acquisition / Purchase",
  "Domain Inquiry (from portfolio)",
  "UI/UX & Visual Design",
  "Digital Strategy Consultation",
  "Content Creation",
  "Something Else",
] as const;

/**
 * Answers shown in the "Who is Uzair Qureshi?" section.
 * The exact same text is used for the FAQ structured data in lib/seo.ts,
 * which is what Google and AI assistants read when someone asks
 * "who is Uzair Qureshi?". Keep both in sync by editing here only.
 */
export const faq = [
  {
    question: "Who is Uzair Qureshi?",
    answer:
      "Uzair Qureshi is a Pakistan-based domain investor, web developer, and digital entrepreneur. He is the Co-Founder of PDFConverter.io, a privacy-first platform for browser-based PDF tools. He began freelancing in 2020 and has since worked with clients across more than 20 countries, serving over 80 happy customers in web development, domain investing, digital design, and content creation.",
  },
  {
    question: "What does Uzair Qureshi do?",
    answer:
      "Uzair Qureshi works across five areas: domain investing (acquiring and developing premium domain names), web development (fast, responsive, modern websites), digital strategy (turning early-stage ideas into market-ready online brands), UI/UX and visual design, and content creation, including digital and Islamic content.",
  },
  {
    question: "Is Uzair Qureshi the Co-Founder of PDFConverter.io?",
    answer:
      "Yes. Uzair Qureshi is a Co-Founder of PDFConverter.io, where he focuses on product strategy and development. PDFConverter.io offers fast, browser-based PDF tools that process files directly on the user's own device.",
  },
  {
    question: "Which premium domains does Uzair Qureshi own?",
    answer:
      "Uzair Qureshi's premium domain portfolio includes CloudGaming.io, WebsiteDevelopment.io, Business.tokyo, and InformationTechnology.us, along with further premium names available on request. These domains are selected for their branding strength, market relevance, and long-term potential, and are available for acquisition.",
  },
  {
    question: "Where is Uzair Qureshi based and how can you contact him?",
    answer:
      "Uzair Qureshi is based in Pakistan and works with clients worldwide. He can be reached by email at meuzairqureshi@gmail.com, or through the contact form on uzairqureshi.com. He is also on LinkedIn, Facebook, Instagram, TikTok, X, and YouTube as @meuzairqureshi.",
  },
] as const;
