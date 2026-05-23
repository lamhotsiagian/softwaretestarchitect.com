import { pricing, faqs } from "../data";
import { absoluteUrl, jsonLd, pageMetadata, siteName } from "../seo";

export const metadata = pageMetadata({
  title: "Pricing for QA Interview Prep",
  description:
    "Compare Software Test Architect pricing for free QA mock interview practice, monthly SDET prep plans, and a 30-day interview sprint pass.",
  path: "/pricing",
  keywords: [
    "QA interview prep pricing",
    "SDET mock interview pricing",
    "software testing interview practice plan",
    "QA interview practice subscription",
  ],
});

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: siteName,
  description: "QA and SDET interview preparation plans with mock interviews and scoring feedback.",
  brand: {
    "@type": "Brand",
    name: siteName,
  },
  offers: pricing.map((plan) => ({
    "@type": "Offer",
    name: plan.tier,
    price: plan.price.replace("$", ""),
    priceCurrency: "USD",
    url: absoluteUrl("/pricing"),
    availability: "https://schema.org/InStock",
    description: `${plan.label}: ${plan.features.join(", ")}`,
  })),
};

const pricingFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.slice(0, 4).map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function PricingPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd([pricingSchema, pricingFaqSchema]) }} />
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow">PRICING / NO FINE PRINT</span>
            <h2>Simple pricing for serious QA interview prep.</h2>
            <p>Free starter access, monthly plans, and a 30-day sprint option for candidates with interviews coming up soon.</p>
          </div>
          <div className="grid-4 pricing">
            {pricing.map((plan) => (
              <article className={`card price-card ${plan.featured ? "featured" : ""}`} key={plan.tier}>
                <span className="badge">{plan.label}</span>
                <h3>{plan.tier}</h3>
                <div className="price">{plan.price} <small>{plan.period}</small></div>
                <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div style={{ marginTop: 22 }}><a className={plan.featured ? "btn btn-primary" : "btn"} href="/mock">{plan.cta}</a></div>
              </article>
            ))}
          </div>
          <div className="section-head" style={{ marginTop: 56 }}>
            <span className="eyebrow">FAQ.LOG</span>
            <h2>Pricing FAQ.</h2>
          </div>
          <div className="faq">
            {faqs.slice(0, 4).map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
          </div>
        </div>
      </section>
    </main>
  );
}
