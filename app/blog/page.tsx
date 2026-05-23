import { blogPosts } from "../data";
import { absoluteUrl, jsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "QA Interview Prep Blog",
  description:
    "Practical QA interview tips, SDET preparation guides, Playwright framework advice, API testing interview strategy, and AI-driven testing articles.",
  path: "/blog",
  keywords: [
    "QA interview blog",
    "SDET interview tips",
    "Playwright framework interview",
    "API testing interview guide",
    "AI testing for QA",
  ],
});

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Software Test Architect Blog",
  url: absoluteUrl("/blog"),
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.body,
    url: absoluteUrl("/blog"),
  })),
};

export default function BlogPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(blogSchema) }} />
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow">BLOG / QA INTERVIEW TIPS</span>
            <h2>QA interview tips and automation guides.</h2>
            <p>Practical content for QA engineers preparing for interviews, moving into automation, and learning AI-driven quality engineering.</p>
          </div>
          <div className="blog-list">
            {blogPosts.map((post) => (
              <article className="blog-item" key={post.title}>
                <time>{post.date}</time>
                <div><h3>{post.title}</h3><p>{post.body}</p></div>
                <a className="btn btn-small" href="/mock">Practice</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
