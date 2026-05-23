"use client";

import { useMemo, useState } from "react";

type Category = "Automation" | "API Testing" | "CI/CD" | "Performance" | "Mobile" | "AI-Driven Testing" | "Behavioral";
type Difficulty = "Entry" | "Mid" | "Senior" | "Principal";

const questionBank: Record<Category, string[]> = {
  Automation: [
    "Your Playwright suite is stable locally but flaky in CI. Walk through your investigation plan and long-term prevention strategy.",
    "Design a maintainable page object model for a checkout flow with dynamic data, retries, and cross-browser validation.",
    "How would you decide what belongs in UI automation versus API or contract tests?",
  ],
  "API Testing": [
    "You need to test a payment API with idempotency, authentication, and third-party dependency failures. What is your strategy?",
    "Explain how you would build API contract tests that catch breaking changes before production.",
    "How do you validate negative cases, schema drift, and observability signals for a REST service?",
  ],
  "CI/CD": [
    "A release pipeline takes 90 minutes and blocks deployments. How would you redesign the test stages without reducing confidence?",
    "How do you use test sharding, quarantine, retries, and reporting without hiding real product defects?",
    "Design a deployment quality gate for a microservices product with UI, API, and performance checks.",
  ],
  Performance: [
    "A feature passes functional tests but fails under load. How would you design the performance investigation and acceptance criteria?",
    "Compare load, stress, spike, and soak testing. When would you run each in a release pipeline?",
    "What metrics would you report after a k6 or JMeter performance test to influence a go/no-go decision?",
  ],
  Mobile: [
    "How would you build a mobile test strategy across real devices, simulators, OS versions, and flaky network conditions?",
    "An Android test passes on emulator but fails on Samsung devices only. How do you debug and prevent recurrence?",
    "Explain your approach to Appium test architecture for iOS and Android with shared business flows.",
  ],
  "AI-Driven Testing": [
    "How would you use LLMs to generate test cases while preventing hallucinated requirements and unsafe assumptions?",
    "Design an evaluation harness for an AI feature that produces natural-language answers from retrieved documents.",
    "How would you generate synthetic test data for edge cases without violating privacy or data quality requirements?",
  ],
  Behavioral: [
    "Tell me about a time you disagreed with engineering leadership on release quality. How did you influence the decision?",
    "Describe a high-pressure defect escape and what you changed in the process afterward.",
    "How do you communicate test risk to product, engineering, and executives without sounding like a blocker?",
  ],
};

const keywords = [
  "risk", "coverage", "root cause", "logs", "trace", "pipeline", "contract", "api", "automation",
  "flake", "data", "rollback", "monitoring", "owner", "metric", "priority", "tradeoff",
  "observability", "test pyramid", "ci", "cd", "parallel", "isolation", "requirements",
];

function pickQuestion(category: Category, difficulty: Difficulty, company: string) {
  const base = questionBank[category];
  const offset = (difficulty.length + company.length) % base.length;
  return base[offset];
}

function scoreAnswer(answer: string, difficulty: Difficulty) {
  const normalized = answer.toLowerCase();
  const words = normalized.split(/\s+/).filter(Boolean).length;
  const hitCount = keywords.filter((word) => normalized.includes(word)).length;
  const dp = { Entry: 0, Mid: 4, Senior: 8, Principal: 12 }[difficulty];
  const depth    = Math.min(96, 38 + Math.min(words, 220) * 0.16 + hitCount * 3 - dp);
  const clarity  = Math.min(96, 45 + Math.min(words, 160) * 0.15 + (answer.includes("1") || answer.includes("first") ? 6 : 0));
  const coverage = Math.min(96, 40 + hitCount * 4 + (normalized.includes("edge") ? 6 : 0));
  const seniority= Math.min(96, 35 + hitCount * 3.4 + (normalized.includes("tradeoff") ? 7 : 0) + (normalized.includes("owner") ? 5 : 0));
  const overall  = Math.round((depth + clarity + coverage + seniority) / 4);
  return { overall, depth: Math.round(depth), clarity: Math.round(clarity), coverage: Math.round(coverage), seniority: Math.round(seniority) };
}

export default function MockInterviewPage() {
  const [category, setCategory] = useState<Category>("Automation");
  const [difficulty, setDifficulty] = useState<Difficulty>("Senior");
  const [company, setCompany] = useState("Apple");
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const question = useMemo(() => pickQuestion(category, difficulty, company), [category, difficulty, company]);
  const score    = useMemo(() => scoreAnswer(answer, difficulty), [answer, difficulty]);

  return (
    <main id="main-content">
      <section className="section">
        <div className="shell">
          <div className="section-label">MOCK.INTERVIEW / LOCAL DEMO</div>
          <h2>Practice a QA/SDET mock interview.</h2>
          <p className="section-desc">
            This page simulates the product workflow. Replace the local scoring
            logic with a real AI API when you connect production auth, billing,
            and model orchestration.
          </p>

          <div style={{ maxWidth: 860, marginTop: 28, border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: 28, background: "var(--bg-card)" }}>
            <div className="form-grid">
              <label className="field">
                <span>Category</span>
                <select value={category} onChange={(e) => { setCategory(e.target.value as Category); setSubmitted(false); }}>
                  {Object.keys(questionBank).map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Difficulty</span>
                <select value={difficulty} onChange={(e) => { setDifficulty(e.target.value as Difficulty); setSubmitted(false); }}>
                  {(["Entry", "Mid", "Senior", "Principal"] as Difficulty[]).map((o) => <option key={o}>{o}</option>)}
                </select>
              </label>
              <label className="field">
                <span>Target company style</span>
                <input type="text" value={company} onChange={(e) => { setCompany(e.target.value); setSubmitted(false); }} placeholder="Apple, Google, Meta…" />
              </label>
            </div>

            <div style={{ marginTop: 22 }}>
              <p className="preview-label">QUESTION.01</p>
              <p className="question">{question}</p>
            </div>

            <label className="field" style={{ marginTop: 0 }}>
              <span>Your answer</span>
              <textarea
                value={answer}
                onChange={(e) => { setAnswer(e.target.value); setSubmitted(false); }}
                placeholder="Structure your answer: context, investigation steps, tools/signals, decision criteria, prevention, and tradeoffs…"
              />
            </label>

            <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap", alignItems: "center" }}>
              <button
                className="btn btn-primary"
                onClick={() => setSubmitted(true)}
                disabled={answer.trim().length < 20}
              >
                Score answer
              </button>
              <button className="btn" onClick={() => { setAnswer(""); setSubmitted(false); }}>Reset</button>
            </div>

            {submitted && (
              <div className="result" style={{ marginTop: 20 }}>
                <h3 style={{ margin: "0 0 14px", fontSize: "1rem" }}>
                  Overall score: <strong style={{ color: "var(--accent)" }}>{score.overall}%</strong>
                </h3>
                <div className="score-grid">
                  <div className="score-box"><span>Depth</span><strong>{score.depth}%</strong></div>
                  <div className="score-box"><span>Clarity</span><strong>{score.clarity}%</strong></div>
                  <div className="score-box"><span>Coverage</span><strong>{score.coverage}%</strong></div>
                  <div className="score-box"><span>Seniority signal</span><strong>{score.seniority}%</strong></div>
                </div>
                <p style={{ color: "var(--muted)", fontSize: ".875rem", marginTop: 14, marginBottom: 0 }}>
                  Coaching tip: strengthen your answer by naming concrete telemetry, ownership, rollback criteria,
                  prevention controls, and the tradeoff between speed and release confidence.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
