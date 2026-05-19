"use client";

import { useProgress } from "./ProgressContext";

type RailItem = {
  id: string;
  label: string;
};

type ProgressRailProps = {
  items: RailItem[];
};

export function ProgressRail({ items }: ProgressRailProps) {
  const { activeId } = useProgress();

  return (
    <nav
      aria-label="Section progress"
      style={{
        position: "fixed",
        right: "1.5rem",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        pointerEvents: "none",
      }}
    >
      {/* The 1px hairline rail. */}
      <div
        aria-hidden
        style={{
          width: "1px",
          height: "60vh",
          background: "var(--color-faint)",
          position: "relative",
        }}
      >
        {items.map((item, idx) => {
          const top = `${(idx / (items.length - 1)) * 100}%`;
          const isActive = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Go to section ${item.label}`}
              style={{
                position: "absolute",
                top,
                right: "-3px",
                width: isActive ? "9px" : "7px",
                height: "1px",
                background: isActive
                  ? "var(--color-ink)"
                  : "var(--color-muted)",
                opacity: isActive ? 1 : 0.5,
                transition:
                  "width var(--duration-base) var(--ease-out-quart), background var(--duration-base) ease, opacity var(--duration-base) ease",
                pointerEvents: "auto",
              }}
            />
          );
        })}
      </div>

      <ul
        aria-hidden
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "60vh",
          fontFamily: "var(--font-sans)",
          fontSize: "10px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li
              key={item.id}
              style={{
                color: isActive ? "var(--color-ink)" : "var(--color-muted)",
                opacity: isActive ? 1 : 0.4,
                transition:
                  "color var(--duration-base) ease, opacity var(--duration-base) ease",
                lineHeight: 1,
              }}
            >
              {item.label}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
