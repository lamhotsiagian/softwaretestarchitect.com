"use client";

import { useState } from "react";
import {
  blogPosts,
  companies,
  comparison,
  faqs,
  pricing,
  products,
  rolePrep,
  steps,
} from "./data";
import { absoluteUrl, donationUrl, jsonLd, linkedinUrl, siteName } from "./seo";

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Software Test Architect QA Interview Prep",
  url: absoluteUrl("/"),
  description:
    "QA and SDET interview prep with role-based question banks, automation lessons, and test architecture career resources.",
  isPartOf: {
    "@type": "WebSite",
    name: siteName,
    url: absoluteUrl("/"),
  },
  about: [
    "QA interview prep",
    "SDET interview questions",
    "test automation interviews",
    "software testing career resources",
  ],
  mainEntity: {
    "@type": "ItemList",
    name: "Software Test Architect sitelinks",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "QA Automation Roadmap", url: absoluteUrl("/roadmap") },
      { "@type": "ListItem", position: 2, name: "QA Automation Catalog", url: absoluteUrl("/catalog") },
      { "@type": "ListItem", position: 3, name: "Role-Based Q&A", url: absoluteUrl("/role-prep") },
      { "@type": "ListItem", position: 4, name: "QA Automation Lessons", url: absoluteUrl("/lesson") },
    ],
  },
};

const homeFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

/* ─── Curriculum / tracks ───────────────────────────────────────────────── */
function CurriculumSection() {
  const [openTracks, setOpenTracks] = useState<Record<string, boolean>>({});
  const totalQuestions = rolePrep.reduce((s, r) => s + r.qas.length, 0);

  function toggle(id: string) {
    setOpenTracks((p) => ({ ...p, [id]: !p[id] }));
  }

  return (
    <section className="section" id="curriculum">
      <div className="shell">
        <div className="section-label">CURRICULUM · {rolePrep.length} TRACKS · {totalQuestions} QUESTIONS</div>
        <h2>Interview prep by role. Foundational to senior-level.</h2>
        <p className="section-desc">
          Select a track to expand its full question set — ordered from
          foundational to senior-level within each role. Every question ships
          with a rubric-scored answer calibrated to that role&apos;s hiring loop.
        </p>

        <div className="status-legend" style={{ marginTop: 20 }}>
          <span className="status-dot"><span className="dot-circle plan" />Entry</span>
          <span className="status-dot"><span className="dot-circle wip" />Mid</span>
          <span className="status-dot"><span className="dot-circle done" />Senior</span>
        </div>

        <div className="curriculum">
          {rolePrep.map((role, idx) => {
            const isOpen = !!openTracks[role.id];
            return (
              <div className="track" key={role.id}>
                <button
                  className={`track-header ${isOpen ? "open" : ""}`}
                  onClick={() => toggle(role.id)}
                  aria-expanded={isOpen}
                >
                  <span className="track-num">{String(idx + 1).padStart(2, "0")}</span>
                  <span className="track-icon">{role.icon}</span>
                  <span className="track-name">{role.title}</span>
                  <span className="track-tagline">{role.tagline}</span>
                  <span className="track-count">{role.qas.length} questions</span>
                  <span className="track-chevron" aria-hidden="true">▼</span>
                </button>

                <div className={`track-body ${isOpen ? "open" : ""}`}>
                  <table className="q-table" aria-label={`${role.title} questions`}>
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Question</th>
                        <th>Level</th>
                      </tr>
                    </thead>
                    <tbody>
                      {role.qas.map((qa, qi) => {
                        const level = qi < 3 ? "entry" : qi < 7 ? "mid" : "senior";
                        const levelLabel = qi < 3 ? "Entry" : qi < 7 ? "Mid" : "Senior";
                        return (
                          <tr key={qi}>
                            <td className="q-num-cell">{String(qi + 1).padStart(2, "0")}</td>
                            <td className="q-text">{qa.q}</td>
                            <td>
                              <span className={`q-diff ${level}`}>{levelLabel}</span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <div className="track-cta">
                    <a className="btn btn-small btn-primary" href="/role-prep">Practice {role.title} →</a>
                    <a className="btn btn-small btn-ghost" href="/lesson">Browse lessons →</a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ marginTop: 16, fontFamily: "var(--mono)", fontSize: ".72rem", color: "var(--muted-2)", textTransform: "uppercase", letterSpacing: ".08em" }}>
          Indexed questions: {totalQuestions}
        </p>
      </div>
    </section>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */
function Hero() {
  return (
    <section className="hero">
      <div className="shell">
        <p className="hero-meta">
          <span>STA.000</span> · interview prep v1.0 · 8 tracks · MIT
        </p>
        <h1>
          QA Interview Prep<br />
          <em>from Scratch.</em>
        </h1>
        <p className="hero-sub">
          80 questions. 8 roles. Every answer built from real hiring-panel
          rubrics before a single generic chatbot gets consulted.
        </p>
        <p className="hero-by">
          Maintained by <a href="#founder">Lamhot Siagian</a> · AI Engineering · AI Evaluation · Test Architect · PhD Candidate.
          Run live on your next interview.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="/role-prep">Start free mock interview</a>
          <a className="btn btn-ghost" href={donationUrl} target="_blank" rel="noopener noreferrer">Donate</a>
          <a className="btn btn-ghost" href="#curriculum">Browse curriculum</a>
        </div>
        <p className="hero-note">FREE.FOREVER · OPTIONAL.DONATION · NO FABRICATED ANSWERS</p>
      </div>
    </section>
  );
}

/* ─── Company strip ──────────────────────────────────────────────────────── */
function CompanyStrip() {
  return (
    <div className="company-strip">
      <div className="shell">
        <p className="company-label">INTERVIEWING.AT — trademarks of respective owners</p>
        <div className="chips">
          {companies.map((c) => <span className="chip" key={c}>{c}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ─── Mission / how this works ───────────────────────────────────────────── */
function Mission() {
  return (
    <section className="mission">
      <div className="shell">
        <div className="mission-inner">
          <p className="mission-label">HOW.THIS.WORKS</p>
          <div className="mission-body">
            <h2>Most QA prep teaches the wrong signals.</h2>
            <p>
              A LeetCode algorithm here, a generic behavioral framework there, a
              "what is Selenium?" question somewhere else. The pieces never line
              up with what a real QA hiring panel actually asks. You demo a
              Playwright suite but can't explain its fixture strategy. You list
              Appium on your resume but can't defend a device-farm architecture
              decision.
            </p>
            <p>
              This is the spine. 8 tracks, 80 questions, calibrated answers for
              Manual QA through Test Architecture leads. Linear test theory at
              one end, autonomous CI/CD quality gates at the other. Every
              question built from real interview patterns. Every answer scored
              across dimensions a senior QA hiring manager would actually use.
            </p>
            <p>
              Run the mock interview, get your score, review the rubric, keep
              the artifact. No five-minute explainer videos. No copy-paste
              resumes. No fabricated experience. Free, structured, and built to
              run the day before your interview.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Progress stats ─────────────────────────────────────────────────────── */
function StatsStrip() {
  const stats = [
    { label: "Tracks", value: "8 / 8", pct: 100 },
    { label: "Questions", value: "80 / 80", pct: 100 },
    { label: "Scoring dimensions", value: "6", pct: 100 },
    { label: "Languages", value: "4", pct: 100 },
  ];
  return (
    <div className="stats-strip">
      {stats.map((s) => (
        <div className="stat-item" key={s.label}>
          <div className="stat-label">{s.label}</div>
          <div className="stat-bar-wrap">
            <div className="stat-bar" style={{ width: `${s.pct}%` }} />
          </div>
          <div className="stat-value"><strong>{s.value}</strong></div>
        </div>
      ))}
    </div>
  );
}

/* ─── How it works (3 steps) ─────────────────────────────────────────────── */
function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="shell">
        <div className="section-label">RUN.SEQUENCE / 3 STEPS TO INTERVIEW-READY</div>
        <h2>From zero to interview-ready.</h2>
        <p className="section-desc">
          No fluff. No generic prep. Three steps designed specifically for QA
          engineers, SDETs, and test architects.
        </p>
        <div className="feat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginTop: 28 }}>
          {steps.map((step) => (
            <div className="feat-card" key={step.index}>
              <p className="preview-label" style={{ marginTop: 0, marginBottom: 8 }}>[{step.index}]</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <span className="feat-tag">{step.tag}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 24 }}>
          <a className="btn btn-primary" href="/role-prep">Start your free QA interview</a>
          <span style={{ marginLeft: 12, fontFamily: "var(--mono)", fontSize: ".72rem", color: "var(--muted-2)", textTransform: "uppercase", letterSpacing: ".08em" }}>
            FREE.FOREVER · DONATIONS.OPTIONAL
          </span>
        </div>
      </div>
    </section>
  );
}

/* ─── Comparison ─────────────────────────────────────────────────────────── */
function Comparison() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-label">DIFF.01 / QA SPECIFICITY</div>
        <h2>Built for QA interview prep.</h2>
        <p className="section-desc">
          See how a QA-specific platform compares to generic interview tools.
        </p>
        <div className="compare-wrap">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Criteria</th>
                <th>Generic AI tool</th>
                <th>Software Test Architect</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([crit, gen, sta]) => (
                <tr key={crit}>
                  <td>{crit}</td>
                  <td>{gen}</td>
                  <td className="sta-col">{sta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/* ─── Features / coverage ────────────────────────────────────────────────── */
function Coverage() {
  const items = [
    { icon: "⚙️", title: "Knows automation", body: "Page objects, fixtures, selectors, parallel execution, CI integration. Real Playwright, Selenium, and Cypress questions — not theory.", tag: "PLAYWRIGHT.SELENIUM.CYPRESS" },
    { icon: "🔌", title: "Knows API testing", body: "REST, GraphQL, contract tests, schema validation, auth flows, idempotency, and service virtualization.", tag: "POSTMAN.PACT.RESTASSURED" },
    { icon: "🚀", title: "Knows CI/CD", body: "Pipeline design, test sharding, flaky-test quarantine, deployment gates, rollback signals, and build diagnostics.", tag: "GITHUB.ACTIONS.JENKINS" },
    { icon: "📱", title: "Knows mobile", body: "iOS, Android, Appium, emulator/simulator strategy, device farms, biometrics, and release readiness.", tag: "IOS.ANDROID.APPIUM" },
  ];
  return (
    <section className="section">
      <div className="shell">
        <div className="section-label">STACK.COVERAGE / FULL QA SPECTRUM</div>
        <h2>Built for QA engineers. Every level. Every framework.</h2>
        <p className="section-desc">
          Every question, category, and score reflects how QA hiring managers
          actually evaluate candidates.
        </p>
        <div className="feat-grid" style={{ marginTop: 24 }}>
          {items.map((item) => (
            <div className="feat-card" key={item.title}>
              <p style={{ fontSize: "1.5rem", margin: "0 0 8px" }}>{item.icon}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="feat-tag">{item.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Founder / colophon ─────────────────────────────────────────────────── */
function Founder() {
  return (
    <section className="colophon" id="founder">
      <div className="shell">
        <div className="colophon-inner">
          <p className="colophon-label">FOUNDER.LOG / WHY.THIS.EXISTS</p>
          <div className="colophon-body">
            <blockquote>
              "Most QA candidates don't fail because they lack experience. They
              fail because they can't explain their testing decisions like an
              architect."
            </blockquote>
            <p>
              My background sits at the intersection of AI Engineering, AI
              Evaluation, and Test Architecture. As a PhD Candidate, I care
              deeply about how AI systems are measured, validated, and trusted in
              real engineering environments. Software Test Architect connects
              that research mindset with practical QA craft: structured mock
              interviews, rubric-based feedback, reusable answer frameworks, and
              lessons for real automation work.
            </p>
            <p>
              The website is completely free. If it helps your interview prep,
              you can support future lessons with an optional donation.
            </p>
            <div className="colophon-attr">
              <div className="colophon-avatar">LS</div>
              <div>
                <h4>Lamhot Siagian</h4>
                <p>AI ENGINEERING · AI EVALUATION · TEST ARCHITECT · PHD CANDIDATE</p>
              </div>
            </div>
            <div className="clone-block">
              <code>buymeacoffee.com/lamhot</code>
              <button className="copy-btn" onClick={() => { navigator.clipboard?.writeText(donationUrl); }}>cp</button>
            </div>
            <p style={{ marginTop: 12 }}>
              <a className="btn btn-small" href={donationUrl} target="_blank" rel="noopener noreferrer">Donate</a>
              <a className="btn btn-small btn-ghost" href={linkedinUrl} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 8 }}>LinkedIn</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Support ────────────────────────────────────────────────────────────── */
function Pricing() {
  return (
    <section className="section" id="pricing">
      <div className="shell">
        <div className="section-label">SUPPORT / OPTIONAL.DONATION</div>
        <h2>Everything here is free.</h2>
        <p className="section-desc">Use the lessons, mock practice, and role prep without paying. Donations are optional and help keep the project growing.</p>
        <div className="pricing-grid">
          {pricing.map((plan) => (
            <div className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.tier}>
              <p className="price-tier">{plan.label}</p>
              <p className="price-amount">{plan.price}</p>
              <p className="price-period">{plan.period}</p>
              <ul className="price-features">
                {plan.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <a className="btn" href={plan.price === "Donate" ? donationUrl : "/role-prep"} target={plan.price === "Donate" ? "_blank" : undefined} rel={plan.price === "Donate" ? "noopener noreferrer" : undefined}>{plan.cta}</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Products / toolkits ────────────────────────────────────────────────── */
function Toolkits() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-label">RESOURCES / QA.CAREER</div>
        <h2>Go beyond mock interviews with free career resources.</h2>
        <p className="section-desc">
          800+ interview Q&amp;A, Playwright framework projects, API testing
          guides, and a manual-to-automation roadmap. No payment required.
        </p>
        <div className="feat-grid" style={{ gridTemplateColumns: "repeat(3,1fr)", marginTop: 24 }}>
          {products.slice(0, 3).map((p) => (
            <div className="feat-card" key={p.title} style={{ display: "flex", flexDirection: "column" }}>
              <p className="preview-label" style={{ marginTop: 0, marginBottom: 8 }}>{p.price}</p>
              <h3 style={{ marginTop: 0 }}>{p.title}</h3>
              <p style={{ fontSize: ".82rem", marginBottom: 12 }}>{p.subtitle}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6, marginTop: "auto" }}>
                {p.bullets.map((b) => (
                  <li key={b} style={{ fontSize: ".8rem", color: "var(--muted)" }}>
                    <span style={{ color: "var(--accent)", fontFamily: "var(--mono)", marginRight: 6 }}>↳</span>{b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 16 }}>
          <a className="btn" href="/store">Browse free resources</a>
          <a className="btn btn-ghost" href={donationUrl} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 8 }}>Donate</a>
          <span style={{ marginLeft: 12, fontFamily: "var(--mono)", fontSize: ".7rem", color: "var(--muted-2)", textTransform: "uppercase", letterSpacing: ".08em" }}>
            FREE.ACCESS · FREE.UPDATES.FOREVER
          </span>
        </p>
      </div>
    </section>
  );
}

/* ─── Index / SEO nav ────────────────────────────────────────────────────── */
function IndexNav() {
  const cols = [
    {
      label: "BY.ROLE",
      items: rolePrep.map((r) => ({ label: `${r.icon} ${r.title}`, href: "/role-prep" })),
    },
    {
      label: "BY.TOPIC",
      items: [
        { label: "SDET Interview Prep", href: "/role-prep" },
        { label: "QA Roadmap", href: "/roadmap" },
        { label: "GitHub Catalog", href: "/catalog" },
        { label: "QA Automation Lessons", href: "/lesson" },
      ],
    },
    {
      label: "RESOURCES",
      items: [
        { label: "How it works", href: "/#how" },
        { label: "Curriculum", href: "/#curriculum" },
      ],
    },
  ];

  return (
    <section className="section">
      <div className="shell">
        <div className="section-label">INDEX / PREP.BY.PATH</div>
        <h2>Explore QA interview prep.</h2>
        <p className="section-desc">Prep by role, topic, or resource — everything in one place.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24, marginTop: 28 }}>
          {cols.map((col) => (
            <div key={col.label}>
              <p style={{ fontFamily: "var(--mono)", fontSize: ".68rem", textTransform: "uppercase", letterSpacing: ".1em", color: "var(--muted-2)", margin: "0 0 10px" }}>{col.label}</p>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 6 }}>
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} style={{ fontSize: ".875rem", color: "var(--muted)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                    >{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Blog ───────────────────────────────────────────────────────────────── */
function Blog() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-label">READING / BLOG</div>
        <h2>QA engineering deep-dives.</h2>
        <div className="blog-list">
          {blogPosts.map((post) => (
            <div className="blog-row" key={post.title}>
              <span className="blog-date">{post.date}</span>
              <div>
                <h3>{post.title}</h3>
                <p>{post.deck}</p>
              </div>
              <a className="btn btn-small" href="/blog">Read</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── FAQ ────────────────────────────────────────────────────────────────── */
function FAQ() {
  return (
    <section className="section">
      <div className="shell">
        <div className="section-label">FAQ.LOG</div>
        <h2>Frequently asked questions.</h2>
        <div className="faq">
          {faqs.map((item, i) => (
            <details key={item.q}>
              <summary>
                <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
                {item.q}
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Final CTA ──────────────────────────────────────────────────────────── */
function FinalCTA() {
  return (
    <section className="cta-banner">
      <div className="shell">
        <p className="section-label" style={{ justifyContent: "center" }}>EXEC.NOW</p>
        <h2>Your next QA interview is coming.</h2>
        <p>
          Join QA engineers who stopped guessing and started practising with a
          platform that actually knows the craft.
        </p>
        <a className="btn btn-primary" href="/role-prep">Start your free QA interview</a>
        <a className="btn" href={donationUrl} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 8 }}>Donate</a>
        <p className="cta-note">FREE.FOREVER · DONATIONS.OPTIONAL</p>
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */
function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href="/">
              <span className="logo-mark">STA</span>
              softwaretestarchitect.com
            </a>
            <p>Software Test Engineer Community · Interview Preparation · Automation · AI-Driven Test.</p>
          </div>
          <div>
            <h4>Interview Prep</h4>
            <a href="/roadmap">Roadmap</a>
            <a href="/catalog">Catalog</a>
            <a href="/lesson">Lesson</a>
            <a href="/role-prep">Role Q&amp;A</a>
          </div>
          <div>
            <h4>Resources</h4>
            <a href="/#how">How it works</a>
            <a href="/#curriculum">Curriculum</a>
          </div>
          <div>
            <h4>Explore</h4>
            <a href="/roadmap">Roadmap</a>
            <a href="/catalog">Catalog</a>
            <a href="/role-prep">Prep by Role</a>
            <a href="/lesson">Lessons</a>
          </div>
          <div>
            <h4>Contact</h4>
            <a href="https://www.linkedin.com/in/lamhotsiagian/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:lamhotsiagian2025@gmail.com">lamhotsiagian2025@gmail.com</a>
            <a href="https://github.com/Test-Architect/" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={donationUrl} target="_blank" rel="noopener noreferrer">Donate</a>
            <a href="/about">About &amp; Contribute</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            <a className="logo" href="/" style={{ gap: 6 }}>
              <span className="logo-mark" style={{ width: 22, height: 22, fontSize: ".62rem", borderRadius: 6 }}>STA</span>
              softwaretestarchitect.com
            </a>
          </span>
          <span>
            <a href="#">BACK.TO.TOP ↑</a>
          </span>
          <span>© 2026 SOFTWARETESTARCHITECT</span>
        </div>
      </div>
    </footer>
  );
}

/* ─── Page ───────────────────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([homePageSchema, homeFaqSchema]) }} />
      <Hero />
      <CompanyStrip />
      <Mission />
      <StatsStrip />
      <CurriculumSection />
      <HowItWorks />
      <Comparison />
      <Coverage />
      <Founder />
      <Pricing />
      <Toolkits />
      <Blog />
      <IndexNav />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}
