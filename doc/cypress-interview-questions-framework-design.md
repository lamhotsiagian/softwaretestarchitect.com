# Cypress Interview Questions: Framework Design, Component Testing, and CI/CD Integration

> A senior-level interview-prep lesson for explaining Cypress architecture, command chaining, network interception, component testing, custom commands, CI/CD pipeline integration, debugging strategy, and production-grade Cypress framework design for QA engineers and SDETs.

## Metadata

| Field | Details |
|---|---|
| Type | Interview-prep lesson |
| Primary Tool | Cypress |
| Language | JavaScript, TypeScript |
| Platform | Web — Chrome, Firefox, Edge, Electron; Component testing via Vite/Webpack |
| Prerequisites | JavaScript/TypeScript basics, web testing concepts, DOM fundamentals |
| Time | 6–10 hours of focused practice |
| Question Count | 150 questions |

## Learning Objectives

By the end of this lesson, you should be able to:

↳ Explain Cypress architecture, execution model, and how it differs from Selenium and Playwright.  
↳ Write reliable selectors, interactions, assertions, and command chains in TypeScript.  
↳ Intercept, stub, and spy on network requests to create deterministic test environments.  
↳ Design custom commands, fixtures, and test organization patterns for scalable frameworks.  
↳ Implement authentication strategies, session management, and state control.  
↳ Configure Cypress component testing alongside end-to-end testing in the same project.  
↳ Integrate Cypress into CI/CD pipelines with sharding, parallelism, and reporting.  
↳ Answer senior-level interview questions about Cypress framework design and test architecture.

## The Problem

Many candidates can write a Cypress test that clicks a button. The senior question is: can you design a Cypress framework that 50 developers can contribute to without breaking each other's tests, that runs in under 10 minutes in CI, and that produces actionable failure evidence without requiring local reproduction?

A strong senior SDET answer explains:

↳ Why Cypress's execution model changes how you think about async and timing.  
↳ How to intercept the network to eliminate test environment dependencies.  
↳ How to manage state across tests without UI login in every spec.  
↳ Why component testing belongs in the same toolchain as E2E testing.  
↳ How to structure a framework that stays fast and trusted as the suite grows.

## The Concept

| Step | What to say | Why it matters |
|------|-------------|----------------|
| Define | Cypress is an in-browser test runner that executes tests in the same runtime as the application, enabling synchronous-looking async commands and direct DOM access. | Shows you understand the execution model, not just the syntax. |
| Apply | Use Cypress for E2E tests on critical user journeys and component tests on isolated UI units — combining both in a single framework reduces tooling overhead. | Demonstrates architectural thinking about where each test type belongs. |
| Trade off | Cypress's in-browser model provides unmatched debugging, but it is limited to one browser tab per test, cannot test cross-origin iframes natively, and requires careful session management for multi-user scenarios. | Proves production judgment about Cypress's real constraints. |
| Verify | Network intercepts, `cy.session()`, and custom commands eliminate flakiness from external dependencies and repetitive setup, making Cypress tests fast and deterministic at scale. | Senior engineers own the framework's reliability, not just individual test scripts. |

## Build It

A production-oriented Cypress login test using `cy.session()` for authentication reuse and `cy.intercept()` for network control:

```typescript
// cypress/support/commands.ts
Cypress.Commands.add('loginAs', (role: 'admin' | 'user' | 'viewer') => {
  cy.session(
    role,
    () => {
      cy.request({
        method: 'POST',
        url: '/api/auth/login',
        body: {
          email: Cypress.env(`${role}Email`),
          password: Cypress.env(`${role}Password`),
        },
      }).then(({ body }) => {
        window.localStorage.setItem('auth_token', body.token);
      });
    },
    {
      validate: () => {
        expect(window.localStorage.getItem('auth_token')).to.not.be.null;
      },
      cacheAcrossSpecs: true,
    }
  );
});
```

```typescript
// cypress/e2e/checkout.cy.ts
describe('Checkout flow', () => {
  beforeEach(() => {
    cy.loginAs('user');

    cy.intercept('GET', '/api/products*', { fixture: 'products.json' }).as('getProducts');
    cy.intercept('POST', '/api/orders', { fixture: 'order-created.json' }).as('createOrder');

    cy.visit('/shop');
    cy.wait('@getProducts');
  });

  it('completes a purchase with a valid card', () => {
    cy.findByRole('button', { name: /add to cart/i }).first().click();
    cy.findByRole('link', { name: /checkout/i }).click();

    cy.findByLabelText(/card number/i).type('4111111111111111');
    cy.findByLabelText(/expiry/i).type('12/28');
    cy.findByLabelText(/cvv/i).type('123');

    cy.findByRole('button', { name: /place order/i }).click();
    cy.wait('@createOrder');

    cy.findByRole('heading', { name: /order confirmed/i }).should('be.visible');
    cy.findByTestId('order-number').should('match', /^ORD-\d{8}$/);
  });

  it('shows an error when payment is declined', () => {
    cy.intercept('POST', '/api/orders', {
      statusCode: 402,
      body: { error: 'card_declined', message: 'Your card was declined.' },
    }).as('declinedOrder');

    cy.findByRole('button', { name: /add to cart/i }).first().click();
    cy.findByRole('link', { name: /checkout/i }).click();
    cy.findByLabelText(/card number/i).type('4000000000000002');
    cy.findByLabelText(/expiry/i).type('12/28');
    cy.findByLabelText(/cvv/i).type('123');
    cy.findByRole('button', { name: /place order/i }).click();
    cy.wait('@declinedOrder');

    cy.findByRole('alert').should('contain.text', 'Your card was declined');
  });
});
```

`cypress.config.ts` with TypeScript and performance defaults:

```typescript
import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL ?? 'http://localhost:3000',
    specPattern: 'cypress/e2e/**/*.cy.{ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    screenshotOnRunFailure: true,
    retries: { runMode: 2, openMode: 0 },
    experimentalMemoryManagement: true,
    setupNodeEvents(on, config) {
      on('task', {
        log(message: string) {
          console.log(message);
          return null;
        },
      });
      return config;
    },
  },
  component: {
    devServer: { framework: 'react', bundler: 'vite' },
    specPattern: 'src/**/*.cy.{ts,tsx}',
  },
});
```

## Chapter Index

| Chapter | Title | Questions |
|---|---|---:|
| 1 | Cypress Architecture and Core Concepts | 15 |
| 2 | Selectors, Locators, and Element Interaction | 15 |
| 3 | Assertions and Command Chaining | 15 |
| 4 | Network Interception, Stubbing, and Spying | 15 |
| 5 | Fixtures, Custom Commands, and Test Organisation | 15 |
| 6 | Authentication, Sessions, and State Management | 15 |
| 7 | Component Testing with Cypress | 15 |
| 8 | CI/CD Integration, Sharding, and Reporting | 15 |
| 9 | Debugging, Performance, and Flaky Test Management | 15 |
| 10 | Senior Cypress Framework Design and System Design | 15 |
| Total |  | 150 |

---

## Chapter 1 - Cypress Architecture and Core Concepts

#### Q001. How does Cypress execute tests differently from Selenium?

Cypress runs directly inside the browser in the same run loop as the application under test. There is no WebDriver protocol between the test and the browser — Cypress controls the browser natively using Chrome DevTools Protocol (CDP) and browser-native APIs. This means Cypress has synchronous-looking access to the application's DOM, network, cookies, and local storage. Selenium uses a client-server architecture: tests run outside the browser and send commands to the browser via the WebDriver protocol, which adds network latency and command overhead. Cypress eliminates that boundary, which is why its execution model handles async differently.

#### Q002. How does Cypress handle asynchronous operations?

Cypress commands are not synchronous even though they look that way. Every `cy.` command is queued and executed in order by Cypress's internal command runner. When you write `cy.get('button').click()`, you are not executing that immediately — you are enqueueing a command. Cypress automatically waits for each command to resolve before running the next one. This means you almost never need explicit `await` or `.then()` chains. The retry mechanism handles async loading: commands like `cy.get()` and `cy.contains()` retry until the assertion passes or the timeout expires.

#### Q003. What is Cypress's retry-ability and how does it work?

Retry-ability is Cypress's built-in mechanism for handling elements that are not immediately present or in the expected state. When a command targets an element (via `cy.get()`, `cy.contains()`, `cy.findByRole()`), Cypress retries the DOM query every 50ms until the element matches the selector and any chained assertion passes, or until the `defaultCommandTimeout` (4000ms by default) expires. The key insight is that assertions attached to a command trigger retries of the entire command, not just the assertion. This is why `cy.get('.submit-btn').should('be.enabled')` keeps querying the DOM until the button exists and is enabled.

#### Q004. What is the Cypress test runner architecture?

The Cypress test runner has three parts: the browser process running the application under test, the browser process running the Cypress test code and UI, and the Node.js process (Cypress's backend) that handles file system access, network proxying, plugins, and task execution. The Node process intercepts all HTTP traffic from the browser, which enables `cy.intercept()`. The two browser processes communicate via `postMessage`. This architecture explains why certain operations — like reading files or interacting with the OS — require `cy.task()` (delegated to Node) rather than running directly in browser code.

#### Q005. What are the main differences between Cypress and Playwright?

Cypress: in-browser execution, JavaScript/TypeScript only, strong developer experience with time-travel debugging, real-time reload, and the Cypress Cloud service. Limited cross-origin navigation, single browser tab per test, no native multi-page or multi-tab support. Playwright: out-of-process execution via CDP/WebSocket, supports JavaScript, Python, Java, and C#, natively handles multiple tabs, multiple pages, cross-origin iframes, file system API, mobile device emulation, and parallel tests across browsers in a single run. Cypress is typically preferred for teams already in the JavaScript ecosystem who want a fast local development experience. Playwright is preferred for complex multi-context scenarios and cross-language teams.

#### Q006. What is the Cypress command log and why is it useful?

The Cypress command log (left panel in the test runner) records every command, assertion, network request, and event with timestamps and before/after DOM snapshots. Clicking any entry in the log "time-travels" to the state of the DOM at that moment, allowing visual inspection of what the application looked like at each step without re-running the test. This is Cypress's most powerful debugging feature — it makes silent failures visible by showing exactly when and why a test diverged from expected behavior without requiring additional logging.

#### Q007. What is `cy.wrap()` and when do you use it?

`cy.wrap()` wraps a value (object, primitive, promise, DOM element) in a Cypress chain so that Cypress commands and assertions can be applied to it. Use cases: wrapping a JavaScript object to apply `.should()` assertions to it (`cy.wrap(myObject).should('have.property', 'id')`), wrapping a DOM element obtained outside Cypress (`cy.wrap(Cypress.$('.btn')[0]).click()`), and working with values returned from `cy.then()` callbacks. `cy.wrap()` keeps the value in the Cypress command queue rather than breaking out to synchronous JavaScript.

#### Q008. What is the difference between `before`, `beforeEach`, `after`, and `afterEach` in Cypress?

`before` and `after` run once per `describe` block — before all tests or after all tests in that block. `beforeEach` and `afterEach` run before and after every individual test. In Cypress, `beforeEach` is the standard setup hook; `before` is used sparingly because shared state from a `before` block can leak between tests and cause order dependencies. Use `beforeEach` for resetting state, visiting a page, or setting up intercepts. Use `before` only for expensive one-time operations like database seeding, and ensure the state is read-only during the test run.

#### Q009. What is the Cypress global `cy` object?

The `cy` object is the global Cypress command interface available in every test. It exposes all built-in commands: DOM interaction (`cy.get`, `cy.click`, `cy.type`), navigation (`cy.visit`, `cy.go`, `cy.reload`), network (`cy.intercept`, `cy.request`), assertions (`cy.should`, `cy.contains`), state management (`cy.session`, `cy.setCookie`, `cy.clearLocalStorage`), and utilities (`cy.wait`, `cy.log`, `cy.task`). Commands on `cy` are always asynchronous and queued — they cannot return values directly. Values flow through `.then()` callbacks or are stored with aliases using `.as()`.

#### Q010. What is `Cypress.env()` and how do you manage test configuration?

`Cypress.env()` accesses environment variables available in the Cypress process. Variables can be set in `cypress.config.ts` under the `env` key, via a `cypress.env.json` file (git-ignored for secrets), via `--env` CLI flags, or via OS environment variables prefixed with `CYPRESS_`. Never hardcode credentials in test files — store them as env variables and access them with `Cypress.env('adminPassword')`. For CI, inject secrets through the CI platform's secret store as `CYPRESS_ADMIN_PASSWORD` environment variables, which Cypress automatically maps to `Cypress.env('adminPassword')`.

#### Q011. What is `cy.request()` and how does it differ from `cy.visit()`?

`cy.request()` makes HTTP requests directly from Node.js (Cypress's backend), bypassing the browser. It is used for API-level operations: seeding test data, logging in without UI navigation, verifying API responses, or cleaning up state after tests. It does not execute JavaScript or render HTML. `cy.visit()` loads a URL in the browser, executes all JavaScript, fires all network requests, and renders the full page. Use `cy.request()` for any operation that does not require a rendered UI — it is orders of magnitude faster than navigating via the browser.

#### Q012. What is the `experimentalMemoryManagement` option?

`experimentalMemoryManagement: true` in Cypress config enables Cypress's internal memory management between tests, which garbage-collects browser memory more aggressively. Without it, long test suites can cause Chromium to accumulate memory until the browser crashes or slows severely, especially when many specs mount and unmount complex components. Enabling this option reduces memory-related flakiness in large suites. It is experimental and may change behaviour in edge cases — test with your specific suite before enabling in production CI.

#### Q013. What is the Cypress Dashboard (now Cypress Cloud)?

Cypress Cloud (previously Cypress Dashboard) is a hosted service that records test runs, stores screenshots and videos, enables parallelisation across multiple machines, provides flakiness analytics, and gives historical pass/fail trends. The `--record --key` CLI flags enable recording. In CI, recording enables Cypress Cloud's intelligent load balancing to split test files across parallel machines based on historical execution time. For teams without Cypress Cloud, local parallelisation via `--parallel` with the `--ci-build-id` flag distributes work across processes.

#### Q014. What browsers does Cypress support?

Cypress supports Chrome, Chromium, Firefox, Edge, and Electron (Cypress's bundled browser used by default in headless mode). Safari is not natively supported — Cypress uses CDP for browser automation and Safari's WebKit implementation of CDP is limited. For Safari coverage, use Playwright alongside Cypress, or use BrowserStack/Sauce Labs integration. In CI, Chromium (headless) is the standard choice for speed and stability. Firefox is supported for cross-browser validation but may have minor feature differences in Cypress commands.

#### Q015. What is the difference between `cypress open` and `cypress run`?

`cypress open` launches the interactive test runner GUI — useful for local development, debugging, and writing new tests. It provides the command log, time-travel debugger, real-time test execution, and hot-reload. `cypress run` executes tests headlessly from the command line — the mode used in CI pipelines. In run mode, Cypress generates screenshots on failure, can generate videos, produces JUnit XML reports, and outputs a summary to stdout. The `retries` configuration applies only in run mode (`retries.runMode`), keeping the interactive experience noise-free during development.

---

## Chapter 2 - Selectors, Locators, and Element Interaction

#### Q016. What is the recommended selector strategy in Cypress?

Use `data-cy`, `data-testid`, or `data-test` attributes as the primary selector strategy. These attributes are purpose-built for testing — they do not appear in production styling or accessibility APIs, they survive refactoring, and their meaning is unambiguous. Avoid CSS class selectors (subject to styling refactors), XPath (not native in Cypress, requires a plugin, and is fragile), text content selectors for interactive elements (subject to copy changes), and attribute selectors that are also used for styling. The `cy.findByRole()` approach from Testing Library is also excellent because it tests the accessible role rather than implementation details.

#### Q017. How do you use `cy.contains()` correctly?

`cy.contains()` finds an element containing the specified text. It searches within the subject element or the entire document. Use it for assertions about user-visible text, not as the primary selector for interactive elements. `cy.contains('Submit')` will match any element on the page containing "Submit" — if there are multiple, it returns the first. Prefer `cy.contains('button', 'Submit')` to scope to a specific element type, or use `cy.findByRole('button', { name: /submit/i })` for the most resilient approach. Never use `cy.contains()` for dynamic text that changes between test runs.

#### Q018. How do you select an element inside a specific container?

Scope your query using a parent selector chain: `cy.get('[data-testid="order-table"]').find('[data-testid="row-first"]').click()`. The `.find()` command searches within the previous subject's subtree. This prevents ambiguity when the same selector appears multiple times on the page. Alternatively, use `cy.get().within(() => { cy.get('button').click() })` to scope all commands inside a callback to the parent element's subtree. The `.within()` pattern is especially useful for testing forms or table rows where multiple similar elements exist.

#### Q019. What is the Cypress Testing Library plugin and when do you use it?

`@testing-library/cypress` extends Cypress with user-centric query commands: `cy.findByRole()`, `cy.findByLabelText()`, `cy.findByText()`, `cy.findByPlaceholderText()`, `cy.findByAltText()`. These queries match elements the same way users and screen readers perceive them — by role, label, and visible text — rather than by CSS class or implementation detail. Use them for elements that have clear user-facing identity: form fields (`findByLabelText`), buttons and links (`findByRole`), and display content (`findByText`). They are more resilient to refactoring than selector-based approaches.

#### Q020. How do you interact with a dropdown or select element?

For native `<select>` elements: `cy.get('[data-cy="country-select"]').select('United States')` selects by visible text; `.select('US')` selects by option value. For custom dropdowns (built with divs and buttons): click the trigger to open, then click the option. If the options load asynchronously, wait for them to appear before clicking. Never use `cy.select()` on a custom dropdown — it only works on native `<select>` elements. For multi-select: `cy.get('select').select(['option1', 'option2'])`.

#### Q021. How do you type into an input field reliably?

`cy.get('[data-cy="email-input"]').clear().type('user@example.com')`. Always `.clear()` before `.type()` on existing fields to avoid appending to pre-existing content. For fields with autocomplete that intercepts input: use `cy.type('{selectall}user@example.com')` or disable autocomplete in the test environment. For slow-typing simulations: `.type('text', { delay: 50 })`. For special keys: `.type('{enter}')`, `.type('{backspace}')`, `.type('{ctrl}a')`. Avoid `.type()` on read-only fields — assert the value instead.

#### Q022. How do you click a button that is conditionally rendered or requires scrolling?

For conditionally rendered buttons: wait for the condition that causes them to appear (`cy.get('[data-cy="edit-btn"]').should('be.visible').click()`). Cypress automatically scrolls elements into view before clicking — you do not need to manually scroll. If an element is outside the viewport but in the DOM, Cypress scrolls to it. If a button is obscured by an overlay or fixed header: `{ force: true }` overrides the check (use sparingly — it masks real UX issues). If a sticky header covers the button, use `cy.get(selector).scrollIntoView().click()` to ensure proper scroll position.

#### Q023. How do you handle elements that appear and disappear quickly?

For elements that flash briefly (like toast notifications), increase the timeout for that specific assertion: `cy.findByRole('alert').should('be.visible').and('contain.text', 'Saved').and('be.visible', { timeout: 8000 })`. Use `.should('not.exist')` rather than `.should('be.hidden')` for elements that disappear from the DOM — the former retries until the element is gone. For elements that appear after an async operation, wait for the triggering request rather than using a timeout: `cy.wait('@saveRequest')` then assert the success message.

#### Q024. What is `cy.focused()` and when do you use it?

`cy.focused()` yields the currently focused element in the DOM. Use it to test keyboard accessibility and focus management: after a modal opens, assert that focus moved to the modal or its close button. After form submission fails, assert focus moved to the first error field. After a modal closes, assert focus returned to the trigger button. Example: `cy.findByRole('dialog').should('be.visible'); cy.focused().should('have.attr', 'data-cy', 'modal-close-btn')`. This tests real keyboard navigation behavior, which static selectors alone cannot validate.

#### Q025. How do you interact with file upload inputs?

For standard `<input type="file">` elements: `cy.get('[data-cy="file-input"]').selectFile('cypress/fixtures/test-document.pdf')`. The `selectFile` command accepts a file path relative to the project root, a Cypress fixture path, or a fixture object. For drag-and-drop upload zones: `cy.get('[data-cy="drop-zone"]').selectFile('path/to/file.pdf', { action: 'drag-drop' })`. To test multiple file upload: pass an array. Verify the upload via the post-upload UI state or intercept the upload request and assert the request body.

#### Q026. How do you handle iFrames in Cypress?

Cypress does not support cross-origin iFrames natively due to browser same-origin policy constraints. For same-origin iFrames: use `cy.frameLoaded()` and `cy.iframe()` from the `cypress-iframe` plugin, or use `.its('0.contentDocument')` to access the iframe's document directly. For cross-origin iFrames (payment widgets like Stripe, auth providers): stub the iframe behavior using `cy.intercept()` to mock the underlying API calls, or use `cy.origin()` (Cypress 9.6+) to run commands in the context of a different origin. Testing critical flows that live inside cross-origin iFrames at API level rather than UI level is often the better design decision.

#### Q027. How do you assert that an element does not exist?

`cy.get('[data-cy="error-banner"]').should('not.exist')`. This retries until the element is absent from the DOM or the timeout expires. Do not use `.should('not.be.visible')` for elements that should not be present — an element can be hidden while still existing in the DOM, which is a different assertion. For elements that disappear after an action (e.g., a loading spinner), assert `.should('not.exist')` after the triggering action completes. Time the assertion correctly — asserting immediately after an action without waiting for the operation may pass trivially before the element appears.

#### Q028. What is aliasing in Cypress and how does it improve test readability?

Aliasing with `.as('name')` stores a reference to a DOM element, network intercept, or value that can be retrieved later with `cy.get('@name')`. For elements: `cy.get('[data-cy="submit-btn"]').as('submitBtn'); cy.get('@submitBtn').click()`. For intercepts: `cy.intercept('POST', '/api/orders').as('createOrder'); cy.wait('@createOrder')`. For values from `.then()`: `cy.url().then(url => cy.wrap(url).as('currentUrl'))`. Aliases persist within the current test and are cleared between tests. They improve readability and prevent repeated expensive DOM queries.

#### Q029. How do you test a table or list with dynamic content?

Query by role and scope assertions within rows: `cy.findByRole('table').findAllByRole('row').should('have.length.greaterThan', 0)`. To find a specific row by cell content: `cy.contains('[data-cy="order-row"]', 'ORD-12345').within(() => { cy.findByRole('button', { name: /view/i }).click() })`. For tables with pagination: assert visible rows, navigate to next page, assert different visible rows. For sorted tables: assert that the first cell's value is the expected sort result. Use intercepts with fixture data to make table content deterministic rather than depending on live API data.

#### Q030. How do you verify element styles or visual properties?

Assert computed CSS properties: `cy.get('[data-cy="alert"]').should('have.css', 'background-color', 'rgb(220, 53, 69)')`. For visibility: `.should('be.visible')` checks that the element is in the viewport, not hidden with `display:none` or `visibility:hidden`. For element dimensions: use `.invoke('outerWidth')` and wrap with `.should('be.greaterThan', 0)`. For visual regression testing, integrate Cypress with `cypress-image-snapshot` or `Percy` (`@percy/cypress`) to capture and compare screenshots. Pixel comparison is most useful for UI components where functional tests cannot capture layout regressions.

---

## Chapter 3 - Assertions and Command Chaining

#### Q031. What assertion libraries does Cypress use?

Cypress uses Chai for assertions, with additional plugins: Sinon-Chai for spy/stub assertions and Chai-jQuery for DOM assertions. The `.should()` command wraps Chai assertions and applies Cypress's retry mechanism. You can use either the BDD style (`should('equal', value)`, `should('include', text)`) or the TDD style (`expect(value).to.equal(expected)` inside `.then()` callbacks). Chai's assertion library is comprehensive: `equal`, `deep.equal`, `include`, `have.property`, `be.above`, `be.null`, `match` (regex), `have.length`, `have.members`, `satisfy` (custom predicate).

#### Q032. What is the difference between `.should()` and `.and()` in Cypress?

`.should()` and `.and()` are functionally identical — both add assertions to the command chain. The difference is readability: `.and()` is used as a continuation of a previous `.should()` to chain multiple assertions against the same subject. `cy.get('input').should('be.visible').and('have.value', 'test')` reads more naturally than `cy.get('input').should('be.visible').should('have.value', 'test')`. Both trigger the retry mechanism on the entire command, so if either assertion fails, Cypress retries the `cy.get()` command. Use `.and()` for multiple assertions on the same element.

#### Q033. How do you make multiple assertions on the same element?

Chain multiple `.should()` and `.and()` calls: `cy.findByRole('button', { name: /submit/i }).should('be.visible').and('not.be.disabled').and('have.attr', 'type', 'submit')`. For complex assertion logic, use a callback form: `cy.get('[data-cy="price"]').should(($el) => { const price = parseFloat($el.text().replace('$', '')); expect(price).to.be.above(0); expect(price).to.be.below(1000); })`. The callback form is useful when the assertion logic requires JavaScript operations on the element's value.

#### Q034. How does Cypress handle assertions on non-existent elements?

When asserting that an element should not exist, use `.should('not.exist')`. When asserting that an element exists, use `.should('exist')` or chain `.should('be.visible')`. The key difference from traditional test libraries: Cypress retries positive assertions until they pass, and retries negative assertions until the condition is true (element absent). If you need to assert that an element is absent immediately without retry, use `cy.get(selector, { timeout: 0 }).should('not.exist')`, though this pattern is rarely appropriate in production tests.

#### Q035. What is an implicit assertion versus an explicit assertion?

An implicit assertion is an assertion bundled into a Cypress command — `cy.visit()` implicitly asserts the page loads with a 2xx status. `cy.get()` implicitly asserts the element exists. `cy.click()` implicitly asserts the element is visible and actionable. An explicit assertion uses `.should()` or `expect()` to state a specific expected condition. In tests, explicit assertions document what you are verifying. Relying only on implicit assertions produces tests that "pass" without verifying user-observable outcomes — a test that clicks through a flow without asserting any result is not a test.

#### Q036. How do you assert the URL after navigation?

`cy.url().should('include', '/dashboard')` — the `.url()` command yields the current URL as a string, and `.should('include')` asserts the substring. For exact match: `.should('eq', 'http://localhost:3000/dashboard')`. For regex: `.should('match', /\/dashboard\/\d+/)`. Always assert URL after navigation that should result in a route change — it confirms the router behaved correctly, not just that a click was registered. For parameterised routes, assert the parameter value: `cy.url().should('include', `/orders/${orderId}`)`.

#### Q037. How do you assert network response content in Cypress?

Intercept and assert the response body: `cy.intercept('POST', '/api/orders').as('createOrder'); cy.wait('@createOrder').its('response.body').should('have.property', 'id').and('match', /^ord_/); cy.wait('@createOrder').its('response.statusCode').should('eq', 201)`. Alternatively: `cy.wait('@createOrder').then(({ response }) => { expect(response.statusCode).to.eq(201); expect(response.body.status).to.eq('pending'); })`. Asserting response content in Cypress tests tightens the contract between the UI and API, catching backend changes that the UI does not immediately surface.

#### Q038. How do you assert that a function was called using Cypress spies?

Use `cy.spy()` to wrap a function and assert call behavior. `const spy = cy.spy(window, 'fetch'); cy.get('[data-cy="submit"]').click(); expect(spy).to.have.been.calledOnce; expect(spy).to.have.been.calledWith('/api/submit')`. Combine with `cy.stub()` to both spy and control return values. Spies are useful for testing analytics events, error logging, and third-party SDK calls without intercepting the network. Remember that spies must be set up before the action that triggers them, and they reset between tests unless explicitly persisted.

#### Q039. What is `.invoke()` and when do you use it?

`.invoke()` calls a method on the yielded subject and yields the return value into the command chain. Common uses: `.invoke('text')` to get text content as a string, `.invoke('val')` to get input value, `.invoke('attr', 'href')` to get an attribute, `.invoke('prop', 'checked')` for checkbox state, `.invoke('removeAttr', 'disabled')` to mutate an attribute for testing purposes. Important: `.invoke('removeAttr', 'disabled')` is a test shortcut that bypasses real user interaction — use it sparingly and only when the attribute state is irrelevant to what you are testing.

#### Q040. How do you assert that an element appears within a specific time frame?

Override the default timeout for a specific command: `cy.findByRole('alert', { timeout: 10000 }).should('be.visible')`. This is appropriate for operations that legitimately take longer than the default 4000ms — API-dependent renders, file processing, or complex animations. The global timeout is configurable in `cypress.config.ts` via `defaultCommandTimeout`. Avoid increasing timeouts globally — it slows all failing tests proportionally. Increase timeouts surgically on specific slow operations and investigate root causes for operations that consistently approach their timeout.

#### Q041. How do you assert a list of values?

Use `.should('deep.equal', array)` for exact match: `cy.get('[data-cy="tag"]').then($tags => { const tags = [...$tags].map(el => el.textContent.trim()); expect(tags).to.deep.equal(['urgent', 'billing', 'pending']); })`. For partial match: `expect(tags).to.include.members(['urgent', 'billing'])`. For length: `cy.findAllByRole('listitem').should('have.length', 5)`. For sorted order: extract values and assert with `for` loop or `every`. Use fixture data with `cy.intercept()` to make list content deterministic rather than asserting against live API data.

#### Q042. How do you handle assertions on form validation messages?

Trigger the invalid state first (submit without filling required fields), then assert each validation message. Use accessible role queries: `cy.findByRole('alert')` for ARIA alerts, or `cy.get(':invalid')` to find native HTML5 validation state. For custom validation messages: `cy.findByText('Email is required').should('be.visible')`. Test the combination: which fields show messages when which fields are empty. Also assert the form does not submit when invalid: `cy.intercept('POST', '/api/submit').as('formSubmit'); cy.findByRole('button', { name: /submit/i }).click(); cy.get('@formSubmit.all').should('have.length', 0)`.

#### Q043. What is the difference between `.should('exist')` and `.should('be.visible')`?

`.should('exist')` asserts the element is present in the DOM, regardless of whether it is visible to the user. `.should('be.visible')` asserts the element exists in the DOM AND is visible — not hidden via `display:none`, `visibility:hidden`, `opacity:0`, or positioned offscreen. For product behavior assertions, `.should('be.visible')` is almost always more appropriate — users cannot interact with invisible elements. Use `.should('exist')` only when you specifically want to confirm the element is in the DOM regardless of visibility, such as testing a hidden input field.

#### Q044. How do you assert page accessibility within Cypress tests?

Integrate `cypress-axe`: `cy.injectAxe(); cy.checkA11y()`. Configure to check specific elements: `cy.checkA11y('[data-cy="checkout-form"]')`. Filter severity: `cy.checkA11y(null, { includedImpacts: ['critical', 'serious'] })`. Log violations to the command log: pass a custom violation handler as the third argument. Run `cy.checkA11y()` on critical pages in the E2E suite — login, checkout, account settings — to catch accessibility regressions automatically. Axe catches 30–40% of WCAG violations automatically; combine with manual VoiceOver and keyboard navigation testing for comprehensive coverage.

#### Q045. How do you assert that a Cypress test step was executed the correct number of times?

Use `cy.spy()` for function call counts, or count DOM operations: `cy.get('[data-cy="api-call-indicator"]').should('have.been.called', 3)` if you are counting spy calls. For DOM-based assertions about repeated operations, count elements: `cy.findAllByRole('row').should('have.length', 10)`. For network calls: `cy.wait(['@getUsers', '@getUsers', '@getUsers'])` waits for three calls to the same intercept. Cypress intercepts track call count: `cy.get('@getUsers.all').should('have.length', 1)` asserts the API was called exactly once — useful for verifying no duplicate requests were made.

---

## Chapter 4 - Network Interception, Stubbing, and Spying

#### Q046. What is `cy.intercept()` and what does it replace?

`cy.intercept()` is Cypress's network interception API, introduced in Cypress 6. It replaces the legacy `cy.route()` and `cy.server()` APIs. It intercepts requests at the network layer (Cypress's Node proxy) rather than via XMLHttpRequest mock, which means it captures all request types including `fetch`, `XMLHttpRequest`, static asset requests, and even WebSocket upgrades. Route handlers can modify requests, stub responses, spy on traffic, and delay responses to simulate slow networks.

#### Q047. How do you stub a network request with a fixture?

```typescript
cy.intercept('GET', '/api/users*', { fixture: 'users.json' }).as('getUsers');
cy.visit('/users');
cy.wait('@getUsers');
cy.findAllByRole('row').should('have.length', 3); // matches fixture count
```

Fixtures are JSON (or other format) files stored in `cypress/fixtures/`. Stubbing with fixtures makes tests deterministic — test assertions are against known fixture data rather than live API data that may change. Name fixtures descriptively by the scenario they represent: `users-empty.json`, `users-admin-only.json`, `user-suspended.json`. Use different fixture files for different test scenarios rather than modifying a single fixture file.

#### Q048. How do you intercept and modify a request before it reaches the server?

```typescript
cy.intercept('POST', '/api/orders', (req) => {
  req.body.discount = 0; // remove discount from request
  req.continue(); // forward modified request to real server
}).as('createOrder');
```

Use `req.continue()` to forward the request (possibly modified) to the real server. Use `req.reply()` to return a stubbed response without forwarding. Use `req.destroy()` to simulate network failure. Modifying requests is useful for testing how the UI handles specific server-side conditions without needing to manipulate backend state.

#### Q049. How do you simulate a slow network response?

```typescript
cy.intercept('GET', '/api/dashboard', (req) => {
  req.reply((res) => {
    res.setDelay(3000); // 3 second delay
    res.send({ fixture: 'dashboard.json' });
  });
}).as('slowDashboard');
```

Alternatively: `cy.intercept('GET', '/api/search*', { delay: 2000, fixture: 'results.json' })`. Slow response simulation tests: loading spinner appearance and disappearance, skeleton screen rendering, timeout behavior, and whether the UI properly debounces rapid repeated requests. Do not leave delay configurations in your default test suite — wrap them in specific slow-network test scenarios.

#### Q050. How do you simulate a network error or server failure?

```typescript
// Connection refused / network error
cy.intercept('POST', '/api/payments', { forceNetworkError: true }).as('networkError');

// Server error response
cy.intercept('GET', '/api/products', {
  statusCode: 500,
  body: { error: 'Internal server error' },
}).as('serverError');

// Timeout simulation
cy.intercept('GET', '/api/data', (req) => {
  req.reply((res) => { res.setDelay(30000); }); // longer than app timeout
}).as('timeout');
```

Test that the UI handles each error type with appropriate messaging, that retry logic triggers when configured, and that the application does not crash or show blank screens on server failures.

#### Q051. How do you assert that a request was made with specific headers or body?

```typescript
cy.intercept('POST', '/api/orders').as('createOrder');
cy.get('[data-cy="submit"]').click();
cy.wait('@createOrder').then(({ request }) => {
  expect(request.headers['content-type']).to.include('application/json');
  expect(request.headers['authorization']).to.match(/^Bearer /);
  expect(request.body.items).to.have.length(2);
  expect(request.body.currency).to.eq('USD');
});
```

Asserting request headers verifies authentication and content negotiation. Asserting request bodies verifies that the UI correctly serialises user input before sending. These assertions are especially valuable for payment and order flows where the exact request shape affects backend processing.

#### Q052. How do you handle multiple calls to the same endpoint?

Each `cy.wait('@alias')` consumes one call. For multiple calls to the same route: `cy.wait('@getProducts'); cy.wait('@getProducts')` waits for the first and second calls respectively. Or collect all calls: `cy.get('@getProducts.all').should('have.length', 2)`. To assert different responses for sequential calls, use a function handler that tracks call count:

```typescript
let callCount = 0;
cy.intercept('GET', '/api/refresh', (req) => {
  callCount++;
  req.reply(callCount === 1
    ? { fixture: 'token-valid.json' }
    : { fixture: 'token-refreshed.json' }
  );
}).as('refreshToken');
```

#### Q053. What is the difference between stubbing and spying on a network request?

Stubbing a request means intercepting it and returning a fake response — the real server is never called. Spying means intercepting the request to observe it but forwarding it to the real server with `req.continue()`. Stub for: controlled test data, eliminating external dependencies, simulating error scenarios. Spy for: verifying request shape and headers while testing against a real or contract-validated API. In a well-designed test suite, most E2E tests stub external dependencies while integration tests spy on internal service requests.

#### Q054. How do you wait for all pending network requests before asserting?

The idiomatic approach is to intercept specific requests and `cy.wait('@alias')` for each one. Avoid generic `cy.wait(1000)` — it is timing-based and fragile. If you cannot predict which requests will be made, use `cy.intercept()` with a broad pattern and wait for the pattern: `cy.intercept('/api/**').as('anyApi'); cy.wait('@anyApi')`. For multiple concurrent requests: `cy.wait(['@request1', '@request2', '@request3'])` waits for all three. The `cy.wait()` approach makes the test's dependency on network activity explicit and observable in the command log.

#### Q055. How do you test WebSocket connections in Cypress?

Cypress can intercept WebSocket upgrade requests: `cy.intercept('GET', '/socket.io/**').as('wsUpgrade')`. For asserting WebSocket message payloads in tests, use Cypress's `cy.task()` to run a WebSocket client in Node.js and collect messages, then assert in the test. For stubbing WebSocket behavior, some libraries can be intercepted at the JavaScript level using spies on the WebSocket constructor. Full WebSocket simulation is complex — consider testing real-time features with a controlled test server that emits predictable events, asserting the UI's response rather than the protocol.

#### Q056. How do you test a third-party authentication flow (OAuth/SSO)?

Avoid navigating to the third-party provider in tests — it is slow, prone to rate limiting, and outside your control. Instead, bypass the OAuth flow by seeding a valid session token directly. Use `cy.request()` to call your own auth endpoint that accepts a test-mode token, or use `cy.setCookie()` and `cy.window().then(win => win.localStorage.setItem('token', testToken))` to set session state directly. Then intercept any calls to the token validation endpoint and return a successful response. Test the actual OAuth flow in a small number of dedicated integration tests on a controlled environment, not in the general regression suite.

#### Q057. How do you intercept GraphQL requests?

GraphQL uses a single endpoint (`/graphql`) with operation names in the request body. Intercept by matching the body:

```typescript
cy.intercept('POST', '/graphql', (req) => {
  if (req.body.operationName === 'GetProducts') {
    req.reply({ fixture: 'graphql-products.json' });
  } else {
    req.continue();
  }
}).as('graphql');
```

Or use the `cypress-graphql-mock` or `msw` (Mock Service Worker) library for more sophisticated GraphQL mocking. The key challenge with GraphQL is that multiple operations share the same URL — route by operation name to avoid intercepting unrelated queries.

#### Q058. How do you test pagination with network intercepts?

Stub each page request with a different fixture:

```typescript
let page = 1;
cy.intercept('GET', '/api/orders*', (req) => {
  const url = new URL(req.url);
  const pageNum = parseInt(url.searchParams.get('page') ?? '1');
  req.reply({ fixture: `orders-page-${pageNum}.json` });
}).as('getOrders');

cy.visit('/orders');
cy.wait('@getOrders'); // page 1 loaded
cy.findAllByRole('row').should('have.length', 10);
cy.findByRole('button', { name: /next/i }).click();
cy.wait('@getOrders'); // page 2 loaded
cy.findAllByRole('row').should('have.length', 5); // last page has fewer
```

Create fixture files for each page state. Test boundary pages: first page (prev button disabled), last page (next button disabled), empty results page.

#### Q059. How do you test file downloads with Cypress?

Cypress does not natively support asserting downloaded file content in the browser. Use `cy.task()` to check the filesystem: define a task in `setupNodeEvents` that reads the download directory and returns the filename or content. Then assert the task result:

```typescript
// In setupNodeEvents:
on('task', {
  checkDownloads(filename: string) {
    const downloadPath = path.join(Cypress.config('downloadsFolder'), filename);
    return fs.existsSync(downloadPath) ? fs.readFileSync(downloadPath, 'utf8') : null;
  },
});

// In test:
cy.findByRole('button', { name: /export csv/i }).click();
cy.task('checkDownloads', 'orders-export.csv').should('include', 'Order ID');
```

Set `downloadsFolder` in `cypress.config.ts` for consistent download location.

#### Q060. How do you assert that no unexpected network requests were made?

Intercept a broad pattern and collect calls at the end:

```typescript
cy.intercept('/api/**').as('allApiCalls');
// perform test actions
cy.get('@allApiCalls.all').then((calls) => {
  const unexpectedCalls = calls.filter(call =>
    !['GET /api/products', 'POST /api/cart'].includes(`${call.request.method} ${new URL(call.request.url).pathname}`)
  );
  expect(unexpectedCalls).to.have.length(0);
});
```

This pattern catches double-submit bugs (same request made twice), analytics events that should not fire under certain conditions, and unintentional API calls triggered by side effects.

---

## Chapter 5 - Fixtures, Custom Commands, and Test Organisation

#### Q061. What are Cypress fixtures and how do you use them?

Fixtures are static data files — typically JSON, but can be any format — stored in `cypress/fixtures/`. They represent known, deterministic test data. Access them with `cy.fixture('filename')` which yields the parsed content, or reference them in `cy.intercept()` with `{ fixture: 'filename.json' }`. Organise fixtures by domain: `fixtures/users/admin.json`, `fixtures/orders/pending.json`, `fixtures/products/empty-catalog.json`. Fixtures should represent specific, named scenarios — not generic "test data." The fixture name should describe the scenario it represents, not the data structure.

#### Q062. How do you load fixture data into a test variable?

```typescript
describe('Order management', () => {
  let order: OrderFixture;

  before(() => {
    cy.fixture('orders/pending').then((data) => {
      order = data;
    });
  });

  it('displays the order ID', () => {
    cy.intercept('GET', `/api/orders/${order.id}`, { fixture: 'orders/pending.json' });
    cy.visit(`/orders/${order.id}`);
    cy.findByTestId('order-id').should('have.text', order.id);
  });
});
```

Fixtures loaded in `before` or `beforeEach` are available via closure. Alternatively, use `cy.fixture().as('alias')` and access with `cy.get('@alias')` in each test.

#### Q063. What is a Cypress custom command and when should you create one?

A custom command encapsulates a reusable sequence of Cypress commands behind a named, documented interface. Create one when: the same sequence of commands appears in three or more tests, the sequence represents a user-level action (login, add to cart, fill form), or the sequence requires setup logic that should be centralised. Add custom commands to `cypress/support/commands.ts` and declare types in `cypress/support/index.d.ts` for TypeScript autocomplete. The interface should be user-centric and readable: `cy.loginAs('admin')`, `cy.addProductToCart('SKU-001')`, `cy.completeCheckout({ card: 'valid' })`.

#### Q064. How do you write a custom command with TypeScript type declarations?

```typescript
// cypress/support/commands.ts
Cypress.Commands.add('loginAs', (role: 'admin' | 'user') => {
  cy.request('POST', '/api/auth/login', {
    email: Cypress.env(`${role}Email`),
    password: Cypress.env(`${role}Password`),
  }).then(({ body }) => {
    window.localStorage.setItem('auth_token', body.token);
  });
});

// cypress/support/index.d.ts
declare namespace Cypress {
  interface Chainable {
    loginAs(role: 'admin' | 'user'): Chainable<void>;
  }
}
```

Type declarations enable autocomplete and type checking for custom commands across the entire test suite. Without them, TypeScript will error on `cy.loginAs()` calls.

#### Q065. How do you organise test files in a large Cypress project?

Organise by feature area rather than test type:

```text
cypress/
  e2e/
    auth/           login.cy.ts, logout.cy.ts, password-reset.cy.ts
    checkout/       cart.cy.ts, payment.cy.ts, confirmation.cy.ts
    products/       search.cy.ts, pdp.cy.ts, reviews.cy.ts
    account/        profile.cy.ts, orders.cy.ts, settings.cy.ts
  component/
    Button.cy.tsx, Modal.cy.tsx, CartItem.cy.tsx
  fixtures/
    auth/, orders/, products/, users/
  support/
    commands.ts, e2e.ts, component.ts, index.d.ts
  plugins/
    index.ts
```

Each spec file should test a single feature or user journey. Avoid monolithic spec files with 50+ tests — they are slow, have high test count per failure, and are difficult to maintain. Group related specs with shared `beforeEach` hooks in the same file.

#### Q066. What is the `cypress/support/e2e.ts` file used for?

`cypress/support/e2e.ts` is automatically loaded before every E2E spec. It is used for global setup: importing custom commands (`import './commands'`), configuring global `beforeEach` hooks (clearing cookies, intercepting analytics), importing third-party plugins (`import 'cypress-axe'`, `import '@testing-library/cypress/add-commands'`), and configuring global exception handling. Keep it lean — global setup that runs for every test adds to the total execution time. Prefer spec-level or test-level setup for concerns that only apply to a subset of tests.

#### Q067. How do you handle global test configuration versus test-specific configuration?

Global configuration belongs in `cypress.config.ts` (base URL, timeouts, retries, viewport) and `cypress/support/e2e.ts` (commands, plugins). Spec-level configuration overrides global settings for a specific file using `Cypress.config()` or the `testIsolation` flag. Test-level configuration uses `Cypress.config()` inside a test or `cy.viewport()` for specific viewport settings. The principle is: make reasonable defaults globally, override surgically at spec or test level. A test that requires a 1200x800 viewport should set it in that spec, not globally.

#### Q068. What is `testIsolation` and when would you disable it?

`testIsolation: true` (default in Cypress 12+) clears cookies, localStorage, and sessionStorage between each test. This ensures tests are independent and do not bleed state. `testIsolation: false` preserves state between tests in a spec, enabling faster login-once-per-spec patterns. Disable it only when tests in a spec represent a sequential workflow where each step builds on the previous one. Even then, document the dependency explicitly. Enabling `cy.session()` is usually a better solution than disabling test isolation — it provides caching without state bleeding.

#### Q069. How do you share test utilities across multiple spec files?

Create utility modules in `cypress/support/utils/` and import them directly in spec files:

```typescript
// cypress/support/utils/date-helpers.ts
export function formatOrderDate(date: Date): string {
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// In spec:
import { formatOrderDate } from '../support/utils/date-helpers';
```

Utility functions that do not use Cypress commands should be plain TypeScript modules, not custom commands. Custom commands are for Cypress command queue integrations; utility functions are for pure logic and data transformation.

#### Q070. How do you tag or categorise Cypress tests for selective execution?

Use `@cypress/grep` plugin to add tags via test title: `it('completes checkout @smoke @payment', ...)`. Run specific tags: `cypress run --env grep=@smoke`. Organise by spec file path for broader grouping: `cypress run --spec 'cypress/e2e/auth/**'`. For CI pipelines, define suite configurations in `package.json`: `"test:smoke": "cypress run --env grep=@smoke"`. Tagging enables running a subset of tests without maintaining separate config files for each subset.

#### Q071. How do you share fixtures across multiple spec files?

Place shared fixture files in `cypress/fixtures/` and reference them by name. For fixtures used by many specs, load them once in `cypress/support/e2e.ts` using a `before` hook that stores data on `Cypress.env()` or a module-level variable. For spec-specific fixtures, import them directly with `cy.fixture('file').as('alias')`. Avoid duplicating fixture JSON — if two specs need similar data, extract the common shape to a base fixture and merge overrides in each test using `{ ...base, ...override }`.

#### Q072. How do you generate dynamic fixture data in Cypress?

Use a `cy.task()` that calls a server-side data factory (Faker.js, factories from your test setup) and returns generated data. Store the result as an alias: `cy.task('createUser').as('user')`. Alternatively, build the data in the test using JavaScript: `const user = { email: \`user+\${Date.now()}@test.com\`, name: 'Test User' }`. Dynamic data prevents tests from depending on hardcoded IDs that may not exist in all environments.

#### Q073. How do you write a Cypress plugin and when should you extract logic to `setupNodeEvents`?

Extract logic to `setupNodeEvents` when it requires Node.js APIs unavailable in the browser: file system operations (`fs.readFile`), database queries, environment variable injection, or spawning child processes. Use `on('task', { ... })` to expose these as `cy.task()` calls. Keep `setupNodeEvents` focused — avoid business logic there. If a plugin grows beyond ~50 lines, extract it to a separate module and import it: `require('./plugins/db-tasks')(on, config)`.

#### Q074. How do you handle environment-specific test data in Cypress?

Define environment-specific values in `cypress.env.json` (gitignored) for local development and inject them via CI environment variables: `CYPRESS_API_URL=https://staging.api.com cypress run`. Access them with `Cypress.env('API_URL')`. Never hardcode environment-specific URLs, credentials, or feature flags in spec files — this makes specs portable across environments without modification. Use a `cypress/config/` directory with per-environment config files and merge them in `cypress.config.ts` based on `process.env.ENV`.


#### Q075. How do you prevent test pollution between specs?

Rely on Cypress's `testIsolation` for cookie and storage clearing. Manage database state with `cy.task()` cleanup hooks or API teardown calls in `afterEach`. Never let one test create data that another test reads without an explicit fixture or intercept — shared live data creates invisible test dependencies. For tests that create records (orders, users), either intercept the create request or clean up in `afterEach` via `cy.request()` to a delete endpoint. Run the suite in random order periodically to detect hidden order dependencies.

---

## Chapter 6 - Authentication, Sessions, and State Management

#### Q076. What is `cy.session()` and why is it the recommended auth strategy?

`cy.session()` caches and restores browser session state (cookies, localStorage, sessionStorage) between tests. When called with the same session ID, Cypress restores the cached state instead of re-running the setup function, making login O(1) across tests in the same run rather than O(n). The cache persists across specs within a single run when `cacheAcrossSpecs: true` is set. This eliminates the largest source of E2E test slowness: UI login before every test. Use one `cy.session()` call per user role (admin, user, viewer) and share the cached session across all tests requiring that role.

#### Q077. How do you set up `cy.session()` for a token-based authentication system?

```typescript
Cypress.Commands.add('loginAs', (role: 'admin' | 'user') => {
  cy.session(
    ['user', role],
    () => {
      cy.request({
        method: 'POST',
        url: `${Cypress.env('apiUrl')}/auth/login`,
        body: {
          email: Cypress.env(`${role}Email`),
          password: Cypress.env(`${role}Password`),
        },
      }).then(({ body }) => {
        window.localStorage.setItem('auth_token', body.accessToken);
        window.localStorage.setItem('refresh_token', body.refreshToken);
      });
    },
    {
      validate() {
        const token = window.localStorage.getItem('auth_token');
        expect(token).to.not.be.null;
      },
      cacheAcrossSpecs: true,
    }
  );
});
```

The `validate` function runs before restoring a cached session — if validation fails, Cypress re-runs the setup function to get a fresh session.

#### Q078. How do you test authorization — that certain users cannot access certain resources?

```typescript
it('prevents a viewer from accessing the admin panel', () => {
  cy.loginAs('viewer');
  cy.visit('/admin', { failOnStatusCode: false });
  cy.url().should('include', '/403');
  cy.findByRole('heading', { name: /access denied/i }).should('be.visible');
});

it('prevents API access for viewer role', () => {
  cy.loginAs('viewer');
  cy.request({
    method: 'GET',
    url: '/api/admin/users',
    failOnStatusCode: false,
  }).its('status').should('eq', 403);
});
```

Test authorization at both the UI level (redirect/error page) and the API level (correct HTTP status). UI-only authorization tests can miss cases where the API is unprotected even when the UI hides the control.

#### Q079. How do you handle cookie-based authentication?

Set cookies directly without UI login: `cy.setCookie('session', 'test-session-value', { secure: true, httpOnly: false })`. For HttpOnly cookies (cannot be set via JavaScript), use `cy.request()` to the login endpoint which returns the `Set-Cookie` header — Cypress automatically stores cookies from `cy.request()` responses. Validate the session: `cy.getCookie('session').should('have.property', 'value').and('not.be.empty')`. Clear session between tests: `cy.clearCookies()` (included automatically with `testIsolation: true`).

#### Q080. How do you test token expiry and session refresh?

```typescript
it('refreshes the token transparently on expiry', () => {
  cy.loginAs('user');

  // Simulate token near-expiry by manipulating localStorage
  cy.window().then(win => {
    const expiredToken = createExpiredToken(); // helper that creates a past-expiry JWT
    win.localStorage.setItem('auth_token', expiredToken);
  });

  cy.intercept('POST', '/api/auth/refresh').as('refreshToken');
  cy.visit('/dashboard');
  cy.wait('@refreshToken').its('response.statusCode').should('eq', 200);
  cy.findByRole('heading', { name: /dashboard/i }).should('be.visible');
});
```

Test the full session expiry flow: expired token → refresh attempt → success path and failure path (refresh also expired → redirect to login).

#### Q081. How do you test multi-user scenarios in Cypress?

Cypress supports only one browser session per test. For multi-user scenarios (user A sends an invite, user B accepts): use `cy.request()` to perform one user's actions at the API level while testing the other user's UI experience. Example: user A's invitation is sent via `cy.request()` as a setup action, then the test verifies user B's UI receives and can act on the invite. Alternatively, use `cy.session()` to switch between user sessions within a test — but manage state carefully to avoid session contamination.

#### Q082. How do you clear application state between tests?

Use a combination of: `testIsolation: true` (clears browser storage and cookies), API teardown via `cy.request()` in `afterEach` for server-side state, and database reset tasks via `cy.task()` for integration environments. For environments without a teardown API: use unique test data namespaced by test run ID (`user_${Date.now()}@test.com`) so each test run's data does not conflict with previous runs. Never rely on cleaning up in `after()` — if a test fails, `after()` may not run or may run in an unexpected state.

#### Q083. How do you test user preferences and application settings?

Store preferences in fixtures and intercept the settings endpoint: `cy.intercept('GET', '/api/preferences', { fixture: 'prefs/dark-mode-on.json' })`. For localStorage-based preferences: set them directly in `beforeEach` via `cy.window()`. Test that preferences are persisted: after changing a setting via UI, intercept the save request and assert the payload. Test that preferences are applied: after setting dark mode on, assert the root element has the correct class or CSS variable. Test preference reset: after resetting to defaults, assert the default configuration is applied.

#### Q084. How do you test feature flags in Cypress?

Intercept the feature flag endpoint and return controlled flag values: `cy.intercept('GET', '/api/feature-flags', { feature_checkout_v2: true, feature_new_nav: false })`. For client-side feature flag libraries (LaunchDarkly, Unleash): stub at initialization or use the library's test mode. Test both enabled and disabled states for each flagged feature. Ensure flagged UI elements do not appear when the flag is off. Use dedicated fixtures for flag state scenarios rather than modifying a single flags fixture across tests.

#### Q085. How do you manage `cy.session()` cache invalidation?

The session ID is the first argument to `cy.session()` — the same ID restores the same cached session. Include the user role, environment, and any relevant state in the session ID: `cy.session(['login', role, Cypress.env('environment')], ...)`. To force a fresh session for a specific test, use a unique ID: `cy.session(['login', role, 'fresh', Date.now()], ...)`. When the auth implementation changes (different token format, new fields), the old cached sessions become invalid — update the session ID or implement robust validation that detects stale sessions.

#### Q086. How do you test logout behavior?

```typescript
it('invalidates the session on logout', () => {
  cy.loginAs('user');
  cy.visit('/dashboard');
  cy.findByRole('heading', { name: /dashboard/i }).should('be.visible');

  cy.intercept('POST', '/api/auth/logout').as('logout');
  cy.findByRole('button', { name: /log out/i }).click();
  cy.wait('@logout').its('response.statusCode').should('eq', 200);

  cy.url().should('include', '/login');
  cy.getCookie('session').should('be.null');
  expect(window.localStorage.getItem('auth_token')).to.be.null;

  // Verify protected route is inaccessible after logout
  cy.visit('/dashboard', { failOnStatusCode: false });
  cy.url().should('include', '/login');
});
```

Verify that logout clears both client-side state and server-side session invalidation.

#### Q087. How do you test concurrent session behavior?

Test that a login from a second device invalidates the first session (if that is the policy): use `cy.request()` to authenticate a second session, then attempt an authenticated action in the first (browser) session and assert the expected response (logout redirect, 401, or session invalidation message). Test that simultaneous sessions are permitted if that is the policy: authenticate the same user twice via `cy.request()` and verify both tokens are valid.

#### Q088. How do you test the "remember me" functionality?

```typescript
it('persists session after browser restart with remember-me checked', () => {
  cy.intercept('POST', '/api/auth/login').as('login');
  cy.visit('/login');
  cy.findByLabelText(/email/i).type(Cypress.env('userEmail'));
  cy.findByLabelText(/password/i).type(Cypress.env('userPassword'));
  cy.findByRole('checkbox', { name: /remember me/i }).check();
  cy.findByRole('button', { name: /sign in/i }).click();
  cy.wait('@login').its('response.body').should('have.property', 'longLivedToken');
  cy.getCookie('session').should('have.property', 'expiry').and('be.above', Date.now() / 1000 + 86400);
});
```

Assert that the remember-me option produces a long-lived token or cookie, and that without it the session expires at browser close.

#### Q089. How do you test multi-factor authentication flows?

For TOTP-based MFA: use a test-mode secret to generate the current TOTP code in a `cy.task()` using the `otplib` library, then enter it in the MFA input. For SMS/email codes: stub the verification endpoint — intercept `/api/auth/verify-mfa` and accept any code in test mode, or use a fixture code configured in the test environment. Always test: correct code → authenticated; incorrect code → error with retry; expired code → error; maximum attempts reached → lockout. Test the fallback path (backup codes or recovery options) with a separate test scenario.

#### Q090. How do you handle session state in parallel test execution?

Parallel Cypress runs execute in separate browser processes with independent storage — no session sharing between runners. The risk is that multiple parallel tests target the same test user account, causing conflicts (e.g., one test logs in while another logs out the same account). Mitigate with: pool of test user accounts (one per parallel worker, injected via `CYPRESS_WORKER_INDEX`), unique API tokens per test run, or stateless API-level authentication via seeded tokens. The simplest approach: create a different user account for each parallel shard.

---

## Chapter 7 - Component Testing with Cypress

#### Q091. What is Cypress component testing?

Cypress component testing mounts React, Vue, Angular, Svelte, or other framework components directly into a real browser without a full application stack. Unlike unit tests (which use JSDOM and mocked rendering), component tests run in a real browser with the real DOM, real CSS, and real browser APIs. Unlike E2E tests, they do not require a running application server. Component tests sit between unit and E2E: they validate component rendering, interactions, props, events, and accessibility in isolation with the full fidelity of a real browser.

#### Q092. How do you set up Cypress component testing for a React project?

Install: `npm install --save-dev cypress @cypress/react`. In `cypress.config.ts`:

```typescript
component: {
  devServer: {
    framework: 'react',
    bundler: 'vite', // or 'webpack'
  },
  specPattern: 'src/**/*.cy.{ts,tsx}',
}
```

Create `cypress/support/component.ts` for component-specific global setup (importing CSS, configuring Testing Library, mounting utilities). Run component tests with `cypress open --component` or `cypress run --component`. Component specs live alongside their components (`Button.cy.tsx` next to `Button.tsx`) or in a `__tests__` directory.

#### Q093. How do you mount and interact with a React component?

```typescript
import { mount } from 'cypress/react';
import { Button } from './Button';

describe('Button', () => {
  it('calls onClick when clicked', () => {
    const onClick = cy.stub().as('onClick');
    mount(<Button label="Submit" onClick={onClick} />);

    cy.findByRole('button', { name: /submit/i }).click();
    cy.get('@onClick').should('have.been.calledOnce');
  });

  it('is disabled when the disabled prop is passed', () => {
    mount(<Button label="Submit" disabled onClick={cy.stub()} />);
    cy.findByRole('button', { name: /submit/i }).should('be.disabled');
  });
});
```

`mount()` renders the component in a real browser context. After mounting, use all standard Cypress commands: `cy.get()`, `cy.findByRole()`, `cy.click()`, `cy.type()`, `cy.should()`.

#### Q094. How do you test component props and their visual effects?

Mount the component with different prop combinations and assert the rendered output:

```typescript
const variants = ['primary', 'secondary', 'danger'] as const;

variants.forEach((variant) => {
  it(`renders the ${variant} variant correctly`, () => {
    mount(<Button label="Click" variant={variant} />);
    cy.findByRole('button').should('have.class', `btn-${variant}`);
  });
});
```

For visual regression, use snapshot testing with `cy.matchImageSnapshot()` or Percy. Component tests are the right layer for thorough prop variation coverage — testing all variants at the E2E level would be expensive and fragile.

#### Q095. How do you test a component that fetches data?

Stub the data source at the component level. For components that use React Query, SWR, or similar data-fetching libraries: mock the fetching function using `cy.stub()` or intercept at the network level with `cy.intercept()` (works in component tests too). For Redux-connected components: wrap with a test store using a custom mount helper that provides a pre-populated store. Avoid testing the data-fetching logic itself in component tests — that belongs in unit tests or API tests. Test how the component renders and behaves given specific data states: loading, loaded with data, empty, error.

#### Q096. How do you test component events and callbacks?

```typescript
it('emits the correct event payload on form submission', () => {
  const onSubmit = cy.stub().as('onSubmit');
  mount(<ContactForm onSubmit={onSubmit} />);

  cy.findByLabelText(/name/i).type('Alice');
  cy.findByLabelText(/email/i).type('alice@example.com');
  cy.findByRole('button', { name: /send/i }).click();

  cy.get('@onSubmit').should('have.been.calledOnceWith', {
    name: 'Alice',
    email: 'alice@example.com',
  });
});
```

`cy.stub()` creates a spy that can also control return values. When testing callbacks, assert both that they were called and what they were called with — not just that the button was clicked.

#### Q097. How do you test component accessibility in Cypress component tests?

```typescript
import 'cypress-axe';

it('has no accessibility violations', () => {
  mount(<LoginForm onSubmit={cy.stub()} />);
  cy.injectAxe();
  cy.checkA11y();
});

it('associates labels with inputs correctly', () => {
  mount(<LoginForm onSubmit={cy.stub()} />);
  cy.findByLabelText(/email address/i).should('exist');
  cy.findByLabelText(/password/i).should('exist');
});
```

Component tests are the most efficient layer for accessibility testing — you can test every component variant and state without the overhead of full E2E navigation. Run `cy.checkA11y()` on all critical components in the regression suite.

#### Q098. What should be tested in component tests versus E2E tests?

Component tests: individual component rendering across all prop variations, component interaction (clicks, keyboard, form input), event emission, loading/error/empty states, accessibility, and visual snapshot baselines. E2E tests: complete user journeys that span multiple components and pages, authentication flows, third-party integrations, real API interactions, and cross-page navigation. The rule: if the behavior being tested lives entirely within one component's responsibility, it belongs in a component test. If it requires the interaction of multiple components, pages, or services, it belongs in an E2E test.

#### Q099. How do you use `cy.mount()` with React Context and providers?

Create a custom mount command that wraps components with required providers:

```typescript
// cypress/support/component.ts
import { ThemeProvider } from './providers/ThemeProvider';
import { AuthProvider } from './providers/AuthProvider';

Cypress.Commands.add('mountWithProviders', (component, options = {}) => {
  const { theme = 'light', user = null, ...mountOptions } = options;
  return cy.mount(
    <ThemeProvider theme={theme}>
      <AuthProvider initialUser={user}>
        {component}
      </AuthProvider>
    </ThemeProvider>,
    mountOptions
  );
});
```

This avoids wrapping every component test in boilerplate and ensures consistent provider configuration across the component test suite.

#### Q100. How do you test a component that uses browser APIs (localStorage, fetch, WebSockets)?

For localStorage: access via `cy.window().then(win => win.localStorage.setItem('key', 'value'))` before mounting, or `win.localStorage.getItem()` after interaction. For fetch: use `cy.intercept()` — it works in component tests. For APIs that cannot be intercepted: stub at the module level using `cy.stub(window, 'fetch')` or use `cy.task()` to set up mock services. Avoid testing the browser API implementation itself — test how the component responds to different API outcomes (successful fetch, network error, empty response).

---


#### Q101. How do you test a component that uses CSS animations or transitions?

Disable transitions in the test environment to make assertions deterministic. Add a global CSS override in `cypress/support/component.ts`: `Cypress.on('window:before:load', (win) => { win.document.body.style.cssText += 'transition: none !important; animation: none !important;' })`. For components that use JavaScript-driven animations (Framer Motion, GSAP), stub the animation library or mock `requestAnimationFrame`. Assert on the final state after the animation would complete, not during it.

#### Q102. How do you test a Vue or Angular component with Cypress?

For Vue: install `@cypress/vue` and import `mount` from it. Wrap the component in providers as needed: `cy.mount(MyComponent, { global: { plugins: [pinia, router] } })`. For Angular: install `@cypress/angular` and use `MountConfig` to provide services and modules: `cy.mount(MyComponent, { imports: [SharedModule], providers: [{ provide: MyService, useClass: MockMyService }] })`. The assertions are identical regardless of framework — Cypress's command API is framework-agnostic after mounting.

#### Q103. How do you share styles, design tokens, and global CSS in Cypress component tests?

Import your global stylesheet in `cypress/support/component.ts`: `import '../../src/styles/globals.css'`. For CSS-in-JS or design token libraries, import the provider wrapper in your mount helper. Create a custom `mountWithProviders` command that wraps the component in ThemeProvider, StoreProvider, and any other global context your app requires, so individual tests remain clean. This ensures component tests render identically to production.

#### Q104. How do you test a component's responsive behaviour across breakpoints?

Use `cy.viewport()` before mounting to simulate different screen widths: `cy.viewport('iphone-x'); cy.mount(NavBar)`. For a systematic approach, parameterise a test with `['mobile', 'tablet', 'desktop'].forEach(size => it(...))`. Assert that elements appear, collapse, or reorder as expected for each breakpoint. For pixel-perfect visual regression, use `cy.matchImage()` from `cypress-image-diff-js` to capture and compare screenshots at each viewport.

#### Q105. What is the performance trade-off between Cypress component tests and E2E tests?

Component tests are 5-20× faster than E2E tests because they skip server startup, navigation, authentication, and full application bootstrap — they mount a single component in isolation. They provide faster feedback on UI logic but do not verify the full user journey. Use component tests for: conditional rendering, event handlers, prop variations, loading/error states, and accessibility. Use E2E tests for: critical user journeys, cross-page flows, integration with real backend services, and checkout/payment flows where the full stack must be validated together.

## Chapter 8 - CI/CD Integration, Sharding, and Reporting

#### Q106. How do you run Cypress in a CI pipeline?

```yaml
# GitHub Actions example
- name: Run Cypress E2E Tests
  uses: cypress-io/github-action@v6
  with:
    browser: chrome
    record: true
    parallel: true
    group: 'E2E Tests'
  env:
    CYPRESS_RECORD_KEY: ${{ secrets.CYPRESS_RECORD_KEY }}
    CYPRESS_BASE_URL: ${{ vars.STAGING_URL }}
    CYPRESS_USER_EMAIL: ${{ secrets.CYPRESS_USER_EMAIL }}
    CYPRESS_USER_PASSWORD: ${{ secrets.CYPRESS_USER_PASSWORD }}
```

The official `cypress-io/github-action` handles dependency caching, browser installation, and result recording. Use `parallel: true` with multiple job instances to distribute tests across runners.

#### Q107. How do you shard Cypress tests without Cypress Cloud?

Without Cypress Cloud, distribute test files manually using a matrix strategy:

```yaml
strategy:
  matrix:
    container: [1, 2, 3, 4]
steps:
  - run: |
      SPECS=$(find cypress/e2e -name '*.cy.ts' | sort | \
        awk "NR % 4 == (${{ matrix.container }} - 1)")
      npx cypress run --spec "$SPECS"
```

Or use the `cypress-split` plugin, which automatically distributes spec files across workers based on file count or historical timing data without requiring Cypress Cloud.

#### Q108. How do you generate JUnit XML reports from Cypress?

Install: `npm install --save-dev mocha-junit-reporter cypress-multi-reporters`. Configure in `cypress.config.ts`:

```typescript
reporter: 'cypress-multi-reporters',
reporterOptions: {
  reporterEnabled: 'spec, mocha-junit-reporter',
  mochaJunitReporterReporterOptions: {
    mochaFile: 'cypress/results/junit-[hash].xml',
  },
},
```

Upload the XML files as CI artifacts. In GitHub Actions, use `dorny/test-reporter` to parse JUnit XML and add test annotations to PRs. JUnit output enables CI platforms to track test trends, show individual test results in the pipeline UI, and identify flaky tests over time.

#### Q109. How do you archive Cypress screenshots and videos as CI artifacts?

```yaml
- uses: actions/upload-artifact@v4
  if: failure()
  with:
    name: cypress-artifacts-${{ matrix.container }}
    path: |
      cypress/screenshots/
      cypress/videos/
    retention-days: 7
```

Upload on failure only to save storage. Videos are expensive — consider `video: false` in CI and only enabling screenshots. For failed tests, screenshots are more diagnostic than videos in most scenarios. Include the shard/container number in the artifact name to avoid conflicts between parallel jobs.

#### Q110. How do you set up automatic retry for flaky tests in CI?

Configure retries in `cypress.config.ts`: `retries: { runMode: 2, openMode: 0 }`. This retries failing tests up to 2 times before marking them as failed. In the test report, retried-then-passing tests are flagged as "flaky" — use this signal to identify tests that need investigation. Do not set `runMode` above 3 — it signals that the tests are too unreliable to trust even with retries. Retries are a containment measure, not a fix. Every test that retries before passing should have a tracking issue.

#### Q111. How do you cache Cypress binary and node_modules in GitHub Actions?

The `cypress-io/github-action` handles caching automatically when `install: true` and `cache-key` are configured. For manual configuration:

```yaml
- uses: actions/cache@v4
  with:
    path: |
      ~/.cache/Cypress
      node_modules
    key: cypress-${{ runner.os }}-${{ hashFiles('package-lock.json') }}
    restore-keys: cypress-${{ runner.os }}-
```

The Cypress binary (~200MB) is the largest cache item. Without caching, every CI run downloads it from the internet. With caching, cold start time for Cypress drops from 60–90 seconds to under 5 seconds on cache hits.

#### Q112. How do you run Cypress component tests in CI?

```yaml
- name: Run Component Tests
  run: npx cypress run --component --browser chrome
- uses: actions/upload-artifact@v4
  if: failure()
  with:
    name: component-test-screenshots
    path: cypress/screenshots/
```

Component tests require the application's bundler (Vite or Webpack) but not a running server. They are faster than E2E tests and can run on every PR without staging deployment. Separate component tests from E2E tests in the CI pipeline — run component tests earlier in the pipeline to get faster feedback on component-level regressions.

#### Q113. How do you set a Cypress base URL dynamically for different environments?

Pass the base URL via environment variable: `CYPRESS_BASE_URL=https://staging.myapp.com npx cypress run`. Access in tests via `cy.visit('/')` (uses `baseUrl`) or `cy.visit(Cypress.config('baseUrl') + '/path')`. In `cypress.config.ts`: `e2e: { baseUrl: process.env.CYPRESS_BASE_URL ?? 'http://localhost:3000' }`. For pipeline environments: define the URL as a CI variable (GitHub Actions `vars.STAGING_URL`) and inject via `env` in the workflow file. Never hardcode environment URLs in test files.

#### Q114. How do you parallelize Cypress tests without Cypress Cloud using self-hosted infrastructure?

1. Split spec files into N groups and run each group on a separate machine: `SPECS_GROUP_1="cypress/e2e/auth/**" SPECS_GROUP_2="cypress/e2e/checkout/**"`.
2. Use `cypress-split` npm package which splits specs by count or by timing data from a previous run stored as an artifact.
3. Use a matrix strategy in GitHub Actions where each matrix job receives a shard index and uses modulo arithmetic to select its spec files.
4. Collect all test result JUnit XML files from each shard and merge before reporting.

Without Cypress Cloud, timing-based distribution requires saving and loading timing data across runs — achievable with CI artifact upload/download patterns.

#### Q115. How do you run Cypress tests against a preview/ephemeral deployment?

Wait for the deployment to be ready, then run Cypress against the deployment URL:

```yaml
jobs:
  deploy-preview:
    outputs:
      preview_url: ${{ steps.deploy.outputs.url }}
    steps:
      - id: deploy
        run: echo "url=$(deploy-command --output url)" >> $GITHUB_OUTPUT

  cypress-e2e:
    needs: deploy-preview
    steps:
      - uses: cypress-io/github-action@v6
        env:
          CYPRESS_BASE_URL: ${{ needs.deploy-preview.outputs.preview_url }}
```

This pattern ensures E2E tests run against the exact build being reviewed, not a stale staging environment.

#### Q116. How do you integrate Cypress results with Slack or other notification systems?

Use `cypress-slack-reporter` or a custom `after:run` event in `setupNodeEvents`:

```typescript
on('after:run', (results) => {
  if (results.totalFailed > 0) {
    // Call Slack webhook via node-fetch or axios
    return notifySlack({
      text: `Cypress: ${results.totalFailed} tests failed`,
      attachments: results.runs.flatMap(run =>
        run.tests.filter(t => t.state === 'failed').map(t => ({
          title: t.title.join(' > '),
          text: t.displayError,
          color: 'danger',
        }))
      ),
    });
  }
});
```

Send notifications only on meaningful events — test failures on main branch, not on every PR failure. Include: failure count, test names, screenshot links, and pipeline run URL.


#### Q117. How do you manage Cypress test configuration across multiple environments in CI?

Create per-environment config files — `cypress.staging.config.ts`, `cypress.production.config.ts` — each extending a base config. Run with: `cypress run --config-file cypress.staging.config.ts`. Store sensitive values (API keys, credentials) as CI secrets and inject via environment variables (`CYPRESS_API_KEY`). In the config file, merge: `env: { ...baseEnv, apiKey: process.env.CYPRESS_API_KEY }`. This pattern keeps a single spec codebase runnable across dev, staging, and production without modification.

#### Q118. How do you implement a quality gate that blocks merges when Cypress tests fail?

In GitHub Actions, set `on: [pull_request]` and configure the Cypress job as a required status check in the branch protection rules. Return a non-zero exit code on failure (Cypress does this by default). For more granular gates, parse the JUnit XML output: fail only on failures in critical paths (smoke suite) and warn on failures in exploratory suites. Add `--reporter-options` to split reports: `cypress run --reporter junit --reporter-options "mochaFile=results/[hash].xml"`. Gate merges only on the smoke suite to avoid blocking PRs for flaky integration tests.

#### Q119. How do you automatically detect and quarantine flaky tests in CI?

Run the full suite with `--record` (Cypress Cloud) to capture historical pass rates; Cypress Cloud's flaky test detection flags tests that pass and fail within the same run. For self-hosted setups: parse JUnit XML across the last 10 runs with a script that calculates per-test failure rates. Tests failing less than 30% but more than 0% are quarantine candidates. Quarantine by tagging with `@flaky` and running them in a non-blocking separate job: failures generate a Slack notification but do not block the merge. Schedule monthly flaky test review sprints to fix or delete quarantined tests.

#### Q120. How do you handle Cypress test timeouts in CI?

CI runners are often slower than local machines due to shared resources. Increase `defaultCommandTimeout` for CI: `defaultCommandTimeout: process.env.CI ? 8000 : 4000`. Use `pageLoadTimeout` for slow server responses: `pageLoadTimeout: 60000`. For specific slow operations, override per-command: `cy.get('[data-cy="report"]', { timeout: 15000 })`. Do not blindly increase global timeouts — profile which commands are slow and optimize the root cause (faster app startup, optimised DB queries, reduced fixture size) before increasing timeouts.

---

## Chapter 9 - Debugging, Performance, and Flaky Test Management

#### Q121. How do you debug a failing Cypress test locally?

Open `cypress open` and run the specific failing test. Use the command log to time-travel to each step and inspect DOM state. Add `cy.pause()` to stop execution at a specific point and interact with the browser. Use `.debug()` to print the current subject to the console: `cy.get('[data-cy="btn"]').debug()`. For network issues: open DevTools in the Cypress browser and inspect the Network tab. Use `cy.log()` to add messages to the command log: `cy.log('Current user:', Cypress.env('userEmail'))`. Check `.only` on a specific test to isolate it: `it.only(...)`.

#### Q122. How do you use `cy.pause()` and `cy.debug()` effectively?

`cy.pause()` halts test execution and opens an interactive mode where you can use the browser DevTools, inspect DOM state, and resume execution with a click. It is the fastest way to investigate what state the application is in at a specific test step. `cy.debug()` logs the current Cypress subject to the browser console and pauses execution, allowing you to inspect the yielded object. Both are development tools only — remove them before committing. Use `cy.log()` instead for persistent diagnostic messages in CI logs.

#### Q123. How do you identify and fix a flaky Cypress test?

Start by reproducing the flake: `cypress run --spec path/to/spec.cy.ts --headless` multiple times in succession. Capture the command log and screenshot on failure by ensuring `screenshotOnRunFailure: true`. Classify the flake: timing issue (element not yet present), network non-determinism (real API returns different data), test isolation failure (state from previous test), or selector fragility (element structure changed). For timing: replace `cy.wait(1000)` with `cy.wait('@networkAlias')` or add `.should('be.visible')` assertion. For state: add explicit cleanup in `afterEach`. For selector fragility: add `data-cy` attribute.

#### Q124. What are common causes of Cypress test flakiness?

Race conditions between rendering and assertion: the component renders asynchronously and the assertion fires before the final state. Fix: assert on the loaded state, not the loading state. Timing-based waits (`cy.wait(1000)`): they work locally but fail when the system is slower. Fix: wait on network events or DOM state changes. Shared test data: parallel tests read and write the same record. Fix: use unique data per test or per shard. Animations: CSS transitions delay element visibility. Fix: disable animations in test environment or use `transitionDuration: 0` in CSS test mode. Session leakage: cached `cy.session()` data is stale. Fix: add validation to detect and re-create stale sessions.

#### Q125. How do you disable animations for Cypress tests?

Add a global CSS override in the test environment:

```css
/* loaded only in test mode */
*, *::before, *::after {
  animation-duration: 0ms !important;
  transition-duration: 0ms !important;
}
```

Or inject via `cy.injectAxe()` hook: `cy.document().invoke('body.setAttribute', 'data-cypress', 'true')` and target with CSS `[data-cypress] * { animation: none !important; }`. In React: detect `window.Cypress` and disable animations. Cypress itself does not disable animations — you must handle this in the application or test configuration. Tests that rely on animated states (e.g., slide-in completion) should wait for the final state, not the animation.

#### Q126. How do you profile Cypress test performance?

Use `cypress run --reporter spec` to see per-test duration. Identify tests taking more than 10 seconds — they are candidates for optimisation. Enable `video: true` locally to review slow tests visually. Common performance issues: UI login in every test (fix with `cy.session()`), long `cy.visit()` with server cold start (fix with server warm-up in CI), large fixture files slowing intercept matching (fix with specific URL patterns), and `.type()` with `delay` option left enabled in CI (fix with `delay: 0` or remove). Profile the CI pipeline stage to identify whether slowness is in test execution, install, or browser startup.

#### Q127. How do you use Cypress's `cy.clock()` and `cy.tick()` to test time-dependent behavior?

```typescript
it('shows session expiry warning after 25 minutes of inactivity', () => {
  cy.loginAs('user');
  cy.clock(Date.now()); // freeze time at current moment
  cy.visit('/dashboard');

  cy.tick(25 * 60 * 1000); // advance 25 minutes
  cy.findByRole('dialog', { name: /session expiring/i }).should('be.visible');

  cy.tick(5 * 60 * 1000); // advance 5 more minutes
  cy.url().should('include', '/login'); // session expired
});
```

`cy.clock()` takes control of `Date`, `setTimeout`, `setInterval`, and `requestAnimationFrame`. `cy.tick()` advances the clock by milliseconds synchronously. This enables testing time-based behavior without actually waiting.

#### Q128. How do you test error boundaries and unhandled exceptions?

By default, Cypress fails the test on uncaught exceptions. To test that your error boundary handles specific errors gracefully:

```typescript
it('shows the error boundary UI when a component throws', () => {
  // Prevent Cypress from failing on the intentional error
  cy.on('uncaught:exception', (err) => {
    return !err.message.includes('Intentional test error');
  });

  cy.visit('/products');
  cy.window().then(win => {
    // Trigger the error via a test hook
    win.dispatchEvent(new CustomEvent('test:throw-error'));
  });

  cy.findByRole('heading', { name: /something went wrong/i }).should('be.visible');
  cy.findByRole('button', { name: /try again/i }).should('be.visible');
});
```

#### Q129. How do you manage Cypress test output in a CI environment with many failing tests?

Use `--reporter min` for compact output: only shows failures and summary. Use `cypress-terminal-report` plugin for structured logging. Archive the full Cypress HTML report as a CI artifact — it contains all test results, screenshots, and video links. For Slack or PR comment notifications, extract the failure summary from JUnit XML using a post-test script. Never scroll through raw terminal output to triage CI failures — the HTML report and artifact screenshots are the right diagnostic tools.

---


#### Q130. How do you use `cy.intercept()` to reproduce and debug production bugs?

Capture the exact network response that caused the production issue using browser DevTools or server logs, save it as a fixture file, then stub the endpoint: `cy.intercept('GET', '/api/orders', { fixture: 'buggy-orders.json' })`. This creates a deterministic reproduction without requiring the production database state. Combine with a specific app state (URL parameters, localStorage values) to recreate the full context. Once the bug is reproduced as a failing test, fix the code and verify the test passes — the test becomes a regression guard.

#### Q131. How do you profile and reduce Cypress test suite execution time?

Generate a timing report: `cypress run --reporter json > results.json`, then parse `results.runs[].tests[].duration`. Identify the slowest 20% of tests. Common optimisations: use `cy.session()` to eliminate repeated login (often 30-50% of total time), intercept slow external APIs with stubs, reduce `cy.wait()` for fixed durations by switching to network aliases. For the suite overall: enable parallelism across CI workers. Set `video: false` and `screenshotOnRunFailure: true` only (not for all tests) to reduce I/O time by 20-40%.

#### Q132. How do you test for memory leaks or performance regressions using Cypress?

Use `cy.window().then(win => win.performance.memory)` (Chrome only) to capture `usedJSHeapSize` before and after a repeated user action. If heap size grows unboundedly after N iterations, a leak is likely. For more structured performance testing, use the `cypress-audit` plugin to run Lighthouse: `cy.lighthouse({ performance: 80, 'first-contentful-paint': 2000 })`. Integrate Lighthouse runs in a dedicated CI job (not per PR — Lighthouse requires a stable environment) and alert when scores drop below thresholds.

#### Q133. How do you handle tests that fail only in specific browsers or operating systems?

Use `Cypress.isBrowser('firefox')` to conditionally skip or adapt assertions: `if (Cypress.isBrowser('firefox')) { cy.skipOn(true) }`. For OS-specific differences (font rendering, scrollbar size), use visual regression tolerances: increase the diff threshold for cross-OS comparisons. Run your full suite against Chrome (primary) and Firefox (secondary) in CI in separate jobs. Safari requires WebKit — use Playwright for Safari-specific coverage, since Cypress's WebKit support is still experimental. Document browser-specific test skips with a comment explaining why.

#### Q134. How do you implement custom retry logic beyond Cypress's built-in `retries` option?

For tests that have known intermittent setup issues (e.g., a third-party service that takes variable time to be ready), wrap the setup in a recursive `cy.task()` with an explicit retry loop in Node.js: poll the readiness endpoint up to N times with a delay before throwing. For E2E retries at the test level, use `cypress-recurse` to retry a Cypress command chain until it passes: `recurse(() => cy.get('[data-cy="status"]'), ($el) => $el.text() === 'Ready', { limit: 10, delay: 500 })`. Built-in `retries` is sufficient for DOM assertion flakes; custom logic is for infrastructure-level readiness.

#### Q135. How do you use Cypress smoke tests to validate post-deployment health?

Define a focused smoke suite (`cypress/e2e/smoke/`) covering only the 5-10 most critical user journeys (login, core feature, checkout). Tag them `@smoke`. Run immediately after every deployment: `cypress run --env grep=@smoke --config baseUrl=https://production.app.com`. The smoke suite should complete in under 3 minutes. On failure: trigger an automatic rollback pipeline or page the oncall engineer. Do not gate deployments on the full regression suite — smoke tests are the production-readiness signal; the full suite runs asynchronously.

## Chapter 10 - Senior Cypress Framework Design and System Design

#### Q136. How would you design a production-grade Cypress E2E framework for a large web application?

Start with the principles: isolation, speed, and actionable failures. Every test creates its own data via intercepts or factory methods — no shared state. Authentication is handled via `cy.session()` — no UI login per test. Network dependencies are stubbed using fixtures for deterministic results. The folder structure separates E2E specs by feature area, component tests alongside their components, and shared utilities in the support layer.

The test suite is split into three categories: smoke (20–30 critical path tests run on every PR, under 5 minutes), regression (full suite run nightly or on merge to main), and component (all component specs run on every PR, under 3 minutes). CI uses sharding to parallelize both the regression and component suites. All failures produce screenshot artifacts. `cy.checkA11y()` runs on critical pages as part of the regression suite. Flake rate is monitored via Cypress Cloud or a custom JUnit aggregator and reviewed in sprint retrospectives.

#### Q137. How would you migrate a Selenium test suite to Cypress?

Start with a risk-based selection: which Selenium tests are most valuable, most brittle, or most frequently run? Do not attempt a full migration at once. Begin with the 20–30 most critical E2E tests as Cypress rewrites, running both suites in parallel for a transition period. Identify Cypress equivalents for Selenium patterns: WebDriver → `cy.visit()`, `driver.findElement()` → `cy.get()`, explicit wait → Cypress auto-retry, `Actions` class → native `cy.click()`, `cy.type()`. Translate Page Objects to Cypress custom commands and shared utilities. Migrate one feature area at a time, deprecate Selenium tests as Cypress equivalents are stable.

#### Q138. How would you handle a Cypress suite that is growing too large and becoming slow?

Audit test distribution first: how many tests are E2E vs. component? A suite with 800 E2E tests and 50 component tests is likely over-testing at the expensive layer. Move stable, component-level behavior to component tests. Remove duplicate tests that test the same behavior at slightly different parameters — use parameterisation instead. Implement test categorization (smoke/regression) and move slow, low-change-risk tests from the PR pipeline to nightly. Add sharding. Set a maximum per-shard time budget (10 minutes) and refuse to add new E2E tests without demonstrating the suite stays within budget.

#### Q139. How would you design the fixture and data strategy for a complex multi-entity application?

Design fixtures around scenarios, not entities. A checkout fixture is not just `order.json` — it is `checkout-first-time-buyer.json`, `checkout-returning-buyer-with-saved-card.json`, `checkout-declined-payment.json`. Group fixtures by domain and scenario. Use TypeScript interfaces to type fixture data, enforced via `cy.fixture<OrderFixture>('orders/pending')`. For data that must be consistent across multiple intercepts (user ID referenced in order, address, and preference endpoints), use a fixture factory pattern: a TypeScript function that generates a consistent set of related fixtures with shared IDs.

#### Q140. How would you implement a Page Object Model equivalent in Cypress?

The Cypress equivalent of Page Object Model is custom commands and helper modules:

```typescript
// cypress/support/pages/checkout.ts
export const CheckoutPage = {
  visit: () => cy.visit('/checkout'),
  fillCard: (cardNumber: string) => {
    cy.findByLabelText(/card number/i).type(cardNumber);
  },
  fillExpiry: (expiry: string) => {
    cy.findByLabelText(/expiry/i).type(expiry);
  },
  fillCVV: (cvv: string) => {
    cy.findByLabelText(/cvv/i).type(cvv);
  },
  submit: () => cy.findByRole('button', { name: /place order/i }).click(),
  orderConfirmation: () => cy.findByRole('heading', { name: /order confirmed/i }),
};
```

Used in tests: `CheckoutPage.visit(); CheckoutPage.fillCard('4111...'); CheckoutPage.submit(); CheckoutPage.orderConfirmation().should('be.visible')`. Page modules are cleaner than Cypress custom commands for page-specific actions because they provide a clear namespace and return chainable selectors.

#### Q141. How would you test a micro-frontend architecture with Cypress?

Each micro-frontend team owns its component tests and its feature-area E2E tests. A central platform team owns the shell application tests that verify routing, navigation, and cross-micro-frontend workflows. For integration: test that the shell correctly loads each micro-frontend, that navigation between them works, and that shared state (auth, cart, user preferences) is consistent across boundaries. Use `cy.origin()` for micro-frontends served from different origins. Mock micro-frontend boundaries in unit and component tests; test real integration only in the platform-level E2E suite.

#### Q142. How would you design Cypress for a team practising trunk-based development?

In trunk-based development, all work merges to main frequently via short-lived branches. The Cypress suite must: run on every PR (smoke subset only, under 5 minutes), run the full regression suite on every merge to main, and gate production deployment on a passing post-deploy smoke test. Feature flags replace long-lived feature branches — Cypress tests use flag intercepts to test both enabled and disabled states without branching. Every PR must leave the suite green — a failing test on main blocks the next merge. Flaky tests are fixed within the same sprint they appear.

#### Q143. How would you evaluate whether a feature should be tested with Cypress versus unit tests?

Test with Cypress when: the behavior requires a rendered DOM and real user interaction, the scenario involves multiple components working together, the test validates a complete user journey or a critical path, or the behavior involves browser APIs (routing, storage, network). Test with unit tests when: the behavior is pure logic (calculation, transformation, validation), the component is isolated and does not depend on siblings, or the scenario tests many input variations that would be expensive to render. A good heuristic: if a product manager or user would describe it, test it with Cypress. If an engineer would describe it, test it with unit tests.

#### Q144. How would you handle Cypress Cloud costs in a cost-conscious organisation?

Evaluate what Cypress Cloud provides: parallelisation, recording, and flaky test analytics. Alternatives: `cypress-split` for parallelisation without Cypress Cloud, self-hosted artifact storage for screenshots and reports (GitHub Actions artifacts, S3), and a custom JUnit aggregator for flake analytics. The trade-off is engineering time to maintain these alternatives versus Cypress Cloud subscription cost. At low scale (under 500 test runs per month), Cypress Cloud free tier may be sufficient. At high scale, the cost is typically justified by the time saved in pipeline configuration and flake investigation.

#### Q145. How would you design a Cypress framework for accessibility-first development?

Embed `cy.checkA11y()` in the standard test template so every new test spec automatically checks accessibility. Build the component library tests to verify ARIA attributes, label associations, and keyboard navigation for every component. Use `findByRole()` and `findByLabelText()` exclusively — if you cannot find an element by role or label, that is an accessibility gap to fix in the component. Add an accessibility test phase to CI that runs `cypress-axe` against every critical page with `includedImpacts: ['critical', 'serious']`. Report WCAG violations as blocking defects, not warnings.

#### Q146. How would you present a Cypress strategy to engineering leadership?

Frame the strategy around three business outcomes: faster release cadence (CI suite under 10 minutes unblocks 4+ merges per day), lower production incident rate (E2E coverage catches regressions before users do), and reduced manual QA cost (automated regression replaces 8–10 hours of manual testing per sprint). Present the current state: how long does the pipeline take, what is the defect escape rate, how much manual regression time is spent? Present the investment: N weeks to build the framework, ongoing maintenance at X% of a QA engineer's time. Present the target state with specific metrics. Leadership responds to business outcomes, not technical capability descriptions.

#### Q147. How would you onboard a new team member to a Cypress framework?

Provide: a documented framework architecture diagram, a contribution guide (how to add a spec, how to add a custom command, how to add a fixture), a working example spec with inline comments explaining every pattern, and a local run guide (environment setup, test data requirements, expected output). Pair the new member with an existing contributor for their first spec — review the PR together. Set up IDE autocomplete by ensuring the TypeScript type declarations are configured. The goal is that a new member can write a passing spec on their first day, not after a week of reading documentation.

#### Q148. How would you manage breaking changes in Cypress major versions?

Pin Cypress to a specific major version in `package.json`: `"cypress": "~13.0.0"`. Create a separate branch or environment for testing the upgrade. Run the full suite against the new version and classify failures: breaking API changes (require code updates), changed default behavior (requires configuration adjustment), or improved assertions that catch previously ignored issues. Upgrade in stages: update and fix critical breaking changes first, then address warnings and deprecated patterns. Document the upgrade in a migration guide for other contributors. Never upgrade Cypress in a PR that also changes application code.

#### Q149. How would you build a shared Cypress plugin across multiple repositories?

Create an npm package that exports: custom commands (`commands.ts`), common fixtures (`fixtures/`), shared utility functions (`utils/`), and Cypress configuration defaults. Publish to a private npm registry. Each consuming repository installs the package and imports in `cypress/support/e2e.ts`. Version the package with semantic versioning — patch for bug fixes, minor for new commands, major for breaking changes. Include a changelog. The value is: one login implementation maintained once, rather than duplicated across 10 repositories with 10 different bug states.

#### Q150. What is your senior-level answer to "why choose Cypress over Playwright for this project"?

Choose Cypress when: the team is JavaScript/TypeScript focused and values the best-in-class local developer experience (time-travel debugging, instant reload), the application is a single-page web app without cross-origin complexity or multi-tab requirements, you need component testing integrated in the same tool as E2E testing, and the team is smaller and benefits from Cypress's opinionated, lower-configuration approach.

Choose Playwright when: you need cross-browser coverage including WebKit/Safari, your tests require multiple browser tabs, cross-origin navigation, or non-browser automation, you have teams in Python, Java, or C# who need to write tests in their primary language, or you need fine-grained control over browser contexts and parallel execution models.

The honest answer: both tools are excellent for modern web E2E testing. The decision should be driven by your specific technical requirements and team context — not by benchmarks or blog posts.

---

## Use It

Use this lesson as a mock interview loop:

↳ Pick one chapter per session.  
↳ Answer each question out loud in 60–120 seconds.  
↳ For each answer, include one practical tradeoff and one failure mode you have seen.  
↳ Rewrite weak answers using this pattern: context, constraint, design choice, tradeoff, validation.  
↳ Practice the senior framework design answers until you can explain them without memorizing.  
↳ Convert the best answers into STAR stories from your own Cypress or test automation experience.

Example practice loop:

1. Read the question.
2. Answer without looking.
3. Compare with the guide.
4. Add one example from your own project — a bug you found, a pattern you implemented, a mistake you made.
5. Add one CI or infrastructure detail.
6. Repeat until the answer sounds like experience, not a documentation summary.

## Ship It

Create these practical artifacts before interviews:

↳ Cypress project structure diagram  
↳ `cypress.config.ts` template with TypeScript, component testing, and CI defaults  
↳ Custom command library starter (`loginAs`, `addToCart`, `checkA11y`)  
↳ `cy.intercept()` pattern reference (stub, spy, modify, error)  
↳ `cy.session()` authentication strategy template  
↳ Fixture naming and organisation convention document  
↳ CI sharding strategy with GitHub Actions matrix example  
↳ Flaky test investigation checklist  
↳ Component test mount helper with providers  
↳ Page module pattern reference (Cypress alternative to Page Object Model)

### Five STAR Stories to Prepare

#### 1. Eliminating UI login from the test suite

Situation: Every test began with a 6-second UI login sequence, making a 200-test suite take 40 minutes.  
Task: Reduce login overhead without compromising authentication test coverage.  
Action: Implemented `cy.session()` with API-level authentication, caching sessions across specs. Kept three dedicated login UI tests for authentication coverage.  
Result: Suite execution time reduced from 40 to 14 minutes. Authentication coverage maintained. Developer feedback time improved significantly.

#### 2. Stabilising a network-dependent test suite

Situation: 30% of tests failed intermittently due to slow or inconsistent staging API responses.  
Task: Make the suite deterministic without removing real-server coverage.  
Action: Identified which tests depended on external API state, replaced API calls with `cy.intercept()` fixtures for all non-integration tests. Kept a separate "staging smoke" suite with real API calls for deployment validation.  
Result: Flake rate dropped from 30% to under 1%. Staging smoke suite provides real-server confidence at deployment time only.

#### 3. Adding component tests to an E2E-only project

Situation: A 600-test E2E suite tested individual components through full page navigation, making PR feedback slow.  
Task: Move component-level coverage to faster component tests without losing coverage.  
Action: Audited 200 E2E tests covering isolated component behavior. Migrated them to Cypress component tests running against the Vite dev server. Removed the migrated E2E tests.  
Result: Component test suite runs in 3 minutes vs. 15 for the equivalent E2E coverage. PR pipeline feedback time reduced by 12 minutes.

#### 4. Debugging a cross-shard flaky test

Situation: A checkout test passed in single-thread runs but failed intermittently when sharded to 4 runners.  
Task: Identify and fix the parallel execution conflict.  
Action: Added request logging to identify concurrent API calls. Found that two shards were using the same test user account — one test logged in and another logged out the same session. Implemented shard-indexed test users injected via `CYPRESS_WORKER_INDEX`.  
Result: Checkout test flake rate dropped to zero. Shared test user problem documented as a framework standard to avoid.

#### 5. Building a CI pipeline from scratch for a Cypress project

Situation: Tests ran only locally; CI had no automated testing.  
Task: Design a CI pipeline that provides PR feedback in under 10 minutes.  
Action: Configured GitHub Actions with `cypress-io/github-action`, dependency caching, 4-shard parallelism via matrix strategy, JUnit XML reporting, screenshot artifact upload on failure, and a required status check on the PR gate.  
Result: First CI pipeline caught two regressions in the first week that would have reached production. Team adopted CI-first development practices.

## Exercises

### Easy Exercises

1. Write a Cypress test that visits the login page, fills the email and password fields using `data-cy` attributes, submits the form, and asserts the URL changes to `/dashboard`.
2. Intercept `GET /api/products` with a fixture file containing three products and assert the product list renders three items.
3. Write a custom command `cy.loginAs('admin')` that authenticates via `cy.request()` and stores the token in localStorage.
4. Write a test that clicks a "Delete" button and asserts that a confirmation modal appears with the correct title.
5. Configure `cypress.config.ts` with `baseUrl`, `defaultCommandTimeout`, `screenshotOnRunFailure`, and `retries.runMode`.

### Medium Exercises

1. Implement `cy.session()` for three user roles (admin, user, viewer) with validation and `cacheAcrossSpecs`.
2. Write a test that intercepts a slow API response (3-second delay) and asserts the loading spinner is visible and then disappears.
3. Write a component test for a `Notification` component that renders success, warning, and error variants and verifies no accessibility violations.
4. Implement a GitHub Actions workflow that runs Cypress E2E tests in 4 parallel shards using a matrix strategy, uploads JUnit XML, and uploads screenshots on failure.
5. Write a test for a paginated table: assert page 1 shows 10 rows, navigate to page 2 (via intercept with a different fixture), assert page 2 shows 5 rows and the "Next" button is disabled.

### Hard Exercises

1. Design a complete Cypress framework for a SaaS application: folder structure, `cy.session()` for 3 roles, fixture naming convention, custom commands, CI config with sharding, and an accessibility test strategy.
2. Implement a Page module pattern for a checkout flow with methods: `visit()`, `fillShipping()`, `fillPayment()`, `submit()`, `orderConfirmation()`, and component intercepts for each step.
3. Build a flake detection script that reads the last 20 JUnit XML reports and reports tests with a failure rate above 5%, sorted by frequency.
4. Write a test that validates multi-step form state persistence: fill step 1, navigate back, assert step 1 data is retained, complete the form, assert the submission payload contains all fields.
5. Design and implement a Cypress accessibility regression system: `cy.checkA11y()` on every critical page, custom violation reporter, CI gate that fails on critical/serious violations, and a known-violations suppression mechanism for accepted exceptions.

## Key Terms

| Term | Interview meaning |
| ---- | ----------------- |
| Cypress | In-browser test runner that executes test code in the same process as the application. |
| `cy.intercept()` | Network request interception API for stubbing, spying, and modifying HTTP/fetch traffic. |
| `cy.session()` | Session caching API that restores browser state to avoid repeated login setup. |
| `cy.request()` | Makes HTTP requests from Node.js (bypasses browser rendering) for API-level setup. |
| `cy.task()` | Executes Node.js code from within a Cypress test — for file system, database, or OS operations. |
| `cy.wrap()` | Wraps a JavaScript value in a Cypress chain to apply assertions or commands. |
| `cy.clock()` | Controls browser timers (`Date`, `setTimeout`, `setInterval`) for time-dependent tests. |
| `cy.tick()` | Advances `cy.clock()` by a specified number of milliseconds. |
| Retry-ability | Cypress's automatic re-querying of DOM commands until assertions pass or timeout expires. |
| Aliasing | Storing a reference with `.as('name')` for retrieval with `cy.get('@name')`. |
| Fixture | Static data file in `cypress/fixtures/` used to provide deterministic test data. |
| Custom command | Reusable Cypress command added to `Cypress.Commands.add()` to encapsulate common flows. |
| Component testing | Mounting framework components directly in a browser for isolated rendering and interaction tests. |
| `testIsolation` | Cypress configuration that clears browser state (storage, cookies) between each test. |
| Flaky test | A test that produces inconsistent results without code changes. |
| `cy.pause()` | Halts test execution for interactive DOM inspection during debugging. |
| Page module | Cypress alternative to Page Object Model — a plain TypeScript object with selector and action methods per page. |
| `cy.findByRole()` | Testing Library command that queries by ARIA role — the most accessible and resilient locator strategy. |
| `cy.checkA11y()` | `cypress-axe` command that runs Axe accessibility analysis on the current page or element. |
| Shard | A subset of test specs distributed to a parallel runner for concurrent execution. |
| JUnit XML | Standard test result format used by CI platforms to display test results and track trends. |
| Cypress Cloud | Hosted service for test recording, parallelisation, and flake analytics (formerly Cypress Dashboard). |

## Further Reading

↳ Cypress official documentation  
↳ Cypress Best Practices guide  
↳ @testing-library/cypress documentation  
↳ cypress-axe documentation  
↳ cypress-split documentation  
↳ Cypress Real World App (official example project)  
↳ Testing Library principles — Kent C. Dodds  
↳ WCAG 2.2 Quick Reference  
↳ Cypress Discord community

## Source Notes

↳ This lesson is designed as a modern Cypress interview-preparation guide for QA Engineers, SDETs, and Frontend Engineers with testing responsibilities.  
↳ The answers reflect Cypress v12+ with `testIsolation: true` defaults, TypeScript, `cy.session()`, `cy.intercept()`, and component testing configurations.  
↳ Candidates should validate exact API behaviour, configuration options, and version-specific features against the official Cypress documentation before interviews or production use, as Cypress releases updates frequently.
