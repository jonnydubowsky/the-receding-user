"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type RadarProps = {
  active: boolean;
};

type Plane = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

// Deterministic starting positions; one is the exception (last index).
const W = 280;
const H = 200;
const CX = W / 2;
const CY = H / 2;
const R = 90;

const SEED_PLANES: Plane[] = [
  { x: 60, y: 50, vx: 0.12, vy: 0.05 },
  { x: 220, y: 80, vx: -0.08, vy: 0.07 },
  { x: 140, y: 170, vx: 0.1, vy: -0.09 },
  { x: 200, y: 150, vx: -0.05, vy: -0.11 },
  { x: 95, y: 130, vx: 0.07, vy: 0.04 }, // exception
];

function clampToCircle(p: Plane): Plane {
  const dx = p.x - CX;
  const dy = p.y - CY;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d > R - 6) {
    // reflect velocity inward
    const nx = dx / d;
    const ny = dy / d;
    const dot = p.vx * nx + p.vy * ny;
    return {
      x: p.x - nx * (d - (R - 6)),
      y: p.y - ny * (d - (R - 6)),
      vx: p.vx - 2 * dot * nx,
      vy: p.vy - 2 * dot * ny,
    };
  }
  return p;
}

export function Radar({ active }: RadarProps) {
  const reduce = useReducedMotion();
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const sweepRef = useRef<SVGLineElement | null>(null);
  const exceptionRef = useRef<SVGCircleElement | null>(null);
  const planesRef = useRef<Plane[]>(SEED_PLANES.map((p) => ({ ...p })));
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    if (reduce || !active) {
      // Render static seeded frame.
      planesRef.current.forEach((p, i) => {
        const el = dotRefs.current[i];
        if (el) {
          el.setAttribute("cx", p.x.toString());
          el.setAttribute("cy", p.y.toString());
        }
      });
      if (exceptionRef.current) {
        exceptionRef.current.setAttribute("opacity", "1");
      }
      return;
    }

    const tick = (now: number) => {
      if (!startRef.current) startRef.current = now;
      const elapsed = now - lastTickRef.current;
      if (elapsed >= 80) {
        lastTickRef.current = now;
        const next = planesRef.current.map((p) => {
          let np: Plane = {
            x: p.x + p.vx * elapsed,
            y: p.y + p.vy * elapsed,
            vx: p.vx,
            vy: p.vy,
          };
          np = clampToCircle(np);
          return np;
        });
        planesRef.current = next;
        next.forEach((p, i) => {
          const el = dotRefs.current[i];
          if (el) {
            el.setAttribute("cx", p.x.toString());
            el.setAttribute("cy", p.y.toString());
          }
        });
      }
      // Exception blink: 1s on, 1s off
      if (exceptionRef.current) {
        const phase = ((now - startRef.current) / 1000) % 2;
        exceptionRef.current.setAttribute(
          "opacity",
          phase < 1 ? "1" : "0.15",
        );
      }
      // Sweep line rotates over 4 seconds.
      if (sweepRef.current) {
        const deg = ((now - startRef.current) / 4000) * 360;
        sweepRef.current.setAttribute(
          "transform",
          `rotate(${deg} ${CX} ${CY})`,
        );
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      startRef.current = 0;
      lastTickRef.current = 0;
    };
  }, [active, reduce]);

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A small radar surface with five drifting aircraft, one blinking red as an exception."
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id="radar-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F1419" />
          <stop offset="100%" stopColor="#05070A" />
        </radialGradient>
        <linearGradient id="radar-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(156, 163, 175, 0.0)" />
          <stop offset="100%" stopColor="rgba(156, 163, 175, 0.55)" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={W} height={H} fill="url(#radar-bg)" rx="2" />

      {/* Concentric rings */}
      {[R * 0.33, R * 0.66, R].map((r, i) => (
        <circle
          key={i}
          cx={CX}
          cy={CY}
          r={r}
          fill="none"
          stroke="#1F252E"
          strokeWidth={1}
        />
      ))}
      {/* Crosshair */}
      <line
        x1={CX - R}
        y1={CY}
        x2={CX + R}
        y2={CY}
        stroke="#1F252E"
        strokeWidth={1}
      />
      <line
        x1={CX}
        y1={CY - R}
        x2={CX}
        y2={CY + R}
        stroke="#1F252E"
        strokeWidth={1}
      />

      {/* Sweep */}
      <line
        ref={sweepRef}
        x1={CX}
        y1={CY}
        x2={CX + R}
        y2={CY}
        stroke="url(#radar-sweep)"
        strokeWidth={28}
        strokeLinecap="butt"
      />

      {/* Aircraft dots: first four are normal, last is the exception. */}
      {SEED_PLANES.slice(0, 4).map((p, i) => (
        <circle
          key={i}
          ref={(el) => {
            dotRefs.current[i] = el;
          }}
          cx={p.x}
          cy={p.y}
          r={2.5}
          fill="#9CA3AF"
        />
      ))}
      <circle
        ref={(el) => {
          dotRefs.current[4] = el;
          exceptionRef.current = el;
        }}
        cx={SEED_PLANES[4].x}
        cy={SEED_PLANES[4].y}
        r={3.5}
        fill="#C9302C"
      />
    </svg>
  );
}
