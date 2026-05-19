type EyebrowProps = {
  children: React.ReactNode;
  tone?: "ink" | "paper";
};

export function Eyebrow({ children, tone = "ink" }: EyebrowProps) {
  return (
    <span
      style={{
        fontFamily: "var(--font-sans)",
        fontSize: "var(--text-xs)",
        fontWeight: 500,
        letterSpacing: "0.12em",
        textTransform: "uppercase",
        color:
          tone === "paper"
            ? "var(--color-muted-on-dark)"
            : "var(--color-muted)",
        display: "block",
      }}
    >
      {children}
    </span>
  );
}
