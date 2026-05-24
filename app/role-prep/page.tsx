"use client";

import { useState } from "react";
import { rolePrep, type RolePrep } from "../data";

export default function RolePrepPage() {
  const [activeRoleId, setActiveRoleId] = useState<string | null>(null);
  const [openQA, setOpenQA] = useState<Record<string, boolean>>({});

  const activeRole: RolePrep | undefined = rolePrep.find((r) => r.id === activeRoleId);

  function toggleQA(key: string) {
    setOpenQA((prev) => ({ ...prev, [key]: !prev[key] }));
  }
  function selectRole(id: string) {
    setActiveRoleId(id === activeRoleId ? null : id);
    setOpenQA({});
  }

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="role-prep-hero">
        <div className="shell">
          <p className="preview-label" style={{ marginTop: 0, marginBottom: 12 }}>ROLE.PREP / TOP-10 Q&amp;A PER TRACK</p>
          <h1>Interview Q&amp;A by<br />role &amp; specialty.</h1>
          <p>
            Pick your role. Study the top 10 questions hiring panels ask —
            with expert answers calibrated to each specialty's hiring loop.
          </p>
          <div className="role-tabs">
            {rolePrep.map((role) => (
              <button
                key={role.id}
                className={`role-tab ${activeRoleId === role.id ? "active" : ""}`}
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

      {/* All-roles overview (no selection) */}
      {!activeRole && (
        <section className="section" style={{ paddingTop: 32 }}>
          <div className="shell">
            <div className="roles-grid">
              {rolePrep.map((role) => (
                <button key={role.id} className="role-overview-card" onClick={() => selectRole(role.id)}>
                  <span className="card-icon">{role.icon}</span>
                  <h3>{role.title}</h3>
                  <p>{role.tagline}</p>
                  <span className="card-count">10 Q&amp;As</span>
                </button>
              ))}
            </div>
            <div style={{ marginTop: 16 }}>
              <a className="btn btn-primary" href="/lesson">Start free mock interview →</a>
            </div>
          </div>
        </section>
      )}

      {/* Active role Q&A panel */}
      {activeRole && (
        <section className="section" style={{ paddingTop: 32 }}>
          <div className="shell">
            <div className="role-header">
              <div className="role-icon-lg">{activeRole.icon}</div>
              <div>
                <h2>{activeRole.title}</h2>
                <p>{activeRole.tagline}</p>
              </div>
              <span className="q-count">10 Q&amp;As</span>
            </div>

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
                    <div className={`qa-answer ${isOpen ? "open" : ""}`}>{qa.a}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: 28, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href="/lesson">Practice {activeRole.title} live →</a>
              <button className="btn" onClick={() => { setActiveRoleId(null); setOpenQA({}); }}>← All roles</button>
            </div>

            <div style={{ marginTop: 40 }}>
              <p className="preview-label" style={{ marginBottom: 12 }}>OTHER ROLE TRACKS</p>
              <div className="role-tabs" style={{ justifyContent: "flex-start" }}>
                {rolePrep.filter((r) => r.id !== activeRole.id).map((role) => (
                  <button key={role.id} className="role-tab" onClick={() => selectRole(role.id)}>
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
