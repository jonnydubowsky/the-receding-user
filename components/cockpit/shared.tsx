// Shared atoms for the cockpit demo. Region labels and base text styles
// live here so the four panels stay in register without each redeclaring
// the same constants.

export const regionLabelStyle: React.CSSProperties = {
  fontFamily: "var(--font-mono)",
  fontSize: 10,
  letterSpacing: "0.2em",
  textTransform: "uppercase",
  color: "var(--color-muted-on-dark)",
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

export function RegionLabel({ children }: RegionLabelProps) {
  return <span style={regionLabelStyle}>{String(children).toUpperCase()}</span>;
}
