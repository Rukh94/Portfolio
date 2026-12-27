export interface AutomationSnippet {
  id: string;
  label: string;
  fileName: string;
  language: string;
  framework: string;
  category: string;
  description: string;
  originNote: string;
  highlights: string[];
  code: string;
}

export const automationSnippets: AutomationSnippet[] = [
  {
    id: "playwright-pom",
    label: "Playwright E2E",
    fileName: "inventory-sync.spec.ts",
    language: "TypeScript",
    framework: "Playwright + Page Object Model",
    category: "UI & Integration Pattern",
    description:
      "Illustrative Page Object Model pattern reflecting how UI balance checks are paired with API verification to catch backend sync mismatches.",
    originNote: "Representative pattern — not proprietary client source code.",
    highlights: [
      "Deterministic API-to-UI state assertion",
      "Resilient role-based locators (zero brittle XPaths)",
      "Structured trace & screenshot capture on CI failure",
    ],
    code: `import { test, expect } from "@playwright/test";

test.describe("Inventory balance consistency", () => {
  test("UI stock total matches backend API summary", async ({ page, request }) => {
    // 1. Fetch authoritative inventory snapshot via REST API
    const apiRes = await request.get("/api/v1/inventory/summary?sku=SKU-1042");
    expect(apiRes.ok()).toBeTruthy();
    const { availableUnits } = await apiRes.json();

    // 2. Navigate to inventory workspace & assert rendered value
    await page.goto("/inventory");
    await page.getByRole("searchbox", { name: /search sku/i }).fill("SKU-1042");

    const stockCell = page.getByTestId("stock-available-SKU-1042");
    await expect(stockCell).toHaveText(String(availableUnits));
  });
});`,
  },
  {
    id: "postman-api",
    label: "Postman / Newman",
    fileName: "payment-webhook.tests.js",
    language: "JavaScript",
    framework: "Postman + Newman CLI",
    category: "API & Reconciliation Pattern",
    description:
      "Illustrative contract and financial-state assertion script verifying HTTP status, latency SLA, schema fields, and webhook idempotency.",
    originNote: "Representative pattern — sanitized for public portfolio display.",
    highlights: [
      "Status code & response-time threshold checks",
      "Explicit transaction state and currency assertions",
      "Safe for automated headless execution via Newman",
    ],
    code: `pm.test("Transaction returns HTTP 200 within SLA", () => {
  pm.response.to.have.status(200);
  pm.expect(pm.response.responseTime).to.be.below(800);
});

pm.test("Reconciliation payload preserves expected fields", () => {
  const body = pm.response.json();
  pm.expect(body).to.have.all.keys(
    "transactionId",
    "status",
    "amountMinor",
    "currency",
    "taxMinor"
  );
  pm.expect(["PENDING", "SETTLED"]).to.include(body.status);
  pm.expect(body.amountMinor).to.be.a("number").and.above(0);
});`,
  },
  {
    id: "github-ci",
    label: "GitHub Actions Gate",
    fileName: "qa-quality-gate.yml",
    language: "YAML",
    framework: "GitHub Actions",
    category: "CI/CD Quality Gate Pattern",
    description:
      "Illustrative CI workflow gating merges on lint, API contract runs, and cross-browser Playwright regression with artifact retention.",
    originNote: "Representative CI template — adapt secrets and target URLs per repo.",
    highlights: [
      "Blocks broken merges before deployment",
      "Parallelizes Playwright UI & Newman API checks",
      "Uploads failure traces for rapid defect triage",
    ],
    code: `name: QA Quality Gate

on:
  pull_request:
    branches: [main]

jobs:
  e2e-and-api:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - run: npm ci
      - run: npx playwright install --with-deps chromium
      - run: npx playwright test --reporter=html
      - run: npx newman run tests/api/collection.json -e tests/api/ci.env.json

      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: qa-failure-reports
          path: playwright-report/`,
  },
  {
    id: "k6-load",
    label: "k6 Load Scenario",
    fileName: "checkout-load.k6.js",
    language: "JavaScript",
    framework: "k6 Performance Testing",
    category: "Load & Threshold Pattern",
    description:
      "Illustrative ramped load scenario checking p95 response latency and error budgets across concurrent checkout/API traffic.",
    originNote: "Representative script — use authorized staging environments only.",
    highlights: [
      "Controlled ramp-up, hold, and ramp-down stages",
      "Automated pass/fail latency & error-rate thresholds",
      "Surfaces bottlenecks before peak traffic events",
    ],
    code: `import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "1m", target: 250 },
    { duration: "3m", target: 1000 },
    { duration: "1m", target: 0 },
  ],
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<600"],
  },
};

export default function () {
  const res = http.get(\`\${__ENV.BASE_URL}/api/v1/health\`);
  check(res, { "status is 200": (r) => r.status === 200 });
  sleep(0.5);
}`,
  },
];
