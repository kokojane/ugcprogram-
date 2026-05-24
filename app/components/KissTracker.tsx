"use client";

import { useEffect, useState, useCallback } from "react";

type KissMark = {
  id: number;
  x: number;
  y: number;
  rot: number;
  size: number;
};

export default function KissTracker() {
  const [kisses, setKisses] = useState<KissMark[]>([]);
  const [count, setCount] = useState(0);
  const [showHint, setShowHint] = useState(true);

  const addKiss = useCallback((e: MouseEvent) => {
    const id = Date.now() + Math.random();
    const rot = Math.random() * 50 - 25;
    const size = 1.8 + Math.random() * 1.4;
    setKisses((prev) => [...prev, { id, x: e.clientX, y: e.clientY, rot, size }]);
    setCount((c) => c + 1);
    setShowHint(false);
    setTimeout(() => {
      setKisses((prev) => prev.filter((k) => k.id !== id));
    }, 1800);
  }, []);

  useEffect(() => {
    document.addEventListener("click", addKiss);
    return () => document.removeEventListener("click", addKiss);
  }, [addKiss]);

  return (
    <>
      {/* kiss prints */}
      {kisses.map((k) => (
        <div
          key={k.id}
          className="kiss-print fixed z-[9998] select-none"
          style={{
            left: k.x,
            top: k.y,
            fontSize: `${k.size}rem`,
            "--r": `${k.rot}deg`,
          } as React.CSSProperties}
        >
          💋
        </div>
      ))}

      {/* counter pill — bottom right */}
      {count > 0 && (
        <div className="fixed bottom-6 right-6 z-[9997] flex items-center gap-2 border border-[#FF1F6A]/30 bg-[#FEF2F5]/90 px-3 py-1.5 backdrop-blur-sm">
          <span className="text-base leading-none">💋</span>
          <span className="font-mono text-xs text-[#FF1F6A] font-bold counter-pop" key={count}>
            ×{count}
          </span>
        </div>
      )}

      {/* one-time hint */}
      {showHint && (
        <div className="fixed bottom-6 right-6 z-[9997] font-mono text-[10px] uppercase tracking-widest text-[#1A0810]/20 pointer-events-none">
          click anywhere to leave your mark
        </div>
      )}
    </>
  );
}
