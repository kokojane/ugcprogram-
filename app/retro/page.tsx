import LipCursor from "../components/LipCursor";
import KissTracker from "../components/KissTracker";
import ApplicationForm from "../components/ApplicationForm";
import Countdown from "../components/Countdown";

const CREAM = "#F0E8DC";
const DARK  = "#181818";
const PINK  = "#F748B1";
const MUTED = "rgba(24,24,24,0.42)";
const FAINT = "rgba(24,24,24,0.1)";
const SANS  = "var(--font-syne), system-ui, sans-serif";
const MONO  = "var(--font-space-mono), monospace";

type LightCell = { dark: false; big: string; label: string };
type DarkCell  = { dark: true };
type Cell = DarkCell | LightCell;

const GRID: Cell[] = [
  { dark: true  },
  { dark: false, big: "$150",    label: "per week" },
  { dark: true  },
  { dark: false, big: "3",       label: "spots" },
  { dark: false, big: "$31,500", label: "max payout" },
  { dark: true  },
  { dark: false, big: "30",      label: "days" },
  { dark: true  },
  { dark: true  },
  { dark: false, big: "733",     label: "campuses" },
  { dark: true  },
  { dark: false, big: "MAY 26",  label: "deadline" },
  { dark: false, big: "JUN 1",   label: "start date" },
  { dark: true  },
  { dark: false, big: "100K+",   label: "students" },
  { dark: true  },
];

const BONUS_ROWS = [
  { views: "10K views",  bonus: "+$20",    hot: false },
  { views: "50K views",  bonus: "+$75",    hot: false },
  { views: "100K views", bonus: "+$175",   hot: false },
  { views: "500K views", bonus: "+$500",   hot: true  },
  { views: "1M views",   bonus: "+$1,000", hot: true  },
  { views: "5M views",   bonus: "+$2,000", hot: true  },
  { views: "10M+ views", bonus: "+$3,000", hot: true  },
];

export default function RetroPage() {
  return (
    <div style={{ background: CREAM, color: DARK, minHeight: "100vh", fontFamily: SANS }}>
      <LipCursor />
      <KissTracker />

      {/* ── HERO ──────────────────────────────────────────── */}
      <div style={{ display: "flex", height: "100vh" }}>

        {/* LEFT */}
        <div style={{
          width: "44%",
          padding: "clamp(32px,4vw,56px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          borderRight: `1px solid ${FAINT}`,
          flexShrink: 0,
        }}>
          <div style={{
            fontFamily: MONO,
            fontSize: "10px",
            letterSpacing: "0.2em",
            color: MUTED,
            textTransform: "uppercase",
          }}>
            DITTO
          </div>

          <div>
            <h1 style={{
              fontFamily: SANS,
              fontWeight: 800,
              fontSize: "clamp(4rem,8vw,10rem)",
              lineHeight: 0.88,
              letterSpacing: "-0.03em",
              color: DARK,
              margin: 0,
            }}>
              BE<br />OUR<br />VOICE.
            </h1>
            <div style={{ fontSize: "clamp(2.8rem,5.5vw,7rem)", lineHeight: 1, marginTop: "10px" }}>
              💋
            </div>

            <p style={{
              fontFamily: SANS,
              fontWeight: 400,
              fontSize: "clamp(0.82rem,1.2vw,1rem)",
              color: MUTED,
              lineHeight: 1.6,
              marginTop: "clamp(18px,2.5vw,32px)",
              maxWidth: "380px",
            }}>
              Get paid to go on real dates and film it.
              $150 a week guaranteed. Up to $31,500 total.
              3 spots. Closes May 26.
            </p>

            <a
              href="#apply"
              style={{
                display: "inline-block",
                marginTop: "clamp(16px,2vw,28px)",
                fontFamily: MONO,
                fontSize: "11px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: DARK,
                borderBottom: `2px solid ${DARK}`,
                paddingBottom: "3px",
                textDecoration: "none",
              }}
            >
              Apply Now →
            </a>
          </div>

          <div style={{ fontFamily: MONO, fontSize: "9px", color: MUTED, letterSpacing: "0.08em" }}>
            Summer 2026 · 3 Positions · Remote
          </div>
        </div>

        {/* RIGHT: checkerboard */}
        <div style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridTemplateRows: "repeat(4, 1fr)",
        }}>
          {GRID.map((cell, i) => (
            <div
              key={i}
              style={{
                background: cell.dark ? DARK : CREAM,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: "5px",
                outline: `1px solid ${cell.dark ? "rgba(0,0,0,0.3)" : FAINT}`,
              }}
            >
              {cell.dark ? (
                <span style={{ fontSize: "clamp(1.5rem,2.5vw,3rem)", userSelect: "none" }}>
                  💋
                </span>
              ) : (
                <>
                  <div style={{
                    fontFamily: SANS,
                    fontWeight: 800,
                    fontSize: "clamp(1rem,2vw,2.4rem)",
                    color: DARK,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                  }}>
                    {cell.big}
                  </div>
                  <div style={{
                    fontFamily: MONO,
                    fontSize: "clamp(7px,0.65vw,9px)",
                    color: MUTED,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                  }}>
                    {cell.label}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ── BLACK STRIP ───────────────────────────────────── */}
      <div style={{
        background: DARK,
        color: CREAM,
        padding: "clamp(28px,5vw,56px) clamp(32px,6vw,80px)",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "clamp(16px,3vw,40px)",
        justifyContent: "space-between",
      }}>
        <div style={{
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: "clamp(1.6rem,3.5vw,3.8rem)",
          letterSpacing: "-0.02em",
          lineHeight: 1.05,
        }}>
          3 creators. 30 days.<br />Real dates. Real content.
        </div>
        <div style={{ display: "flex", gap: "clamp(20px,4vw,56px)", flexWrap: "wrap" }}>
          {([ ["3","Spots"], ["30","Days"], ["$150","/Week"] ] as const).map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: "clamp(2rem,4vw,4.5rem)",
                lineHeight: 1,
                color: PINK,
              }}>
                {n}
              </div>
              <div style={{
                fontFamily: MONO,
                fontSize: "9px",
                color: "rgba(240,232,220,0.4)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginTop: "5px",
              }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── INFO: 3 COLUMNS ───────────────────────────────── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        borderTop: `1px solid ${FAINT}`,
        borderBottom: `1px solid ${FAINT}`,
      }}>

        {/* THE PROGRAM */}
        <div style={{ padding: "clamp(24px,4vw,56px)", borderRight: `1px solid ${FAINT}` }}>
          <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.22em", color: MUTED, textTransform: "uppercase", marginBottom: "20px" }}>
            The Program
          </div>
          <h2 style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: "clamp(1.4rem,2.2vw,2.6rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            color: DARK,
            marginBottom: "18px",
          }}>
            Wednesday changes everything.
          </h2>
          <p style={{
            fontFamily: SANS,
            fontWeight: 400,
            fontSize: "clamp(0.82rem,1vw,0.95rem)",
            lineHeight: 1.65,
            color: MUTED,
            marginBottom: "20px",
          }}>
            Every Wednesday at 7 PM, Ditto sends one AI-curated match to your phone. No swiping, no ghosting spiral. Just: here&apos;s your person — go meet them. The reveal, the date, the aftermath — your audience comes back every week because the story isn&apos;t over.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              "New TikTok + Reels from Day 1",
              "1 video per day, 30 days",
              "Weekly content strategy with Team Ditto",
              "Daily numbers check-in",
              "Live direction and coaching",
            ].map((item) => (
              <div key={item} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                <span style={{ color: PINK, fontWeight: 800, flexShrink: 0, marginTop: "1px" }}>→</span>
                <span style={{ fontFamily: SANS, fontWeight: 500, fontSize: "0.82rem", color: DARK }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* THE MONEY */}
        <div style={{ padding: "clamp(24px,4vw,56px)", borderRight: `1px solid ${FAINT}` }}>
          <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.22em", color: MUTED, textTransform: "uppercase", marginBottom: "20px" }}>
            The Money
          </div>
          <h2 style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: "clamp(1.4rem,2.2vw,2.6rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            color: DARK,
            marginBottom: "18px",
          }}>
            Guaranteed pay + viral bonuses.
          </h2>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "10px 0", borderBottom: `1px solid ${FAINT}` }}>
              <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: "1.5rem", color: DARK }}>$150</span>
              <span style={{ fontFamily: MONO, fontSize: "9px", color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" }}>Per week, guaranteed</span>
            </div>
            {BONUS_ROWS.map(({ views, bonus, hot }) => (
              <div key={views} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: `1px solid rgba(24,24,24,0.06)` }}>
                <span style={{ fontFamily: SANS, fontWeight: 400, fontSize: "0.82rem", color: MUTED }}>{views}</span>
                <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: "0.95rem", color: hot ? PINK : DARK }}>{bonus}</span>
              </div>
            ))}
          </div>
          <p style={{ fontFamily: MONO, fontSize: "9px", color: MUTED, lineHeight: 1.6, marginTop: "14px" }}>
            Per video. Non-cumulative. Capped at $3,000/week per creator.
          </p>
        </div>

        {/* THE TIMELINE */}
        <div style={{ padding: "clamp(24px,4vw,56px)" }}>
          <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.22em", color: MUTED, textTransform: "uppercase", marginBottom: "20px" }}>
            The Timeline
          </div>
          <h2 style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: "clamp(1.4rem,2.2vw,2.6rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            color: DARK,
            marginBottom: "18px",
          }}>
            Move fast.
          </h2>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {[
              { date: "May 26", label: "Applications close", pink: true  },
              { date: "May 28", label: "Creators notified",  pink: false },
              { date: "May 29", label: "Contracts signed",   pink: false },
              { date: "Jun 1",  label: "Sprint begins",      pink: false },
              { date: "Jul 1",  label: "Sprint ends",        pink: false },
            ].map(({ date, label, pink }) => (
              <div key={date} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: `1px solid rgba(24,24,24,0.07)` }}>
                <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: "1.05rem", color: pink ? PINK : DARK }}>{date}</span>
                <span style={{ fontFamily: MONO, fontSize: "9px", color: MUTED, letterSpacing: "0.08em", textTransform: "uppercase" }}>{label}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: "28px" }}>
            <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.22em", color: MUTED, textTransform: "uppercase", marginBottom: "14px" }}>
              Requirements
            </div>
            {[
              "College student or recent U.S. grad",
              "TikTok + Reels presence",
              "U.S.-based applicants only",
              "Available for full 30-day sprint",
            ].map((r) => (
              <div key={r} style={{ display: "flex", gap: "10px", padding: "5px 0", alignItems: "flex-start" }}>
                <span style={{ color: PINK, fontWeight: 800, flexShrink: 0 }}>→</span>
                <span style={{ fontFamily: SANS, fontWeight: 400, fontSize: "0.82rem", color: MUTED }}>{r}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── APPLY ─────────────────────────────────────────── */}
      <div id="apply" style={{ background: DARK, color: CREAM }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: "60vh",
        }}>
          {/* LEFT */}
          <div style={{
            padding: "clamp(40px,6vw,80px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: `1px solid rgba(240,232,220,0.1)`,
          }}>
            <div>
              <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.22em", color: "rgba(240,232,220,0.35)", textTransform: "uppercase", marginBottom: "24px" }}>
                Apply
              </div>
              <h2 style={{
                fontFamily: SANS,
                fontWeight: 800,
                fontSize: "clamp(3.5rem,7vw,9rem)",
                lineHeight: 0.88,
                letterSpacing: "-0.03em",
                color: CREAM,
                margin: 0,
              }}>
                MAKE<br />YOUR<br />MOVE.
              </h2>
              <div style={{ fontSize: "clamp(2.5rem,5vw,6rem)", lineHeight: 1, marginTop: "10px" }}>💋</div>
              <p style={{
                fontFamily: SANS,
                fontWeight: 400,
                fontSize: "clamp(0.82rem,1.1vw,1rem)",
                color: "rgba(240,232,220,0.45)",
                lineHeight: 1.6,
                marginTop: "24px",
                maxWidth: "340px",
              }}>
                Only 3 spots. No rolling admissions.<br />
                Deadline: May 26 at 11:59 PM PT.
              </p>
            </div>
            <div style={{ fontFamily: MONO, fontSize: "9px", color: "rgba(240,232,220,0.3)" }}>
              <Countdown light />
            </div>
          </div>

          {/* RIGHT: form */}
          <div style={{ padding: "clamp(40px,6vw,80px)" }}>
            <ApplicationForm variant="dark" />
          </div>
        </div>
      </div>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <div style={{
        background: DARK,
        borderTop: `1px solid rgba(240,232,220,0.07)`,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px clamp(32px,5vw,64px)",
        fontFamily: MONO,
        fontSize: "9px",
        color: "rgba(240,232,220,0.22)",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
      }}>
        <span>Ditto Creator Program · Summer 2026</span>
        <span>💋 Team Ditto</span>
        <span>3 Spots Only</span>
      </div>
    </div>
  );
}
