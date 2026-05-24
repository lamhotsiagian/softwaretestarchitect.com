import { glossaryTerms, glossaryCategories, type GlossaryTerm } from "../data";
import { pageMetadata, jsonLd, absoluteUrl, siteName } from "../seo";

export const metadata = pageMetadata({
  title: "QA & SDET Glossary",
  description:
    "Comprehensive glossary of QA and SDET terminology — Testing Fundamentals, Automation, API Testing, CI/CD, Performance, Mobile, Agile, and AI Testing definitions.",
  path: "/glossary",
  keywords: [
    "QA glossary",
    "SDET terms",
    "software testing definitions",
    "test automation glossary",
    "QA terminology",
    "testing fundamentals",
    "BDD TDD glossary",
    "API testing terms",
  ],
});

const glossarySchema = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "QA & SDET Glossary",
  description: "Definitions of key quality assurance and software development engineer in test terminology.",
  url: absoluteUrl("/glossary"),
  publisher: { "@type": "Organization", name: siteName },
  hasDefinedTerm: glossaryTerms.map((t) => ({
    "@type": "DefinedTerm",
    name: t.term,
    description: t.definition,
    inDefinedTermSet: absoluteUrl("/glossary"),
  })),
};

function groupByCategory(terms: GlossaryTerm[]): Record<string, GlossaryTerm[]> {
  const groups: Record<string, GlossaryTerm[]> = {};
  for (const cat of glossaryCategories) {
    const items = terms.filter((t) => t.category === cat).sort((a, b) => a.term.localeCompare(b.term));
    if (items.length) groups[cat] = items;
  }
  return groups;
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function GlossaryPage() {
  const grouped = groupByCategory(glossaryTerms);
  const totalTerms = glossaryTerms.length;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(glossarySchema) }}
      />

      <main id="main-content">
        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section className="role-prep-hero">
          <div className="shell">
            <span className="section-label">REFERENCE</span>
            <h1>QA &amp; SDET Glossary</h1>
            <p className="hero-sub">
              {totalTerms} definitions across testing fundamentals, automation, APIs, CI/CD, performance,
              mobile, agile, and AI testing — organised by category.
            </p>
          </div>
        </section>

        {/* ── Category jump nav ──────────────────────────────────────────── */}
        <section className="section" style={{ paddingBottom: 0 }}>
          <div className="shell">
            <div className="glossary-jump-nav" role="navigation" aria-label="Jump to category">
              {Object.keys(grouped).map((cat) => (
                <a key={cat} href={`#${slugify(cat)}`} className="glossary-jump-link">
                  {cat}
                  <span className="glossary-count">{grouped[cat].length}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Term categories ───────────────────────────────────────────── */}
        {Object.entries(grouped).map(([cat, terms]) => (
          <section key={cat} className="section" id={slugify(cat)}>
            <div className="shell">
              <span className="section-label">{cat.toUpperCase()}</span>
              <div className="glossary-grid">
                {terms.map((term) => (
                  <article key={term.term} className="glossary-card" id={slugify(term.term)}>
                    <div className="glossary-card-header">
                      <h2 className="glossary-term">{term.term}</h2>
                      {term.acronym && <span className="glossary-acronym">{term.acronym}</span>}
                    </div>
                    <p className="glossary-definition">{term.definition}</p>
                    {term.related && term.related.length > 0 && (
                      <div className="glossary-related">
                        <span className="glossary-related-label">Related:</span>
                        {term.related.map((r) => (
                          <a key={r} href={`#${slugify(r)}`} className="glossary-tag">
                            {r}
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        {/* ── Footer CTA ────────────────────────────────────────────────── */}
        <section className="cta-banner">
          <div className="shell">
            <span className="section-label">PRACTICE</span>
            <h2>Put the theory into practice</h2>
            <p>Use the mock interview tool to test your understanding of these concepts under realistic conditions.</p>
            <a className="btn btn-primary" href="/role-prep">Start mock interview</a>
          </div>
        </section>

        {/* ── Footer ────────────────────────────────────────────────────── */}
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
