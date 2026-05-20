"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { InlineLink } from "@/components/InlineLink";
import { CockpitDemo } from "@/components/cockpit/CockpitDemo";

const MAGIC_INK_URL = "https://worrydream.com/MagicInk/";

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontSize: "var(--text-base)",
  lineHeight: 1.7,
  maxWidth: "60ch",
  margin: "0 0 1.2em 0",
};

export function Cockpit() {
  return (
    <Section id="s07" tone="paper-dim">
      <Eyebrow>07 &middot; The Destination</Eyebrow>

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
        Build the cockpit.
      </h2>

      <p style={bodyStyle}>
        A persistent surface. State, history, ongoing processes. Deviations
        from expectation. Clear points of intervention. The chat input
        becomes one panel among several.
      </p>

      <CockpitDemo />

      <p style={bodyStyle}>
        This is the shape of the interface for the receding user: a place to
        arrive at, where the system has held coherence in your absence.
        Well-designed reading is the deliverable.
      </p>

      <p style={bodyStyle}>
        Bret Victor, in{" "}
        <InlineLink href={MAGIC_INK_URL}>Magic Ink (2006)</InlineLink>, drew
        the distinction: most software is treated as manipulation software,
        in which the user acts continuously. Most software should be
        information software, in which the user reads, and the system&apos;s
        task is to design the page well.
      </p>

      <p style={bodyStyle}>
        <span
          style={{
            backgroundImage:
              "linear-gradient(180deg, transparent 8%, #FFE773 8%, #FFE773 92%, transparent 92%)",
            boxDecorationBreak: "clone",
            WebkitBoxDecorationBreak: "clone",
            padding: "0 0.08em",
          }}
        >
          When the user is absent during the action, what they need on their
          return is information software.
        </span>
      </p>
    </Section>
  );
}
