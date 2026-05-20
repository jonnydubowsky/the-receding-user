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
  trail: { x: number; y: number }[];
  isException: boolean;
};

const W = 280;
const H = 200;
const CX = W / 2;
const CY = H / 2;
const R = 90;
const RESPAWN_R = R + 6;
const TRAIL_LEN = 14;
const TRAIL_GAP_MS = 220;

function makePlane(isException: boolean): Plane {
  if (isException) {
    return {
      x: CX + 22,
      y: CY - 14,
      vx: 0.004,
      vy: 0.002,
      trail: [],
      isException: true,
    };
  }
  const angle = Math.random() * Math.PI * 2;
  const startR = R - 4;
  const x = CX + Math.cos(angle) * startR;
  const y = CY + Math.sin(angle) * startR;
  const inward = Math.atan2(CY - y, CX - x);
  const drift = (Math.random() - 0.5) * 0.9;
  const heading = inward + drift;
  const speed = 0.008 + Math.random() * 0.014;
  return {
    x,
    y,
    vx: Math.cos(heading) * speed,
    vy: Math.sin(heading) * speed,
    trail: [],
    isException: false,
  };
}

function seedPlanes(): Plane[] {
  return [
    {
      x: CX - 70,
      y: CY - 40,
      vx: 0.012,
      vy: 0.006,
      trail: [],
      isException: false,
    },
    {
      x: CX + 55,
      y: CY + 28,
      vx: -0.009,
      vy: -0.004,
      trail: [],
      isException: false,
    },
    {
      x: CX - 10,
      y: CY + 60,
      vx: 0.006,
      vy: -0.011,
      trail: [],
      isException: false,
    },
    {
      x: CX + 35,
      y: CY - 55,
      vx: -0.007,
      vy: 0.013,
      trail: [],
      isException: false,
    },
    {
      x: CX + 22,
      y: CY - 14,
      vx: 0.004,
      vy: 0.002,
      trail: [],
      isException: true,
    },
  ];
}

export function Radar({ active }: RadarProps) {
  const reduce = useReducedMotion();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const planesGroupRef = useRef<SVGGElement | null>(null);
  const sweepRef = useRef<SVGGElement | null>(null);
  const exceptionDotRef = useRef<SVGCircleElement | null>(null);
  const planesRef = useRef<Plane[]>(seedPlanes());
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef<number>(0);
  const lastTrailRef = useRef<number>(0);
  const startRef = useRef<number>(0);

  useEffect(() => {
    const planesGroup = planesGroupRef.current;
    if (!planesGroup) return;

    const renderPlane = (p: Plane, i: number): string => {
      const fill = p.isException ? "#C9302C" : "#9CA3AF";
      const radius = p.isException ? 3.2 : 2.4;
      const trailPath = p.trail
        .map((pt, idx) => {
          const opacity = (idx / Math.max(p.trail.length, 1)) * 0.35;
          return `<circle cx="${pt.x.toFixed(2)}" cy="${pt.y.toFixed(2)}" r="0.9" fill="${fill}" opacity="${opacity.toFixed(3)}" />`;
        })
        .join("");
      const heading = (Math.atan2(p.vy, p.vx) * 180) / Math.PI;
      const tail = p.isException
        ? ""
        : `<line x1="0" y1="0" x2="${(-radius * 3.5).toFixed(2)}" y2="0" stroke="${fill}" stroke-width="0.6" opacity="0.35" />`;
      return `<g class="plane" data-i="${i}" transform="translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})">${trailPath}<g transform="rotate(${heading.toFixed(1)})">${tail}<circle cx="0" cy="0" r="${radius}" fill="${fill}" /></g></g>`;
    };

    const paint = () => {
      planesGroup.innerHTML = planesRef.current.map(renderPlane).join("");
      const exceptionEl = planesGroup.querySelector(
        '[data-i="4"] circle:last-of-type',
      ) as SVGCircleElement | null;
      exceptionDotRef.current = exceptionEl;
    };

    if (reduce || !active) {
      paint();
      if (exceptionDotRef.current) {
        exceptionDotRef.current.setAttribute("opacity", "1");
      }
      return;
    }

    const tick = (now: number) => {
      if (!startRef.current) startRef.current = now;
      const dt = lastTickRef.current ? now - lastTickRef.current : 16;
      lastTickRef.current = now;

      planesRef.current = planesRef.current.map((p, i) => {
        if (p.isException) {
          let nx = p.x + p.vx * dt;
          let ny = p.y + p.vy * dt;
          const dx = nx - CX;
          const dy = ny - CY;
          const d = Math.sqrt(dx * dx + dy * dy);
          let vx = p.vx;
          let vy = p.vy;
          if (d > 38) {
            const heading = Math.atan2(CY - ny, CX - nx);
            const speed = 0.005;
            vx = Math.cos(heading) * speed;
            vy = Math.sin(heading) * speed;
            nx = p.x;
            ny = p.y;
          }
          return { ...p, x: nx, y: ny, vx, vy };
        }
        const nx = p.x + p.vx * dt;
        const ny = p.y + p.vy * dt;
        const dx = nx - CX;
        const dy = ny - CY;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > RESPAWN_R) {
          return makePlane(false);
        }
        return { ...p, x: nx, y: ny };
      });

      if (now - lastTrailRef.current >= TRAIL_GAP_MS) {
        lastTrailRef.current = now;
        planesRef.current = planesRef.current.map((p) => {
          if (p.isException) return p;
          const trail = [...p.trail, { x: p.x, y: p.y }];
          if (trail.length > TRAIL_LEN) trail.shift();
          return { ...p, trail };
        });
      }

      paint();

      if (exceptionDotRef.current) {
        const phase = ((now - startRef.current) / 1000) % 2.4;
        const opacity = phase < 1.2 ? 1 : 0.12;
        exceptionDotRef.current.setAttribute("opacity", opacity.toFixed(2));
      }

      const sweep = sweepRef.current;
      if (sweep) {
        const deg = ((now - startRef.current) / 8000) * 360;
        sweep.setAttribute("transform", `rotate(${deg} ${CX} ${CY})`);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      startRef.current = 0;
      lastTickRef.current = 0;
      lastTrailRef.current = 0;
    };
  }, [active, reduce]);

  return (
    <svg
      ref={svgRef}
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A small air-traffic-control radar. Four aircraft track gently across the scope while a fifth blinks red as an exception."
      style={{ display: "block" }}
    >
      <defs>
        <radialGradient id="radar-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0F1419" />
          <stop offset="100%" stopColor="#05070A" />
        </radialGradient>
        <linearGradient id="radar-sweep" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(156, 163, 175, 0.0)" />
          <stop offset="100%" stopColor="rgba(156, 163, 175, 0.32)" />
        </linearGradient>
        <clipPath id="radar-clip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      <rect x="0" y="0" width={W} height={H} fill="url(#radar-bg)" rx="2" />

      <g clipPath="url(#radar-clip)">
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

        <g ref={sweepRef}>
          <line
            x1={CX}
            y1={CY}
            x2={CX + R}
            y2={CY}
            stroke="url(#radar-sweep)"
            strokeWidth={18}
            strokeLinecap="butt"
          />
        </g>

        <g ref={planesGroupRef} />
      </g>
    </svg>
  );
}
