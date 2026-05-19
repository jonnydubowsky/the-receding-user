type SectionTitleProps = {
  children: React.ReactNode;
  as?: "h1" | "h2";
};

export function SectionTitle({ children, as = "h2" }: SectionTitleProps) {
  const Tag = as;
  return (
    <Tag
      style={{
        fontFamily: "var(--font-serif)",
        fontStyle: "italic",
        fontWeight: 500,
        fontSize: as === "h1" ? "var(--text-4xl)" : "var(--text-3xl)",
        lineHeight: 1.1,
        letterSpacing: "-0.01em",
        margin: "0 0 var(--space-block) 0",
      }}
    >
      {children}
    </Tag>
  );
}
