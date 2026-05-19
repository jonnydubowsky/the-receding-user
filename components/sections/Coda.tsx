"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { InlineLink } from "@/components/InlineLink";

const SUTHERLAND_URL =
  "https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6";
const SOURCE_VIDEO_URL = "https://youtu.be/C0aCBq8SlYI";

export function Coda() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });

  const show = reduce ? true : inView;

  const fade = (delay: number, duration = 0.8) => ({
    initial: { opacity: 0, y: 8 },
    animate: show ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 },
    transition: reduce
      ? { duration: 0 }
      : {
          delay,
          duration,
          ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
        },
  });

  return (
    <Section id="s08" tone="night">
      <div ref={ref}>
        <motion.div {...fade(0)}>
          <Eyebrow tone="paper">08 &middot; Coda</Eyebrow>
        </motion.div>

        <motion.h2
          {...fade(0.05)}
          style={{
            fontFamily: "var(--font-serif)",
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "var(--text-3xl)",
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
            margin: "1.25rem 0 var(--space-block) 0",
            color: "var(--color-paper)",
            maxWidth: "22ch",
          }}
        >
          Sixty years ago,{" "}
          <InlineLink href={SUTHERLAND_URL} tone="paper">
            Sutherland
          </InlineLink>{" "}
          made the drawing answer back.
        </motion.h2>

        <motion.div {...fade(0.15)}>
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-base)",
              lineHeight: 1.7,
              maxWidth: "60ch",
              margin: "0 0 1.2em 0",
              color: "var(--color-paper)",
            }}
          >
            The next sixty are about what the system shows us when we return
            &mdash; and how it holds coherence in our absence.
          </p>
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-base)",
              lineHeight: 1.7,
              maxWidth: "60ch",
              margin: "0 0 1.2em 0",
              color: "var(--color-paper)",
            }}
          >
            That is the interface design problem the next decade will answer.
            Or fail to.
          </p>
        </motion.div>

        <motion.hr
          aria-hidden
          initial={{ opacity: 0, scaleX: 0 }}
          animate={show ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0 }}
          transition={
            reduce
              ? { duration: 0 }
              : {
                  delay: 0.6,
                  duration: 1.2,
                  ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
                }
          }
          style={{
            border: "none",
            height: "1px",
            background: "var(--color-night-rule)",
            transformOrigin: "left center",
            margin: "var(--space-block) 0",
            maxWidth: "560px",
          }}
        />

        <motion.div
          {...fade(0.9)}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.25rem",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "var(--text-base)",
              lineHeight: 1.7,
              maxWidth: "60ch",
              margin: 0,
              color: "var(--color-paper)",
            }}
          >
            Written by Jonny Dubowsky. Synthesized from{" "}
            <em>The Receding User: Designing for Absence</em> by Saleh,
            Interface Studies (2026).{" "}
            <InlineLink href={SOURCE_VIDEO_URL} tone="paper">
              &rarr; watch the original
            </InlineLink>
          </p>

          <p
            style={{
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontSize: "var(--text-base)",
              lineHeight: 1.7,
              maxWidth: "60ch",
              margin: 0,
              color: "var(--color-muted-on-dark)",
            }}
          >
            This site is itself an argument about interface design. If it
            worked, you noticed.
          </p>
        </motion.div>

        <motion.nav
          {...fade(1.15)}
          aria-label="Coda links"
          style={{
            marginTop: "var(--space-block)",
            fontFamily: "var(--font-sans)",
            fontSize: "var(--text-sm)",
            letterSpacing: "0.02em",
            color: "var(--color-muted-on-dark)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "0.6em 0.9em",
          }}
        >
          <CodaLink href="https://shurcreative.com/iq">ShurIQ</CodaLink>
          <Sep />
          <CodaLink href="https://sensecollective.org/totem">
            Totem Protocol
          </CodaLink>
          <Sep />
          <CodaLink href={SOURCE_VIDEO_URL}>Source video</CodaLink>
          <Sep />
          <CodaLink href="#references" external={false}>
            References
          </CodaLink>
          <Sep />
          <CodaLink
            href={
              "https://twitter.com/intent/tweet?text=" +
              encodeURIComponent("The Receding User — ") +
              "&url=" +
              encodeURIComponent("https://the-receding-user.pages.dev")
            }
          >
            Share this essay
          </CodaLink>
        </motion.nav>
      </div>
    </Section>
  );
}

function Sep() {
  return (
    <span aria-hidden style={{ opacity: 0.45 }}>
      /
    </span>
  );
}

function CodaLink({
  href,
  external = true,
  children,
}: {
  href: string;
  external?: boolean;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      style={{
        color: "var(--color-paper)",
        textDecoration: "none",
        whiteSpace: "nowrap",
      }}
    >
      {children} <span aria-hidden>&rarr;</span>
    </a>
  );
}
