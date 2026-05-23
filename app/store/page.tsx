import { products } from "../data";
import { absoluteUrl, jsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "QA Interview Prep Store and Automation Toolkits",
  description:
    "Download QA interview vaults, Playwright project packs, API testing guides, AI-driven testing handbooks, and automation career toolkits.",
  path: "/store",
  keywords: [
    "QA interview prep store",
    "Playwright project pack",
    "API testing guide",
    "QA automation toolkit",
    "SDET interview vault",
  ],
});

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "QA interview prep and automation toolkits",
  url: absoluteUrl("/store"),
  itemListElement: products.map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Product",
      name: product.title,
      description: `${product.subtitle}. ${product.bullets.join(", ")}`,
      url: absoluteUrl("/store"),
      offers: {
        "@type": "Offer",
        price: product.price.replace("$", ""),
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
    },
  })),
};

export default function StorePage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(storeSchema) }} />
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
