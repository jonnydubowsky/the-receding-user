"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Pullquote } from "@/components/Pullquote";

type Metaphor = {
  label: string;
  headline: string;
  body: string;
  highlight?: boolean;
};

const METAPHORS: Metaphor[] = [
  {
    label: "Nuclear Control Room",
    headline: "Static plant.",
    body: "Immense complexity, but the room itself is stationary. State is high-stakes; the rate of change is slow and the operator's frame of reference is fixed.",
  },
  {
    label: "NASA Ground Control",
    headline: "Remote vehicle.",
    body: "Tracks a moving system from a fixed ground station. Communication latency is built in. Closer to cockpit, still one step removed.",
  },
  {
    label: "Starship Bridge",
    headline: "Cultural ideal.",
    body: "Sci-fi version of the same intuition: a crew reading state, trajectory, and exception from a shared persistent surface. Why the metaphor lands fast.",
  },
  {
    label: "Aircraft Cockpit",
    headline: "Moving feedback.",
    body: "Pilot and plane co-located in a continuously changing system. The interface has to surface velocity and trajectory alongside state. This is the agentic shape.",
    highlight: true,
  },
];

export function MetaphorFamily() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const show = reduce ? true : inView;

  return (
    <Section id="s06" tone="paper">
      <Eyebrow>06 &middot; The Metaphor Family</Eyebrow>

      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "var(--text-3xl)",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          margin: "1rem 0 var(--space-block) 0",
        }}
      >
        Why cockpit, specifically?
      </h2>

      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "var(--text-base)",
          lineHeight: 1.7,
          maxWidth: "60ch",
          margin: "0 0 1.2em 0",
        }}
      >
        The cockpit sits in a family &mdash; NASA Mission Control, nuclear
        power plant control rooms, the bridge of a sci-fi starship. All
        four are interfaces for operators who cannot directly touch the
        thing they are operating.
      </p>

      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "var(--text-base)",
          lineHeight: 1.7,
          maxWidth: "60ch",
          margin: "0 0 var(--space-block) 0",
        }}
      >
        The cockpit is the strongest of them &mdash; because pilot and
        plane are co-located in something that is moving. The interface
        has to surface velocity and trajectory alongside state. The
        agentic situation has that shape exactly.
      </p>

      <div
        ref={ref}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "1rem",
          marginBottom: "var(--space-block)",
          alignItems: "stretch",
          // Bleed wider than the 720px reading column when the viewport has
          // the room. §4.4 of the brief allows up to ~1100px for diagrammatic
          // blocks. min(0px, ...) keeps the negative margin from going positive
          // on narrow screens, which would otherwise squash the grid.
          marginLeft: "min(0px, calc((720px - min(1080px, 92vw)) / 2))",
          marginRight: "min(0px, calc((720px - min(1080px, 92vw)) / 2))",
        }}
      >
        {METAPHORS.map((m, i) => (
          <MetaphorCard
            key={m.label}
            metaphor={m}
            show={show}
            reduce={!!reduce}
            index={i}
          />
        ))}
      </div>

      <Pullquote>
        Agentic systems are a moving-feedback problem. That&apos;s the cockpit
        family.
      </Pullquote>
    </Section>
  );
}

type MetaphorCardProps = {
  metaphor: Metaphor;
  show: boolean;
  reduce: boolean;
  index: number;
};

function MetaphorCard({ metaphor, show, reduce, index }: MetaphorCardProps) {
  const highlight = metaphor.highlight === true;

  // Entry: all four fade in together (no per-card stagger).
  // Pulse: only the highlighted card, once, with a ~400ms delay after entry.
  const pulseAnimate = show && !reduce ? { scale: [1, 1.015, 1] } : { scale: 1 };

  const background = highlight
    ? "var(--color-night)"
    : "var(--color-paper-dim)";
  const color = highlight ? "var(--color-paper)" : "var(--color-ink)";
  const border = highlight ? "none" : "1px solid var(--color-faint)";
  const labelColor = highlight
    ? "var(--color-muted-on-dark)"
    : "var(--color-muted)";
  const bodyColor = highlight
    ? "var(--color-muted-on-dark)"
    : "var(--color-muted)";

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={
        show
          ? { opacity: 1, y: 0, ...pulseAnimate }
          : { opacity: 0, y: 12 }
      }
      transition={
        reduce
          ? { duration: 0 }
          : highlight
            ? {
                opacity: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
                y: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
                scale: {
                  delay: 1.0,
                  duration: 1.2,
                  ease: [0.25, 1, 0.5, 1],
                  times: [0, 0.5, 1],
                  repeat: 0,
                },
              }
            : {
                duration: 0.6,
                ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
              }
      }
      style={{
        position: "relative",
        background,
        color,
        border,
        borderRadius: 2,
        padding: highlight ? "1.6rem 1.25rem 1.6rem 1.5rem" : "1.4rem 1.1rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
        boxShadow: highlight
          ? "0 12px 30px -16px rgba(10, 13, 18, 0.45)"
          : "none",
        opacity: highlight ? 1 : 0.92,
        ...(highlight
          ? {
              gridRowEnd: "span 1",
            }
          : {}),
      }}
    >
      {highlight && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: 3,
            background: "var(--color-signal)",
          }}
        />
      )}
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: labelColor,
          marginTop: index === 4 ? 0 : 0,
        }}
      >
        {metaphor.label}
      </span>
      <h3
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontWeight: highlight ? 600 : 500,
          fontSize: "1.15rem",
          lineHeight: 1.25,
          margin: 0,
          color,
        }}
      >
        {metaphor.headline}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "0.92rem",
          lineHeight: 1.55,
          margin: 0,
          color: bodyColor,
        }}
      >
        {metaphor.body}
      </p>
    </motion.article>
  );
}
