import type { TimelineEntry } from "@/content/types";

/** Newest first. Schooling is deliberately left off the site. */
export const timeline: TimelineEntry[] = [
  {
    date: "2026",
    title: "Published Indian Patent, co-inventor",
    org: null,
    kind: "patent",
    detail: [
      "Semantic and LLM-Guided Autonomous Incident Triage and Resolution Routing System for Microservice Swarm Architectures (S-LIA).",
      "An AIOps framework combining LLM-based semantic reasoning, graph-constrained causal inference, and autonomous incident routing.",
    ],
    tags: ["AIOPS", "LLM", "MICROSERVICES"],
  },
  {
    date: "May 2026 – Jul 2026",
    title: "Software Development Intern",
    org: "NP Medtech",
    kind: "work",
    detail: [
      "Built and maintained responsive frontend components for a quality management system in React and TypeScript.",
      "Shipped reusable UI components, form validations, and bug fixes through code review.",
      "Worked in an Agile team using Git and GitHub, with testing and CI.",
      "Contributed to an end to end Random Forest time-series classification pipeline for insulin level prediction from biomedical sensor data.",
    ],
    tags: ["REACT", "TYPESCRIPT", "CI", "ML"],
  },
  {
    date: "Nov 2023",
    title: "Research Intern",
    org: "Poornam Ecovision Foundation",
    kind: "research",
    detail: [
      "Contributed to climate change research through environmental metadata collection.",
    ],
  },
  {
    date: "2023 – 2027",
    title: "B.Tech, Computer Science and Business Systems",
    org: "Vellore Institute of Technology, Vellore",
    kind: "education",
    detail: ["CGPA 9.00 / 10. Expected graduation 2027."],
  },
];

export const certifications: string[] = [
  "IBM · Generative AI using watsonx (2025)",
  "Udemy · 100 Days of Code, Python Bootcamp (2025)",
  "Udemy · Full-Stack Web Development Bootcamp (2025)",
];
