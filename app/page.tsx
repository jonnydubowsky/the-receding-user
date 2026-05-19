"use client";

import dynamic from "next/dynamic";
import { ProgressProvider } from "@/components/ProgressContext";
import { ProgressRail } from "@/components/ProgressRail";
import { Hero } from "@/components/sections/Hero";
import { Arc } from "@/components/sections/Arc";
import { Break } from "@/components/sections/Break";
import { ThreeShifts } from "@/components/sections/ThreeShifts";
import { Pattern } from "@/components/sections/Pattern";
import { Precedents } from "@/components/sections/Precedents";
import { MetaphorFamily } from "@/components/sections/MetaphorFamily";
import { Coda } from "@/components/sections/Coda";
import { References } from "@/components/sections/References";

// §07's cockpit demo is the heaviest interior block (StateRegion, TimelineRegion,
// DeviationsRegion, InterveneButtons, LiveLog). Split it into its own chunk so
// the initial / payload doesn't carry it. ssr: true keeps the demo present in
// the static export so the page is fully readable without JS.
const Cockpit = dynamic(
  () => import("@/components/sections/Cockpit").then((m) => ({ default: m.Cockpit })),
  { ssr: true },
);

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

export default function Home() {
  return (
    <ProgressProvider>
      <ProgressRail items={RAIL_ITEMS} />
      <main>
        <Hero />
        <Arc />
        <Break />
        <ThreeShifts />
        <Pattern />
        <Precedents />
        <MetaphorFamily />
        <Cockpit />
        <Coda />
        <References />
      </main>
    </ProgressProvider>
  );
}
