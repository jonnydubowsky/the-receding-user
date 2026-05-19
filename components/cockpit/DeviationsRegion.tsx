"use client";

import { RegionLabel, regionBodyStyle } from "./shared";

// A single deviation row. The triangle is hand-authored SVG, not an emoji.
export function DeviationsRegion() {
  return (
    <div>
      <RegionLabel>Deviations</RegionLabel>
      <div style={rowStyle}>
        <WarningTriangle />
        <span
          style={{
            ...regionBodyStyle,
            // signal at 13px on paper-dim only clears 4.32:1 — drop to
            // signal-dim (7.12:1) so the deviation row stays AA.
            color: "var(--color-signal-dim)",
          }}
        >
          Expected scope &ne; actual
        </span>
      </div>
    </div>
  );
}

function WarningTriangle() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      role="img"
      aria-label="Warning"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M7 1.5 L12.5 11.5 L1.5 11.5 Z"
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <line
        x1="7"
        y1="5.5"
        x2="7"
        y2="8.5"
        stroke="var(--color-signal)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="7" cy="10" r="0.7" fill="var(--color-signal)" />
    </svg>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.55rem",
};
