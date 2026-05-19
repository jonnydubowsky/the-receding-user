"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { StateRegion } from "./StateRegion";
import { TimelineRegion } from "./TimelineRegion";
import { DeviationsRegion } from "./DeviationsRegion";
import { InterveneButtons } from "./InterveneButtons";
import { LiveLog } from "./LiveLog";

// The composed cockpit. Bordered card on paper-dim — a spec-sheet surface
// set into the surrounding paper section. The three live regions only
// animate while the card is in view.
export function CockpitDemo() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  // -10% lower bound: start animating before the card is fully centered so
  // the first transitions land while the user is reading it, not before.
  const inView = useInView(ref, { once: false, margin: "0px 0px -10% 0px" });
  const active = !reduce && inView;

  // Live clock tail for the header — "19:42 → ongoing" reads as a fixed
  // start time; we keep the start frozen so the reader doesn't track a
  // moving clock, but tick the elapsed seconds on the right for life.
  const [elapsed, setElapsed] = useState<number>(0);
  useEffect(() => {
    if (!active) {
      setElapsed(0);
      return;
    }
    const id = setInterval(() => {
      setElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [active]);

  return (
    <div ref={ref} style={wrapperStyle}>
      <div style={cardStyle}>
        <Header elapsed={elapsed} />
        <div style={hairlineStyle} />
        <div className="cockpit-grid">
          <div className="cockpit-cell">
            <StateRegion active={active} />
          </div>
          <div className="cockpit-cell">
            <TimelineRegion active={active} />
          </div>
          <div className="cockpit-cell">
            <InterveneButtons />
          </div>
          <div className="cockpit-cell cockpit-cell-stack">
            <DeviationsRegion />
            <LiveLog active={active} />
          </div>
        </div>
      </div>
      <style jsx>{`
        .cockpit-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          grid-template-rows: auto auto;
          gap: 0;
        }
        .cockpit-cell {
          padding: 1.1rem 1.2rem;
          min-width: 0;
          border-right: 1px solid var(--color-faint);
          border-bottom: 1px solid var(--color-faint);
        }
        .cockpit-cell:nth-child(2n) {
          border-right: none;
        }
        .cockpit-cell:nth-child(n + 3) {
          border-bottom: none;
        }
        .cockpit-cell-stack {
          display: flex;
          flex-direction: column;
          gap: 1.1rem;
        }
        @media (max-width: 640px) {
          .cockpit-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .cockpit-cell {
            border-right: none;
            border-bottom: 1px solid var(--color-faint);
          }
          .cockpit-cell:last-child {
            border-bottom: none;
          }
        }
      `}</style>
    </div>
  );
}

type HeaderProps = {
  elapsed: number;
};

function Header({ elapsed }: HeaderProps) {
  // Render elapsed as +Hh+Mm+Ss when the card has been in view long enough
  // to need the larger units; otherwise just seconds.
  const fmt = (n: number) => String(n).padStart(2, "0");
  const h = Math.floor(elapsed / 3600);
  const m = Math.floor((elapsed % 3600) / 60);
  const s = elapsed % 60;
  const elapsedStr = h > 0 ? `${h}h ${fmt(m)}m` : m > 0 ? `${m}m ${fmt(s)}s` : `${s}s`;

  return (
    <div style={headerStyle}>
      <span style={headerLabelStyle}>Agent Session</span>
      <span style={dotSepStyle}>&middot;</span>
      <span style={headerLabelStyle}>Run 0247</span>
      <span style={dotSepStyle}>&middot;</span>
      <span style={headerLabelStyle}>
        19:42 &rarr; ongoing{elapsed > 0 ? ` (+${elapsedStr})` : ""}
      </span>
      <span style={spacerStyle} />
      <span style={statusStyle}>
        <span style={statusDotStyle} aria-hidden />
        live
      </span>
    </div>
  );
}

const wrapperStyle: React.CSSProperties = {
  // Bleed wider than the 720px reading column on roomy screens; on narrow
  // viewports hold to 100% of the parent so the section gutter applies and
  // the card never crosses the page edge.
  width: "min(1080px, 100%)",
  maxWidth: "100%",
  margin: "var(--space-block) auto",
};

const cardStyle: React.CSSProperties = {
  background: "var(--color-paper-dim)",
  border: "1px solid var(--color-faint)",
  borderRadius: 6,
  // Light elevation — set the card off the section paper without a dark
  // halo. Two thin layers: a 1px top inner-highlight and a soft drop.
  boxShadow:
    "inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 12px 32px -20px rgba(15, 20, 25, 0.18)",
  padding: 0,
  color: "var(--color-ink)",
  overflow: "hidden",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "0.35rem 0.55rem",
  padding: "0.75rem 1.1rem",
  fontFamily: "var(--font-mono)",
  fontSize: 12.5,
  color: "var(--color-muted)",
  letterSpacing: "0.02em",
};

const headerLabelStyle: React.CSSProperties = {
  whiteSpace: "nowrap",
};

const dotSepStyle: React.CSSProperties = {
  opacity: 0.55,
};

const spacerStyle: React.CSSProperties = {
  flex: 1,
};

const statusStyle: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  fontFamily: "var(--font-mono)",
  fontSize: 12,
  color: "var(--color-ink)",
};

const statusDotStyle: React.CSSProperties = {
  display: "inline-block",
  width: 6,
  height: 6,
  borderRadius: "50%",
  background: "var(--color-signal)",
  boxShadow: "0 0 0 2px rgba(201, 48, 44, 0.16)",
};

const hairlineStyle: React.CSSProperties = {
  height: 1,
  background: "var(--color-faint)",
  width: "100%",
};

// Grid + cell rules live in the styled-jsx block on the CockpitDemo so the
// nth-child border trimming and the small-viewport stack can be expressed
// with CSS selectors rather than inline conditionals.
