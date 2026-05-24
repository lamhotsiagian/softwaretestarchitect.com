import { products } from "../data";
import { absoluteUrl, donationUrl, jsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "Free QA Interview Prep Resources",
  description:
    "Browse free QA interview resources, Playwright project packs, API testing guides, AI-driven testing notes, and automation career toolkits.",
  path: "/store",
  keywords: [
    "free QA interview prep resources",
    "Playwright project pack",
    "API testing guide",
    "QA automation toolkit",
    "SDET interview vault",
  ],
});

const storeSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Free QA interview prep and automation resources",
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
        price: "0",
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
            <span className="eyebrow">FREE RESOURCES / TOOLKITS & GUIDES</span>
            <h2>QA interview prep and automation resources.</h2>
            <p>Free resources for SDETs, automation engineers, API testers, career changers, and QA leaders. Donations are optional.</p>
          </div>
          <div className="grid-3">
            {products.map((product) => (
              <article className="card product-card" key={product.title}>
                <div className="thumb">{product.title}</div>
                <span className="badge">{product.price}</span>
                <h3>{product.title}</h3>
                <p>{product.subtitle}</p>
                <ul>{product.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                <a className="btn btn-primary" href="/lesson">Start learning free</a>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 24 }}>
            <a className="btn" href={donationUrl} target="_blank" rel="noopener noreferrer">Support with a donation</a>
          </p>
        </div>
      </section>
    </main>
  );
}
