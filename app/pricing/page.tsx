import { pricing, faqs } from "../data";
import { absoluteUrl, donationUrl, jsonLd, pageMetadata, siteName } from "../seo";

export const metadata = pageMetadata({
  title: "Free QA Interview Prep",
  description:
    "Software Test Architect is free QA and SDET interview prep. Use the lessons and mock practice for free, with optional donations to support the project.",
  path: "/pricing",
  keywords: [
    "free QA interview prep",
    "free SDET mock interview",
    "software testing interview practice",
    "QA automation lessons",
  ],
});

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: siteName,
  url: absoluteUrl("/pricing"),
  description: "Software Test Architect is free to use. Donations are optional and support new lessons and maintenance.",
  potentialAction: {
    "@type": "DonateAction",
    target: donationUrl,
    recipient: {
      "@type": "Organization",
      name: siteName,
    },
  },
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
            <span className="eyebrow">FREE ACCESS / OPTIONAL DONATION</span>
            <h2>Software Test Architect is completely free.</h2>
            <p>Use the lessons, role prep, and mock interview practice without paying. Donations are optional and help support more free resources.</p>
          </div>
          <div className="grid-4 pricing">
            {pricing.map((plan) => (
              <article className={`card price-card ${plan.featured ? "featured" : ""}`} key={plan.tier}>
                <span className="badge">{plan.label}</span>
                <h3>{plan.tier}</h3>
                <div className="price">{plan.price} <small>{plan.period}</small></div>
                <ul>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
                <div style={{ marginTop: 22 }}>
                  <a className={plan.featured ? "btn btn-primary" : "btn"} href={plan.price === "Donate" ? donationUrl : "/role-prep"} target={plan.price === "Donate" ? "_blank" : undefined} rel={plan.price === "Donate" ? "noopener noreferrer" : undefined}>{plan.cta}</a>
                </div>
              </article>
            ))}
          </div>
          <div className="section-head" style={{ marginTop: 56 }}>
            <span className="eyebrow">FAQ.LOG</span>
            <h2>Free access FAQ.</h2>
          </div>
          <div className="faq">
            {faqs.slice(0, 4).map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}
          </div>
        </div>
      </section>
    </main>
  );
}
