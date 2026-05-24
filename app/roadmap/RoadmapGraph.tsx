"use client";

import { useMemo, useState } from "react";
import { roadmapEdges, roadmapPhases, type RoadmapPhase, type RoadmapStatus } from "./data";

const statusLabels: Record<RoadmapStatus, string> = {
  complete: "Complete",
  "in-progress": "In Progress",
  planned: "Planned",
};

function nodeCenter(phase: RoadmapPhase) {
  return {
    x: phase.x + 92,
    y: phase.y + 30,
  };
}

export default function RoadmapGraph() {
  const [selectedId, setSelectedId] = useState("framework-design");

  const selectedPhase = useMemo(
    () => roadmapPhases.find((phase) => phase.id === selectedId) || null,
    [selectedId]
  );

  return (
    <section className="roadmap-page">
      <div className="roadmap-hero">
        <p className="roadmap-kicker">QA / SDET ROADMAP</p>
        <h1>Roadmap</h1>
        <p>Click any phase to see what comes before it and what it unlocks downstream.</p>

        <div className="roadmap-legend" aria-label="Roadmap status legend">
          {(Object.keys(statusLabels) as RoadmapStatus[]).map((status) => (
            <span key={status}>
              <i className={`roadmap-dot ${status}`} />
              {statusLabels[status]}
            </span>
          ))}
        </div>
      </div>

      <div className="roadmap-toolbar">
        <button className="roadmap-clear" onClick={() => setSelectedId("")}>
          Clear selection
        </button>
        <span>Scroll to explore the full graph</span>
      </div>

      <div className="roadmap-scroll" aria-label="Software testing roadmap graph">
        <div className="roadmap-canvas">
          <svg className="roadmap-lines" viewBox="0 0 1240 930" aria-hidden="true">
            <defs>
              <marker id="roadmap-arrow" markerHeight="7" markerWidth="7" orient="auto" refX="6" refY="3.5">
                <path d="M0,0 L7,3.5 L0,7 Z" />
              </marker>
            </defs>
            {roadmapEdges.map(([fromId, toId]) => {
              const from = roadmapPhases.find((phase) => phase.id === fromId);
              const to = roadmapPhases.find((phase) => phase.id === toId);
              if (!from || !to) return null;
              const start = nodeCenter(from);
              const end = nodeCenter(to);
              const midY = start.y + Math.max(34, (end.y - start.y) / 2);
              const active = selectedPhase && (selectedPhase.id === from.id || selectedPhase.id === to.id);
              return (
                <path
                  className={active ? "active" : ""}
                  d={`M ${start.x} ${start.y + 28} C ${start.x} ${midY}, ${end.x} ${midY}, ${end.x} ${end.y - 34}`}
                  key={`${fromId}-${toId}`}
                  markerEnd="url(#roadmap-arrow)"
                />
              );
            })}
          </svg>

          {roadmapPhases.map((phase) => (
            <button
              aria-pressed={phase.id === selectedId}
              className={`roadmap-node ${phase.status} ${phase.id === selectedId ? "selected" : ""}`}
              id={phase.id}
              key={phase.id}
              onClick={() => setSelectedId(phase.id)}
              style={{ left: phase.x, top: phase.y }}
            >
              <span className="roadmap-node-num">{phase.number}</span>
              <span className="roadmap-node-title">{phase.title}</span>
              <span className="roadmap-node-count">{phase.count}</span>
            </button>
          ))}
        </div>
      </div>

      <aside className={`roadmap-panel ${selectedPhase ? "visible" : ""}`} aria-live="polite">
        {selectedPhase ? (
          <>
            <div>
              <p className="roadmap-panel-label">
                {selectedPhase.number} / {statusLabels[selectedPhase.status]}
              </p>
              <h2>{selectedPhase.title}</h2>
              <p>{selectedPhase.description}</p>
            </div>
            <div className="roadmap-panel-grid">
              <div>
                <h3>Prerequisites</h3>
                <ul>
                  {selectedPhase.prerequisites.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
              <div>
                <h3>Unlocks</h3>
                <ul>
                  {selectedPhase.unlocks.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>
            <a className="btn btn-primary" href={selectedPhase.href}>Open related lesson</a>
          </>
        ) : (
          <p>Select a phase in the roadmap to see its prerequisites and downstream path.</p>
        )}
      </aside>
    </section>
  );
}
