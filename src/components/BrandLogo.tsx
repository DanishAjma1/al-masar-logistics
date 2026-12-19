import React from "react";

export function BrandLogo({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2 sm:gap-3">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={inverted ? "#F8FAFC" : "var(--fg)"}
        />
        <path
          d="M16 44L32 16L48 44H39L32 31L25 44H16Z"
          fill={inverted ? "#0F172A" : "var(--bg)"}
        />
        <rect x="26" y="42" width="12" height="5" rx="2.5" fill="var(--action)" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`text-base font-extrabold tracking-tight ${
            inverted ? "text-[#F8FAFC]" : "text-[var(--fg)]"
          }`}
        >
          AL-MASAR <span className="text-[#F59E0B]">UAE</span>
        </span>
        <span
          className={`mt-0.5 hidden text-[10px] font-semibold uppercase tracking-[0.2em] sm:block ${
            inverted ? "text-[#F8FAFC]/70" : "text-[var(--fg-muted)]"
          }`}
        >
          Freight & Relocations
        </span>
      </div>
    </div>
  );
}
