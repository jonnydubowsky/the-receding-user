type PullquoteProps = {
  children: React.ReactNode;
};

export function Pullquote({ children }: PullquoteProps) {
  return (
    <blockquote
      style={{
        fontFamily: "var(--font-serif)",
        fontStyle: "italic",
        fontSize: "var(--text-2xl)",
        lineHeight: 1.25,
        color: "var(--color-ink)",
        borderLeft: "1px solid var(--color-signal)",
        paddingLeft: "1.5rem",
        margin: "var(--space-block) 0",
        maxWidth: "56ch",
      }}
    >
      {children}
    </blockquote>
  );
}
