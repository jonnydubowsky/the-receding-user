"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { ProgressProvider } from "@/components/ProgressContext";
import { ProgressRail } from "@/components/ProgressRail";
import { Hero } from "@/components/sections/Hero";
import { Coda } from "@/components/sections/Coda";

type PlaceholderDef = {
  id: string;
  eyebrow: string;
  tone: "paper" | "paper-dim" | "night";
};

const PLACEHOLDERS: PlaceholderDef[] = [
  { id: "s01", eyebrow: "01 · The Arc", tone: "paper" },
  { id: "s02", eyebrow: "02 · The Break", tone: "night" },
  { id: "s03", eyebrow: "03 · What Actually Changed", tone: "paper" },
  { id: "s04", eyebrow: "04 · The Pattern", tone: "paper" },
  { id: "s05", eyebrow: "05 · The Precedents", tone: "paper" },
  { id: "s06", eyebrow: "06 · The Metaphor Family", tone: "paper" },
  { id: "s07", eyebrow: "07 · The Destination", tone: "paper-dim" },
  { id: "s09", eyebrow: "09 · References", tone: "paper" },
];

const RAIL_ITEMS = [
  { id: "s00", label: "00" },
  { id: "s01", label: "01" },
  { id: "s02", label: "02" },
  { id: "s03", label: "03" },
  { id: "s04", label: "04" },
  { id: "s05", label: "05" },
  { id: "s06", label: "06" },
  { id: "s07", label: "07" },
  { id: "s08", label: "08" },
  { id: "s09", label: "09" },
];

export default function Home() {
  return (
    <ProgressProvider>
      <ProgressRail items={RAIL_ITEMS} />
      <main>
        <Hero />
        {PLACEHOLDERS.slice(0, 7).map(({ id, eyebrow, tone }) => (
          <Section key={id} id={id} tone={tone}>
            <Eyebrow tone={tone === "night" ? "paper" : "ink"}>{eyebrow}</Eyebrow>
          </Section>
        ))}
        <Coda />
        {PLACEHOLDERS.slice(7).map(({ id, eyebrow, tone }) => (
          <Section key={id} id={id} tone={tone}>
            <Eyebrow tone={tone === "night" ? "paper" : "ink"}>{eyebrow}</Eyebrow>
          </Section>
        ))}
      </main>
    </ProgressProvider>
  );
}
