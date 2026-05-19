"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { RegionLabel } from "./shared";

type TimelineRegionProps = {
  active: boolean;
};

const N_BARS = 12;
const TICK_MS = 1500;

// Build a 12-bar shape sampled from a sine-ish base. Each call shifts the
// phase by one bar so successive renders read as a wave rolling left.
function buildBars(phase: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < N_BARS; i += 1) {
    const t = (i + phase) * 0.55;
    // Mix two sine components so the silhouette doesn't read as a clean
    // textbook curve.
    const v =
      0.55 +
      Math.sin(t) * 0.32 +
      Math.sin(t * 1.7 + 0.6) * 0.1;
    out.push(Math.max(0.1, Math.min(1, v)));
  }
  return out;
}

const STATIC_BARS = buildBars(0);

export function TimelineRegion({ active }: TimelineRegionProps) {
  const reduce = useReducedMotion();
  const [bars, setBars] = useState<number[]>(STATIC_BARS);

  useEffect(() => {
    if (reduce || !active) {
      setBars(STATIC_BARS);
      return;
    }
    let phase = 0;
    const id = setInterval(() => {
      phase += 1;
      setBars(buildBars(phase));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [active, reduce]);

  return (
    <div>
      <RegionLabel>Timeline</RegionLabel>
      <div
        role="img"
        aria-label="A twelve-bar sparkline showing recent activity over time."
        style={containerStyle}
      >
        {bars.map((v, i) => (
          <span
            key={i}
            style={{
              ...barStyle,
              height: `${Math.round(v * 100)}%`,
              transition: reduce
                ? undefined
                : "height 1200ms cubic-bezier(0.25, 1, 0.5, 1)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

const containerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "flex-end",
  gap: 4,
  height: 60,
  width: "100%",
};

const barStyle: React.CSSProperties = {
  flex: 1,
  minHeight: 4,
  background: "var(--color-paper)",
  opacity: 0.78,
  borderRadius: 1,
};
