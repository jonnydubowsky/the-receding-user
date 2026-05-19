"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { InlineLink } from "@/components/InlineLink";
import { Radar } from "@/components/demos/Radar";
import { Sparkline } from "@/components/demos/Sparkline";
import { TailF } from "@/components/demos/TailF";
import { Spreadsheet } from "@/components/demos/Spreadsheet";

const HUTCHINS_URL =
  "https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/";
const RASMUSSEN_URL = "https://ieeexplore.ieee.org/document/6313160";
const VICENTE_URL =
  "https://www.routledge.com/Cognitive-Work-Analysis-Toward-Safe-Productive-and-Healthy-Computer-Based-Work/Vicente/p/book/9780805823974";
const NARDI_URL =
  "https://mitpress.mit.edu/9780262140539/a-small-matter-of-programming/";

export function Precedents() {
  const reduce = useReducedMotion();
  const gridRef = useRef<HTMLDivElement | null>(null);
  const gridInView = useInView(gridRef, {
    once: true,
    margin: "0px 0px -10% 0px",
  });
  const show = reduce ? true : gridInView;

  return (
    <Section id="s05" tone="paper">
      <Eyebrow>05 &middot; The Precedents</Eyebrow>

      <h2
        style={{
          fontFamily: "var(--font-serif)",
          fontStyle: "italic",
          fontWeight: 500,
          fontSize: "var(--text-3xl)",
          lineHeight: 1.1,
          letterSpacing: "-0.01em",
          margin: "1rem 0 var(--space-block) 0",
          maxWidth: "24ch",
        }}
      >
        The interface for the absent user already exists.
      </h2>

      <p
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "var(--text-base)",
          lineHeight: 1.7,
          maxWidth: "60ch",
          margin: "0 0 var(--space-block) 0",
        }}
      >
        It just was not the part of computing that consumer software was
        modelled on. Four fields offer well-developed answers to versions of
        this question.
      </p>

      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1.25rem",
          margin: "0 0 var(--space-block) 0",
        }}
      >
        <PrecedentCard
          index={0}
          show={show}
          reduce={!!reduce}
          label="Air Traffic Control"
          demo={(active) => <Radar active={active} />}
        >
          <p style={cardBodyStyle}>
            Glanceable state over event narration. The controller&apos;s
            competence is reading the whole airspace at once, intervening
            only at exceptions.
          </p>
          <p style={cardCitationStyle}>
            (
            <InlineLink href={HUTCHINS_URL}>
              Hutchins, <em>Cognition in the Wild</em>, 1995.
            </InlineLink>
            )
          </p>
        </PrecedentCard>

        <PrecedentCard
          index={1}
          show={show}
          reduce={!!reduce}
          label="SCADA / Process Control"
          demo={(active) => <Sparkline active={active} />}
        >
          <p style={cardBodyStyle}>
            The failure mode is alarm flooding &mdash; too many alerts fire
            to act on any of them. Operators read trends and deviations;
            individual events stay subordinate.
          </p>
          <p style={cardCitationStyle}>
            (<InlineLink href={RASMUSSEN_URL}>Rasmussen 1983</InlineLink>,{" "}
            <InlineLink href={VICENTE_URL}>Vicente 1999</InlineLink>.)
          </p>
        </PrecedentCard>

        <PrecedentCard
          index={2}
          show={show}
          reduce={!!reduce}
          label="The Unix Tradition"
          demo={(active) => <TailF active={active} />}
        >
          <p style={cardBodyStyle}>
            Daemons, cron jobs, <code style={inlineCode}>ps</code>,{" "}
            <code style={inlineCode}>top</code>,{" "}
            <code style={inlineCode}>tail -f</code>, system logs. The forms
            current AI products need have been sitting in plain view since
            the 1970s.
          </p>
        </PrecedentCard>

        <PrecedentCard
          index={3}
          show={show}
          reduce={!!reduce}
          label="Spreadsheets"
          demo={(active) => <Spreadsheet active={active} />}
        >
          <p style={cardBodyStyle}>
            Declare the relationships once. The system maintains them while
            you are elsewhere. The simplest case of coherence held on the
            user&apos;s behalf.
          </p>
          <p style={cardCitationStyle}>
            (
            <InlineLink href={NARDI_URL}>
              Nardi, <em>A Small Matter of Programming</em>, 1993.
            </InlineLink>
            )
          </p>
        </PrecedentCard>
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
        None of this needs reinventing. It needs translating &mdash; into
        the visual vocabulary of consumer software, and into the rhythms of
        agentic interaction.
      </p>
    </Section>
  );
}

type PrecedentCardProps = {
  index: number;
  show: boolean;
  reduce: boolean;
  label: string;
  demo: (active: boolean) => React.ReactNode;
  children: React.ReactNode;
};

function PrecedentCard({
  index,
  show,
  reduce,
  label,
  demo,
  children,
}: PrecedentCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  // The grid above this card owns the entry trigger so all four cards reveal
  // together; demos tick only when their own card is in the viewport so they
  // do not run off-screen.
  const demoInView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const demoActive = reduce ? false : demoInView;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              delay: index * 0.15,
              duration: 0.6,
              ease: [0.25, 1, 0.5, 1] as [number, number, number, number],
            }
      }
      style={{
        background: "var(--color-paper-dim)",
        padding: "1.5rem 1.25rem",
        borderRadius: 2,
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        minHeight: 360,
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 11,
          letterSpacing: "0.16em",
          textTransform: "uppercase",
          color: "var(--color-muted)",
        }}
      >
        {label}
      </span>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "0.5rem 0",
        }}
      >
        {demo(demoActive)}
      </div>

      <div>{children}</div>
    </motion.div>
  );
}

const cardBodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontSize: "0.95rem",
  lineHeight: 1.55,
  margin: "0 0 0.6rem 0",
  color: "var(--color-ink)",
};

const cardCitationStyle: React.CSSProperties = {
  fontFamily: "var(--font-serif)",
  fontSize: "0.85rem",
  lineHeight: 1.5,
  margin: 0,
  color: "var(--color-muted)",
};

const inlineCode: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: "0.85em",
  background: "rgba(0,0,0,0.04)",
  padding: "0 0.25em",
  borderRadius: 2,
};
