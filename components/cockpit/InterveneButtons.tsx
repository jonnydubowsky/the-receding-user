"use client";

import { useState } from "react";
import { RegionLabel } from "./shared";

// Two visual-only buttons. They communicate the affordance an operator
// would have on a real surface — pause the run, inspect the current step —
// without claiming to wire either action up. aria-disabled keeps screen
// readers honest.
export function InterveneButtons() {
  return (
    <div>
      <RegionLabel>Intervene</RegionLabel>
      <div style={rowStyle}>
        <CockpitButton label="pause" />
        <CockpitButton label="inspect" />
      </div>
    </div>
  );
}

type CockpitButtonProps = {
  label: string;
};

function CockpitButton({ label }: CockpitButtonProps) {
  const [hover, setHover] = useState(false);
  return (
    <button
      type="button"
      aria-disabled="true"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        letterSpacing: "0.04em",
        color: "var(--color-ink)",
        // Hover lifts the button toward paper (lighter than the card's
        // paper-dim surface) — the standard "control on a spec sheet" hover.
        background: hover ? "var(--color-paper)" : "transparent",
        border: "1px solid var(--color-rule)",
        borderRadius: 2,
        padding: "0.4rem 0.85rem",
        cursor: "default",
        transition: "background var(--duration-fast) ease",
      }}
    >
      {label}
    </button>
  );
}

const rowStyle: React.CSSProperties = {
  display: "flex",
  gap: "0.5rem",
  alignItems: "center",
};
