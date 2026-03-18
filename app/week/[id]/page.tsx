"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { weeks } from "@/lib/courseData";

const phaseColors: Record<number, { bg: string; text: string; border: string; light: string }> = {
  1: { bg: "#EEF3FF", text: "#1B4FD8", border: "#1B4FD8", light: "#EEF3FF" },
  2: { bg: "#F5F0FF", text: "#6B21A8", border: "#6B21A8", light: "#F5F0FF" },
  3: { bg: "#FFFBEB", text: "#B45309", border: "#B45309", light: "#FFFBEB" },
};

const resourceTypeColors: Record<string, string> = {
  video: "#FEF2F2",
  audio: "#F0FDF4",
  reading: "#EFF6FF",
  interactive: "#FAF5FF",
  podcast: "#FFF7ED",
};
const resourceTypeText: Record<string, string> = {
  video: "#991B1B",
  audio: "#166534",
  reading: "#1E40AF",
  interactive: "#6B21A8",
  podcast: "#9A3412",
};

export default function WeekPage() {
  const params = useParams();
  const weekId = parseInt(params.id as string);
  const week = weeks.find((w) => w.id === weekId);

  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<Record<number, boolean>>({});
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"lesson" | "vocab" | "quiz" | "film">("lesson");

  if (!week) {
    return (
      <div style={{ maxWidth: "800px", margin: "0 auto", padding: "48px 24px", textAlign: "center" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px" }}>Week not found</h1>
        <Link href="/" style={{ color: "#1B4FD8" }}>← Back to dashboard</Link>
      </div>
    );
  }

  const c = phaseColors[week.phase];
  const prevWeek = weekId > 1 ? weekId - 1 : null;
  const nextWeek = weekId < weeks.length ? weekId + 1 : null;

  const handleQuizAnswer = (qIdx: number, aIdx: number) => {
    if (quizSubmitted[qIdx]) return;
    setQuizAnswers((prev) => ({ ...prev, [qIdx]: aIdx }));
    setQuizSubmitted((prev) => ({ ...prev, [qIdx]: true }));
  };

  const quizScore = Object.entries(quizSubmitted)
    .filter(([, submitted]) => submitted)
    .filter(([qIdx]) => quizAnswers[parseInt(qIdx)] === week.weeklyQuiz.questions[parseInt(qIdx)].answer)
    .length;

  const totalAnswered = Object.values(quizSubmitted).filter(Boolean).length;

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>

      {/* Breadcrumb + nav */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "32px" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center", fontSize: "13px", color: "#4A3F35" }}>
          <Link href="/" style={{ color: "#4A3F35", textDecoration: "none" }}>Dashboard</Link>
          <span>›</span>
          <span style={{ fontWeight: 600, color: "#1A1612" }}>Week {week.id}</span>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          {prevWeek && (
            <Link href={`/week/${prevWeek}`} style={{ padding: "6px 14px", background: "white", border: "1px solid #E2D9C8", borderRadius: "6px", fontSize: "13px", color: "#4A3F35", textDecoration: "none" }}>← Week {prevWeek}</Link>
          )}
          {nextWeek && (
            <Link href={`/week/${nextWeek}`} style={{ padding: "6px 14px", background: "white", border: "1px solid #E2D9C8", borderRadius: "6px", fontSize: "13px", color: "#4A3F35", textDecoration: "none" }}>Week {nextWeek} →</Link>
          )}
        </div>
      </div>

      {/* Header */}
      <div style={{ marginBottom: "32px" }}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "12px" }}>
          <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: "999px", padding: "3px 12px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            Phase {week.phase} · Week {week.id}
          </span>
        </div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(24px, 4vw, 38px)", fontWeight: 700, color: "#1A1612", lineHeight: 1.2, marginBottom: "16px", letterSpacing: "-0.02em" }}>
          {week.theme}
        </h1>
        <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "10px", padding: "16px 20px" }}>
          <div style={{ fontSize: "12px", fontWeight: 700, color: "#4A3F35", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "10px" }}>This week&apos;s objectives</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {week.objectives.map((obj, i) => (
              <div key={i} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", color: "#1A1612" }}>
                <span style={{ color: c.text, fontWeight: 700, flexShrink: 0 }}>✓</span>
                <span>{obj}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "2px", background: "#E2D9C8", padding: "3px", borderRadius: "8px", marginBottom: "28px", width: "fit-content" }}>
        {(["lesson", "vocab", "quiz", "film"] as const).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "7px 18px", borderRadius: "6px", border: "none", cursor: "pointer",
            background: activeTab === tab ? "white" : "transparent",
            color: activeTab === tab ? "#1A1612" : "#4A3F35",
            fontWeight: activeTab === tab ? 600 : 400,
            fontSize: "13px",
            transition: "all 0.15s ease",
            boxShadow: activeTab === tab ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
          }}>
            {tab === "lesson" ? "📚 Lesson" : tab === "vocab" ? "🃏 Vocabulary" : tab === "quiz" ? "✏️ Quiz" : "🎬 Film"}
          </button>
        ))}
      </div>

      {/* LESSON TAB */}
      {activeTab === "lesson" && (
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

          {/* Resources */}
          <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "12px", padding: "24px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, marginBottom: "16px", color: "#1A1612" }}>
              📖 This week&apos;s resources
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {week.resources.map((res, i) => (
                <a key={i} href={res.url} target="_blank" rel="noopener noreferrer" style={{
                  display: "flex", gap: "16px", padding: "16px", borderRadius: "8px",
                  background: resourceTypeColors[res.type] || "#F5F0E8",
                  textDecoration: "none", border: "1px solid transparent",
                  transition: "all 0.15s ease",
                }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "4px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: resourceTypeText[res.type] || "#4A3F35", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        {res.type}
                      </span>
                      <span style={{ fontSize: "11px", color: "#4A3F35" }}>· {res.duration}</span>
                    </div>
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "#1A1612", marginBottom: "4px" }}>{res.title}</div>
                    <div style={{ fontSize: "13px", color: "#4A3F35", lineHeight: 1.5 }}>{res.description}</div>
                  </div>
                  <div style={{ fontSize: "16px", color: "#4A3F35", flexShrink: 0, paddingTop: "2px" }}>→</div>
                </a>
              ))}
            </div>
          </div>

          {/* Grammar */}
          <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "12px", padding: "24px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", marginBottom: "16px" }}>
              <div style={{ background: c.bg, borderRadius: "8px", padding: "8px 12px", flexShrink: 0 }}>
                <span style={{ fontSize: "18px" }}>📐</span>
              </div>
              <div>
                <div style={{ fontSize: "12px", fontWeight: 700, color: c.text, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>Grammar focus</div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#1A1612", margin: 0 }}>
                  {week.grammar.title}
                </h2>
              </div>
            </div>
            <p style={{ fontSize: "14px", color: "#4A3F35", lineHeight: 1.7, marginBottom: "20px" }}>
              {week.grammar.explanation}
            </p>
            <div style={{ background: "#F5F0E8", borderRadius: "8px", padding: "16px", marginBottom: "16px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#4A3F35", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "12px" }}>The rule</div>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "13px", color: "#1A1612" }}>{week.grammar.rule}</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {week.grammar.examples.map((ex, i) => (
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", padding: "12px", background: "white", border: "1px solid #E2D9C8", borderRadius: "8px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#1B4FD8", fontStyle: "italic" }}>{ex.french}</div>
                  <div style={{ fontSize: "14px", color: "#4A3F35" }}>{ex.english}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Exercise */}
          <div style={{ background: "white", border: `2px dashed ${c.border}`, borderRadius: "12px", padding: "24px" }}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, marginBottom: "12px", color: "#1A1612" }}>
              ✍️ This week&apos;s writing exercise
            </h2>
            {week.exercises.map((ex, i) => (
              <div key={i}>
                <div style={{ fontSize: "14px", fontWeight: 600, color: "#1A1612", marginBottom: "8px" }}>{ex.instruction}</div>
                <div style={{ fontSize: "13px", color: "#4A3F35", lineHeight: 1.6, marginBottom: "16px", padding: "12px", background: "#F5F0E8", borderRadius: "6px" }}>{ex.content}</div>
                {ex.answer && (
                  <details style={{ fontSize: "13px" }}>
                    <summary style={{ cursor: "pointer", color: c.text, fontWeight: 600 }}>See example answer</summary>
                    <div style={{ marginTop: "8px", padding: "12px", background: c.bg, borderRadius: "6px", fontStyle: "italic", color: "#1A1612" }}>{ex.answer}</div>
                  </details>
                )}
              </div>
            ))}
          </div>

          {/* Anki */}
          <div style={{ background: "#1A1612", color: "white", borderRadius: "12px", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: "12px", color: "#9A8F80", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>Anki deck</div>
              <div style={{ fontSize: "15px", fontWeight: 600 }}>Week {week.id} vocabulary deck</div>
              <div style={{ fontSize: "12px", color: "#9A8F80", marginTop: "2px" }}>Import into Anki for spaced repetition</div>
            </div>
            <a href={week.ankiDeckUrl} target="_blank" rel="noopener noreferrer" style={{
              background: "#1B4FD8", color: "white", padding: "10px 20px",
              borderRadius: "8px", textDecoration: "none", fontSize: "13px", fontWeight: 600,
            }}>
              Download deck →
            </a>
          </div>
        </div>
      )}

      {/* VOCAB TAB */}
      {activeTab === "vocab" && (
        <div>
          <p style={{ fontSize: "14px", color: "#4A3F35", marginBottom: "20px" }}>
            Click each card to reveal the example sentence. Study all 10 words before opening Anki.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "12px" }}>
            {week.vocabulary.map((item, i) => (
              <div
                key={i}
                onClick={() => setFlippedCards((prev) => ({ ...prev, [i]: !prev[i] }))}
                style={{
                  border: `1px solid ${flippedCards[i] ? c.border : "#E2D9C8"}`,
                  borderRadius: "10px",
                  padding: "18px",
                  background: flippedCards[i] ? c.bg : "white",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  minHeight: "100px",
                }}
              >
                <div style={{ fontSize: "18px", fontWeight: 700, color: "#1A1612", marginBottom: "4px", fontFamily: "'Playfair Display', serif" }}>
                  {item.french}
                </div>
                <div style={{ fontSize: "14px", color: c.text, fontWeight: 600, marginBottom: "8px" }}>{item.english}</div>
                {flippedCards[i] && (
                  <div style={{ fontSize: "13px", color: "#4A3F35", fontStyle: "italic", lineHeight: 1.5, borderTop: "1px solid #E2D9C8", paddingTop: "10px", marginTop: "4px" }}>
                    {item.example}
                  </div>
                )}
                {!flippedCards[i] && (
                  <div style={{ fontSize: "11px", color: "#9A8F80", marginTop: "4px" }}>Tap to see example</div>
                )}
              </div>
            ))}
          </div>

          <div style={{ marginTop: "24px", background: "white", border: "1px solid #E2D9C8", borderRadius: "10px", padding: "16px 20px" }}>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A1612", marginBottom: "8px" }}>📋 Full vocabulary list (for Anki import)</div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: "12px", color: "#4A3F35", lineHeight: 1.8 }}>
              {week.vocabulary.map((v) => `${v.french} — ${v.english}`).join("\n")}
            </div>
          </div>
        </div>
      )}

      {/* QUIZ TAB */}
      {activeTab === "quiz" && (
        <div>
          {totalAnswered > 0 && (
            <div style={{ background: c.bg, border: `1px solid ${c.border}`, borderRadius: "10px", padding: "14px 20px", marginBottom: "20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "14px", fontWeight: 600, color: c.text }}>
                Score: {quizScore} / {totalAnswered} answered
              </span>
              {totalAnswered === week.weeklyQuiz.questions.length && (
                <span style={{ fontSize: "13px", color: "#166534", fontWeight: 600 }}>
                  {quizScore === 5 ? "🎉 Perfect score!" : quizScore >= 4 ? "✓ Great work!" : "Keep practicing"}
                </span>
              )}
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {week.weeklyQuiz.questions.map((q, qIdx) => {
              const answered = quizSubmitted[qIdx];
              const selected = quizAnswers[qIdx];
              return (
                <div key={qIdx} style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "12px", padding: "20px" }}>
                  <div style={{ fontSize: "14px", fontWeight: 600, color: "#1A1612", marginBottom: "14px", lineHeight: 1.4 }}>
                    <span style={{ color: c.text, marginRight: "8px", fontFamily: "'DM Mono', monospace", fontSize: "12px" }}>Q{qIdx + 1}</span>
                    {q.question}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {q.options.map((opt, aIdx) => {
                      let state = "default";
                      if (answered) {
                        if (aIdx === q.answer) state = "correct";
                        else if (aIdx === selected) state = "incorrect";
                      }
                      return (
                        <button
                          key={aIdx}
                          onClick={() => handleQuizAnswer(qIdx, aIdx)}
                          disabled={answered}
                          style={{
                            width: "100%", textAlign: "left", padding: "11px 14px",
                            borderRadius: "8px", cursor: answered ? "default" : "pointer",
                            border: `1.5px solid ${state === "correct" ? "#166534" : state === "incorrect" ? "#DC2626" : "#E2D9C8"}`,
                            background: state === "correct" ? "#F0FDF4" : state === "incorrect" ? "#FEF2F2" : "white",
                            color: state === "correct" ? "#166534" : state === "incorrect" ? "#DC2626" : "#1A1612",
                            fontSize: "14px", transition: "all 0.15s ease",
                            fontFamily: "inherit",
                          }}
                        >
                          <span style={{ fontWeight: 600, marginRight: "8px", fontFamily: "'DM Mono', monospace", fontSize: "11px", color: "inherit" }}>
                            {String.fromCharCode(65 + aIdx)}
                          </span>
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div style={{ marginTop: "12px", padding: "12px", background: "#F5F0E8", borderRadius: "6px", fontSize: "13px", color: "#4A3F35", lineHeight: 1.5 }}>
                      💡 {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* FILM TAB */}
      {activeTab === "film" && (
        <div>
          <div style={{ background: "#1A1612", borderRadius: "16px", overflow: "hidden", marginBottom: "20px" }}>
            <div style={{ padding: "32px" }}>
              <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "16px" }}>
                <span style={{ fontSize: "28px" }}>{week.film.flag}</span>
                <span style={{ fontSize: "13px", color: "#9A8F80", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>{week.film.country} · {week.film.year}</span>
              </div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 700, color: "white", lineHeight: 1.1, marginBottom: "8px" }}>
                {week.film.title}
              </h2>
              <div style={{ fontSize: "15px", color: "#9A8F80", marginBottom: "20px" }}>dir. {week.film.director}</div>
              <p style={{ fontSize: "15px", color: "#C4BAB0", lineHeight: 1.7 }}>{week.film.why}</p>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "12px", padding: "20px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#4A3F35", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>🎧 Linguistic focus</div>
              <p style={{ fontSize: "13px", color: "#4A3F35", lineHeight: 1.7, margin: 0 }}>{week.film.linguisticFocus}</p>
            </div>
            <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "12px", padding: "20px" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#4A3F35", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "10px" }}>📺 Where to watch</div>
              <p style={{ fontSize: "13px", color: "#4A3F35", lineHeight: 1.7, margin: 0 }}>{week.film.streamingNote}</p>
            </div>
          </div>

          <a href={week.film.imdbUrl} target="_blank" rel="noopener noreferrer" style={{
            display: "inline-block", marginTop: "16px",
            padding: "10px 20px", background: "#F5C518", color: "#000", borderRadius: "8px",
            textDecoration: "none", fontSize: "13px", fontWeight: 700,
          }}>
            View on IMDb →
          </a>
        </div>
      )}
    </div>
  );
}
