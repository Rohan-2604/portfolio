import type { ToolkitGroup } from "@/content/types";

export const toolkit: ToolkitGroup[] = [
  {
    label: "BUILD",
    items: ["Python", "Java", "C++", "C", "TypeScript", "JavaScript", "SQL"],
  },
  {
    label: "INTERFACE",
    items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    label: "DATA AND ML",
    items: [
      "PostgreSQL",
      "Prisma",
      "scikit-learn",
      "pandas",
      "NumPy",
      "Matplotlib",
      "SHAP",
    ],
  },
  {
    label: "SHIP",
    items: ["Node.js", "Express", "FastAPI", "Docker", "Git", "GitHub", "Linux", "CI"],
  },
];

export const foundations = {
  label: "FOUNDATIONS",
  items:
    "Data structures and algorithms, OOP, DBMS, operating systems, computer networks, software engineering, cloud, microservices, information security",
};
