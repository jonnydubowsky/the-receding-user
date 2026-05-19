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
    <Section id="s00" tone="night">
      <div
        style={{
          minHeight: "calc(100vh - var(--space-section) * 2)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: "clamp(1.5rem, 3vw, 2.5rem)",
        }}
      >
        <motion.div {...fadeUp(0.2)}>
          <Eyebrow tone="paper">The Receding User</Eyebrow>
        </motion.div>

        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontWeight: 500,
            fontSize: "clamp(2.75rem, 9vw, var(--text-5xl))",
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            margin: 0,
            color: "var(--color-paper)",
          }}
        >
          <motion.span {...fadeUp(0.2)} style={{ display: "block" }}>
            The user has
          </motion.span>
          <motion.span
            {...fadeUp(1.0)}
            style={{ display: "block", fontStyle: "italic" }}
          >
            left the room.
            <motion.span
              aria-hidden
              initial={reduce ? { opacity: 0 } : { opacity: 0 }}
              animate={
                reduce
                  ? { opacity: 0 }
                  : { opacity: [0, 1, 1, 0] }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : { delay: 1.55, duration: 0.9, times: [0, 0.15, 0.7, 1] }
              }
              style={{
                display: "inline-block",
                width: "0.06em",
                height: "0.85em",
                marginLeft: "0.12em",
                background: "var(--color-paper)",
                verticalAlign: "baseline",
                transform: "translateY(0.05em)",
              }}
            />
          </motion.span>
        </h1>

        <motion.h2
          {...fadeUp(1.4)}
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
        </motion.h2>

        <motion.div
          {...fadeUp(2.2)}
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
              color: "var(--color-muted-on-dark)",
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
              color: "var(--color-paper)",
              opacity: 0.7,
              display: "inline-block",
              width: "1em",
            }}
          >
            &#x2193;
          </motion.span>
        </motion.div>
      </div>
    </Section>
  );
}
