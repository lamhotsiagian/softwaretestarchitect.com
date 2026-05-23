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
