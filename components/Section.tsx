"use client";

import { useEffect, useRef } from "react";
import { useProgress } from "./ProgressContext";

type Tone = "paper" | "paper-dim" | "night";

type SectionProps = {
  id: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
};

const toneStyles: Record<Tone, { background: string; color: string }> = {
  paper: { background: "var(--color-paper)", color: "var(--color-ink)" },
  "paper-dim": {
    background: "var(--color-paper-dim)",
    color: "var(--color-ink)",
  },
  night: { background: "var(--color-night)", color: "var(--color-paper)" },
};

export function Section({ id, tone = "paper", children, className }: SectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { register } = useProgress();

  useEffect(() => {
    const unregister = register(id, ref.current);
    return unregister;
  }, [id, register]);

  return (
    <section
      ref={ref}
      id={id}
      data-section-id={id}
      className={className}
      style={{
        background: toneStyles[tone].background,
        color: toneStyles[tone].color,
        paddingTop: "var(--space-section)",
        paddingBottom: "var(--space-section)",
        paddingLeft: "var(--gutter)",
        paddingRight: "var(--gutter)",
        minHeight: "60vh",
      }}
    >
      <div
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          width: "100%",
        }}
      >
        {children}
      </div>
    </section>
  );
}
