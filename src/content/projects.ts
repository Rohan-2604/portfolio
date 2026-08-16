import type { Project } from "@/content/types";

export const projects: Project[] = [
  {
    slug: "settleup",
    index: 1,
    year: "2026",
    title: "SettleUp",
    oneLiner: "Split a bill six ways, settle it in five transfers.",
    summary:
      "Full-stack expense sharing with JWT auth, role-based access, multi-currency support, and a greedy settlement engine that minimises the number of transfers between members.",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Tailwind CSS",
    ],
    repo: "https://github.com/Rohan-2604/SettleUp",
    live: "TODO",
    role: "Solo build, full stack",
    timeline: "2026",
    overview:
      "SettleUp is an expense sharing platform for groups that spend together and settle later. It handles the accounting, the currencies, and the awkward part at the end, which is working out who actually needs to pay whom.",
    problem: {
      intro:
        "In a group of six, a month of shared expenses can produce dozens of small debts. Settling them one by one is tedious and error prone. The interesting question is not what everyone owes in total, it is the smallest set of transfers that clears the board.",
      constraints: [
        "Balances must be exact, with no rounding drift across currencies",
        "Settlement has to run fast enough to feel instant on every expense change",
        "Group members need different permissions, since not everyone should be able to delete a shared expense",
        "Amounts in different currencies must be comparable at the time they were spent",
      ],
    },
    approach: [
      {
        heading: "SETTLEMENT ALGORITHM",
        body: "Every member is reduced to a single net balance, positive for creditors and negative for debtors. Sorting both sides and greedily matching the largest creditor against the largest debtor clears at least one participant per transfer, which caps the result at n minus 1 transfers and runs in O(n log n), dominated by the sort. In practice a six person group with 30 expenses settles in four or five transfers instead of dozens.",
      },
      {
        heading: "DATA MODEL AND ACCESS",
        body: "PostgreSQL through Prisma, with expenses, splits, and settlements as separate tables so history stays auditable and balances are always derived rather than stored. Authentication is JWT based, and role-based access control separates group owners from members at the route level.",
      },
      {
        heading: "MULTI-CURRENCY",
        body: "Expenses store their original currency and the conversion rate captured at entry time through a live currency API, so historical totals do not shift when rates move. Display currency is a per-user preference resolved at read time.",
      },
    ],
    built: [
      "JWT authentication with refresh handling and protected API routes",
      "Role-based access control across group and expense operations",
      "Greedy debt-settlement engine with unit tests on edge cases such as circular debt",
      "Live currency conversion with rates captured per expense",
      "React and TypeScript client with Tailwind, including group, expense, and settlement views",
      "Normalised PostgreSQL schema managed through Prisma migrations",
    ],
    result:
      "The settlement engine reduces a month of group expenses to a handful of transfers, and the balance view stays consistent across currencies because conversion is fixed at entry time rather than recomputed. It is the project I would most want to be asked about in an interview.",
    stats: [
      { value: "O(n log n)", label: "SETTLEMENT COMPLEXITY" },
      { value: "n − 1", label: "UPPER BOUND ON TRANSFERS" },
    ],
    stack: [
      { group: "CLIENT", items: ["React", "TypeScript", "Tailwind CSS"] },
      { group: "SERVER", items: ["Node.js", "Express", "JWT"] },
      { group: "DATA", items: ["PostgreSQL", "Prisma"] },
      { group: "INTEGRATIONS", items: ["Live currency conversion API"] },
    ],
  },
  {
    slug: "driftguard",
    index: 2,
    year: "2026",
    title: "DriftGuard",
    oneLiner: "Watch a portfolio drift away from its target, in real time.",
    summary:
      "Portfolio optimisation platform with real-time drift detection, analytics, and AI-assisted recommendations, built on FastAPI and React with a Dockerised deployment.",
    tags: [
      "FastAPI",
      "Python",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Docker",
      "Groq API",
    ],
    repo: "https://github.com/Mohak-0014/DriftGuard",
    live: "TODO",
    role: "Contributor, backend and analytics",
    timeline: "2026",
    overview:
      "A target allocation stops being a target the moment the market moves. DriftGuard tracks how far a portfolio has drifted from its intended weights, explains the drift, and suggests what to do about it.",
    problem: {
      intro:
        "Rebalancing decisions are usually made on stale spreadsheets. The gap between what an investor intended to hold and what they actually hold widens quietly, and by the time anyone checks, the exposure has changed shape.",
      constraints: [
        "Drift has to be computed against live market data, not end of day snapshots",
        "Analytics must stay responsive as the number of holdings grows",
        "Recommendations need to be explainable rather than a black box number",
        "The whole stack has to run reproducibly for other contributors",
      ],
    },
    approach: [
      {
        heading: "DRIFT AND ANALYTICS",
        body: "Holdings are valued against live market data and compared to target weights, producing per-asset and portfolio-level drift. The analytics layer computes allocation breakdowns and exposure summaries on top of the same valuation pass, so a single fetch serves the whole dashboard.",
      },
      {
        heading: "BACKEND DESIGN",
        body: "FastAPI services expose portfolio management and optimisation endpoints, backed by PostgreSQL. Market data integration is isolated behind its own module so a provider change does not ripple through the analytics code.",
      },
      {
        heading: "AI-ASSISTED RECOMMENDATIONS",
        body: "The Groq API turns computed drift and exposure into readable recommendations. The model never sees raw prices and never produces the numbers itself, it explains numbers the backend has already computed, which keeps the output grounded.",
      },
    ],
    built: [
      "FastAPI endpoints for portfolio management and optimisation workflows",
      "Market data integration layer feeding live valuation",
      "Financial analytics covering allocation, exposure, and drift",
      "AI-assisted recommendation flow built on computed analytics",
      "Docker setup for reproducible local and deployed runs",
    ],
    result:
      "Drift that used to be discovered on a monthly spreadsheet check is visible the moment it happens, with an explanation attached. Working inside a shared codebase also meant most of my decisions had to survive review, which changed how I write backend code.",
    stats: [],
    stack: [
      { group: "SERVER", items: ["FastAPI", "Python"] },
      { group: "CLIENT", items: ["React", "TypeScript"] },
      { group: "DATA", items: ["PostgreSQL"] },
      { group: "INFRA", items: ["Docker"] },
      { group: "AI", items: ["Groq API"] },
    ],
  },
  {
    slug: "attrition-predictor",
    index: 3,
    year: "2025",
    title: "Employee Attrition Predictor",
    oneLiner: "Predicting who leaves, on a dataset where almost nobody does.",
    summary:
      "Attrition prediction on imbalanced HR data using gradient boosting, SMOTENC balancing, and adaptive threshold optimisation, served through a Streamlit interface.",
    tags: ["Python", "scikit-learn", "Gradient Boosting", "SMOTENC", "Streamlit"],
    repo: "https://github.com/Rohan-2604/employee_attrition_prediction",
    live: "TODO",
    role: "Solo build",
    timeline: "2025",
    overview:
      "An employee attrition prediction system built around the real difficulty of HR data, which is that leavers are rare. The work sits less in the model choice and more in making the evaluation honest.",
    problem: {
      intro:
        "On an imbalanced HR dataset, a model that predicts nobody leaves is right most of the time and useless all of the time. Accuracy actively misleads here, and the default 0.5 decision threshold is close to arbitrary.",
      constraints: [
        "Heavy class imbalance between leavers and stayers",
        "A mix of categorical and numerical features, which rules out plain SMOTE",
        "Recall on the minority class matters more than overall accuracy",
        "The output has to be usable by someone who is not going to read a notebook",
      ],
    },
    approach: [
      {
        heading: "HANDLING IMBALANCE",
        body: "SMOTENC generates synthetic minority samples while respecting categorical features, applied inside the cross-validation folds rather than before splitting, so the evaluation does not leak synthetic rows into the test set.",
      },
      {
        heading: "MODEL AND TUNING",
        body: "Gradient boosting as the estimator, with hyperparameter tuning and evaluation on precision, recall, and F1 for the minority class rather than accuracy.",
      },
      {
        heading: "ADAPTIVE THRESHOLDS",
        body: "Instead of accepting 0.5, the decision threshold is selected against the metric that matters for the use case, which moves the model along the precision-recall curve to a point that is actually useful for HR intervention.",
      },
      {
        heading: "DELIVERY AND EXPLANATION",
        body: "A Streamlit interface takes employee attributes and returns a risk prediction, with feature attribution so the output can be questioned rather than just trusted.",
      },
    ],
    built: [
      "End to end preprocessing, feature engineering, and cleaning pipeline",
      "SMOTENC balancing applied inside cross-validation folds",
      "Gradient boosting model with hyperparameter tuning",
      "Adaptive threshold optimisation tuned to minority-class performance",
      "Streamlit application for single-employee prediction",
      "Feature attribution for model explanation",
    ],
    result:
      "Moving evaluation off accuracy and tuning the threshold deliberately turned a model that looked fine and did nothing into one that surfaces at-risk employees. This project is where I learned that most of applied ML is deciding what you are optimising for.",
    stats: [],
    stack: [
      {
        group: "MODELLING",
        items: ["scikit-learn", "Gradient Boosting", "SMOTENC"],
      },
      { group: "DATA", items: ["pandas", "NumPy"] },
      { group: "ANALYSIS", items: ["Matplotlib", "feature attribution"] },
      { group: "INTERFACE", items: ["Streamlit"] },
    ],
  },
];

export const getProject = (slug: string): Project | undefined =>
  projects.find((project) => project.slug === slug);

/** Section 7.10 — next project cycles back to the first. */
export const getNextProject = (slug: string): Project => {
  const at = projects.findIndex((project) => project.slug === slug);
  return projects[(at + 1) % projects.length];
};
