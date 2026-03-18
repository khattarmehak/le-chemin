"use client";
import { useState } from "react";
import { weeks } from "@/lib/courseData";

const phaseColors: Record<number, { bg: string; text: string; border: string }> = {
  1: { bg: "#EEF3FF", text: "#1B4FD8", border: "#1B4FD8" },
  2: { bg: "#F5F0FF", text: "#6B21A8", border: "#6B21A8" },
  3: { bg: "#FFFBEB", text: "#B45309", border: "#B45309" },
};

const phaseLabels: Record<number, string> = {
  1: "Phase 1 — A1 → A2",
  2: "Phase 2 — B1",
  3: "Phase 3 — B2 / TEF Prep",
};

export default function GrammarPage() {
  const [search, setSearch] = useState("");
  const [filterPhase, setFilterPhase] = useState<number | null>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

  const allGrammar = weeks.map((w) => ({ week: w.id, phase: w.phase, theme: w.theme, grammar: w.grammar }));

  const filtered = allGrammar.filter((g) => {
    const matchesSearch =
      search === "" ||
      g.grammar.title.toLowerCase().includes(search.toLowerCase()) ||
      g.grammar.explanation.toLowerCase().includes(search.toLowerCase()) ||
      g.grammar.rule.toLowerCase().includes(search.toLowerCase());
    const matchesPhase = filterPhase === null || g.phase === filterPhase;
    return matchesSearch && matchesPhase;
  });

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 700, color: "#1A1612", letterSpacing: "-0.03em", marginBottom: "12px" }}>
          Grammar Reference
        </h1>
        <p style={{ fontSize: "16px", color: "#4A3F35", lineHeight: 1.6 }}>
          All 24 grammar points from the course — searchable and organized by phase.
        </p>
      </div>

      {/* Search + filter */}
      <div style={{ display: "flex", gap: "12px", marginBottom: "32px", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Search grammar points..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1, minWidth: "200px", padding: "10px 16px",
            border: "1px solid #E2D9C8", borderRadius: "8px",
            fontSize: "14px", background: "white", color: "#1A1612",
            outline: "none", fontFamily: "inherit",
          }}
        />
        <div style={{ display: "flex", gap: "8px" }}>
          {([null, 1, 2, 3] as const).map((p) => (
            <button
              key={String(p)}
              onClick={() => setFilterPhase(p)}
              style={{
                padding: "8px 16px", borderRadius: "8px", cursor: "pointer",
                border: `1px solid ${filterPhase === p ? (p ? phaseColors[p].border : "#1A1612") : "#E2D9C8"}`,
                background: filterPhase === p ? (p ? phaseColors[p].bg : "#1A1612") : "white",
                color: filterPhase === p ? (p ? phaseColors[p].text : "white") : "#4A3F35",
                fontSize: "13px", fontWeight: 600, fontFamily: "inherit",
                transition: "all 0.15s ease",
              }}
            >
              {p === null ? "All phases" : `Phase ${p}`}
            </button>
          ))}
        </div>
      </div>

      {/* Results count */}
      <div style={{ fontSize: "13px", color: "#4A3F35", marginBottom: "20px" }}>
        Showing {filtered.length} of {allGrammar.length} grammar points
      </div>

      {/* Grammar cards grouped by phase */}
      {[1, 2, 3].map((phase) => {
        const phaseItems = filtered.filter((g) => g.phase === phase);
        if (phaseItems.length === 0) return null;
        const c = phaseColors[phase];
        return (
          <div key={phase} style={{ marginBottom: "40px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: "999px", padding: "3px 14px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                {phaseLabels[phase]}
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {phaseItems.map((item) => {
                const isExpanded = expanded === item.week;
                return (
                  <div
                    key={item.week}
                    style={{
                      background: "white", border: `1px solid ${isExpanded ? c.border : "#E2D9C8"}`,
                      borderRadius: "10px", overflow: "hidden",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <button
                      onClick={() => setExpanded(isExpanded ? null : item.week)}
                      style={{
                        width: "100%", padding: "16px 20px", display: "flex",
                        justifyContent: "space-between", alignItems: "center",
                        background: "transparent", border: "none", cursor: "pointer",
                        textAlign: "left", fontFamily: "inherit",
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "11px", color: c.text, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
                          Week {item.week}
                        </div>
                        <div style={{ fontSize: "16px", fontWeight: 700, color: "#1A1612", fontFamily: "'Playfair Display', serif" }}>
                          {item.grammar.title}
                        </div>
                      </div>
                      <span style={{ fontSize: "18px", color: "#4A3F35", transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }}>
                        ↓
                      </span>
                    </button>

                    {isExpanded && (
                      <div style={{ padding: "0 20px 20px", borderTop: "1px solid #E2D9C8" }}>
                        <p style={{ fontSize: "14px", color: "#4A3F35", lineHeight: 1.7, marginTop: "16px", marginBottom: "16px" }}>
                          {item.grammar.explanation}
                        </p>

                        <div style={{ background: "#F5F0E8", borderRadius: "8px", padding: "14px 16px", marginBottom: "16px" }}>
                          <div style={{ fontSize: "11px", fontWeight: 700, color: "#4A3F35", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>The rule</div>
                          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", color: "#1A1612", lineHeight: 1.6 }}>
                            {item.grammar.rule}
                          </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                          {item.grammar.examples.map((ex, i) => (
                            <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", padding: "10px 14px", background: "white", border: "1px solid #E2D9C8", borderRadius: "8px" }}>
                              <div style={{ fontSize: "14px", fontWeight: 600, color: "#1B4FD8", fontStyle: "italic" }}>{ex.french}</div>
                              <div style={{ fontSize: "13px", color: "#4A3F35" }}>{ex.english}</div>
                            </div>
                          ))}
                        </div>

                        <a
                          href={`/week/${item.week}`}
                          style={{ display: "inline-block", marginTop: "14px", fontSize: "13px", color: c.text, fontWeight: 600, textDecoration: "none" }}
                        >
                          → Go to Week {item.week} lesson
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#4A3F35" }}>
          <div style={{ fontSize: "32px", marginBottom: "12px" }}>🔍</div>
          <div style={{ fontSize: "16px", fontWeight: 600 }}>No grammar points match your search</div>
          <div style={{ fontSize: "14px", marginTop: "4px" }}>Try a different keyword or clear the filter</div>
        </div>
      )}
    </div>
  );
}
