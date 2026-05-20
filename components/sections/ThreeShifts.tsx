"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";

type Card = {
  label: string;
  headline: string;
  lines: [string, string];
};

const CARDS: Card[] = [
  {
    label: "Input",
    headline: "Gesture and syntax → natural language.",
    lines: [
      "Cheap to produce.",
      "Expensive to specify precisely.",
    ],
  },
  {
    label: "Output",
    headline: "Computed values → generated artifacts.",
    lines: [
      "Correctness checkable.",
      "Evaluation now requires reading.",
    ],
  },
  {
    label: "Duration",
    headline: "Sub-second response → 30-minute episode.",
    lines: [
      "A pause inside an action.",
      "An event in its own right.",
    ],
  },
];

export function ThreeShifts() {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, {
    once: true,
    margin: "0px 0px -20% 0px",
  });

  const show = reduce ? true : inView;

  return (
    <Section id="s03" tone="paper">
      <Eyebrow>03 &middot; What Actually Changed</Eyebrow>

      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "var(--text-3xl)",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          margin: "1rem 0 var(--space-block) 0",
          maxWidth: "22ch",
        }}
      >
        Three shifts happened at once. They keep getting conflated.
      </h2>

      <div
        ref={containerRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "1.25rem",
          margin: "0 0 var(--space-block) 0",
        }}
      >
        {CARDS.map((card, i) => (
          <ShiftCard
            key={card.label}
            card={card}
            show={show}
            reduce={!!reduce}
            index={i}
          />
        ))}
      </div>

      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "var(--text-base)",
          lineHeight: 1.7,
          maxWidth: "60ch",
          margin: 0,
        }}
      >
        Each one is something you can handle on its own. The three together
        is what&apos;s actually changing the shape of working with a machine.
        And most of the interfaces we have today are still working on one of
        them at a time. Usually input.
      </p>
    </Section>
  );
}

type ShiftCardProps = {
  card: Card;
  show: boolean;
  reduce: boolean;
  index: number;
};

function ShiftCard({ card, show, reduce, index }: ShiftCardProps) {
  const delay = reduce ? 0 : index * 0.2;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              delay,
              duration: 0.6,
              ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
            }
      }
      style={{
        position: "relative",
        background: "var(--color-paper-dim)",
        padding: "1.5rem 1.25rem 1.5rem 1.25rem",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      <span
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "var(--color-signal)",
        }}
      />
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--color-muted)",
          display: "block",
          marginBottom: "1rem",
        }}
      >
        {card.label}
      </span>
      <h3
        style={{
          fontFamily: "var(--font-serif)",
          fontWeight: 600,
          fontSize: "1.2rem",
          lineHeight: 1.25,
          letterSpacing: "-0.005em",
          margin: "0 0 0.85rem 0",
          color: "var(--color-ink)",
        }}
      >
        {card.headline}
      </h3>
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "0.95rem",
          lineHeight: 1.55,
          margin: "0 0 0.25rem 0",
          color: "var(--color-ink)",
        }}
      >
        {card.lines[0]}
      </p>
      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "0.95rem",
          lineHeight: 1.55,
          margin: 0,
          color: "var(--color-muted)",
        }}
      >
        {card.lines[1]}
      </p>
    </motion.div>
  );
}
