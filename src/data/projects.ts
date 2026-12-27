export type ProjectCategory =
  | "All"
  | "AI & Supply Chain"
  | "FinTech"
  | "HealthTech"
  | "E-Pharmacy"
  | "SaaS & CRM";

export type ProjectOrigin = "professional" | "personal";

export interface CaseStudy {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  origin: ProjectOrigin;
  category: Exclude<ProjectCategory, "All">;
  industryLabel: string;
  period: string;
  role: string;
  location: string;
  featuredOnHome: boolean;
  headlineMetric: string;
  headlineMetricLabel: string;
  shortDescription: string;
  blueprintTags: [string, string, string];
  blueprintNote: string;
  githubUrl?: string;
  sections: {
    overview: string;
    problemSolved: string;
    responsibilities: string[];
    testingActivities: string[];
    challengesAndDefects: string[];
    automationImplemented: string[];
    tools: string[];
    outcomes: string[];
  };
}

export const projectCategories: ProjectCategory[] = [
  "All",
  "AI & Supply Chain",
  "FinTech",
  "HealthTech",
  "E-Pharmacy",
  "SaaS & CRM",
];

export const professionalProjects: CaseStudy[] = [
  {
    id: "synth",
    index: "01",
    name: "Synth",
    subtitle: "AI-Powered Supply Chain Platform",
    origin: "professional",
    category: "AI & Supply Chain",
    industryLabel: "AI & Supply Chain",
    period: "Aug 2025 – Present",
    role: "Software QA Engineer | AI Product Quality Analyst",
    location: "US-based, Remote",
    featuredOnHome: true,
    headlineMetric: "60% → 90%",
    headlineMetricLabel: "Automated coverage",
    shortDescription:
      "End-to-end quality engineering, Playwright & Eggplant automation, ERP integration checks, and AI demand-forecasting validation across inventory optimization modules.",
    blueprintTags: ["AI Forecast Validation", "ERP Sync Matrix", "Playwright + CI Gate"],
    blueprintNote: "NDA-safe blueprint slot — replace with approved product screenshots or demo capture.",
    sections: {
      overview:
        "An AI-powered supply chain platform covering inventory optimization, demand forecasting, procurement automation, supplier management, and ERP integrations.",
      problemSolved:
        "Ensures forecasting recommendations, inventory balances, and automated procurement workflows remain trustworthy under complex multi-system data loads.",
      responsibilities: [
        "Lead quality engineering and release readiness across core supply chain modules and ERP integrations.",
        "Collaborate with product and data science teams to benchmark AI forecasting outputs against business KPIs.",
        "Enforce GitHub Actions quality gates ahead of production releases.",
      ],
      testingActivities: [
        "Functional, regression, integration, and end-to-end workflow testing across inventory and procurement modules.",
        "AI output evaluation for accuracy, consistency, and explainability.",
        "JMeter performance testing against key inventory APIs under heavy data loads.",
      ],
      challengesAndDefects: [
        "Uncovered stock balance mismatches caused by backend synchronization gaps between systems.",
        "Identified unreliable demand forecasts surfaced under elevated data load conditions.",
        "Dynamic cross-system UI flows requiring image-based verification alongside DOM automation.",
      ],
      automationImplemented: [
        "Expanded automated coverage from 60% to 90% with Playwright UI suites and Postman/Newman API suites.",
        "Introduced Eggplant image-based automation to cover dynamic UI flows and cross-system journeys.",
        "Integrated automated checks into GitHub Actions quality gates on every build.",
      ],
      tools: ["Playwright", "Eggplant", "Postman", "Newman", "JMeter", "GitHub Actions", "ERP APIs"],
      outcomes: [
        "Automated test coverage raised from 60% to 90%.",
        "Consistent CI quality gates enforced on every build.",
        "Critical sync and forecasting defects intercepted before release.",
      ],
    },
  },
  {
    id: "blk-labs",
    index: "02",
    name: "BLK Labs",
    subtitle: "Multi-Product Delivery: SaaS, Logistics, FinTech & Healthcare",
    origin: "professional",
    category: "HealthTech",
    industryLabel: "FinTech & HealthTech Agency",
    period: "Oct 2024 – Jul 2025",
    role: "QA Lead (Contract)",
    location: "Remote",
    featuredOnHome: true,
    headlineMetric: "-50% Regression",
    headlineMetricLabel: "10-person QA team",
    shortDescription:
      "Led a 10-person QA team across six concurrent client products—cutting regression cycles by 50%, preventing medication order failures, and validating $1M+/month payment APIs.",
    blueprintTags: ["Healthcare Rx Flow", "Payment API ($1M+/mo)", "6-Product Governance"],
    blueprintNote: "Client confidentiality applies — NDA-safe blueprint tiles shown pending approved visuals.",
    sections: {
      overview:
        "Software engineering agency delivering concurrent client products across SaaS, logistics, FinTech, and healthcare sectors.",
      problemSolved:
        "Unified fragmented manual testing across six active client streams into repeatable, risk-prioritized CI/CD release governance.",
      responsibilities: [
        "Managed a team of 10 QA engineers across six concurrent client products.",
        "Owned QA strategy, risk assessment, UAT coordination, and release governance.",
        "Coordinated cross-browser and cross-device web and mobile validation.",
      ],
      testingActivities: [
        "Prescription-processing workflow verification for a healthcare client.",
        "Payment gateway API validation covering tax calculation, reconciliation, and authentication.",
        "Cross-browser and cross-device release testing across web and mobile surfaces.",
      ],
      challengesAndDefects: [
        "Prescription-processing defects threatening medication order reliability.",
        "Tax calculation, reconciliation, and authentication issues within payment APIs processing over $1M monthly.",
        "Long manual regression cycles slowing multi-client delivery timelines.",
      ],
      automationImplemented: [
        "Introduced Playwright, Cypress, and Eggplant automation paired with Postman/Newman API pipelines in CI/CD.",
      ],
      tools: ["Playwright", "Cypress", "Eggplant", "Postman", "Newman", "CI/CD", "UAT Governance"],
      outcomes: [
        "Delivered 10+ releases with zero high-severity production incidents.",
        "Reduced production incidents by 38% and regression cycles by 50%.",
        "Reduced medication order failures by 48% for a healthcare client.",
      ],
    },
  },
  {
    id: "fuspay",
    index: "03",
    name: "Fuspay",
    subtitle: "FinTech Payments Platform",
    origin: "professional",
    category: "FinTech",
    industryLabel: "FinTech & Payments",
    period: "Nov 2023 – Sept 2024",
    role: "Senior Software QA Engineer",
    location: "Remote",
    featuredOnHome: true,
    headlineMetric: "Zero-Drift",
    headlineMetricLabel: "Transaction & webhook QA",
    shortDescription:
      "Risk-based quality ownership across payment flows, account services, third-party financial integrations, webhooks, and negative/security transaction scenarios.",
    blueprintTags: ["Transaction State Map", "Webhook Reconciliation", "Security Scenarios"],
    blueprintNote: "Financial platform visuals withheld for security — replace with sanitized screenshots if available.",
    sections: {
      overview:
        "A FinTech payments platform handling transaction processing, payment flows, account services, APIs, and third-party financial integrations.",
      problemSolved:
        "Protects financial data integrity across multi-party payment gateways, asynchronous webhooks, and account ledger transitions.",
      responsibilities: [
        "Owned risk-based QA for transaction processing, payment flows, account services, and external integrations.",
        "Drove resolution of critical pre-production financial defects alongside engineering and product.",
      ],
      testingActivities: [
        "Functional, API, integration, negative, security, and end-to-end transaction validation.",
        "Payment gateway and webhook testing to confirm accurate data flow and final transaction states.",
      ],
      challengesAndDefects: [
        "Caught critical transaction, reconciliation, and business-logic defects prior to production release.",
      ],
      automationImplemented: [
        "API and integration validation suites focused on state transitions and negative edge cases.",
      ],
      tools: ["Postman", "REST APIs", "Webhooks", "SQL", "Negative & Security QA", "Risk-Based Testing"],
      outcomes: [
        "Protected transaction accuracy and reconciliation reliability across external financial integrations.",
        "Reduced downstream financial risk by intercepting high-severity business-logic defects pre-release.",
      ],
    },
  },
  {
    id: "dripjobs",
    index: "04",
    name: "DripJobs",
    subtitle: "Field Service Management SaaS",
    origin: "professional",
    category: "SaaS & CRM",
    industryLabel: "SaaS Platform",
    period: "Feb 2021 – Oct 2023",
    role: "Software Manual & Automation Specialist",
    location: "Remote, US-based",
    featuredOnHome: true,
    headlineMetric: "150+ Defects",
    headlineMetricLabel: "70% less manual effort",
    shortDescription:
      "Cypress workflow automation, 5,000+ concurrent user load testing, and a reusable test case repository adopted across three core SaaS modules.",
    blueprintTags: ["Cypress Booking Flows", "5,000+ User Load Test", "Test Repository"],
    blueprintNote: "Blueprint placeholder — replace with approved DripJobs screenshots when available.",
    sections: {
      overview:
        "A US-based field service management SaaS platform supporting booking workflows, scheduling, and operational management.",
      problemSolved:
        "Eliminated slow manual regression bottlenecks, improved release stability, and surfaced scalability limits prior to customer traffic spikes.",
      responsibilities: [
        "Automated critical booking and operational workflows with Cypress.",
        "Built a reusable test case repository adopted across three product modules.",
        "Shaped acceptance criteria and defect triage with Product, Engineering, and Customer Success.",
      ],
      testingActivities: [
        "Manual exploratory and regression testing alongside Cypress automation.",
        "Load testing at 5,000+ concurrent users using JMeter and Postman/Newman.",
      ],
      challengesAndDefects: [
        "Discovered 150+ defects including high-severity booking workflow failures.",
        "Exposed API bottlenecks, database performance issues, and memory leaks under load.",
      ],
      automationImplemented: [
        "End-to-end Cypress suites covering critical customer workflows.",
        "Automated API checks with Postman/Newman supporting performance and regression validation.",
      ],
      tools: ["Cypress", "JMeter", "Postman", "Newman", "Test Repositories", "Defect Triage"],
      outcomes: [
        "Cut manual testing time by 70%.",
        "Reduced rollback releases by 60%.",
        "150+ defects caught before reaching customers.",
      ],
    },
  },
  {
    id: "pharmaserv",
    index: "05",
    name: "Pharmaserv",
    subtitle: "Pharmaceutical CRM Platform",
    origin: "professional",
    category: "SaaS & CRM",
    industryLabel: "Pharmaceutical CRM",
    period: "Feb 2020 – Jan 2021",
    role: "Software QA Analyst",
    location: "Remote, Canada-based",
    featuredOnHome: false,
    headlineMetric: "CI Every Build",
    headlineMetricLabel: "Cypress + GitHub Actions",
    shortDescription:
      "End-to-end QA ownership for a pharmaceutical CRM managing HCPs, HCOs, product calls, and scheduling—transitioned from manual runs to CI-automated Cypress suites.",
    blueprintTags: ["HCP / HCO Workflows", "Cypress Automation", "GitHub Actions CI"],
    blueprintNote: "Blueprint placeholder — replace with approved Pharmaserv visuals if cleared.",
    sections: {
      overview:
        "A Canada-based CRM platform built for medical representatives to manage healthcare professionals (HCPs), organizations (HCOs), products, calls, and schedules.",
      problemSolved:
        "Replaced manual regression cycles with repeatable CI execution on every build while improving upstream acceptance criteria.",
      responsibilities: [
        "Owned end-to-end QA across core CRM modules.",
        "Maintained functional, regression, integration, API, and end-to-end test suites.",
        "Partnered with Product and Engineering to clarify acceptance criteria earlier.",
      ],
      testingActivities: [
        "Functional, regression, integration, API, and E2E testing across HCP/HCO workflows.",
      ],
      challengesAndDefects: [
        "Reliance on slow manual regression before every release.",
        "Late-stage ambiguity in acceptance criteria contributing to avoidable rework.",
      ],
      automationImplemented: [
        "Implemented Cypress automation wired to GitHub Actions for automated regression on every build.",
      ],
      tools: ["Cypress", "GitHub Actions", "API Testing", "Regression Suites", "Agile / Scrum"],
      outcomes: [
        "Shifted regression from manual execution to automated CI runs on every build.",
        "Caught defects earlier in the development lifecycle.",
      ],
    },
  },
  {
    id: "pharmsav",
    index: "06",
    name: "PharmSav",
    subtitle: "E-Pharmacy & Teleconsultation Platform",
    origin: "professional",
    category: "E-Pharmacy",
    industryLabel: "HealthTech / E-Pharmacy",
    period: "Jul 2019 – Jan 2020",
    role: "Software QA Engineer (Contract)",
    location: "Remote",
    featuredOnHome: false,
    headlineMetric: "4,000 Users",
    headlineMetricLabel: "Peak load + security QA",
    shortDescription:
      "End-to-end validation across prescription uploads, teleconsultation scheduling, and checkout—catching a critical token-expiration vulnerability ahead of peak campaigns.",
    blueprintTags: ["Rx Upload & Checkout", "Token Security Fix", "4,000-User Load"],
    blueprintNote: "Blueprint placeholder — replace with approved PharmSav screenshots when available.",
    sections: {
      overview:
        "A HealthTech platform combining e-pharmacy prescription fulfillment, teleconsultation scheduling, and online payment processing.",
      problemSolved:
        "Safeguarded patient prescription data, checkout accuracy, and peak campaign stability across interconnected inventory and payment APIs.",
      responsibilities: [
        "Tested prescription management, teleconsultation scheduling, and payment processing end to end.",
        "Executed load tests and CI-integrated regression automation ahead of launch campaigns.",
      ],
      testingActivities: [
        "API and SQL validation across prescription-verification and inventory-sync endpoints.",
        "Security testing targeting authentication and token expiration handling.",
        "Load testing at 4,000 concurrent users ahead of peak health campaigns.",
      ],
      challengesAndDefects: [
        "Caught a critical token-expiration security vulnerability prior to production release.",
      ],
      automationImplemented: [
        "Automated checkout and prescription upload flows with Cypress and added CI-based regression runs.",
      ],
      tools: ["Cypress", "Postman", "SQL", "Load Testing", "Security Testing", "CI Regression"],
      outcomes: [
        "Prevented a critical token-expiration security issue from shipping to production.",
        "Verified stability for 4,000 concurrent users during peak health campaigns.",
      ],
    },
  },
];

export const personalAutomationPlaceholder = {
  title: "Personal & Open-Source Automation Repositories",
  statusLabel: "Connect Repo Links Pending",
  githubProfile: "https://github.com/Rukh94",
  description:
    "Personal practice suites, proof-of-concept Playwright/Cypress/k6 frameworks, and open-source QA utilities are kept strictly separate from professional client work. Visit GitHub directly to inspect live public repositories as they are published.",
  slots: [
    {
      index: "P1",
      title: "Playwright E2E Framework (Pending Repo Link)",
      stack: ["TypeScript", "Playwright", "POM", "GitHub Actions"],
      note: "Placeholder slot — link a specific public repository on github.com/Rukh94 to showcase live commits and reports.",
    },
    {
      index: "P2",
      title: "API Contract & Newman Runner (Pending Repo Link)",
      stack: ["Postman", "Newman", "REST APIs", "JSON Schema"],
      note: "Placeholder slot — connect a sanitized public collection and CI execution screenshot when ready.",
    },
    {
      index: "P3",
      title: "k6 / JMeter Load Testing Suite (Pending Repo Link)",
      stack: ["k6", "JMeter", "Threshold Gates", "Performance"],
      note: "Placeholder slot — add anonymized load profile scripts and latency reports from personal benchmarks.",
    },
  ],
} as const;
