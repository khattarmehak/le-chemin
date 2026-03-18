import Link from "next/link";
import { weeks, phases } from "@/lib/courseData";

const phaseColors: Record<number, { bg: string; text: string; border: string }> = {
  1: { bg: "#EEF3FF", text: "#1B4FD8", border: "#1B4FD8" },
  2: { bg: "#F5F0FF", text: "#6B21A8", border: "#6B21A8" },
  3: { bg: "#FFFBEB", text: "#B45309", border: "#B45309" },
};

export default function Home() {
  return (
    <div style={{ maxWidth: "960px", margin: "0 auto", padding: "48px 24px" }}>
      <div style={{ marginBottom: "56px" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 60px)", fontWeight: 700, lineHeight: 1.1, color: "#1A1612", marginBottom: "16px", letterSpacing: "-0.03em" }}>
          Le Chemin vers<br /><span style={{ color: "#1B4FD8" }}>la résidence permanente.</span>
        </div>
        <p style={{ fontSize: "18px", color: "#4A3F35", maxWidth: "560px", lineHeight: 1.6, marginBottom: "32px" }}>
          Your complete 6-month French course — from absolute beginner to NCLC 7 — built for Canadian PR via Express Entry&apos;s French language stream.
        </p>
        <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
          {[["24","Weekly lessons"],["24","Films to watch"],["240+","Vocabulary items"],["120+","Quiz questions"]].map(([n,l]) => (
            <div key={l}><div style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 700, color: "#1B4FD8" }}>{n}</div><div style={{ fontSize: "13px", color: "#4A3F35", fontWeight: 500 }}>{l}</div></div>
          ))}
        </div>
      </div>

      <div style={{ background: "#1A1612", color: "white", borderRadius: "16px", padding: "32px", marginBottom: "48px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: "24px" }}>
        {[["Target exam","TEF Canada","or TCF Canada"],["Target score","NCLC 7+","All 4 skills"],["CEFR equivalent","B2","Upper intermediate"],["CRS draw cutoff","~397–400","French category 2026"]].map(([label,val,sub]) => (
          <div key={label}><div style={{ fontSize: "11px", color: "#9A8F80", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px" }}>{label}</div><div style={{ fontSize: "20px", fontWeight: 700 }}>{val}</div><div style={{ fontSize: "12px", color: "#9A8F80", marginTop: "4px" }}>{sub}</div></div>
        ))}
      </div>

      {phases.map((phase) => {
        const phaseWeeks = weeks.filter((w) => w.phase === phase.id);
        const c = phaseColors[phase.id];
        return (
          <div key={phase.id} style={{ marginBottom: "48px" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "20px" }}>
              <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, borderRadius: "999px", padding: "3px 14px", fontSize: "11px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{phase.label}</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: "#1A1612" }}>{phase.sublabel}</span>
              <span style={{ fontSize: "14px", color: "#4A3F35" }}>{phase.weeks}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: "12px" }}>
              {phaseWeeks.map((week) => (
                <Link key={week.id} href={`/week/${week.id}`} style={{ textDecoration: "none" }}>
                  <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "10px", padding: "16px", transition: "all 0.15s ease", cursor: "pointer" }}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: c.text, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "6px" }}>Week {week.id}</div>
                    <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A1612", lineHeight: 1.3, marginBottom: "8px" }}>{week.theme.split("—")[0].trim()}</div>
                    <div style={{ fontSize: "11px", color: "#4A3F35" }}>🎬 {week.film.title}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        );
      })}

      <div style={{ background: "white", border: "1px solid #E2D9C8", borderRadius: "16px", padding: "32px", marginTop: "16px" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, marginBottom: "20px", color: "#1A1612" }}>How this course works</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "20px" }}>
          {[["🧠","Comprehensible Input","Real French from day one — slightly above your level. You grow by figuring it out."],["🃏","Spaced Repetition","Every word enters Anki. It shows it just before you forget — building permanent memory."],["📐","Grammar on Demand","Rules appear when you need them. You encounter a sentence, then understand the rule."],["🎬","Film as Corpus","One film per week from the Francophone world — France, Québec, Senegal, Belgium, Morocco."],["✍️","Output from Month 3","Speaking and writing from week 9 — journals, recordings, TEF-format essays."],["⏱️","20-20-20 Sessions","Each 1-hour evening: 20 min input → 20 min practice → 20 min Anki review."]].map(([icon,title,desc]) => (
            <div key={title}><div style={{ fontSize: "24px", marginBottom: "8px" }}>{icon}</div><div style={{ fontSize: "14px", fontWeight: 600, color: "#1A1612", marginBottom: "4px" }}>{title}</div><div style={{ fontSize: "13px", color: "#4A3F35", lineHeight: 1.5 }}>{desc}</div></div>
          ))}
        </div>
      </div>
    </div>
  );
}
