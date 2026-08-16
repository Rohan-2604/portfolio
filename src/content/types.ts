export interface Project {
  slug: string;
  index: number;
  year: string;
  title: string;
  oneLiner: string;
  summary: string;
  tags: string[];
  repo: string | null;
  live: string | null;
  role: string;
  timeline: string;
  overview: string;
  problem: { intro: string; constraints: string[] };
  approach: { heading: string; body: string }[];
  built: string[];
  result: string;
  stats: { value: string; label: string }[];
  stack: { group: string; items: string[] }[];
}

export interface TimelineEntry {
  date: string;
  title: string;
  org: string | null;
  detail: string[];
  kind: "work" | "patent" | "education" | "research";
  tags?: string[];
}

export interface ToolkitGroup {
  label: string;
  items: string[];
}
