"use client";

import { useState } from "react";
import { rolePrep, type RolePrep } from "../data";

export default function RolePrepPage() {
  const [activeRoleId, setActiveRoleId] = useState<string | null>(null);
  const [openQA, setOpenQA] = useState<Record<string, boolean>>({});

  const activeRole: RolePrep | undefined = rolePrep.find(
    (r) => r.id === activeRoleId
  );

  function toggleQA(key: string) {
    setOpenQA((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  function selectRole(id: string) {
    setActiveRoleId(id === activeRoleId ? null : id);
    setOpenQA({});
  }

  return (
    <main>
      {/* ─── Hero ─────────────────────────────────────────────────── */}
      <section className="role-prep-hero">
        <div className="shell">
          <span className="kicker">ROLE.PREP / TOP-10 Q&amp;A PER TRACK</span>
          <h1>
            Interview Q&amp;A by{" "}
            <span className="gradient-text">QA role &amp; specialty.</span>
          </h1>
          <p>
            Pick your role. Study the top 10 questions hiring panels ask — with
            expert-level answers calibrated for each specialty.
          </p>

          {/* ─── Role selector tabs ─── */}
          <div className="role-tabs">
            {rolePrep.map((role) => (
              <button
                key={role.id}
                className={`role-tab ${activeRoleId === role.id ? "active" : ""}`}
                style={
                  {
                    "--role-color": role.color,
                  } as React.CSSProperties
                }
                onClick={() => selectRole(role.id)}
                aria-pressed={activeRoleId === role.id}
              >
                <span className="tab-icon">{role.icon}</span>
                {role.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── All-roles overview grid (shown when none selected) ─── */}
      {!activeRole && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="shell">
            <div className="roles-grid">
              {rolePrep.map((role) => (
                <button
                  key={role.id}
                  className="role-overview-card"
                  style={
                    { "--role-color": role.color } as React.CSSProperties
                  }
                  onClick={() => selectRole(role.id)}
                >
                  <span className="card-icon">{role.icon}</span>
                  <h3>{role.title}</h3>
                  <p>{role.tagline}</p>
                  <span className="card-count">10 Q&amp;As</span>
                </button>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="cta">
              <div>
                <h2>Ready to practice live?</h2>
                <p>
                  These Q&amp;As are a starting point. Run a full AI-scored mock
                  interview to get calibrated feedback on your actual answers.
                </p>
              </div>
              <a className="btn btn-primary" href="/mock">
                Start free mock interview
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ─── Active role Q&A panel ─────────────────────────────────── */}
      {activeRole && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="shell">
            {/* Role header */}
            <div
              className="role-header"
              style={
                {
                  "--role-color": activeRole.color,
                  "--role-color-faint": `${activeRole.color}22`,
                } as React.CSSProperties
              }
            >
              <div className="role-icon-lg">{activeRole.icon}</div>
              <div>
                <h2>{activeRole.title}</h2>
                <p>{activeRole.tagline}</p>
              </div>
              <span className="q-count">10 Q&amp;As</span>
            </div>

            {/* Q&A accordion */}
            <div className="qa-list">
              {activeRole.qas.map((qa, idx) => {
                const key = `${activeRole.id}-${idx}`;
                const isOpen = !!openQA[key];
                return (
                  <div className="qa-item" key={key}>
                    <button
                      className={`qa-question ${isOpen ? "open" : ""}`}
                      onClick={() => toggleQA(key)}
                      aria-expanded={isOpen}
                    >
                      <span className="qa-num">{String(idx + 1).padStart(2, "0")}</span>
                      <span style={{ flex: 1 }}>{qa.q}</span>
                      <span className="qa-chevron" aria-hidden="true">▼</span>
                    </button>
                    <div className={`qa-answer ${isOpen ? "open" : ""}`}>
                      {qa.a}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Role-level CTA */}
            <div className="cta" style={{ marginTop: 40 }}>
              <div>
                <h2>Practice {activeRole.title} live.</h2>
                <p>
                  Now that you know the key questions, test your answers in a
                  full AI-scored mock interview session.
                </p>
              </div>
              <a className="btn btn-primary" href="/mock">
                Start mock interview →
              </a>
            </div>

            {/* Other roles strip */}
            <div style={{ marginTop: 48 }}>
              <span className="eyebrow">OTHER ROLE TRACKS</span>
              <div className="role-tabs" style={{ marginTop: 16, justifyContent: "flex-start" }}>
                {rolePrep
                  .filter((r) => r.id !== activeRole.id)
                  .map((role) => (
                    <button
                      key={role.id}
                      className="role-tab"
                      style={
                        { "--role-color": role.color } as React.CSSProperties
                      }
                      onClick={() => selectRole(role.id)}
                    >
                      <span className="tab-icon">{role.icon}</span>
                      {role.title}
                    </button>
                  ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
