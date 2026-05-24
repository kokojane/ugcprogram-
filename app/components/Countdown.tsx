"use client";

import { useEffect, useState } from "react";

const DEADLINE = new Date("2026-05-27T06:59:59Z");

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function Countdown({ light = false }: { light?: boolean }) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0, expired: false });

  useEffect(() => {
    function tick() {
      const diff = DEADLINE.getTime() - Date.now();
      if (diff <= 0) { setTime({ d:0, h:0, m:0, s:0, expired:true }); return; }
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
        expired: false,
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const numColor  = light ? "#FFFFFF"                  : "#F6C41B";
  const leftColor = light ? "rgba(255,255,255,0.5)"    : "rgba(255,255,255,0.35)";

  if (time.expired) {
    return <span className="font-mono text-xs uppercase tracking-widest" style={{ color: numColor }}>CLOSED</span>;
  }

  return (
    <span className="font-mono text-xs tracking-wider">
      <span style={{ color: numColor }}>
        {time.d}d {pad(time.h)}h {pad(time.m)}m <span className="blink">{pad(time.s)}s</span>
      </span>
      <span className="ml-1" style={{ color: leftColor }}>left</span>
    </span>
  );
}
