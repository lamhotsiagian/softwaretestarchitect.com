import { blogPosts, companies, comparison, coverage, faqs, pricing, products, steps } from "./data";

function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <div>
          <span className="kicker">MISSION.00 / BUILT FOR QA, SDET & TEST ARCHITECTS</span>
          <h1>
            Nail your QA interview with <span className="gradient-text">AI that understands test engineering.</span>
          </h1>
          <p className="hero-copy">
            Practice realistic SDET, automation, API, CI/CD, performance, mobile, and AI-driven testing interviews. Get scored like a senior QA hiring panel would score you — not like a generic chatbot.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="/mock">Start your free mock interview</a>
            <a className="btn" href="#how">See how it works</a>
          </div>
          <p className="trial-note">FREE.TO.START · 7.DAY.TRIAL ON PAID PLANS · NO FABRICATED EXPERIENCE</p>
          <div className="metric-strip">
            <div className="metric"><strong>8</strong><span>QA/SDET interview tracks</span></div>
            <div className="metric"><strong>6</strong><span>scoring dimensions</span></div>
            <div className="metric"><strong>24/7</strong><span>on-demand practice</span></div>
          </div>
        </div>
        <div className="terminal-card" aria-label="Interview preview card">
          <div className="terminal-top"><span className="dot" /><span className="dot" /><span className="dot" /> interview-session.ts</div>
          <div className="interview-preview">
            <span className="preview-label">LIVE MOCK · SENIOR SDET</span>
            <p className="question">Your Playwright test suite fails only in CI. Walk me through your triage plan, the telemetry you would inspect, and how you would prevent recurrence.</p>
            <div className="score-grid">
              <div className="score"><span>Technical accuracy</span><strong>91%</strong></div>
              <div className="score"><span>Coverage thinking</span><strong>88%</strong></div>
              <div className="score"><span>Clarity</span><strong>94%</strong></div>
              <div className="score"><span>Seniority signal</span><strong>86%</strong></div>
            </div>
            <div className="feedback">Strong root-cause workflow. Add a clearer rollback decision and flake quarantine policy for principal-level signal.</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoCloud() {
  return (
    <section className="logo-cloud">
      <div className="shell">
        <p>Interviewing at — trademarks belong to their respective owners. No affiliation implied.</p>
        <div className="chips">
          {companies.map((company) => <span className="chip" key={company}>{company}</span>)}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">RUN.SEQUENCE / 3 STEPS TO INTERVIEW-READY</span>
          <h2>From scattered prep to interview-ready.</h2>
          <p>No generic questions. No vague advice. A focused workflow designed for software testers, QA engineers, SDETs, and test architects.</p>
        </div>
        <div className="grid-3">
          {steps.map((step) => (
            <article className="card" key={step.index}>
              <span className="index">[{step.index}]</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <span className="feature-tag">{step.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">DIFF.01 / QA SPECIFICITY</span>
          <h2>Built for QA — not recycled from generic interview prep.</h2>
          <p>The product strategy mirrors how real QA hiring loops evaluate test architecture, communication, risk thinking, and automation maturity.</p>
        </div>
        <div className="compare" role="table" aria-label="Generic AI versus Software Test Architect comparison">
          <div className="compare-row head" role="row"><div>Criteria</div><div>Generic AI</div><div>Software Test Architect</div></div>
          {comparison.map(([criteria, generic, sta]) => (
            <div className="compare-row" role="row" key={criteria}>
              <div>{criteria}</div><div>{generic}</div><div>{sta}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coverage() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">STACK.COVERAGE / FULL QA SPECTRUM</span>
          <h2>Every level. Every testing layer. Every modern QA signal.</h2>
          <p>Use the same platform for entry-level QA prep, senior SDET system design, automation portfolio reviews, and AI-driven testing topics.</p>
        </div>
        <div className="grid-3">
          {coverage.map((item) => (
            <article className="card feature-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="feature-tag">{item.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="section">
      <div className="shell founder">
        <div className="profile">
          <div className="avatar">LS</div>
          <div>
            <h3>Lamhot Siagian</h3>
            <p>Founder · Software Test Architect</p>
            <p>Senior SDET, AI-driven automation, mobile/device testing, Playwright, Cypress, Appium, CI/CD, and test architecture.</p>
          </div>
        </div>
        <div className="card">
          <span className="eyebrow">FOUNDER.LOG / WHY THIS EXISTS</span>
          <p className="quote">“Most QA candidates do not fail because they lack experience. They fail because they cannot explain their testing decisions like an architect.”</p>
          <p>Software Test Architect turns that gap into a practice system: structured mock interviews, targeted feedback, reusable answer frameworks, career assets, and toolkits for real automation work.</p>
          <div className="metric-strip">
            <div className="metric"><strong>9+</strong><span>years in automation/testing</span></div>
            <div className="metric"><strong>AI</strong><span>driven test education</span></div>
            <div className="metric"><strong>SDET</strong><span>interview prep focus</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoleQABanner() {
  const roles = [
    { icon: "🔍", title: "Manual QA" },
    { icon: "⚙️", title: "SDET" },
    { icon: "🎭", title: "Playwright" },
    { icon: "🔌", title: "API Tester" },
    { icon: "🧭", title: "QA Lead" },
    { icon: "🌐", title: "Selenium" },
    { icon: "🤖", title: "Android" },
    { icon: "🍎", title: "iOS" },
  ];
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">ROLE.PREP / 8 SPECIALIST TRACKS</span>
          <h2>Top 10 Q&amp;As for every QA and SDET role.</h2>
          <p>Study the exact questions hiring panels ask — with expert-level answers tailored to your specialty. Manual QA, SDET, Playwright, API, Selenium, Android, iOS, and QA leadership.</p>
        </div>
        <div className="grid-4" style={{ marginBottom: 28 }}>
          {roles.map((role) => (
            <a key={role.title} href="/role-prep" className="card" style={{ textAlign: "center", padding: "22px 16px", textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: "1.9rem" }}>{role.icon}</span>
              <span style={{ fontWeight: 800, fontSize: "1rem", letterSpacing: "-0.02em" }}>{role.title}</span>
              <span className="feature-tag">10 Q&amp;As</span>
            </a>
          ))}
        </div>
        <div style={{ textAlign: "center" }}>
          <a className="btn btn-primary" href="/role-prep">Browse all role Q&amp;As →</a>
        </div>
      </div>
    </section>
  );
}

function CareerSuite() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">CAREER.SUITE / BEYOND MOCK INTERVIEWS</span>
          <h2>The full QA job hunt — interview, resume, cover letter, and application tracking.</h2>
          <p>Turn preparation into a repeatable operating system for applications, portfolio evidence, interview readiness, and hiring-panel communication.</p>
        </div>
        <div className="grid-3">
          <article className="card"><h3>Resume Studio</h3><p>Score resumes against QA signal, ATS parseability, achievement framing, JD match, structure, and red flags.</p><span className="feature-tag">NO.FABRICATION</span></article>
          <article className="card"><h3>Cover Letter Studio</h3><p>Generate role-specific cover letters from verified resume content and a selected tone: concise, warm, technical, or executive.</p><span className="feature-tag">TONE.PICK + PDF</span></article>
          <article className="card"><h3>Application Board</h3><p>Track roles from applied to offer, connect each role to its resume, cover letter, mock sessions, and upcoming interview dates.</p><span className="feature-tag">APPLIED → OFFER</span></article>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">PRICING / SIMPLE PLANS</span>
          <h2>Start free. Scale when interviews get serious.</h2>
          <p>Use this as a pricing UI template. Connect Stripe checkout when the product plans are finalized.</p>
        </div>
        <div className="grid-4 pricing">
          {pricing.map((plan) => (
            <article className={`card price-card ${plan.featured ? "featured" : ""}`} key={plan.tier}>
              <span className="badge">{plan.label}</span>
              <h3>{plan.tier}</h3>
              <div className="price">{plan.price} <small>{plan.period}</small></div>
              <ul>
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div style={{ marginTop: 22 }}><a className={plan.featured ? "btn btn-primary" : "btn"} href="/mock">{plan.cta}</a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">TOOLKITS / QA CAREER</span>
          <h2>Go beyond mock interviews with practical QA toolkits.</h2>
          <p>Digital products, framework packs, interview vaults, and AI-driven testing resources for software testers and SDETs.</p>
        </div>
        <div className="grid-3">
          {products.map((product) => (
            <article className="card product-card" key={product.title}>
              <div className="thumb">{product.title}</div>
              <span className="badge">{product.price}</span>
              <h3>{product.title}</h3>
              <p>{product.subtitle}</p>
              <ul>{product.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blog() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">READING / BLOG INDEX</span>
          <h2>SEO-ready content paths for QA search traffic.</h2>
          <p>Use these as starter article cards for interview preparation, automation frameworks, API testing, and AI-driven quality engineering.</p>
        </div>
        <div className="blog-list">
          {blogPosts.map((post) => (
            <article className="blog-item" key={post.title}>
              <time>{post.date}</time>
              <div><h3>{post.title}</h3><p>{post.body}</p></div>
              <a className="btn btn-small" href="/blog">Read</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-head">
          <span className="eyebrow">FAQ.LOG</span>
          <h2>Frequently asked questions.</h2>
          <p>Clear answers for users, buyers, and future implementation work.</p>
        </div>
        <div className="faq">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <div className="cta">
          <div>
            <h2>Your next QA interview is coming.</h2>
            <p>Stop guessing. Practice the exact signals hiring teams evaluate: test architecture, automation tradeoffs, communication, and delivery risk.</p>
          </div>
          <a className="btn btn-primary" href="/mock">Start practicing free</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <a className="logo" href="/"><span className="logo-mark">STA</span><span>softwaretestarchitect.com</span></a>
          <p>Software Test Engineer Community · Interview Preparation · Design · Automation · Quality · AI Driven Test.</p>
        </div>
        <div><h4>Interview Prep</h4><a href="/mock">QA Mock Interview</a><a href="/role-prep">Role Q&amp;A</a><a href="/interview-questions">Question Bank</a><a href="/pricing">Pricing</a></div>
        <div><h4>Resources</h4><a href="/store">Store</a><a href="/blog">Blog</a><a href="/#how">How it works</a></div>
        <div><h4>Legal</h4><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Contact</a></div>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LogoCloud />
      <HowItWorks />
      <Comparison />
      <Coverage />
      <RoleQABanner />
      <Founder />
      <CareerSuite />
      <Pricing />
      <Products />
      <Blog />
      <FAQ />
      <Footer />
    </main>
  );
}
