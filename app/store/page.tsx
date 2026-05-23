import { products } from "../data";

export const metadata = { title: "Store | Software Test Architect" };

export default function StorePage() {
  return (
    <main>
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow">STORE / TOOLKITS & GUIDES</span>
            <h2>QA interview prep and automation toolkits.</h2>
            <p>Instant-access resources for SDETs, automation engineers, API testers, career changers, and QA leaders.</p>
          </div>
          <div className="grid-3">
            {products.map((product) => (
              <article className="card product-card" key={product.title}>
                <div className="thumb">{product.title}</div>
                <span className="badge">{product.price}</span>
                <h3>{product.title}</h3>
                <p>{product.subtitle}</p>
                <ul>{product.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <a className="btn btn-primary" href="#">Get instant access</a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
