"use client";

import { Section } from "@/components/Section";
import { Eyebrow } from "@/components/Eyebrow";
import { ProgressProvider } from "@/components/ProgressContext";
import { ProgressRail } from "@/components/ProgressRail";

type SectionDef = {
  id: string;
  label: string;
  eyebrow: string;
  tone: "paper" | "paper-dim" | "night";
};

const SECTIONS: SectionDef[] = [
  { id: "s00", label: "00", eyebrow: "The Receding User", tone: "night" },
  { id: "s01", label: "01", eyebrow: "01 · The Arc", tone: "paper" },
  { id: "s02", label: "02", eyebrow: "02 · The Break", tone: "night" },
  { id: "s03", label: "03", eyebrow: "03 · What Actually Changed", tone: "paper" },
  { id: "s04", label: "04", eyebrow: "04 · The Pattern", tone: "paper" },
  { id: "s05", label: "05", eyebrow: "05 · The Precedents", tone: "paper" },
  { id: "s06", label: "06", eyebrow: "06 · The Metaphor Family", tone: "paper" },
  { id: "s07", label: "07", eyebrow: "07 · The Destination", tone: "paper-dim" },
  { id: "s08", label: "08", eyebrow: "08 · Coda", tone: "night" },
  { id: "s09", label: "09", eyebrow: "09 · References", tone: "paper" },
];

export default function Home() {
  return (
    <ProgressProvider>
      <ProgressRail items={SECTIONS.map(({ id, label }) => ({ id, label }))} />
      <main>
        {SECTIONS.map(({ id, eyebrow, tone }) => (
          <Section key={id} id={id} tone={tone}>
            <Eyebrow tone={tone === "night" ? "paper" : "ink"}>{eyebrow}</Eyebrow>
          </Section>
        ))}
      </main>
    </ProgressProvider>
  );
}
