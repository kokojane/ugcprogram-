"use client";

import { useEffect, useRef, useState } from "react";

export default function LipCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice) return;

    const el = cursorRef.current;
    if (!el) return;

    let raf: number;
    let targetX = -200, targetY = -200;
    let currentX = -200, currentY = -200;

    function onMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);
    }

    function animate() {
      // slight lag for a playful feel
      currentX += (targetX - currentX) * 0.28;
      currentY += (targetY - currentY) * 0.28;
      el!.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(animate);
    }

    document.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [visible]);

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[10000] select-none text-xl leading-none"
      style={{ willChange: "transform" }}
    >
      💋
    </div>
  );
}
