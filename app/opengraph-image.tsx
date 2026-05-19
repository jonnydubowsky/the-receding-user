import { ImageResponse } from "next/og";

// Static export needs to know we have a finite set of routes to render.
export const dynamic = "force-static";
export const alt = "The Receding User — an essay on AI interfaces";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Typographic OG card on --color-paper. No screenshots, no illustration —
// the same restraint as the hero. Type only. Sizes tuned for the
// compressed previews LinkedIn / X render in feeds.
export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4F1EC",
          color: "#0F1419",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          padding: "96px 120px",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        <div
          style={{
            fontFamily:
              "ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#5C5C5C",
            marginBottom: 56,
            display: "flex",
          }}
        >
          The Receding User
        </div>

        <div
          style={{
            fontSize: 108,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            margin: 0,
            color: "#0F1419",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span style={{ display: "flex" }}>The user has</span>
          <span
            style={{
              display: "flex",
              fontStyle: "italic",
            }}
          >
            left the room.
          </span>
        </div>

        <div
          style={{
            fontSize: 32,
            fontStyle: "italic",
            color: "#C9302C",
            marginTop: 48,
            display: "flex",
          }}
        >
          An essay on AI interfaces.
        </div>

        <div
          style={{
            position: "absolute",
            right: 120,
            bottom: 80,
            fontFamily:
              "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            fontSize: 18,
            letterSpacing: "0.04em",
            color: "#5C5C5C",
            display: "flex",
          }}
        >
          by Jonny Dubowsky · 2026
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
