export const site = {
  name: "Rohan Manikhandan",
  shortName: "Rohan M.",
  role: "Full-stack engineer",
  location: "Pune, Maharashtra, India",
  email: "rohanmanikhandan@gmail.com",
  resume: "/Rohan_Manikhandan_Resume.pdf",
  url: "https://rohanmanikhandan.com", // TODO: replace with the real domain
  links: {
    github: "https://github.com/Rohan-2604",
    linkedin: "https://www.linkedin.com/in/rohan-manikhandan-a705422a8/",
    leetcode: "https://leetcode.com/u/Rohan-2604/",
  },
  seo: {
    title: "Rohan Manikhandan — Full-stack engineer",
    description:
      "Third year CSE (Business Systems) student at VIT Vellore building full-stack products. SettleUp, DriftGuard, and applied ML work. Open to SDE roles for 2027.",
    ogTagline: "COMPUTER SCIENCE ENGINEER · VIT VELLORE · 2027",
  },
};

/** A link is only rendered when its value has been filled in. */
export const isResolved = (value: string | null): value is string =>
  typeof value === "string" && value.length > 0 && value !== "TODO";

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "toolkit", label: "Toolkit" },
  { id: "track", label: "Track record" },
  { id: "contact", label: "Contact" },
];

export const home = {
  hero: {
    eyebrow: "COMPUTER SCIENCE ENGINEER · VIT VELLORE",
    nameLines: ["Rohan", "Manikhandan"],
    tagline:
      "I build full-stack products end to end, from the schema to the last pixel. I am happiest on the problems that need an actual algorithm rather than a workaround.",
    status: "OPEN TO SDE AND FULL-STACK ROLES · GRADUATING 2027",
    primaryCta: { label: "View selected work", href: "#work" },
    secondaryCta: { label: "Download resume ↓", href: site.resume },
    scrollCue: "SCROLL",
  },
  about: {
    eyebrow: "BACKGROUND",
    heading: "How I got here.",
    paragraphs: [
      "I am in my third year of Computer Science and Business Systems at VIT Vellore, which in practice means I spend half my time on systems and the other half on why anyone would pay for them. The mix suits me. It pushes me to ask what a feature is worth before I ask how to build it.",
      "Most of what I know came from shipping. A settlement engine that had to be provably minimal, a portfolio tracker that had to survive live market data, an attrition model that had to stay honest on an imbalanced dataset. I like the part of the work where a rough idea turns into something with a schema, a test, and a deploy.",
    ],
    facts: [
      { label: "DEGREE", value: "B.Tech, Computer Science and Business Systems" },
      { label: "INSTITUTE", value: "Vellore Institute of Technology, Vellore" },
      { label: "CGPA", value: "9.00 / 10" },
      { label: "GRADUATING", value: "2027" },
      { label: "BASED IN", value: "Pune, Maharashtra" },
      { label: "FOCUS", value: "Full-stack engineering, applied ML" },
    ],
  },
  work: {
    eyebrow: "SELECTED WORK",
    heading: "Three builds worth explaining.",
    aside: "DRAG OR SCROLL →",
    cardCta: "View case study",
    closing: {
      body: "Something you want built? I am always up for a problem that does not have an obvious answer yet.",
      cta: { label: "Get in touch", href: "#contact" },
    },
  },
  toolkit: {
    eyebrow: "TOOLKIT",
    heading: "What I reach for.",
    /** Repeated strip under the section heading. */
    marqueeLabel: "Everyday tools",
  },
  track: {
    eyebrow: "TRACK RECORD",
    heading: "Where I have been.",
    certificationsLabel: "CERTIFICATIONS",
    patentChip: "PATENT",
  },
  contact: {
    eyebrow: "CONTACT",
    heading: "Say hello.",
    body: "Recruiting for a 2027 role, want to talk about something I built, or have a problem worth chasing? My inbox is open and I reply.",
  },
  /**
   * Full-bleed bands between sections. Decorative repetition of facts already
   * on the page — nothing here is new information.
   */
  tickers: {
    top: [
      "FULL-STACK",
      "ALGORITHMS",
      "APPLIED ML",
      "VIT VELLORE",
      "GRADUATING 2027",
    ],
    mid: ["SETTLEUP", "DRIFTGUARD", "ATTRITION PREDICTOR", "PUBLISHED PATENT"],
    low: [
      "OPEN TO SDE ROLES",
      "SAY HELLO",
      "BUILT END TO END",
      "SCHEMA TO PIXEL",
    ],
  },
  footer: {
    left: "© 2026 Rohan Manikhandan",
    center: "Back to top ↑",
    right: "Pune ↔ Vellore, India",
  },
};

export const contactLinks = [
  { label: "RESUME ↓", href: site.resume, external: true },
  { label: "GITHUB", href: site.links.github, external: true },
  { label: "LINKEDIN", href: site.links.linkedin, external: true },
  { label: "LEETCODE", href: site.links.leetcode, external: true },
];

export const caseStudy = {
  backLabel: "← All work",
  headings: {
    overview: "Overview",
    problem: "The problem",
    approach: "Approach",
    architecture: "Architecture",
    built: "What I built",
    result: "Result",
    stack: "Stack",
    next: "Next project",
  },
  specLabels: {
    role: "ROLE",
    stack: "STACK",
    timeline: "TIMELINE",
    links: "LINKS",
  },
};

export const notFound = {
  eyebrow: "404",
  heading: "This page does not exist.",
  body: "The link may be out of date, or the page was never here. Everything on the site is one scroll away from the home page.",
  cta: { label: "Back to home", href: "/" },
};
