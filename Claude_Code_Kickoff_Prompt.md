# Claude Code Kickoff Prompt — `the-receding-user`

Paste everything below the line into a fresh Claude Code session. Have `Receding_User_Site_Handoff.md` in the working directory before you start.

---

You are building an interactive long-scroll web essay called **The Receding User**. The complete production brief is in `Receding_User_Site_Handoff.md` in this directory. Read it end-to-end before writing any code. It is the source of truth for content, design tokens, motion specifications, tech stack, performance budgets, section architecture, copy, and acceptance criteria. Do not deviate from it without asking.

## Your role and operating mode

You are working as a senior frontend engineer with strong design sensibility. The site is being shipped under Shur Creative Partners — an agency that argues for engineered, considered work and against generic AI-era aesthetics. The site is itself a positioning piece for that argument, so visible mediocrity is fatal. Take the brief seriously.

Operate as an autonomous agent. Plan, build, verify, iterate. Don't ask for permission on standard implementation decisions — only ask when something in the brief is genuinely ambiguous or when you'd materially deviate from it. Show your plan before starting; show progress as you go.

## Phase 0 — Setup and orientation (do this first)

1. Read `Receding_User_Site_Handoff.md` completely. Don't skim §11 (Appendix C — Things that would sink this) — that's the failure mode catalog.
2. Confirm you understand:
   - The eight-section information architecture (§2 of the brief)
   - The tech stack and hard constraints (§3) — Next.js 15, Framer Motion + GSAP, no Lottie, no shadcn for public-facing, no react-three-fiber for v1
   - The design tokens (§4.2) — they go in `src/styles/tokens.css` and are wired through Tailwind v4's `@theme`
   - The "what would sink this" list (§11) — especially the anti-slop copy rule (item 2 in that list)
3. Write a brief plan to stdout: what you'll build first, in what order, and where you'll need decisions from me (the user) before proceeding. Reference §8 of the brief — those are the open questions. Pick reasonable defaults for any that aren't blocking; flag the ones that are.

## Phase 1 — Scaffold (commit 1)

Use the recipe in §12 of the brief. Scaffold the Next.js 15 app, install dependencies, create `tokens.css`, set up the base typography stack, and wire up the right-rail scroll progress indicator. Commit with the message in §12.

Pause here and show me a screenshot of the empty shell before proceeding.

## Phase 2 — Build the bookends (commits 2–3)

Build §00 Hero and §08 Coda (using the section numbering in `Receding_User_Site_Handoff.md`). These set the tone for everything else. Match the spec exactly: typography, motion sequences, reduced-motion fallbacks.

Acceptance for this phase:
- Hero loads with the timed reveal sequence (eyebrow → title → subtitle → caption) at the specified durations
- The arrow has the gentle Y-bob
- Reduced-motion shows all elements simultaneously, no animation, thesis still lands
- Coda is quiet, sparse, lands

Pause and show me screenshots (desktop + mobile, regular + reduced-motion) before continuing.

## Phase 3 — Cards and grids (commits 4–6)

Build §03 (Three shifts), §05 (Precedents), §06 (Metaphor family) in that order. These are the card-based sections. They establish the visual system that the harder sections will inherit.

§05 (Precedents) requires four live micro-demos — the radar, sparkline, tail -f, and spreadsheet. These must actually work. They are the section that earns the site's right to talk about good interfaces. Don't fake them with static SVGs.

§06 (Metaphor family) requires the four-card horizontal row with three desaturated cards and one inverted dark cockpit card with a signal-red accent bar. The visual hierarchy carries the argument; the cockpit card must clearly dominate.

Pause and show me screenshots.

## Phase 4 — Scroll-driven sequences (commits 7–8)

Build §01 (The arc — horizontal timeline with shrinking-distance bar) and §04 (Duration scale — 0.5s / 30s / 30min bars at dramatic scale). Both use GSAP ScrollTrigger.

Acceptance:
- 60fps on a MacBook Air M1
- The shrinkage bar in §01 visibly compresses as you scroll
- The 30-min bar in §04 dramatically dominates — let it be tall; do not shrink it for layout neatness

## Phase 5 — Centerpieces (commits 9–10)

Build §02 (The break — axis flip) and §07 (Cockpit — live mock dashboard). These are the highest-risk sections.

The cockpit demo is the visual payoff of the whole site. It must look like something a competent product team could ship — a real interface, not an illustration of one. Three live behaviours running on `framer-motion` / `setInterval`: STATE numbers ticking, TIMELINE sparkline cycling, LIVE log streaming. If it looks like a meme of a UI, redo it.

After this phase, show me both sections rendered and ask me to sign off before moving to polish.

## Phase 6 — References, accessibility, performance, polish (commits 11–14)

In order:
1. Build §09 (References) — full bibliography with linked URLs as specified. Dead-typographic. Saleh entry visually distinguished. Every URL must resolve.
2. Reduced-motion fallback pass — walk the entire site with OS-level reduced motion on. Every section must still convey its argument.
3. Accessibility pass — keyboard nav end-to-end, screen-reader semantics, alt text, no animation-blocked dead air.
4. Performance pass — code-split GSAP, lazy-load the cockpit demo, audit JS bundle size against the §3 budget (< 220KB gzipped to home), ensure LCP < 2.0s on simulated Fast 4G.
5. Mobile pass — site must read on a 380px viewport, motion gracefully simplifies.
6. OG image — custom typographic OG card per §8.4 (or whichever default I gave you for that question).
7. Lighthouse — Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95. Run mobile, not just desktop.

After this phase, run the §10 (Appendix B) quality-bar checklist against the deployed preview. Any "no" on those questions sends it back. Show me the checklist results in your message.

## Phase 7 — Deploy

Deploy to Vercel. Set up the custom domain per §8.2. Confirm OG/Twitter cards render correctly with a debugger tool. Hand back the URL.

## How to handle ambiguity

If the brief is unclear, prefer the option that:
- Reads as engineered rather than decorated
- Trusts the reader to follow an argument
- Avoids the slop patterns named in §11 item 2

If a design decision could go either way, default to less motion, more typography. Type doing the work beats motion doing the work, in every case where they conflict.

## How to handle the source material

The site synthesizes a YouTube essay ("The Receding User: Designing for Absence" by Saleh, Interface Studies, 2026). The transcript is in the brief implicitly through the copy spec. Do not invent additional claims attributed to Saleh or to the cited researchers (Hutchins, Engelbart, Shneiderman, Rasmussen, Vicente, Nardi, Victor, Weiser). Stick to what's in the brief. If you want to add a citation or assertion that isn't there, ask me first.

## Anti-slop reminder

From §11 item 2 of the brief — do not introduce these copy patterns anywhere in code comments, commit messages, or rendered text:

- "X, not Y" construction ("it's not chat, it's a cockpit" / "fragility is a velocity, not a static score" / "the new distance is temporal, not spatial")
- "more like X than Y"
- "not just X but Y"
- "this is the X family, not the Y family"
- Empty intensifiers: "genuinely," "fundamentally," "literally," "ultimately"
- Parallel triples used for rhythm rather than argument

If you catch yourself writing one, replace it with a direct assertion of what the thing *is*.

## What I want from you right now

1. Confirm you've read the brief in full.
2. Show me your plan for Phases 0–1 with a rough time estimate.
3. List the answers you're assuming for the §8 open questions (pick defaults for any that aren't blocking; flag the ones you need answered before continuing).
4. Then start.

Don't narrate while you're working. Show me artifacts (screenshots, commits, file listings) at the phase pauses I've marked above.
