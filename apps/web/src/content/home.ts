import { asset, video } from "@rosspower/ui/lib/asset";

/** The homepage hero: Ross's headline over the event video (like the aipowered.xyz hero). */
/** The homepage hero, as on Andi's board: the Ross Power logo over the event video, in a rounded card. */
export const hero = {
  /** The H1's text (the logo shows it). */
  name: "Ross Power",
  /** The aipowered.xyz hero video (Ross at his events), re-encoded muted at 1600px for this site. */
  video: {
    src: video("videos/hero/hero-home.mp4"),
    poster: asset("images/hero/hero-home-poster.jpg"),
  },
};

/** Ross's line, the band after the ticker (from Andi's board). */
export const rossLine = {
  quote: "“Your only limitation is your imagination.”",
  signature: "ross power",
};

/** The previous hero (components/home/HeroQuote.tsx), kept so it can come back. */
export const heroQuote = {
  eyebrow: "Founder · Speaker · Educator",
  /** The H1, in two lines; the second takes the italic accent. */
  headline: ["Your only limitation", "is your imagination."],
  video: {
    src: video("videos/hero/hero-home.mp4"),
    poster: asset("images/hero/hero-home-poster.jpg"),
  },
  secondaryCta: { label: "See the keynotes", href: "/#keynotes" },
};

/** The previous hero (components/home/HeroSpotlight.tsx), kept so it can come back. */
export const heroSpotlight = {
  label: "Founder · Speaker · Educator",
  /** The H1, and the only all-caps text on the site. */
  name: "ROSS POWER",
  scrollCue: "Scroll to see more",
};

// TODO(ross): confirm each figure and its source before launch.
export const stats = [
  { value: 100, prefix: "", suffix: "K+", label: "Followers", desc: "following along across every platform" },
  { value: 1000, prefix: "~", suffix: "", label: "People in the room", desc: "through his events and programmes in the past year" },
  { value: 130, prefix: "", suffix: "+", label: "Founders trained", desc: "now putting AI to work in their own businesses" },
  { value: 120, prefix: "", suffix: "+", label: "Hours live", desc: "of live AI education since January 2025" },
];

export const about = {
  bio: [
    "Raised in an entrepreneurial family and always the one asking the questions, Ross is the founder of AI Powered, an educator and a speaker.",
    "He takes complex ideas and makes them simple. Right now that means AI, for keynote crowds, boardrooms and podcast audiences from Bali to London.",
  ],
  photo: { src: asset("images/events/event-02.jpg"), alt: "Ross on stage with a microphone, pointing to the room" },
};

/** Keynotes (Andi's feedback, step 04): one wide photo over the heading, then the four keynote cards. */
export const keynotesIntro = {
  body: "Every keynote is shaped around your audience.",
  photo: {
    src: asset("images/events/speaker-wide.jpg"),
    alt: "Ross on stage in Seminyak with a microphone, in front of a projector screen",
  },
};

export type Talk = {
  slug: string;
  /** For the booking form: ?talk=<slug> picks this enquiry type. */
  kind: string;
  /** The pill on the card and in the pop-out (lowercase, as on Andi's board). */
  tag: string;
  title: string;
  /** The words set in Instrument Serif italic in the pop-out title. */
  accent: string;
  /** How long it runs, shown in the pop-out's pill. */
  length: string;
  /** The one line on the card. */
  card: string;
  /** The pop-out's intro. */
  body: string;
  /** "How the keynote runs" and "the room walks away with" (Andi's build guide, step 09). */
  runs: string[];
  walksAway: string;
};

/**
 * The four keynotes, in this order (Andi's build guide, steps 08 and 09). Each card opens its pop-out;
 * "book ross" there goes to /contact?talk=<slug>, which picks Keynote and names the keynote.
 */
export const talks: Talk[] = [
  {
    slug: "imagination",
    kind: "Keynote",
    tag: "signature keynote",
    title: "The Only Limitation Is Your Imagination",
    accent: "Your Imagination",
    length: "20 to 60 min",
    card: "With AI, what you can build is no longer limited by your skills, your budget or your team's size.",
    body: "With AI, what you can build is no longer limited by your skills, your budget or your team's size. Your audience leaves seeing what is now possible for them, and with the confidence to start on the idea they've been putting off.",
    runs: [
      "What one person can now build in a week that used to take a team",
      "Real examples from founders Ross has trained",
      "Where the limits are now: taste, focus and the questions you ask",
      "One thing to try on Monday",
    ],
    walksAway: "A new sense of what is possible for them, and one concrete first step.",
  },
  {
    slug: "humans-decide",
    kind: "Keynote",
    tag: "keynote",
    title: "The Humans Decide",
    accent: "Decide",
    length: "20 to 60 min",
    card: "Organisations buy the AI tools long before anyone works out how their teams will use them.",
    body: "Organisations buy the AI tools long before anyone works out how their teams will use them. Leaders leave knowing why adoption starts with people, and how to close that gap in their own teams.",
    runs: [
      "Why organisations buy AI tools before they know how teams will use them",
      "What adoption looks like when it starts with people",
      "Where the gap shows up in real teams",
      "The first three moves for a leadership team",
    ],
    walksAway: "A people-first plan for AI adoption they can start this quarter.",
  },
  {
    slug: "three-intelligences",
    kind: "Keynote",
    tag: "keynote",
    title: "Three Intelligences",
    accent: "Intelligences",
    length: "20 to 60 min",
    card: "Human, artificial and divine. AI gives us back time, and the real question is what we do with it.",
    body: "AI gives us back time, and the real question is what we do with it. Your audience leaves with a simple way to work backwards from the outcome they want, and a clear order to put things in: peace, then people, then tools.",
    runs: [
      "Human, artificial and divine intelligence",
      "What AI gives back: time",
      "Working backwards from the outcome you want",
      "The order: peace, then people, then tools",
    ],
    walksAway: "A simple way to decide what to do with the time AI gives back.",
  },
  {
    slug: "context",
    kind: "Keynote",
    tag: "keynote",
    title: "Context",
    accent: "Context",
    length: "20 to 60 min",
    card: "What the human brain can teach us about AI, explained in plain English.",
    body: "The brain is a context machine, and most teams build their AI on sand. Your room leaves with the foundations of using AI well, explained in plain English.",
    runs: [
      "The brain as a context machine",
      "Why most teams build their AI on sand",
      "The foundations of using AI well, in plain English",
      "What to set up first",
    ],
    walksAway: "The foundations of using AI well, explained so non-technical people can act on them.",
  },
];

/** Past speeches (Andi's feedback, step 06): two tiles. */
export const events = [
  {
    title: "HR APAC Forum",
    meta: "Keynote · Bali, Sept 2026",
    src: asset("images/events/hr-apac-forum.jpg"),
    alt: "Ross giving his keynote at HR APAC Forum in Bali",
  },
  {
    title: "Productize Yourself tour",
    meta: "Four events, 200+ people",
    src: asset("images/events/productize-yourself.jpg"),
    alt: "Ross speaking with a microphone at the Productize Yourself tour in Bali",
  },
];

/** Podcast: Ross as a podcast guest (Andi's feedback, step 05). */
export const podcast = {
  line: "Ross is ready to have a chat.",
  body: "Practical AI your listeners can use the same day, founder stories from Bali to London, and real numbers from the rooms he runs.",
  cta: { label: "Book Ross for your podcast", href: "/contact?type=podcast" },
  topics: [
    "AI and ADHD: using AI to work with the way your brain works",
    "Growing up at Ecademy and what it taught him about tech hype",
    "Starting again at 30, from product roles to AI education in Bali",
    "Why people who don't code may get the most out of AI",
    "Taste: the one skill AI can't do for you",
    "Keeping teams human while AI takes on more of the work",
  ],
};

/** The ticker under the hero (Andi's build guide, step 05), repeated to fill the loop. */
export const ticker = ["making ai simple", "founder of ai powered", "speaker", "educator"];

/**
 * Student quotes from AI Powered case studies (aipowered-website src/lib/page-content/stories.ts),
 * with the portraits used there. Quotes are verbatim; a leading "…" marks the ones that start mid-sentence.
 */
// TODO(ross): confirm these quotes and photos can be used on rosspower.ai as well as aipowered.xyz.
export const quotes = {
  // The number matches the "Founders trained" stat.
  heading: { plain: "130+ founders trained by Ross,", accent: "in their own words." },
  items: [
    {
      quote: "…he's very good at making AI accessible.",
      name: "Ashley",
      role: "Executive coach, Ashley Blackmore Coaching",
      photo: asset("images/stories/ashley.jpg"),
    },
    {
      quote: "I feel like I have a whole team behind me.",
      name: "Doris",
      role: "1:1 coach",
      photo: asset("images/stories/doris.jpg"),
    },
    {
      quote: "Previously, we would ask somebody to do that for us. Now we can actually do it ourselves.",
      name: "Daniel",
      role: "Business owner",
      photo: asset("images/stories/daniel.jpg"),
    },
    {
      quote: "…it's something that I wasn't expecting to be able to deliver before the cohort.",
      name: "Charlie",
      role: "Climate consultant",
      photo: asset("images/stories/charlie.jpg"),
    },
    {
      quote: "…it's fundamentally changed how I run my business.",
      name: "Eliot",
      role: "Co-founder, Maximy",
      photo: asset("images/stories/eliot.jpg"),
    },
    {
      quote: "…can see that I can do a lot of stuff that I thought I had to outsource to people…",
      name: "Simon",
      role: "Marketing and PR professional",
      photo: asset("images/stories/simon.jpg"),
    },
    {
      quote: "I didn't need to add anything to it or hire anybody else to like patch it up.",
      name: "James",
      role: "Sports apparel consultant",
      photo: asset("images/stories/james.jpg"),
    },
    {
      quote: "…it definitely brought me up to speed. So I feel so much more confident… in the working world.",
      name: "Jamie",
      role: "Connection facilitator",
      photo: asset("images/stories/jamie.jpg"),
    },
    {
      quote: "I was attending his cohort for AI and I created all my business.",
      name: "Miri",
      role: "Programme participant",
      photo: asset("images/stories/miri.jpg"),
    },
  ],
};

/** "Work with ross": the closing call to action above the footer, sending people to AI Powered (from Andi's board). */
export const work = {
  heading: { plain: "ai, explained", accent: "for non-techies." },
  line: "AI-powered, not AI-replaced.",
  cta: { label: "Work with Ross", href: "https://www.aipowered.xyz/" },
};
