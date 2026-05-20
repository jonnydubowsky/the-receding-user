"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { Pullquote } from "@/components/Pullquote";
import { DurationScale } from "@/components/diagrams/DurationScale";

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontSize: "var(--text-base)",
  lineHeight: 1.7,
  maxWidth: "60ch",
  margin: "0 0 1.2em 0",
};

export function Pattern() {
  return (
    <Section id="s04" tone="paper">
      <Eyebrow>04 &middot; The Pattern</Eyebrow>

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
        Review &middot; Confirm &middot; Undo
      </h2>

      <p style={bodyStyle}>
        The dominant interface pattern today &mdash; diff views in coding
        agents, accept/reject buttons in writing tools, regenerate buttons
        under every chat response &mdash; is version control applied to
        model output.
      </p>

      <p style={bodyStyle}>It is useful. Its limit is structural.</p>

      <DurationScale />

      <Pullquote>You cannot review one hundred things.</Pullquote>

      <p style={bodyStyle}>
        Review / confirm / undo gets you through a couple rounds of agent
        work. Once the agent has been off doing things for half an hour, you
        need something else. That something else hasn&apos;t really been
        figured out yet.
      </p>
    </Section>
  );
}
