"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { InlineLink } from "@/components/InlineLink";
import { Pullquote } from "@/components/Pullquote";
import { Timeline } from "@/components/diagrams/Timeline";

const SUTHERLAND_URL =
  "https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6";
const ENGELBART_URL = "https://www.dougengelbart.org/content/view/374/";

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontSize: "var(--text-base)",
  lineHeight: 1.7,
  maxWidth: "60ch",
  margin: "0 0 1.2em 0",
};

export function Arc() {
  return (
    <Section id="s01" tone="paper">
      <Eyebrow>01 &middot; The Arc</Eyebrow>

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
        Sixty years of shrinking distance.
      </h2>

      <p style={bodyStyle}>
        In 1963,{" "}
        <InlineLink href={SUTHERLAND_URL}>
          Ivan Sutherland&apos;s Sketchpad
        </InlineLink>{" "}
        let a user draw a line on a screen and have the line behave as a
        line &mdash; snapping, staying parallel, holding length. The drawing
        answered back.
      </p>

      <p style={bodyStyle}>
        Five years later,{" "}
        <InlineLink href={ENGELBART_URL}>
          Douglas Engelbart&apos;s NLS demonstration
        </InlineLink>{" "}
        added the mouse, hypertext, structured outlines, multi-window
        editing, and live collaboration with a remote colleague.
      </p>

      <p style={bodyStyle}>
        Together, they established something computing had not contained
        before: the user and the digital object could share a surface, in
        real time, in the same act. The <em>surface</em> was the screen
        &mdash; the place where both the person and the work were visible
        at once. The <em>act</em> was the motion itself &mdash; a hand
        drawing a line, a mouse moving a window &mdash; beginning in the
        user&apos;s intent and ending in the work, with no pause in
        between.
      </p>

      <Pullquote>Co-presence became what an interface was for.</Pullquote>

      <p style={bodyStyle}>
        Over the next four decades &mdash; the Macintosh (1984), Photoshop
        (1990), the multiplayer web, touch, Figma &mdash; the distance
        between intent and visible consequence got smaller at every step.
        By 2022, &ldquo;intuitive&rdquo; meant &ldquo;closer to the
        surface.&rdquo;
      </p>

      <div style={{ marginTop: "var(--space-block)" }}>
        <Timeline />
      </div>
    </Section>
  );
}
