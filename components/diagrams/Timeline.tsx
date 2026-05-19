"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Tick = {
  year: string;
  label: string;
  // Relative x position (0 -> 1) along the timeline.
  x: number;
};

const TICKS: Tick[] = [
  { year: "1963", label: "Sketchpad", x: 0.0 },
  { year: "1968", label: "NLS", x: 0.12 },
  { year: "1984", label: "Mac", x: 0.4 },
  { year: "1990", label: "Photoshop", x: 0.55 },
  { year: "2010", label: "Multiplayer Web", x: 0.82 },
  { year: "2022", label: "Figma", x: 1.0 },
];

// Bar starts at 80% of timeline width at 1963 and compresses to 5% at 2022.
const BAR_START_PCT = 0.8;
const BAR_END_PCT = 0.05;

// Layout in SVG user units. The SVG is drawn at 1100x320 and scaled to fit.
const SVG_W = 1100;
const SVG_H = 320;
const PAD_X = 60;
const TIMELINE_Y = 150;
const TIMELINE_LEFT = PAD_X;
const TIMELINE_RIGHT = SVG_W - PAD_X;
const TIMELINE_WIDTH = TIMELINE_RIGHT - TIMELINE_LEFT;
const BAR_Y = 210;
const BAR_HEIGHT = 22;

function tickX(t: Tick): number {
  return TIMELINE_LEFT + t.x * TIMELINE_WIDTH;
}

export function Timeline() {
  const reduce = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pinTargetRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<SVGRectElement | null>(null);
  const tickRefs = useRef<Array<SVGGElement | null>>([]);

  useEffect(() => {
    if (reduce) return;
    if (typeof window === "undefined") return;

    const wrapper = wrapperRef.current;
    const pin = pinTargetRef.current;
    const stage = stageRef.current;
    const bar = barRef.current;
    const ticks = tickRefs.current;
    if (!wrapper || !pin || !stage || !bar) return;

    let killed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      if (killed) return;
      const gsap = gsapMod.gsap;
      const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Initial states.
      gsap.set(bar, {
        scaleX: BAR_START_PCT,
        transformOrigin: "left center",
      });
      ticks.forEach((g, i) => {
        if (!g) return;
        gsap.set(g, { opacity: i === 0 ? 1 : 0, y: 4 });
      });

      const trigger = ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: "+=2200",
        pin: pin,
        scrub: 0.5,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          // Sequential tick fade-in thresholds spread across the scrub.
          // First tick is visible from the start; remaining five fade in
          // at the brief's progress markers.
          const thresholds = [0, 0.05, 0.22, 0.4, 0.65, 0.92];
          ticks.forEach((g, i) => {
            if (!g) return;
            const t = thresholds[i];
            // Window of ~6% scroll progress for each fade-in.
            const ratio = Math.max(0, Math.min(1, (p - t) / 0.06));
            gsap.set(g, {
              opacity: ratio,
              y: 4 - 4 * ratio,
            });
          });
          // Bar compression: linear from start% to end% with scroll.
          const eased = p;
          const value = BAR_START_PCT + (BAR_END_PCT - BAR_START_PCT) * eased;
          gsap.set(bar, { scaleX: value });
        },
      });

      cleanup = () => {
        trigger.kill();
        gsap.set(bar, { clearProps: "all" });
        ticks.forEach((g) => {
          if (g) gsap.set(g, { clearProps: "all" });
        });
      };
    })();

    return () => {
      killed = true;
      cleanup?.();
    };
  }, [reduce]);

  // Reduced-motion: render the static end-state inline at normal height.
  if (reduce) {
    return (
      <div ref={wrapperRef} style={wrapperStyle} data-timeline-wrapper="static">
        <div ref={pinTargetRef} style={staticStageStyle}>
          <TimelineSVG
            tickRefs={tickRefs}
            barRef={barRef}
            staticEnd
          />
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapperRef} style={wrapperStyle} data-timeline-wrapper="pinned">
      <div ref={pinTargetRef} style={pinnedStageStyle}>
        <div ref={stageRef} style={innerStageStyle}>
          <TimelineSVG tickRefs={tickRefs} barRef={barRef} staticEnd={false} />
        </div>
      </div>
    </div>
  );
}

type TimelineSVGProps = {
  tickRefs: React.MutableRefObject<Array<SVGGElement | null>>;
  barRef: React.MutableRefObject<SVGRectElement | null>;
  staticEnd: boolean;
};

function TimelineSVG({ tickRefs, barRef, staticEnd }: TimelineSVGProps) {
  return (
    <svg
      viewBox={`0 0 ${SVG_W} ${SVG_H}`}
      role="img"
      aria-label="Timeline 1963 to 2022. A horizontal bar labelled distance between intent and consequence compresses from roughly eighty percent of timeline width to five percent across the six decades."
      preserveAspectRatio="xMidYMid meet"
      style={{
        display: "block",
        width: "100%",
        maxWidth: SVG_W,
        margin: "0 auto",
        fontFamily: "var(--font-mono)",
      }}
    >
      {/* Eyebrow caption above the bar */}
      <text
        x={TIMELINE_LEFT}
        y={BAR_Y - 14}
        fill="var(--color-muted)"
        fontSize="11"
        letterSpacing="2"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        DISTANCE BETWEEN INTENT AND CONSEQUENCE
      </text>

      {/* Horizontal timeline axis */}
      <line
        x1={TIMELINE_LEFT}
        x2={TIMELINE_RIGHT}
        y1={TIMELINE_Y}
        y2={TIMELINE_Y}
        stroke="var(--color-faint)"
        strokeWidth={1}
      />

      {/* The compressing bar */}
      <g>
        <rect
          ref={barRef}
          x={TIMELINE_LEFT}
          y={BAR_Y}
          width={TIMELINE_WIDTH}
          height={BAR_HEIGHT}
          fill="var(--color-ink)"
          style={{
            transformOrigin: `${TIMELINE_LEFT}px ${BAR_Y + BAR_HEIGHT / 2}px`,
            transformBox: "view-box",
            transform: staticEnd
              ? `scaleX(${BAR_END_PCT})`
              : `scaleX(${BAR_START_PCT})`,
          }}
        />
      </g>

      {/* Ticks + labels */}
      {TICKS.map((t, i) => {
        const x = tickX(t);
        const labelOffset = i === 0 ? 0 : i === TICKS.length - 1 ? 0 : 0;
        return (
          <g
            key={t.year}
            ref={(el) => {
              tickRefs.current[i] = el;
            }}
            style={{
              opacity: staticEnd ? 1 : i === 0 ? 1 : undefined,
            }}
          >
            <line
              x1={x}
              x2={x}
              y1={TIMELINE_Y - 8}
              y2={TIMELINE_Y + 8}
              stroke="var(--color-ink)"
              strokeWidth={1}
            />
            {/* Year below tick */}
            <text
              x={x + labelOffset}
              y={TIMELINE_Y + 28}
              fill="var(--color-ink)"
              fontSize="13"
              textAnchor={
                i === 0 ? "start" : i === TICKS.length - 1 ? "end" : "middle"
              }
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {t.year}
            </text>
            {/* System label above tick */}
            <text
              x={x + labelOffset}
              y={TIMELINE_Y - 22}
              fill="var(--color-muted)"
              fontSize="11"
              letterSpacing="1.6"
              textAnchor={
                i === 0 ? "start" : i === TICKS.length - 1 ? "end" : "middle"
              }
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {t.label.toUpperCase()}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

const wrapperStyle: React.CSSProperties = {
  // Bleed wider than the 720px reading column on roomy screens. The
  // max(0px, …) on the bleed margins keeps the wrapper from spilling past
  // the section gutter on narrow viewports.
  width: "min(1100px, 100%)",
  maxWidth: "100%",
  marginLeft: "max(0px, calc((100% - min(1100px, 96vw)) / 2))",
  marginRight: "max(0px, calc((100% - min(1100px, 96vw)) / 2))",
};

const pinnedStageStyle: React.CSSProperties = {
  // Pin target — fills the viewport while pinned.
  width: "100%",
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const innerStageStyle: React.CSSProperties = {
  width: "100%",
};

const staticStageStyle: React.CSSProperties = {
  width: "100%",
  padding: "2rem 0",
};
