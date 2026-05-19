type EyebrowProps = {
  children: React.ReactNode;
};

// Mono caps eyebrow set in muted ink. The essay sits on paper end-to-end,
// so there's a single tone.
export function Eyebrow({ children }: EyebrowProps) {
  return (
    <span
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-xs)",
        fontWeight: 500,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color: "var(--color-muted)",
        display: "block",
      }}
    >
      {children}
    </span>
  );
}
