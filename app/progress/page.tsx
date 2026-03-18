"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { weeks } from "@/lib/courseData";

const phaseColors: Record<number, { bg: string; text: string; border: string; dark: string }> = {
  1: { bg: "#EEF3FF", text: "#1B4FD8", border: "#1B4FD8", dark: "#1e3a8a" },
  2: { bg: "#F5F0FF", text: "#6B21A8", border: "#6B21A8", dark: "#581c87" },
  3: { bg: "#FFFBEB", text: "#B45309", border: "#B45309", dark: "#78350f" },
};

type Progress = {
  completedWeeks: number[];
  quizScores: Record<number, number>;
  notes: Record<number, string>;
};

const defaultProgress: Progress = {
  completedWeeks: [],
  quizScores: {},
  notes: {},
};

export default function ProgressPage() {
  const [progress, setProgress] = useState<Progress>(defaultProgress);
  const [editingNote, setEditingNote] = useState<number | null>(null);
  const [noteText, setNoteText] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("le-chemin-progress");
      if (saved) setProgress(JSON.parse(saved));
    } catch {}
  }, []);

  const saveProgress = (updated: Progress) => {
    setProgress(updated);
    try {
      localStorage.setItem("le-chemin-progress", JSON.stringify(updated));
    } catch {}
  };

  const toggleWeek = (weekId: number) => {
    const already = progress.completedWeeks.includes(weekId);
    saveProgress({
      ...progress,
      completedWeeks: already
        ? progress.completedWeeks.filter((w) => w !== weekId)
        : [...progress.completedWeeks, weekId].sort((a, b) => a - b),
    });
  };

  const saveNote = (weekId: number) => {
    saveProgress({ ...progress, notes: { ...progress.notes, [weekId]: noteText } });
    setEditingNote(null);
  };

  const clearAll = () => {
    if (confirm("Clear all progress? This cannot be undone.")) {
      saveProgress(defaultProgress);
    }
  };

  const totalComplete = progress.completedWeeks.length;
  const totalWeeks = weeks.length;
  const pct = Math.round((totalComplete / totalWeeks) * 100);

  const currentWeek = weeks.find((w) => !progress.completedWeeks.includes(w.id)) || weeks[weeks.length - 1];

  if (!mounted) return null;

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>
      {/* Header */}
      <div style={{ marginBottom: "40px" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 700, color: "#1A1612", letterSpacing: "-0.03em", marginBottom: "12px" }}>
          Your Progress
        </h1>
        <p style={{ fontSize: "16px", color: "#4A3F35", lineHeight: 1.6 }}>
          Track your journey to NCLC 7. Mark weeks complete as you finish them.
        </p>
      </div>

      {/* Overall progress */}
      <div style={{ background: "#1A1612", color: "white", borderRadius: "16px", padding: "32px", marginBottom: "32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "20px", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{ fontSize: "12px", color: "#9A8F80", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>Overall progress</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "52px", fontWeight: 700, lineHeight: 1 }}>
              {pct}<span style={{ fontSize: "28px", color: "#9A8F80" }}>%</span>
            </div>
            <div style={{ fontSize: "14px", color: "#9A8F80", marginTop: "6px" }}>
              {totalComplete} of {totalWeeks} weeks complete
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "12px", color: "#9A8F80", marginBottom: "4px" }}>Currently on</div>
            <div style={{ fontSize: "18px", fontWeight: 700 }}>Week {currentWeek.id}</div>
            <Link href={`/week/${currentWeek.id}`} style={{ fontSize: "13px", color: "#1B4FD8", textDecoration: "none", fontWeight: 600 }}>
              Go to lesson →
            </Link>
          </div>
        </div>

        {/* Progress bar */}
        <div style={{ background: "#2A2520", borderRadius: "999px", height: "10px", overflow: "hidden" }}>
          <div style={{ background: "#1B4FD8", height: "100%", borderRadius: "999px", width: `${pct}%`, transition: "width 0.5s ease" }} />
        </div>

        {/* Phase mini-bars */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px", marginTop: "20px" }}>
          {[1, 2, 3].map((phase) => {
            const phaseWeeks = weeks.filter((w) => w.phase === phase);
            const phaseComplete = phaseWeeks.filter((w) => progress.completedWeeks.includes(w.id)).length;
            const phasePct = Math.round((phaseComplete / phaseWeeks.length) * 100);
            const labels = ["A1→A2", "B1", "B2/TEF"];
            const colors = ["#1B4FD8", "#6B21A8", "#B45309"];
            return (
              <div key={phase}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#9A8F80", marginBottom: "6px" }}>
                  <span>Phase {phase} · {labels[phase - 1]}</span>
                  <span>{phaseComplete}/{phaseWeeks.length}</span>
                </div>
                <div style={{ background: "#2A2520", borderRadius: "999px", height: "6px", overflow: "hidden" }}>
                  <div style={{ background: colors[phase - 1], height: "100%", borderRadius: "999px", width: `${phasePct}%`, transition: "width 0.5s ease" }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Week checklist by phase */}
      {[1, 2, 3].map((phase) => {
        const phaseWeeks = weeks.filter((w) => w.phase === phase);
        const c = phaseColors[phase];
        const phaseComplete = phaseWeeks.filter((w) => progress.completedWeeks.includes(w.id)).length;
        return (
          <div key={phase} style={{ marginBottom: "36px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
              <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: "999px", padding: "3px 14px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                Phase {phase}
              </span>
              <span style={{ fontSize: "13px", color: "#4A3F35" }}>{phaseComplete}/{phaseWeeks.length} complete</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {phaseWeeks.map((week) => {
                const done = progress.completedWeeks.includes(week.id);
                const isEditing = editingNote === week.id;
                const note = progress.notes[week.id];
                return (
                  <div
                    key={week.id}
                    style={{
                      background: done ? c.bg : "white",
                      border: `1px solid ${done ? c.border : "#E2D9C8"}`,
                      borderRadius: "10px",
                      padding: "14px 16px",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                      {/* Checkbox */}
                      <button
                        onClick={() => toggleWeek(week.id)}
                        style={{
                          width: "22px", height: "22px", borderRadius: "6px",
                          border: `2px solid ${done ? c.border : "#E2D9C8"}`,
                          background: done ? c.text : "white",
                          cursor: "pointer", flexShrink: 0, marginTop: "1px",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          transition: "all 0.15s ease",
                        }}
                      >
                        {done && <span style={{ color: "white", fontSize: "12px", lineHeight: 1 }}>✓</span>}
                      </button>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "8px" }}>
                          <div>
                            <span style={{ fontSize: "11px", fontWeight: 700, color: c.text, textTransform: "uppercase", letterSpacing: "0.08em", marginRight: "8px" }}>
                              Week {week.id}
                            </span>
                            <span style={{ fontSize: "14px", color: done ? c.dark : "#1A1612", fontWeight: done ? 600 : 400, textDecoration: done ? "line-through" : "none", textDecorationColor: "#9A8F80" }}>
                              {week.theme.split("—")[0].trim()}
                            </span>
                          </div>
                          <div style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
                            <button
                              onClick={() => { setEditingNote(isEditing ? null : week.id); setNoteText(note || ""); }}
                              style={{ fontSize: "11px", color: "#4A3F35", background: "transparent", border: "none", cursor: "pointer", padding: "2px 6px", borderRadius: "4px" }}
                            >
                              {note ? "📝 Edit note" : "📝 Add note"}
                            </button>
                            <Link href={`/week/${week.id}`} style={{ fontSize: "11px", color: c.text, fontWeight: 600, textDecoration: "none" }}>
                              Go →
                            </Link>
                          </div>
                        </div>

                        {/* Film */}
                        <div style={{ fontSize: "12px", color: "#4A3F35", marginTop: "4px" }}>
                          🎬 {week.film.flag} {week.film.title}
                        </div>

                        {/* Note editor */}
                        {isEditing && (
                          <div style={{ marginTop: "10px" }}>
                            <textarea
                              value={noteText}
                              onChange={(e) => setNoteText(e.target.value)}
                              placeholder="Add a note about this week..."
                              rows={2}
                              style={{
                                width: "100%", padding: "8px 10px", borderRadius: "6px",
                                border: "1px solid #E2D9C8", fontSize: "13px",
                                fontFamily: "inherit", resize: "vertical", color: "#1A1612",
                              }}
                            />
                            <div style={{ display: "flex", gap: "8px", marginTop: "6px" }}>
                              <button onClick={() => saveNote(week.id)} style={{ fontSize: "12px", padding: "5px 12px", background: c.text, color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontFamily: "inherit" }}>Save</button>
                              <button onClick={() => setEditingNote(null)} style={{ fontSize: "12px", padding: "5px 12px", background: "transparent", border: "1px solid #E2D9C8", borderRadius: "5px", cursor: "pointer", fontFamily: "inherit", color: "#4A3F35" }}>Cancel</button>
                            </div>
                          </div>
                        )}

                        {/* Saved note */}
                        {!isEditing && note && (
                          <div style={{ marginTop: "8px", fontSize: "12px", color: "#4A3F35", fontStyle: "italic", background: "rgba(255,255,255,0.5)", padding: "6px 10px", borderRadius: "5px" }}>
                            💬 {note}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Milestone rewards */}
      <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "16px", padding: "28px", marginBottom: "24px" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, marginBottom: "20px", color: "#1A1612" }}>Milestones</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "14px" }}>
          {[
            { label: "First step", condition: totalComplete >= 1, icon: "🌱", desc: "Completed Week 1" },
            { label: "One month in", condition: totalComplete >= 4, icon: "📅", desc: "4 weeks complete" },
            { label: "A2 achieved", condition: progress.completedWeeks.includes(8), icon: "⭐", desc: "Phase 1 complete" },
            { label: "B1 unlocked", condition: progress.completedWeeks.includes(16), icon: "🏆", desc: "Phase 2 complete" },
            { label: "TEF Ready", condition: progress.completedWeeks.includes(24), icon: "🎓", desc: "All 24 weeks done" },
            { label: "Film buff", condition: totalComplete >= 12, icon: "🎬", desc: "12 films watched" },
          ].map((m) => (
            <div key={m.label} style={{ padding: "14px", borderRadius: "10px", background: m.condition ? "#F0FDF4" : "#F5F0E8", border: `1px solid ${m.condition ? "#166534" : "#E2D9C8"}`, opacity: m.condition ? 1 : 0.5 }}>
              <div style={{ fontSize: "24px", marginBottom: "6px" }}>{m.icon}</div>
              <div style={{ fontSize: "13px", fontWeight: 700, color: m.condition ? "#166534" : "#4A3F35" }}>{m.label}</div>
              <div style={{ fontSize: "12px", color: "#4A3F35", marginTop: "2px" }}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Reset */}
      <div style={{ textAlign: "right" }}>
        <button
          onClick={clearAll}
          style={{ fontSize: "12px", color: "#9A8F80", background: "transparent", border: "none", cursor: "pointer", textDecoration: "underline", fontFamily: "inherit" }}
        >
          Reset all progress
        </button>
      </div>
    </div>
  );
}
