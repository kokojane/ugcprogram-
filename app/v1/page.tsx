"use client";

import { useState } from "react";
import LipCursor from "../components/LipCursor";
import KissTracker from "../components/KissTracker";
import ApplicationForm from "../components/ApplicationForm";

// ── Original pink blush palette ───────────────────────────
const BG    = "#FEF2F5";
const INK   = "#1A0810";
const PINK  = "#FF1F6A";
const MUTED = "rgba(26,8,16,0.45)";
const DIM   = "rgba(26,8,16,0.25)";
const RULE  = "rgba(26,8,16,0.08)";
const W     = "#FEF2F5";
const WM    = "rgba(254,242,245,0.6)";
const WD    = "rgba(254,242,245,0.25)";

const SYNE = "var(--font-syne), sans-serif";
const MONO = "var(--font-space-mono), monospace";

const TICKER = "SUMMER 2026  💋  GET PAID  💋  3 SPOTS  💋  DEADLINE MAY 26  💋  $150 / WEEK  💋  NO SWIPING  💋  TIKTOK + REELS  💋  ";
const T2 = TICKER + TICKER;

const BG_LIPS = [
  { top: "7%",  left: "2%",  rot: -18, size: 3.2, op: 0.14 },
  { top: "13%", left: "88%", rot: 14,  size: 2.6, op: 0.10 },
  { top: "44%", left: "93%", rot: -6,  size: 4.0, op: 0.09 },
  { top: "64%", left: "3%",  rot: 22,  size: 2.2, op: 0.11 },
  { top: "82%", left: "83%", rot: -12, size: 3.0, op: 0.09 },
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

// Inline accordion — original pink palette
function Section({ num, title, preview, children, flip = false }: {
  num: string; title: React.ReactNode; preview?: string; children: React.ReactNode; flip?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const hBg      = flip ? PINK : open ? "rgba(255,31,106,0.04)" : "transparent";
  const titleClr = flip ? W    : PINK;
  const numClr   = flip ? "rgba(254,242,245,0.5)"  : "rgba(255,31,106,0.4)";
  const plusClr  = flip ? "rgba(254,242,245,0.4)"  : "rgba(26,8,16,0.2)";
  const prevClr  = flip ? "rgba(254,242,245,0.5)"  : "rgba(26,8,16,0.3)";

  return (
    <div style={{ borderBottom: `2px solid ${flip ? PINK : "rgba(26,8,16,0.08)"}` }}>
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between gap-6 text-left transition-all"
        style={{ background: hBg, padding: "40px 48px" }}
        onMouseEnter={e => { if (!flip) e.currentTarget.style.background = "rgba(255,31,106,0.06)"; }}
        onMouseLeave={e => { if (!flip) e.currentTarget.style.background = open ? "rgba(255,31,106,0.04)" : "transparent"; }}
        aria-expanded={open}
      >
        <div className="flex items-baseline gap-5 min-w-0">
          <span style={{ fontFamily: MONO, fontSize: "10px", color: numClr, letterSpacing: "0.2em", textTransform: "uppercase", flexShrink: 0 }}>{num}</span>
          <div className="min-w-0">
            <div style={{ fontFamily: SYNE, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em", fontSize: "clamp(2rem,5.5vw,4.5rem)", color: titleClr }}>{title}</div>
            {preview && !open && (
              <div style={{ fontFamily: MONO, fontSize: "12px", color: prevClr, marginTop: "8px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{preview}</div>
            )}
          </div>
        </div>
        <span style={{ color: plusClr, fontSize: "1.9rem", flexShrink: 0, transition: "transform 0.3s", transform: open ? "rotate(45deg)" : "none", fontFamily: MONO }}>+</span>
      </button>
      <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: "grid-template-rows 0.42s cubic-bezier(0.4,0,0.2,1)", background: flip ? PINK : undefined }}>
        <div style={{ overflow: "hidden" }}>
          <div style={{ padding: "0 48px 64px" }}>{children}</div>
        </div>
      </div>
    </div>
  );
}

// Bonus table — light mode
function BonusTable() {
  return (
    <div style={{ borderTop: `1px solid ${RULE}` }}>
      {BONUS_ROWS.map(({ views, bonus, hot }) => (
        <div key={views} className="flex items-center justify-between py-4" style={{ borderBottom: `1px solid rgba(26,8,16,0.05)` }}>
          <span style={{ fontFamily: MONO, fontSize: "13px", color: MUTED }}>{views}</span>
          <span style={{ fontFamily: SYNE, fontWeight: 800, fontSize: "1.5rem", color: hot ? PINK : INK }} className={hot ? "money-shimmer-pink" : ""}>{bonus}</span>
        </div>
      ))}
      <div style={{ fontFamily: MONO, fontSize: "9px", color: DIM, paddingTop: "14px" }}>
        Per video · non-cumulative · capped at $3,000/week per creator.
        <br />Hover a bonus to hear what winning sounds like.
      </div>
    </div>
  );
}

// Row item helper
function Item({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="flex gap-8 py-7" style={{ borderBottom: `1px solid rgba(26,8,16,0.06)` }}>
      <span style={{ fontFamily: MONO, fontSize: "10px", color: PINK, fontWeight: "bold", flexShrink: 0, paddingTop: "2px" }}>{n}</span>
      <div>
        <div style={{ fontFamily: SYNE, fontWeight: 700, fontSize: "1.2rem", color: INK, marginBottom: "8px" }}>{title}</div>
        <div style={{ fontSize: "0.9rem", lineHeight: 1.7, color: MUTED, maxWidth: "480px" }}>{body}</div>
      </div>
    </div>
  );
}

export default function V1Page() {
  return (
    <div className="grain relative min-h-screen overflow-x-hidden" style={{ background: BG }}>
      <LipCursor />
      <KissTracker />

      {/* NAV */}
      <nav className="sticky top-0 z-50 border-b backdrop-blur-sm" style={{ borderColor: "rgba(255,31,106,0.2)", background: "rgba(254,242,245,0.95)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <span>💋</span>
            <span style={{ fontFamily: MONO, fontWeight: "bold", letterSpacing: "0.2em", fontSize: "12px", textTransform: "uppercase", color: INK }}>Ditto</span>
            <span style={{ fontFamily: MONO, fontSize: "10px", color: DIM }}> / Creator Program</span>
          </div>
          <div style={{ fontFamily: MONO, fontSize: "11px", color: MUTED }}>
            <span className="pulse-dot h-1.5 w-1.5 rounded-full inline-block mr-2" style={{ background: PINK }} />
            Applications close May 26
          </div>
        </div>
      </nav>

      {/* TICKER */}
      <div className="marquee-wrapper border-b py-2" style={{ borderColor: "rgba(255,31,106,0.15)", background: "rgba(255,31,106,0.07)" }}>
        <div className="marquee-track font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: PINK }}>
          {[0,1].map(i => <span key={i} className="mr-8 whitespace-nowrap">{T2}</span>)}
        </div>
      </div>

      {/* HERO */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(26,8,16,0.07) 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
        {BG_LIPS.map((l,i) => (
          <div key={i} className="pointer-events-none absolute select-none" style={{ top: l.top, left: l.left, fontSize: `${l.size}rem`, opacity: l.op, transform: `rotate(${l.rot}deg)`, lineHeight: 1 }}>💋</div>
        ))}

        <div className="mb-8 inline-flex items-center gap-2 border px-5 py-2" style={{ borderColor: "rgba(26,8,16,0.12)" }}>
          <span className="pulse-dot h-1.5 w-1.5 rounded-full inline-block" style={{ background: PINK }} />
          <span style={{ fontFamily: MONO, fontSize: "9px", fontWeight: "bold", letterSpacing: "0.2em", textTransform: "uppercase", color: MUTED }}>Only 3 spots · Summer 2026</span>
        </div>

        <h1 style={{ fontFamily: SYNE, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.02em", marginBottom: "32px" }}>
          <span className="block" style={{ fontSize: "clamp(3.5rem,14vw,10rem)", color: INK }}>BE OUR</span>
          <span className="glitch block" style={{ fontSize: "clamp(3.5rem,14vw,10rem)", color: PINK }} data-text="VOICE. 💋">VOICE. 💋</span>
        </h1>

        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mt-2">
          <div className="text-center">
            <div style={{ fontFamily: SYNE, fontWeight: 800, fontSize: "clamp(2.5rem,6vw,4rem)", lineHeight: 1, color: PINK }} className="money-shimmer">$31,500</div>
            <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.2em", color: DIM, marginTop: "4px", textTransform: "uppercase" }}>max · if you go viral</div>
          </div>
          {[["30","days of content"],["3","spots total"]].map(([n,l]) => (
            <div key={l} className="text-center">
              <div style={{ fontFamily: SYNE, fontWeight: 800, fontSize: "clamp(2.5rem,6vw,4rem)", lineHeight: 1, color: PINK }}>{n}</div>
              <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.2em", color: DIM, marginTop: "4px", textTransform: "uppercase" }}>{l}</div>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: MONO, fontSize: "11px", lineHeight: 1.9, color: MUTED, maxWidth: "400px", textAlign: "center", marginTop: "36px" }}>
          Every Wednesday, your phone buzzes with a stranger&apos;s name.<br />
          Your audience waits for it with you.<br />
          <strong style={{ color: INK }}>That suspense is built-in. No script needed.</strong>
        </p>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(26,8,16,0.12)", pointerEvents: "none" }}>
          explore the gig ↓
        </div>
      </section>

      {/* ACCORDIONS */}
      <div style={{ borderTop: `1px solid ${RULE}` }}>

        <Section num="01" title="THE PROGRAM" preview="Why this content blows up">
          <div style={{ maxWidth: "720px" }}>
            <p style={{ fontSize: "clamp(1.1rem,2.5vw,1.4rem)", lineHeight: 1.7, color: MUTED, marginBottom: "48px", maxWidth: "520px" }}>
              Hinge is exhausting. Tinder is a slot machine. Every{" "}
              <strong style={{ color: INK }}>Wednesday at 7PM</strong>, Ditto delivers your AI-curated match straight to iMessage.
              No swiping. No ghosting spiral. Just:{" "}
              <strong style={{ color: PINK }}>here&apos;s your person. go meet them.</strong>
            </p>
            <div style={{ borderTop: `1px solid ${RULE}` }}>
              <Item n="01" title="The Wednesday drop"  body="Every week your audience waits for the reveal with you. Who is it? That tension is baked in — you don't manufacture it." />
              <Item n="02" title="The first date"       body="Real dates. Awkward silences. The moment it clicks or doesn't. Nobody's acting. That's why people watch at 2AM." />
              <Item n="03" title="The follow-through"   body="Did you text them after? Every week you hand your audience a new chapter. They come back because the story isn't over." />
            </div>
          </div>
        </Section>

        <Section num="02" title="THE MONEY" preview="Base $150/wk + earn up to $3,000 per viral video">
          <div style={{ maxWidth: "720px" }}>
            <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: `1px solid ${RULE}` }}>
              <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: DIM, marginBottom: "8px" }}>Max bonus · per viral video</div>
              <div className="money-shimmer" style={{ fontFamily: SYNE, fontWeight: 800, lineHeight: 1, fontSize: "clamp(5rem,14vw,9rem)" }}>$3,000</div>
              <div style={{ fontFamily: MONO, fontSize: "12px", color: MUTED, marginTop: "10px" }}>if your video hits 10M+ views — on top of your guaranteed base</div>
            </div>
            <div style={{ marginBottom: "40px", paddingBottom: "40px", borderBottom: `1px solid ${RULE}` }}>
              <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: DIM, marginBottom: "12px" }}>Guaranteed base rate</div>
              <div style={{ display: "flex", alignItems: "baseline", gap: "16px" }}>
                <span style={{ fontFamily: SYNE, fontWeight: 800, lineHeight: 1, fontSize: "clamp(3rem,9vw,6rem)", color: PINK }}>$150</span>
                <span style={{ fontFamily: MONO, fontSize: "14px", color: DIM }}>/ week</span>
              </div>
              <div style={{ marginTop: "12px", fontSize: "0.9rem", lineHeight: 1.7, maxWidth: "400px", color: MUTED }}>Min. 7 videos/week featuring the Ditto experience. Same video posts on TikTok and Instagram.</div>
            </div>
            <div style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: PINK, marginBottom: "16px" }}>Performance Bonuses — hover to hear</div>
            <BonusTable />
          </div>
        </Section>

        <Section num="03" title="THE DATES" preview="May 26 apps close → Jun 1 start posting → Jul 1 done">
          <div style={{ maxWidth: "600px", borderTop: `1px solid ${RULE}` }}>
            {[
              { date:"May 26", label:"Applications close",      note:"11:59 PM PT — don't be late" },
              { date:"May 28", label:"Creators notified",        note:"We'll reach out" },
              { date:"May 29", label:"Contracts + onboarding",   note:"Meet Team Ditto" },
              { date:"Jun 1",  label:"Start posting",            note:"30-day sprint begins 🗓️" },
              { date:"Jul 1",  label:"Sprint ends",              note:"4 Wednesdays in · program complete" },
            ].map(({ date, label, note }) => (
              <div key={date} className="flex items-baseline gap-8 py-6" style={{ borderBottom: `1px solid rgba(26,8,16,0.05)` }}>
                <span style={{ fontFamily: MONO, fontSize: "14px", fontWeight: "bold", color: PINK, width: "64px", flexShrink: 0 }}>{date}</span>
                <span style={{ fontFamily: SYNE, fontWeight: 700, fontSize: "1.2rem", color: INK, flex: 1 }}>{label}</span>
                <span style={{ fontFamily: MONO, fontSize: "10px", color: DIM }}>{note}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section num="04" title="THE WORK" preview="30 days · 1 video/day · brand new accounts">
          <div style={{ maxWidth: "720px" }}>
            <p style={{ fontSize: "clamp(1rem,2.2vw,1.2rem)", lineHeight: 1.7, color: MUTED, marginBottom: "32px", maxWidth: "520px" }}>
              The story writes itself. The structure below is just how you ship it every day — and how we make sure you{" "}
              <strong style={{ color: INK }}>don&apos;t run out of ideas or steam</strong> halfway through.
            </p>
            <div style={{ borderTop: `1px solid ${RULE}` }}>
              <Item n="01" title="New accounts"         body="Launch brand new TikTok + Instagram accounts dedicated to this project from day one. Fresh audience, clean slate." />
              <Item n="02" title="1 video / day"        body="Post at least 1 video every day for 30 days. Same video cross-posts to both platforms." />
              <Item n="03" title="Weekly content plan"  body="Every week: new hooks, new angles, new formats. We build the plan together based on what's working." />
              <Item n="04" title="Daily check-ins"      body="Numbers, learnings, ideas. We want to know what your audience is responding to." />
              <Item n="05" title="Live support"         body="Stuck on a hook? Date went weird? We're here. Strategy, execution, community." />
              <Item n="06" title="Beta tester"          body="We'll send you features and concepts to test first. You're not just making content — you're shaping the product." />
            </div>
          </div>
        </Section>

        <Section num="05" title="WHO WE WANT" preview="Be honest with yourself before you apply">
          <div style={{ maxWidth: "720px", borderTop: `1px solid ${RULE}` }}>
            <Item n="01" title="A Ditto Believer"               body="You've used the app. You've experienced a Wednesday. You think swiping is broken." />
            <Item n="02" title="College student or recent grad"  body='You live inside the culture — group chats, dining halls, the "ugh Hinge is exhausting" energy.' />
            <Item n="03" title="TikTok and Reels native"         body="You know what stops the scroll, how trends work, and how a hook lands in the first 2 seconds." />
            <Item n="04" title="Short-form video track record"   body="CapCut, TikTok editor, Edits — you produce high-quality content fast." />
            <Item n="05" title='A tinkerer, not just a creator'  body='"What makes someone sign up right now?" You test ideas, apply learnings, treat content like a growth experiment.' />
            <Item n="06" title="U.S.-based only"                 body="Open to U.S.-based college students and recent graduates only." />
          </div>
        </Section>

        <Section num="06" title="APPLY NOW 💋" flip>
          <div style={{ marginBottom: "28px" }}>
            <div style={{ fontFamily: MONO, fontSize: "12px", color: W }}>
              Deadline: <strong>Tuesday, May 26 at 11:59 PM PT</strong>
            </div>
            <div style={{ fontFamily: MONO, fontSize: "9px", color: WM, marginTop: "8px" }}>Only 3 spots. No rolling admissions.</div>
          </div>
          <ApplicationForm variant="light" />
        </Section>
      </div>

      {/* FOOTER */}
      <div className="marquee-wrapper border-t py-2" style={{ borderColor: "rgba(255,31,106,0.1)", background: "rgba(255,31,106,0.04)" }}>
        <div className="marquee-track-reverse font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,31,106,0.35)" }}>
          {[0,1].map(i => <span key={i} className="mr-8 whitespace-nowrap">{T2}</span>)}
        </div>
      </div>
      <footer className="border-t px-6 py-6 text-center" style={{ borderColor: "rgba(26,8,16,0.05)" }}>
        <span style={{ fontFamily: MONO, fontSize: "9px", letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(26,8,16,0.15)" }}>
          Made with 💋 by Team Ditto · Summer 2026
        </span>
      </footer>
    </div>
  );
}
