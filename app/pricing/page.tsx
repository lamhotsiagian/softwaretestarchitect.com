import { pricing, faqs } from "../data";

export const metadata = { title: "Pricing | Software Test Architect" };

export default function PricingPage() {
  return (
    <main>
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
