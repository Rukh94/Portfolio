export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  domain: string;
  summary: string;
  highlights: string[];
  tools: string[];
  verified: true;
}

export interface AchievementItem {
  value: string;
  label: string;
  detail: string;
  source: string;
}

export interface SkillCategory {
  index: string;
  title: string;
  description: string;
  items: string[];
  iconName:
    | "code"
    | "bot"
    | "gauge"
    | "shield"
    | "workflow"
    | "checkSquare"
    | "sparkles"
    | "users"
    | "wrench";
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export const keyAchievements: AchievementItem[] = [
  {
    value: "60% → 90%",
    label: "Automated Coverage",
    detail: "Raised automated test coverage on an AI supply chain platform with CI quality gates on every build.",
    source: "Synth",
  },
  {
    value: "50% Faster",
    label: "Regression Cycles",
    detail: "Cut regression cycles in half and reduced production incidents by 38% across six concurrent client products.",
    source: "BLK Labs",
  },
  {
    value: "48% Fewer",
    label: "Medication Failures",
    detail: "Reduced medication order failures for a healthcare client by catching prescription-processing defects pre-release.",
    source: "BLK Labs",
  },
  {
    value: "70% Less",
    label: "Manual Testing Effort",
    detail: "Cut manual testing time by 70%, reduced rollback releases by 60%, and caught 150+ defects before production.",
    source: "DripJobs",
  },
];

export const heroBentoMetrics = [
  { tag: "AI SUPPLY CHAIN", metric: "60% → 90%", caption: "Automated coverage with CI gates", source: "Synth" },
  { tag: "QA LEADERSHIP", metric: "10 Engineers", caption: "Led QA across 6 concurrent products", source: "BLK Labs" },
  { tag: "FINTECH APIS", metric: "$1M+ / mo", caption: "Payment gateway volume validated", source: "BLK Labs" },
  { tag: "HEALTHTECH", metric: "-48% Failures", caption: "Medication order defects prevented", source: "BLK Labs" },
  { tag: "SAAS QUALITY", metric: "150+ Defects", caption: "Caught prior to customer release", source: "DripJobs" },
  { tag: "LOAD TESTING", metric: "5,000+ Users", caption: "JMeter & k6 concurrency validation", source: "DripJobs" },
  { tag: "E-PHARMACY", metric: "4,000 Users", caption: "Peak campaign load verification", source: "PharmSav" },
  { tag: "RELEASE SAFETY", metric: "10+ Releases", caption: "Zero high-severity prod incidents", source: "BLK Labs" },
] as const;

export const expertiseHighlights = [
  {
    index: "01",
    title: "Test Automation Engineering",
    description:
      "End-to-end UI and regression suites in Playwright, Cypress, and Eggplant using Page Object Model patterns across JavaScript, TypeScript, Python, and Java.",
    tags: ["Playwright", "Cypress", "Eggplant", "POM"],
  },
  {
    index: "02",
    title: "API, SQL & Integration Validation",
    description:
      "REST API contract validation, authentication flows (OAuth 2.0, JWT, RBAC), webhook reconciliation, and SQL data integrity verification across distributed services.",
    tags: ["Postman", "Newman", "SQL", "OAuth 2.0 / JWT"],
  },
  {
    index: "03",
    title: "Performance & Load Engineering",
    description:
      "Load and stress testing up to 5,000+ concurrent users with Apache JMeter and k6 to uncover API bottlenecks, database slowdowns, and memory leaks ahead of peak traffic.",
    tags: ["JMeter", "k6", "Load Testing", "Stress Testing"],
  },
  {
    index: "04",
    title: "AI & Data Quality Assurance",
    description:
      "Evaluating AI forecasting and recommendation outputs for accuracy, consistency, and explainability alongside ERP integration and inventory sync integrity.",
    tags: ["AI Validation", "ERP Testing", "Data Integrity"],
  },
  {
    index: "05",
    title: "QA Strategy & Team Leadership",
    description:
      "Managing a 10-person QA team, risk-based test strategy, acceptance criteria shaping, UAT coordination, release governance, and CI/CD quality gates.",
    tags: ["Release Governance", "Risk-Based QA", "GitHub Actions"],
  },
] as const;

export const experiences: ExperienceEntry[] = [
  {
    id: "synth",
    company: "Synth",
    role: "Software QA Engineer | AI Product Quality Analyst",
    period: "Aug 2025 – Present",
    location: "US-based, Remote",
    domain: "AI-powered supply chain platform",
    summary:
      "Leading quality engineering and release readiness across inventory optimization, demand forecasting, procurement automation, supplier management, and ERP integrations.",
    highlights: [
      "Raised automated test coverage from 60% to 90% by building Playwright UI suites and Postman/Newman API suites across product modules and integrations.",
      "Introduced Eggplant image-based automation alongside Playwright to cover complex, dynamic UI flows and cross-system journeys.",
      "Validate AI forecasting and recommendation outputs for accuracy, consistency, and explainability against business KPIs with product and data science.",
      "Caught critical defects before release, including stock balance mismatches from backend sync gaps and unreliable forecasts under heavy data loads.",
      "Enforce GitHub Actions quality gates and run JMeter performance tests on key inventory APIs.",
    ],
    tools: ["Playwright", "Eggplant", "Postman", "Newman", "JMeter", "GitHub Actions", "ERP APIs"],
    verified: true,
  },
  {
    id: "blk-labs",
    company: "BLK Labs",
    role: "QA Lead (Contract)",
    period: "Oct 2024 – Jul 2025",
    location: "Remote",
    domain: "Software agency: SaaS, logistics, FinTech & healthcare clients",
    summary:
      "Managed a 10-person QA team and owned QA strategy, risk assessment, UAT, and release governance across six concurrent client products.",
    highlights: [
      "Delivered 10+ releases with no high-severity production incidents and reduced production incidents by 38% through early defect detection.",
      "Cut regression cycles by 50% by introducing Playwright, Cypress, and Eggplant automation with Postman/Newman API pipelines in CI/CD.",
      "Reduced medication order failures by 48% for a healthcare client by uncovering prescription-processing defects before production.",
      "Validated payment gateway APIs processing over $1M a month, catching tax calculation, reconciliation, and authentication defects pre-release.",
      "Ran cross-browser and cross-device testing for web and mobile applications across client products.",
    ],
    tools: ["Playwright", "Cypress", "Eggplant", "Postman", "Newman", "CI/CD", "Cross-Browser QA"],
    verified: true,
  },
  {
    id: "fuspay",
    company: "Fuspay",
    role: "Senior Software QA Engineer",
    period: "Nov 2023 – Sept 2024",
    location: "Remote",
    domain: "FinTech payments platform",
    summary:
      "Owned risk-based QA for transaction processing, payment flows, account services, APIs, and third-party financial integrations.",
    highlights: [
      "Designed test strategies covering functional, API, integration, negative, security, and end-to-end transaction scenarios focused on financial data integrity.",
      "Tested payment gateways, webhooks, and external financial systems to confirm accurate data flow and correct transaction states.",
      "Caught critical transaction, reconciliation, and business-logic defects before production and drove resolution with engineering and product.",
    ],
    tools: ["REST APIs", "Webhooks", "Postman", "SQL", "Security Testing", "Risk-Based QA"],
    verified: true,
  },
  {
    id: "dripjobs",
    company: "DripJobs",
    role: "Software Manual & Automation Specialist",
    period: "Feb 2021 – Oct 2023",
    location: "Remote, US-based",
    domain: "Field service management SaaS",
    summary:
      "Scaled automated workflow testing, performance validation, and shared test documentation across core SaaS modules.",
    highlights: [
      "Cut manual testing time by 70% by automating critical workflows with Cypress.",
      "Reduced rollback releases by 60% and found 150+ defects, including high-severity booking workflow failures.",
      "Load-tested at 5,000+ concurrent users with JMeter and Postman/Newman, exposing API bottlenecks, database performance issues, and memory leaks.",
      "Built a reusable test case repository adopted across three product modules and shaped acceptance criteria and defect triage with Product, Engineering, and Customer Success.",
    ],
    tools: ["Cypress", "JMeter", "Postman", "Newman", "Test Case Management", "Defect Triage"],
    verified: true,
  },
  {
    id: "pharmaserv",
    company: "Pharmaserv",
    role: "Software QA Analyst",
    period: "Feb 2020 – Jan 2021",
    location: "Remote, Canada-based",
    domain: "Pharmaceutical CRM",
    summary:
      "Owned QA for a CRM platform enabling medical representatives to manage HCPs, HCOs, products, calls, and schedules.",
    highlights: [
      "Implemented Cypress automation with GitHub Actions, moving regression from manual runs to automated execution on every build.",
      "Built and maintained functional, regression, integration, API, and end-to-end suites for critical workflows.",
      "Improved acceptance criteria with Product and Engineering, catching defects earlier in the lifecycle.",
    ],
    tools: ["Cypress", "GitHub Actions", "API Testing", "Regression QA", "Agile / Scrum"],
    verified: true,
  },
  {
    id: "pharmsav",
    company: "PharmSav",
    role: "Software QA Engineer (Contract)",
    period: "Jul 2019 – Jan 2020",
    location: "Remote",
    domain: "HealthTech: e-pharmacy & teleconsultation",
    summary:
      "End-to-end quality validation across prescription management, teleconsultation scheduling, and payment processing modules.",
    highlights: [
      "Caught a critical token-expiration security vulnerability before production release.",
      "Load-tested the platform at 4,000 concurrent users ahead of peak health campaigns.",
      "Automated checkout and prescription upload with Cypress and added CI-based regression runs to deployments.",
      "Validated prescription-verification and inventory-sync APIs with Postman and SQL to confirm data accuracy across systems.",
    ],
    tools: ["Cypress", "Postman", "SQL", "Security QA", "Load Testing", "CI Regression"],
    verified: true,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    index: "01",
    title: "Languages",
    description: "Programming and querying languages used across automation suites and data checks.",
    items: ["JavaScript", "TypeScript", "Python", "Java", "SQL"],
    iconName: "code",
  },
  {
    index: "02",
    title: "Test Automation",
    description: "Maintainable UI, dynamic-flow, and end-to-end regression frameworks.",
    items: ["Playwright", "Cypress", "Eggplant", "Page Object Model", "UI & E2E Automation"],
    iconName: "bot",
  },
  {
    index: "03",
    title: "API & Performance",
    description: "Automated API contracts, backend checks, and high-concurrency load validation.",
    items: ["Postman", "Newman", "REST APIs", "API Contract Validation", "JMeter", "k6", "Load & Stress Testing"],
    iconName: "gauge",
  },
  {
    index: "04",
    title: "Security Testing",
    description: "Authentication, session expiration, and access-control verification before release.",
    items: ["OAuth 2.0", "JWT", "Authentication & Token Testing", "Role-Based Access Control"],
    iconName: "shield",
  },
  {
    index: "05",
    title: "CI/CD & Quality Gates",
    description: "Shift-left automation embedded directly into build and deployment pipelines.",
    items: ["GitHub Actions", "Bitbucket Pipelines", "Quality Gates", "Release Validation"],
    iconName: "workflow",
  },
  {
    index: "06",
    title: "Testing Methodologies",
    description: "Structured manual and exploratory validation across web and mobile surfaces.",
    items: ["Functional", "Regression", "Integration", "Smoke & Sanity", "Exploratory", "UAT", "Cross-Browser & Device"],
    iconName: "checkSquare",
  },
  {
    index: "07",
    title: "AI & Data Quality",
    description: "Evaluating forecasting reliability, recommendation accuracy, and system sync integrity.",
    items: ["AI Forecasting Validation", "Recommendation Validation", "Data Integrity", "ERP Integration Testing"],
    iconName: "sparkles",
  },
  {
    index: "08",
    title: "QA Leadership",
    description: "Cross-functional ownership, mentoring, risk planning, and release governance.",
    items: ["Team Management", "Test Strategy", "Risk-Based Testing", "Release Governance", "Defect Triage", "Agile / Scrum"],
    iconName: "users",
  },
  {
    index: "09",
    title: "Tools & Collaboration",
    description: "Issue tracking, sprint planning, and distributed team communication.",
    items: ["Jira", "ClickUp", "Trello", "Google Workspace"],
    iconName: "wrench",
  },
];

export const educationList: EducationItem[] = [
  {
    degree: "B.Tech",
    institution: "Federal University of Minna",
    year: "2020",
  },
  {
    degree: "Software Testing Bootcamp",
    institution: "TrevoTech Academy",
    year: "Certification",
  },
];

export const leadershipPillars = [
  {
    title: "QA Team Leadership",
    detail: "Managed a 10-person QA team at BLK Labs, coordinating ownership, coverage standards, and delivery cadence across six concurrent client products.",
  },
  {
    title: "Release Governance & Risk",
    detail: "Defined go/no-go quality criteria, UAT readiness checks, and risk-based test matrices that helped deliver 10+ releases with zero high-severity production incidents.",
  },
  {
    title: "Shift-Left Acceptance Criteria",
    detail: "Partnered with Product, Engineering, Data Science, and Customer Success to refine requirements and catch defects before code hit production.",
  },
  {
    title: "Scalable CI/CD Quality Gates",
    detail: "Replaced manual regression bottlenecks with automated Playwright, Cypress, Eggplant, and Postman/Newman runs inside GitHub Actions and Bitbucket Pipelines.",
  },
] as const;
