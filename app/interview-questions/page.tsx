import { questionTopics } from "../data";
import { absoluteUrl, jsonLd, pageMetadata } from "../seo";

export const metadata = pageMetadata({
  title: "QA Interview Questions by Tool and Technology",
  description:
    "Browse QA interview questions for Selenium, Playwright, Cypress, Appium, API testing, performance testing, CI/CD, and software testing topics.",
  path: "/interview-questions",
  keywords: [
    "QA interview questions",
    "SDET interview questions",
    "Selenium interview questions",
    "Playwright interview questions",
    "API testing interview questions",
    "software testing interview questions",
  ],
});

const groups = [
  ["Automation Frameworks", ["Selenium", "Playwright", "Cypress", "Appium", "Cucumber BDD", "TestNG"]],
  ["API Testing", ["Postman", "REST Assured", "API Testing", "Contract Testing", "GraphQL Testing"]],
  ["Performance Testing", ["JMeter", "k6", "Gatling"]],
  ["CI/CD and DevOps", ["Jenkins", "GitHub Actions", "Docker"]],
  ["Languages for Testers", ["Java for Testers", "Python for Testers", "JavaScript for Testers"]],
  ["Specialized Testing", ["Accessibility Testing", "Security Testing", "Mobile Testing", "Database Testing", "Visual Regression", "Shift-Left Testing", "AI and ML Testing"]],
] as const;

const questionsSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "QA interview questions by tool and technology",
  url: absoluteUrl("/interview-questions"),
  numberOfItems: questionTopics.length,
  itemListElement: questionTopics.map((topic, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: `${topic} interview questions`,
    url: absoluteUrl("/interview-questions"),
  })),
};

export default function InterviewQuestionsPage() {
  return (
    <main id="main-content">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(questionsSchema) }} />
      <section className="section">
        <div className="shell">
          <div className="section-head">
            <span className="eyebrow">INTERVIEW.QUESTIONS / BY TOOL</span>
            <h2>QA interview questions by tool and technology.</h2>
            <p>Browse interview question paths organized by the tools modern QA teams actually use.</p>
          </div>
          <div className="grid-2">
            {groups.map(([title, topics]) => (
              <article className="card" key={title}>
                <h3>{title}</h3>
                <div className="chips">
                  {topics.map((topic) => <a className="chip" href="/role-prep" key={topic}>{topic}</a>)}
                </div>
              </article>
            ))}
          </div>
          <div className="cta">
            <div><h2>Ready to practice?</h2><p>Pick a topic and run a realistic mock interview with scoring and coaching feedback.</p></div>
            <a className="btn btn-primary" href="/role-prep">Start free mock interview</a>
          </div>
          <p className="trial-note" style={{ marginTop: 24 }}>Indexed topics: {questionTopics.length}</p>
        </div>
      </section>
    </main>
  );
}
