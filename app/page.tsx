"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { ProgressProvider } from "@/components/ProgressContext";
import { ProgressRail } from "@/components/ProgressRail";
import { Hero } from "@/components/sections/Hero";
import { ThreeShifts } from "@/components/sections/ThreeShifts";
import { Coda } from "@/components/sections/Coda";
import { References } from "@/components/sections/References";

type PlaceholderDef = {
  id: string;
  eyebrow: string;
  tone: "paper" | "paper-dim" | "night";
};

const PLACEHOLDERS: PlaceholderDef[] = [
  { id: "s01", eyebrow: "01 · The Arc", tone: "paper" },
  { id: "s02", eyebrow: "02 · The Break", tone: "night" },
  { id: "s04", eyebrow: "04 · The Pattern", tone: "paper" },
  { id: "s05", eyebrow: "05 · The Precedents", tone: "paper" },
  { id: "s06", eyebrow: "06 · The Metaphor Family", tone: "paper" },
  { id: "s07", eyebrow: "07 · The Destination", tone: "paper-dim" },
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
  { id: "references", label: "09" },
];

function Placeholder({ id, eyebrow, tone }: PlaceholderDef) {
  return (
    <Section id={id} tone={tone}>
      <Eyebrow tone={tone === "night" ? "paper" : "ink"}>{eyebrow}</Eyebrow>
    </Section>
  );
}

export default function Home() {
  return (
    <ProgressProvider>
      <ProgressRail items={RAIL_ITEMS} />
      <main>
        <Hero />
        <Placeholder {...PLACEHOLDERS[0]} />
        <Placeholder {...PLACEHOLDERS[1]} />
        <ThreeShifts />
        <Placeholder {...PLACEHOLDERS[2]} />
        <Placeholder {...PLACEHOLDERS[3]} />
        <Placeholder {...PLACEHOLDERS[4]} />
        <Placeholder {...PLACEHOLDERS[5]} />
        <Coda />
        <References />
      </main>
    </ProgressProvider>
  );
}
