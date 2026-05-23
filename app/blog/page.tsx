import { blogPosts } from "../data";

export const metadata = { title: "Blog | Software Test Architect" };

export default function BlogPage() {
  return (
    <main>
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
