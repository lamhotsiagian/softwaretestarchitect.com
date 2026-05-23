export const companies = [
  "Google",
  "Amazon",
  "Apple",
  "Meta",
  "Microsoft",
  "Salesforce",
  "Stripe",
  "Netflix",
  "LinkedIn",
  "Uber",
  "Adobe",
  "Atlassian",
];

export const steps = [
  {
    index: "01",
    title: "Pick your interview focus",
    body: "Choose behavioral, automation, API testing, CI/CD, performance, mobile testing, or AI-driven QA. Then select role level, target company style, and difficulty.",
    tag: "CATEGORIES.8",
  },
  {
    index: "02",
    title: "Practice with a QA-aware AI interviewer",
    body: "Answer questions about flaky tests, page objects, test data, observability, release risk, automation strategy, and real SDET tradeoffs.",
    tag: "TAILORED.YES",
  },
  {
    index: "03",
    title: "Get a calibrated score",
    body: "Receive feedback across technical accuracy, test coverage thinking, clarity, examples, seniority signal, and best-practice judgment.",
    tag: "RUBRIC.6",
  },
];

export const comparison = [
  ["Interview questions", "Generic prompts or LeetCode-style drills", "Flaky tests, test architecture, CI failures, API contracts, QA metrics"],
  ["Focus area", "Backend system design or HR-style behavioral prep", "QA/SDET interview loops, automation frameworks, test strategy, quality leadership"],
  ["Framework depth", "Often shallow on Playwright, Selenium, Cypress, Appium", "Modern coverage across web, mobile, API, performance, and AI testing"],
  ["Feedback", "General writing advice", "Dimension-level scoring tied to how QA hiring panels evaluate candidates"],
];

export const coverage = [
  {
    title: "Automation architecture",
    body: "Page object model, fixtures, test isolation, parallel execution, selector strategy, reporting, and CI integration.",
    tag: "PLAYWRIGHT.SELENIUM.CYPRESS",
  },
  {
    title: "API and contract testing",
    body: "REST, GraphQL, schema validation, negative cases, auth flows, idempotency, service virtualization, and data setup.",
    tag: "POSTMAN.RESTASSURED.CONTRACTS",
  },
  {
    title: "CI/CD and release gates",
    body: "Pipeline design, test sharding, flaky-test quarantine, deployment confidence, rollback signals, and build diagnostics.",
    tag: "GITHUB.ACTIONS.JENKINS",
  },
  {
    title: "Performance and reliability",
    body: "Load, stress, soak, SLA thresholds, bottleneck analysis, k6/JMeter basics, and performance test reporting.",
    tag: "K6.JMETER.SLA",
  },
  {
    title: "Mobile and device testing",
    body: "iOS, Android, Appium, emulator/simulator strategy, device farms, platform-specific defects, and release readiness.",
    tag: "IOS.ANDROID.APPIUM",
  },
  {
    title: "AI-driven test engineering",
    body: "LLM-assisted test design, synthetic data, evaluation harnesses, prompt QA, model output validation, and guardrail testing.",
    tag: "AI.TESTING.RAG.EVAL",
  },
];

export const pricing = [
  {
    tier: "Starter",
    label: "FREE.TO.START",
    price: "$0",
    period: "try the workflow",
    featured: false,
    features: ["1 mock interview/month", "Entry difficulty", "Core QA categories", "Basic score report", "Starter question bank"],
    cta: "Start free",
  },
  {
    tier: "Contender",
    label: "BEST.FOR.INTERVIEWS",
    price: "$9.99",
    period: "per month",
    featured: true,
    features: ["50 text interviews/month", "5 voice interview sessions", "Mid and senior levels", "Resume Studio: 5 generations", "Analytics dashboard"],
    cta: "Start 7-day trial",
  },
  {
    tier: "Architect",
    label: "SENIOR.SDET",
    price: "$24.99",
    period: "per month",
    featured: false,
    features: ["150 text interviews/month", "25 voice interview sessions", "Principal-level rubrics", "Resume Studio: 25 generations", "Priority coaching prompts"],
    cta: "Upgrade practice",
  },
  {
    tier: "Interview Sprint",
    label: "ONE.TIME",
    price: "$19.99",
    period: "30 days",
    featured: false,
    features: ["75 text interviews", "10 voice sessions", "All categories", "5 resume generations", "30-day progress report"],
    cta: "Get sprint pass",
  },
];

export const products = [
  {
    title: "QA Interview Vault",
    price: "$29",
    subtitle: "800+ Q&A · 50 coding drills · 10 cheatsheets",
    bullets: ["Manual, automation, API, performance", "STAR-based behavioral examples", "Portfolio templates and career tools"],
  },
  {
    title: "Playwright Project Pack",
    price: "$29",
    subtitle: "103 tests · TypeScript · portfolio-ready",
    bullets: ["Page object model architecture", "Fixtures and API tests", "GitHub Actions CI setup"],
  },
  {
    title: "API Mastery for QA",
    price: "$19",
    subtitle: "REST · GraphQL · security · projects",
    bullets: ["Postman and code examples", "Schema and contract validation", "Auth and negative testing"],
  },
  {
    title: "Manual to Automation Roadmap",
    price: "$24",
    subtitle: "Transition plan · coding · framework selection",
    bullets: ["Beginner-to-job-ready path", "UI + API automation coverage", "Capstone project plan"],
  },
  {
    title: "AI-Driven Testing Handbook",
    price: "$24.99",
    subtitle: "Prompt library · AI QA workflow · evaluation",
    bullets: ["50+ copy-paste prompts", "Bug reports, test cases, payloads", "AI guardrails for testers"],
  },
  {
    title: "Ultimate QA Automation Bundle",
    price: "$99",
    subtitle: "All products · bundle discount · lifetime updates",
    bullets: ["Interview + framework + API + AI", "Lifetime access", "Free updates forever"],
  },
];

export const faqs = [
  {
    q: "What is Software Test Architect?",
    a: "Software Test Architect is a QA/SDET career and learning platform focused on AI-powered interview practice, test automation architecture, resume optimization, and practical engineering resources.",
  },
  {
    q: "What interview categories are supported?",
    a: "Behavioral, test automation, API testing, CI/CD, software testing methodology, performance testing, mobile testing, and AI-driven test engineering.",
  },
  {
    q: "How does scoring work?",
    a: "Answers are evaluated across technical accuracy, coverage thinking, clarity, examples, best practices, and seniority signal. The current demo uses local scoring logic; it is structured so a real LLM API can be added later.",
  },
  {
    q: "Does the resume tool fabricate experience?",
    a: "No. The intended workflow should rewrite and position verified experience, flag skill gaps, and avoid inventing tools, employers, metrics, or production claims.",
  },
  {
    q: "Can I connect Stripe, auth, and real AI later?",
    a: "Yes. This project is structured as a Next.js App Router starter. Replace the demo scoring endpoint with OpenAI/Anthropic, add Clerk/Auth.js, and connect Stripe checkout for paid plans.",
  },
];

export const blogPosts = [
  {
    date: "May 2026",
    title: "How to prepare for a senior SDET interview loop",
    body: "A practical study path for automation architecture, API testing, CI/CD, and leadership signals.",
  },
  {
    date: "May 2026",
    title: "Playwright framework design: what hiring managers expect",
    body: "Explain fixtures, test isolation, parallelism, reporting, and maintainability with senior-level clarity.",
  },
  {
    date: "Apr 2026",
    title: "AI-driven testing: how QA engineers should use LLMs safely",
    body: "Prompt patterns, synthetic data generation, hallucination checks, and evaluation workflows for testers.",
  },
  {
    date: "Apr 2026",
    title: "API testing interview guide for SDETs",
    body: "Contract testing, schema validation, auth, retries, idempotency, observability, and service-level risk.",
  },
];

// ─── Role-based Mock Q&A ────────────────────────────────────────────────────

export interface QA { q: string; a: string; }
export interface RolePrep {
  id: string;
  title: string;
  icon: string;
  color: string;        // CSS custom-property value used for accent
  tagline: string;
  qas: QA[];
}

export const rolePrep: RolePrep[] = [
  {
    id: "manual-qa",
    title: "Manual QA Tester",
    icon: "🔍",
    color: "#67f6b1",
    tagline: "Foundations, testing techniques, bug advocacy, and critical thinking",
    qas: [
      {
        q: "What is the difference between smoke testing and sanity testing?",
        a: "Smoke testing verifies critical functionalities work after a build — it's a broad 'build verification' gate run before deeper testing begins. Sanity testing is narrower and performed after a specific bug fix to confirm the fix works without breaking adjacent features. Smoke covers breadth across the build; sanity covers targeted depth around a change. Both are quick-turn checks, but sanity is reactive to a particular correction.",
      },
      {
        q: "How do you write an effective bug report?",
        a: "A strong bug report contains: (1) a clear title describing the defect behavior, (2) numbered reproduction steps — specific, minimal, repeatable, (3) expected vs. actual results, (4) environment details (OS, browser/app version, test data used), (5) severity and priority classification, (6) supporting evidence (screenshots, videos, logs), and (7) a unique ID. Keep tone neutral, focus on observable behavior, and avoid assumptions about the root cause.",
      },
      {
        q: "Explain equivalence partitioning and boundary value analysis.",
        a: "Equivalence partitioning divides input data into groups (partitions) where all values are expected to behave identically — test one representative per group. BVA extends this by targeting the edges of each partition, where defects cluster. For example, if an age field accepts 18–65: EP groups are <18, 18–65, >65; BVA tests 17, 18, 19, 64, 65, 66. Together they maximize defect detection while minimising the number of test cases required.",
      },
      {
        q: "What is the difference between verification and validation?",
        a: "Verification asks 'Are we building the product right?' — it checks conformance to specs, designs, and requirements through reviews, walkthroughs, and static analysis. Validation asks 'Are we building the right product?' — it tests the working software against actual user needs and business goals. Verification is static (no code execution required); validation is dynamic (testing the live product). Both are necessary; skipping verification leaves defects that validation discovers expensively.",
      },
      {
        q: "Walk me through the Software Testing Life Cycle (STLC) phases.",
        a: "Requirement Analysis → Test Planning → Test Case Design → Test Environment Setup → Test Execution → Test Cycle Closure. Key artifacts per phase: RTM (traceability matrix) from analysis; test plan with scope, risk, and resources; test cases and data from design; environment readiness sign-off; defect logs from execution; test summary report and lessons learned at closure. QA involvement begins at requirement analysis — the earlier defects are found, the cheaper they are to fix.",
      },
      {
        q: "How do you prioritize test cases in a time-boxed sprint?",
        a: "Prioritize by: (1) business risk — features where a defect would cause the most customer or revenue impact; (2) recent code change surface — areas touched in this sprint; (3) critical user paths — checkout, login, payment; (4) regression value — scenarios that have caught bugs before. Use a risk matrix or MoSCoW (Must/Should/Could/Won't) to rank explicitly. Communicate coverage trade-offs to the PM before execution, not after.",
      },
      {
        q: "What is regression testing and when should it run?",
        a: "Regression testing re-validates existing functionality after code changes to ensure nothing previously working has broken. It should run after every significant feature addition, bug fix, refactor, or dependency upgrade. Ideally the regression suite is automated and runs in CI on every merge — making the feedback loop minutes instead of days. Prioritize the regression scope by risk when full execution isn't feasible on every change.",
      },
      {
        q: "How do you handle a developer who disputes your bug report?",
        a: "Approach it collaboratively, not adversarially. First, provide clear reproduction steps and supporting evidence (video, logs, network trace). Engage the developer to understand their perspective — the behavior might be intentional or context-dependent. If it's a genuine disagreement on expected behavior, escalate to the PM or product owner with the requirement as the source of truth, framing it as a user experience risk. Document the resolution either way.",
      },
      {
        q: "What is exploratory testing and when is it most valuable?",
        a: "Exploratory testing is simultaneous learning, test design, and execution — the tester leverages domain knowledge and intuition to investigate the system without a scripted test case. Most valuable when: requirements are incomplete or ambiguous, a new feature ships without detailed specs, or after scripted tests pass and you want to find what the scripts missed. Charter-based exploration (defining a mission, time-box, and focus area) adds structure without losing adaptability.",
      },
      {
        q: "What is the difference between alpha and beta testing?",
        a: "Alpha testing is conducted by internal teams (QA, developers, internal users) in a controlled environment before public release — the goal is catching defects before they reach customers. Beta testing is performed by a selected group of real end-users in a production-like environment — the goal is validating usability, performance, and edge cases at real-world scale before full launch. Alpha is pre-release internal validation; beta is pre-release external validation.",
      },
    ],
  },
  {
    id: "sdet",
    title: "SDET",
    icon: "⚙️",
    color: "#28d7ff",
    tagline: "Automation architecture, CI/CD quality gates, and engineering mindset",
    qas: [
      {
        q: "How do you design a test automation framework from scratch?",
        a: "Start with requirements: language choice (match team skill set), test runner, reporting, and CI/CD constraints. Implement Page Object Model for UI, a base API client for REST/GraphQL, shared fixtures for data setup, and a centralized reporter. Establish coding standards, linting (ESLint/Checkstyle), and mandatory PR review for test code. Write Architecture Decision Records (ADRs) for key choices. Onboard the team incrementally — avoid the 'big bang' release of a framework nobody understands.",
      },
      {
        q: "What is your approach to handling flaky tests in a CI pipeline?",
        a: "Identify flakes via CI retry history, failure pattern dashboards, or tools like Buildkite/GitHub Actions test analytics. Quarantine confirmed flakes into a separate suite that runs but doesn't block pipelines — this preserves signal without blocking deployments. Root-cause each flake: async timing issues, shared test data, environment instability, or brittle selectors. Fix at root cause; remove retries as a crutch. Track flake rate as a team-level KPI reviewed in retros.",
      },
      {
        q: "How would you implement parallel test execution safely?",
        a: "Ensure test isolation first: each test owns its data creation and cleanup, uses independent sessions, and avoids shared state. Use worker-level parallelism (Playwright workers, TestNG parallel=methods). Shard at the CI level (e.g., `--shard=1/4`) across runner instances. Isolate test users per worker thread using `ThreadLocal<WebDriver>` (Selenium) or per-worker browser contexts (Playwright). Monitor for port conflicts, database contention, and race conditions in shared environments.",
      },
      {
        q: "Explain the test pyramid and how you apply it in practice.",
        a: "Unit → Integration → E2E, with the most tests at the unit level and fewest at E2E. In practice: unit tests on every commit (fast, targeted, no dependencies), integration/API tests on merge to main (test real service contracts), E2E smoke on staging deploy (validate critical journeys end-to-end). Unit tests are cheap, precise, and developer-owned; E2E tests are expensive and fragile. Balance coverage against execution cost — avoid mirroring the same logic at every layer.",
      },
      {
        q: "How do you manage test data at scale?",
        a: "Prefer test data factories (builder pattern) over static fixtures for uniqueness per run. Use API calls to create and teardown state — never navigate the UI for setup. For sensitive data, generate synthetic datasets that match production structure without real PII. Isolate test users per test run (namespace by run ID or timestamp). Version test data schemas alongside code so migrations don't break tests silently.",
      },
      {
        q: "What CI/CD quality gate patterns do you implement?",
        a: "Run unit tests on every push (fast feedback), integration tests on PR merge request (block bad code), E2E smoke on staging deployment (block bad releases). Fail fast: abort the pipeline at the first failing stage. Report coverage deltas on PRs as automated comments. Use test results as a mandatory merge check — no green CI, no merge. Alert on threshold breaches (coverage drop >5%, p95 latency regression) with rich context: trace links, screenshots, and diff.",
      },
      {
        q: "How do you approach performance testing as an SDET?",
        a: "Define SLAs with engineering and product before writing a single performance test. Write load tests with k6 or JMeter alongside functional tests — treat them as first-class citizens. Integrate a baseline performance check in CI (smoke load: N users for M minutes). Alert on p95/p99 latency regression against the baseline. Publish dashboards in Grafana or Datadog so the whole team tracks trends, not just pass/fail binary results.",
      },
      {
        q: "How do you balance test automation ROI against maintenance cost?",
        a: "Automate stable, high-value, frequently-run scenarios. Avoid automating rapidly-changing UI before features stabilize — the maintenance cost exceeds the saving. Retire tests that no longer map to live functionality. Measure ROI as: (manual test time saved × run frequency) / (automation build time + ongoing maintenance cost). Revisit quarterly. The most expensive test is the one that passes when the product is broken.",
      },
      {
        q: "What is your strategy for testing microservices?",
        a: "Component tests per service (mocking downstream dependencies), contract tests (Pact/OpenAPI) to verify service interaction agreements, integration tests against a composed local environment (Docker Compose), and E2E smoke in staging. Contract tests are the highest-leverage investment — they catch breaking API changes before full-stack integration testing without the cost and flakiness of a full environment.",
      },
      {
        q: "How do you decide whether to test at UI, API, or unit level?",
        a: "Use the cheapest layer that validates the behavior with sufficient confidence. UI tests: for critical user journeys that cross multiple systems and need to validate the real render path. API tests: for business logic, state transitions, error paths, and authorization — no UI overhead. Unit tests: for pure algorithmic logic, edge cases, and data transformation. Avoid duplicating the same scenario at multiple layers without a clear reason — it increases maintenance without adding coverage signal.",
      },
    ],
  },
  {
    id: "playwright",
    title: "Playwright Engineer",
    icon: "🎭",
    color: "#a78bfa",
    tagline: "Modern web automation, tracing, fixtures, and CI-first testing",
    qas: [
      {
        q: "How do you implement the Page Object Model in Playwright?",
        a: "Create a TypeScript class per page/component. Expose locators as getter properties using Playwright's `Locator` type (lazy, not resolved at construction). Expose user-action methods (e.g., `fillLoginForm()`, `submitOrder()`). Pass the `Page` object via constructor injection. Compose component objects into page objects (e.g., `NavBar`, `ProductCard`). Keep assertions in tests — not in page objects — so tests remain readable and assertions are easy to spot.",
      },
      {
        q: "How do you share authentication state across tests efficiently?",
        a: "Perform a single login in a global setup script. Save the browser storage state to a file with `context.storageState({ path: 'auth/user.json' })`. Reference it in `playwright.config.ts` under `use: { storageState: 'auth/user.json' }`. For multiple roles (admin, viewer, guest), maintain separate state files. Refresh the state when sessions expire. Never log in via UI in individual tests — it's slow and makes test failures ambiguous.",
      },
      {
        q: "What are Playwright fixtures and how do you structure them?",
        a: "Fixtures are dependency-injected test helpers that set up and tear down context before/after each test. Built-ins: `page`, `browser`, `context`. Custom fixtures extend the `test` object: `const test = base.extend({ loggedInPage: async ({ page }, use) => { ... await use(page); } })`. Use `scope: 'worker'` for expensive one-time setup (database seed) and `scope: 'test'` for per-test isolation. Compose fixtures from other fixtures for clean dependency trees.",
      },
      {
        q: "How do you debug flaky Playwright tests?",
        a: "Enable `--trace on` (or `retain-on-failure` for CI) to capture full execution traces with screenshots, DOM snapshots, and network activity. Use `page.pause()` for interactive REPL debugging. Check for race conditions: prefer `waitForResponse`, `waitForSelector`, or `expect(locator).toBeVisible()` over `waitForTimeout`. Review CI logs for environment differences (CPU throttling, network latency, viewport size). Use `test.retry` sparingly — it masks root causes rather than fixing them.",
      },
      {
        q: "How do you set up Playwright tests in a CI/CD pipeline?",
        a: "Install browsers with `npx playwright install --with-deps` (includes system dependencies). Run with `--reporter=html` and archive the HTML report as a CI artifact. Use `--shard=N/M` across parallel runner instances for speed. Cache `node_modules` and `~/.cache/ms-playwright` between runs. Run a specific browser subset in PR pipelines; run the full matrix on main. Configure retry on CI (`retries: 2` in config) with trace retention on failure.",
      },
      {
        q: "How do you test file downloads and uploads in Playwright?",
        a: "Downloads: await `page.waitForEvent('download')` before triggering the action, then `await download.saveAs(path)` and assert on file content or size. Uploads: use `page.on('filechooser', ...)` listener or `await locator.setInputFiles(filePath)` for `<input type='file'>`. For complex upload widgets, combine both. For large-file upload logic, mock the API endpoint in unit/API tests rather than transferring real files in E2E.",
      },
      {
        q: "How do you handle dynamic content and loading states robustly?",
        a: "Use `locator.waitFor({ state: 'visible' | 'hidden' | 'attached' })` for specific element state changes. Prefer role-based (`getByRole`), label-based (`getByLabel`), or `data-testid` selectors for stability across DOM changes. Never use `waitForTimeout` — it's a timestamp smell that makes tests slow and non-deterministic. For skeleton/spinner loaders, wait for the actual content element to appear, not for the loader to disappear.",
      },
      {
        q: "What is Playwright's `expect` API and when do you use soft assertions?",
        a: "Playwright's `expect` is auto-retrying — it polls the condition on a timeout (default 5 s) rather than checking once, which eliminates most async timing issues. `expect.soft(locator, 'message')` records a failure without stopping the test — collect all soft failures and the test reports them all at the end. Use soft assertions when you want full visibility into a set of validations in one test run (e.g., form field validations) rather than stopping at the first failure.",
      },
      {
        q: "How do you mock API responses in Playwright tests?",
        a: "Use `page.route(url, handler)` to intercept matching requests. `route.fulfill({ json: mockData, status: 200 })` returns a mock response. `route.abort()` simulates network failure. `route.continue()` passes through with optional request modification. For HAR replay, use `page.routeFromHAR('fixture.har')`. Combine mocking for third-party services with real calls to your own API to keep tests meaningful without external dependencies.",
      },
      {
        q: "How do you implement visual regression testing with Playwright?",
        a: "Use `await expect(page).toHaveScreenshot('name.png')` for full-page or element-level pixel comparison. Run `--update-snapshots` to refresh approved baselines. Apply `mask: [locator]` to exclude dynamic regions (timestamps, user avatars, ads). Configure `maxDiffPixelRatio` threshold to tolerate minor rendering differences. Store baseline images in version control alongside tests. Run visual tests in a separate CI step to avoid blocking functional tests on render differences.",
      },
    ],
  },
  {
    id: "api-tester",
    title: "API Tester",
    icon: "🔌",
    color: "#fbbf24",
    tagline: "REST, GraphQL, contracts, schema validation, and security testing",
    qas: [
      {
        q: "What is the difference between testing REST APIs and GraphQL APIs?",
        a: "REST: test individual endpoint CRUD operations, HTTP status codes, response headers, and schema per resource. GraphQL: single endpoint, so testing focuses on query/mutation resolution, field-level permissions, nested relationship handling, and ensuring introspection is disabled in production. Key difference: REST surfaces errors in status codes; GraphQL often returns HTTP 200 with an `errors` array in the body, requiring response body inspection for every call.",
      },
      {
        q: "How do you test API authentication and authorization?",
        a: "Authentication: verify valid tokens grant the expected access, expired/revoked tokens return 401, tokens from wrong issuers are rejected, and token refresh works correctly. Authorization: test each user role against every endpoint — confirm role A cannot access role B's resources, resource ownership is enforced (user A cannot read user B's data), and privilege escalation paths are closed. Automate these as part of the core regression suite, not a manual checklist.",
      },
      {
        q: "What is contract testing and how do you implement it with Pact?",
        a: "Contract testing verifies that a consumer's expectations of a provider are met without running expensive full-integration tests. Implementation: (1) Consumer writes interaction expectations in a Pact test, which generates a `.pact` file. (2) Pact file is published to a Pact Broker. (3) Provider verifies against the broker's published contracts in its own CI. (4) CI pipelines are blocked if provider changes break existing consumer contracts. This catches breaking API changes at the unit-test layer.",
      },
      {
        q: "How do you test API idempotency?",
        a: "Submit the same request multiple times with the same idempotency key (if the API supports one, e.g., `Idempotency-Key: <uuid>`) and verify: (1) the resource is created/modified only once, (2) subsequent identical requests return the same response body, (3) no duplicate records exist in the data store. Test without the key to confirm duplicate creation is possible (baseline). Test with a conflicting key (different payload, same key) to verify the API rejects or ignores the conflict appropriately.",
      },
      {
        q: "How do you approach API test data management?",
        a: "Use API calls (POST/PUT) in test setup to create prerequisites — never rely on pre-seeded static data that can change. Tear down with DELETE or database rollback in cleanup to maintain test isolation. For read-only endpoints, use a known-state fixture environment or factory-seeded database. Never share state between tests — ordering dependencies cause cascading failures that are painful to debug.",
      },
      {
        q: "What negative test cases do you always include in API testing?",
        a: "Missing required fields, wrong data types (string where integer expected), values outside valid ranges, malformed JSON, oversized payloads (test rate limiting and payload size limits), SQL injection and XSS payloads in string fields, expired and forged auth tokens, wrong Content-Type headers, requests with missing or extra path parameters, and concurrent conflicting operations (race condition on the same resource). Each category maps to a real attack or integration failure mode.",
      },
      {
        q: "How do you validate API response schemas automatically?",
        a: "Use JSON Schema validation: define schemas in OpenAPI/Swagger spec, then assert responses match using Ajv (JavaScript), `jsonschema` (Python), or RestAssured's schema matching (Java). Run schema regression tests on every build. Alert when required fields disappear, types change, or new undocumented fields appear — schema drift is a silent consumer-breaking change. Generate test schemas from the OpenAPI spec as the source of truth rather than writing them by hand.",
      },
      {
        q: "What is service virtualization and when do you use it?",
        a: "Service virtualization stubs or mocks third-party or dependent services so tests run without live dependencies. Use it when: external services are rate-limited or cost money per call, don't have test environments, have unpredictable availability, or require complex state setup. Tools: WireMock (JVM), Hoverfly (Go/any), Mountebank (Node). Create virtual services that simulate specific scenarios (timeouts, 503s, slow responses) that are impossible to reliably trigger against real services.",
      },
      {
        q: "How do you test API rate limiting and performance?",
        a: "Rate limiting: send requests beyond the threshold rapidly (k6 or Postman runner) and verify: 429 status code is returned, `Retry-After` header is present and accurate, the limit resets correctly after the window, and legitimate requests resume after the backoff. Performance: measure p50/p95/p99 latency under realistic load. Define acceptance criteria (e.g., p95 < 200ms at 500 RPS) before testing. Integrate a baseline performance check in CI to catch regressions.",
      },
      {
        q: "How do you approach testing GraphQL mutations with side effects?",
        a: "Test in four dimensions: (1) response correctness — the mutation returns the expected fields and shape; (2) state change — independently verify the side effect via a query or database check; (3) partial failure — if a mutation touches multiple systems, verify rollback or compensation behavior; (4) authorization — confirm the mutation respects field-level and type-level permissions. Also verify downstream event streams, audit logs, or webhooks triggered by the mutation if applicable.",
      },
    ],
  },
  {
    id: "qa-lead",
    title: "QA Lead & Manager",
    icon: "🧭",
    color: "#f87171",
    tagline: "Strategy, metrics, stakeholder communication, and team leadership",
    qas: [
      {
        q: "How do you build a QA strategy for a new product from scratch?",
        a: "Start with risk analysis: what would hurt most if broken (revenue, safety, compliance, reputation)? Define the testing layers appropriate for the architecture (pyramid vs. trophy depending on the system). Identify automation ROI opportunities — stable, high-frequency, regression-heavy areas. Establish quality gates in the delivery pipeline from day one. Map current team skills to gaps. Define the metrics you'll report (defect escape rate, detection time, coverage). Review quarterly — strategy decays as products evolve.",
      },
      {
        q: "How do you measure QA team effectiveness?",
        a: "Use outcome metrics: defect escape rate to production (the most important signal), mean time to detect, test coverage trend (not absolute number), automation coverage growth rate, flaky test rate, and release confidence scores. Avoid vanity metrics — test case count and pass rate in isolation are meaningless. Track trends over time; a single data point tells you nothing. Connect metrics to business outcomes: fewer production incidents, faster release cycles, higher engineering confidence.",
      },
      {
        q: "How do you handle a production defect that escaped QA?",
        a: "Immediate response: triage severity and blast radius, communicate status to stakeholders clearly (what broke, who's affected, what's being done), coordinate the hotfix. Post-incident: blameless RCA — what process gap enabled the escape, which detection control failed, and what specific improvement closes it. Update test coverage for the scenario, improve monitoring, and update the runbook. Share learnings in a public post-mortem. Culture note: never use an escape to punish — use it to improve.",
      },
      {
        q: "How do you influence go/no-go release decisions?",
        a: "Prepare a risk-based release report before the decision meeting: what has been tested and to what depth, what has not been tested and why, known defects with severity and business impact, test environment parity (does staging match production?), and your risk recommendation. Frame everything in business language — customer impact and revenue risk, not test case counts. Agree on go/no-go criteria with engineering and product *before* sprint end, so decisions aren't made under deadline pressure.",
      },
      {
        q: "How do you build and retain a high-performing QA team?",
        a: "Invest in career growth: individual development plans, stretch assignments (leading a project, presenting at a conference, writing internal tooling). Create a culture of craft — celebrate automation wins, process improvements, and zero-defect releases, not just finding bugs. Be transparent about impact. Shield the team from excessive context-switching and scope churn. Hold regular 1-on-1s to surface blockers and career aspirations before they become retention risks.",
      },
      {
        q: "How do you embed QA into agile/scrum sprints effectively?",
        a: "QA joins refinement to surface testability risks and acceptance criteria gaps early. Three Amigos (dev + QA + PM) define done criteria before a story starts. Test cases are written and automated as part of the definition of done — not a post-sprint activity. QA signs off sprint deliverables before the sprint review demo. Retrospectives explicitly include quality outcomes alongside velocity — not just 'did we ship', but 'did we ship confidently'.",
      },
      {
        q: "How do you communicate test risk to non-technical stakeholders?",
        a: "Translate gaps into business language: 'The checkout flow on mobile hasn't been regression-tested — 38% of our users are on mobile, and this sprint touched the cart service.' Use a risk matrix (impact × likelihood) rather than test case counts. Present options and trade-offs: 'We can ship now with these known risks, delay 2 days to close the coverage gap, or ship with a feature flag to limit exposure.' Avoid jargon. The goal is informed decision-making, not blocking.",
      },
      {
        q: "What KPIs do you report to engineering leadership?",
        a: "Defect escape rate (bugs found in production vs. pre-production), defect density by feature area (identifies quality hot spots), automation coverage percentage (with trend, not just snapshot), mean time to detect (MTTD), mean time to resolve (MTTR), test cycle time (how long from commit to test signal), flaky test rate (pipeline reliability), and release confidence score (team-assessed, 1–5). Trend all metrics over rolling quarters — single-point readings without context mislead.",
      },
      {
        q: "How do you resolve a QA bottleneck that is blocking releases?",
        a: "Diagnose the real constraint first: is it manual test volume, environment instability, unclear requirements causing rework, or team capacity? Solutions by cause: shift-left (involve QA in design and refinement to reduce rework), automate high-frequency regression suites (reduce manual execution load), parallelize test execution (reduce clock time), cross-train developers on QA tooling (distributed ownership), and improve environment stability (reduces re-test cycles). Measure cycle time before and after to confirm the intervention worked.",
      },
      {
        q: "How do you make the business case for test automation investment?",
        a: "Build a cost/benefit model: current manual test suite hours × team hourly rate × run frequency = annual manual cost. Automation investment = build time + ongoing maintenance (typically 20–30% of build time/year). Time to break even = automation cost / (annual manual cost saved). Supplement with: time-to-feedback reduction (hours → minutes improves developer flow), defect escape reduction (one production incident often exceeds the entire automation budget), and team morale / retention of engineers who want to do meaningful work.",
      },
    ],
  },
  {
    id: "selenium",
    title: "Selenium Engineer",
    icon: "🌐",
    color: "#34d399",
    tagline: "WebDriver architecture, cross-browser strategy, and Grid at scale",
    qas: [
      {
        q: "How do you implement the Page Object Model in Selenium with Java?",
        a: "Create a class per page with `@FindBy` annotated WebElement fields. Initialize with `PageFactory.initElements(driver, this)` in the constructor (or a BasePage). Expose action methods (`clickLogin()`, `enterCredentials(String user, String pass)`) — never expose raw WebElements. Extend a `BasePage` that provides shared utilities: explicit wait helper, JavaScript executor, screenshot-on-failure, and scroll utilities. Keep assertions in test classes, not in page objects.",
      },
      {
        q: "How do you handle dynamic elements and waits in Selenium?",
        a: "Use `WebDriverWait` + `ExpectedConditions` for explicit waits targeting specific conditions (visibilityOf, elementToBeClickable, textToBePresentInElement). Use `FluentWait` for polling with a custom interval when elements appear intermittently. Avoid `Thread.sleep()` — it's a hardcoded pause that makes tests slow and fragile. Critically: never combine implicit and explicit waits — they interact unpredictably and can cause tests to wait longer than either timeout individually.",
      },
      {
        q: "How do you implement thread-safe parallel execution in Selenium?",
        a: "Use `ThreadLocal<WebDriver>` to isolate driver instances per thread. Configure TestNG with `parallel='methods'` or `parallel='classes'` and a thread count matching your available nodes. Each thread must create, use, and quit its own driver instance. Ensure test data is isolated per thread (unique user accounts, test namespaces). Use Selenium Grid or a cloud provider to handle the actual browser instances across nodes.",
      },
      {
        q: "How do you handle pop-ups, alerts, and iFrames in Selenium?",
        a: "JavaScript alerts: `driver.switchTo().alert()` then `.accept()`, `.dismiss()`, `.getText()`, or `.sendKeys(text)` for prompts. Browser pop-up windows: collect `driver.getWindowHandles()`, iterate to find the new handle, `driver.switchTo().window(handle)`, then `switchTo().defaultContent()` when done. iFrames: `driver.switchTo().frame(index | name | WebElement)` to enter, `switchTo().defaultContent()` to exit. Always switch back to default content after working in frames.",
      },
      {
        q: "What is Selenium Grid and how do you deploy it at scale?",
        a: "Selenium Grid distributes test sessions across multiple machines and browsers. Hub receives test requests and routes to registered Nodes with matching capabilities. Selenium 4 redesigned Grid into a fully distributed architecture with auto-discovery, no single hub SPOF, CDP (Chrome DevTools Protocol) support, and built-in observability. Deploy with Docker Compose for small teams, Kubernetes for large-scale parallel execution. Use cloud grids (Sauce Labs, BrowserStack, LambdaTest) to eliminate infrastructure management.",
      },
      {
        q: "How do you debug a Selenium test that passes locally but fails in CI?",
        a: "Check browser/driver version alignment (CI may pin different versions). Take screenshots on failure and store as CI artifacts. Use VNC or video recording on CI to observe execution visually. Compare screen resolution and viewport size (CI often runs headless with a different default). Check for timing differences under CI's slower CPU/network. Review Chrome logging: set `LoggingPreferences` in `ChromeOptions` to capture browser console and driver logs. Ensure headless flags are set (`--headless=new`, `--no-sandbox`, `--disable-dev-shm-usage`).",
      },
      {
        q: "How do you handle file uploads in Selenium?",
        a: "For standard `<input type='file'>` elements: use `element.sendKeys('/absolute/path/to/file.txt')` — this bypasses the OS file dialog and directly sets the file path. Selenium cannot control native OS dialogs, so if the upload widget uses a custom button, use JavaScript to make the input visible before calling sendKeys. Verify the upload outcome through the API response or UI confirmation, not just the interaction itself.",
      },
      {
        q: "How do you implement rich test reporting in Selenium?",
        a: "Integrate Extent Reports or Allure for HTML reports with screenshots, test steps, and environment metadata. Hook into TestNG's `ITestListener` interface (or JUnit's `@Rule` / `@Extension`) to capture screenshots and log test status on each result. Attach screenshots to the report node. Push results to test management tools (Zephyr Scale, Xray) via REST API post-execution. Publish HTML reports as CI build artifacts and link from the PR or Slack notification.",
      },
      {
        q: "How do you manage cross-browser test execution?",
        a: "Abstract browser configuration behind a `DriverFactory` or `BrowserManager` class. Read the target browser from an environment variable or system property passed at runtime. Instantiate `ChromeOptions`, `FirefoxOptions`, `SafariOptions`, or `EdgeOptions` per browser type. Run a browser matrix in CI using Selenium Grid or cloud grids. Accept that not every test needs to run on every browser — prioritize the matrix by user market share. Document known browser-specific limitations as explicit test exclusions.",
      },
      {
        q: "What are the main differences between Selenium 3 and Selenium 4 you must know?",
        a: "Selenium 4 key changes: (1) Full W3C WebDriver standard compliance — removes the JSON Wire Protocol custom extension, making behaviour more predictable. (2) Selenium Manager automatically downloads matching browser drivers, eliminating manual WebDriverManager setup. (3) Relative Locators (`near()`, `above()`, `below()`, `toLeftOf()`, `toRightOf()`) for proximity-based element finding. (4) CDP (Chrome DevTools Protocol) access for network interception, performance metrics, and geolocation. (5) Redesigned Grid with no hub SPOF. Most Selenium 3 tests migrate with minor `DesiredCapabilities` → `Options` class updates.",
      },
    ],
  },
  {
    id: "android",
    title: "Android Mobile Tester",
    icon: "🤖",
    color: "#4ade80",
    tagline: "Appium, UiAutomator2, device farms, and Android lifecycle testing",
    qas: [
      {
        q: "How do you configure Appium capabilities for Android testing?",
        a: "Essential capabilities: `platformName: 'Android'`, `deviceName` (emulator AVD name or real device serial), `appPackage` and `appActivity` (from `adb shell dumpsys window | grep mCurrentFocus`), `automationName: 'UiAutomator2'` (always prefer over the legacy driver), and `app` path (APK) for fresh installs. For real devices: enable USB debugging, authorize the host. Store capabilities in a config file or environment variables — never hardcoded in test code.",
      },
      {
        q: "What is the difference between emulators and real devices for Android testing?",
        a: "Emulators are fast, free, reproducible, and CI-friendly — ideal for fast feedback loops. They miss: hardware-specific defects (camera, biometrics, NFC, specific sensors), OEM UI customizations (Samsung One UI, Xiaomi MIUI, manufacturer keyboards), real cellular network behavior, and battery/thermal throttling. Real devices catch all of these. Strategy: emulators for development feedback and regression; real devices (local lab or cloud device farm: Firebase Test Lab, BrowserStack App Automate, Sauce Labs) for release gate validation.",
      },
      {
        q: "How do you locate UI elements in Android apps with Appium?",
        a: "Use Appium Inspector (or UIAutomatorViewer for legacy) to inspect element attributes. Priority order: `accessibility id` (matches `contentDescription` — fastest and most stable), `resource-id` (unique and stable if set by devs), `-android uiautomator` with `UiSelector` for complex conditions. Avoid XPath — it's slow on Android and breaks on minor DOM changes. Proactively work with the dev team to add `contentDescription` attributes to interactive elements during development.",
      },
      {
        q: "How do you handle Android runtime permissions in automated tests?",
        a: "Preferred approach: set `autoGrantPermissions: true` in Appium capabilities to automatically accept all permission dialogs. For selective control: use `adb shell pm grant <packageName> android.permission.<PERMISSION>` in test setup scripts. For testing permission denial flows: use `adb shell pm revoke` or use UiAutomator2 to interact with the permission dialog and tap 'Deny'. Always test both granted and denied states for camera, location, microphone, and notification permissions.",
      },
      {
        q: "How do you test across multiple Android OS versions?",
        a: "Maintain a compatibility matrix: minimum supported version (from your analytics), the two or three most common versions by install base (typically Android 12, 13, 14 as of 2025), and the latest release. Use Firebase Test Lab or AWS Device Farm for automated multi-version parallel runs without maintaining physical devices. Watch specifically for: permission model changes (Android 6, 11+), notification permission changes (Android 13+), exact alarm permission (Android 12+), and background process restrictions that vary by OS version.",
      },
      {
        q: "How do you test Android deep links in automated tests?",
        a: "Via ADB: `adb shell am start -W -a android.intent.action.VIEW -d 'scheme://host/path' com.your.package`. Verify the correct activity launches and the correct screen/context is displayed. In Appium: `driver.execute_script('mobile: deepLink', {'url': 'scheme://host/path', 'package': 'com.your.package'})`. Test scenarios: valid deep link (correct screen opens), malformed URI (graceful error), expired link (handled redirect), and deep link with authentication (login wall shown correctly).",
      },
      {
        q: "How do you test push notifications on Android?",
        a: "Use Firebase Admin SDK to programmatically send notifications to a specific device token in test setup. Verify notification content in three app states: foreground (in-app handling), background (notification drawer), and app-killed (notification intent data passed on launch). For CI with emulators: use Google Play Services-enabled system images. Verify notification tap behavior opens the correct screen with correct deep link data. Test notification channel settings (Android 8+: channels must be created before notification delivery).",
      },
      {
        q: "What are common Android-specific test challenges and how do you mitigate them?",
        a: "OEM UI overlays causing selector fragility: add `contentDescription` IDs with devs. Varying screen densities/resolutions: use flexible locators and avoid absolute coordinates. Background app lifecycle (process death): test `ViewModel` state restoration explicitly. Battery optimizations killing background services: test with Doze mode simulation (`adb shell dumpsys deviceidle force-idle`). Fragmented OS versions: automate compatibility matrix on device farms. ANR (Application Not Responding): monitor with `adb logcat` filtering for `ANR`.",
      },
      {
        q: "How do you measure and test Android app performance?",
        a: "Manual profiling: Android Studio Profiler for CPU, memory, network, and battery in development. Automated: `adb shell dumpsys meminfo <package>` for memory, `adb shell am start-activity -W` for startup time. Measure cold start (app fully killed), warm start (process alive, activity recreated), and hot start (activity in backstack) separately. Test for jank: capture `gfxinfo` with `adb shell dumpsys gfxinfo <package>` and verify frames above 16ms threshold. Define P90 acceptance criteria on real devices before shipping.",
      },
      {
        q: "How do you integrate Android automation into a CI/CD pipeline?",
        a: "Use `avdmanager` to create emulators as part of CI setup. Run with headless flags: `-no-window -no-audio -no-snapshot-save`. Use Gradle Managed Devices (Android Gradle Plugin 7.3+) for consistent emulator lifecycle and automatic startup/shutdown. Boot completion check: `adb wait-for-device && adb shell getprop sys.boot_completed`. For cloud devices: integrate Firebase Test Lab via `gcloud firebase test android run` from CI triggers. Archive test artifacts (videos, logcat, ANR traces) as CI pipeline artifacts.",
      },
    ],
  },
  {
    id: "ios",
    title: "iOS Mobile Tester",
    icon: "🍎",
    color: "#60a5fa",
    tagline: "XCUITest, Appium/iOS, simulator strategy, and App Store release testing",
    qas: [
      {
        q: "What are the key differences between XCUITest and Appium for iOS testing?",
        a: "XCUITest is Apple's native UI testing framework — fastest execution, best simulator support, first-class access to iOS-specific APIs (accessibility tree, system dialogs), but requires Xcode and macOS. Appium wraps XCUITest under the hood on iOS (`automationName: XCUITest`) and adds a WebDriver-compatible API, enabling test code in Python, Java, JavaScript, or any language. Use native XCUITest when you need maximum performance and Apple-specific API access. Use Appium when your team needs cross-platform test reuse or non-Swift/Objective-C language support.",
      },
      {
        q: "How do you locate elements in iOS apps with Appium?",
        a: "Use Appium Inspector on a running simulator. Priority: `accessibility id` (maps to `accessibilityIdentifier` in Swift — fastest and most stable, work with devs to add these), `predicate string` (`value == 'Submit' AND type == 'XCUIElementTypeButton'`) for multi-attribute matching, `-ios class chain` for structural hierarchy queries. Avoid XPath — it traverses the entire accessibility tree on iOS and is dramatically slower than predicate-based strategies. The `accessibility id` strategy is the unambiguous best choice for stable locators.",
      },
      {
        q: "How do you decide between simulators and real devices for iOS testing?",
        a: "Simulators: fast boot (seconds), free, reproducible, suitable for functional and regression tests — used in CI. Limitations: no Face ID/Touch ID, no NFC, no cellular, no camera hardware, no hardware sensors, no realistic performance characteristics. Real devices: required for biometric auth testing, in-app purchase flows, realistic performance benchmarks, and App Store submission validation. For CI: simulators; for release gate: real devices via Xcode Cloud, Firebase Test Lab (limited iOS), or BrowserStack/Sauce Labs device clouds.",
      },
      {
        q: "How do you test Face ID and Touch ID authentication on iOS?",
        a: "On Simulator: enable enrollment via Simulator menu → Features → Face ID/Touch ID → Enrolled. Trigger success: Features → Face ID → Matching Face. Trigger failure: Non-matching Face. In Appium: `driver.execute_script('mobile: enrollBiometric', {'isEnabled': true})` to enroll, `driver.execute_script('mobile: sendBiometricMatch', {'type': 'faceId', 'match': true})` to simulate match. Always test: successful auth, failed auth, biometric lockout (too many failures), and the passcode fallback path. On real devices, only manual testing is possible for biometrics.",
      },
      {
        q: "How do you manage iOS app permissions in automated tests?",
        a: "Reset all permissions before test runs: `xcrun simctl privacy <udid> reset all <bundleIdentifier>`. In Appium for simple cases: `autoAcceptAlerts: true` capability auto-dismisses system dialogs. For explicit permission control: use `mobile: alert` command to interact with permission dialogs. For testing specific permission states: `xcrun simctl privacy <udid> grant|deny|revoke <service> <bundleId>` (services: location, camera, microphone, contacts, calendar, notifications). Test app graceful degradation when permissions are denied — it's a common crash source.",
      },
      {
        q: "How do you debug a failing iOS test in a CI environment?",
        a: "Enable video recording: Appium `video` capability or `xcrun simctl io <udid> recordVideo output.mp4`. Archive screenshots on failure via `XCTAttachment` (native) or Appium's `takeScreenshot()`. Review XCUITest crash logs at `~/Library/Logs/DiagnosticReports` or CI artifacts. Check simulator console with `xcrun simctl spawn <udid> log stream`. Compare simulator OS and Xcode versions between CI and local — version mismatches cause subtle failures. Use `instruments` for performance and hang analysis.",
      },
      {
        q: "How do you test deep links and Universal Links on iOS?",
        a: "Custom scheme deep links on Simulator: `xcrun simctl openurl <udid> 'myapp://path?param=value'`. Universal Links require the Associated Domains entitlement and a valid `apple-app-site-association` file — test in Safari on a real device (Universal Links don't work from the same app on simulators). In Appium: `driver.execute_script('mobile: deepLink', {'url': 'myapp://path', 'bundleId': 'com.company.app'})`. Test: valid path opens correct screen, invalid path shows fallback, expired/revoked link handled gracefully.",
      },
      {
        q: "How do you test network conditions and offline scenarios on iOS?",
        a: "Manual/interactive: use Network Link Conditioner (install 'Additional Tools for Xcode' from developer.apple.com) in System Preferences or device Settings for bandwidth and latency simulation. Automated: configure an HTTP proxy (Charles Proxy, mitmproxy) in Simulator network settings and add throttling rules. In Appium: `driver.execute_script('mobile: setSimulatorEnvironment', {'network': 'offline'})` for offline simulation. Test: graceful offline error messages, retry behavior on reconnection, and cached content display while offline.",
      },
      {
        q: "What is your approach to iOS accessibility testing?",
        a: "Automated: Run Xcode Accessibility Inspector to audit contrast ratios, missing labels, and accessibility traits. Assert `isAccessibilityElement` and `accessibilityLabel` via XCUITest. Dynamic Type: change text size in Settings → Accessibility → Display & Text Size and verify layout doesn't break at XXL sizes. VoiceOver: manually navigate the critical user flow entirely with VoiceOver enabled — every actionable element must be reachable and have a meaningful label. This is where most accessibility defects surface.",
      },
      {
        q: "How do you test in-app purchases on iOS?",
        a: "Development/testing: configure a `.storekit` configuration file in Xcode for local StoreKit testing (no real purchases, no Apple ID required). For on-device testing: create Sandbox Apple IDs in App Store Connect → Users and Access → Sandbox Testers. Test flows: initial purchase, restore purchases, subscription upgrade/downgrade, cancellation, billing retry on failure, and expired subscription handling. Verify backend receipt validation responds correctly to Apple's verification endpoint. Automate via `SKTestSession` API in unit tests for purchase state management.",
      },
    ],
  },
];

export const questionTopics = [
  "Selenium",
  "Playwright",
  "Cypress",
  "Appium",
  "Cucumber BDD",
  "TestNG",
  "Postman",
  "REST Assured",
  "API Testing",
  "Contract Testing",
  "GraphQL Testing",
  "JMeter",
  "k6",
  "Gatling",
  "Jenkins",
  "GitHub Actions",
  "Docker",
  "Java for Testers",
  "Python for Testers",
  "JavaScript for Testers",
  "Accessibility Testing",
  "Security Testing",
  "Mobile Testing",
  "Database Testing",
  "Visual Regression",
  "Shift-Left Testing",
  "AI and ML Testing",
];
