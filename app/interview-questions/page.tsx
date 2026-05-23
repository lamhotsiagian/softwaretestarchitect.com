import { questionTopics } from "../data";

export const metadata = { title: "QA Interview Questions by Tool | Software Test Architect" };

const groups = [
  ["Automation Frameworks", ["Selenium", "Playwright", "Cypress", "Appium", "Cucumber BDD", "TestNG"]],
  ["API Testing", ["Postman", "REST Assured", "API Testing", "Contract Testing", "GraphQL Testing"]],
  ["Performance Testing", ["JMeter", "k6", "Gatling"]],
  ["CI/CD and DevOps", ["Jenkins", "GitHub Actions", "Docker"]],
  ["Languages for Testers", ["Java for Testers", "Python for Testers", "JavaScript for Testers"]],
  ["Specialized Testing", ["Accessibility Testing", "Security Testing", "Mobile Testing", "Database Testing", "Visual Regression", "Shift-Left Testing", "AI and ML Testing"]],
] as const;

export default function InterviewQuestionsPage() {
  return (
    <main>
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
                  {topics.map((topic) => <a className="chip" href="/mock" key={topic}>{topic}</a>)}
                </div>
              </article>
            ))}
          </div>
          <div className="cta">
            <div><h2>Ready to practice?</h2><p>Pick a topic and run a realistic mock interview with scoring and coaching feedback.</p></div>
            <a className="btn btn-primary" href="/mock">Start free mock interview</a>
          </div>
          <p className="trial-note" style={{ marginTop: 24 }}>Indexed topics: {questionTopics.length}</p>
        </div>
      </section>
    </main>
  );
}
