// Shared atoms for the cockpit demo. Region labels and base text styles
// live here so the four panels stay in register without each redeclaring
// the same constants.

export const regionLabelStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 10,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "var(--color-muted)",
  display: "block",
  marginBottom: "0.85rem",
};

export const regionBodyStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 13,
  lineHeight: 1.55,
};

type RegionLabelProps = {
  children: React.ReactNode;
};

// Region labels render as <h3>s so each cockpit cell has a real heading in
// the document outline. The visual style stays a mono caps eyebrow.
export function RegionLabel({ children }: RegionLabelProps) {
  return (
    <h3
      style={{
        ...regionLabelStyle,
        margin: 0,
        marginBottom: "0.85rem",
        fontWeight: 500,
      }}
    >
      {String(children).toUpperCase()}
    </h3>
  );
}
