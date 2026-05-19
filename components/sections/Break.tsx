"use client";

import { useRef } from "react";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { AxisFlip } from "@/components/diagrams/AxisFlip";

const bodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontSize: "var(--text-base)",
  lineHeight: 1.7,
  maxWidth: "60ch",
  margin: "0 0 1.2em 0",
  color: "var(--color-paper)",
};

const emphasizedLineStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontStyle: "italic",
  fontSize: "var(--text-lg)",
  lineHeight: 1.5,
  margin: "var(--space-block) 0",
  maxWidth: "44ch",
  color: "var(--color-paper)",
};

const pullquoteStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontStyle: "italic",
  fontSize: "var(--text-2xl)",
  lineHeight: 1.3,
  color: "var(--color-paper)",
  borderLeft: "1px solid var(--color-signal)",
  paddingLeft: "1.5rem",
  margin: "var(--space-block) 0 0 0",
  maxWidth: "44ch",
};

export function Break() {
  // The inner wrapper is the scroll target for the axis-flip diagram. Using
  // it means scroll progress starts when this block enters the viewport from
  // below and finishes when it leaves at the top — so the diagram is mid-flip
  // while the body copy is centered in view.
  const sectionRef = useRef<HTMLDivElement | null>(null);

  return (
    <Section id="s02" tone="night">
      <div ref={sectionRef}>
      <Eyebrow tone="paper">02 &middot; The Break</Eyebrow>

      <h2 className="break-headline">
        <span className="break-headline-long">
          In November 2022, <em>that arc broke.</em>
        </span>
        <span className="break-headline-short">
          November 2022. <em>The arc broke.</em>
        </span>
      </h2>

      <p style={bodyStyle}>
        The pattern that has stabilized across ChatGPT and what followed is,
        structurally, batch computing with natural language input. The user
        types a prompt; the system thinks for some seconds, or minutes, or
        thirty minutes; the user reads the result.
      </p>

      <p style={emphasizedLineStyle}>
        The user is elsewhere while the system works.
      </p>

      <div
        style={{
          margin: "var(--space-block) 0",
        }}
      >
        <AxisFlip sectionRef={sectionRef} />
      </div>

      <blockquote style={pullquoteStyle}>
        The new distance runs through time.
        <br />
        The user remains in the room and on the surface.
        <br />
        What they no longer share is the moment of action.
      </blockquote>
      </div>

      <style jsx>{`
        .break-headline {
          font-family: var(--font-serif);
          font-weight: 500;
          font-size: var(--text-3xl);
          line-height: 1.1;
          letter-spacing: -0.01em;
          margin: 1rem 0 var(--space-block) 0;
          max-width: 22ch;
          color: var(--color-paper);
        }
        .break-headline em {
          font-style: italic;
          font-weight: 500;
        }
        .break-headline-long {
          display: inline;
        }
        .break-headline-short {
          display: none;
        }
        @media (max-width: 480px) {
          .break-headline-long {
            display: none;
          }
          .break-headline-short {
            display: inline;
          }
        }
      `}</style>
    </Section>
  );
}
