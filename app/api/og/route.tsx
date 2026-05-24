import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  const fontData = await fetch(
    "https://fonts.gstatic.com/s/syne/v24/8vIS7w4qzmVxsWxjBZRjr0FKM_24vj6k.ttf"
  ).then((r) => r.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          // Ditto brand gradient: purple → navy → steel blue (matches the logo)
          background: "linear-gradient(135deg, #4A2D6B 0%, #1C2D3F 50%, #537FB5 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Syne",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* dot grid — light on dark */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.06) 1.5px, transparent 1.5px)",
            backgroundSize: "36px 36px",
          }}
        />

        {/* noise overlay to mimic Ditto logo texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.08)",
          }}
        />

        {/* bg lips */}
        {[
          { top: "6%",  left: "3%",  rot: -18, size: 80, op: 0.15 },
          { top: "8%",  left: "88%", rot: 14,  size: 64, op: 0.12 },
          { top: "75%", left: "90%", rot: -10, size: 96, op: 0.10 },
          { top: "72%", left: "2%",  rot: 20,  size: 72, op: 0.13 },
        ].map((l, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: l.top,
              left: l.left,
              fontSize: l.size,
              opacity: l.op,
              transform: `rotate(${l.rot}deg)`,
              lineHeight: 1,
            }}
          >
            💋
          </div>
        ))}

        {/* badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            border: "1px solid rgba(255,255,255,0.2)",
            padding: "8px 20px",
            marginBottom: "32px",
            letterSpacing: "0.2em",
            fontSize: "11px",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          ONLY 3 SPOTS · SUMMER 2026
        </div>

        {/* headline */}
        <div
          style={{
            fontSize: "112px",
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            display: "flex",
          }}
        >
          BE OUR
        </div>
        <div
          style={{
            fontSize: "112px",
            fontWeight: 800,
            color: "#F593B5",
            lineHeight: 0.9,
            letterSpacing: "-0.02em",
            display: "flex",
            marginBottom: "48px",
          }}
        >
          VOICE. 💋
        </div>

        {/* stats */}
        <div style={{ display: "flex", gap: "64px" }}>
          {[
            ["$31,500", "max potential"],
            ["30", "days of content"],
            ["3", "spots total"],
          ].map(([num, label]) => (
            <div
              key={label}
              style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
            >
              <div
                style={{
                  fontSize: "48px",
                  fontWeight: 800,
                  color: "#F593B5",
                  lineHeight: 1,
                }}
              >
                {num}
              </div>
              <div
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.2em",
                  color: "rgba(255,255,255,0.35)",
                  marginTop: "6px",
                  textTransform: "uppercase",
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* ditto tag */}
        <div
          style={{
            position: "absolute",
            bottom: "28px",
            right: "40px",
            fontSize: "11px",
            letterSpacing: "0.15em",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          ditto.ai
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Syne", data: fontData, weight: 800, style: "normal" }],
    }
  );
}
