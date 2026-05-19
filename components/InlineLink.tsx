"use client";

import { useState } from "react";

type InlineLinkProps = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
  tone?: "ink" | "paper";
};

// Subdued inline citation link: no bold, slightly darker than body,
// dotted underline on hover only (per §5 of the handoff brief).
export function InlineLink({
  href,
  children,
  external = true,
  tone = "ink",
}: InlineLinkProps) {
  const [hover, setHover] = useState(false);
  const baseColor =
    tone === "paper" ? "var(--color-paper)" : "var(--color-ink)";
  const decoColor =
    tone === "paper" ? "var(--color-muted-on-dark)" : "var(--color-muted)";
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      style={{
        color: baseColor,
        textDecoration: hover ? "underline dotted" : "underline",
        textUnderlineOffset: "0.22em",
        textDecorationColor: decoColor,
        textDecorationThickness: "1px",
        fontWeight: "inherit",
        fontStyle: "inherit",
        transition: "text-decoration-color var(--duration-fast) ease",
      }}
    >
      {children}
    </a>
  );
}
