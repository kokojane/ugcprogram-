"use client";

const ROWS = [
  { views: "10K views",  bonus: "+$20",    hot: false },
  { views: "50K views",  bonus: "+$75",    hot: false },
  { views: "100K views", bonus: "+$175",   hot: false },
  { views: "500K views", bonus: "+$500",   hot: true  },
  { views: "1M views",   bonus: "+$1,000", hot: true  },
  { views: "5M views",   bonus: "+$2,000", hot: true  },
  { views: "10M+ views", bonus: "+$3,000", hot: true  },
];

function coinSound() {
  try {
    const ctx = new AudioContext();
    // cha-ching: three ascending triangle tones
    [
      { freq: 880,  delay: 0,    dur: 0.28 },
      { freq: 1100, delay: 0.08, dur: 0.22 },
      { freq: 1320, delay: 0.16, dur: 0.32 },
    ].forEach(({ freq, delay, dur }) => {
      const osc  = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.22, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + dur);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + dur);
    });
  } catch { /* browser blocked audio */ }
}

export default function MoneyBonuses() {
  return (
    <div className="border-t" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
      {ROWS.map(({ views, bonus, hot }) => (
        <div
          key={views}
          className="flex items-center justify-between border-b py-4 transition-colors"
          style={{ borderColor: "rgba(255,255,255,0.05)" }}
          onMouseEnter={() => hot && coinSound()}
        >
          <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{views}</span>
          <span
            className={`font-display font-extrabold text-2xl ${hot ? "money-shimmer" : ""}`}
            style={hot ? undefined : { color: "#FFFFFF" }}
          >
            {bonus}
          </span>
        </div>
      ))}
      <div className="pt-4 font-mono text-[9px]" style={{ color: "rgba(255,255,255,0.2)" }}>
        Per video · non-cumulative · capped at $3,000/week per creator.
        <br />Hover a bonus to hear what winning sounds like.
      </div>
    </div>
  );
}
