"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { RegionLabel } from "./shared";

type LiveLogProps = {
  active: boolean;
};

// Plausible agent-action lines. Treat these as the operator-facing log:
// short, present-tense, named subsystems.
const LOG_LINES: string[] = [
  "running tests in services/billing",
  "evaluating diff at src/auth/session.ts",
  "querying staging db: 142 rows",
  "drafting PR #2461 — scope review",
  "rebuilding index for docs/v3",
  "checking lint on apps/web",
  "fetching commit history (last 50)",
  "summarizing changes for review",
  "running migration dry-run",
  "verifying API contract against fixtures",
];

const TICK_MS = 1500;
const MAX_LINES = 6;
// The reduced-motion / inactive fallback shows the most recent 5 lines as a
// static frame.
const STATIC_LINES = LOG_LINES.slice(0, 5);

export function LiveLog({ active }: LiveLogProps) {
  const reduce = useReducedMotion();
  const cursorRef = useRef<number>(0);
  const [lines, setLines] = useState<string[]>(STATIC_LINES);

  useEffect(() => {
    if (reduce || !active) {
      setLines(STATIC_LINES);
      cursorRef.current = STATIC_LINES.length;
      return;
    }
    const id = setInterval(() => {
      setLines((prev) => {
        const idx = cursorRef.current % LOG_LINES.length;
        cursorRef.current += 1;
        // New lines push in at the top; oldest drops off the bottom.
        const next = [LOG_LINES[idx], ...prev];
        if (next.length > MAX_LINES) next.pop();
        return next;
      });
    }, TICK_MS);
    return () => clearInterval(id);
  }, [active, reduce]);

  return (
    <div>
      <RegionLabel>Live</RegionLabel>
      {/* role="log" + aria-live="polite" announces new lines on arrival.
          A plain div container keeps the log role from stripping list
          semantics off an <ol>. */}
      <div
        role="log"
        aria-live="polite"
        aria-label="Live agent action log"
        style={listStyle}
      >
        {lines.map((line, i) => {
          // Older lines fade toward muted as they approach the bottom of the
          // stack. The shallowest opacity stays high enough that the dimmest
          // line still clears AA against the paper-dim card behind it.
          const t = i / MAX_LINES;
          const opacity = 1 - t * 0.45;
          return (
            <div
              key={`${line}-${i}-${cursorRef.current}`}
              style={{
                ...lineStyle,
                opacity,
              }}
            >
              <span style={chevronStyle}>&gt;</span>
              <span style={textStyle}>{line}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: 0,
  display: "flex",
  flexDirection: "column",
  gap: 2,
};

const lineStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "baseline",
  gap: "0.5rem",
  fontFamily: "var(--font-mono)",
  fontSize: 12,
  lineHeight: 1.6,
  color: "var(--color-ink)",
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
};

const chevronStyle: React.CSSProperties = {
  color: "var(--color-muted)",
  flexShrink: 0,
};

const textStyle: React.CSSProperties = {
  overflow: "hidden",
  textOverflow: "ellipsis",
};
