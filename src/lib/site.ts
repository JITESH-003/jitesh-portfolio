export const person = {
  name: "Jitesh Ahuja",
  role: "Full-Stack Developer",
  location: "Gurugram, India",
  email: "jiteshahuja782@gmail.com",
  phone: "+91 7015419637",
  github: "https://github.com/JITESH-003",
  linkedin: "https://linkedin.com/in/jitesh-ahuja-276143252",
};

export const hero = {
  kicker: "Full-Stack Developer — Gurugram, India",
  headline:
    "Backend-focused engineer building APIs, ML data pipelines, and interfaces that hold up in production.",
  intro:
    "Currently at Mylo, shipping CRM revenue APIs, Databricks ML pipelines, and full-stack dashboards used by real teams.",
};

export const about = [
  "I'm a backend-focused full-stack developer with production experience building REST APIs, ML data pipelines, and internal dashboards using Node.js, Express.js, Python, PySpark, and MySQL.",
  "I'm hands-on with ML model training and deployment on Databricks and MLflow, inventory alerting, CRM pipeline debugging, and full-stack dashboard engineering — the unglamorous work that keeps revenue numbers honest and delivery dates believable.",
];

export type Experience = {
  company: string;
  location: string;
  role: string;
  period: string;
  points: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    company: "Mylo — Raise Happiness",
    location: "Gurugram, India",
    role: "Tech Intern",
    period: "Jan 2026 — Present",
    points: [
      "Built secured CRM Campaign REST APIs including a Daily Breakdown endpoint (SQL aggregation, date-wise grouping, channel filters); fixed critical revenue pipeline bugs where blank rows were inflating 84–97% of reported revenue in Databricks.",
      "Enhanced the EDD (Estimated Delivery Date) ML pipeline on Databricks with automated post-training validation (MAE/RMSE thresholds), programmatic deployment to a Serving Endpoint via the MLflow REST API, and failure alerting.",
      "Diagnosed a Databricks Runtime mismatch, retrained the Churn Prediction model (Scikit-learn, PySpark, MLflow), restored the live Serving Endpoint, and reconnected the churn cron job for targeted MyloCash campaigns.",
      "Engineered OOS inventory alert webhooks triggering Orbit channel cards below the 7-day DRR threshold, delivering SKU-level marketing-spend and stock data using Python, Pandas, and PySpark.",
      "Constructed a full-stack NPD/RPD ticketing dashboard with a 12-bucket Kanban workflow, product-RD code mapping, description-lock logic, and PDF upload for TPP and Design Brief documents.",
    ],
    stack: ["Node.js", "Express.js", "React.js", "Python", "PySpark", "Pandas", "MySQL", "Databricks", "MLflow", "Git", "PM2"],
  },
  {
    company: "Apricus Intech Pvt Ltd",
    location: "Gurugram, India",
    role: "Software Developer Intern",
    period: "Jun 2024 — Aug 2024",
    points: [
      "Built responsive websites improving load times by 20% and user engagement by 15%; integrated 3+ external APIs, reducing manual data processing by 25%.",
    ],
    stack: ["JavaScript", "React.js", "REST APIs"],
  },
];

export type Project = {
  name: string;
  tagline: string;
  period: string;
  href?: string;
  live: boolean;
  points: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    name: "Sift",
    tagline: "NL-to-SQL Analytics Copilot",
    period: "Mar 2026 — Jul 2026",
    href: "https://sift-web-ten.vercel.app/",
    live: true,
    points: [
      "Architected a full-stack analytics copilot that converts natural-language questions into safely-executed, read-only SQL, streaming results to a chat UI with auto-generated charts, a confidence signal, latency, and per-query token cost.",
      "Engineered a defense-in-depth SQL safety pipeline (AST validation, SELECT-only enforcement catching DML hidden in CTEs, function denylist, automatic row-limit capping, read-only NOLOGIN role with statement timeout) that blocked 15/15 adversarial injection attempts.",
      "Implemented retrieval-augmented generation over schema and question-to-SQL pairs using pgvector (HNSW cosine index) and in-process local embeddings with a feedback loop, lifting small-model execution accuracy from 80% to 90% on an offline eval harness.",
      "Shipped SSE streaming, a self-correcting retry loop, per-IP rate limiting with a daily LLM budget, and a privacy-first “connect your own database” flow (session-only credentials, SSRF-guarded); deployed on Vercel, Render, and Neon.",
    ],
    stack: ["Next.js", "NestJS", "TypeScript", "Prisma", "PostgreSQL", "pgvector", "node-sql-parser", "Recharts"],
  },
  {
    name: "kanflow",
    tagline: "Real-Time Kanban & Flow Analytics Platform",
    period: "Dec 2025 — Feb 2026",
    href: "https://kanflow-web-eight.vercel.app/",
    live: true,
    points: [
      "Built and deployed a full-stack real-time Kanban platform with live multi-user sync, role-based access control (4 roles), and a configurable per-team workflow engine on free-tier infrastructure.",
      "Designed an event-sourced “Flow Observability” engine that replays an immutable activity log as an event stream to compute cycle-time p50/p90, WIP, throughput, and automatic bottleneck detection with no third-party analytics.",
      "Implemented a 5,000-run Monte Carlo delivery forecast (bootstrap over historical throughput) reporting 50/85/95% confidence dates, with hand-built SVG dashboards and zero charting dependencies.",
      "Hardened for production: JWT access/refresh auth, guard-based RBAC, signed browser-direct Cloudinary uploads, helmet, rate limiting, and CI via GitHub Actions.",
    ],
    stack: ["Next.js", "React", "NestJS", "PostgreSQL", "Prisma", "Socket.IO", "TanStack Query", "Tailwind CSS"],
  },
  {
    name: "Medicare",
    tagline: "Clinic Management System",
    period: "Nov 2024 — Feb 2025",
    live: false,
    points: [
      "Built a full-stack clinic management system with 20+ pages, dashboard metrics, and secure server-side role-based access control.",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB"],
  },
];

export const skills: { label: string; items: string[] }[] = [
  { label: "Languages", items: ["JavaScript", "Python", "C", "C++", "SQL"] },
  { label: "Frameworks & Libraries", items: ["Node.js", "Express.js", "React.js", "Socket.IO"] },
  { label: "Databases", items: ["MongoDB", "MySQL", "OracleDB"] },
  { label: "Data & ML", items: ["Pandas", "PySpark", "Databricks", "MLflow", "Scikit-learn"] },
  { label: "DevOps / Tools", items: ["Git", "PM2", "REST APIs", "Agile"] },
];

export const education = {
  school: "Thapar Institute of Engineering and Technology",
  degree: "B.Tech in Computer Engineering",
  detail: "CGPA 8.33",
  period: "Expected 2026",
  coursework: ["Data Structures & Algorithms", "Computer Networks", "DBMS", "Full Stack Development"],
};

export const marqueeWords = [
  "REST APIs",
  "ML Pipelines",
  "PySpark",
  "Databricks",
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "Real-Time",
  "Event Sourcing",
  "RAG",
];
