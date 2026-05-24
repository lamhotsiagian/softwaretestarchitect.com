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
    tier: "Free Access",
    label: "FREE.FOREVER",
    price: "$0",
    period: "all core prep",
    featured: true,
    features: ["Mock interview practice", "Role-based Q&A", "Automation lessons", "Saved lesson progress", "No payment required"],
    cta: "Start learning",
  },
  {
    tier: "Support the Project",
    label: "OPTIONAL.DONATION",
    price: "Donate",
    period: "buy me a coffee",
    featured: false,
    features: ["Keeps the site free", "Supports new lessons", "Helps improve practice tools", "No account required", "Completely optional"],
    cta: "Donate",
  },
];

export const products = [
  {
    title: "QA Interview Vault",
    price: "Free",
    subtitle: "Interview Q&A · coding drills · cheatsheets",
    bullets: ["Manual, automation, API, performance", "STAR-based behavioral examples", "Portfolio templates and career tools"],
  },
  {
    title: "Playwright Project Pack",
    price: "Free",
    subtitle: "103 tests · TypeScript · portfolio-ready",
    bullets: ["Page object model architecture", "Fixtures and API tests", "GitHub Actions CI setup"],
  },
  {
    title: "API Mastery for QA",
    price: "Free",
    subtitle: "REST · GraphQL · security · projects",
    bullets: ["Postman and code examples", "Schema and contract validation", "Auth and negative testing"],
  },
  {
    title: "Manual to Automation Roadmap",
    price: "Free",
    subtitle: "Transition plan · coding · framework selection",
    bullets: ["Beginner-to-job-ready path", "UI + API automation coverage", "Capstone project plan"],
  },
  {
    title: "AI-Driven Testing Handbook",
    price: "Free",
    subtitle: "Prompt library · AI QA workflow · evaluation",
    bullets: ["50+ copy-paste prompts", "Bug reports, test cases, payloads", "AI guardrails for testers"],
  },
  {
    title: "Ultimate QA Automation Bundle",
    price: "Free",
    subtitle: "All resources · no bundle price · free updates",
    bullets: ["Interview + framework + API + AI", "Open learning access", "Free updates forever"],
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
    q: "Is this website free?",
    a: "Yes. Software Test Architect is free to use. Donations are optional and help support new lessons, maintenance, and practice tools.",
  },
];

export interface BlogPost {
  slug: string;
  date: string;
  readTime: string;
  title: string;
  deck: string;
  tags: string[];
  excerpt: string[];
  takeaways: string[];
  cta: { text: string; href: string };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "senior-sdet-interview-loop",
    date: "May 2026",
    readTime: "8 min read",
    title: "How to prepare for a senior SDET interview loop",
    deck: "Most candidates fail the loop not because they can't code — but because they prepare for the wrong rounds.",
    tags: ["Interview Prep", "Career", "Framework Design"],
    excerpt: [
      "The senior SDET loop typically runs four to six rounds: a coding screen, a framework design session, a test strategy deep-dive, a behavioural round, and sometimes a take-home. The coding screen matters less than most candidates assume. Hiring managers are not looking for LeetCode hard solutions — they are evaluating whether you write testable code, handle edge cases naturally, and think about reliability. A clean, readable implementation that covers boundary conditions beats a clever algorithm with no error handling.",
      "The framework design round is where most candidates lose the offer. The weak answer describes a stack: Playwright, Page Object Model, GitHub Actions. The strong answer asks clarifying questions first — what is the release cadence, what is the risk profile, who owns the suite after handoff, what existing CI infrastructure is in place? Then it proposes a layered strategy with explicit reasoning for each choice. The interviewer is not assessing whether you know Playwright. They are assessing whether you can think architecturally about quality.",
      "Behavioural rounds for SDET roles are routinely under-prepared for. The questions are not about teamwork and communication — they are about quality judgment under pressure. Expect: 'Tell me about a time you pushed back on releasing a feature you felt was not ready.' 'Describe a defect escape. What changed in your process?' 'How did you handle a team that kept bypassing the test suite?' These require STAR answers with specific numbers, tools, and outcomes, not general statements about caring deeply about quality.",
      "The test strategy round rewards risk-based thinking, not comprehensive checklist coverage. The question is not 'what tests would you write?' It is 'given limited time and a production deadline, where does the most testing value per hour sit?' Candidates who demonstrate that instinct — who can rank coverage decisions by risk — signal the seniority level that senior roles require.",
    ],
    takeaways: [
      "Treat the framework design round as a systems thinking exercise, not a tool name-drop.",
      "Prepare three to four STAR stories specifically about quality decisions under pressure — not generic teamwork examples.",
      "Know your portfolio automation projects in forensic detail: numbers, failure modes, what you would do differently.",
      "The test strategy round rewards prioritisation by risk — not the longest list of test types.",
      "Know your target company's tech stack and prepare framework-specific depth for the two most likely subjects.",
    ],
    cta: { text: "Practice a mock SDET interview", href: "/role-prep" },
  },
  {
    slug: "playwright-framework-design",
    date: "May 2026",
    readTime: "7 min read",
    title: "Playwright framework design: what hiring managers actually look for",
    deck: "The answer 'I use POM with TypeScript and GitHub Actions' is correct and forgettable. Here is what makes candidates stand out.",
    tags: ["Playwright", "Automation", "Framework Design"],
    excerpt: [
      "Playwright has become the default surface for senior SDET interviews, and most candidates answer it the same way: 'I use Page Object Model with TypeScript fixtures, run it in GitHub Actions with sharding.' That answer is correct and forgettable. The candidates who stand out demonstrate that they have thought about the tradeoffs Playwright forces you to make — and made deliberate, defensible choices rather than following a tutorial.",
      "The first signal hiring managers look for is fixture design. Fixtures in Playwright are not just a cleanup mechanism — they are the primary composition tool for scoped, reusable state. A candidate who describes worker-scoped fixtures for authentication (one login per worker, not per test), test-scoped fixtures for page object injection, and explicit teardown for database state is demonstrating architecture thinking. Most candidates describe fixtures as 'setup and teardown' and stop there. That gap is visible to any experienced interviewer.",
      "Selector strategy is the second signal. Hiring managers treat XPath in portfolios as a proxy indicator for brittleness. The correct hierarchy is: accessible locators by role and label first, data-testid second, CSS selector third, XPath almost never. The real depth is explaining why — role-based locators test the accessibility contract simultaneously with the UI behaviour, and survive most front-end refactors because they are tied to semantic meaning rather than DOM structure.",
      "Third: flakiness investigation process. Playwright's auto-waiting eliminates many timing issues, but not all. Strong candidates describe a specific process: network throttling simulation to reproduce CI conditions locally, trace-first debugging with --trace on-first-retry, checking for shared state between parallel workers, and a defined quarantine policy for tests that cannot be fixed immediately. The weakness signal is candidates who say 'we add retries' as if retries are a flakiness strategy rather than a symptom-suppressor.",
    ],
    takeaways: [
      "Describe fixtures as composition tools with explicit scope reasoning — not just setup and teardown.",
      "Know your selector hierarchy and be able to justify every level: role > test ID > CSS > XPath.",
      "Have a specific flakiness investigation process: trace-first, then isolation, then quarantine.",
      "Explain your parallelism model: workers, browser contexts, test isolation boundaries, and shared state risks.",
      "Know the difference between Playwright's auto-waiting assertions and explicit waits — and when each is appropriate.",
    ],
    cta: { text: "Study Playwright interview questions", href: "/lesson?lesson=playwright-framework-design" },
  },
  {
    slug: "why-test-suites-are-flaky",
    date: "May 2026",
    readTime: "6 min read",
    title: "Why your test suite is flaky — and the fixes that actually work",
    deck: "Flakiness is not a test problem. It is a trust problem. Once the team stops believing in red builds, the suite stops providing value.",
    tags: ["Flaky Tests", "Automation", "CI/CD"],
    excerpt: [
      "Flakiness is the most expensive problem in test automation, and not primarily because of the engineering hours spent investigating failures. The real cost is invisible: the team gradually stops trusting the suite. They rerun everything until it passes. They treat red as the new yellow. They merge on green without checking what the green actually covers. By that point the test suite is providing ritual, not signal.",
      "The most common root cause is test interdependence — tests that rely on shared database state, shared browser sessions, or execution order. A test passes when run in isolation and fails when run after a particular other test. The fix is genuine test isolation: each test owns its data setup, runs with a fresh context, and cleans up completely after itself. In Playwright this means per-test browser contexts. In API and integration tests it means creating and deleting test entities per test, never borrowing shared ones. This sounds obvious and is routinely not implemented.",
      "The second root cause is subtle timing. Not the obvious 'forgot to await' failures — those fail consistently. The subtle kind: a loading spinner that disappears fractionally faster in CI than locally due to CPU differences, a WebSocket message that arrives in a different order under parallel load, a cache-warm response on the first run and a cold response on the second. Playwright's auto-waiting covers most of this. What it does not cover is assertions that check a proxy indicator rather than the actual condition. Asserting that a button becomes visible is not the same as asserting that the underlying operation completed.",
      "Third: environment coupling masquerading as flakiness. Tests that fail in CI because the database seed differs, an environment variable is missing, or a third-party service is rate-limiting. These are not flaky — they are environment parity failures with a flakiness presentation. The diagnostic signal is failures that cluster at the start of a run, reproduce consistently in the failing environment, and disappear with configuration changes rather than test code changes. Treat them separately from genuine non-determinism.",
    ],
    takeaways: [
      "Categorise failures before fixing: interdependence, timing, environment coupling, or genuine non-determinism — the fix is different for each.",
      "Quarantine flaky tests immediately. One unresolved flaky test in the main suite halves the team's confidence in every other test.",
      "Per-test isolation is non-negotiable: own your data, use fresh contexts, clean up completely.",
      "Use --trace on-first-retry in Playwright to get a visual timeline of a CI failure without a second run.",
      "Track flake rate per test over time. Tests above 2% flake rate need an assigned owner and a resolution deadline.",
    ],
    cta: { text: "Practice CI/CD and automation questions", href: "/role-prep" },
  },
  {
    slug: "api-testing-beyond-postman",
    date: "Apr 2026",
    readTime: "7 min read",
    title: "API testing beyond Postman: what SDETs get wrong",
    deck: "Verifying a response is not the same as testing an API. The gap between those two activities is where most SDET candidates lose interview points.",
    tags: ["API Testing", "Contract Testing", "Interview Prep"],
    excerpt: [
      "Postman is an excellent exploration tool. It is a mediocre test automation framework. The gap most candidates fail to articulate is the difference between verifying an API response and actually testing an API. Verifying a response means checking that the status code is 200 and the body contains an id field. Testing an API means probing contracts, state machines, failure modes, and integration boundaries — with the explicit goal of finding the conditions under which the system misbehaves.",
      "The most common mistake is happy-path saturation. SDETs who rely on Postman collections typically have coverage for: POST creates a resource, GET retrieves it, PUT updates it, DELETE removes it. These tests pass in every environment where the application is already working — which means they provide almost no failure-detection signal. The tests that catch real bugs are the ones that probe edge cases: expired auth tokens, missing required fields, malformed payloads, upstream dependency failures returning 503, and the same POST request sent twice (idempotency). If your API test suite has ten times more happy-path tests than failure-mode tests, it has a coverage problem.",
      "Contract testing is the most underutilised technique in SDET API work. Consumer-driven contract testing with Pact lets you define exactly what your consumer expects from a provider — specific fields, specific types, specific response codes — and verify that the provider satisfies that contract independently of running the full integration environment. This catches breaking API changes before they reach staging, without slow E2E tests. Most SDET candidates have heard of Pact but cannot explain how consumer tests generate a pactfile, how that file is published to a broker, or how the provider verifies it in CI. That specific knowledge is a strong seniority signal.",
      "Schema validation and contract testing are both necessary and serve different purposes. Schema validation — JSON Schema, OpenAPI/Spectral — ensures every response matches its documented structure. Contract testing ensures the documented structure is actually what consumers need. Running both in CI means catching 'the API drifted from its documentation' and 'the documentation changed in a way that breaks downstream consumers.' Candidates who can distinguish these two failure modes and explain how to test for each are demonstrating exactly the integration-layer thinking that senior SDET roles require.",
    ],
    takeaways: [
      "Shift test effort from happy-path coverage to failure-mode coverage: auth expiry, missing fields, upstream failures, retries.",
      "Understand the difference between schema validation (API matches its docs) and contract testing (docs match consumer needs).",
      "Learn Pact at the conceptual level at minimum: pactfile generation, broker publishing, provider verification in CI.",
      "Test idempotency explicitly — POST the same request twice and assert the correct outcome for both the first and second call.",
      "REST Assured (Java) or supertest/axios (Node) in code gives more control and better CI integration than Postman collections.",
    ],
    cta: { text: "Study API testing interview questions", href: "/lesson?lesson=api-testing-rest-assured" },
  },
  {
    slug: "manual-to-sdet-12-months",
    date: "Apr 2026",
    readTime: "9 min read",
    title: "From manual QA to SDET: the honest 12-month path",
    deck: "Most transition timelines online are dishonestly optimistic. Here is what the path actually requires and roughly how long each phase takes.",
    tags: ["Career", "Learning Path", "Automation"],
    excerpt: [
      "Most 'manual to automation' content online is dishonestly optimistic. Learn Selenium in a weekend, land an SDET role in three months. The reality is that SDET positions require programming competency, framework design judgment, debugging ability, and CI/CD literacy — none of which can be absorbed in a few weekends of tutorial completion. Twelve months of structured, deliberate practice with working code is a realistic timeline for a motivated manual tester. Six months is possible with prior programming exposure. Three months is marketing copy.",
      "Months one through three should be entirely programming fundamentals — not automation frameworks. Pick one language: Python or Java for most SDET roles, TypeScript if you are targeting web automation specifically. Then build things that are not test frameworks. Write a command-line tool. Build a small REST API. Parse a file and transform its data. The goal is to develop intuition for control flow, data structures, and debugging — skills that make automation come naturally later. Jumping straight to Playwright or Selenium while still confused about closures or exception handling produces automation code you can copy from tutorials but cannot adapt, debug, or explain in an interview.",
      "Months four through six: build one real automation project end to end. Not a tutorial, not a boilerplate — a working suite for a real, publicly available application that you design yourself. Implement Page Object Model or an equivalent pattern. Add real test data management. Integrate with a CI pipeline on GitHub Actions. Write a README that explains your design decisions, not just setup instructions. This project is your portfolio entry and your primary interview artefact. You should be able to explain every decision in it, defend every naming choice, and describe what you would do differently with more time.",
      "Months seven through nine: API testing depth. REST fundamentals, authentication mechanisms (Bearer tokens, OAuth2, API keys, certificate auth), schema validation, negative testing, test data management via API. Then contract testing concepts — understand Pact conceptually even if you do not implement a full broker setup. Months ten through twelve: CI/CD pipeline design, code review practice, and interview preparation. Start applying at month nine when you have something real to show — early applications teach you which gaps to close in your final months.",
    ],
    takeaways: [
      "Twelve months is realistic for motivated manual testers with zero prior programming; plan accordingly.",
      "Programming fundamentals before automation frameworks — debugging instinct is what separates SDETs from script writers.",
      "One polished, fully explainable portfolio project beats ten tutorial completions on a resumé.",
      "API testing is non-negotiable — it appears as a core requirement in the overwhelming majority of SDET job descriptions.",
      "Start applying early: rejections teach you which gaps to close, and early interview experience is worth more than additional studying.",
    ],
    cta: { text: "Explore the QA learning roadmap", href: "/roadmap" },
  },
  {
    slug: "test-strategy-interview-question",
    date: "Mar 2026",
    readTime: "6 min read",
    title: "How to answer the test strategy question without sounding generic",
    deck: "'Unit tests, integration tests, E2E tests following the pyramid' is correct and immediately forgettable. Here is how senior candidates answer this question.",
    tags: ["Interview Prep", "Test Strategy", "Career"],
    excerpt: [
      "Walk me through how you would design a test strategy for this feature is the question that determines seniority more than any other in the SDET interview loop. It appears in every senior and staff-level interview because it reveals whether you can reason about risk and trade-offs, or whether you have memorised a testing taxonomy. The generic answer — unit tests, integration tests, E2E tests, smoke tests on deployment, test pyramid — is both technically correct and immediately forgettable. Every candidate says it. It tells the interviewer nothing about your judgment.",
      "The strong approach starts with questions, not assertions. What is the risk profile of this feature? What does a failure cost — revenue, data integrity, compliance, user trust? What does existing test coverage look like on the systems this feature touches? What is the release cadence — daily deploys or monthly releases? Who owns the test suite after delivery? Each of these questions materially changes the optimal strategy. A payment flow with daily deploys and direct revenue impact demands fundamentally different coverage decisions than an internal reporting dashboard with monthly releases and no real-time user interaction.",
      "Then — and only then — describe the layers with specificity. Not 'I would write unit tests for the business logic.' Say: 'The discount calculation has twelve branching conditions across four coupon types — that warrants table-driven unit tests covering every combination, including the boundary where two coupons interact.' Not 'I would add E2E tests.' Say: 'Three flows need full path verification because no lower-level test can validate that the email confirmation renders with the correct order summary — unit and API tests can verify the data, but not the rendered output.' Specificity is what senior sounds like.",
      "Include non-functional testing in your strategy, not as an afterthought. Performance, security, and accessibility are real risk surfaces that often go unmentioned in test strategy answers. A candidate who says 'I would also load test the checkout endpoint at projected peak traffic before the Black Friday release' demonstrates that they think about operational readiness, not just functional correctness. That signal is rare enough to be memorable.",
    ],
    takeaways: [
      "Ask clarifying questions about risk, business impact, and engineering context before naming any test types.",
      "The test pyramid is a reasoning framework, not an answer — use it to justify choices, not substitute for them.",
      "Be specific: name the exact logic, flows, or boundaries each layer covers and why a lower layer cannot cover it instead.",
      "Include non-functional testing — performance, security, accessibility — as first-class risk surfaces, not footnotes.",
      "Demonstrate that you think about test ownership and long-term maintenance, not only initial coverage.",
    ],
    cta: { text: "Practice the strategy round", href: "/role-prep" },
  },
  {
    slug: "ai-testing-what-is-real",
    date: "Mar 2026",
    readTime: "8 min read",
    title: "AI in testing: what is real, what is hype, and what to actually learn",
    deck: "Two camps have formed — believers and dismissers. Both are wrong. Here is a calibrated view from the testing floor.",
    tags: ["AI Testing", "LLMs", "Career"],
    excerpt: [
      "The AI in testing space has split into two camps: vendors claiming their tools eliminate the need for SDETs, and engineers dismissing all AI tooling as unreliable noise. Both positions are wrong, and they are wrong in ways that are costly to your career. The engineers who will be most effective are the ones who can distinguish genuine leverage from marketing copy — and who can explain that distinction clearly in an interview when asked about AI-driven testing.",
      "What is genuinely useful today: LLM-assisted test case ideation. Not replacing the test case author — replacing the blank page. Given a well-specified user story and a prompt that includes feature context, failure modes to consider, and the desired output format, a language model produces a solid first-draft test case set in seconds. A skilled SDET then reviews this output, removes hallucinated requirements, adds edge cases the model missed, and adjusts specificity to match the actual risk profile. The net result is a meaningful speed improvement on coverage ideation, not on coverage quality. That distinction matters.",
      "What is not yet reliable: fully autonomous test creation and maintenance. Tools that claim to observe your application and auto-generate a maintained test suite are generating tests that break on the first UI change, miss business logic that is invisible from the rendered surface, and require more maintenance than hand-written tests. The core problem is that a model generating tests from visual observation cannot understand intent — it can describe what the page looks like, not what it is supposed to do or why. Evaluate any tool claiming autonomous test generation against that constraint before adopting it.",
      "What you should actually learn — and what will differentiate you most over the next three years — is building evaluation harnesses for AI features. As more products ship AI-generated outputs (summarisation, classification, retrieval augmentation, recommendations), QA engineers are being asked to test system behaviour that is inherently probabilistic. This requires a fundamentally different methodology: not pass/fail on individual outputs, but distribution-level measurement over a labelled dataset. Does the model hallucinate on this input class 2% of the time or 18%? Does behaviour drift after retraining? These questions require evaluation datasets, reproducible runs, and CI-integrated measurement — skills that map directly to existing SDET competencies.",
    ],
    takeaways: [
      "Use LLMs for test case ideation and first-draft generation — human review for domain accuracy is non-negotiable.",
      "Autonomous test generation is not production-ready for non-trivial business logic — evaluate carefully before adoption.",
      "Learn to build evaluation harnesses: labelled datasets, reproducible model runs, and metric-based pass/fail gates.",
      "Treat prompt testing like API testing: define input contracts, expected output ranges, failure cases, and regression suites.",
      "The highest-value SDET skill in AI-native teams is designing test strategies for probabilistic, non-deterministic systems.",
    ],
    cta: { text: "Study AI testing concepts", href: "/role-prep" },
  },
  {
    slug: "cicd-quality-gates",
    date: "Feb 2026",
    readTime: "7 min read",
    title: "CI/CD quality gates: fast feedback or false confidence?",
    deck: "A green pipeline does not mean the code is ready to ship. It means the code passed the checks you put there. Those are not the same thing.",
    tags: ["CI/CD", "Pipeline Design", "Quality Gates"],
    excerpt: [
      "A CI pipeline that passes does not mean the code is ready to ship. It means the code satisfied the checks you put in the pipeline — and the quality of those checks is exactly what most teams have never explicitly examined. False confidence from CI is more dangerous than no CI. A team with no pipeline knows it has no automated safety net. A team with a consistently green pipeline that does not actually catch regressions believes it has protection it does not have. Defect escapes in that environment are particularly damaging because they contradict the team's conviction about their own process quality.",
      "The diagnostic questions that expose pipeline quality problems: What percentage of your integration tests run against real infrastructure versus mocked dependencies? What is your test-to-mock ratio in the service layer? What is the measured flake rate across the suite, and is it trending up or down? What is the p95 pipeline duration, and how does that compare to your deploy frequency? How are post-deploy failures detected — by a monitor, a user report, or a targeted smoke test? Each of these questions probes a specific mechanism by which a green pipeline can provide false confidence.",
      "Effective pipeline design uses layered quality gates, each answering a specific risk question with the minimum test effort required. A pre-merge gate should be fast — under five minutes — covering linting, type checking, unit tests, and a smoke subset of integration tests. Its question is: does this change break anything obviously? A post-merge gate runs the full suite against staging, including all integration and E2E tests. Its question is: is the system as a whole still correct? A pre-deploy canary check deploys to a small traffic slice, runs targeted smoke against the new version, and monitors error rate before full rollout. Its question is: does this version behave acceptably under real traffic?",
      "The flakiness question is inseparable from the false-confidence question. A test suite with a 15% aggregate flake rate effectively has zero detection reliability. Engineers learn which tests are unreliable and stop reading failure details. They batch-rerun until green, treating the suite as a randomness filter rather than a signal generator. Measuring and publishing per-test flake rates, setting a team threshold of 2%, and assigning owners to any test above it converts flakiness from a cultural background problem into an engineering task with accountability.",
    ],
    takeaways: [
      "Measure pipeline false-negative rate: how often does a green pipeline precede a production defect?",
      "Layer quality gates by speed and scope — fast pre-merge smoke, full post-merge suite, canary pre-deploy check.",
      "Track and publish per-test flake rates; high flake rates destroy the signal value of the entire suite.",
      "Post-deploy smoke tests and canary rollout checks are underutilised and high-value — most teams skip them.",
      "A pipeline that takes over 15 minutes is already being worked around — speed is a first-class quality gate requirement.",
    ],
    cta: { text: "Practice CI/CD interview questions", href: "/role-prep" },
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

// ─── QA / SDET Glossary ────────────────────────────────────────────────────

export interface GlossaryTerm {
  term: string;
  acronym?: string;
  category: string;
  definition: string;
  related?: string[];
}

export const glossaryCategories = [
  "Testing Fundamentals",
  "Test Design",
  "Automation",
  "API Testing",
  "Performance Testing",
  "Mobile Testing",
  "CI/CD & DevOps",
  "Agile & Process",
  "Tools & Frameworks",
  "AI & ML Testing",
];

export const glossaryTerms: GlossaryTerm[] = [
  // ── Testing Fundamentals ──────────────────────────────────────────────────
  {
    term: "Acceptance Testing",
    category: "Testing Fundamentals",
    definition: "Formal testing conducted to determine whether a system satisfies its acceptance criteria and to enable a customer or stakeholder to decide whether to accept the system. Includes UAT, business acceptance testing, and contractual acceptance testing.",
    related: ["UAT", "System Testing", "Functional Testing"],
  },
  {
    term: "Black-Box Testing",
    category: "Testing Fundamentals",
    definition: "A testing approach where the tester has no knowledge of the internal structure or code of the system under test. Tests are derived entirely from external specifications, requirements, and observed behaviour.",
    related: ["White-Box Testing", "Grey-Box Testing", "Equivalence Partitioning"],
  },
  {
    term: "Boundary Value Analysis",
    acronym: "BVA",
    category: "Test Design",
    definition: "A test design technique that selects test values at the boundaries of equivalence partitions — the minimum, maximum, and values just inside or outside the boundary. Defects cluster at boundaries more often than in the middle of valid ranges.",
    related: ["Equivalence Partitioning", "Test Design", "Decision Table"],
  },
  {
    term: "Bug Life Cycle",
    category: "Testing Fundamentals",
    definition: "The sequence of states a defect moves through from discovery to closure: New → Assigned → Open → Fixed → Retest → Verified → Closed (or Rejected / Deferred / Reopened). The exact states vary by team process.",
    related: ["Defect", "Severity", "Priority"],
  },
  {
    term: "Defect",
    category: "Testing Fundamentals",
    definition: "A flaw in a component or system that can cause it to fail to perform its required function. Also called a bug or fault. Defects are distinguished by severity (impact on the system) and priority (urgency of fixing).",
    related: ["Bug Life Cycle", "Severity", "Priority", "Root Cause Analysis"],
  },
  {
    term: "End-to-End Testing",
    acronym: "E2E",
    category: "Testing Fundamentals",
    definition: "Testing that validates the complete workflow of a feature or system from start to finish, simulating real user scenarios across all layers (UI, API, database). E2E tests provide high confidence but are slower and more brittle than unit or integration tests.",
    related: ["Integration Testing", "System Testing", "Test Pyramid"],
  },
  {
    term: "Equivalence Partitioning",
    acronym: "EP",
    category: "Test Design",
    definition: "A test design technique that divides input data into partitions of equivalent data where the application should behave the same way. One representative value from each partition is selected, reducing the total number of test cases while maintaining coverage.",
    related: ["Boundary Value Analysis", "Decision Table", "Black-Box Testing"],
  },
  {
    term: "Exploratory Testing",
    category: "Testing Fundamentals",
    definition: "A simultaneous learning, test design, and test execution approach where testers use their knowledge, creativity, and intuition to explore the system. Documented as session-based testing with charters. Highly effective for uncovering usability issues and edge cases.",
    related: ["Session-Based Testing", "Ad-hoc Testing", "Risk-Based Testing"],
  },
  {
    term: "Flaky Test",
    category: "Automation",
    definition: "A test that produces inconsistent results — passing and failing across runs without any code change. Common causes include timing issues, shared state, network dependency, random data, and order-dependent tests. Flaky tests erode trust in the test suite.",
    related: ["Test Quarantine", "Test Isolation", "Deterministic Test"],
  },
  {
    term: "Functional Testing",
    category: "Testing Fundamentals",
    definition: "Testing that verifies the software performs the functions specified in its requirements. It focuses on what the system does — inputs, outputs, and behaviour — rather than how it does it internally.",
    related: ["Non-Functional Testing", "Black-Box Testing", "Acceptance Testing"],
  },
  {
    term: "Grey-Box Testing",
    category: "Testing Fundamentals",
    definition: "A testing approach combining elements of black-box and white-box testing. The tester has partial knowledge of the internal structure — enough to design better tests — but still tests from the external interface.",
    related: ["Black-Box Testing", "White-Box Testing"],
  },
  {
    term: "Integration Testing",
    category: "Testing Fundamentals",
    definition: "Testing performed to verify that interfaces between components or between systems work correctly. Catches issues that unit tests miss: mismatched contracts, incorrect data transformation, and communication errors between modules.",
    related: ["Unit Testing", "System Testing", "Contract Testing", "Test Pyramid"],
  },
  {
    term: "Non-Functional Testing",
    category: "Testing Fundamentals",
    definition: "Testing that evaluates attributes of the system other than its functional behaviour — performance, security, accessibility, usability, reliability, and scalability. Often overlooked in sprint testing but critical for production readiness.",
    related: ["Performance Testing", "Security Testing", "Accessibility Testing"],
  },
  {
    term: "Regression Testing",
    category: "Testing Fundamentals",
    definition: "Testing to confirm that recent code changes have not adversely affected existing functionality. A regression suite selects tests from across the system most likely to reveal regressions, balancing coverage against execution time.",
    related: ["Smoke Testing", "Test Suite", "CI/CD"],
  },
  {
    term: "Risk-Based Testing",
    category: "Test Design",
    definition: "A strategy that prioritises test effort based on the likelihood and impact of defects. High-risk areas (complex code, frequent changes, critical business paths) receive deeper coverage; low-risk areas receive less. Ensures quality within time constraints.",
    related: ["Test Strategy", "Exploratory Testing", "Severity"],
  },
  {
    term: "Sanity Testing",
    category: "Testing Fundamentals",
    definition: "A narrow regression check focused on verifying that a specific bug fix or small change works correctly without breaking adjacent functionality. Performed after a fix, before broader regression testing. Faster and more targeted than a full smoke test.",
    related: ["Smoke Testing", "Regression Testing"],
  },
  {
    term: "Severity",
    category: "Testing Fundamentals",
    definition: "The degree of impact a defect has on the operation of the product — typically classified as Critical, Major, Minor, or Trivial. Severity is set by the tester. A critical defect causes data loss or system crash; trivial is a cosmetic issue with no functional impact.",
    related: ["Priority", "Defect", "Bug Life Cycle"],
  },
  {
    term: "Smoke Testing",
    category: "Testing Fundamentals",
    definition: "A shallow, broad test run executed on a new build to verify that the most critical functions work before deeper testing begins. Acts as a build verification gate. If smoke fails, the build is rejected and returned to development.",
    related: ["Sanity Testing", "Regression Testing", "Build Verification Test"],
  },
  {
    term: "System Testing",
    category: "Testing Fundamentals",
    definition: "Testing of a complete, integrated system to evaluate compliance with its specified requirements. Tests the system as a whole, including integration between components, end-to-end flows, and non-functional attributes.",
    related: ["Integration Testing", "Acceptance Testing", "End-to-End Testing"],
  },
  {
    term: "Test Case",
    category: "Testing Fundamentals",
    definition: "A set of preconditions, inputs, actions, expected results, and postconditions that specifies how to verify a particular requirement. A well-written test case is atomic, independent, traceable to a requirement, and produces a clear pass/fail outcome.",
    related: ["Test Suite", "Test Plan", "Test Data"],
  },
  {
    term: "Test Coverage",
    category: "Testing Fundamentals",
    definition: "A measure of the extent to which the test suite exercises the system. Coverage types include requirements coverage (what requirements have tests), code coverage (what lines/branches are executed), and risk coverage. Coverage metrics guide test adequacy decisions.",
    related: ["Code Coverage", "Requirements Traceability", "Test Suite"],
  },
  {
    term: "Test Data",
    category: "Testing Fundamentals",
    definition: "Data used to execute test cases. Good test data covers valid inputs, invalid inputs, boundary values, and realistic representative values. Test data management involves creation, masking of production data, and teardown to keep environments clean.",
    related: ["Test Case", "Data-Driven Testing", "Test Environment"],
  },
  {
    term: "Test Isolation",
    category: "Automation",
    definition: "The principle that each test should set up its own state, run independently, and clean up after itself. Isolated tests can run in any order, in parallel, and produce the same result every time — preventing shared-state bugs and flakiness.",
    related: ["Flaky Test", "Test Independence", "Fixtures"],
  },
  {
    term: "Test Plan",
    category: "Testing Fundamentals",
    definition: "A document describing the scope, objectives, schedule, resources, approach, and risks of a testing effort. It defines what will be tested, who will test it, when, and how success is measured. Typically maintained at the project or release level.",
    related: ["Test Strategy", "Test Case", "Risk-Based Testing"],
  },
  {
    term: "Test Pyramid",
    category: "Testing Fundamentals",
    definition: "A model that recommends having many fast unit tests at the base, fewer integration tests in the middle, and even fewer slow end-to-end tests at the top. The pyramid guides investment in the right test types to maximise confidence while keeping feedback loops fast.",
    related: ["Unit Testing", "Integration Testing", "End-to-End Testing"],
  },
  {
    term: "Test Strategy",
    category: "Testing Fundamentals",
    definition: "A high-level description of how testing will be approached across the organisation or project. Defines testing levels, types, environments, tools, entry/exit criteria, and responsibilities. Lives above the test plan.",
    related: ["Test Plan", "Risk-Based Testing", "Test Coverage"],
  },
  {
    term: "UAT",
    acronym: "UAT",
    category: "Testing Fundamentals",
    definition: "User Acceptance Testing. Testing performed by end users or stakeholders in a realistic environment to confirm the system meets business requirements and is ready for production. UAT is the final gate before go-live.",
    related: ["Acceptance Testing", "System Testing"],
  },
  {
    term: "Unit Testing",
    category: "Testing Fundamentals",
    definition: "Testing of individual software components in isolation from the rest of the system. Fast, cheap, and precise — unit tests verify logic at the function or class level. Typically written and run by developers using frameworks like JUnit, pytest, or Jest.",
    related: ["Integration Testing", "Test Pyramid", "TDD"],
  },
  {
    term: "White-Box Testing",
    category: "Testing Fundamentals",
    definition: "A testing approach where the tester has full knowledge of the internal structure, code, and logic of the system. Tests are designed to exercise specific paths, branches, conditions, and code statements. Also called glass-box or structural testing.",
    related: ["Black-Box Testing", "Grey-Box Testing", "Code Coverage"],
  },
  // ── Test Design ────────────────────────────────────────────────────────────
  {
    term: "Decision Table Testing",
    category: "Test Design",
    definition: "A test design technique that models complex business rules as a table of conditions and resulting actions. Each column represents a unique combination of conditions, making it easy to identify missing test cases and ensure all rule combinations are covered.",
    related: ["Equivalence Partitioning", "Boundary Value Analysis"],
  },
  {
    term: "State Transition Testing",
    category: "Test Design",
    definition: "A test design technique used when a system changes behaviour based on its current state and an event. Tests are designed to cover all valid state transitions, invalid transitions, and boundary states in the state machine.",
    related: ["Decision Table Testing", "Test Design"],
  },
  {
    term: "Pairwise Testing",
    category: "Test Design",
    definition: "A combinatorial test design technique that ensures every pair of input parameters is covered by at least one test case. Reduces the exponential explosion of exhaustive combination testing while still catching most defects caused by parameter interactions.",
    related: ["Equivalence Partitioning", "Boundary Value Analysis"],
  },
  // ── Automation ────────────────────────────────────────────────────────────
  {
    term: "Data-Driven Testing",
    acronym: "DDT",
    category: "Automation",
    definition: "An automation approach where test logic is separated from test data. A single test script is executed multiple times with different input/expected-output combinations sourced from CSV files, JSON, databases, or spreadsheets. Reduces code duplication and increases coverage.",
    related: ["Parameterisation", "Test Data", "Keyword-Driven Testing"],
  },
  {
    term: "Fixtures",
    category: "Automation",
    definition: "Setup and teardown mechanisms in test frameworks that establish a known, consistent state before tests run and clean up afterwards. In Playwright and pytest, fixtures are reusable, composable, and scope-controlled (function, module, session).",
    related: ["Test Isolation", "Setup/Teardown", "Page Object Model"],
  },
  {
    term: "Keyword-Driven Testing",
    category: "Automation",
    definition: "An automation approach where test cases are written using high-level keywords that map to reusable action methods. Non-technical stakeholders can contribute test scenarios using keywords like 'Login', 'AddToCart', 'VerifyTotal' without writing code.",
    related: ["Data-Driven Testing", "Robot Framework", "BDD"],
  },
  {
    term: "Page Object Model",
    acronym: "POM",
    category: "Automation",
    definition: "A design pattern for UI automation that creates a class for each page or component of the application. The class encapsulates locators and interactions, exposing methods that represent user actions. Tests call POM methods, making tests readable and centralising selector maintenance.",
    related: ["Screenplay Pattern", "Fixtures", "Selector Strategy"],
  },
  {
    term: "Parallel Execution",
    category: "Automation",
    definition: "Running multiple tests simultaneously across workers, browsers, or machines to reduce total test suite duration. Requires tests to be fully isolated with no shared state. Tools like Playwright, JUnit 5, pytest-xdist, and Selenium Grid support parallel execution.",
    related: ["Test Isolation", "Sharding", "CI/CD"],
  },
  {
    term: "Screenplay Pattern",
    category: "Automation",
    definition: "An advanced test automation pattern built on SOLID principles where actors perform tasks using abilities. More expressive than POM for complex multi-actor workflows. Popular in Serenity BDD and growing in Playwright ecosystems.",
    related: ["Page Object Model", "SOLID Principles"],
  },
  {
    term: "Selector Strategy",
    category: "Automation",
    definition: "The approach used to locate UI elements in automation. Preference order: accessible roles and labels > test IDs > CSS selectors > XPath. Avoiding brittle selectors (positional XPath, auto-generated classes) makes tests maintainable.",
    related: ["Page Object Model", "Locator", "Flaky Test"],
  },
  {
    term: "Sharding",
    category: "Automation",
    definition: "Dividing a test suite into shards (subsets) that run in parallel across multiple CI workers. Reduces total pipeline time proportionally to the number of shards. Playwright's --shard flag and pytest-split support this natively.",
    related: ["Parallel Execution", "CI/CD", "Test Suite"],
  },
  {
    term: "TDD",
    acronym: "TDD",
    category: "Automation",
    definition: "Test-Driven Development. A development practice where tests are written before the production code they test. The cycle is Red (write a failing test) → Green (write minimal code to pass) → Refactor. TDD improves design, documentation, and test coverage.",
    related: ["BDD", "Unit Testing", "Refactoring"],
  },
  {
    term: "Test Quarantine",
    category: "Automation",
    definition: "The practice of isolating flaky or unreliable tests from the main suite so they no longer block CI while the underlying issue is investigated and fixed. Quarantine prevents flaky tests from eroding team confidence without permanently disabling coverage.",
    related: ["Flaky Test", "CI/CD", "Test Suite"],
  },
  // ── API Testing ────────────────────────────────────────────────────────────
  {
    term: "API Testing",
    category: "API Testing",
    definition: "Testing that validates the functionality, reliability, performance, and security of application programming interfaces. Covers HTTP status codes, request/response structure, authentication, error handling, latency, and contract adherence — without using a UI.",
    related: ["REST", "GraphQL", "Contract Testing", "Schema Validation"],
  },
  {
    term: "BDD",
    acronym: "BDD",
    category: "Automation",
    definition: "Behaviour-Driven Development. An agile practice that extends TDD by writing tests in a business-readable language (Given/When/Then). Bridges communication between developers, testers, and stakeholders. Tools: Cucumber, SpecFlow, Behave.",
    related: ["TDD", "Gherkin", "Cucumber"],
  },
  {
    term: "Contract Testing",
    category: "API Testing",
    definition: "Testing that ensures a consumer and provider agree on the interface contract between them. Consumer-driven contract testing (via Pact) generates contracts from consumer tests and verifies the provider can satisfy them — preventing integration failures without full E2E tests.",
    related: ["API Testing", "Schema Validation", "Integration Testing", "Pact"],
  },
  {
    term: "GraphQL Testing",
    category: "API Testing",
    definition: "Testing GraphQL APIs for query correctness, schema compliance, resolver logic, error handling, and performance. Unique challenges include introspection security, N+1 query problems, variable validation, and deeply nested response structures.",
    related: ["API Testing", "Schema Validation", "REST"],
  },
  {
    term: "Idempotency",
    category: "API Testing",
    definition: "The property of an HTTP operation where making the same request multiple times produces the same result as making it once. GET, PUT, and DELETE are idempotent. POST is generally not. Testing for idempotency verifies safe retry behaviour.",
    related: ["REST", "API Testing", "HTTP Methods"],
  },
  {
    term: "Mocking",
    category: "API Testing",
    definition: "Replacing a real dependency (service, database, API) with a controlled substitute that returns predefined responses. Mocks enable testing in isolation without real infrastructure. Over-mocking risks test/production divergence — prefer integration tests where possible.",
    related: ["Service Virtualisation", "Stubbing", "Contract Testing"],
  },
  {
    term: "REST",
    acronym: "REST",
    category: "API Testing",
    definition: "Representational State Transfer. An architectural style for distributed systems using stateless HTTP operations (GET, POST, PUT, PATCH, DELETE) on resource URLs. Responses typically use JSON or XML. RESTful API testing validates status codes, headers, body schemas, and error responses.",
    related: ["API Testing", "HTTP Methods", "GraphQL"],
  },
  {
    term: "Schema Validation",
    category: "API Testing",
    definition: "Verifying that an API response conforms to a defined contract or schema (JSON Schema, OpenAPI/Swagger, Avro). Catches breaking changes in response structure before they reach consumers. Can be automated as part of CI using tools like Ajv, Spectral, or Pact.",
    related: ["Contract Testing", "API Testing", "OpenAPI"],
  },
  {
    term: "Service Virtualisation",
    category: "API Testing",
    definition: "Simulating the behaviour of dependent services that are unavailable, unreliable, or costly to use in test environments. More sophisticated than mocking — virtual services can be stateful, record/replay real traffic, and simulate latency or failures.",
    related: ["Mocking", "API Testing", "Test Environment"],
  },
  // ── Performance Testing ────────────────────────────────────────────────────
  {
    term: "Load Testing",
    category: "Performance Testing",
    definition: "Performance testing that applies the expected production load to a system to measure behaviour under normal and peak conditions. Metrics collected include throughput, response time, error rate, and resource utilisation (CPU, memory, I/O).",
    related: ["Stress Testing", "Soak Testing", "Performance Testing", "SLA"],
  },
  {
    term: "Performance Testing",
    category: "Performance Testing",
    definition: "Testing that evaluates how a system behaves under a given workload. Umbrella term covering load, stress, soak, spike, and volume testing. Goal is to identify bottlenecks, validate SLAs, and ensure reliability under production conditions.",
    related: ["Load Testing", "Stress Testing", "k6", "JMeter"],
  },
  {
    term: "SLA",
    acronym: "SLA",
    category: "Performance Testing",
    definition: "Service Level Agreement. A formal commitment defining expected performance characteristics — typically response time thresholds (e.g., p95 < 500ms) and availability (e.g., 99.9% uptime). Performance tests validate that the system meets its SLA under load.",
    related: ["Performance Testing", "Load Testing", "Monitoring"],
  },
  {
    term: "Soak Testing",
    category: "Performance Testing",
    definition: "Performance testing that applies a sustained load over a long period (hours to days) to detect slow memory leaks, connection pool exhaustion, and degradation over time. Also called endurance testing.",
    related: ["Load Testing", "Stress Testing"],
  },
  {
    term: "Spike Testing",
    category: "Performance Testing",
    definition: "Performance testing that applies a sudden, extreme increase in load to evaluate how quickly the system scales and recovers. Tests auto-scaling, circuit breakers, and graceful degradation under unexpected traffic surges.",
    related: ["Load Testing", "Stress Testing"],
  },
  {
    term: "Stress Testing",
    category: "Performance Testing",
    definition: "Performance testing that pushes the system beyond its specified capacity to find its breaking point and observe how it fails. Goal is to understand failure modes, not just confirm SLA compliance — informing capacity planning and resilience design.",
    related: ["Load Testing", "Soak Testing", "Performance Testing"],
  },
  // ── Mobile Testing ────────────────────────────────────────────────────────
  {
    term: "Appium",
    category: "Tools & Frameworks",
    definition: "An open-source, cross-platform mobile automation framework that uses the WebDriver protocol to automate native, hybrid, and mobile web apps on iOS and Android. Tests are written in any language; Appium communicates with apps via platform-specific drivers (XCUITest, UIAutomator2).",
    related: ["XCUITest", "UIAutomator2", "Mobile Testing"],
  },
  {
    term: "Device Farm",
    category: "Mobile Testing",
    definition: "A cloud-based service providing access to real physical devices for mobile testing at scale. Examples: AWS Device Farm, BrowserStack, Sauce Labs. Enables testing across diverse OS versions and hardware configurations without maintaining physical inventory.",
    related: ["Appium", "Emulator", "Simulator"],
  },
  {
    term: "Emulator",
    category: "Mobile Testing",
    definition: "A software that mimics an Android device on a desktop computer, simulating hardware and OS. Faster to provision than physical devices but may not replicate all hardware behaviours (sensors, camera, NFC). Used for development and early testing.",
    related: ["Simulator", "Device Farm", "Android Testing"],
  },
  {
    term: "Simulator",
    category: "Mobile Testing",
    definition: "An iOS tool (part of Xcode) that simulates an Apple device's environment on macOS, running the same compiled code as a real device. Unlike emulators, simulators do not emulate hardware — some behaviours differ from physical devices.",
    related: ["Emulator", "XCUITest", "iOS Testing"],
  },
  {
    term: "XCUITest",
    category: "Mobile Testing",
    definition: "Apple's native UI testing framework for iOS and macOS, built into Xcode. Tests are written in Swift or Objective-C and run directly on device or simulator. Provides the most accurate simulation of user interaction for iOS apps. Used as the backend driver for Appium on iOS.",
    related: ["Appium", "Simulator", "iOS Testing"],
  },
  // ── CI/CD & DevOps ────────────────────────────────────────────────────────
  {
    term: "CI/CD",
    acronym: "CI/CD",
    category: "CI/CD & DevOps",
    definition: "Continuous Integration / Continuous Delivery (or Deployment). CI automates building and testing code on every commit. CD automates releasing verified builds to staging or production. Together they shorten feedback loops, reduce integration risk, and enable frequent safe deployments.",
    related: ["Pipeline", "GitHub Actions", "Jenkins", "Test Quarantine"],
  },
  {
    term: "Continuous Integration",
    acronym: "CI",
    category: "CI/CD & DevOps",
    definition: "The practice of frequently merging developer code into a shared branch, triggering automated builds and tests on every commit. CI catches integration defects early and prevents long merge conflicts. The pipeline should complete in under 10–15 minutes.",
    related: ["CI/CD", "Pipeline", "Regression Testing"],
  },
  {
    term: "Docker",
    category: "CI/CD & DevOps",
    definition: "A containerisation platform that packages applications and their dependencies into lightweight, portable containers. In testing, Docker enables reproducible test environments, database containers for integration tests, and consistent CI execution regardless of the host machine.",
    related: ["CI/CD", "Test Environment", "Service Virtualisation"],
  },
  {
    term: "Pipeline",
    category: "CI/CD & DevOps",
    definition: "An automated sequence of steps (stages) that code goes through from commit to deployment — typically: lint → build → unit test → integration test → E2E test → deploy. Pipeline design determines test feedback speed and release confidence.",
    related: ["CI/CD", "Sharding", "Deployment"],
  },
  {
    term: "Shift-Left Testing",
    category: "CI/CD & DevOps",
    definition: "Moving testing activities earlier in the development lifecycle — writing tests before or alongside code, reviewing requirements for testability, and running fast tests on every commit. Catches defects when they are cheapest to fix and shortens feedback loops.",
    related: ["TDD", "BDD", "CI/CD", "Test Pyramid"],
  },
  // ── Agile & Process ────────────────────────────────────────────────────────
  {
    term: "Acceptance Criteria",
    category: "Agile & Process",
    definition: "A set of conditions that a user story or feature must satisfy for the product owner to accept it as complete. Well-written acceptance criteria are testable, unambiguous, and agreed upon by the whole team before development starts.",
    related: ["UAT", "BDD", "Definition of Done"],
  },
  {
    term: "Definition of Done",
    acronym: "DoD",
    category: "Agile & Process",
    definition: "A shared agreement on the criteria a user story must meet to be considered complete — typically including code review, unit tests passing, E2E tests passing, documentation updated, and no open critical bugs. The DoD ensures consistent quality across the team.",
    related: ["Acceptance Criteria", "Sprint", "Quality Gate"],
  },
  {
    term: "Quality Gate",
    category: "Agile & Process",
    definition: "A set of conditions that must be satisfied before work can progress to the next stage — e.g., code coverage > 80%, no critical vulnerabilities, all tests passing. Quality gates are enforced in CI pipelines and review processes.",
    related: ["Definition of Done", "CI/CD", "Test Coverage"],
  },
  {
    term: "Sprint",
    category: "Agile & Process",
    definition: "A fixed-length iteration in Scrum (typically 1–2 weeks) during which the team delivers a potentially shippable product increment. Testers participate in sprint planning, daily standups, exploratory testing, and sprint review.",
    related: ["Scrum", "Acceptance Criteria", "Definition of Done"],
  },
  {
    term: "Three Amigos",
    category: "Agile & Process",
    definition: "A collaborative requirements refinement session involving a business analyst (what), developer (how), and tester (what could go wrong). The goal is to align understanding of a user story before development starts, reducing rework and ambiguity.",
    related: ["BDD", "Acceptance Criteria", "Sprint"],
  },
  // ── Tools & Frameworks ────────────────────────────────────────────────────
  {
    term: "Cypress",
    category: "Tools & Frameworks",
    definition: "A JavaScript E2E testing framework designed for web applications. Runs in the same process as the browser, enabling real-time reloads, automatic waiting, and built-in time-travel debugging. Best suited for single-domain web apps; has limitations with multi-origin and native file dialogs.",
    related: ["Playwright", "Selenium WebDriver", "End-to-End Testing"],
  },
  {
    term: "Cucumber",
    category: "Tools & Frameworks",
    definition: "A BDD tool that executes feature files written in Gherkin (Given/When/Then). Step definitions map Gherkin steps to automation code. Bridges communication between technical and non-technical team members by using business-readable test specifications.",
    related: ["BDD", "Gherkin", "Keyword-Driven Testing"],
  },
  {
    term: "Gherkin",
    category: "Tools & Frameworks",
    definition: "A plain-language syntax used to write BDD scenarios in Cucumber and SpecFlow. Uses keywords: Feature, Scenario, Given, When, Then, And, But, Background, Scenario Outline, Examples. Designed to be readable by non-programmers.",
    related: ["BDD", "Cucumber", "Acceptance Criteria"],
  },
  {
    term: "Jenkins",
    category: "Tools & Frameworks",
    definition: "An open-source automation server used to build CI/CD pipelines. Highly extensible via plugins. Common in enterprises for orchestrating test runs, deployments, and build notifications. Typically configured via Jenkinsfile (declarative or scripted pipeline).",
    related: ["CI/CD", "GitHub Actions", "Pipeline"],
  },
  {
    term: "JMeter",
    category: "Tools & Frameworks",
    definition: "An Apache open-source load testing tool written in Java. Used for performance, load, and stress testing of web applications, APIs, and databases. Supports recording, parameterisation, listeners for reporting, and distributed testing across multiple nodes.",
    related: ["k6", "Performance Testing", "Load Testing"],
  },
  {
    term: "k6",
    category: "Tools & Frameworks",
    definition: "A modern, developer-friendly open-source load testing tool from Grafana Labs. Scripts are written in JavaScript. Outputs metrics like VUs, RPS, p95 response time, and error rate. Cloud execution, Prometheus integration, and CI-native design make it popular in modern stacks.",
    related: ["JMeter", "Performance Testing", "Load Testing"],
  },
  {
    term: "Playwright",
    category: "Tools & Frameworks",
    definition: "A Microsoft open-source E2E testing framework supporting Chromium, Firefox, and WebKit. Written in TypeScript/JavaScript (also Python, Java, .NET). Features: auto-waiting, browser contexts for parallelism, network interception, tracing, and a powerful built-in test runner.",
    related: ["Cypress", "Selenium WebDriver", "Page Object Model"],
  },
  {
    term: "Postman",
    category: "Tools & Frameworks",
    definition: "An API development and testing platform. Features: request building, environment variables, collection runner for automation, pre/post request scripting in JavaScript, schema validation, and mock servers. Newman is Postman's CLI runner for CI integration.",
    related: ["API Testing", "REST", "Newman"],
  },
  {
    term: "RestAssured",
    category: "Tools & Frameworks",
    definition: "A Java DSL library for testing REST APIs. Provides a fluent interface for building HTTP requests, asserting responses, and validating JSON/XML bodies using GPath/JsonPath. Integrates with JUnit and TestNG for CI reporting.",
    related: ["API Testing", "Java", "TestNG"],
  },
  {
    term: "Selenium WebDriver",
    category: "Tools & Frameworks",
    definition: "The industry-standard open-source browser automation library. Provides a WebDriver API to control browsers programmatically across languages (Java, Python, C#, JS). The W3C WebDriver standard it defines is the foundation for Appium and other tools.",
    related: ["Playwright", "Cypress", "Page Object Model"],
  },
  {
    term: "TestNG",
    category: "Tools & Frameworks",
    definition: "A Java testing framework inspired by JUnit but with additional features: test groups, parallel execution, data providers, listeners, and dependency injection. Widely used with Selenium in enterprise Java stacks. Configuration via XML or annotations.",
    related: ["JUnit", "RestAssured", "Data-Driven Testing"],
  },
  // ── AI & ML Testing ────────────────────────────────────────────────────────
  {
    term: "Evaluation Harness",
    category: "AI & ML Testing",
    definition: "A testing framework for systematically evaluating the outputs of AI/ML models against labelled datasets or expected behaviours. Measures accuracy, precision, recall, hallucination rate, and task-specific metrics. Used to detect model regressions after retraining.",
    related: ["Hallucination Testing", "AI Testing", "Model Evaluation"],
  },
  {
    term: "Hallucination Testing",
    category: "AI & ML Testing",
    definition: "Testing AI language models for responses that are factually incorrect, fabricated, or not grounded in provided context. Techniques include adversarial prompts, factual consistency checks, and RAG-specific retrieval accuracy metrics.",
    related: ["Evaluation Harness", "Prompt Testing", "AI Testing"],
  },
  {
    term: "Prompt Testing",
    category: "AI & ML Testing",
    definition: "Systematic testing of LLM prompts for correctness, consistency, safety, and robustness. Covers: correct output format, refusal of harmful requests, handling of adversarial inputs, and regression testing when prompts or models change.",
    related: ["Hallucination Testing", "AI Testing", "Evaluation Harness"],
  },
];
