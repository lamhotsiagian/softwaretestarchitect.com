# API Testing Interview Questions: REST Assured, Framework Design, and Real-World Automation

> A senior-level interview-prep lesson for API testing, REST Assured automation, framework design, debugging, CI/CD, contract testing, and production-grade API quality engineering.

## Metadata

| Field | Value |
|---|---|
| Type | Interview-preparation lesson |
| Language | Java |
| Primary Library | REST Assured |
| Prerequisites | Java fundamentals, HTTP basics, JSON, Maven or Gradle, basic test automation experience |
| Time | 6-10 hours for full review; 2-3 weeks for mock interview practice |
| Question Count | 150 |

## Learning Objectives

By the end of this lesson, you should be able to:

- Explain API testing beyond status-code checks.
- Design REST Assured tests using reusable request and response specifications.
- Validate payloads, headers, schemas, authentication, authorization, and negative paths.
- Debug common API failures such as 400, 401, 403, 404, 409, 422, and 500 errors.
- Explain serialization, deserialization, POJOs, JSONPath, XMLPath, and schema validation.
- Build a production-grade REST Assured framework for microservices.
- Integrate API automation into CI/CD with secure secrets, reporting, observability, and failure triage.
- Answer senior SDET API automation questions with clear tradeoffs, architecture thinking, and real-world examples.

## The Problem

Many candidates say they know API testing because they can send requests in Postman or write a few REST Assured assertions. Senior interviews expect more.

A strong API automation engineer must explain:

- What the API contract promises.
- What the consumer depends on.
- What the backend actually returns.
- What happens under authentication, authorization, malformed input, concurrency, timeout, retry, schema drift, and data consistency scenarios.
- How tests scale across environments, services, teams, CI pipelines, and release gates.

The real interview problem is not just “Can you test an endpoint?” It is:

> Can you design API tests that find real integration bugs without creating slow, flaky, insecure, or hard-to-maintain automation?

## The Concept

| Step | What to say | Why it matters |
|------|-------------|----------------|
| Define | API testing verifies service behavior through contracts, request/response semantics, data rules, auth rules, and integration expectations. | It shows you understand API testing as a quality strategy, not only request execution. |
| Apply | Use REST Assured for Java-based automation with reusable specs, service clients, schema validation, auth helpers, and CI integration. | It connects tool usage to maintainable framework design. |
| Trade off | Balance contract tests, integration tests, mocked tests, and end-to-end tests based on speed, coverage, reliability, and ownership. | Senior candidates must avoid testing everything through slow end-to-end flows. |
| Verify | Validate status, headers, body, schema, business rules, error responses, logs, traces, and downstream effects where required. | Production APIs fail in ways that simple assertions miss. |

## Build It

### Minimal REST Assured Maven Dependency

```xml
<dependencies>
    <dependency>
        <groupId>io.rest-assured</groupId>
        <artifactId>rest-assured</artifactId>
        <version>${rest.assured.version}</version>
        <scope>test</scope>
    </dependency>

    <dependency>
        <groupId>io.rest-assured</groupId>
        <artifactId>json-schema-validator</artifactId>
        <version>${rest.assured.version}</version>
        <scope>test</scope>
    </dependency>

    <dependency>
        <groupId>org.junit.jupiter</groupId>
        <artifactId>junit-jupiter</artifactId>
        <version>${junit.jupiter.version}</version>
        <scope>test</scope>
    </dependency>
</dependencies>
```

### Basic Interview-Friendly REST Assured Test

```java
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.greaterThan;

class UserApiTest {

    @Test
    void shouldReturnActiveUsers() {
        String token = "test-token";

        given()
            .baseUri("https://api.example.com")
            .header("Authorization", "Bearer " + token)
            .queryParam("status", "active")
        .when()
            .get("/users")
        .then()
            .statusCode(200)
            .body("data.size()", greaterThan(0));
    }
}
```

### Reusable Request and Response Specifications

```java
import io.restassured.builder.RequestSpecBuilder;
import io.restassured.builder.ResponseSpecBuilder;
import io.restassured.specification.RequestSpecification;
import io.restassured.specification.ResponseSpecification;

import static org.hamcrest.Matchers.lessThan;

public final class ApiSpecs {

    private ApiSpecs() {}

    public static RequestSpecification baseRequest(String baseUri, String token) {
        return new RequestSpecBuilder()
            .setBaseUri(baseUri)
            .addHeader("Authorization", "Bearer " + token)
            .addHeader("Accept", "application/json")
            .setContentType("application/json")
            .build();
    }

    public static ResponseSpecification okResponse() {
        return new ResponseSpecBuilder()
            .expectStatusCode(200)
            .expectResponseTime(lessThan(2000L))
            .build();
    }
}
```

### Production-Oriented Framework Shape

```text
api-automation/
  config/
    dev.properties
    qa.properties
    stage.properties
  clients/
    RestClient.java
    AuthClient.java
  services/
    UserService.java
    OrderService.java
    PaymentService.java
  models/
    User.java
    Order.java
    ErrorResponse.java
  schemas/
    user-response-schema.json
    order-response-schema.json
  testdata/
    users.json
    orders.csv
  tests/
    smoke/
    regression/
    contract/
    negative/
  utils/
    JsonUtils.java
    TokenManager.java
    RetryUtils.java
  reporting/
    AllureConfig.java
  logs/
    request-response.log
```

## Chapter Index

| Chapter | Title | Questions |
|---:|---|---:|
| 1 | Core API Testing Concepts | 15 |
| 2 | HTTP, REST, Status Codes, Headers, and Payloads | 15 |
| 3 | REST Assured Fundamentals | 15 |
| 4 | Request Building, Response Validation, and Assertions | 15 |
| 5 | Authentication, Authorization, OAuth2, JWT, and Security Testing | 15 |
| 6 | Serialization, Deserialization, POJOs, JSON Schema, and Data Validation | 15 |
| 7 | API Automation Framework Design with REST Assured | 15 |
| 8 | Test Data, Mocking, Contract Testing, and Service Virtualization | 15 |
| 9 | CI/CD, Reporting, Logging, Parallel Execution, and Observability | 15 |
| 10 | Senior-Level API Testing Interview Scenarios | 15 |
| **Total** |  | **150** |


## Chapter 1 - Core API Testing Concepts

#### Q001. What is API testing?

API testing verifies the behavior of an application through its service interfaces rather than its UI. A strong answer should mention request inputs, response outputs, contracts, status codes, headers, schemas, authentication, authorization, data rules, error handling, and integration behavior. In real projects, API tests catch backend regressions earlier and faster than UI tests because they are closer to the service boundary and usually less brittle.

#### Q002. Why is API testing important in modern software delivery?

API testing is important because most applications are distributed systems. UI, mobile apps, partner systems, and internal services depend on APIs. A senior candidate should explain that API tests give fast feedback, validate business rules before UI flows are ready, support contract enforcement between teams, and reduce production risk by testing failure modes that are difficult to cover from the UI.

#### Q003. How is API testing different from UI testing?

API testing validates service behavior directly; UI testing validates user workflows through screens. API tests are usually faster, more stable, and better for data, auth, error, and contract scenarios. UI tests are still necessary for rendering, accessibility, browser behavior, and complete user journeys. A strong candidate does not replace UI testing with API testing; they place each test at the correct layer.

#### Q004. What should a strong API test validate besides status code?

A strong API test validates headers, payload structure, required fields, data types, business rules, error schema, auth behavior, response time thresholds, correlation IDs, and side effects such as database state or event publication when applicable. Status code alone is weak because an API can return 200 with incorrect data, missing fields, stale cache, or partial failure.

#### Q005. What is the difference between functional API testing and contract testing?

Functional API testing checks whether the service behaves correctly for business scenarios. Contract testing checks whether the provider and consumer agree on request and response expectations. Contract tests are narrower and faster; functional tests can validate deeper workflows. In interviews, say contract testing prevents breaking consumers, while functional tests validate the provider’s real behavior.

#### Q006. What is the difference between integration testing and end-to-end API testing?

Integration testing verifies that a service works with dependencies such as databases, queues, auth services, or downstream APIs. End-to-end testing validates a full business flow across multiple services. Integration tests are useful for service confidence; end-to-end tests are useful for release confidence but can be slower and flakier. Senior engineers minimize broad E2E coverage and rely more on focused lower-layer tests.

#### Q007. What is a test pyramid for API automation?

The test pyramid means most tests should be fast and isolated at lower levels, with fewer broad end-to-end tests. For API automation, that often means many unit and contract tests, a strong layer of service integration tests, and a smaller number of cross-service workflow tests. A strong candidate should mention balancing speed, confidence, ownership, and debugging cost.

#### Q008. What is a test trophy, and how does it relate to API testing?

The test trophy emphasizes integration tests as highly valuable because they validate how components work together. For API-heavy systems, service-level integration tests often provide the best return because they catch serialization, auth, persistence, and dependency issues without relying on a full UI stack. The tradeoff is that integration tests need stable environments and controlled data.

#### Q009. How do you decide which API scenarios to automate?

I prioritize high-risk, high-frequency, business-critical, regression-prone, and contract-sensitive scenarios. I automate happy paths, important negative paths, auth rules, boundary cases, data validation, and consumer contracts. I avoid automating every permutation blindly because excessive tests slow CI and create maintenance debt. The selection should be risk-based, not endpoint-count-based.

#### Q010. What makes an API test reliable?

A reliable API test has controlled data, deterministic assertions, isolated dependencies where appropriate, clear setup and teardown, stable environment configuration, explicit timeouts, useful logging, and no hidden dependency on test execution order. A senior candidate should mention idempotent setup, unique test data, cleanup strategy, and avoiding shared mutable state in parallel runs.

#### Q011. What causes flaky API tests?

Common causes include unstable test data, dependency outages, eventual consistency, race conditions, rate limits, clock/time-zone issues, shared accounts, environment drift, async processing delays, and poor retry logic. A strong answer should separate product flakiness from test design flakiness and explain how logs, correlation IDs, and traces help diagnose the source.

#### Q012. How do you test APIs that have asynchronous behavior?

For async APIs, validate the initial response, then verify eventual outcomes through polling with timeout, event inspection, callback verification, queue messages, or state transitions. Avoid fixed sleeps. A good framework uses bounded polling, clear failure messages, and correlation IDs to connect the request to downstream processing.

#### Q013. How do you test APIs when the UI is not ready?

Use API tests directly against service endpoints with documented contracts, OpenAPI specs, or mocked consumers. You can validate business rules, data creation, auth rules, and error behavior before UI development is complete. This shifts quality left and gives backend teams faster feedback. The tradeoff is that final UI integration still needs separate coverage.

#### Q014. How do you explain API testing to a non-technical stakeholder?

I would say API testing verifies the invisible service layer that powers apps, websites, mobile screens, payments, orders, and integrations. It checks whether systems exchange the right data securely and reliably. This matters because many critical failures happen below the UI, and API tests catch them earlier, faster, and cheaper.

#### Q015. What is a senior-level API testing mindset?

A senior mindset focuses on risk, contracts, observability, maintainability, speed, and debugging. Instead of writing one-off request scripts, a senior engineer designs a framework that supports environments, auth, data, schemas, logs, reports, CI gates, failure triage, and team reuse. In interviews, emphasize quality strategy, not only REST Assured syntax.

## Chapter 2 - HTTP, REST, Status Codes, Headers, and Payloads

#### Q016. What is REST?

REST is an architectural style for designing networked applications around resources, representations, stateless requests, standard HTTP methods, and predictable semantics. In interviews, avoid saying REST is only JSON over HTTP. A strong answer mentions resources, URIs, statelessness, uniform interface, cacheability, and client-server separation.

#### Q017. What is the difference between REST and SOAP?

REST is resource-oriented and commonly uses HTTP methods with JSON or XML representations. SOAP is protocol-oriented, XML-based, and often uses formal WSDL contracts and built-in standards for security and transactions. REST is usually lighter and common for web/mobile APIs, while SOAP remains in enterprise systems where strict formal contracts and legacy integrations matter.

#### Q018. What is the difference between REST and GraphQL?

REST exposes multiple resource endpoints, while GraphQL exposes a query language where clients request exactly the fields they need. REST is simpler for caching and standard HTTP semantics; GraphQL is powerful for flexible client-driven data fetching but requires careful query cost control, schema governance, and security testing. A senior API tester understands both contract models.

#### Q019. What are safe HTTP methods?

Safe methods should not change server state. GET, HEAD, and OPTIONS are typically safe. Testing safe methods means verifying repeated calls do not mutate data. A strong candidate should mention that real systems sometimes violate this expectation through logging, analytics, or bad implementation, but business state should not change.

#### Q020. What is idempotency?

Idempotency means repeating the same request produces the same intended server-side result. GET, PUT, and DELETE are typically idempotent; POST is usually not unless designed with an idempotency key. Idempotency matters for retries, distributed systems, payment APIs, and network failures where clients may send the same request more than once.

#### Q021. How do GET, POST, PUT, PATCH, and DELETE differ?

GET retrieves resources, POST creates or triggers processing, PUT replaces a resource, PATCH partially updates a resource, and DELETE removes or deactivates a resource. A strong answer should include semantics and testing implications: validate side effects, idempotency, required fields, partial update behavior, and proper status codes.

#### Q022. What are HTTP status code families?

1xx means informational, 2xx success, 3xx redirection, 4xx client error, and 5xx server error. Senior candidates should not memorize only numbers; they should explain how status codes communicate failure responsibility. For example, 400 is bad request, 401 is unauthenticated, 403 is unauthorized, 404 is not found, 409 is conflict, 422 is semantic validation error, and 500 is unexpected server failure.

#### Q023. What is the difference between 401 and 403?

401 means the request lacks valid authentication credentials. 403 means the user is authenticated but not allowed to perform the action. In testing, use invalid or missing tokens for 401, and valid tokens with insufficient permissions for 403. A common interview mistake is treating both as the same auth failure.

#### Q024. What is the difference between 400 and 422?

400 usually means the request is malformed or syntactically invalid. 422 usually means the request is syntactically valid but semantically invalid, such as a valid JSON body with a business-rule violation. APIs differ, so tests should align with the team’s error contract. A senior answer acknowledges consistency matters more than personal preference.

#### Q025. What is the difference between 404 and 409?

404 means the target resource was not found. 409 means the request conflicts with current resource state, such as duplicate creation, version mismatch, or optimistic locking failure. In interviews, explain that 409 is important for concurrent updates, idempotency, and distributed workflows.

#### Q026. What is the difference between Content-Type and Accept headers?

Content-Type describes the media type of the request body being sent by the client. Accept describes the media type the client wants in the response. For example, a POST may send Content-Type application/json and Accept application/json. Testing both matters because APIs may reject unsupported input or return unexpected formats.

#### Q027. What are path parameters and query parameters?

Path parameters identify a specific resource, such as `/users/{id}`. Query parameters filter, sort, paginate, or modify retrieval, such as `/users?status=active&page=2`. A strong test strategy validates required path parameters, URL encoding, missing/invalid values, filtering rules, and query parameter combinations.

#### Q028. What should be validated in request and response headers?

Validate headers related to content negotiation, auth, caching, rate limiting, pagination, correlation IDs, security, and versioning. Examples include Content-Type, Accept, Authorization, ETag, Cache-Control, X-RateLimit-Remaining, Location, and trace IDs. Headers often carry operational guarantees that body assertions miss.

#### Q029. How do cookies and sessions apply to API testing?

Some APIs use cookies or session identifiers instead of stateless bearer tokens. Tests should verify session creation, expiration, renewal, invalidation, secure flags, and cross-user isolation. For modern service APIs, bearer tokens are common, but web-backed APIs may still require cookie and session testing.

#### Q030. How do you test pagination, sorting, and filtering?

Test default pagination, explicit page size, boundary page sizes, invalid values, last page behavior, empty results, stable ordering, multi-field sorting, and filter combinations. Also verify metadata such as total count, next links, cursors, or continuation tokens. Senior candidates should mention data determinism because pagination tests fail if datasets change unexpectedly.

## Chapter 3 - REST Assured Fundamentals

#### Q031. What is REST Assured?

REST Assured is a Java library for testing REST APIs using a readable given-when-then style. It supports request building, response validation, JSONPath, XMLPath, authentication, extraction, filters, specifications, and schema validation. In interviews, position it as a test automation library, not a replacement for API design or contract governance.

#### Q032. Why use REST Assured instead of Postman for automation?

Postman is excellent for exploration, manual API checks, and sharing collections. REST Assured is stronger when tests must live in a Java codebase, integrate with JUnit/TestNG, reuse domain models, run in CI, use code review, and scale with framework abstractions. A strong answer compares objectively instead of dismissing either tool.

#### Q033. How do you set up REST Assured with Maven?

Add REST Assured as a test-scoped dependency, add JUnit 5 or TestNG, configure Surefire/Failsafe, and externalize environment properties. Avoid hardcoding versions in interview examples unless asked. A production setup also includes logging, reporting, schema validation, and secret injection from CI.

```java
given()
    .spec(ApiSpecs.baseRequest(baseUri, token))
.when()
    .get("/users/{id}", userId)
.then()
    .spec(ApiSpecs.okResponse())
    .body("id", equalTo(userId));
```

#### Q034. How do you set up REST Assured with Gradle?

Use `testImplementation` dependencies for REST Assured, the chosen test framework, JSON schema validator, and assertion libraries. Configure the test task for JUnit Platform if using JUnit 5. A senior answer should mention environment-specific properties and CI-friendly command-line overrides.

#### Q035. What is the given-when-then syntax?

`given()` defines request setup, `when()` executes the request, and `then()` validates the response. It improves readability because the test reads like behavior specification. Senior candidates should avoid placing assertions in confusing locations and should keep setup, action, and verification distinct.

#### Q036. What is RequestSpecification?

`RequestSpecification` is a reusable definition of request configuration such as base URI, headers, auth, content type, query parameters, filters, and logging. It prevents duplication and keeps tests consistent. The tradeoff is that overly large shared specs can hide important test details, so specs should be layered and intentional.

#### Q037. What is ResponseSpecification?

`ResponseSpecification` defines reusable response expectations such as status code, content type, headers, response time, or common schema checks. It is useful for standard success or error responses. Senior engineers keep business-specific assertions in tests or service-level helpers rather than hiding everything in generic specs.

#### Q038. How do you extract a value from a REST Assured response?

Use `extract()` with `path()`, `jsonPath()`, or `as()` depending on whether you need one field, complex querying, or POJO mapping. Extraction is useful for chaining workflows, such as creating a user then reading the generated ID. Avoid excessive chained tests that create hidden ordering dependencies.

```java
String userId =
    given()
        .spec(requestSpec)
        .body(new CreateUserRequest("Ana", "ana@example.com"))
    .when()
        .post("/users")
    .then()
        .statusCode(201)
        .extract()
        .path("id");
```

#### Q039. How do you validate JSON body fields in REST Assured?

Use `.body()` with JSONPath expressions and matchers. For example, validate `id`, `status`, nested fields, arrays, and business values. Strong tests validate meaningful behavior, not every field blindly. For large responses, combine targeted assertions with schema validation.

#### Q040. How do you validate XML responses in REST Assured?

Use XMLPath and body assertions with path expressions. XML APIs often appear in SOAP or legacy enterprise systems, so tests should validate namespaces, required nodes, attributes, and schema where relevant. A strong answer shows flexibility because not all enterprise APIs are JSON.

```java
given()
    .spec(requestSpec)
.when()
    .get("/users/{id}", userId)
.then()
    .statusCode(200)
    .body("profile.address.city", equalTo("Austin"));
```

#### Q041. What are REST Assured filters?

Filters intercept requests and responses. They are useful for logging, adding correlation IDs, timing requests, masking secrets, or integrating with reporting. The risk is that filters can mutate requests invisibly, so they should be simple, tested, and documented.

#### Q042. How do you configure base URI and base path?

You can set them globally through REST Assured static configuration or preferably through reusable request specs. In production frameworks, I avoid global mutable state for parallel execution. I pass base URI from environment config and build service-specific request specs.

#### Q043. How do you send query parameters in REST Assured?

Use `.queryParam("key", value)` for individual parameters or `.queryParams(map)` for multiple values. Avoid string concatenation because it increases encoding bugs and makes tests harder to read. Test invalid, missing, duplicate, and encoded query values for important APIs.

```java
given()
    .spec(requestSpec)
.when()
    .get("/users")
.then()
    .statusCode(200)
    .body("data", hasSize(greaterThan(0)))
    .body("data.status", everyItem(equalTo("ACTIVE")));
```

#### Q044. How do you send path parameters in REST Assured?

Use `.pathParam("id", userId)` and a path such as `/users/{id}`. This keeps URL construction clean and prevents mistakes with slashes and encoding. A good framework wraps common endpoint calls in service classes so tests do not manually compose paths everywhere.

#### Q045. What is a common REST Assured interview mistake?

A common mistake is showing only `given().get().then().statusCode(200)` and calling it automation. Senior interviewers expect reusable specs, data strategy, auth handling, negative tests, schema validation, CI integration, logging, observability, and failure triage. Syntax matters, but framework thinking differentiates senior candidates.

## Chapter 4 - Request Building, Response Validation, and Assertions

#### Q046. How do you build a POST request with JSON body?

Use `.contentType("application/json")` and `.body()` with a POJO, map, or JSON string. POJOs are usually better for maintainability and compile-time safety, while raw JSON can be useful for malformed payload tests. A strong candidate explains when each body style is appropriate.

```java
UserResponse response =
    given()
        .spec(requestSpec)
    .when()
        .get("/users/{id}", userId)
    .then()
        .statusCode(200)
        .extract()
        .as(UserResponse.class);

assertThat(response.getEmail()).endsWith("@example.com");
```

#### Q047. How do you validate status code in REST Assured?

Use `.then().statusCode(expectedCode)`. This is the minimum assertion, not the complete test. For senior-level coverage, pair it with content type, response body, error contract, headers, and business validations. Status code validates protocol-level result; body validates meaning.

```java
given()
    .spec(requestSpec)
.when()
    .get("/health")
.then()
    .statusCode(200)
    .time(lessThan(1000L));
```

#### Q048. How do you validate response headers?

Use `.then().header("Header-Name", expectedValue)` or matchers. Important headers include Content-Type, Location, Cache-Control, ETag, rate-limit headers, security headers, and correlation IDs. Header validation is especially useful for creation, caching, versioning, and operational observability.

```java
given()
    .spec(requestSpec)
    .multiPart("file", new File("testdata/avatar.png"))
    .formParam("type", "avatar")
.when()
    .post("/users/{id}/files", userId)
.then()
    .statusCode(201);
```

#### Q049. How do you validate nested JSON?

Use JSONPath expressions such as `user.address.city` or `data[0].id`. For complex nested structures, extracting to a POJO can be clearer than many path assertions. A good interview answer balances JSONPath convenience with model-based readability.

```java
byte[] fileBytes =
    given()
        .spec(requestSpec)
    .when()
        .get("/reports/{id}/download", reportId)
    .then()
        .statusCode(200)
        .header("Content-Type", "application/pdf")
        .extract()
        .asByteArray();
```

#### Q050. How do you validate arrays in JSON responses?

Use JSONPath with Hamcrest matchers such as `hasSize`, `hasItem`, `everyItem`, or `containsInAnyOrder`. Also validate empty arrays, ordering guarantees, duplicate handling, and pagination metadata. Avoid assuming array order unless the contract explicitly guarantees sorting.

```java
given()
    .contentType("application/x-www-form-urlencoded")
    .formParam("grant_type", "client_credentials")
    .formParam("client_id", clientId)
    .formParam("client_secret", clientSecret)
.when()
    .post("/oauth/token")
.then()
    .statusCode(200)
    .body("access_token", notNullValue());
```

#### Q051. What are Hamcrest matchers used for?

Hamcrest matchers make assertions expressive, such as `equalTo`, `notNullValue`, `greaterThan`, `hasItem`, and `containsString`. They work well with REST Assured body assertions. For advanced object assertions after extraction, AssertJ may be more readable.

#### Q052. When would you use AssertJ with REST Assured?

Use AssertJ after extracting responses into POJOs or collections when assertions require richer object comparison, soft assertions, recursive comparison, or custom conditions. REST Assured body matchers are concise for simple checks; AssertJ is often cleaner for complex business assertions.

```java
given()
    .spec(requestSpec)
    .body(Map.of("email", "not-an-email"))
.when()
    .post("/users")
.then()
    .statusCode(422)
    .body("error.code", equalTo("VALIDATION_ERROR"))
    .body("error.fields.email", notNullValue());
```

#### Q053. How do you validate response time?

Use REST Assured response time assertions for sanity thresholds, such as less than two seconds. Do not confuse this with full performance testing. API automation can catch severe latency regressions, but load testing requires dedicated tools, realistic traffic, and performance environments.

#### Q054. How do you validate file upload APIs?

Use multipart requests with `.multiPart()` and validate status, metadata, stored file details, content type, size limits, error handling, and security restrictions. Test invalid extensions, oversized files, empty files, duplicate uploads, and malware scanning workflows if supported.

```java
given()
    .spec(requestSpec)
    .body(validRequest)
.when()
    .post("/orders")
.then()
    .statusCode(201)
    .header("X-Correlation-Id", notNullValue());
```

#### Q055. How do you validate file download APIs?

Validate status, Content-Type, Content-Disposition, file size, checksum or content bytes where possible, authorization rules, and caching headers. Do not only check that the endpoint returns 200. For large files, avoid loading huge payloads into memory unless necessary.

#### Q056. How do you test form parameters?

Use `.formParam()` with the appropriate content type, often `application/x-www-form-urlencoded`. This appears in legacy auth endpoints and OAuth token flows. Validate required fields, invalid credentials, encoding, duplicate parameters, and error responses.

#### Q057. How do you test multipart requests?

Use `.multiPart()` for files and fields. Validate boundary handling indirectly through successful processing, and include negative cases for missing file part, wrong field name, unsupported media type, and size limit. Multipart tests often uncover backend parsing and gateway configuration bugs.

#### Q058. How do you validate error responses?

Validate status code, error code, message, field-level errors, correlation ID, timestamp format, and schema. Avoid asserting exact wording if messages are intentionally user-facing and frequently edited; assert stable error codes when available. Error contracts are critical for API consumers.

#### Q059. How do you debug a failing 400 response?

Check request method, URL, path parameters, query parameters, headers, Content-Type, body format, required fields, data types, and JSON syntax. Compare the request with the API spec or a working curl/Postman call. In a framework, log the full sanitized request and response with correlation ID.

#### Q060. How do you debug a failing 500 response?

First verify the request is valid and reproducible. Then capture response body, correlation ID, timestamp, environment, payload, and test data. A 500 usually indicates server-side failure, but tests still need to prove they sent a valid request. Senior engineers provide actionable triage, not just “test failed.”

## Chapter 5 - Authentication, Authorization, OAuth2, JWT, and Security Testing

#### Q061. What is the difference between authentication and authorization?

Authentication verifies who the caller is. Authorization verifies what the authenticated caller is allowed to do. In testing, invalid or missing credentials should produce authentication failures, while valid credentials with insufficient role or scope should produce authorization failures. This distinction is central to API security testing.

#### Q062. How do you test Basic Auth in REST Assured?

Use `.auth().basic(username, password)` for endpoints using Basic Auth. Test valid credentials, invalid password, missing header, disabled user, and TLS enforcement. Basic Auth should generally be used only over HTTPS because credentials are sent in an encoded, not encrypted, form.

#### Q063. How do you test Bearer token authentication?

Add the `Authorization: Bearer <token>` header through a request spec or auth helper. Test missing token, malformed token, expired token, revoked token, wrong audience, wrong issuer, and valid token. Avoid hardcoding tokens in the codebase; inject them securely through CI or a token manager.

#### Q064. How do you test OAuth2 flows?

Test token acquisition, scopes, expiration, refresh behavior, invalid client credentials, invalid grants, and protected resource access. For automation, obtain tokens through a controlled test identity or token service. A strong answer explains that full OAuth UI login is not needed for most API tests.

#### Q065. How do you test JWT-based APIs?

Validate behavior for valid JWTs, expired JWTs, invalid signatures, wrong issuer, wrong audience, missing claims, insufficient roles/scopes, and clock skew. Tests should not rely only on decoding the JWT locally; they should verify how the API enforces token claims.

```java
given()
    .auth().basic(username, password)
.when()
    .get("/admin/config")
.then()
    .statusCode(200);
```

#### Q066. What is a refresh token strategy in API tests?

A refresh token strategy renews access tokens when they expire without forcing every test to re-authenticate manually. In a framework, TokenManager can cache tokens per role and refresh them safely. For parallel tests, token caching must be thread-safe and must avoid sharing mutable session state incorrectly.

#### Q067. How do you test role-based access control?

Create test identities for each role and verify allowed and denied actions. For example, admin can create users, viewer can read users, and anonymous cannot access protected resources. Strong tests cover both positive and negative permissions because authorization bugs often expose data silently.

```java
given()
    .header("Authorization", "Bearer " + token)
.when()
    .get("/users/me")
.then()
    .statusCode(200);
```

#### Q068. How do you test object-level authorization?

Verify that a user cannot access or modify another user’s resource by changing path IDs, query filters, or body fields. This is often called broken object-level authorization. It is one of the most important API security risks because endpoints may validate role but not ownership.

#### Q069. How do you test API key authentication?

Send API keys through the expected header or query parameter depending on the API contract. Test missing key, invalid key, revoked key, insufficient permissions, rate limits per key, and leakage in logs. A senior framework masks API keys in request/response logs.

#### Q070. What security headers might matter in API testing?

Depending on API type, validate headers such as Strict-Transport-Security, Cache-Control for sensitive responses, X-Content-Type-Options, and CORS-related headers. For pure backend APIs, not every browser security header applies, but cache and transport security are still important.

#### Q071. How do you test SQL injection through APIs?

Send malicious-looking input through path params, query params, headers, and JSON fields, then validate that the API rejects or safely handles it without data leakage, server errors, or abnormal behavior. API automation should include basic security regression cases, while deep security testing belongs to specialized tools and security reviews.

#### Q072. How do you test rate limiting?

Send requests above the allowed threshold using a controlled test account and verify status code, headers, retry-after behavior, and recovery after the window resets. Avoid running destructive rate-limit tests in shared environments without coordination because they can affect other teams.

#### Q073. How do you test throttling and retry behavior?

Validate how the API responds under controlled transient failures or rate limits. Clients should respect retry headers, exponential backoff, and idempotency rules. In API tests, verify server behavior; in client integration tests, verify client retry logic. Do not blindly retry all failed tests because that hides real defects.

#### Q074. How do you prevent secrets from leaking in API automation?

Store secrets in CI secret managers, environment variables, or vaults. Never commit tokens, passwords, or API keys. Mask Authorization headers in logs and reports. Limit test account privileges. A strong framework has logging filters that sanitize sensitive headers and fields.

#### Q075. What is OWASP API Security Top 10, and why should testers care?

It is a common reference for major API security risk categories such as broken object-level authorization, broken authentication, excessive data exposure, unrestricted resource consumption, and security misconfiguration. Testers should use it to design practical security regression checks, not as a replacement for professional penetration testing.

## Chapter 6 - Serialization, Deserialization, POJOs, JSON Schema, and Data Validation

#### Q076. What is serialization in API testing?

Serialization converts an object into a transport format such as JSON or XML. In REST Assured Java tests, this often means sending a POJO as a request body. It improves maintainability because tests work with typed objects instead of fragile string concatenation.

#### Q077. What is deserialization in API testing?

Deserialization converts a response body into a Java object. It is useful for validating complex responses with AssertJ, reusing values across workflow steps, and making tests more readable. The risk is that POJOs can hide unexpected extra fields unless schema validation is also used.

#### Q078. What is a POJO?

A POJO is a plain Java object used to represent request or response data. In API automation, POJOs make payloads easier to construct, validate, and refactor. They are especially useful when paired with Jackson, Gson, or Lombok. Avoid over-modeling every response if lightweight JSONPath assertions are enough.

#### Q079. How does Jackson integrate with REST Assured?

REST Assured can use Jackson to serialize POJOs into JSON and deserialize JSON responses into Java classes when Jackson is on the classpath. This reduces manual JSON handling. A senior answer mentions configuring date formats, unknown properties, naming strategies, and null handling when needed.

#### Q080. How does Gson integrate with REST Assured?

Gson can also handle JSON serialization and deserialization. Teams may choose it for simplicity or existing codebase consistency. Jackson is common in Spring ecosystems, while Gson appears in many lightweight Java projects. The best choice should align with the application stack and team conventions.

#### Q081. How can Lombok help API test models?

Lombok reduces boilerplate for getters, setters, builders, constructors, and equals/hashCode. It can make test models cleaner, especially with builder patterns. The tradeoff is that generated code may confuse beginners and requires IDE/build plugin support. Use it consistently if the team accepts it.

#### Q082. What is JSON Schema validation?

JSON Schema validation verifies the structure, required fields, types, formats, and constraints of JSON responses. It is useful for catching contract drift. Schema validation should be paired with business assertions because a structurally valid response can still contain wrong business data.

```java
CreateUserRequest request = CreateUserRequest.builder()
    .name("Ana")
    .email("ana@example.com")
    .role("VIEWER")
    .build();

given()
    .spec(requestSpec)
    .body(request)
.when()
    .post("/users")
.then()
    .statusCode(201);
```

#### Q083. How do you validate JSON Schema with REST Assured?

Use the REST Assured JSON schema validator module and match the response body against a schema file. Keep schemas in a dedicated `schemas/` folder and version them with the tests. Do not generate schemas from current responses blindly without review, because that can lock in incorrect behavior.

#### Q084. What should be included in a schema validation strategy?

Include required fields, data types, nullable rules, enums, array item schemas, nested object rules, date/time formats, and error response schemas. Decide whether to allow additional properties based on consumer compatibility. For public APIs, schema governance should be explicit.

#### Q085. What is the difference between schema validation and business validation?

Schema validation checks shape and types; business validation checks meaning. For example, a schema can confirm `price` is a number, but business validation confirms the price matches the order total or discount rule. Strong tests use both because each catches different defect classes.

#### Q086. How do you test null, missing, and empty fields?

Create separate tests for null values, omitted fields, empty strings, empty arrays, and invalid data types. APIs often treat these differently. Validate whether the API rejects the input, applies defaults, or stores values. This is important for backward compatibility and consumer behavior.

#### Q087. How do you test date and time fields?

Validate format, time zone handling, ordering, expiration, daylight saving edge cases, and server/client clock assumptions. Use stable test data and avoid assertions that depend on exact current time unless you control the clock or use a tolerance window.

#### Q088. How do you validate enum fields?

Test valid enum values, invalid values, lowercase/uppercase variants, null, missing field, and future unknown values if the API must be forward-compatible. For response validation, check that values belong to the documented set. For request validation, check clear error messages and codes.

#### Q089. How do you handle dynamic fields in API assertions?

Dynamic fields such as IDs, timestamps, trace IDs, and generated tokens should be validated by pattern, format, range, or existence rather than exact value. Extract them when needed for subsequent calls. Avoid brittle snapshots that fail every time a generated value changes.

#### Q090. What is a common mistake with POJO mapping?

A common mistake is relying only on POJO deserialization and missing extra, missing, or renamed fields. If the mapper ignores unknown properties, tests may pass while the API contract drifts. Combine POJO mapping with schema validation or targeted field assertions for contract-sensitive responses.

## Chapter 7 - API Automation Framework Design with REST Assured

#### Q091. How would you structure a REST Assured framework?

I would separate config, clients, services, models, schemas, test data, tests, utilities, reporting, and logs. Tests should express business scenarios, services should wrap endpoint operations, clients should handle HTTP mechanics, and utilities should handle cross-cutting concerns such as auth, JSON, retries, and logging.

#### Q092. What belongs in the config layer?

Environment URLs, timeouts, feature flags, test account references, retry settings, and non-secret configuration belong in config. Secrets should come from CI secret stores or vaults. A senior framework supports dev, QA, staging, and production-like environments without code changes.

#### Q093. What belongs in the client layer?

The client layer centralizes low-level HTTP behavior such as base request specs, filters, common headers, logging, timeouts, and execution methods. It should not contain every business workflow. Keeping HTTP mechanics separate from service actions makes the framework easier to maintain.

#### Q094. What belongs in the service layer?

Service classes represent API domains such as UserService, OrderService, and PaymentService. They expose methods like `createUser`, `getOrder`, or `refundPayment`. Tests call service methods rather than manually building every request. This improves readability and reduces endpoint duplication.

#### Q095. How do you manage endpoint constants?

Keep endpoint paths centralized but not overly abstracted. For example, `USERS = "/users"` and `USER_BY_ID = "/users/{id}"`. Do not hide HTTP methods and endpoint behavior so much that tests become unreadable. Clear service methods are often better than a giant endpoint constants file.

#### Q096. How do you manage reusable request specs?

Create layered request specs: base spec for environment and common headers, auth spec for tokenized calls, and service-specific specs for content type or version headers. Avoid mutable global specs in parallel execution. Build specs per test or per thread when needed.

```java
given()
    .spec(requestSpec)
.when()
    .get("/users/{id}", userId)
.then()
    .statusCode(200)
    .body(matchesJsonSchemaInClasspath("schemas/user-response-schema.json"));
```

#### Q097. How do you manage reusable response specs?

Use response specs for common expectations such as success status, content type, response time threshold, and common error shape. Keep scenario-specific business assertions in tests or helper methods. Overusing response specs can make failures hard to understand.

#### Q098. How do you design token management?

Use a TokenManager that obtains, caches, refreshes, and invalidates tokens per role or test identity. It should be thread-safe for parallel tests and should not expose tokens in logs. For negative tests, allow deliberate malformed, expired, or insufficient-scope tokens.

```java
String traceId =
    given()
        .spec(requestSpec)
    .when()
        .get("/orders/{id}", orderId)
    .then()
        .extract()
        .header("X-Trace-Id");
```

#### Q099. How do you design environment management?

Use environment-specific config files or runtime variables selected by a system property such as `-Denv=qa`. Base URLs, timeouts, and account IDs can vary by environment. The framework should fail fast if required config is missing instead of silently using defaults.

```java
await()
    .atMost(Duration.ofSeconds(30))
    .pollInterval(Duration.ofSeconds(2))
    .untilAsserted(() ->
        orderService.getOrder(orderId)
            .then()
            .statusCode(200)
            .body("status", equalTo("COMPLETED"))
    );
```

#### Q100. How do you design failure diagnostics?

On failure, capture sanitized request, response, status code, body, headers, correlation ID, environment, test data identifiers, and timing. Integrate this into reports such as Allure. Good diagnostics reduce triage time and help backend teams reproduce defects quickly.

#### Q101. How do you design parallel execution safely?

Avoid shared mutable state, use unique test data, isolate test accounts, make token cache thread-safe, and avoid static mutable REST Assured configuration. Use JUnit 5 or TestNG parallel settings carefully. Parallel speed is valuable only if failures remain deterministic.

#### Q102. How do you manage retries in an API framework?

Retries should be limited, intentional, and applied to known transient conditions such as 503 or network timeouts. Do not retry assertion failures or business-rule mismatches. For idempotent operations, retries are safer; for non-idempotent POSTs, use idempotency keys or avoid automatic retries.

#### Q103. How do you handle logging in REST Assured?

Use REST Assured filters to log requests and responses on failure, not necessarily for every passing test. Mask secrets such as Authorization, cookies, API keys, passwords, and tokens. Add correlation IDs where possible. Logs should help debugging without creating security risk.

#### Q104. How do you organize schemas?

Store JSON schemas by service and response type, such as `schemas/users/create-user-response.json`. Version schema files when API versions change. Keep common error schemas reusable. Review schemas as contracts, not as generated artifacts that nobody understands.

#### Q105. What is the senior system design answer for a REST Assured framework?

I would design a layered framework with config, client, service, model, schema, test data, reporting, and CI layers. The test layers would include smoke, functional, negative, contract, and limited end-to-end API workflows. Authentication would use role-based test identities and token management. Contract testing would run early with OpenAPI/Pact checks, while integration tests run against deployed environments. Mocking with WireMock or MockServer would isolate unstable dependencies. CI would run fast smoke checks on pull requests and broader regression on scheduled or release pipelines. Reporting would include Allure, sanitized logs, correlation IDs, and trace links. Parallel execution would rely on isolated data and thread-safe utilities. Secrets would come from CI or vault, never source code. Flaky prevention would use deterministic data, bounded polling for async flows, explicit timeouts, and no fixed sleeps. Scaling would use test tagging, sharding, Dockerized execution, and risk-based suites. Failure triage would classify test bug, environment issue, contract mismatch, dependency failure, or product defect.

## Chapter 8 - Test Data, Mocking, Contract Testing, and Service Virtualization

#### Q106. What is a good API test data strategy?

A good strategy uses deterministic, isolated, minimal, and realistic data. Create data through APIs when possible, seed stable reference data when necessary, and clean up after tests. Avoid relying on shared data that other tests or users can modify. For parallel execution, use unique identifiers.

#### Q107. When should API tests create their own data?

Tests should create their own data when they need isolation, repeatability, and control over preconditions. For example, create a user before testing user update. The tradeoff is slower setup and potential cleanup complexity. Use builders and service helpers to keep setup readable.

#### Q108. When should API tests use seeded data?

Seeded data is useful for reference entities that rarely change, such as countries, product categories, or test roles. The risk is stale or modified data causing false failures. Seeded data must be owned, documented, versioned, and validated during environment health checks.

#### Q109. How do you clean up API test data?

Use API delete endpoints, admin cleanup utilities, database cleanup in controlled test environments, or TTL-based test data expiration. Cleanup should be reliable but not hide failures. For audit-heavy systems, prefer deactivation over deletion if that matches production behavior.

#### Q110. What is data-driven API testing?

Data-driven testing runs the same test logic with multiple inputs and expected outcomes. It is useful for validation rules, status transitions, role permissions, and boundary cases. Use JUnit 5 parameterized tests or TestNG DataProvider. Avoid huge data tables that make failures hard to diagnose.

#### Q111. How do you use TestNG DataProvider for API tests?

Use DataProvider to supply input combinations and expected results to a test method. It works well for validation scenarios and role matrices. In senior frameworks, name each case clearly and keep data close to the business rule or externalized when large.

#### Q112. How do you use JUnit 5 parameterized tests for API tests?

Use `@ParameterizedTest` with `@CsvSource`, `@MethodSource`, or custom argument providers. It keeps validation tests concise and readable. For complex payloads, `@MethodSource` is often better than CSV because it can build POJOs and expected error structures.

```java
@ParameterizedTest
@CsvSource({
    "invalid-email, 422",
    "'', 422",
    "valid@example.com, 201"
})
void shouldValidateEmail(String email, int expectedStatus) {
    given()
        .spec(requestSpec)
        .body(Map.of("email", email))
    .when()
        .post("/users")
    .then()
        .statusCode(expectedStatus);
}
```

#### Q113. What is API mocking?

API mocking simulates an API dependency so tests can run without the real service. It is useful for unavailable dependencies, negative responses, rare failure modes, and deterministic testing. The tradeoff is that mocks can drift from real provider behavior if not governed by contracts.

#### Q114. What is WireMock?

WireMock is a tool for stubbing and mocking HTTP services. It can simulate responses, delays, errors, and request matching. In API automation, it is useful for isolating downstream dependencies and testing client behavior. Keep stubs realistic and aligned with contracts.

#### Q115. What is MockServer?

MockServer is another tool for mocking HTTP and HTTPS services and verifying requests. It can be useful for integration tests where you need to assert that your service called a dependency correctly. Tool choice depends on ecosystem, team familiarity, and infrastructure.

#### Q116. What is service virtualization?

Service virtualization simulates dependent systems at a broader level than simple mocks, often including stateful behavior, complex protocols, and realistic environments. It helps when dependencies are costly, unstable, unavailable, or hard to configure. It must be maintained carefully to avoid false confidence.

#### Q117. What is contract testing?

Contract testing verifies that service providers and consumers agree on API expectations. It prevents breaking changes such as removed fields, renamed fields, changed types, or changed status codes. It is especially valuable in microservices because teams deploy independently.

#### Q118. What is consumer-driven contract testing?

Consumer-driven contract testing starts with consumer expectations and verifies that the provider satisfies them. Pact is a common tool. This reduces provider changes that accidentally break real consumers. The tradeoff is that contracts must be curated so they do not become noisy or redundant.

#### Q119. How do you use OpenAPI in API testing?

OpenAPI can drive documentation, request/response validation, client generation, and contract checks. Tests can validate that actual responses match documented schemas and that endpoints behave consistently. But OpenAPI only helps if the spec is accurate and version-controlled.

#### Q120. How do you prevent mocks from becoming misleading?

Validate mocks against OpenAPI or Pact contracts, review stubs during API changes, run provider integration tests regularly, and avoid testing only mocks. Mocks should support fast feedback, not replace real environment validation. A mature pipeline uses both mocked and real integration tests.

## Chapter 9 - CI/CD, Reporting, Logging, Parallel Execution, and Observability

#### Q121. How do you run REST Assured tests in CI/CD?

Use Maven or Gradle commands in Jenkins, GitHub Actions, or another CI system. Pass environment, tags, and secrets through pipeline configuration. Run fast smoke tests on pull requests and broader suites on release or schedule. Publish reports and logs as build artifacts.

#### Q122. What should run in a pull request pipeline?

Run fast, reliable smoke, contract, and critical regression tests that provide quick feedback. Avoid long end-to-end suites unless the change is high risk. A strong CI strategy uses tags and risk-based selection so developers get feedback without waiting too long.

#### Q123. What should run in a nightly pipeline?

Run broader regression, negative tests, compatibility checks, longer integration suites, and selected performance sanity checks. Nightly pipelines are good for coverage that is valuable but too slow for every pull request. Failures should be triaged quickly or the suite loses trust.

#### Q124. How do you integrate REST Assured with Jenkins?

Create pipeline stages for checkout, dependency install, test execution, report generation, and artifact publishing. Inject secrets from Jenkins credentials. Use parameters for environment and test tags. Archive logs and Allure/Extent reports. Mark unstable builds carefully when tests are non-blocking.

#### Q125. How do you integrate REST Assured with GitHub Actions?

Use a workflow that checks out code, sets up Java, caches Maven or Gradle dependencies, runs tagged tests, injects secrets from GitHub Secrets, and uploads test reports. Matrix jobs can run suites across environments or Java versions, but avoid overwhelming shared test environments.

#### Q126. How do you Dockerize API tests?

Create a Docker image with Java, build tool, test code, and runtime configuration. Run tests with environment variables for base URL and secrets. Docker helps make CI execution consistent. Avoid baking secrets into the image. Use containers for repeatability, not as a replacement for good test design.

#### Q127. What is Allure reporting useful for?

Allure provides readable test reports with steps, attachments, request/response logs, categories, trends, and failure details. It is useful for communicating results to engineers and stakeholders. A senior framework attaches sanitized payloads and correlation IDs only on failure or relevant steps.

```yaml
name: api-tests

on:
  pull_request:
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '21'
      - run: mvn test -Denv=qa -Dgroups=smoke
        env:
          API_CLIENT_SECRET: ${{ secrets.API_CLIENT_SECRET }}
```

#### Q128. What is Extent Reports useful for?

Extent Reports can produce rich HTML reports with test status, logs, screenshots, and custom details. For API tests, attach request and response data carefully. Tool choice between Allure and Extent often depends on team preference, existing infrastructure, and reporting needs.

#### Q129. How do you log requests and responses safely?

Log method, URL, sanitized headers, payload, status, response body, timing, and correlation ID. Mask tokens, passwords, API keys, cookies, and sensitive personal data. Prefer logging on failure to reduce noise. Good logs should help reproduction without creating compliance risk.

#### Q130. What are correlation IDs and trace IDs?

Correlation IDs and trace IDs connect a test request to server logs, distributed traces, and downstream service calls. Tests should capture and report them on failures. They are critical in microservices because a single API call may pass through gateways, services, queues, and databases.

#### Q131. What is observability for API tests?

Observability means tests produce enough signal to diagnose failures across the system. This includes logs, metrics, traces, request IDs, timing, dependency status, and environment metadata. Senior API automation connects test failures to service telemetry instead of treating tests as isolated black boxes.

#### Q132. How do you handle timeouts?

Set explicit connection and socket timeouts appropriate to the environment. Validate timeout behavior for clients and APIs when possible. Avoid infinite waits and fixed sleeps. For async flows, use bounded polling. Timeout failures should include enough details to distinguish slow API, network issue, or test environment problem.

#### Q133. How do you prevent flaky tests in CI?

Use isolated data, stable environments, explicit waits for async behavior, no fixed sleeps, clear ownership, idempotent setup, controlled dependencies, and useful diagnostics. Quarantine only as a temporary measure. A senior team tracks flaky tests as engineering debt, not harmless noise.

#### Q134. How do you scale API test execution?

Use tags, suite partitioning, parallel execution, sharding, Docker, selective PR runs, and nightly/regression schedules. Remove redundant tests and push coverage down to contract or unit layers when possible. Scaling is not just running more threads; it is reducing unnecessary work while preserving risk coverage.

#### Q135. What metrics should an API automation team track?

Track pass rate, failure categories, flaky rate, mean triage time, suite duration, endpoint coverage, contract coverage, critical path coverage, defect detection, escaped defects, and pipeline blocking frequency. Metrics should drive decisions, not become vanity numbers.

## Chapter 10 - Senior-Level API Testing Interview Scenarios

#### Q136. How would you design API tests for a microservices platform?

I would combine service-level integration tests, consumer-driven contract tests, smoke tests, negative tests, auth tests, and limited cross-service workflow tests. Each service owns its API tests, while shared standards define schemas, error format, auth, logging, and CI gates. The goal is fast feedback without creating a fragile end-to-end dependency chain.

#### Q137. How would you test an order creation API?

Test successful order creation, required fields, invalid product IDs, inventory constraints, pricing calculations, duplicate requests, idempotency keys, auth rules, payment dependency behavior, event publication, and retrieval after creation. Validate status, Location header if applicable, response schema, order state, and correlation ID.

#### Q138. How would you test a payment API?

Focus on idempotency, security, auth scopes, amount validation, currency rules, duplicate charges, timeouts, retries, error handling, reconciliation, and auditability. Use mocks or sandbox providers for external payment gateways. Never run destructive real payment tests in normal CI.

#### Q139. How would you test an API with eventual consistency?

Validate immediate response separately from eventual state. Use bounded polling with correlation IDs to check the final state or emitted event. Avoid fixed sleeps. Define acceptable consistency windows with the product and backend teams, then encode them clearly in the test.

#### Q140. How would you debug an API test that passes locally but fails in CI?

Compare environment URLs, secrets, test data, network access, timeouts, parallelism, Java/build versions, clock/time zone, and dependency state. CI failures often expose hidden assumptions such as local cached tokens, execution order, or shared data. Capture logs and correlation IDs from CI to reproduce.

#### Q141. How would you handle an endpoint that is frequently unstable?

First classify the instability: product bug, dependency issue, environment issue, or test design problem. Add diagnostics, isolate data, check traces, and discuss ownership with the service team. Do not simply add retries. If needed, quarantine temporarily with a tracked issue and keep stable contract or mocked tests running.

#### Q142. How would you test backward compatibility for an API?

Run contract tests for existing consumers, validate old fields remain compatible, check additive changes, verify versioned endpoints, and test old clients when possible. Removing fields, changing types, changing enum semantics, or changing error codes can break consumers even if provider tests pass.

#### Q143. How would you test API versioning?

Validate routing, headers or URI version selection, schema differences, deprecated behavior, compatibility guarantees, and error responses for unsupported versions. Ensure tests cover active versions and migration paths. Strong candidates mention sunset policies and consumer communication.

#### Q144. How would you test an API gateway?

Test routing, authentication, authorization, rate limiting, request/response transformation, CORS if applicable, headers, timeouts, retries, circuit breaking, and observability headers. Gateway tests should be separate from every service’s business tests to avoid duplication.

#### Q145. How would you test search APIs?

Test query parsing, filters, sorting, pagination, relevance expectations, empty results, special characters, case sensitivity, partial matches, invalid syntax, authorization filters, and performance sanity. Search results can be non-deterministic, so assertions should focus on stable guarantees unless ranking is explicitly tested.

#### Q146. How would you test APIs that return large payloads?

Validate pagination, streaming or compression if supported, response size limits, performance sanity, memory-safe client handling, schema for representative items, and partial field selection if available. Avoid asserting entire huge payloads. Large responses should be tested for usability and operational risk.

#### Q147. How would you test a create/update conflict scenario?

Use two requests that target the same resource state, such as duplicate creation or stale version update. Validate 409 response, error code, message, and no unintended data corruption. Conflict testing is important for systems using optimistic locking, uniqueness constraints, and concurrent clients.

#### Q148. How would you explain REST Assured framework design to an Apple/Meta/Google-level interviewer?

I would start with requirements: microservices, multiple environments, secure auth, parallel CI, contract drift, and failure triage. Then I would describe layered architecture: config, clients, services, models, schemas, test data, and tests. I would cover test types, data isolation, token management, schema validation, mocks, contract tests, reports, logs, traces, and scaling. I would end with tradeoffs: fast PR suites vs broader nightly suites, real dependencies vs mocks, and confidence vs maintainability.

#### Q149. What are the most common API automation anti-patterns?

Anti-patterns include status-code-only tests, hardcoded tokens, shared mutable data, fixed sleeps, no negative tests, no schema validation, giant utility classes, tests depending on execution order, logging secrets, testing everything through E2E flows, and ignoring flaky tests. Senior engineers remove these early because they make suites untrustworthy.

#### Q150. How do you answer 'What makes you senior in API testing?'

A strong answer is: I design API quality systems, not just scripts. I think about contracts, risk, data, auth, security, observability, CI speed, debugging, ownership, and long-term maintainability. I can write REST Assured tests, but I can also explain which tests should not be written, which should be contract tests, which should use mocks, and which should block releases.

## Use It

Use this guide as a mock interview loop.

1. Pick one chapter.
2. Read the question.
3. Answer out loud in 60-120 seconds.
4. Include one real tradeoff.
5. Include one debugging or failure-mode detail.
6. Add a small REST Assured example if the question is implementation-related.
7. Compare your answer to the guide.
8. Repeat until your answer sounds natural rather than memorized.

A strong senior-level answer usually follows this shape:

```text
Context -> API behavior -> REST Assured approach -> Validation depth -> Tradeoff -> Failure/debugging plan
```

Example:

```text
For authentication testing, I separate authentication from authorization. 
I use a token manager to generate role-based tokens, then test missing, malformed, expired, and insufficient-scope tokens.
The tests validate status codes, stable error codes, and correlation IDs.
I avoid hardcoding tokens and mask Authorization headers in logs.
For debugging, I capture the request, response, trace ID, environment, and token role without exposing the token itself.
```

## Ship It

Create these artifacts before an interview.

### 1. REST Assured Framework Architecture Summary

Include:

- Folder structure.
- Layer responsibilities.
- Request/response spec strategy.
- Token management.
- Environment config.
- Reporting and logging.
- Schema validation.
- CI/CD test suite strategy.
- Failure triage model.

### 2. API Test Strategy Cheat Sheet

Include:

- Smoke tests.
- Functional tests.
- Negative tests.
- Contract tests.
- Security regression checks.
- Data-driven validation tests.
- Limited end-to-end workflows.
- Performance sanity checks.

### 3. Authentication Testing Cheat Sheet

Include:

- No token.
- Malformed token.
- Expired token.
- Invalid signature.
- Wrong issuer.
- Wrong audience.
- Missing claims.
- Insufficient scope.
- Wrong role.
- Object ownership violation.
- Token refresh.
- Revoked token.

### 4. JSON Schema Validation Examples

Include schemas for:

- Successful response.
- Error response.
- Pagination response.
- Nested object response.
- Array response.
- Enum field response.

### 5. Five STAR Stories

Prepare one STAR story for each scenario.

#### Flaky API Test

- Situation: A CI API test failed randomly.
- Task: Stabilize the suite without hiding real defects.
- Action: Added isolated data, bounded polling, correlation IDs, and failure logs.
- Result: Reduced flaky failures and improved triage time.

#### Authentication Failure

- Situation: Protected APIs started returning 401 in CI.
- Task: Identify whether the issue was test, secret, token, or service behavior.
- Action: Checked token generation, scopes, expiration, secret rotation, and masked logs.
- Result: Fixed CI secret configuration and added token health checks.

#### Contract Mismatch

- Situation: A provider changed a response field type.
- Task: Detect and prevent consumer breakage.
- Action: Added schema and Pact/OpenAPI validation in CI.
- Result: Prevented incompatible deployment and improved API change process.

#### CI Pipeline Failure

- Situation: API regression blocked release.
- Task: Triage quickly and classify failure.
- Action: Used logs, trace IDs, environment metadata, and request payloads.
- Result: Identified backend defect or environment issue with evidence.

#### Framework Redesign

- Situation: Existing API tests were duplicated and hard to maintain.
- Task: Redesign framework for scale.
- Action: Introduced client/service layers, reusable specs, token manager, schema structure, and reporting.
- Result: Reduced duplication, improved readability, and made CI execution more reliable.

## Exercises

### Easy Exercises

1. Write a REST Assured GET test that validates status code, content type, and one JSON field.
2. Write a POST test that sends a POJO request body.
3. Validate a 404 response for a missing resource.
4. Extract an ID from a create response.
5. Validate that an array response contains at least one item.
6. Add a bearer token header using a reusable request spec.
7. Validate `Content-Type` and `X-Correlation-Id` headers.
8. Write a negative test for a missing required field.
9. Validate a nested JSON field using JSONPath.
10. Add request and response logging only when validation fails.

### Medium Exercises

1. Build a small REST Assured framework with `config/`, `services/`, `models/`, `schemas/`, and `tests/`.
2. Add a TokenManager that caches tokens per role.
3. Add JSON schema validation for success and error responses.
4. Add JUnit 5 parameterized tests for validation errors.
5. Add WireMock for one downstream dependency.
6. Create separate smoke and regression test tags.
7. Add Allure reporting with sanitized request/response attachments.
8. Add bounded polling for an async order status endpoint.
9. Create a GitHub Actions workflow for smoke tests.
10. Add parallel execution and fix shared data issues.

### Hard Exercises

1. Design a production-grade API automation framework for 20 microservices.
2. Add consumer-driven contract testing with Pact.
3. Validate OpenAPI contract drift in CI.
4. Implement role-based and object-level authorization tests.
5. Design a test data strategy that supports parallel execution across environments.
6. Add correlation ID propagation from test logs to service traces.
7. Build a failure classification system for API test failures.
8. Create a strategy for testing rate limits without damaging shared environments.
9. Design tests for idempotency in payment or order APIs.
10. Create an interview-ready system design answer for API automation at scale.

## Key Terms

| Term | Interview meaning |
| ---- | ----------------- |
| REST Assured | Java library for testing REST APIs with readable request/response syntax. |
| RequestSpecification | Reusable request configuration for base URI, headers, auth, filters, and parameters. |
| ResponseSpecification | Reusable response expectations such as status, headers, content type, and timing. |
| JSONPath | Query language for selecting values from JSON responses. |
| XMLPath | Query language for selecting values from XML responses. |
| Serialization | Converting Java objects into JSON or XML request payloads. |
| Deserialization | Converting JSON or XML responses into Java objects. |
| POJO | Plain Java object used as a request or response model. |
| JSON Schema | Formal structure for validating JSON fields, types, required properties, and constraints. |
| OAuth2 | Authorization framework commonly used for delegated API access. |
| JWT | Token format containing claims such as issuer, audience, subject, expiration, roles, or scopes. |
| Contract Testing | Testing that provider and consumer expectations remain compatible. |
| WireMock | HTTP stubbing and mocking tool used to simulate dependencies. |
| MockServer | Tool for mocking and verifying HTTP/HTTPS interactions. |
| Idempotency | Repeating the same request produces the same intended result. |
| Correlation ID | Identifier used to connect requests across logs and services. |
| Rate Limiting | Controlling how many requests a client can make over a period of time. |
| CI/CD | Continuous integration and delivery process where automated tests run in pipelines. |
| Data-Driven Testing | Running the same test logic with multiple inputs and expected outputs. |
| Service Virtualization | Simulating dependency behavior for controlled integration testing. |
| OpenAPI | Specification format for describing REST API contracts. |
| Pact | Consumer-driven contract testing framework. |
| Hamcrest | Matcher library commonly used with REST Assured assertions. |
| AssertJ | Fluent Java assertion library useful for object-level checks. |
| TestNG DataProvider | TestNG mechanism for supplying multiple data sets to a test. |
| JUnit 5 Parameterized Test | JUnit mechanism for running one test with multiple arguments. |
| Retry Strategy | Controlled retry handling for transient failures, not a way to hide defects. |
| Bounded Polling | Repeated checks with timeout for asynchronous state changes. |
| Schema Drift | Unintended change in response structure or field types. |
| Object-Level Authorization | Ensuring users can access only resources they own or are permitted to access. |
| Trace ID | Identifier used in distributed tracing to follow requests across services. |
| Test Pyramid | Strategy that favors many fast lower-level tests and fewer broad E2E tests. |
| Test Trophy | Strategy emphasizing high-value integration tests. |
| Flaky Test | Test that passes or fails inconsistently without a clear product change. |
| Smoke Test | Small critical suite that validates basic service health and release readiness. |
| Regression Test | Test suite designed to catch previously working behavior that breaks. |
| Negative Testing | Testing invalid, unauthorized, malformed, or boundary inputs. |
| Boundary Testing | Testing minimum, maximum, and edge input values. |
| Service Layer | Framework layer that wraps API operations by domain. |
| Client Layer | Framework layer that handles HTTP execution details. |
| Token Manager | Utility for acquiring, caching, refreshing, and invalidating auth tokens. |
| Secret Management | Secure storage and injection of credentials outside source code. |
| Observability | Logs, metrics, traces, and IDs that make failures diagnosable. |

## Further Reading

- REST Assured official documentation
- JUnit 5 documentation
- TestNG documentation
- WireMock documentation
- OpenAPI specification
- Pact documentation
- OWASP API Security Top 10

## Source Notes

- This lesson is designed as a modern API Testing and REST Assured interview-preparation guide.
- The answers are written for current REST Assured-style automation using Java, reusable request specifications, response specifications, schema validation, authentication handling, mocking, CI/CD, and production-grade framework design.
- Candidates should validate exact APIs against the latest official REST Assured, JUnit, TestNG, WireMock, and OpenAPI documentation before interviews or production use.
