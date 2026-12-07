# Playwright Interview Questions: From Core Concepts to Framework Design

> A senior-level interview-prep lesson for explaining Playwright clearly, designing production automation frameworks, and answering real-world SDET interview questions with architectural depth.

## Metadata

| Field | Value |
|---|---|
| Type | Interview-preparation lesson / senior SDET automation guide |
| Languages | TypeScript/JavaScript first; Python, Java, and .NET mentioned where useful |
| Prerequisites | Web automation basics, DOM fundamentals, async programming, CI/CD basics, test strategy fundamentals |
| Time | 6–8 hours of study, practice, and mock interview review |
| Question Count | 120 Playwright interview Q&A entries |

## Learning Objectives

By the end of this lesson, you should be able to:

↳ Explain Playwright’s browser automation model, including browser, context, page, locator, and test runner concepts.  
↳ Compare Playwright and Selenium objectively without making shallow tool-war claims.  
↳ Write concise TypeScript examples using modern Playwright Test syntax.  
↳ Design maintainable Playwright frameworks with fixtures, page objects, API setup, reporting, authentication reuse, and CI/CD execution.  
↳ Discuss synchronization, flakiness, tracing, retries, sharding, and parallelization like a senior SDET.  
↳ Answer system-design style interview questions about large-scale enterprise automation platforms.

## The Problem

Many candidates can write a basic Playwright script, but senior interviews test deeper judgment:

↳ Can you explain why Playwright reduces certain flake patterns?  
↳ Can you design isolation with browser contexts instead of relying on global browser state?  
↳ Can you balance UI tests, API tests, mocks, visual checks, and contract-style validation?  
↳ Can you build a CI-friendly framework that scales across teams and browsers?  
↳ Can you diagnose failure artifacts quickly using traces, videos, screenshots, and logs?  
↳ Can you choose locators, fixtures, authentication strategy, and reporting structure intentionally?

The goal is not to memorize Playwright APIs. The goal is to explain production automation decisions under real interview pressure.

## The Concept

| Step | What to say | Why it matters |
|------|-------------|----------------|
| Define | “Playwright is a modern browser automation and test framework that drives Chromium, Firefox, and WebKit with strong isolation, auto-waiting, locators, tracing, and integrated test execution.” | Shows that you understand the tool beyond syntax. |
| Apply | “I use Playwright Test with fixtures, projects, storage state, APIRequestContext, traces, and CI sharding to build reliable end-to-end and integration-level tests.” | Connects concepts to production usage. |
| Trade off | “Playwright is excellent for modern browser apps, but Selenium may still be relevant when an organization depends on existing Grid infrastructure, broader legacy language ecosystems, or long-lived cross-tool investments.” | Avoids simplistic “tool X is better” answers. |
| Verify | “I verify reliability through web-first assertions, deterministic test data, trace analysis, retry quarantine, flake dashboards, and CI metrics.” | Demonstrates senior-level quality ownership. |

## Build It

A practical Playwright framework usually starts small and grows deliberately:

```ts
import { test, expect } from '@playwright/test';

test('user can search products', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: /search/i }).fill('laptop');
  await page.getByRole('button', { name: /search/i }).click();
  await expect(page.getByRole('heading', { name: /laptop results/i })).toBeVisible();
});
```

A senior framework then adds:

↳ `playwright.config.ts` for projects, retries, reporters, trace, video, and base URL.  
↳ Page objects or screen objects for behavior-focused flows.  
↳ Fixtures for test data, authenticated users, API clients, and page models.  
↳ Storage state for fast authentication reuse.  
↳ Network mocking for deterministic edge cases.  
↳ CI sharding and reporting for scale.  
↳ Trace-first debugging for failures.

## Chapter Index

| Chapter | Title | Questions |
|---:|---|---:|
| 1 | Core Playwright Concepts | 18 |
| 2 | Locators and Element Identification | 18 |
| 3 | Playwright Test Runner, Assertions, and Fixtures | 18 |
| 4 | Browser Contexts, Isolation, Authentication, and State | 17 |
| 5 | Auto-Waiting, Synchronization, Debugging, and Trace Viewer | 16 |
| 6 | API Testing, Network Mocking, and Interception | 16 |
| 7 | Framework Design, CI/CD, Parallel Execution, and Interview Scenarios | 17 |
|  | Total | 120 |
## Chapter 1 - Core Playwright Concepts

#### Q001. What is Playwright, and why do teams use it?

Playwright is a browser automation framework and test runner for modern web applications. Teams use it because it supports Chromium, Firefox, and WebKit, provides browser context isolation, has strong auto-waiting, includes web-first assertions, and produces useful debugging artifacts like traces, screenshots, and videos.

A strong interview answer should say Playwright is not just a scripting library. It is a complete test platform for browser automation, API setup, parallel execution, test projects, reporting, and CI execution. The tradeoff is that teams still need disciplined test design; Playwright does not automatically fix poor locators, unstable data, or unclear test ownership.

#### Q002. How would you compare Playwright and Selenium in an interview?

Playwright and Selenium solve similar browser automation problems, but their architectures and developer experience differ. Selenium is based on the WebDriver protocol and has a very broad ecosystem, long enterprise adoption, and strong support across many languages and tools. Playwright uses browser-specific automation channels and offers first-class features like auto-waiting, browser contexts, tracing, and integrated test runner capabilities.

A strong candidate avoids saying “Playwright is always better.” Better phrasing is: “For new modern web test frameworks, I usually prefer Playwright because of isolation, speed, and diagnostics. For legacy suites, Selenium may remain practical when the organization already has Grid, custom tooling, and many years of investment.”

#### Q003. What browsers does Playwright support?

Playwright supports Chromium, Firefox, and WebKit. That matters because it allows teams to test Chrome-like browsers, Firefox behavior, and Safari-like behavior without relying only on one rendering engine.

In interviews, explain that cross-browser support is valuable but not free. Running every test on every browser can increase CI time and noise. A practical approach is to run smoke and critical flows across all major engines, while running the full regression suite on the primary supported browser unless risk requires broader coverage.

#### Q004. What is the difference between Playwright as a library and Playwright Test?

The Playwright library provides browser automation APIs such as launching browsers, creating contexts, opening pages, and interacting with elements. Playwright Test is the test runner that adds `test`, `expect`, fixtures, parallel execution, retries, reporters, projects, trace/video integration, and configuration.

A strong answer says: “For production automation, I usually use Playwright Test unless I have a special scripting use case.” The library alone is useful for crawlers, synthetic monitoring scripts, or custom automation, but the test runner provides the structure needed for maintainable test suites.

#### Q005. What are the main Playwright objects: browser, context, and page?

`browser` represents the running browser process. `context` represents an isolated browser profile, similar to a clean incognito session. `page` represents a single tab or window inside a context.

```ts
test('browser context example', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('/');
  await context.close();
});
```

In an interview, emphasize that context isolation is one of Playwright’s strongest design primitives. You should not rely on shared cookies, local storage, or global browser state across tests unless intentionally configured.

#### Q006. What is headless execution, and when would you use headed mode?

Headless execution runs the browser without a visible UI. It is common in CI because it is faster and easier to run on build agents. Headed mode opens a visible browser and is useful for debugging, demoing, reproducing failures, and using Playwright Inspector.

The senior-level nuance is that a test should not pass only in headed mode or only in headless mode. If that happens, investigate timing, viewport, focus behavior, animations, GPU/rendering differences, or environment configuration rather than masking the problem.

#### Q007. How does Playwright interact with browsers at a high level?

Playwright controls browsers through automation protocols and browser-specific drivers rather than relying only on DOM-level scripting. It can create isolated contexts, intercept network calls, handle downloads, emulate devices, manage permissions, and collect traces.

In an interview, say that Playwright tests should be designed from the user’s perspective where possible, but the framework also gives lower-level control when needed. The tradeoff is knowing when to use user-like interactions versus when to use API setup, mocks, or direct state preparation for speed and determinism.

#### Q008. Why is Playwright popular for modern single-page applications?

Modern SPAs often have dynamic rendering, async API calls, client-side routing, and complex UI state. Playwright helps because locators and assertions can wait for conditions, and the test runner provides trace artifacts that show DOM snapshots, network activity, and action timelines.

A strong candidate should still mention boundaries. Playwright can reduce synchronization pain, but it cannot compensate for missing test IDs, unstable accessibility labels, nondeterministic data, or overly broad UI test coverage. The best suites combine UI tests with API and component-level checks.

#### Q009. What languages can you use with Playwright?

Playwright has strong TypeScript and JavaScript support, and also supports Python, Java, and .NET. TypeScript/JavaScript usually receives the most examples, community patterns, and tightest integration with Playwright Test.

In interviews, say you prefer TypeScript for a greenfield Playwright framework when the team is comfortable with Node.js because typings improve maintainability and code review quality. Python, Java, and .NET are good choices when they align better with the organization’s backend stack or tester skill set.

#### Q010. What is a Playwright project in configuration?

A project is a named test configuration that can run the same tests under different browsers, devices, locales, permissions, base URLs, or storage states.

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'webkit-mobile', use: { ...devices['iPhone 13'] } }
  ]
});
```

A strong interview answer says projects are how you scale test coverage without duplicating tests. The tradeoff is runtime: not every test needs every project.

#### Q011. What is `baseURL`, and why is it useful?

`baseURL` lets tests navigate with relative paths instead of hardcoded full URLs. This makes the suite portable across local, staging, preview, and production-like environments.

```ts
export default defineConfig({
  use: { baseURL: process.env.BASE_URL || 'https://staging.example.com' }
});
```

In an interview, explain that environment configuration should be externalized. A senior framework avoids editing test files to switch environments. It also validates that tests do not accidentally hit production with destructive data.

#### Q012. What does “browser automation architecture” mean in Playwright interviews?

It means explaining how tests are organized and executed across browsers, contexts, pages, workers, fixtures, test data, and CI agents. It also includes how artifacts are collected, how authentication is reused, how parallelism is controlled, and how failures are diagnosed.

A strong candidate should describe the full lifecycle: setup data through API, launch isolated context, execute user-like actions through locators, assert user-visible outcomes, collect trace on failure, publish reports, and track flake metrics.

#### Q013. What are common use cases for Playwright beyond UI testing?

Playwright can support end-to-end testing, API testing, authentication setup, synthetic monitoring, visual regression checks, mobile emulation, accessibility-oriented locator validation, network mocking, and debugging user flows.

A senior answer should not overuse Playwright for everything. Unit tests, component tests, contract tests, and backend integration tests may be faster and cheaper for many defects. Use Playwright where browser behavior, integration risk, or user workflow confidence matters.

#### Q014. How do you explain Playwright’s speed advantage without exaggerating?

Playwright can be fast because it has efficient browser control, isolated contexts, auto-waiting, parallel execution, and API-assisted setup. However, speed depends on app performance, test data strategy, CI machines, browser projects, network dependencies, and suite design.

A strong candidate says: “Playwright gives us good primitives, but I measure actual runtime, split critical and extended suites, avoid unnecessary UI setup, and use sharding only after tests are deterministic.” This shows engineering judgment instead of marketing language.

#### Q015. What is the role of async/await in Playwright TypeScript tests?

Most Playwright actions return promises because browser automation is asynchronous. `await` ensures that navigation, interactions, and assertions are completed before the test proceeds.

```ts
await page.goto('/login');
await page.getByLabel('Email').fill('user@example.com');
await expect(page.getByRole('button', { name: 'Sign in' })).toBeEnabled();
```

A common interview mistake is forgetting `await`, especially with assertions. Senior candidates mention linting, code review, and TypeScript practices to catch async errors early.

#### Q016. How should you decide which tests belong in Playwright?

Use Playwright for tests where browser behavior matters: critical user journeys, cross-browser risk, routing, authentication, checkout, accessibility-visible flows, downloads/uploads, and integration between frontend and backend services.

Do not push every validation into Playwright. Field-level business rules may belong in unit or API tests. A strong interview answer should reference the test pyramid or test trophy and explain that Playwright is powerful but expensive compared with lower-level tests.

#### Q017. What is a good first Playwright test to show in an interview?

Show a user-centered flow with role-based locators and web-first assertions.

```ts
import { test, expect } from '@playwright/test';

test('user can sign in', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Email').fill('qa@example.com');
  await page.getByLabel('Password').fill('secret');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await expect(page.getByRole('heading', { name: /dashboard/i })).toBeVisible();
});
```

Explain why this is strong: user-like selectors, no hard waits, visible outcome assertion, and minimal implementation coupling.

#### Q018. What should you say when asked why a company should migrate from Selenium to Playwright?

Say migration should be risk-based, not hype-based. Playwright may reduce flakiness, improve debugging, simplify parallel execution, and modernize test architecture. But migration has costs: retraining, rewriting utilities, changing CI, rethinking page objects, and validating cross-browser parity.

A strong answer proposes a pilot: choose 10–20 high-value flaky flows, build a Playwright reference framework, measure stability and runtime, then migrate incrementally while leaving stable Selenium tests alone until there is a business reason to replace them.
## Chapter 2 - Locators and Element Identification

#### Q019. What are Playwright locators?

Locators are Playwright’s primary way to find and interact with elements. They are lazy, retry-aware, and designed to work with auto-waiting and web-first assertions. Instead of resolving an element once and risking stale references, a locator re-evaluates as needed.

A strong interview answer says locators are a reliability feature, not just a selector syntax. Good locators reduce flake, improve readability, and encourage tests that model how users perceive the UI.

#### Q020. Why are role-based locators recommended?

Role-based locators use the accessibility tree, such as buttons, links, headings, checkboxes, and textboxes. They encourage accessible markup and make tests closer to how users and assistive technologies understand the page.

```ts
await page.getByRole('button', { name: 'Submit order' }).click();
await expect(page.getByRole('heading', { name: 'Order confirmed' })).toBeVisible();
```

In an interview, say role locators are excellent for stable, user-facing controls. The tradeoff is that they require meaningful accessible names. If the app has poor accessibility, you may need test IDs while also raising accessibility defects.

#### Q021. When should you use `getByTestId`?

Use `getByTestId` when user-facing locators are unstable, ambiguous, localized, or not semantically exposed. Test IDs are useful for complex components, repeated controls, icon-only buttons, and enterprise applications with dynamic content.

```ts
await page.getByTestId('invoice-status-filter').click();
```

A senior answer says test IDs are not a failure; they are a contract between development and automation. The tradeoff is that they must be governed with naming conventions and should not encode fragile layout or implementation details.

#### Q022. What is the tradeoff between CSS selectors and Playwright locators?

CSS selectors are powerful and familiar, but they can couple tests to implementation details such as classes, DOM hierarchy, and styling frameworks. Playwright’s semantic locators like `getByRole`, `getByLabel`, and `getByText` are usually more readable and user-focused.

A strong candidate says CSS is still useful for low-level selection, legacy pages, and cases where no accessible selector exists. The key is to avoid fragile selectors like long descendant chains or generated class names.

#### Q023. When would you use XPath in Playwright?

XPath can be useful for legacy applications, XML-like structures, or unusual DOM relationships that are difficult to express otherwise. However, XPath is often less readable, more brittle, and less aligned with user behavior than role or label-based locators.

A good interview answer says: “I do not ban XPath, but I treat it as a last resort. I prefer role, label, text, placeholder, alt text, title, or test ID locators first.” This shows practical judgment rather than dogma.

#### Q024. How do you handle multiple matching elements?

Use locator filtering, accessible names, `has`, `hasText`, `nth`, or parent-child scoping. Avoid relying on arbitrary indexes unless the order itself is part of the requirement.

```ts
const row = page.getByRole('row', { name: /john@example.com/i });
await row.getByRole('button', { name: 'Edit' }).click();
```

In interviews, explain that strict locator behavior is useful because it exposes ambiguity. If multiple elements match unexpectedly, improve the locator instead of suppressing the issue.

#### Q025. What does locator strictness mean?

Many Playwright locator actions expect a single target element. If a locator matches multiple elements, Playwright may throw a strictness error. This prevents accidental clicks on the wrong element.

A strong candidate says strictness is a feature. It forces the test author to encode intent clearly. The tradeoff is that new Playwright users sometimes find it frustrating, but in mature suites it prevents silent false positives.

#### Q026. How do you test dynamic lists or tables?

Scope the interaction to a meaningful row or card, then act inside that scope.

```ts
const product = page.getByRole('article').filter({ hasText: 'MacBook Pro' });
await product.getByRole('button', { name: 'Add to cart' }).click();
await expect(page.getByText('MacBook Pro added')).toBeVisible();
```

A senior answer mentions test data control. If the list comes from unstable production data, use API setup, seeded fixtures, or mocked responses to make the test deterministic.

#### Q027. How do you locate elements inside a form?

Prefer labels, roles, placeholders when appropriate, and scoped form locators.

```ts
const form = page.getByRole('form', { name: /billing/i });
await form.getByLabel('First name').fill('Lamhot');
await form.getByLabel('ZIP code').fill('78701');
```

If the form lacks accessible labels, that is both an automation problem and a product accessibility issue. A strong candidate points this out professionally and suggests adding labels or stable test IDs.

#### Q028. How do you handle localized text in locators?

Avoid hardcoding text that changes across locales unless the test is specifically validating localization. Use test IDs, roles with stable names where possible, or a locale-aware translation map.

A strong answer says localization should be a test design decision. For English-only smoke tests, text locators may be fine. For multi-locale suites, test data and expected strings should come from resource files or translation fixtures so tests remain maintainable.

#### Q029. What are chained locators, and why are they useful?

Chained locators scope a search to a smaller part of the page, improving readability and reducing ambiguity.

```ts
const cart = page.getByTestId('cart-panel');
await expect(cart.getByText('Total')).toBeVisible();
await cart.getByRole('button', { name: 'Checkout' }).click();
```

A strong interview answer says scoping is especially important in dashboards, tables, repeated cards, modals, and side panels where similar buttons appear multiple times.

#### Q030. How do you locate elements in a modal dialog?

Scope to the dialog role first, then interact within it.

```ts
const dialog = page.getByRole('dialog', { name: /delete user/i });
await expect(dialog).toBeVisible();
await dialog.getByRole('button', { name: 'Confirm' }).click();
```

This is stronger than clicking the first “Confirm” button on the page. In interviews, emphasize that modals commonly create duplicate text and hidden elements, so scoping prevents false actions.

#### Q031. How do you handle hidden elements?

Do not interact with hidden elements unless the test is specifically verifying hidden state. Playwright’s actionability checks generally require elements to be visible and actionable before clicking or typing.

A senior candidate distinguishes between asserting hidden state and bypassing UI behavior. Use `toBeHidden()` or `not.toBeVisible()` for state validation. Avoid forcing clicks on hidden elements because that can create unrealistic tests and hide real UX defects.

#### Q032. What is the difference between `locator.textContent()` and `expect(locator).toHaveText()`?

`locator.textContent()` reads the current DOM text immediately after the locator resolves. `expect(locator).toHaveText()` is a web-first assertion that retries until the expected text appears or times out.

```ts
await expect(page.getByTestId('status')).toHaveText('Completed');
```

In an interview, prefer web-first assertions for dynamic UI. Use direct reads only when you intentionally need the current value and have already synchronized the state.

#### Q033. How do you select dropdown values in Playwright?

For native `<select>` elements, use `selectOption`. For custom dropdowns, use user-like clicks and role-based locators.

```ts
await page.getByLabel('Country').selectOption('US');

await page.getByRole('combobox', { name: 'Country' }).click();
await page.getByRole('option', { name: 'United States' }).click();
```

A strong answer explains that many modern dropdowns are custom components, so you must test them as users interact with them instead of assuming native select behavior.

#### Q034. How do you handle shadow DOM?

Playwright locators can pierce open shadow DOM in many selector scenarios, so standard locators often work without special handling. Closed shadow roots are not accessible in the same way and require product-level testability decisions.

A senior answer says: “For open shadow DOM, I try semantic locators first. For closed components, I discuss test IDs, component-level testing, or public behavior validation instead of hacking internals.”

#### Q035. How do you design locator strategy for an enterprise framework?

Define a locator priority order: role/label/text when user-facing and stable, test IDs for complex or localized UI, CSS for controlled internal cases, XPath only as a last resort. Add naming conventions for test IDs and code review rules for fragile selectors.

A strong candidate also mentions collaboration with frontend engineers. Testability is not only an automation responsibility; developers should expose stable accessibility and test contracts.

#### Q036. What are common locator mistakes in Playwright interviews?

Common mistakes include using long CSS paths, relying heavily on `nth()`, hardcoding volatile text, forcing clicks, ignoring accessibility, and using `page.locator('button').click()` when multiple buttons exist.

A strong candidate says the best locator is stable, readable, intentional, and aligned with the user-visible contract. Interviewers want to hear that you can prevent flaky tests through design, not just debug them after they fail.
## Chapter 3 - Playwright Test Runner, Assertions, and Fixtures

#### Q037. What does Playwright Test provide?

Playwright Test provides a test runner with `test`, `expect`, fixtures, hooks, projects, retries, parallel execution, reporters, traces, screenshots, videos, and configuration. It is the recommended structure for production Playwright test suites in TypeScript/JavaScript.

A strong answer says the runner reduces the need to assemble many separate tools. However, enterprise teams may still integrate Allure, custom dashboards, test management systems, and CI analytics when organizational reporting requires it.

#### Q038. What are web-first assertions?

Web-first assertions are Playwright assertions that automatically retry until the expected UI condition is met or the timeout expires. Examples include `toBeVisible`, `toHaveText`, `toHaveURL`, `toBeEnabled`, and `toHaveCount`.

```ts
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
await expect(page).toHaveURL(/dashboard/);
```

In interviews, say web-first assertions are preferred over manual polling or fixed waits because they align with dynamic browser behavior.

#### Q039. What is the difference between Playwright assertions and generic Jest-style assertions?

Generic assertions check current values immediately. Playwright web assertions wait for expected browser conditions. For UI tests, retry-aware assertions are safer because rendering and network responses are asynchronous.

A strong candidate says: “I use web-first assertions for UI state and generic assertions for plain values like API response fields, calculated data, or transformed objects.” This shows you understand where each assertion type belongs.

#### Q040. What are Playwright fixtures?

Fixtures provide test dependencies such as `page`, `context`, `browser`, `request`, test data, page objects, or authenticated sessions. They help isolate setup and teardown while keeping tests readable.

```ts
const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  }
});
```

A senior answer says fixtures are how you scale a framework without bloated before hooks or hidden global state.

#### Q041. What is the difference between test-scoped and worker-scoped fixtures?

Test-scoped fixtures are created separately for each test. Worker-scoped fixtures are created once per worker process and reused by tests running in that worker.

Use test scope for isolation-sensitive objects like pages, contexts, and per-test data. Use worker scope for expensive setup that can be safely shared, such as a seeded account pool or API client configuration.

A strong interview answer warns that worker-scoped fixtures can introduce hidden coupling if they mutate shared state.

#### Q042. How do hooks work in Playwright Test?

Playwright supports hooks such as `beforeEach`, `afterEach`, `beforeAll`, and `afterAll`. They are useful for setup and cleanup, but should not hide important test behavior.

```ts
test.beforeEach(async ({ page }) => {
  await page.goto('/dashboard');
});
```

A senior candidate says hooks should be simple and predictable. If setup becomes complex, prefer fixtures or explicit helper functions so failures are easier to diagnose.

#### Q043. How do you structure tests using `test.describe`?

`test.describe` groups related tests and can apply local hooks, tags, or configuration. It improves organization but should not become a dumping ground for unrelated scenarios.

```ts
test.describe('Checkout', () => {
  test('guest can complete payment', async ({ page }) => {
    // flow
  });
});
```

A strong answer says grouping should reflect product behavior or feature ownership. This makes reports easier to understand and helps teams identify regression areas quickly.

#### Q044. How do you use `test.step`?

`test.step` creates named steps in reports and traces, making long flows easier to understand.

```ts
await test.step('Add product to cart', async () => {
  await page.getByRole('button', { name: 'Add to cart' }).click();
});
```

A senior-level answer says steps should clarify business actions, not every low-level click. Overusing steps creates noisy reports. Use them for meaningful phases like login, setup, checkout, and verification.

#### Q045. How do you skip or conditionally run tests?

Use `test.skip`, `test.fixme`, annotations, tags, and project-specific configuration. Conditional skipping should be transparent and tracked.

```ts
test.skip(({ browserName }) => browserName === 'webkit', 'Feature not supported in WebKit yet');
```

A strong interview answer warns against permanent skips becoming invisible debt. Skips need owners, reasons, and follow-up tracking, especially in enterprise suites.

#### Q046. What are retries, and how should they be used?

Retries rerun failed tests, usually in CI, to reduce transient failure noise. They are helpful for infrastructure instability but dangerous if they hide real flakiness.

A senior answer says: “I use retries as a safety net, not a quality strategy. Failed first attempts should be visible in reports, and repeated retry passes should feed a flake dashboard or quarantine process.”

#### Q047. What is the HTML reporter?

The HTML reporter produces an interactive local report showing test results, failures, attachments, screenshots, videos, and trace links when configured.

A strong candidate says the HTML report is useful for developers and testers to debug local or CI failures, but large organizations may also need Allure, ReportPortal, custom dashboards, or CI-native test summaries for trend analysis.

#### Q048. How would you integrate Allure with Playwright?

Install the Allure Playwright reporter, configure it in `playwright.config.ts`, and publish the generated report as a CI artifact. Use labels, severity, epic/feature tags, and attachments carefully.

A senior answer explains the tradeoff: Allure improves stakeholder reporting and historical analysis, but it adds dependency management and report generation overhead. Do not add it if the built-in HTML reporter already satisfies the team’s needs.

#### Q049. What should be in `playwright.config.ts`?

It should include base URL, timeout strategy, projects, retries, workers, reporters, trace/video/screenshot settings, test directory, global setup if needed, and environment-specific options.

```ts
export default defineConfig({
  testDir: './tests',
  retries: process.env.CI ? 2 : 0,
  reporter: [['html'], ['list']],
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure'
  }
});
```

A strong candidate says configuration should be centralized but not over-engineered.

#### Q050. What is the difference between `expect(locator).toBeVisible()` and `locator.isVisible()`?

`expect(locator).toBeVisible()` retries until the locator becomes visible or times out. `locator.isVisible()` checks visibility at that moment and returns a boolean.

Use `toBeVisible()` for normal UI assertions. Use `isVisible()` for conditional logic only when you intentionally want a snapshot decision.

A senior answer warns that conditional UI logic can create branching tests that are harder to debug. Prefer deterministic setup when possible.

#### Q051. How do you design assertions for maintainable tests?

Assert meaningful user-visible outcomes, not every implementation detail. Good assertions verify that the system reached the expected state after an action.

Example: after submitting an order, assert confirmation heading, order number format, and persisted API state if needed. Avoid asserting every CSS class or every intermediate spinner unless those are explicit requirements.

A strong interview answer says assertions should catch real regressions without making tests brittle.

#### Q052. What are soft assertions?

Soft assertions allow a test to continue after a failed assertion and report multiple failures at the end. They are useful for audit-style validation where collecting multiple mismatches is more valuable than stopping early.

```ts
await expect.soft(page.getByText('Profile')).toBeVisible();
await expect.soft(page.getByText('Settings')).toBeVisible();
```

A strong candidate says soft assertions should be used selectively. For critical flow gates, fail fast because continuing after a broken prerequisite can create misleading errors.

#### Q053. How do you use tags in Playwright?

Tags help filter tests by category such as smoke, regression, visual, mobile, or feature area.

```ts
test('checkout works @smoke @checkout', async ({ page }) => {
  // test
});
```

A senior answer says tags should support CI strategy, ownership, and selective execution. Too many inconsistent tags become noise, so define a small taxonomy and enforce it in code review.

#### Q054. How should a strong candidate explain fixtures versus page objects?

Fixtures manage lifecycle and dependency injection. Page objects model page or component behavior. They solve different problems and can work together.

A strong answer: “I use fixtures to provide initialized page objects, API clients, users, and test data. I use page objects to encapsulate behavior and locators. I avoid putting assertions everywhere in page objects unless the assertion represents a reusable business expectation.”
## Chapter 4 - Browser Contexts, Isolation, Authentication, and State

#### Q055. What is a browser context?

A browser context is an isolated browser session with its own cookies, local storage, session storage, permissions, viewport, geolocation, and other state. It behaves like a separate incognito profile.

A strong interview answer says browser contexts are central to Playwright reliability. They allow each test to start clean, reduce cascading failures, and support multi-user scenarios without launching multiple full browser processes.

#### Q056. Why is test isolation important?

Isolation prevents one test from polluting another with cookies, storage, server data, or browser state. Without isolation, tests may pass or fail depending on execution order, which is a classic source of flakiness.

A senior candidate distinguishes browser isolation from backend data isolation. Browser contexts solve client-side state, but test data also needs cleanup, unique identifiers, API setup, database reset, or environment-level data management.

**Interview exercise:** Start with a toy application whose server counter for a workspace is 0 and whose browser-local marker is empty. In context A, set a localStorage marker and increment the server counter. Open the same workspace in a fresh context B. What should you observe?

| Observation | localStorage marker | Server counter |
|---|---|---|
| A before action | empty | 0 |
| A after action | marked | 1 |
| B, same workspace | empty | 1 |
| B, different workspace | empty | 0 |

This distinguishes a clean client context from a clean application dataset. Give each test its own application records or namespace as well as its own context; a different browser alone does not resolve the shared-state problem. The same limitation applies when workers use independent persistent browser profiles (see [the browser-fork isolation caveat](https://cloudbrowser.tv/blog/parallel-browsers#isolation-boundaries), a Cloudbrowser engineering note).

#### Q057. What is storage state in Playwright?

Storage state is a saved representation of browser authentication state, typically cookies and local storage. Tests can load it to start already authenticated.

```ts
// setup project
await page.goto('/login');
await page.getByLabel('Email').fill(process.env.USER_EMAIL!);
await page.getByLabel('Password').fill(process.env.USER_PASSWORD!);
await page.getByRole('button', { name: 'Sign in' }).click();
await page.context().storageState({ path: 'playwright/.auth/user.json' });
```

A strong answer says storage state improves speed, but it must be regenerated when tokens expire or auth behavior changes.

#### Q058. How do you reuse authenticated state safely?

Use a setup project or global setup to log in once and save storage state, then configure dependent projects to use that file. Keep secrets in CI secret stores, never in source control.

```ts
use: { storageState: 'playwright/.auth/user.json' }
```

A senior answer mentions role separation. Admin, standard user, and read-only user should have separate storage states. Avoid sharing one powerful account across all tests if it hides authorization bugs.

#### Q059. When should you avoid storage state reuse?

Avoid it when the test specifically validates login, MFA, logout, session expiration, cookie behavior, or authorization transitions. Also avoid stale storage state when backend sessions rotate frequently or when authentication is part of the risk area.

A strong candidate says storage state is an optimization, not a substitute for authentication coverage. Keep a small set of direct login tests and use storage state for the rest of the suite.

#### Q060. How do you test multiple users in the same scenario?

Create separate contexts for each user, optionally with different storage states.

```ts
test('admin approves user request', async ({ browser }) => {
  const userContext = await browser.newContext({ storageState: 'auth/user.json' });
  const adminContext = await browser.newContext({ storageState: 'auth/admin.json' });

  const userPage = await userContext.newPage();
  const adminPage = await adminContext.newPage();

  await userPage.goto('/requests/new');
  await adminPage.goto('/admin/requests');
});
```

A senior answer says this is better than logging in and out within one page because it preserves realistic concurrent sessions.

#### Q061. How do you handle multi-tab or popup testing?

Use event waiting before triggering the action that opens the new page.

```ts
const [popup] = await Promise.all([
  page.waitForEvent('popup'),
  page.getByRole('link', { name: 'Open invoice' }).click()
]);
await expect(popup).toHaveURL(/invoice/);
```

A strong candidate explains that event listeners must be registered before the triggering action to avoid race conditions.

#### Q062. How do you handle multiple pages inside one context?

Use `context.waitForEvent('page')` or page-level popup handling depending on how the new tab opens. Pages inside the same context share storage state, which is useful for testing workflows that open secondary windows while remaining logged in.

A senior answer says multiple pages should be named clearly in test code. Avoid ambiguous variables like `page2`; use `adminPage`, `invoicePage`, or `previewPage` to reflect business purpose.

#### Q063. How do you test iframes in Playwright?

Use `frameLocator` to interact with elements inside iframes.

```ts
const paymentFrame = page.frameLocator('iframe[name="payment"]');
await paymentFrame.getByLabel('Card number').fill('4242424242424242');
```

A strong interview answer says frames are common in payments, embedded widgets, and legacy apps. The tradeoff is that iframe content may come from third-party providers, so tests may need mocks, sandbox accounts, or contract-level checks.

#### Q064. How do you handle dialogs and alerts?

Register a dialog handler before the action that triggers the dialog.

```ts
page.once('dialog', async dialog => {
  expect(dialog.message()).toContain('Delete');
  await dialog.accept();
});
await page.getByRole('button', { name: 'Delete' }).click();
```

A senior candidate says dialogs are event-driven. If you register the handler after the click, the test may hang or fail.

#### Q065. How do you test file uploads?

Use `setInputFiles` on the file input or trigger the file chooser event when the input is hidden behind a custom button.

```ts
await page.getByLabel('Upload resume').setInputFiles('fixtures/resume.pdf');
```

A strong answer mentions realistic test files. Keep fixtures small, sanitized, versioned, and representative of supported formats. Do not depend on local machine paths in CI.

#### Q066. How do you test downloads?

Wait for the download event before triggering the download.

```ts
const [download] = await Promise.all([
  page.waitForEvent('download'),
  page.getByRole('button', { name: 'Export CSV' }).click()
]);
expect(download.suggestedFilename()).toContain('.csv');
```

A senior answer says validate file name, content, and business data when necessary. For large files, avoid heavy assertions in every regression run.

#### Q067. How do you configure permissions such as geolocation or camera?

Create a context with permissions and relevant emulation options.

```ts
const context = await browser.newContext({
  geolocation: { latitude: 30.2672, longitude: -97.7431 },
  permissions: ['geolocation']
});
```

A strong candidate says permissions should be scenario-specific. Granting all permissions globally can hide real permission prompts and negative-path behavior.

#### Q068. How do you emulate mobile devices?

Use device descriptors in project configuration.

```ts
import { devices } from '@playwright/test';

export default defineConfig({
  projects: [{ name: 'Mobile Safari', use: { ...devices['iPhone 13'] } }]
});
```

A senior answer clarifies that emulation is useful but not a complete substitute for real-device testing. For high-risk mobile web flows, combine Playwright emulation with selective real-device validation.

#### Q069. How do you manage cookies directly?

Use context APIs to add, read, or clear cookies when the test requires explicit cookie manipulation.

```ts
await context.addCookies([{ name: 'experiment', value: 'A', domain: 'example.com', path: '/' }]);
```

A strong answer says direct cookie manipulation is useful for feature flags or consent state, but should not bypass behavior under test unless the intent is setup optimization.

#### Q070. How do you test logout correctly?

A good logout test validates more than clicking a logout button. It should confirm the user is redirected, protected pages are inaccessible, and relevant session state is removed or invalidated.

A senior answer includes backend consideration: if logout invalidates server-side tokens, verify that reusing old cookies or hitting protected APIs no longer works. UI-only logout assertions can miss security regressions.

#### Q071. What are common mistakes with browser contexts?

Common mistakes include sharing contexts across unrelated tests, storing auth files in source control, using one admin account for everything, failing to clean backend data, and confusing page isolation with full test isolation.

A strong candidate says context isolation is necessary but not sufficient. Reliable suites also need deterministic data, environment control, and clear ownership of test accounts.
## Chapter 5 - Auto-Waiting, Synchronization, Debugging, and Trace Viewer

#### Q072. What is Playwright auto-waiting?

Auto-waiting means Playwright waits for elements to be actionable before performing actions like click, fill, or select. It checks conditions such as visibility, stability, enabled state, and ability to receive events.

A strong answer says auto-waiting reduces many timing issues, but it does not replace explicit assertions for business outcomes. After an action, assert the expected result rather than assuming the action succeeded.

#### Q073. What are web-first assertions, and how do they reduce flakiness?

Web-first assertions retry until the UI reaches the expected condition. This matches modern apps where DOM updates occur after asynchronous events.

```ts
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByText('Saved successfully')).toBeVisible();
```

A senior candidate says this is better than `waitForTimeout` because it waits for a condition, not an arbitrary delay. The tradeoff is that assertions still need meaningful timeouts and deterministic test data.

#### Q074. Why should you avoid `waitForTimeout`?

Fixed waits are slow when the app is fast and flaky when the app is slower than expected. They also hide the real synchronization condition.

A strong answer says fixed waits should be rare and justified, such as debugging or unavoidable animation observation. In production tests, wait for locators, responses, URLs, events, or specific state changes.

#### Q075. When should you use `waitForResponse`?

Use `waitForResponse` when the test must synchronize with a specific network response, especially when UI state alone is insufficient or delayed.

```ts
const [response] = await Promise.all([
  page.waitForResponse(resp => resp.url().includes('/api/orders') && resp.status() === 200),
  page.getByRole('button', { name: 'Submit' }).click()
]);
```

A senior answer says do not overuse network waits. Prefer user-visible assertions unless network behavior is the requirement or the UI has no reliable state signal.

#### Q076. How do you handle navigation waits?

Use assertions like `toHaveURL` or wait for a specific event when necessary. Avoid old patterns that wait broadly without knowing the expected result.

```ts
await page.getByRole('link', { name: 'Dashboard' }).click();
await expect(page).toHaveURL(/dashboard/);
```

A strong candidate says the best synchronization is tied to the expected business outcome: URL, heading, route, or loaded content.

#### Q077. What is Trace Viewer?

Trace Viewer is a Playwright debugging tool that lets you inspect recorded test execution, including actions, DOM snapshots, console logs, network activity, screenshots, and timing.

A strong interview answer says traces are especially valuable for CI failures because they reconstruct what happened on the build agent. Screenshots show one moment; traces show the story.

#### Q078. When do you record traces?

A common strategy is `trace: 'retain-on-failure'` or `trace: 'on-first-retry'` in CI. This keeps artifact volume manageable while preserving diagnostics for failures.

```ts
use: {
  trace: 'retain-on-failure',
  video: 'retain-on-failure',
  screenshot: 'only-on-failure'
}
```

A senior answer says recording everything can become expensive in storage and CI time. Tune artifacts based on failure analysis needs.

#### Q079. What is Playwright Inspector?

Playwright Inspector is an interactive debugging tool that lets you step through tests, inspect locators, pause execution, and explore actions. It is useful during local development and locator diagnosis.

A strong candidate says Inspector is a developer productivity tool, while Trace Viewer is more useful for post-failure analysis, especially in CI. Both are part of a mature debugging workflow.

#### Q080. What is codegen, and how should senior engineers use it?

Codegen records user actions and generates Playwright code. It is useful for learning, discovering locators, and bootstrapping a flow.

A senior candidate says generated code should be refactored before committing. Codegen often produces verbose flows and may not choose the best abstractions, assertions, or test data strategy. Treat it as a starting point, not framework design.

#### Q081. How do you debug a flaky Playwright test?

Start with evidence: trace, video, screenshot, console logs, network logs, CI environment, retry pattern, and recent application changes. Classify the failure as locator ambiguity, timing, test data collision, backend instability, environment issue, or product bug.

A strong answer says do not immediately increase timeouts. First identify the real failure mode. Then fix the locator, data setup, assertion, mock, environment dependency, or product behavior.

#### Q082. How do you handle timeouts in Playwright?

Playwright has multiple timeout layers: test timeout, expect timeout, action timeout, navigation timeout, and fixture timeout. Set defaults carefully and override locally only when justified.

A senior answer says timeout increases should be evidence-based. If one page legitimately takes longer because of heavy reports, apply a local timeout and document why. Do not globally raise timeouts to hide performance regressions.

#### Q083. What is the difference between action timeout and assertion timeout?

Action timeout controls how long Playwright waits for actions like click or fill to become possible. Assertion timeout controls how long `expect` waits for expected conditions.

A strong candidate says assertion timeout often reflects product behavior, while action timeout reflects element actionability. Separating them helps avoid blunt global changes that slow the entire suite.

#### Q084. How do you capture screenshots?

Use manual screenshots for specific diagnostics or rely on configured failure screenshots.

```ts
await page.screenshot({ path: 'artifacts/cart.png', fullPage: true });
```

A senior answer says screenshots are useful but limited. For complex failures, traces are more informative because they include DOM snapshots, actions, and network activity.

#### Q085. How do you record videos?

Configure video recording in Playwright config, commonly as `retain-on-failure` or `on-first-retry`.

A strong candidate says video is helpful for visual reproduction but can increase artifact size. For CI, traces often provide better debugging value. Use videos selectively for animation-heavy flows, mobile emulation, or failures that are hard to understand from DOM snapshots alone.

#### Q086. How do you handle animations and transitions?

Prefer assertions that wait for final UI state. If animations cause visual instability, disable animations for visual tests or use screenshot assertion options where appropriate.

A senior answer says do not use arbitrary sleeps to wait for animations. For visual regression, stabilize the environment: fixed viewport, deterministic data, disabled animations, consistent fonts, and controlled browser versions.

#### Q087. What are common synchronization mistakes?

Common mistakes include fixed waits, waiting after the action instead of before event-producing actions, not asserting final state, relying on network idle for SPAs, and using direct DOM reads before the UI stabilizes.

A strong candidate says synchronization should express intent. Wait for what the user or business requirement actually needs: visible confirmation, URL change, API completion, download event, popup event, or persisted state.
## Chapter 6 - API Testing, Network Mocking, and Interception

#### Q088. What is `APIRequestContext`?

`APIRequestContext` is Playwright’s API testing client. It can send HTTP requests and is available through the built-in `request` fixture or custom-created contexts.

```ts
test('create order through API', async ({ request }) => {
  const response = await request.post('/api/orders', { data: { sku: 'ABC-123' } });
  expect(response.ok()).toBeTruthy();
});
```

A strong answer says API support helps with setup, cleanup, integration checks, and non-UI validation.

#### Q089. Why combine API and UI testing in Playwright?

API calls can create test data quickly, verify backend state, and clean up after tests. UI steps should focus on behavior that truly needs browser validation.

A senior answer says: “I avoid using the UI to create every prerequisite. For example, I create a user or order through API, then verify the UI displays and modifies it correctly.” This reduces runtime and flakiness.

#### Q090. How do you mock an API response?

Use route handling to intercept a request and fulfill it with controlled data.

```ts
await page.route('**/api/profile', async route => {
  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ name: 'Test User', plan: 'Premium' })
  });
});
```

A strong candidate explains that mocks are useful for edge cases, error states, and unstable dependencies, but too many mocks can reduce end-to-end confidence.

#### Q091. What is the difference between mocking and stubbing?

In practice, teams often use the terms loosely. A stub provides a predefined response. A mock may also verify interactions or expected calls. In Playwright route handling, you commonly stub network responses and may assert that a request occurred.

A senior answer says terminology matters less than test intent: are you isolating a frontend behavior, simulating an error, or validating integration with a real service?

#### Q092. How do you intercept and inspect requests?

Use `page.route`, `page.on('request')`, `page.on('response')`, or `waitForRequest`/`waitForResponse` depending on whether you need to modify traffic or observe it.

```ts
const requestPromise = page.waitForRequest(req => req.url().includes('/api/search'));
await page.getByRole('button', { name: 'Search' }).click();
const req = await requestPromise;
expect(req.method()).toBe('GET');
```

A strong answer says observation is safer than interception when you do not need to change behavior.

#### Q093. When should you use real APIs versus mocked APIs?

Use real APIs for end-to-end confidence, contract risk, and critical flows. Use mocks for rare edge cases, failure states, third-party outages, slow dependencies, and deterministic frontend behavior.

A strong interview answer proposes a layered strategy: most UI tests use controlled data and real core services in staging, while targeted tests mock specific failure modes. Contract tests cover API compatibility separately.

#### Q094. How do you simulate API errors?

Intercept the route and return an error status or delayed response.

```ts
await page.route('**/api/payment', route =>
  route.fulfill({ status: 500, body: JSON.stringify({ error: 'Payment failed' }) })
);
await page.getByRole('button', { name: 'Pay' }).click();
await expect(page.getByText('Payment failed')).toBeVisible();
```

A senior answer says error states are often hard to reproduce with real systems, so network mocking is valuable for negative-path coverage.

#### Q095. How do you test slow network behavior?

Mock delayed responses or configure environment-level throttling if needed. In Playwright route handling, you can delay fulfillment to validate loading states.

A strong candidate says loading-state tests should assert visible behavior such as skeletons, spinners, disabled buttons, or optimistic UI. Avoid making the whole suite slower; keep slow-network tests targeted.

#### Q096. How do you validate request payloads?

Capture the request and inspect post data.

```ts
const reqPromise = page.waitForRequest('**/api/orders');
await page.getByRole('button', { name: 'Submit order' }).click();
const req = await reqPromise;
expect(req.postDataJSON()).toMatchObject({ shippingMethod: 'express' });
```

A senior answer says payload validation is useful when UI state is not enough, but do not duplicate all backend contract testing in UI tests.

#### Q097. What are HAR files, and how can they help?

HAR files capture HTTP traffic and can be used to replay or mock network interactions. They are useful for deterministic tests, offline-like scenarios, or stabilizing third-party dependencies.

A strong answer includes tradeoffs: HARs can become stale when APIs change, may contain sensitive data, and require maintenance. Use them deliberately and sanitize secrets.

#### Q098. How do you use API calls for test data cleanup?

Create data through API and delete it in `afterEach` or fixture teardown. Use unique identifiers so cleanup can target only test-owned records.

A senior answer says cleanup should be resilient. If a test fails halfway, teardown should still run where possible. For large suites, scheduled cleanup jobs may also remove orphaned test data by prefix or metadata.

#### Q099. How do you handle third-party services in Playwright tests?

For critical integrations, use sandbox accounts and targeted real-service smoke tests. For most regression flows, mock or contract-test the integration boundary to avoid external instability.

A strong candidate says third-party dependencies are a major flake source. The framework should distinguish “our app failed” from “external provider unavailable” through logs, response assertions, and controlled test environments.

#### Q100. How do you test file export APIs with Playwright?

Trigger the UI action, wait for the download, then optionally parse the downloaded file or validate response metadata. For API-level export validation, call the endpoint directly with `request` and validate headers/content.

A senior answer says choose the level based on risk. UI download tests validate browser behavior and user flow; API tests validate content faster and more deeply.

#### Q101. How do you handle GraphQL testing?

Intercept GraphQL requests by endpoint and inspect the operation name or request body. Mock specific operations rather than the entire endpoint when possible.

A strong answer says GraphQL requires careful matching because many operations share one URL. Use operation names, variables, or persisted query identifiers to avoid intercepting the wrong call.

#### Q102. How do you prevent network mocks from leaking across tests?

Define route handlers inside the test or fixture scope and let Playwright’s context isolation reset them. Avoid global route configuration unless every test truly needs it.

A senior candidate says leaked mocks can create false positives and confusing failures. Mock setup should be explicit, local, and visible in test intent.

#### Q103. What is a senior-level answer for API plus UI framework design?

Say: “I design the framework so API clients handle setup, cleanup, and backend assertions; UI flows validate user-critical journeys; network mocking covers hard-to-reproduce edge cases; and contract tests protect service compatibility. This keeps Playwright fast and reliable while preserving end-to-end confidence.”

That answer shows balanced test architecture instead of treating Playwright only as a browser-clicking tool.
## Chapter 7 - Framework Design, CI/CD, Parallel Execution, and Interview Scenarios

#### Q104. How would you design a Playwright framework from scratch?

Start with `playwright.config.ts`, a clear folder structure, environment configuration, locator strategy, fixtures, page or screen objects, API clients, test data utilities, reporting, and CI execution.

A strong candidate describes evolution: begin lean, then add abstractions only when duplication appears. Over-engineering early can make tests harder to read. The framework should optimize reliability, maintainability, and developer adoption.

#### Q105. What folder structure would you recommend?

A practical structure:

```text
tests/
  smoke/
  regression/
pages/
fixtures/
api/
data/
utils/
playwright.config.ts
```

A senior answer says folder structure should reflect ownership and scale. Small teams can keep it simple. Large teams may organize by domain, such as `checkout`, `accounts`, `admin`, and `billing`, with shared framework utilities separated from product tests.

#### Q106. How do you implement Page Object Model in Playwright?

Create classes that encapsulate locators and user actions, while keeping tests focused on business flow.

```ts
export class LoginPage {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    await this.page.getByLabel('Email').fill(email);
    await this.page.getByLabel('Password').fill(password);
    await this.page.getByRole('button', { name: 'Sign in' }).click();
  }
}
```

A senior answer warns against page objects becoming huge utility classes. Model behavior, not every DOM element.

#### Q107. What are the tradeoffs of Page Object Model?

POM improves reuse, readability, and locator encapsulation. But poorly designed page objects can hide test intent, create deep inheritance, and become maintenance bottlenecks.

A strong candidate says Playwright tests are already readable, so POM should be used where it reduces duplication or models complex flows. For simple pages, inline locators may be clearer.

#### Q108. What are fixtures-based page objects?

Fixtures can instantiate page objects and inject them into tests.

```ts
const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  }
});
```

A senior answer says this improves dependency management and keeps setup consistent. The tradeoff is that too many custom fixtures can make tests harder for new contributors to understand.

#### Q109. How do you handle environment configuration?

Use environment variables, config files, and CI secrets for base URLs, credentials, feature flags, and test accounts. Avoid hardcoding environment-specific values in tests.

A strong candidate says configuration should be validated at startup. Missing `BASE_URL` or credentials should fail fast with a clear error instead of causing confusing test failures later.

#### Q110. How do you run Playwright in CI/CD?

Install dependencies, install browsers, run tests, and publish artifacts such as HTML reports and traces. In GitHub Actions, a common flow is `npm ci`, `npx playwright install --with-deps`, then `npx playwright test`.

A senior answer adds: run smoke tests on pull requests, full regression on main or nightly, shard large suites, and preserve artifacts for failure analysis.

#### Q111. How do you use Docker with Playwright?

Use official Playwright Docker images or a controlled image with Node.js, browsers, and system dependencies installed. Docker improves reproducibility across local, CI, and ephemeral environments.

A strong candidate says Docker is not magic. Browser versions, OS fonts, timezone, locale, and dependencies still matter, especially for visual tests. Pin image versions and update deliberately.

#### Q112. What is parallel execution in Playwright?

Playwright runs tests in parallel across worker processes. This reduces suite time but requires tests to be isolated and independent.

A senior answer says parallelism exposes hidden coupling. If tests share accounts, data, files, or backend state, parallel execution may cause collisions. Use unique test data, account pools, or worker-scoped fixtures carefully.

#### Q113. What is sharding?

Sharding splits the test suite across multiple CI machines or jobs. Each shard runs a portion of the suite, reducing total wall-clock time.

A strong answer says sharding should come after reliability. If tests are flaky or order-dependent, sharding makes the problem harder to debug. Also, reports from shards need to be merged or published consistently.

#### Q114. How do you handle flaky tests at scale?

Classify, quarantine, fix, and monitor. Use retries for signal preservation, not as a substitute for root cause analysis. Track flake rate, failure signatures, owner, environment, and recent changes.

A senior interview answer says: “I do not let flaky tests silently remain in the main quality gate. I either fix them, quarantine them with a ticket and owner, or remove them if they provide low value.”

#### Q115. How do you decide retry policy?

Use zero retries locally and limited retries in CI, commonly one or two. Preserve first-failure evidence and report retry behavior.

A strong answer says retry policy depends on suite maturity. A stable smoke gate should have very low tolerance for retries. A large nightly suite may allow retries while still tracking flake trends.

#### Q116. How do you design reporting for executives and engineers?

Engineers need traces, stack traces, screenshots, videos, logs, and failure grouping. Managers need trends: pass rate, flake rate, escaped defects, duration, coverage by feature, and release risk.

A senior candidate says one report rarely satisfies everyone. Use Playwright HTML for debugging, CI summaries for fast feedback, and dashboards or Allure-style reports for historical visibility if needed.

#### Q117. How do you design test data management?

Use deterministic, isolated, and disposable data. Prefer API setup over UI setup for prerequisites. Generate unique IDs, tag records as test-owned, clean up through API, and avoid relying on shared mutable data.

A strong answer says test data is often the real source of flakiness. Framework quality depends as much on data design as on Playwright syntax.

#### Q118. How do you design visual regression testing with Playwright?

Use screenshot assertions for targeted stable components or pages. Control viewport, browser, OS, fonts, data, animations, time, and environment.

```ts
await expect(page).toHaveScreenshot('checkout-summary.png');
```

A senior answer says visual tests are valuable but sensitive. Avoid full-page visual baselines for highly dynamic pages unless the team can maintain them. Start with critical components and stable screens.

#### Q119. What common mistakes should candidates avoid in Playwright interviews?

Avoid claiming Playwright eliminates all flakiness, saying Selenium is obsolete, using hard waits, ignoring test data, overusing XPath, putting all logic in page objects, forcing clicks, and failing to discuss CI artifacts.

A strong candidate shows balanced judgment: Playwright gives excellent primitives, but reliability comes from architecture, deterministic data, meaningful assertions, and disciplined maintenance.

#### Q120. How would you answer a senior system-design question: “Design a Playwright automation platform for a large enterprise app”?

A strong answer should cover scope, layers, architecture, execution, and governance:

↳ Scope: smoke, regression, visual, API-assisted UI, cross-browser, mobile emulation.  
↳ Architecture: Playwright Test, TypeScript, fixtures, page/screen objects, API clients, test data services, storage state, config projects.  
↳ Reliability: web-first assertions, no hard waits, isolated contexts, deterministic data, trace-first debugging.  
↳ CI/CD: PR smoke, nightly regression, sharding, Docker, artifact publishing, retries with flake tracking.  
↳ Governance: locator standards, code review, ownership, reporting, quarantine policy, metrics.

The strongest candidates also discuss tradeoffs: browser matrix cost, mock versus real API coverage, visual test maintenance, environment instability, and migration strategy from legacy frameworks.
## Use It

Use this lesson as a mock interview map:

↳ Read one chapter at a time.  
↳ Practice answering each question out loud in 60–90 seconds.  
↳ Add one concrete project example to every major topic.  
↳ Rewrite code examples using your actual application domain.  
↳ Convert framework design answers into STAR stories for behavioral interviews.

A strong interview answer usually follows this pattern:

```text
Definition → Practical use → Tradeoff → Example → Failure mode → Senior decision
```

Example:

```text
Playwright storage state saves authenticated cookies/local storage so tests can skip repeated login.
I use it for most authenticated tests to reduce runtime.
But I keep separate login tests because storage state should not replace auth coverage.
I store separate state files for admin, standard, and read-only users.
If tokens expire, a setup project regenerates state before dependent tests run.
```

## Ship It

To make this interview knowledge production-ready:

↳ Build a small Playwright repository with TypeScript.  
↳ Add `playwright.config.ts` with Chromium, Firefox, and WebKit projects.  
↳ Add a login setup project that saves storage state.  
↳ Add page objects only where they reduce duplication.  
↳ Add API setup and cleanup utilities.  
↳ Configure trace, screenshot, video, HTML reporter, and CI artifacts.  
↳ Run a smoke suite in GitHub Actions.  
↳ Add sharding only after tests are isolated.  
↳ Track flaky tests with owners and root-cause categories.

A production framework should be easy for developers to run locally, easy for CI to execute consistently, and easy for reviewers to understand.

## Exercises

1. Create a Playwright TypeScript project and write five smoke tests using role-based locators.
2. Add a `playwright.config.ts` with three browser projects: Chromium, Firefox, and WebKit.
3. Implement one login setup project that writes storage state to `playwright/.auth/user.json`.
4. Refactor one repeated login flow into a `LoginPage` class.
5. Create a custom fixture that injects `loginPage` into tests.
6. Write one test that opens a popup and validates the new page URL.
7. Write one file upload test using a fixture file.
8. Write one API setup helper using `request.post()`.
9. Mock one API response to test an error banner.
10. Add trace, screenshot, and video settings for failure-only artifact collection.
11. Configure GitHub Actions to run Playwright tests and upload the HTML report.
12. Create a one-page interview answer for designing a Playwright framework for a 500-test enterprise suite.

## Key Terms

| Term | Meaning |
|---|---|
| Browser | The browser process controlled by Playwright. |
| Browser Context | An isolated browser profile with separate cookies, storage, permissions, and session state. |
| Page | A single tab or window inside a browser context. |
| Locator | A retry-aware way to find and interact with elements. |
| Role Locator | A locator based on accessibility role and accessible name. |
| Web-First Assertion | A retrying assertion designed for dynamic UI conditions. |
| Fixture | A Playwright Test dependency with setup and teardown lifecycle. |
| Storage State | Saved cookies and local storage used to reuse authentication. |
| Project | A named Playwright configuration for browser/device/environment variations. |
| Trace Viewer | Tool for inspecting actions, DOM snapshots, screenshots, console logs, and network activity. |
| APIRequestContext | Playwright’s HTTP client for API testing, setup, and cleanup. |
| Route Handling | Intercepting, modifying, fulfilling, or continuing network requests. |
| Sharding | Splitting test execution across multiple CI jobs or machines. |
| Retry | Rerunning failed tests to reduce transient CI noise while preserving failure signal. |
| Flaky Test | A test that passes and fails without a product change. |
| Page Object Model | A design pattern that encapsulates page behavior and locators. |
| Visual Regression | Comparing screenshots against approved baselines to detect UI changes. |
| Headless Mode | Browser execution without visible UI. |
| Headed Mode | Browser execution with visible UI for debugging or observation. |
| CI Artifact | A generated file such as report, trace, screenshot, or video published by the CI system. |

## Further Reading

Use the official Playwright documentation as the source of truth for API details and current behavior:

↳ Playwright Getting Started  
↳ Playwright Test  
↳ Locators  
↳ Best Practices  
↳ Fixtures  
↳ Authentication  
↳ Trace Viewer  
↳ API Testing  
↳ Network Mocking  
↳ Screenshots and Videos  
↳ Visual Comparisons  
↳ Configuration  
↳ Projects  
↳ Sharding  
↳ Continuous Integration  
↳ Docker

## Source Notes

- This lesson is designed as a modern Playwright interview-preparation guide.
- The answers are written for current Playwright-style automation using Playwright Test, auto-waiting, fixtures, browser contexts, tracing, API testing, and CI execution.
- Candidates should validate exact APIs against the latest official Playwright documentation before interviews or production use.

