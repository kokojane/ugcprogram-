"use client";

import { useState } from "react";

const PINK = "#F593B5";
const INK  = "#FFFFFF";

export default function AccordionSection({
  number,
  title,
  preview,
  children,
  flip = false,    // full pink-bg treatment (Apply section)
}: {
  number: string;
  title: React.ReactNode;
  preview?: string;
  children: React.ReactNode;
  flip?: boolean;
}) {
  const [open, setOpen] = useState(false);

  const headerBg = flip
    ? "#F593B5"
    : open ? "rgba(245,147,181,0.06)" : "transparent";

  const titleColor   = flip ? "#FFFFFF" : PINK;
  const numColor     = flip ? "rgba(255,255,255,0.5)"  : "rgba(245,147,181,0.5)";
  const plusColor    = flip ? "rgba(255,255,255,0.4)"  : "rgba(255,255,255,0.22)";
  const previewColor = flip ? "rgba(255,255,255,0.5)"  : "rgba(255,255,255,0.3)";

  return (
    <div
      className="border-b-2"
      style={{ borderColor: flip ? PINK : "rgba(255,255,255,0.08)" }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="group w-full flex items-center justify-between gap-6 px-6 py-8 sm:px-12 sm:py-10 text-left transition-all duration-200"
        style={{ background: headerBg }}
        onMouseEnter={(e) => {
          if (!flip) e.currentTarget.style.background = "rgba(245,147,181,0.09)";
        }}
        onMouseLeave={(e) => {
          if (!flip) e.currentTarget.style.background = open ? "rgba(245,147,181,0.06)" : "transparent";
        }}
        aria-expanded={open}
      >
        <div className="flex items-baseline gap-5 min-w-0">
          <span className="font-mono text-[10px] uppercase tracking-widest shrink-0" style={{ color: numColor }}>
            {number}
          </span>
          <div className="min-w-0">
            <div
              className="font-display font-extrabold leading-none tracking-tight text-[clamp(2rem,5.5vw,4.5rem)]"
              style={{ color: titleColor }}
            >
              {title}
            </div>
            {preview && !open && (
              <div className="mt-2 font-mono text-xs truncate" style={{ color: previewColor }}>
                {preview}
              </div>
            )}
          </div>
        </div>

        <span
          className="shrink-0 font-mono text-3xl transition-transform duration-300"
          style={{ color: plusColor, transform: open ? "rotate(45deg)" : "none" }}
        >
          +
        </span>
      </button>

      <div
        style={{
          display: "grid",
          gridTemplateRows: open ? "1fr" : "0fr",
          transition: "grid-template-rows 0.42s cubic-bezier(0.4,0,0.2,1)",
          background: flip ? PINK : undefined,
        }}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-12 sm:px-12 sm:pb-16">{children}</div>
        </div>
      </div>
    </div>
  );
}
