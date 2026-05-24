import { absoluteUrl, donationUrl, jsonLd, pageMetadata, siteName, siteUrl } from "../seo";

export const metadata = pageMetadata({
  title: "About — Open Source QA Interview Prep",
  description:
    "Software Test Architect is a free, open-source QA and SDET interview prep platform built by Lamhot Siagian, focused on AI Engineering, AI Evaluation, Test Architecture, and PhD-level research.",
  path: "/about",
  keywords: [
    "about Software Test Architect",
    "open source QA interview prep",
    "SDET interview platform",
    "contribute QA resources",
    "Lamhot Siagian",
    "AI Engineering",
    "AI Evaluation",
    "Test Architect",
    "PhD Candidate",
    "software testing community",
  ],
});

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Software Test Architect",
  url: absoluteUrl("/about"),
  description:
    "Software Test Architect is a free, open-source QA and SDET career preparation platform. Built by Lamhot Siagian.",
  publisher: {
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    founder: {
      "@type": "Person",
      name: "Lamhot Siagian",
      jobTitle: "AI Engineering, AI Evaluation, Test Architect, and PhD Candidate",
      url: "https://www.linkedin.com/in/lamhotsiagian/",
      email: "lamhotsiagian2025@gmail.com",
    },
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(aboutSchema) }}
      />
      <main id="main-content">

        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="role-prep-hero">
          <div className="shell">
            <span className="section-label">ABOUT / OPEN SOURCE</span>
            <h1>Software Test Architect</h1>
            <p className="hero-sub">
              A free, open-source platform for QA engineers and SDETs preparing for
              technical interviews, growing their automation skills, and building a
              career in software quality.
            </p>
          </div>
        </section>

        {/* ── What this is ──────────────────────────────────────────────── */}
        <section className="section" id="project">
          <div className="shell">
            <span className="section-label">THE PROJECT</span>
            <h2>What is Software Test Architect?</h2>
            <div className="about-grid">
              <div className="about-prose">
                <p>
                  Software Test Architect (<strong>STA</strong>) is a community-maintained
                  interview prep and learning platform focused entirely on the QA and SDET
                  discipline. Everything on the site is free — no paywalls, no accounts
                  required, no ads.
                </p>
                <p>
                  The platform covers mock interview practice, role-specific question banks
                  (Manual QA, SDET, Playwright, Selenium, API, Mobile, QA Lead), deep-dive
                  automation lessons, a QA/SDET glossary, and a curated open-source catalog
                  of automation repositories.
                </p>
                <p>
                  Content is calibrated to real hiring loops at companies like Google,
                  Amazon, Apple, Meta, and Stripe — covering technical depth, framework
                  design, CI/CD strategy, and seniority signal.
                </p>
              </div>
              <div className="about-stats-col">
                <div className="about-stat"><span className="about-stat-num">680+</span><span className="about-stat-label">lesson Q&amp;As</span></div>
                <div className="about-stat"><span className="about-stat-num">80</span><span className="about-stat-label">role-prep Q&amp;As</span></div>
                <div className="about-stat"><span className="about-stat-num">85+</span><span className="about-stat-label">glossary terms</span></div>
                <div className="about-stat"><span className="about-stat-num">11</span><span className="about-stat-label">roadmap phases</span></div>
                <div className="about-stat"><span className="about-stat-num">5</span><span className="about-stat-label">framework lessons</span></div>
                <div className="about-stat"><span className="about-stat-num">Free</span><span className="about-stat-label">forever</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* ── What's included ───────────────────────────────────────────── */}
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="shell">
            <span className="section-label">CONTENT MAP</span>
            <h2>What is included</h2>
            <div className="feat-grid">
              <div className="feat-card">
                <p className="feat-tag">LESSONS</p>
                <h3>Deep-dive lesson modules</h3>
                <p>Chapter-based Q&amp;A lessons for Selenium (109), Playwright (120), API/REST Assured (150), Appium (151), and XCUITest (150). Read inline with progress tracking.</p>
                <a href="/lesson" className="btn btn-small btn-ghost">Browse lessons →</a>
              </div>
              <div className="feat-card">
                <p className="feat-tag">ROLE PREP</p>
                <h3>Role-based Q&amp;A banks</h3>
                <p>Top 10 questions and expert answers for 8 roles — Manual QA, SDET, Playwright Engineer, API Tester, QA Lead, Selenium Engineer, Android, and iOS tester.</p>
                <a href="/role-prep" className="btn btn-small btn-ghost">Study by role →</a>
              </div>
              <div className="feat-card">
                <p className="feat-tag">ROLE Q&amp;A</p>
                <h3>Role-based practice</h3>
                <p>Top 10 questions and expert answers for 8 QA and SDET roles, with difficulty levels and scored answer rubrics calibrated to each role's hiring loop.</p>
                <a href="/role-prep" className="btn btn-small btn-ghost">Start practising →</a>
              </div>
              <div className="feat-card">
                <p className="feat-tag">GLOSSARY</p>
                <h3>QA &amp; SDET terminology</h3>
                <p>85+ definitions across Testing Fundamentals, Automation, API Testing, CI/CD, Performance, Mobile, Agile, Tools &amp; Frameworks, and AI/ML Testing.</p>
                <a href="/glossary" className="btn btn-small btn-ghost">Browse glossary →</a>
              </div>
              <div className="feat-card">
                <p className="feat-tag">ROADMAP</p>
                <h3>QA automation learning path</h3>
                <p>An interactive 11-phase roadmap from Testing Foundations through Web Automation, Selenium, Playwright, API, Mobile, Framework Design, CI/CD, Test Architecture, and AI QA.</p>
                <a href="/roadmap" className="btn btn-small btn-ghost">View roadmap →</a>
              </div>
              <div className="feat-card">
                <p className="feat-tag">CATALOG</p>
                <h3>Open-source repo catalog</h3>
                <p>A curated index of the Test-Architect GitHub organisation repositories — automation frameworks, SDET interview catalogs, cheatsheets, and sample projects.</p>
                <a href="/catalog" className="btn btn-small btn-ghost">Browse catalog →</a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Open Source ───────────────────────────────────────────────── */}
        <section className="section" id="open-source">
          <div className="shell">
            <span className="section-label">OPEN SOURCE</span>
            <h2>Built in the open</h2>
            <div className="about-prose wide">
              <p>
                Software Test Architect is open source. The site source code, lesson content,
                Q&amp;A data, glossary terms, and roadmap data are all publicly available on GitHub
                under the <strong>Test-Architect</strong> organisation.
              </p>
              <p>
                The project is built with <strong>Next.js 14</strong> (App Router, TypeScript),
                a custom light-terminal design system in plain CSS, and no third-party UI framework
                dependencies. Content is stored as TypeScript data arrays in{" "}
                <code>app/data.ts</code> and markdown lesson files in <code>doc/</code>.
              </p>
              <div className="about-tech-row">
                <span className="about-tech-tag">Next.js 14</span>
                <span className="about-tech-tag">TypeScript</span>
                <span className="about-tech-tag">App Router</span>
                <span className="about-tech-tag">Plain CSS</span>
                <span className="about-tech-tag">JSON-LD SEO</span>
                <span className="about-tech-tag">MIT License</span>
              </div>
              <div style={{ marginTop: 24, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  className="btn btn-primary"
                  href="https://github.com/Test-Architect"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View on GitHub
                </a>
                <a
                  className="btn btn-ghost"
                  href="https://github.com/Test-Architect/softwaretestarchitect-app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Site repository
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── How to contribute ─────────────────────────────────────────── */}
        <section className="section" id="contribute" style={{ paddingTop: 0 }}>
          <div className="shell">
            <span className="section-label">CONTRIBUTING</span>
            <h2>How to contribute</h2>
            <div className="about-prose wide">
              <p>
                Contributions of all sizes are welcome — from fixing a typo to adding an
                entire lesson module. Here is how to get started:
              </p>
            </div>

            <div className="contribute-steps">
              <div className="contribute-step">
                <span className="contribute-num">01</span>
                <div>
                  <h3>Fork and clone</h3>
                  <p>Fork the repository on GitHub, clone it locally, and run <code>npm install &amp;&amp; npm run dev</code> to start the dev server at <code>localhost:3000</code>.</p>
                </div>
              </div>
              <div className="contribute-step">
                <span className="contribute-num">02</span>
                <div>
                  <h3>Find something to improve</h3>
                  <p>Check open issues on GitHub for tagged contributions. Good first areas: adding glossary terms to <code>app/data.ts</code>, improving existing Q&amp;A answers, or fixing broken CSS on secondary pages.</p>
                </div>
              </div>
              <div className="contribute-step">
                <span className="contribute-num">03</span>
                <div>
                  <h3>Adding Q&amp;A or lesson content</h3>
                  <p>All Q&amp;A data lives in <code>app/data.ts</code>. Role prep uses the <code>rolePrep[]</code> array, glossary uses <code>glossaryTerms[]</code>. Lesson content goes in <code>doc/</code> as markdown files following the existing chapter format.</p>
                </div>
              </div>
              <div className="contribute-step">
                <span className="contribute-num">04</span>
                <div>
                  <h3>TypeScript check before PR</h3>
                  <p>Run <code>npx tsc --noEmit</code> before opening a pull request. All contributions must pass the TypeScript check with zero errors. Use <code>npm run build</code> locally if you have the Next.js SWC binary available.</p>
                </div>
              </div>
              <div className="contribute-step">
                <span className="contribute-num">05</span>
                <div>
                  <h3>Open a pull request</h3>
                  <p>Push your branch and open a PR against <code>main</code>. Include a short description of what changed and why. PRs that add content, fix bugs, or improve accessibility are prioritised.</p>
                </div>
              </div>
            </div>

            <div className="about-contribute-cta">
              <p className="section-label">CONTRIBUTION AREAS</p>
              <div className="contrib-areas">
                <span>Add glossary terms</span>
                <span>Write lesson Q&amp;A markdown</span>
                <span>Fix broken secondary pages</span>
                <span>Improve mock question bank</span>
                <span>Add CI/CD lesson content</span>
                <span>Write Cypress lesson</span>
                <span>Improve accessibility</span>
                <span>Fix typos or answer clarity</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Founder / Contact ─────────────────────────────────────────── */}
        <section className="section" id="contact" style={{ paddingTop: 0 }}>
          <div className="shell">
            <span className="section-label">FOUNDER / CONTACT</span>
            <h2>Get in touch</h2>
            <div className="about-contact-card">
              <div className="about-avatar">LS</div>
              <div className="about-contact-body">
                <h3>Lamhot Siagian</h3>
                <p className="about-contact-title">AI Engineering · AI Evaluation · Test Architect · PhD Candidate</p>
                <p className="about-contact-bio">
                  My background combines AI Engineering, AI Evaluation, and Test
                  Architecture across enterprise, startup, and platform engineering
                  environments. As a PhD Candidate, I am especially interested in
                  evaluating AI systems with the same rigor QA engineers bring to
                  automation, reliability, risk, and release confidence. I built
                  Software Test Architect to help QA engineers connect practical
                  testing craft with modern AI-driven engineering.
                </p>
                <div className="about-contact-links">
                  <a
                    href="https://www.linkedin.com/in/lamhotsiagian/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-small btn-primary"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="mailto:lamhotsiagian2025@gmail.com"
                    className="btn btn-small btn-ghost"
                  >
                    lamhotsiagian2025@gmail.com
                  </a>
                  <a
                    href="https://github.com/Test-Architect/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-small btn-ghost"
                  >
                    GitHub
                  </a>
                  <a
                    href={donationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-small btn-ghost"
                  >
                    Support via donation
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ───────────────────────────────────────────────────────── */}
        <section className="cta-banner">
          <div className="shell">
            <span className="section-label">START LEARNING</span>
            <h2>Free for every QA engineer</h2>
            <p>No account. No payment. Start practising now.</p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="/role-prep">Mock interview</a>
              <a className="btn btn-ghost" href="/lesson">Browse lessons</a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="shell">
            <span className="logo-mark">STA</span>
            <p>© {new Date().getFullYear()} Software Test Architect · Free QA &amp; SDET interview prep</p>
          </div>
        </footer>

      </main>
    </>
  );
}
