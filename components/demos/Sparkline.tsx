"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type SparklineProps = {
  active: boolean;
};

const W = 280;
const H = 80;
const N = 40;
const PAD = 4;
// Index in the sliding window where the alarm spike sits.
// We track the position by stamping each value with a "kind" flag.
type Sample = { v: number; spike: boolean };

// Plausible baseline process variable: low-amplitude wobble around 0.55,
// then a single high spike at one position.
function seed(): Sample[] {
  const out: Sample[] = [];
  for (let i = 0; i < N; i += 1) {
    const base = 0.5 + Math.sin(i * 0.4) * 0.08 + Math.cos(i * 0.17) * 0.05;
    out.push({ v: base, spike: false });
  }
  // place the spike at index 28 of the static frame.
  out[28] = { v: 0.95, spike: true };
  return out;
}

function nextValue(prev: number): number {
  const drift = (Math.random() - 0.5) * 0.06;
  const next = prev + drift;
  return Math.max(0.25, Math.min(0.75, next));
}

export function Sparkline({ active }: SparklineProps) {
  const reduce = useReducedMotion();
  const [samples, setSamples] = useState<Sample[]>(() => seed());
  const stepsSinceSpikeRef = useRef<number>(0);

  useEffect(() => {
    if (reduce || !active) return;

    const id = setInterval(() => {
      setSamples((prev) => {
        const last = prev[prev.length - 1]?.v ?? 0.5;
        stepsSinceSpikeRef.current += 1;
        // re-inject a spike every ~30 ticks so the alarm event recurs.
        const shouldSpike = stepsSinceSpikeRef.current >= 30;
        if (shouldSpike) stepsSinceSpikeRef.current = 0;
        const newSample: Sample = shouldSpike
          ? { v: 0.95, spike: true }
          : { v: nextValue(last), spike: false };
        return [...prev.slice(1), newSample];
      });
    }, 600);

    return () => clearInterval(id);
  }, [active, reduce]);

  const xFor = (i: number) => PAD + (i * (W - PAD * 2)) / (N - 1);
  const yFor = (v: number) => PAD + (1 - v) * (H - PAD * 2);

  // Normal polyline: skip the spike vertex so the alarm segment renders
  // separately in signal red.
  const normalPoints = samples
    .map((s, i) => `${xFor(i)},${yFor(s.v)}`)
    .join(" ");

  // Find the spike index in the current window, if any.
  const spikeIdx = samples.findIndex((s) => s.spike);
  const hasSpike = spikeIdx >= 0;

  return (
    <svg
      width={W}
      height={H}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="A small sparkline of a process variable with one alarm spike highlighted in red."
      style={{ display: "block" }}
    >
      <rect
        x={0}
        y={0}
        width={W}
        height={H}
        rx={2}
        fill="rgba(0,0,0,0.02)"
        stroke="var(--color-faint)"
        strokeWidth={1}
      />
      {/* Baseline rule */}
      <line
        x1={PAD}
        y1={H / 2}
        x2={W - PAD}
        y2={H / 2}
        stroke="var(--color-faint)"
        strokeWidth={1}
        strokeDasharray="2 3"
      />

      {/* Main trace */}
      <polyline
        points={normalPoints}
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Alarm segment: redraw the spike vertex and its two neighbors in red. */}
      {hasSpike && spikeIdx > 0 && spikeIdx < samples.length - 1 && (
        <>
          <polyline
            points={[
              `${xFor(spikeIdx - 1)},${yFor(samples[spikeIdx - 1].v)}`,
              `${xFor(spikeIdx)},${yFor(samples[spikeIdx].v)}`,
              `${xFor(spikeIdx + 1)},${yFor(samples[spikeIdx + 1].v)}`,
            ].join(" ")}
            fill="none"
            stroke="var(--color-signal)"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx={xFor(spikeIdx)}
            cy={yFor(samples[spikeIdx].v)}
            r={2}
            fill="var(--color-signal)"
          />
          {/* Chevron */}
          <polyline
            points={[
              `${xFor(spikeIdx) - 4},${yFor(samples[spikeIdx].v) - 6}`,
              `${xFor(spikeIdx)},${yFor(samples[spikeIdx].v) - 10}`,
              `${xFor(spikeIdx) + 4},${yFor(samples[spikeIdx].v) - 6}`,
            ].join(" ")}
            fill="none"
            stroke="var(--color-signal)"
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}
