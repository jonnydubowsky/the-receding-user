type BodyProps = {
  children: React.ReactNode;
  className?: string;
};

export function Body({ children, className }: BodyProps) {
  return (
    <p
      className={className}
      style={{
        fontFamily: "var(--font-serif)",
        fontSize: "var(--text-base)",
        lineHeight: 1.7,
        maxWidth: "64ch",
        margin: "0 0 1.2em 0",
      }}
    >
      {children}
    </p>
  );
}
