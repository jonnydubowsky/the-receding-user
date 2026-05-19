"use client";

import { useState } from "react";

type InlineLinkProps = {
  href: string;
  children: React.ReactNode;
  external?: boolean;
};

// Subdued inline citation link: no bold, slightly darker than body,
// dotted underline on hover only (per §5 of the handoff brief). The whole
// essay sits on paper now, so there's no light-on-dark variant.
export function InlineLink({
  href,
  children,
  external = true,
}: InlineLinkProps) {
  const [hover, setHover] = useState(false);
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
        color: "var(--color-ink)",
        textDecoration: hover ? "underline dotted" : "underline",
        textUnderlineOffset: "0.22em",
        textDecorationColor: "var(--color-muted)",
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
