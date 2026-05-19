"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type SpreadsheetProps = {
  active: boolean;
};

const A1_VALUES = [12, 27, 48, 19, 33];
const B1 = 8;

export function Spreadsheet({ active }: SpreadsheetProps) {
  const reduce = useReducedMotion();
  const [a1Index, setA1Index] = useState<number>(0);
  const [highlightC1, setHighlightC1] = useState<boolean>(false);

  useEffect(() => {
    if (reduce || !active) {
      setA1Index(0);
      setHighlightC1(false);
      return;
    }
    const id = setInterval(() => {
      setA1Index((i) => (i + 1) % A1_VALUES.length);
      setHighlightC1(true);
      const t = setTimeout(() => setHighlightC1(false), 350);
      return () => clearTimeout(t);
    }, 1500);
    return () => clearInterval(id);
  }, [active, reduce]);

  const a1 = A1_VALUES[a1Index];
  const c1 = a1 + B1;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 10,
        alignItems: "flex-start",
        padding: "8px 0",
      }}
      role="img"
      aria-label="A three-cell spreadsheet showing A1 cycling values, B1 fixed at 8, and C1 computed as their sum."
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 64px)",
          gap: 0,
          border: "1px solid var(--color-faint)",
          background: "var(--color-paper-dim)",
        }}
      >
        <Header>A</Header>
        <Header>B</Header>
        <Header>C</Header>
        <Cell>{a1}</Cell>
        <Cell muted>{B1}</Cell>
        <Cell highlight={highlightC1}>{c1}</Cell>
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 12,
          color: "var(--color-muted)",
          letterSpacing: "0.02em",
        }}
      >
        C1 = A1 + B1
      </div>
    </div>
  );
}

function Header({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 10,
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        color: "var(--color-muted)",
        padding: "4px 0",
        textAlign: "center",
        borderBottom: "1px solid var(--color-faint)",
        background: "rgba(0,0,0,0.02)",
      }}
    >
      {children}
    </div>
  );
}

function Cell({
  children,
  muted,
  highlight,
}: {
  children: React.ReactNode;
  muted?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: 16,
        textAlign: "center",
        padding: "10px 0",
        color: muted ? "var(--color-muted)" : "var(--color-ink)",
        borderRight: "1px solid var(--color-faint)",
        background: highlight
          ? "rgba(201, 48, 44, 0.08)"
          : "transparent",
        transition: "background 280ms ease",
      }}
    >
      {children}
    </div>
  );
}
