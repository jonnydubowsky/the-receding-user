"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { RegionLabel, regionBodyStyle } from "./shared";

type StateRegionProps = {
  active: boolean;
};

// Three counters with their starting values. The "files modified" counter
// ticks; the others are stable to keep the dashboard from reading as
// pure decoration.
const START_FILES = 14;
const FILES_CYCLE_MAX = 22; // resets back to start after this value
const TICK_MS = 4000;

export function StateRegion({ active }: StateRegionProps) {
  const reduce = useReducedMotion();
  const [files, setFiles] = useState<number>(START_FILES);

  useEffect(() => {
    if (reduce || !active) {
      setFiles(START_FILES);
      return;
    }
    const id = setInterval(() => {
      setFiles((prev) => (prev >= FILES_CYCLE_MAX ? START_FILES : prev + 1));
    }, TICK_MS);
    return () => clearInterval(id);
  }, [active, reduce]);

  // Spelling out the region contents in aria-label so a screen reader reads
  // "State region: 14 files modified, 3 PRs drafted, 1 deviation flagged" —
  // not just three integers. aria-label takes precedence over inner text on
  // an aria-labelled region, so this is also a clean way to keep the live
  // glyph dots out of the spoken output.
  return (
    <section
      aria-label={`State region. ${files} files modified. 3 PRs drafted. 1 deviation flagged.`}
    >
      <RegionLabel>State</RegionLabel>
      <ul style={listStyle} aria-hidden>
        <StateRow glyphs={3}>
          <span style={countStyle}>{files}</span> files modified
        </StateRow>
        <StateRow glyphs={1}>
          <span style={countStyle}>3</span> PRs drafted
        </StateRow>
        <StateRow glyphs={1}>
          <span style={countStyle}>1</span> deviation flagged
        </StateRow>
      </ul>
    </section>
  );
}

type StateRowProps = {
  glyphs: number;
  children: React.ReactNode;
};

function StateRow({ glyphs, children }: StateRowProps) {
  return (
    <li style={rowStyle}>
      <span aria-hidden style={glyphColumnStyle}>
        {Array.from({ length: glyphs }, (_, i) => (
          <span key={i} style={dotStyle} />
        ))}
      </span>
      <span style={{ ...regionBodyStyle, color: "var(--color-ink)" }}>
        {children}
      </span>
    </li>
  );
}

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: "0.45rem",
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "0.6rem",
};

const glyphColumnStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 4,
  width: 36,
  flexShrink: 0,
};

const dotStyle: React.CSSProperties = {
  display: "inline-block",
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--color-ink)",
};

const countStyle: React.CSSProperties = {
  fontVariantNumeric: "tabular-nums",
  fontFamily: "var(--font-mono)",
};
