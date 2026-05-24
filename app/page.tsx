import Countdown from "./components/Countdown";
import KissTracker from "./components/KissTracker";
import LipCursor from "./components/LipCursor";
import AccordionSection from "./components/AccordionSection";
import ApplicationForm from "./components/ApplicationForm";
import MoneyBonuses from "./components/MoneyBonuses";

const TICKER = "SUMMER 2026  💋  GET PAID  💋  3 SPOTS  💋  DEADLINE MAY 26  💋  $150 / WEEK  💋  NO SWIPING  💋  TIKTOK + REELS  💋  ";
const T2 = TICKER + TICKER;

const BG_LIPS = [
  { top: "7%",  left: "2%",  rot: -18, size: 3.2, op: 0.14 },
  { top: "13%", left: "88%", rot: 14,  size: 2.6, op: 0.10 },
  { top: "44%", left: "93%", rot: -6,  size: 4.0, op: 0.09 },
  { top: "64%", left: "3%",  rot: 22,  size: 2.2, op: 0.11 },
  { top: "82%", left: "83%", rot: -12, size: 3.0, op: 0.09 },
];

const INK   = "#FFFFFF";
const PINK  = "#F593B5";
const MUTED = "rgba(255,255,255,0.55)";
const DIM   = "rgba(255,255,255,0.3)";
const RULE  = "rgba(255,255,255,0.08)";

// inside the pink Apply section everything is white
const W  = "#FFFFFF";
const WM = "rgba(255,255,255,0.6)";
const WD = "rgba(255,255,255,0.25)";
const WR = "rgba(255,255,255,0.15)";

export default function Home() {
  return (
    <div className="grain relative min-h-screen overflow-x-hidden" style={{ background: "#1C2D3F" }}>
      <LipCursor />
      <KissTracker />

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 border-b backdrop-blur-sm" style={{ borderColor: "rgba(255,255,255,0.08)", background: "rgba(28,45,63,0.95)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="text-base">💋</span>
            <span className="font-mono font-bold tracking-widest text-xs uppercase" style={{ color: INK }}>Ditto</span>
            <span className="font-mono text-[10px] hidden sm:inline" style={{ color: DIM }}>/ Creator Program</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="pulse-dot h-1.5 w-1.5 rounded-full inline-block" style={{ background: PINK }} />
            <Countdown />
          </div>
        </div>
      </nav>

      {/* ── TICKER ── */}
      <div className="marquee-wrapper border-b py-2" style={{ borderColor: "rgba(245,147,181,0.15)", background: "rgba(245,147,181,0.07)" }}>
        <div className="marquee-track font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: PINK }}>
          {[0,1].map(i=><span key={i} className="mr-8 whitespace-nowrap">{T2}</span>)}
        </div>
      </div>

      {/* ── HERO ── */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
        {/* dot grid */}
        <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)`, backgroundSize: "32px 32px" }} />
        {BG_LIPS.map((l,i)=>(
          <div key={i} className="pointer-events-none absolute select-none" style={{ top:l.top, left:l.left, fontSize:`${l.size}rem`, opacity:l.op, transform:`rotate(${l.rot}deg)`, lineHeight:1 }}>💋</div>
        ))}

        {/* badge */}
        <div className="mb-8 inline-flex items-center gap-2 border px-5 py-2" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
          <span className="pulse-dot h-1.5 w-1.5 rounded-full inline-block" style={{ background: PINK }} />
          <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em]" style={{ color: MUTED }}>Only 3 spots · Summer 2026</span>
        </div>

        {/* headline — mixed colors */}
        <h1 className="font-display font-extrabold leading-none tracking-tight mb-8">
          <span className="block text-[clamp(3.5rem,14vw,10rem)]" style={{ color: INK }}>BE OUR</span>
          <span
            className="glitch block text-[clamp(3.5rem,14vw,10rem)]"
            style={{ color: PINK }}
            data-text="VOICE. 💋"
          >VOICE. 💋</span>
        </h1>

        {/* stats — pink numbers */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mt-2">
          <div className="text-center">
            <div className="font-display font-extrabold text-[clamp(2.5rem,6vw,4rem)] leading-none money-shimmer">$31,500</div>
            <div className="font-mono text-[9px] uppercase tracking-widest mt-1" style={{ color: DIM }}>max · if you go viral</div>
          </div>
          {[["30","days of content"],["3","spots total"]].map(([num,label])=>(
            <div key={label} className="text-center">
              <div className="font-display font-extrabold text-[clamp(2.5rem,6vw,4rem)] leading-none" style={{ color: PINK }}>{num}</div>
              <div className="font-mono text-[9px] uppercase tracking-widest mt-1" style={{ color: DIM }}>{label}</div>
            </div>
          ))}
        </div>

        {/* why it goes viral */}
        <p className="mt-10 max-w-sm text-center font-mono text-[11px] leading-relaxed" style={{ color: MUTED }}>
          Every Wednesday, your phone buzzes with a stranger&apos;s name.<br />
          Your audience waits for it with you.<br />
          <span style={{ color: INK }} className="font-bold">That suspense is built-in. No script needed.</span>
        </p>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.3em] select-none pointer-events-none" style={{ color: "rgba(255,255,255,0.15)" }}>
          explore the gig ↓
        </div>
      </section>

      {/* ── ACCORDIONS ── */}
      <div className="border-t" style={{ borderColor: RULE }}>

        {/* 01 THE PROGRAM */}
        <AccordionSection number="01" title="THE PROGRAM" preview="Why this content blows up">
          <div className="max-w-3xl">
            <p className="text-[clamp(1.1rem,2.5vw,1.4rem)] leading-relaxed mb-12 max-w-xl" style={{ color: MUTED }}>
              Hinge is exhausting. Tinder is a slot machine. Ditto does something different —
              every <span style={{ color: INK }} className="font-semibold">Wednesday at 7PM</span>,
              {" "}one AI-curated match lands in your iMessage. No swiping. No ghosting spiral. Just:{" "}
              <span style={{ color: PINK }} className="font-semibold">here&apos;s your person. go meet them.</span>
            </p>
            <div className="border-t" style={{ borderColor: RULE }}>
              {[
                { n:"01", title:"The Wednesday drop",  body:"Every week your audience waits for the reveal with you. Who is it? Hot? Weird? Someone from your econ lecture? That tension is baked in — you don't manufacture it." },
                { n:"02", title:"The first date",       body:"Real dates. Awkward silences. The moment it either clicks or doesn't. Nobody's acting. That authenticity is why people watch at 2AM." },
                { n:"03", title:"The follow-through",   body:"Did you text them after? Did they text first? Every week you hand your audience a new chapter. They come back because the story isn't over." },
              ].map(({n,title,body})=>(
                <div key={n} className="flex gap-8 border-b py-7" style={{ borderColor: "rgba(26,8,16,0.06)" }}>
                  <span className="font-mono text-[10px] shrink-0 mt-1 font-bold" style={{ color: PINK }}>{n}</span>
                  <div>
                    <div className="font-display font-bold text-xl mb-2" style={{ color: INK }}>{title}</div>
                    <div className="text-sm leading-relaxed max-w-lg" style={{ color: MUTED }}>{body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </AccordionSection>

        {/* 02 THE MONEY */}
        <AccordionSection number="02" title="THE MONEY" preview="Base $150/wk + earn up to $3,000 per viral video">
          <div className="max-w-3xl">

            {/* ── Lead with the prize ── */}
            <div className="mb-10 pb-10 border-b" style={{ borderColor: RULE }}>
              <div className="font-mono text-[9px] uppercase tracking-widest mb-2" style={{ color: DIM }}>
                Max bonus · per viral video
              </div>
              <div className="flex items-baseline gap-4 mb-2">
                <span className="money-shimmer font-display font-extrabold leading-none text-[clamp(5rem,14vw,9rem)]">
                  $3,000
                </span>
              </div>
              <div className="font-mono text-xs" style={{ color: MUTED }}>
                if your video hits 10M+ views — on top of your guaranteed base
              </div>
            </div>

            {/* ── Base rate ── */}
            <div className="mb-10 pb-10 border-b" style={{ borderColor: RULE }}>
              <div className="font-mono text-[9px] uppercase tracking-widest mb-3" style={{ color: DIM }}>
                Guaranteed base rate
              </div>
              <div className="flex items-baseline gap-4">
                <span className="font-display font-extrabold leading-none text-[clamp(3rem,9vw,6rem)]" style={{ color: PINK }}>
                  $150
                </span>
                <span className="font-mono text-sm" style={{ color: DIM }}>/ week</span>
              </div>
              <div className="mt-3 text-sm leading-relaxed max-w-sm" style={{ color: MUTED }}>
                Min. 7 videos/week featuring the Ditto experience. Same video posts on TikTok and Instagram.
              </div>
            </div>

            {/* ── Bonus table ── */}
            <div className="font-mono text-[9px] uppercase tracking-widest mb-4" style={{ color: PINK }}>
              Performance Bonuses — hover to hear
            </div>
            <MoneyBonuses />
          </div>
        </AccordionSection>

        {/* 03 THE DATES */}
        <AccordionSection number="03" title="THE DATES" preview="May 26 apps close → Jun 1 start posting → Jul 1 done">
          <div className="max-w-2xl border-t" style={{ borderColor: RULE }}>
            {[
              { date:"May 26", label:"Applications close",      note:"11:59 PM PT — don't be late" },
              { date:"May 28", label:"Creators notified",       note:"We'll reach out" },
              { date:"May 29", label:"Contracts + onboarding",  note:"Meet Team Ditto" },
              { date:"Jun 1",  label:"Start posting",           note:"30-day sprint begins 🗓️" },
              { date:"Jul 1",  label:"Sprint ends",             note:"4 Wednesdays in · program complete" },
            ].map(({date,label,note})=>(
              <div key={date} className="flex items-baseline gap-8 border-b py-6" style={{ borderColor: "rgba(26,8,16,0.05)" }}>
                <span className="font-mono text-sm font-bold w-16 shrink-0" style={{ color: PINK }}>{date}</span>
                <span className="font-display font-bold text-xl" style={{ color: INK }}>{label}</span>
                <span className="font-mono text-[10px] ml-auto hidden sm:block" style={{ color: DIM }}>{note}</span>
              </div>
            ))}
          </div>
        </AccordionSection>

        {/* 04 THE WORK */}
        <AccordionSection number="04" title="THE WORK" preview="30 days · 1 video/day · brand new accounts">
          <div className="max-w-3xl">
            <p className="text-[clamp(1rem,2.2vw,1.2rem)] leading-relaxed mb-10 max-w-xl" style={{ color: MUTED }}>
              The story writes itself. The structure below is just how you ship it every day — and how we make sure you{" "}
              <span style={{ color: INK }} className="font-semibold">don&apos;t run out of ideas or steam</span> halfway through.
            </p>
            <div className="border-t" style={{ borderColor: RULE }}>
            {[
              { n:"01", title:"New accounts",         body:"Launch brand new TikTok + Instagram accounts dedicated to this project from day one. Fresh audience, clean slate, zero baggage." },
              { n:"02", title:"1 video / day",        body:"Post at least 1 video every day for 30 days. Same video cross-posts to both platforms — your date last night is content tonight." },
              { n:"03", title:"Weekly content plan",  body:"Every week: new hooks, new angles, new formats. We build the plan together based on what's already clicking." },
              { n:"04", title:"Daily check-ins",      body:"Numbers, learnings, ideas. We want to know what your audience is responding to — and so do you." },
              { n:"05", title:"Live support",         body:"Stuck on a hook? Date went weird and you don't know how to spin it? We're here. Strategy, execution, community." },
              { n:"06", title:"Beta tester",          body:"We'll send you features and concepts to test first. You're not just making content — you're shaping the product." },
            ].map(({n,title,body})=>(
              <div key={n} className="flex gap-8 border-b py-7" style={{ borderColor: "rgba(26,8,16,0.06)" }}>
                <span className="font-mono text-[10px] shrink-0 mt-1 font-bold" style={{ color: PINK }}>{n}</span>
                <div>
                  <div className="font-display font-bold text-xl mb-2" style={{ color: INK }}>{title}</div>
                  <div className="text-sm leading-relaxed max-w-lg" style={{ color: MUTED }}>{body}</div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </AccordionSection>

        {/* 05 WHO WE WANT */}
        <AccordionSection number="05" title="WHO WE WANT" preview="Be honest with yourself before you apply">
          <div className="max-w-3xl border-t" style={{ borderColor: RULE }}>
            {[
              { title:"A Ditto Believer",                body:"You've used the app. You've experienced a Wednesday. You think swiping is broken and you have a million video ideas the moment you get what Ditto is." },
              { title:"College student or recent grad",  body:'You live inside the culture — group chats, dining halls, the "ugh Hinge is exhausting" energy. You get it because you\'re in it.' },
              { title:"TikTok and Reels native",         body:"You know what stops the scroll, how trends work, and how a hook lands in the first 2 seconds. You don't need to be taught the platform." },
              { title:"Short-form video track record",   body:"CapCut, TikTok editor, Edits — you produce high-quality content fast, for brand deals or personal projects." },
              { title:"A tinkerer, not just a creator",  body:'"What makes someone sign up right now?" You test ideas, apply learnings, treat content like a growth experiment.' },
              { title:"U.S.-based only",                 body:"Open to U.S.-based college students and recent graduates only." },
            ].map(({title,body},i)=>(
              <div key={title} className="flex gap-8 border-b py-7" style={{ borderColor: "rgba(26,8,16,0.06)" }}>
                <span className="font-mono text-[10px] shrink-0 mt-1 font-bold" style={{ color: PINK }}>
                  {String(i+1).padStart(2,"0")}
                </span>
                <div>
                  <div className="font-display font-bold text-xl mb-2" style={{ color: INK }}>{title}</div>
                  <div className="text-sm leading-relaxed max-w-lg" style={{ color: MUTED }}>{body}</div>
                </div>
              </div>
            ))}
          </div>
        </AccordionSection>

        {/* 06 APPLY — full pink bg flip */}
        <AccordionSection number="06" title="APPLY NOW 💋" preview="3 spots · deadline May 26 at 11:59 PM PT" flip>
          {/* everything inside the pink section uses white tones */}
          <div className="mb-8">
            <div className="font-mono text-xs" style={{ color: W }}>
              Deadline:{" "}
              <span className="font-bold">Tuesday, May 26 at 11:59 PM PT</span>
              {"  ·  "}
              <Countdown light />
            </div>
            <div className="font-mono text-[9px] mt-2" style={{ color: WM }}>Only 3 spots. No rolling admissions.</div>
          </div>
          <ApplicationFormLight />
        </AccordionSection>

      </div>

      {/* ── FOOTER ── */}
      <div className="marquee-wrapper border-t py-2" style={{ borderColor: "rgba(245,147,181,0.12)", background: "rgba(245,147,181,0.05)" }}>
        <div className="marquee-track-reverse font-mono text-[9px] font-bold uppercase tracking-widest" style={{ color: "rgba(245,147,181,0.4)" }}>
          {[0,1].map(i=><span key={i} className="mr-8 whitespace-nowrap">{T2}</span>)}
        </div>
      </div>
      <footer className="border-t px-6 py-6 text-center" style={{ borderColor: "rgba(255,255,255,0.05)" }}>
        <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.18)" }}>
          Made with 💋 by Team Ditto · Summer 2026
        </span>
      </footer>
    </div>
  );
}

// Light-on-pink version of ApplicationForm for the flip section
function ApplicationFormLight() {
  return (
    <div>
      <ApplicationForm variant="light" />
    </div>
  );
}
