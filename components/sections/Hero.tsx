"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";

export function Hero() {
  const reduce = useReducedMotion();

  const t = (delay: number, duration = 0.6) =>
    reduce
      ? { duration: 0 }
      : {
          delay,
          duration,
          ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
        };

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: t(delay),
  });

  return (
    <Section id="s00" tone="paper">
      <div
        style={{
          minHeight: "calc(100vh - var(--space-section) * 2)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "clamp(1.5rem, 3vw, 2.5rem)",
        }}
      >
        <motion.div {...fadeUp(0.1)}>
          <Eyebrow>The Receding User</Eyebrow>
        </motion.div>

        {/* The h1 paints immediately (no opacity gate) so it qualifies as a
            fast LCP candidate. The original staggered reveal was costing
            ~1.0s of LCP budget — visually nice, but it broke the perf
            target. The cursor blink keeps the "still being typed" feel. */}
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 500,
            fontSize: "clamp(2.75rem, 9vw, var(--text-5xl))",
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            margin: 0,
            color: "var(--color-ink)",
          }}
        >
          <span style={{ display: "block" }}>The user has</span>
          <span style={{ display: "block", fontStyle: "italic" }}>
            left the room.
            <motion.span
              aria-hidden
              initial={{ opacity: 0 }}
              animate={
                reduce
                  ? { opacity: 0 }
                  : { opacity: [0, 1, 1, 0] }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : { delay: 0.6, duration: 0.9, times: [0, 0.15, 0.7, 1] }
              }
              style={{
                display: "inline-block",
                width: "0.06em",
                height: "0.85em",
                marginLeft: "0.12em",
                background: "var(--color-ink)",
                verticalAlign: "baseline",
                transform: "translateY(0.05em)",
              }}
            />
          </span>
        </h1>

        <h2
          style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "clamp(1.5rem, 4.2vw, var(--text-2xl))",
            lineHeight: 1.25,
            letterSpacing: "-0.005em",
            margin: 0,
            color: "var(--color-signal)",
            maxWidth: "20ch",
          }}
        >
          The interface still has work to do.
        </h2>

        {/* Paint the deck blurb immediately as well — it's the second-largest
            element on the hero and was being picked as the LCP candidate
            when gated by framer-motion's enter animation. Only the chevron
            keeps its loop animation. */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            marginTop: "clamp(1rem, 2vw, 2rem)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-base)",
              lineHeight: 1.55,
              color: "var(--color-muted)",
              maxWidth: "44ch",
              margin: 0,
            }}
          >
            A long-form essay on what happens when AI agents act while we&apos;re
            not watching.
          </p>

          <motion.span
            aria-hidden
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={
              reduce
                ? undefined
                : {
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-xl)",
              lineHeight: 1,
              color: "var(--color-muted)",
              opacity: 0.85,
              display: "inline-block",
              width: "1em",
            }}
          >
            &#x2193;
          </motion.span>
        </div>
      </div>
    </Section>
  );
}
