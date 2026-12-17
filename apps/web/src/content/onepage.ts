import { asset, video } from "@rosspower/ui/lib/asset";
import { socials } from "@rosspower/ui/content/brand";

/**
 * All the copy for the one-page site (Dec 2026 redesign). The page mirrors Ross's one-pager:
 * who he is, everything he does and who each thing is for, then speaking, about and contact.
 * Written in Ross's first person, as the one-pager is.
 */

export const hero = {
  /** Ross's line, and the title of his first keynote. */
  quote: "Your only limitation is your imagination.",
  /** The same line as it breaks in the hero. */
  quoteLines: ["Your only limitation", "is your imagination."],
  /** His portrait with the background cut away, which the hero draws in dots. A local copy of images/ross/ross-cutout.png. */
  portrait: "/static/hero/ross-cutout.png",
  headline: "Guiding people and businesses to put AI to work properly.",
  body: "I'm the founder of AI Powered. I train teams, set up AI inside companies and help experts turn what they know into products.",
  primary: { label: "See what I do", href: "/#work" },
  secondary: { label: "Book Ross", href: "/#contact" },
  video: {
    src: video("videos/hero/hero-home.mp4"),
    poster: asset("images/hero/hero-home-poster.jpg"),
  },
};

export type WorkRow = {
  name: string;
  /** Second line of the name, lighter ("consulting" under "AI Powered"). */
  sub?: string;
  body: string;
  /** The small monospace line under the body. */
  meta: string;
  link: { label: string; href: string; external?: boolean };
  /** The brand's own logo, shown in place of the typed name. `mask` logos are recoloured black; `ross` is the site logo. */
  logo?: { kind: "mask" | "image"; src: string; ratio: number; height: number } | { kind: "ross" };
  /** Bookable options shown as buttons in place of the row's single link (the row itself is then not a link). */
  options?: { label: string; detail: string; href: string }[];
  /** Partner logos shown small and grey under the row's text. */
  partners?: { name: string; src: string; ratio: number; height: number }[];
  /** Two photos shown under the row. */
  photos?: { src: string; alt: string; position?: string }[];
};

/* New images for the redesign sit in apps/web/public/static until they are uploaded to the R2 bucket (production proxies /assets to R2). */
const aiPoweredLogo = { kind: "mask", src: "/static/work/logo-ai-powered.png", ratio: 1024 / 176, height: 26 } as const;

/** "What I do", grouped by who it is for. Copy from the one-pager. */
export const work: { audience: string; rows: WorkRow[] }[] = [
  {
    audience: "For companies",
    rows: [
      {
        name: "AI Powered",
        sub: "Consulting",
        logo: aiPoweredLogo,
        body: "We set up, train and run Claude inside companies of 50 to 450 people. It often starts with an AI Innovation workshop for the team.",
        meta: "aipowered.xyz · AI Innovation workshops",
        link: { label: "Visit aipowered.xyz", href: "https://aipowered.xyz", external: true },
      },
    ],
  },
  {
    audience: "For schools, universities and events",
    rows: [
      {
        name: "AI Powered",
        sub: "Education",
        logo: aiPoweredLogo,
        body: "I deliver live and virtual education: human-centred innovation, ideation and strategy workshops based on design thinking methodologies.",
        meta: "Workshops · events · schools and universities",
        link: { label: "Ask about teaching", href: "/#contact" },
      },
    ],
  },
  {
    audience: "For partners and communities",
    rows: [
      {
        name: "AI Powered",
        sub: "Partners",
        logo: aiPoweredLogo,
        body: "I license the AI Powered methodology and white-label my services, so any thought leader, educator or community can offer AI training under their own brand.",
        meta: "With Voyria: from AI-dabbling to AI-powered in six weeks · also BIP100",
        partners: [
          { name: "Voyria", src: "/static/work/logo-voyria.png", ratio: 176 / 64, height: 30 },
          { name: "BIP100 Club", src: "/static/work/logo-bip100.webp", ratio: 780 / 200, height: 30 },
        ],
        link: { label: "Ask about partnering", href: "/#contact" },
        options: [
          { label: "Voyria AI course", detail: "Cohort 2 · starting January 2027", href: "https://voyria.com/ai-course-cohort2" },
          { label: "Ask about partnering", detail: "License the methodology", href: "/#contact" },
        ],
      },
    ],
  },
  {
    audience: "For experts, coaches and business owners",
    rows: [
      {
        name: "AIP100",
        logo: { kind: "mask", src: "/static/work/logo-aip100.png", ratio: 1000 / 286, height: 40 },
        body: "A community of 100 experts who productize, systemize and monetize what they know with AI, with weekly live sessions.",
        meta: "aip100.com · opens 19 January 2027",
        link: { label: "Visit aip100.com", href: "https://aip100.com", external: true },
      },
      {
        name: "Pistachio",
        logo: { kind: "image", src: "/static/work/logo-pistachio.svg", ratio: 484.76 / 110, height: 38 },
        photos: [
          { src: "/static/work/pistachio-calm.jpg", alt: "The Pistachio site: from the chaos of many tools to the calm of one", position: "top" },
          { src: "/static/work/pistachio-problem.jpg", alt: "The Pistachio site: you started coaching, somewhere along the way you became the admin", position: "top" },
        ],
        body: "Software I co-founded: one workspace where coaches and educators run their programmes, groups and client work, and take payment.",
        meta: "heypistachio.ai",
        link: { label: "Visit heypistachio.ai", href: "https://heypistachio.ai", external: true },
      },
      {
        name: "Ross Power",
        sub: "One-to-one coaching",
        logo: { kind: "ross" },
        body: "Private sessions with me for owners and leaders who want to use AI in their own work and business.",
        meta: "Private sessions with Ross",
        link: { label: "Ask about coaching", href: "/#contact" },
        options: [
          { label: "20-minute discovery", detail: "Intro call with Ross", href: "https://discovery.rosspower.ai/" },
          { label: "AI Audit & Strategy", detail: "90 minutes · £500", href: "https://links.aipowered.xyz/widget/bookings/aip-audit" },
        ],
      },
    ],
  },
  {
    audience: "In public",
    rows: [
      {
        name: "Ross Power",
        sub: "Speaking and writing",
        logo: { kind: "ross" },
        body: "Speaking and writing about AI in plain English. Keynotes for companies, people teams and expert businesses. More than 100,000 followers.",
        meta: "Four keynotes · Instagram @rosspower",
        link: { label: "See the keynotes", href: "/#speaking" },
      },
    ],
  },
];

/** The strip under "What I do". Figures confirmed by Ross, 10 Dec 2026. */
export const numbers = [
  { value: "100,000+", label: "followers following along across every platform" },
  { value: "200+", label: "people trained through the AI Powered methodology, as individuals and inside companies" },
  { value: "2027", label: "speaking already planned across the US, London, Bali, Dubai, Singapore and more" },
];

export type Keynote = {
  slug: string;
  /** For the booking form: ?talk=<slug> picks this enquiry type. */
  kind: string;
  title: string;
  /** Who it is for, in a few words (shown on the closed row). */
  audience: string;
  promise: string;
  /** The programme description an organiser can paste into an agenda. */
  description: string;
  leaveWith: string[];
  formats: string;
};

/** The four keynotes, from Ross's speaking draft of 10 Dec 2026. */
export const keynotes: Keynote[] = [
  {
    slug: "the-only-limitation-is-your-imagination",
    kind: "Keynote",
    title: "2027: the only limitation is your imagination",
    audience: "Mixed business audiences",
    promise: "Your audience leaves knowing what they could build with AI this month, and wanting to.",
    description:
      "For most of history, making something new took skill, money and permission. In 2027 AI has removed all three. Ross Power, founder of AI Powered, builds a working tool live on stage from an audience suggestion, then shows why most people still build nothing. The barrier left is imagination: knowing what is worth making. Attendees leave with a plain picture of what AI can now do and one thing to build before the month ends.",
    leaveWith: [
      "A clear, jargon-free picture of what AI can do in 2027.",
      "Proof, seen live, that a non-technical person can build a working tool in minutes.",
      "One specific thing to build in the next 30 days.",
    ],
    formats: "20 or 45 minute keynote, in person or virtual. Pairs with a 90 minute build session for up to 40 people.",
  },
  {
    slug: "business-is-a-team-sport",
    kind: "Keynote",
    title: "Business is a team sport. AI is being played solo.",
    audience: "Leaders of companies with 50 to 450 people",
    promise: "Leaders leave knowing where their company's AI work actually lives, and the order to fix it in.",
    description:
      "Everyone in your company is getting faster with AI, and the company is getting more fragmented. Dashboards nobody else can open, tools on personal logins, company data in places IT has never heard of. Ross Power, founder of AI Powered, shows why this has happened before, with the PC and with shared documents, and how it ended each time. Leaders leave with one question to ask their team on Monday and a six-month plan to make AI a team sport.",
    leaveWith: [
      "One question to ask their team that shows how fragmented their AI work is.",
      "A six-month order of work: pick one home, set up identity and permissions, train people to build inside it, then build and run the shared apps.",
      "A way to explain the risk to a board without hype or panic.",
    ],
    formats: "30 or 45 minute keynote, or keynote plus a half-day AI Innovation workshop for the leadership team.",
  },
  {
    slug: "who-gets-the-hours-back",
    kind: "Keynote",
    title: "Who gets the hours back?",
    audience: "HR and people leaders",
    promise:
      "People leaders leave with a way to turn fear of AI into first use, and a fair answer to what happens to the time it saves.",
    description:
      "Your staff are already using AI, and many are hiding it. They will not show you what they have automated until they know what happens to the hours they save. Ross Power, founder of AI Powered, explains why fear is highest among the people who have never tried the tools, and why policy alone does not shift it. People leaders leave with a time-saved charter, a one-page AI policy outline and a hands-on plan for the first 30 days.",
    leaveWith: [
      "A time-saved charter template to adapt.",
      "A one-page AI policy outline in plain English.",
      "A 30 day plan to get one team using AI in the open.",
    ],
    formats: "30 or 45 minute keynote, or a half-day workshop for a people team.",
  },
  {
    slug: "productize-yourself",
    kind: "Keynote",
    title: "Productize yourself: the hard word is now “yourself”",
    audience: "Coaches, consultants and expert business owners",
    promise: "Experts leave with a first product idea that is theirs alone, and a method to build it.",
    description:
      "In 2018, “productize yourself” was hard because of the first word. Building a product took code, capital or a team. In 2027 AI does the building, so the hard word is “yourself”: knowing what is yours to make. Ross Power, founder of AI Powered and the AIP100 community, shows experts how to productize, systemize and monetize what they know. Attendees leave with a first product idea and the steps to build it without learning to code.",
    leaveWith: [
      "A one-sentence first product idea drawn from their own expertise.",
      "The productize, systemize, monetize method on one page.",
      "A test for which parts of their work AI cannot copy.",
    ],
    formats: "30 or 45 minute keynote, or a 90 minute working session where each person drafts their product.",
  },
];

export const speaking = {
  label: "Speaking",
  body: "Every talk names one audience and one problem, and each is tailored to your event. I travel internationally, with speaking already planned across the US, London, Bali, Dubai, Singapore and more through 2027.",
  /** The same words as `body`, as the section's statement and the line under it. */
  title: "Every talk names one audience and one problem.",
  lede: "Each is tailored to your event. I travel internationally, with speaking already planned across the US, London, Bali, Dubai, Singapore and more through 2027.",
  /** Applies to every talk (the speaking draft's "Applies to every talk"). */
  stagesLabel: "Recent stages",
  stages: [
    {
      title: "HR APAC Forum",
      meta: "Keynote · Bali, September 2026",
      src: asset("images/events/hr-apac-forum.jpg"),
      alt: "Ross giving his keynote at HR APAC Forum in Bali",
    },
    {
      title: "Productize Yourself tour",
      meta: "Four events, 200+ people",
      src: "/static/events/productize-tour.jpg",
      alt: "Ross speaking to a full room at a Productize Yourself tour event, with slides on a screen beside him",
    },
  ],
};

export const about = {
  label: "About",
  body: [
    "I'm the founder of AI Powered. I speak on putting AI to work in companies, people teams and expert businesses.",
    "I grew up in an entrepreneurial family and was always the one asking the questions. Today I take complex ideas and make them simple, for keynote audiences, boardrooms and classrooms. I work internationally and I come to you.",
  ],
  /** Ross's black and white profile photo (1280×1600). */
  photo: { src: asset("images/ross/portrait.jpg"), alt: "Ross Power, black and white portrait" },
};


export const contact = {
  label: "Contact",
  body: "A keynote, a workshop, work inside your company, a partnership or coaching. We'll come back to you within two working days.",
  /** The same words as `body`, as the section's statement and the line under it. */
  title: "A keynote, a workshop, work inside your company, a partnership or coaching.",
  lede: "We'll come back to you within two working days.",
  thanks: {
    title: "Thank you",
    body: "We've got your enquiry and will come back to you within two working days.",
  },
};

/** The black band at the bottom, as on the one-pager. */
export const footer = {
  sites: [
    { label: "rosspower.ai", href: "/" },
    { label: "aipowered.xyz", href: "https://aipowered.xyz" },
    { label: "aip100.com", href: "https://aip100.com" },
    { label: "heypistachio.ai", href: "https://heypistachio.ai" },
  ],
  company:
    "AI Powered Group L.L.C-FZ · Meydan Grandstand, 6th Floor, Meydan Road, Nad Al Sheba, 417541 Dubai, United Arab Emirates",
};

/** "Find Ross Power": his three main profiles, with the follower counts kept in packages/ui/src/content/brand.ts. */
export const find = {
  label: "Find Ross Power",
  profiles: (["X", "Instagram", "LinkedIn"] as const).map((label) => socials.find((s) => s.label === label)!),
};
