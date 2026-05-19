"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

type Bar = {
  label: string;
  caption: string;
  // Final height in px.
  height: number;
  // Fill color.
  color: string;
  // Tag rendered at the top of the bar after it has grown in.
  topTag?: string;
};

// Unit ~ 60px. The 30-min bar is intentionally tall — it dominates.
const BARS: Bar[] = [
  {
    label: "0.5 sec",
    caption: "A pause within an action",
    height: 60,
    color: "var(--color-ink)",
  },
  {
    label: "30 sec",
    caption: "A turn in a conversation",
    height: 150,
    color: "var(--color-ink)",
  },
  {
    label: "30 min",
    caption: "An episode of its own",
    height: 360,
    color: "var(--color-signal)",
    topTag: "USER ABSENT",
  },
];

export function DurationScale() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const show = reduce ? true : inView;

  return (
    <div
      ref={ref}
      style={{
        // Bleed wider than 720px reading column when room is available.
        // Hold to parent width on narrow screens so the bars sit inside the
        // section gutter.
        width: "min(960px, 100%)",
        maxWidth: "100%",
        margin: "var(--space-block) auto",
        paddingTop: "1rem",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "clamp(1rem, 4vw, 3rem)",
          alignItems: "end",
          minHeight: 480,
        }}
      >
        {BARS.map((bar, i) => (
          <BarColumn
            key={bar.label}
            bar={bar}
            index={i}
            show={show}
            reduce={!!reduce}
          />
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "clamp(1rem, 4vw, 3rem)",
          marginTop: "1.5rem",
        }}
      >
        {BARS.map((bar) => (
          <div
            key={bar.label + "-caption"}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "0.4rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: 12,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--color-ink)",
              }}
            >
              {bar.label}
            </span>
            <span
              style={{
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "0.92rem",
                color: "var(--color-muted)",
                maxWidth: "20ch",
                lineHeight: 1.4,
              }}
            >
              {bar.caption}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

type BarColumnProps = {
  bar: Bar;
  index: number;
  show: boolean;
  reduce: boolean;
};

function BarColumn({ bar, index, show, reduce }: BarColumnProps) {
  const delay = reduce ? 0 : index * 0.3;
  // Tag appears 1 second after the 30-min bar reaches full height. Bar grows
  // for 0.8s after `delay`, so tag enters at delay + 0.8 + 1.0.
  const tagDelay = reduce ? 0 : delay + 0.8 + 1.0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end",
        height: "100%",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "clamp(60px, 14vw, 110px)",
          height: bar.height,
        }}
      >
        {bar.topTag && (
          <motion.span
            initial={{ opacity: 0, y: -4 }}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: -4 }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    delay: tagDelay,
                    duration: 0.5,
                    ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
                  }
            }
            style={{
              position: "absolute",
              top: -28,
              left: 0,
              right: 0,
              fontFamily: "var(--font-mono)",
              fontSize: 10,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--color-signal)",
              // Bound to the column's own width. On narrow screens the
              // caption wraps onto two lines rather than bleed past the
              // bar; on wider columns it sits on a single line.
              whiteSpace: "normal",
              textAlign: "center",
              lineHeight: 1.15,
            }}
          >
            {bar.topTag}
          </motion.span>
        )}

        <motion.div
          initial={{ height: 0 }}
          animate={show ? { height: bar.height } : { height: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  delay,
                  duration: 0.8,
                  ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
                }
          }
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background: bar.color,
            borderTopLeftRadius: 1,
            borderTopRightRadius: 1,
          }}
        />
      </div>
    </div>
  );
}
