/**
 * Section 7.6 — a hand-built inline SVG diagram per case study.
 * Each entry is a stack of rows; every row is a horizontal band of boxes and
 * an arrow runs from each row to the next. 5 to 8 boxes per diagram.
 */
export interface ArchitectureDiagram {
  /** Screen-reader equivalent for the decorative SVG. */
  alt: string;
  rows: string[][];
  note?: string;
}

export const architecture: Record<string, ArchitectureDiagram> = {
  settleup: {
    alt: "SettleUp architecture. A React and TypeScript client calls an Express API guarded by JWT authentication and role-based access control. The API drives a settlement engine and a currency service, both reading and writing a PostgreSQL database through Prisma.",
    rows: [
      ["React + TypeScript client"],
      ["Express API", "JWT auth + RBAC"],
      ["Settlement engine", "Currency service"],
      ["PostgreSQL via Prisma"],
    ],
    note: "Balances are always derived from expenses and splits, never stored.",
  },
  driftguard: {
    alt: "DriftGuard architecture. A React and TypeScript dashboard calls FastAPI services, which fan out to a market data module, an analytics and drift layer, and Groq-backed recommendations, all persisted in PostgreSQL. The whole stack runs in Docker.",
    rows: [
      ["React + TypeScript dashboard"],
      ["FastAPI services"],
      ["Market data module", "Analytics and drift", "Groq recommendations"],
      ["PostgreSQL"],
    ],
    note: "Every service runs in Docker for reproducible local and deployed runs.",
  },
  "attrition-predictor": {
    alt: "Employee attrition predictor pipeline. An HR dataset flows through preprocessing and feature engineering, then SMOTENC balancing inside cross-validation folds feeding a gradient boosting model, then adaptive threshold selection, and finally a Streamlit interface.",
    rows: [
      ["HR dataset"],
      ["Preprocessing + feature engineering"],
      ["SMOTENC inside CV folds", "Gradient boosting"],
      ["Adaptive threshold selection"],
      ["Streamlit interface"],
    ],
    note: "Balancing sits inside the folds so no synthetic row reaches the test set.",
  },
};
