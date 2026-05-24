import { blogPosts } from "../data";
import { absoluteUrl, jsonLd, pageMetadata, siteName } from "../seo";

export const metadata = pageMetadata({
  title: "QA & SDET Blog — Interview Prep and Automation Guides",
  description:
    "Expert articles on SDET interview preparation, Playwright framework design, flaky test prevention, API contract testing, CI/CD quality gates, and AI-driven testing.",
  path: "/blog",
  keywords: [
    "QA interview blog",
    "SDET interview tips",
    "Playwright framework design",
    "flaky test prevention",
    "API contract testing",
    "CI/CD quality gates",
    "AI testing for QA engineers",
    "manual to SDET career path",
  ],
});

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Software Test Architect Blog",
  url: absoluteUrl("/blog"),
  publisher: { "@type": "Organization", name: siteName },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.deck,
    datePublished: post.date,
    url: absoluteUrl("/blog"),
    author: { "@type": "Person", name: "Lamhot Siagian" },
    keywords: post.tags.join(", "),
  })),
};

export default function BlogPage() {
  const featured = blogPosts[0];
  const rest = blogPosts.slice(1);

  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogSchema) }} />

      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="role-prep-hero">
        <div className="shell">
          <span className="section-label">BLOG / QA &amp; SDET</span>
          <h1>Interview prep and automation guides.</h1>
          <p className="hero-sub">
            Practical, opinionated articles from a working SDET — covering interview loops,
            framework design, flakiness, CI/CD, API testing, and AI-driven quality engineering.
          </p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 20 }}>
            {Array.from(new Set(blogPosts.flatMap((p) => p.tags))).map((tag) => (
              <span key={tag} className="blog-tag-filter">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured post ─────────────────────────────────────────────────── */}
      <section className="section">
        <div className="shell">
          <span className="section-label">FEATURED</span>
          <article className="blog-featured">
            <div className="blog-featured-meta">
              <time className="blog-date">{featured.date}</time>
              <span className="blog-read-time">{featured.readTime}</span>
              <div className="blog-tags">
                {featured.tags.map((t) => <span key={t} className="blog-tag">{t}</span>)}
              </div>
            </div>
            <h2 className="blog-featured-title">{featured.title}</h2>
            <p className="blog-deck">{featured.deck}</p>
            <div className="blog-excerpt">
              {featured.excerpt.map((para, i) => <p key={i}>{para}</p>)}
            </div>
            <div className="blog-takeaways">
              <p className="blog-takeaways-label">KEY TAKEAWAYS</p>
              <ul>
                {featured.takeaways.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
            <a className="btn btn-primary" href={featured.cta.href}>{featured.cta.text} →</a>
          </article>
        </div>
      </section>

      {/* ── All articles ──────────────────────────────────────────────────── */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="shell">
          <span className="section-label">ALL ARTICLES · {blogPosts.length} POSTS</span>
          <div className="blog-grid">
            {rest.map((post) => (
              <article key={post.slug} className="blog-card">
                <div className="blog-card-meta">
                  <time className="blog-date">{post.date}</time>
                  <span className="blog-read-time">{post.readTime}</span>
                </div>
                <div className="blog-tags" style={{ marginBottom: 10 }}>
                  {post.tags.map((t) => <span key={t} className="blog-tag">{t}</span>)}
                </div>
                <h2 className="blog-card-title">{post.title}</h2>
                <p className="blog-deck">{post.deck}</p>
                <div className="blog-card-excerpt">
                  <p>{post.excerpt[0]}</p>
                </div>
                <div className="blog-takeaways compact">
                  <p className="blog-takeaways-label">KEY TAKEAWAYS</p>
                  <ul>
                    {post.takeaways.slice(0, 3).map((t, i) => <li key={i}>{t}</li>)}
                  </ul>
                </div>
                <a className="btn btn-small btn-ghost" href={post.cta.href}>{post.cta.text} →</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="shell">
          <span className="section-label">PRACTICE</span>
          <h2>Apply what you just read</h2>
          <p>Run a mock interview on any of the topics covered in these articles and get immediate scoring feedback.</p>
          <a className="btn btn-primary" href="/role-prep">Start mock interview</a>
        </div>
      </section>

      <footer className="footer">
        <div className="shell">
          <span className="logo-mark">STA</span>
          <p>© {new Date().getFullYear()} Software Test Architect · Free QA &amp; SDET interview prep</p>
        </div>
      </footer>
    </main>
  );
}
