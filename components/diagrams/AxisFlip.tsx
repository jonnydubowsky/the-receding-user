"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

// SVG canvas. Origin sits left-of-center so a horizontal axis can run to the
// right edge at rest, and the same axis line can rotate up into the vertical
// position without leaving the frame.
const SVG_W = 600;
const SVG_H = 400;
const ORIGIN_X = 160;
const ORIGIN_Y = 280;
const AXIS_LENGTH = 360;

type AxisFlipProps = {
  // The element whose scroll progress drives the flip. Typically a wrapper
  // inside the section.
  sectionRef: React.RefObject<HTMLDivElement | null>;
};

export function AxisFlip({ sectionRef }: AxisFlipProps) {
  const reduce = useReducedMotion();

  // Scroll-driven progress: 0 at section's top entering viewport, 1 at its
  // bottom leaving. We drive rotation, label crossfade, and the new marker
  // off the same MotionValue so scrubbing back and forth is symmetric.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Rotation runs from 0deg through -90deg across the middle band of the
  // section. The horizontal axis at 0 rotates counterclockwise to point up.
  // Outside the active band, hold the start/end states so it doesn't
  // continue rotating off-screen.
  const rotate = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 0, -90, -90]);

  // Spatial label is full at rest, fades out as the flip begins.
  const spatialOpacity = useTransform(
    scrollYProgress,
    [0, 0.35, 0.5],
    [1, 1, 0],
  );
  // Temporal label fades in as the flip completes.
  const temporalOpacity = useTransform(
    scrollYProgress,
    [0.5, 0.65, 1],
    [0, 1, 1],
  );
  // The new marker — the 30-minute episode — appears at the end of the flip.
  const episodeOpacity = useTransform(
    scrollYProgress,
    [0.6, 0.78, 1],
    [0, 1, 1],
  );

  if (reduce) {
    return <AxisFlipStatic />;
  }

  return (
    <div
      style={{
        width: "min(640px, 92vw)",
        margin: "0 auto",
      }}
    >
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        role="img"
        aria-label="A diagram in which a horizontal axis labelled spatial distance rotates ninety degrees to vertical and relabels itself temporal distance. The user-at-surface marker remains at the origin."
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", width: "100%" }}
      >
        <RotatingAxis
          rotate={rotate}
          spatialOpacity={spatialOpacity}
          temporalOpacity={temporalOpacity}
          episodeOpacity={episodeOpacity}
        />
        <OriginMarker />
      </svg>
    </div>
  );
}

type RotatingAxisProps = {
  rotate: MotionValue<number>;
  spatialOpacity: MotionValue<number>;
  temporalOpacity: MotionValue<number>;
  episodeOpacity: MotionValue<number>;
};

function RotatingAxis({
  rotate,
  spatialOpacity,
  temporalOpacity,
  episodeOpacity,
}: RotatingAxisProps) {
  // The whole <g> rotates around the origin. Label and marker groups have
  // their own counter-considerations: the labels live on the axis line, so
  // they rotate with it; we crossfade between spatial and temporal text but
  // keep both rendered at the axis's tip so the label position stays in
  // register with the axis itself.
  return (
    <motion.g
      style={{
        rotate,
        transformOrigin: `${ORIGIN_X}px ${ORIGIN_Y}px`,
        transformBox: "view-box",
      }}
    >
      {/* Axis line — 1px ink stroke for the engineering-drawing read. */}
      <line
        x1={ORIGIN_X}
        y1={ORIGIN_Y}
        x2={ORIGIN_X + AXIS_LENGTH}
        y2={ORIGIN_Y}
        stroke="var(--color-ink)"
        strokeWidth={1}
      />
      {/* Arrow head */}
      <polyline
        points={[
          `${ORIGIN_X + AXIS_LENGTH - 8},${ORIGIN_Y - 5}`,
          `${ORIGIN_X + AXIS_LENGTH},${ORIGIN_Y}`,
          `${ORIGIN_X + AXIS_LENGTH - 8},${ORIGIN_Y + 5}`,
        ].join(" ")}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth={1}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* The 30-minute episode marker. Anchored at the axis end so when the
          axis rotates to vertical, the marker rides up with it. Filled in
          signal red on paper. */}
      <motion.g style={{ opacity: episodeOpacity }}>
        <circle
          cx={ORIGIN_X + AXIS_LENGTH - 32}
          cy={ORIGIN_Y}
          r={4.5}
          fill="var(--color-signal)"
          stroke="var(--color-signal)"
          strokeWidth={1}
        />
        {/* Counter-rotated label so it reads upright after the flip. */}
        <g
          transform={`rotate(90 ${ORIGIN_X + AXIS_LENGTH - 32} ${ORIGIN_Y - 18})`}
        >
          <text
            x={ORIGIN_X + AXIS_LENGTH - 32}
            y={ORIGIN_Y - 18}
            fill="var(--color-muted)"
            fontSize="11"
            letterSpacing="1.8"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            30-MINUTE EPISODE
          </text>
        </g>
      </motion.g>

      {/* Spatial label — sits along the horizontal axis, centered. */}
      <motion.text
        x={ORIGIN_X + AXIS_LENGTH / 2}
        y={ORIGIN_Y + 28}
        fill="var(--color-muted)"
        fontSize="11"
        letterSpacing="2"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-mono)",
          opacity: spatialOpacity,
        }}
      >
        SPATIAL DISTANCE
      </motion.text>

      {/* Temporal label — sits at the same point along the axis. When the
          axis has rotated to vertical, this text needs to read upright, so
          we counter-rotate it 90° around its midpoint. */}
      <motion.g style={{ opacity: temporalOpacity }}>
        <g
          transform={`rotate(90 ${ORIGIN_X + AXIS_LENGTH / 2} ${ORIGIN_Y + 28})`}
        >
          <text
            x={ORIGIN_X + AXIS_LENGTH / 2}
            y={ORIGIN_Y + 28}
            fill="var(--color-muted)"
            fontSize="11"
            letterSpacing="2"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            TEMPORAL DISTANCE
          </text>
        </g>
      </motion.g>
    </motion.g>
  );
}

// The origin point — the user, at the surface. Does not rotate. The axis
// changes; the user does not. Filled ink dot with a faint ring on paper.
function OriginMarker() {
  return (
    <g>
      <circle
        cx={ORIGIN_X}
        cy={ORIGIN_Y}
        r={14}
        fill="none"
        stroke="var(--color-faint)"
        strokeWidth={1}
      />
      <circle
        cx={ORIGIN_X}
        cy={ORIGIN_Y}
        r={4}
        fill="var(--color-ink)"
      />
      <text
        x={ORIGIN_X - 22}
        y={ORIGIN_Y + 4}
        fill="var(--color-muted)"
        fontSize="11"
        letterSpacing="1.8"
        textAnchor="end"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        USER AT SURFACE
      </text>
    </g>
  );
}

// Reduced-motion fallback: two panels side-by-side, both axes visible at
// once. Captioned BEFORE / AFTER. No rotation, no crossfade.
function AxisFlipStatic() {
  // Each panel is its own small SVG. The label "USER AT SURFACE" hangs to
  // the left of the origin, so the origin sits well off the left edge of
  // the viewbox to give the label room.
  const panelW = 360;
  const panelH = 280;
  const oX = 150;
  const oY = 200;
  const len = 170;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        gap: "clamp(1rem, 3vw, 2rem)",
        alignItems: "start",
        width: "min(640px, 92vw)",
        margin: "0 auto",
      }}
    >
      <StaticPanel
        caption="BEFORE"
        panelW={panelW}
        panelH={panelH}
        ariaLabel="Before: a horizontal axis labelled spatial distance with the user marker at the origin."
      >
        {/* Horizontal axis */}
        <line
          x1={oX}
          y1={oY}
          x2={oX + len}
          y2={oY}
          stroke="var(--color-ink)"
          strokeWidth={1}
        />
        <polyline
          points={[
            `${oX + len - 8},${oY - 5}`,
            `${oX + len},${oY}`,
            `${oX + len - 8},${oY + 5}`,
          ].join(" ")}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={oX + len / 2}
          y={oY + 26}
          fill="var(--color-muted)"
          fontSize="11"
          letterSpacing="2"
          textAnchor="middle"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          SPATIAL DISTANCE
        </text>
        <StaticOrigin oX={oX} oY={oY} />
      </StaticPanel>

      <StaticPanel
        caption="AFTER"
        panelW={panelW}
        panelH={panelH}
        ariaLabel="After: the same axis rotated to vertical, relabelled temporal distance, with a thirty-minute episode marker far up the axis."
      >
        {/* Vertical axis */}
        <line
          x1={oX}
          y1={oY}
          x2={oX}
          y2={oY - len}
          stroke="var(--color-ink)"
          strokeWidth={1}
        />
        <polyline
          points={[
            `${oX - 5},${oY - len + 8}`,
            `${oX},${oY - len}`,
            `${oX + 5},${oY - len + 8}`,
          ].join(" ")}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth={1}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Episode marker */}
        <circle
          cx={oX}
          cy={oY - len + 32}
          r={4.5}
          fill="var(--color-signal)"
          stroke="var(--color-signal)"
          strokeWidth={1}
        />
        <text
          x={oX + 12}
          y={oY - len + 36}
          fill="var(--color-muted)"
          fontSize="11"
          letterSpacing="1.8"
          textAnchor="start"
          style={{ fontFamily: "var(--font-mono)" }}
        >
          30-MINUTE EPISODE
        </text>
        {/* Vertical label, rotated to read up the axis */}
        <g transform={`rotate(-90 ${oX + 28} ${oY - len / 2})`}>
          <text
            x={oX + 28}
            y={oY - len / 2}
            fill="var(--color-muted)"
            fontSize="11"
            letterSpacing="2"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            TEMPORAL DISTANCE
          </text>
        </g>
        <StaticOrigin oX={oX} oY={oY} />
      </StaticPanel>
    </div>
  );
}

type StaticPanelProps = {
  caption: string;
  panelW: number;
  panelH: number;
  ariaLabel: string;
  children: React.ReactNode;
};

function StaticPanel({
  caption,
  panelW,
  panelH,
  ariaLabel,
  children,
}: StaticPanelProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: "var(--color-muted)",
        }}
      >
        {caption}
      </span>
      <svg
        viewBox={`0 0 ${panelW} ${panelH}`}
        role="img"
        aria-label={ariaLabel}
        preserveAspectRatio="xMidYMid meet"
        style={{ display: "block", width: "100%" }}
      >
        {children}
      </svg>
    </div>
  );
}

function StaticOrigin({ oX, oY }: { oX: number; oY: number }) {
  return (
    <g>
      <circle
        cx={oX}
        cy={oY}
        r={12}
        fill="none"
        stroke="var(--color-faint)"
        strokeWidth={1}
      />
      <circle cx={oX} cy={oY} r={3.5} fill="var(--color-ink)" />
      <text
        x={oX - 18}
        y={oY + 4}
        fill="var(--color-muted)"
        fontSize="10"
        letterSpacing="1.6"
        textAnchor="end"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        USER AT SURFACE
      </text>
    </g>
  );
}
