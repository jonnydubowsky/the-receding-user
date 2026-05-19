# Project Handoff — `the-receding-user`
## An interactive web essay on the future of AI interfaces

**Owner:** Jonny / Shur Creative Partners
**Source material:** "The Receding User: Designing for Absence" — Interface Studies, Saleh, 2026
**Watch:** https://youtu.be/C0aCBq8SlYI
**Estimated build time:** 2–4 days for v1, 1–2 weeks for polish pass

---

## 0 · How to read this brief

This document is the complete production brief for a Claude Code session. Read it end-to-end before starting. If anything is unclear, ask before building. The order of sections matters:

1. **The "why"** — strategic context. Don't skip; design decisions later depend on it.
2. **The "what"** — content architecture and copy deck.
3. **The "how"** — tech stack, design system, motion specifications.
4. **The build plan** — section-by-section implementation order with acceptance criteria.
5. **Reference appendices** — design tokens, copy variants, fallbacks.

**Critical constraint:** This is a *positioning piece* for Shur Creative Partners and ShurIQ. It is also itself an argument that interface design matters. **The website must therefore be an exemplar of the thesis it's presenting.** A boring website here is a self-refuting deliverable. Every motion choice should defend itself against the question "why is this not a chat?"

---

## 1 · Strategic context (why this site exists)

### 1.1 The thesis we're publishing

For 60 years, interface design has been a sustained program to shrink the distance between user intent and visible consequence. Direct manipulation ([Sutherland 1963](https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6), [Engelbart 1968](https://www.dougengelbart.org/content/view/374/), formalized by [Shneiderman 1983](https://ieeexplore.ieee.org/document/1654471)) made co-presence the implicit doctrine of consumer computing: user and work in the same moment, on the same surface, at the same scale of attention.

Agentic AI systems have quietly reopened that distance — on a new axis. The distance now runs through **time**. The user is still at the surface but no longer present in the moment of action. The dominant interface response — review/confirm/undo — works at paragraph scale and breaks at episode scale.

The receding user is the working name for the position these new interfaces are designing for. The destination is **cockpit-shaped** — and the design discipline already exists, in air traffic control, SCADA, the Unix tradition, and spreadsheets.

A note on why "cockpit" specifically. The metaphor sits in a family — NASA Mission Control, nuclear control rooms, the bridge of a sci-fi starship. The cockpit is the strongest of them because the pilot and the plane are co-located in a system that's moving. A nuclear control room manages immense complexity, but the room itself is stationary; the rate-of-change problem is small. NASA Ground Control tracks a moving system from a fixed station with built-in latency. The starship bridge is the cultural ideal: a crew reading state, trajectory, and exception from a shared persistent surface. Agentic systems have the same shape as flight: state changing continuously, operator partially absent, interface owing **velocity and trajectory** alongside data. The site should make this explicit — it's the part of the argument that lands fastest with brand and product audiences.

### 1.2 Who this is for

Three audiences, in priority order:

1. **Fortune 500 brand and product leaders** evaluating ShurIQ and Totem Protocol. They need a vocabulary upgrade — to see that "AI product" isn't synonymous with "chatbot," and that we operate from a more developed design lineage than agencies pitching them prompt libraries.
2. **Sophisticated designers and product people** who already know parts of this lineage (Bret Victor, Engelbart, Mark Weiser). They should leave thinking "this is the agency that gets it."
3. **Internal SCP team and collaborators** — Limore, David, Itaal, Long, the interns. The site is also a teaching artifact and a recruiting signal.

### 1.3 What success looks like

- A senior product leader at a Fortune 500 spends >4 minutes on the page, scrolls to completion, and emails a colleague with the link.
- The phrase "build the cockpit" becomes a sticky reference point in pitches.
- The site reads as confidently authored — neither academic, nor breezy "thought leadership."
- Press / Twitter / LinkedIn discovers it and the site becomes part of the conversation about agentic UX.

### 1.4 What this is not

- Not a video transcript. The source video is the seed; the site argues from it but stands alone.
- Not a sales page. No "Book a demo" CTA above the fold. The pitch lands implicitly through the quality of the artifact itself.
- Not a generic scroll-tell. Every motion sequence should pay off the argument; if a flourish doesn't add cognitive value, cut it.

---

## 2 · Information architecture

The site is a **single long-scroll essay**, ten sections, each ending in a clear visual rest before the next. No traditional navigation; a thin progress indicator on the right.

```
┌─────────────────────────────────────────────────────────────┐
│  00  Hero                — the receding user (the question) │
│  01  The arc             — 60 years of shrinking distance   │
│  02  The break           — what changed in Nov 2022         │
│  03  The three shifts    — input, output, duration          │
│  04  The pattern         — why review/confirm/undo breaks   │
│  05  The precedents      — ATC, SCADA, Unix, Spreadsheets   │
│  06  The metaphor family — why cockpit specifically         │
│  07  The cockpit         — what comes next                  │
│  08  Coda / SCP          — who built this site, and why     │
│  09  References          — full source list, linked         │
└─────────────────────────────────────────────────────────────┘
```

Each section has a **canonical interaction** — a single primary motion or interactive element that does most of the explanatory work, supported by typography. Don't pile multiple animations into one section.

| § | Section | Canonical interaction |
|---|---|---|
| 00 | Hero | Cursor / hand recedes from screen |
| 01 | The arc | Horizontal timeline (1963 → 2022) with cumulative shrinkage |
| 02 | The break | A literal axis flip — spatial → temporal |
| 03 | The three shifts | Three diagrammatic blocks revealed in sequence |
| 04 | The pattern | Duration scale showing 0.5s → 30s → 30min visually |
| 05 | The precedents | Four card flip-reveal — ATC, SCADA, Unix, Spreadsheets |
| 06 | The metaphor family | Four metaphor cards, cockpit highlighted; rate-of-change framing |
| 07 | The cockpit | Working mock of a cockpit dashboard (the payoff) |
| 08 | Coda | Quiet closing — credits, share, link to ShurIQ |
| 09 | References | Typographic source list, every citation in the essay linked |

---

## 3 · Tech stack (mandatory)

```
Framework      Next.js 15 (App Router)
Language       TypeScript (strict)
Styling        Tailwind CSS 4 + CSS variables for design tokens
Animation      Framer Motion (primary) + GSAP for ScrollTrigger sequences
Type           next/font with self-hosted weights
3D / Canvas    None for v1. WebGL only if a section genuinely requires it.
Build          Vercel (existing SCP / Jonny account)
Analytics      Vercel Analytics + Plausible (no GA, no third-party trackers)
Repo           github.com/shur-creative/the-receding-user (or under sense-collective org)
```

**Hard constraints:**

- **No Lottie files.** Hand-authored Framer Motion only. Lottie reads as agency-template work; we're arguing against that aesthetic.
- **No `react-three-fiber` for v1.** If a section "needs" 3D, it doesn't — we're being lazy. Reach for SVG and CSS first.
- **No shadcn/ui** for the public-facing site. Custom components. (shadcn fine for any internal admin/preview tooling.)
- **No icon libraries beyond Lucide for utility icons.** Section-specific iconography is custom SVG.
- **No cookie banner** — site sets no cookies. EU users get the same experience.
- **No "skip to content" — but DO ensure full keyboard nav and screen-reader semantics.**

**Performance budget:**

- LCP < 2.0s on Fast 4G, simulated mid-range mobile.
- Total JS shipped to the home route < 220KB gzipped.
- All animations 60fps on a MacBook Air M1; degrade gracefully (no jank) on a 2019 mid-tier laptop.
- Honor `prefers-reduced-motion` — every motion sequence MUST have a static fallback that still tells the story.

---

## 4 · Design system

### 4.1 The aesthetic position

We are NOT building:
- A "premium agency site" with parallax product shots
- A "thought leadership blog" with a sticky author bio and reading-time estimate
- A Vercel-template-looking landing page with a gradient hero and feature cards

We ARE building, in spirit:
- Something closer to **Stripe's old Increment magazine essays**, or **Pudding.cool's data essays**, or **Bret Victor's worrydream.com** — but with our own visual signature.
- A piece that signals: this team reads, this team thinks, this team can ship.

The reference mood: **engineered, not decorated**. Closer to a technical journal than to an agency portfolio. Confident whitespace. Type doing most of the work.

### 4.2 Design tokens

Drop these into `src/styles/tokens.css` as CSS custom properties. Tailwind v4 will pick them up via `@theme`.

```css
:root {
  /* Surfaces */
  --color-paper: #F4F1EC;          /* warm off-white; primary background */
  --color-ink: #0F1419;            /* near-black; primary text */
  --color-rule: #1F1F23;           /* dark hairlines on light bg */
  --color-faint: #D8D2C7;          /* warm rule on light bg */
  --color-muted: #6B6B6B;          /* secondary text */
  --color-muted-on-dark: #9CA3AF;
  --color-paper-dim: #ECE7DE;      /* slight depression / card bg */

  /* Signal */
  --color-signal: #C9302C;         /* red — used SPARINGLY for emphasis */
  --color-signal-dim: #8A2723;     /* hover / pressed */

  /* Dark sections (hero, cockpit) */
  --color-night: #0A0D12;          /* deeper than ink — for full-bleed dark */
  --color-night-rule: #1F252E;

  /* Typography */
  --font-serif: "GT Sectra", "Tiempos Text", Georgia, serif;
  --font-sans: "Inter", "Söhne", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", "Berkeley Mono", ui-monospace, monospace;

  /* Type scale (modular, 1.25 ratio anchored at 16px) */
  --text-xs: 0.75rem;     /* 12 — eyebrows, captions */
  --text-sm: 0.875rem;    /* 14 — small ui */
  --text-base: 1rem;      /* 16 — body */
  --text-lg: 1.25rem;     /* 20 — pull text */
  --text-xl: 1.5rem;      /* 24 */
  --text-2xl: 2rem;       /* 32 — section subtitles */
  --text-3xl: 2.75rem;    /* 44 — section titles */
  --text-4xl: 4rem;       /* 64 — hero secondary */
  --text-5xl: 6rem;       /* 96 — hero primary */

  /* Spacing — vertical rhythm */
  --space-section: clamp(6rem, 12vw, 12rem);  /* between sections */
  --space-block: clamp(2rem, 4vw, 4rem);      /* between blocks within a section */
  --gutter: clamp(1.25rem, 4vw, 3rem);        /* horizontal page padding */

  /* Motion */
  --ease-out-quart: cubic-bezier(0.25, 1, 0.5, 1);
  --ease-in-out-quart: cubic-bezier(0.76, 0, 0.24, 1);
  --duration-fast: 200ms;
  --duration-base: 400ms;
  --duration-slow: 800ms;
  --duration-deliberate: 1400ms;  /* for hero / payoff moments */
}
```

**Color usage rule:** signal red is for *emphasis on the thesis*. Never for buttons, links, hover states. Treat it as ink you've earned, not paint you spend. If you find yourself using it more than ~6 times across the whole site, you're overusing it.

### 4.3 Typography rules

- **Body copy: serif.** Long-form essay needs the seriousness of a serif. Don't reach for Inter for paragraphs.
- **Eyebrows, labels, UI chrome: sans, all caps, tracked.** Wide letterspacing (`tracking: 0.12em`).
- **Section titles: serif, italic.** Italicization carries the editorial voice; non-italic serif feels too "corporate report."
- **Monospace: only for code-like content** (e.g., `tail -f /var/log/`, `ps aux`, the Unix precedent section).

Line length: max 64ch for body. Don't let it sprawl on wide screens — the page width is bounded by content, not by viewport.

### 4.4 Layout grid

12-column on desktop, but used sparingly — most sections are **single-column content centered in a 720px max-width column**, with occasional bleed into wider canvases for diagrams.

```
┌─────────┬───────────────────────────────────────┬─────────┐
│  Margin │    Content (max 720px reading width)  │  Margin │
│         │                                       │         │
│         │    [Diagram bleeds to ~960–1100px]    │         │
│         │                                       │         │
└─────────┴───────────────────────────────────────┴─────────┘
```

A thin **right-rail progress indicator** (1px wide, full height, with section labels as scroll-anchored tick marks). It's the only persistent nav.

---

## 5 · Section-by-section build spec

### Section 00 — Hero

**Purpose:** Establish the question. Earn the first 8 seconds.

**Layout:** Full-viewport dark section (`--color-night`). Centered content, generous top whitespace.

**Content (verbatim):**

```
[eyebrow]    THE RECEDING USER

[hero h1]    The user has
             left the room.

[hero h2]    The interface still has work to do.

[caption]    A long-form essay on what happens when AI
             agents act while we're not watching.

             ↓
```

**Canonical motion:**

A single, slow primary animation. On page load (not scroll):

1. Eyebrow fades in at 200ms.
2. "The user has" types/reveals in 600ms.
3. "left the room." reveals 200ms later, in italic.
4. A subtle visual element — a thin cursor caret blinks once at the end of "room.", then fades. This is the only "cute" beat in the section.
5. Subtitle reveals in red after 1400ms.
6. Caption + arrow appear at 2200ms.
7. The arrow has a gentle infinite Y-bob (translateY 0 → 6px → 0, 2s loop).

No scroll-jacking. No video background. No particles. The hero earns attention by *withholding* spectacle.

**Reduced-motion fallback:** All elements appear simultaneously, no animation. The thesis still lands.

**Acceptance:** Looks intentional, not template. If it could appear on five other websites, it's wrong.

---

### Section 01 — The arc

**Purpose:** Show the 60-year shrinkage of distance between intent and consequence.

**Layout:** Light section (`--color-paper`). Bleeds wider than reading column for the timeline diagram.

**Content:**

```
[eyebrow]    01  ·  THE ARC

[h2]         Sixty years of shrinking distance.

[body]       In 1963, Ivan Sutherland's Sketchpad let a user draw a
             line on a screen and have the line behave as a line —
             snapping, staying parallel, holding length. The drawing
             answered back.

             Five years later, Douglas Engelbart's NLS demonstration
             added the mouse, hypertext, structured outlines, multi-
             window editing, and live collaboration with a remote
             colleague.

             Together, they established something computing had not
             contained before: the user and the digital object could
             share a surface, in real time, in the same act.

[pullquote]  Co-presence became what an interface was for.

[body]       Over the next four decades — the Macintosh (1984),
             Photoshop (1990), the multiplayer web, touch, Figma —
             the distance between intent and visible consequence got
             smaller at every step. By 2022, "intuitive" meant
             "closer to the surface."
```

**Inline citations:** in the body copy, link these phrases:
- "Ivan Sutherland's Sketchpad" → `https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6`
- "Douglas Engelbart's NLS demonstration" → `https://www.dougengelbart.org/content/view/374/`

Render inline links in a subdued style (no bold, slight darker shade than body, dotted underline on hover only) so they don't break reading rhythm.

**Canonical interaction — the timeline:**

A horizontal scroll-driven timeline. As the user scrolls through the section:

- Years 1963, 1968, 1984, 1990, ~2010, 2022 appear as tick marks left-to-right.
- Above each tick: the system (Sketchpad, NLS, Mac, Photoshop, Multiplayer Web, Figma).
- Below the timeline, a single horizontal bar visually compresses — labelled "distance between intent and consequence." It starts ~80% of timeline width at 1963 and shrinks to ~5% at 2022.
- Implementation: GSAP ScrollTrigger pinned for the duration of the section; year ticks fade in sequentially; the bar uses `scaleX` from origin-left, driven by scroll progress through the section.

**Reduced-motion fallback:** Static SVG of the same timeline at end state, with all elements visible.

---

### Section 02 — The break

**Purpose:** Mark the rupture. November 2022.

**Layout:** Dark section. The visual breaks the rhythm — the only place we go full-bleed dark mid-essay.

**Content:**

```
[eyebrow]    02  ·  THE BREAK

[h2]         In November 2022,
             that arc broke.

[body]       The pattern that has stabilized across ChatGPT and what
             followed is, structurally, batch computing with natural
             language input. The user types a prompt; the system
             thinks for some seconds, or minutes, or thirty minutes;
             the user reads the result.

             The user is elsewhere while the system works.

[pullquote]  The new distance runs through time.
             The user remains in the room and on the surface.
             What they no longer share is the moment of action.
```

**Canonical interaction — the axis flip:**

This is the visual centerpiece. A two-axis diagram:

1. Initially: a horizontal axis labelled SPATIAL DISTANCE, with a small marker far left ("user at surface").
2. As the user scrolls past the trigger, the axis **rotates 90° to vertical**, relabels itself TEMPORAL DISTANCE, and a new marker appears far up the axis labelled "30-minute episode."
3. The original "user at surface" marker stays in place at origin — the user hasn't moved; the *axis* changed.

Implementation: a small inline SVG (~600×400) with two `<g>` elements for axes. Use `useTransform` on `scrollYProgress` to drive `rotate` and `opacity`. Label text crossfades during rotation.

**Reduced-motion:** Show both axes at once, side-by-side, with arrows indicating "before / after."

---

### Section 03 — The three shifts

**Purpose:** Disentangle three things that get conflated.

**Layout:** Light section. Three card-shaped blocks revealed in sequence as user scrolls.

**Content:**

```
[eyebrow]    03  ·  WHAT ACTUALLY CHANGED

[h2]         Three shifts happened at once.
             They keep getting conflated.

[card 1]     INPUT
             Gesture and syntax → natural language.
             Cheap to produce. Expensive to specify precisely.

[card 2]     OUTPUT
             Computed values → generated artifacts.
             Correctness checkable → evaluation requires reading.

[card 3]     DURATION
             Sub-second response → 30-minute episode.
             A pause in an action → an event in its own right.

[body]       Each shift on its own is manageable. Together they
             redefine the relationship between the person and the
             machine — and the interfaces we use today are mostly
             addressing one shift at a time, not all three.
```

**Canonical interaction:** Three cards stack into view as the user scrolls — each enters with a 600ms slide-up + fade, staggered 200ms apart. Each card has:

- A thin top hairline in `--color-signal`
- The label in mono caps
- A bold serif headline
- Two short subordinate lines

Cards are *not* hoverable / clickable. They're argument, rendered as cards. (One of the site's small jokes: the cards refuse to behave like UI.)

---

### Section 04 — The pattern that breaks

**Purpose:** Show why "review / confirm / undo" doesn't scale.

**Layout:** Light section, bleed-wide for the duration scale.

**Content:**

```
[eyebrow]    04  ·  THE PATTERN

[h2]         Review · Confirm · Undo

[body]       The dominant interface pattern today — diff views in
             coding agents, accept/reject buttons in writing tools,
             regenerate buttons under every chat response — is
             version control applied to model output.

             It is useful. Its limit is structural.

[interactive]  [duration scale, see below]

[pullquote]  You cannot review one hundred things.

[body]       Review / confirm / undo can absorb a few generations of
             session. It cannot absorb sustained autonomy. And the
             interface required for that is not yet settled.
```

**Canonical interaction — the duration scale:**

Three vertical bars at different scales, with the labels "0.5 sec," "30 sec," "30 min."

- The bars grow from the baseline as they enter the viewport, staggered 300ms apart.
- The 0.5sec bar is short (matched to `1×` unit height).
- The 30sec bar is medium (`~2.5×`).
- The 30min bar is dramatic (`~6×`), in `--color-signal`, with the label "USER ABSENT" appearing at its top after a 1s delay.
- Below each bar: a sub-caption ("A pause within an action" / "A turn in a conversation" / "An episode of its own").

This is the section where the **visual scale itself does the rhetorical work** — the bar heights *show* the argument. Don't shrink the 30-minute bar to fit a neat layout; let it dominate the section.

---

### Section 05 — The precedents

**Purpose:** This is not a new problem. Four fields already solved it.

**Layout:** Light section. Four cards in a 2×2 grid on desktop, stack on mobile.

**Content:**

```
[eyebrow]    05  ·  THE PRECEDENTS

[h2]         The interface for the absent user
             already exists.

[body]       It just was not the part of computing that consumer
             software was modelled on. Four fields offer well-
             developed answers to versions of this question.

[card 1]    AIR TRAFFIC CONTROL
            Glanceable state over event narration. The controller's
            competence is reading the whole airspace at once,
            intervening only at exceptions.
            (Hutchins, Cognition in the Wild, 1995.)

[card 2]    SCADA / PROCESS CONTROL
            The failure mode is alarm flooding — too many alerts
            fire to act on any of them. Operators read trends and
            deviations; individual events stay subordinate.
            (Rasmussen 1983, Vicente 1999.)

[card 3]    THE UNIX TRADITION
            Daemons, cron jobs, ps, top, tail -f, system logs. The
            forms current AI products need have been sitting in
            plain view since the 1970s.

[card 4]    SPREADSHEETS
            Declare the relationships once. The system maintains
            them while you're elsewhere. The simplest case of
            coherence held on the user's behalf.
            (Nardi, A Small Matter of Programming, 1993.)

[body]       None of this needs reinventing. It needs translating —
             into the visual vocabulary of consumer software, and
             into the rhythms of agentic interaction.
```

**Inline citations:** each parenthetical citation in the card content should render as a small link in subdued type. Map:
- "(Hutchins, Cognition in the Wild, 1995.)" → `https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/`
- "(Rasmussen 1983, Vicente 1999.)" → split into two links: Rasmussen → `https://ieeexplore.ieee.org/document/6313160`, Vicente → `https://www.routledge.com/Cognitive-Work-Analysis-Toward-Safe-Productive-and-Healthy-Computer-Based-Work/Vicente/p/book/9780805823974`
- "(Nardi, A Small Matter of Programming, 1993.)" → `https://mitpress.mit.edu/9780262140539/a-small-matter-of-programming/`

**Canonical interaction:** Each card carries a real working visual element alongside the text. Suggestions, each implementable in pure SVG/CSS:

- **ATC card:** a tiny live-simulated radar — five dots moving slowly, one blinking red ("exception").
- **SCADA card:** a sparkline of a process variable, with one alarm-shaped spike highlighted.
- **Unix card:** an animated `tail -f` output, lines streaming bottom-up in monospace.
- **Spreadsheets card:** three cells with a formula `=A1+B1`. Hover (or auto-cycle) updates A1; C1 updates instantly.

Each is a 5–10 line component. They're **the argument made operational.** This is the section that earns the site's right to talk about good interfaces.

**Inline citation in body copy:** link "Bret Victor" or "Magic Ink" wherever it next appears to `https://worrydream.com/MagicInk/`. Link "Mark Weiser" (if mentioned) to `https://www.scientificamerican.com/article/the-computer-for-the-21st-century/`.

---

### Section 06 — The metaphor family

**Purpose:** Earn the word "cockpit." Show it as a chosen metaphor from a family of plausible alternatives.

**Layout:** Light section (`--color-paper`). Four small metaphor cards in a horizontal row. The three "near misses" rendered light; the cockpit card inverted dark with a signal-red accent bar.

**Content:**

```
[eyebrow]    06  ·  THE METAPHOR FAMILY

[h2]         Why cockpit, specifically?

[body]       The cockpit sits in a family — NASA Mission Control,
             nuclear power plant control rooms, the bridge of a
             sci-fi starship. All four are interfaces for operators
             who can't directly touch the thing they're operating.

             The cockpit is the strongest of them — because pilot
             and plane are co-located in something that's moving.
             The interface has to surface velocity and trajectory
             alongside state. The agentic situation has that shape
             exactly.

[card 1]    NUCLEAR CONTROL ROOM
            Static plant. Immense complexity, but the room itself
            is stationary. State is high-stakes; the rate of
            change is slow and the operator's frame of reference
            is fixed.

[card 2]    NASA GROUND CONTROL
            Remote vehicle. Tracks a moving system from a fixed
            ground station. Communication latency is built in.
            Closer to cockpit, still one step removed.

[card 3]    STARSHIP BRIDGE
            Cultural ideal. Sci-fi version of the same intuition:
            a crew reading state, trajectory, and exception from
            a shared persistent surface. Why the metaphor lands
            fast.

[card 4]    AIRCRAFT COCKPIT          ← highlight this one
            Moving feedback. Pilot and plane co-located in a
            continuously changing system. The interface has to
            surface velocity and trajectory alongside state.
            This is the agentic shape.

[pullquote] Agentic systems are a moving-feedback problem.
            That's the cockpit family.
```

**Canonical interaction:** A horizontal four-card row. The first three cards are quietly desaturated (paper-on-paper, light fill). The fourth card is the inverse: dark fill, red side-bar, white type, slight elevation shadow. On scroll into view, all four fade in together, then a 400ms delayed pulse on the cockpit card draws the eye.

No hover interactions; no flips. The card hierarchy *is* the argument — the visual weight of the cockpit card carries the rhetorical claim.

**Why this section exists:** without it, the word "cockpit" reads as flavor. With it, the word reads as a deliberate choice from a family of plausible alternatives. This matters more than it might appear — Fortune 500 audiences are alert to vocabulary precision, and the metaphor family establishes that we know the territory.

**Reduced-motion fallback:** All four cards visible at section entry; no pulse; the visual weighting of the cockpit card alone carries the meaning.

---

### Section 07 — The cockpit

**Purpose:** The payoff. Show what we mean.

**Layout:** Full-width, on a slightly darker paper (`--color-paper-dim`) to suggest a console / instrument panel.

**Content:**

```
[eyebrow]    07  ·  THE DESTINATION

[h2]         Build the cockpit.

[body]       A persistent surface. State, history, ongoing
             processes. Deviations from expectation. Clear points
             of intervention. The chat input becomes one panel
             among several.

[interactive]  [The cockpit demo — see below]
```

**Canonical interaction — the cockpit demo:**

A working mock dashboard, the visual payoff of the whole site. A live composition rather than a screenshot. Inside a bordered card (`--color-night` background, soft inner glow):

```
┌──────────────────────────────────────────────────────────────┐
│  AGENT SESSION  ·  RUN 0247  ·  19:42 → ongoing              │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  STATE                          TIMELINE                     │
│  ●●● 14 files modified          ▁▂▃▅▆▇█▇▅▃▂▁                 │
│  ● 3 PRs drafted                                             │
│  ● 1 deviation flagged          DEVIATIONS                   │
│                                 ⚠  Expected scope ≠ actual   │
│  ────────────                                                │
│  INTERVENE                      LIVE                         │
│  [ pause ]  [ inspect ]         > running tests...           │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

Three live behaviours to author with framer-motion / setInterval:

1. **STATE numbers** tick slowly — "14 files" becomes "15," "16," then resets every ~20s.
2. **TIMELINE sparkline** is a 12-bar histogram; values cycle every 1.5s creating gentle wave motion.
3. **LIVE log** streams a rotating list of plausible agent-action strings — "running tests...", "evaluating diff at src/auth/...", "querying staging db...". Lines bottom-out and disappear.

The cockpit demo should *feel* moving — that's the whole point of the metaphor as established in §06. State changes continuously; the user reads velocity and trajectory alongside the data itself.

Below the dashboard, in body type:

```
[body]       This is the shape of the interface for the receding
             user: a place to arrive at, where the system has
             held coherence in your absence. Well-designed
             reading is the deliverable.

             Bret Victor, in Magic Ink (2006), drew the distinction:
             most software is treated as manipulation software, in
             which the user acts continuously. Most software should
             be information software, in which the user reads, and
             the system's task is to design the page well.

             When the user is absent during the action, what they
             need on their return is information software.
```

**Inline citation:** link "Magic Ink (2006)" → `https://worrydream.com/MagicInk/`.

**This section is the proof.** It must look like something a competent product team could ship. If it looks like a meme of a UI, the site fails its own argument.

---

### Section 08 — Coda

**Purpose:** Land. Credit. Connect.

**Layout:** Dark section (`--color-night`). Quiet. Brief.

**Content:**

```
[eyebrow]    08  ·  CODA

[h2]         Sixty years ago, Sutherland made the
             drawing answer back.

[body]       The next sixty are about what the system shows us when
             we return — and how it holds coherence in our absence.

             That is the interface design problem the next decade
             will answer. Or fail to.

──────────────────────────────────────────────────────

[credit]    Written by [author / SCP].
            Synthesized from "The Receding User: Designing for
            Absence" by Saleh, Interface Studies (2026).
            → watch the original

[meta]      This site is itself an argument about interface design.
            If it worked, you noticed.

[links]     ShurIQ →  /  Totem Protocol →  /  Source video →  /
            References →  /  Share this essay →
```

**Inline links:**
- "Sutherland" → `https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6`
- "watch the original" + "Source video" → `https://youtu.be/C0aCBq8SlYI`
- "References" → anchor link to `#references` (§09 below)

**Motion:** Almost none. A single rule line fades in at the end. The last two lines fade in last, with a slight delay, as if exhaling.

---

### Section 09 — References

**Purpose:** A real bibliography. Earns the site's intellectual standing. Lets a skeptical reader audit the argument.

**Layout:** Light section (`--color-paper`). Full reading column width (max 720px), centered. No card chrome — just clean typographic list with hairline rules between entries. Anchor `#references`.

**Content (verbatim — render as a definition-list-style block, each entry: citation text in serif, URL beneath in monospace and linked):**

```
[eyebrow]    09  ·  REFERENCES

[h2]         Sources.

[body]       Every citation in this essay, with a link. We owe the
             reader at least this much.

──────────────────────────────────────────────────────

Sutherland, I. E. (1963). Sketchpad: A Man-Machine Graphical
   Communication System. MIT PhD thesis.
   → https://dspace.mit.edu/entities/publication/b5e8025c-c8b2-4843-84e0-76db824e07e6

Engelbart, D. C. (1962). Augmenting Human Intellect: A Conceptual
   Framework. SRI Summary Report.
   → https://www.dougengelbart.org/content/view/138/

Engelbart, D. C., & English, W. K. (1968). A research center for
   augmenting human intellect (the "Mother of All Demos").
   → https://www.dougengelbart.org/content/view/374/

Shneiderman, B. (1983). Direct manipulation: A step beyond
   programming languages. Computer, 16(8), 57–69.
   → https://ieeexplore.ieee.org/document/1654471

Hutchins, E. L., Hollan, J. D., & Norman, D. A. (1985). Direct
   manipulation interfaces. Human–Computer Interaction, 1(4),
   311–338.
   → https://www.tandfonline.com/doi/abs/10.1207/s15327051hci0104_2

Weiser, M. (1991). The computer for the 21st century. Scientific
   American, 265(3), 94–104.
   → https://www.scientificamerican.com/article/the-computer-for-the-21st-century/

Bentley, R., Hughes, J. A., Randall, D., Rodden, T., Sawyer, P.,
   Shapiro, D., & Sommerville, I. (1992). Ethnographically-informed
   systems design for air traffic control. CSCW '92.
   → https://dl.acm.org/doi/10.1145/143457.143470

Hutchins, E. (1995). Cognition in the Wild. MIT Press.
   → https://mitpress.mit.edu/9780262581462/cognition-in-the-wild/

Rasmussen, J. (1983). Skills, rules, and knowledge; signals, signs,
   and symbols, and other distinctions in human performance models.
   IEEE Transactions on Systems, Man, and Cybernetics, SMC-13(3),
   257–266.
   → https://ieeexplore.ieee.org/document/6313160

Vicente, K. J. (1999). Cognitive Work Analysis: Toward Safe,
   Productive, and Healthy Computer-Based Work. Lawrence Erlbaum
   Associates.
   → https://www.routledge.com/Cognitive-Work-Analysis-Toward-Safe-Productive-and-Healthy-Computer-Based-Work/Vicente/p/book/9780805823974

Nardi, B. A. (1993). A Small Matter of Programming: Perspectives
   on End User Computing. MIT Press.
   → https://mitpress.mit.edu/9780262140539/a-small-matter-of-programming/

Victor, B. (2006). Magic Ink: Information Software and the
   Graphical Interface.
   → https://worrydream.com/MagicInk/

Baranes, A., & Marchant, R. (2026). Shaping the future of AI
   interaction by reimagining the mouse pointer. Google DeepMind
   blog, 12 May 2026.
   → https://deepmind.google/blog/ai-pointer/

Clicky (2026). AI cursor companion for macOS, by Farza.
   → https://www.clicky.so/

Flath, I. (2026). How Clicky's AI Interface Works.
   → https://isaacflath.com/writing/how-clicky-works

Saleh (2026). The Receding User: Designing for Absence.
   Interface Studies, YouTube. The source essay this site
   synthesizes; watch it in full.
   → https://youtu.be/C0aCBq8SlYI
```

**Visual treatment:**
- Each entry rendered as a paragraph of body serif, with the URL beneath in `--font-mono` at 90% of the body size, in `--color-muted` until hover (becomes `--color-ink`).
- Hairline `--color-faint` rules between entries (1px, 60% opacity).
- Author names in regular serif weight; book/paper titles in italic.
- No bullet points. No numbering. The chronological order does the work.
- The Saleh entry at the bottom is set apart with a top border in `--color-signal` (the only signal-red use in this section) — signaling: this is the seed.

**Motion:** None. The references section is dead-typographic on purpose. A bibliography that animates would be undignified.

**Acceptance:** A reader can copy any citation into a Zotero / Mendeley import. Every URL resolves. The Saleh entry is visually distinguished. The section reads as a real bibliography — full citations, working links, deliberate typography. Anything that feels like a casual "further reading" sidebar should be tightened.

---

## 6 · Build plan (recommended order)

Build in this order so you have something shippable at every stop:

```
Day 1  morning   → Repo setup, tokens, type system, layout shell
Day 1  afternoon → §00 Hero, §08 Coda, §09 References (bookends; sets tone)
Day 2  morning   → §03 Three shifts, §05 Precedents, §06 Metaphor family
                   (the three card-grid sections — build the system once)
Day 2  afternoon → §01 Timeline, §04 Duration scale  (scroll-driven)
Day 3  morning   → §02 Axis flip, §07 Cockpit demo  (the centerpieces)
Day 3  afternoon → Reduced-motion fallbacks, accessibility pass
Day 4            → Performance pass, Lighthouse, mobile pass, polish
```

Each section's PR should include:
- The component
- A screenshot in the PR description (desktop + mobile)
- A note on the reduced-motion fallback behavior
- Lighthouse mobile score for the route at that point

### 6.1 Acceptance criteria for v1

- [ ] All 10 sections built, content matching the spec verbatim
- [ ] Right-rail scroll progress indicator working (10 ticks)
- [ ] All scroll-driven animations run at 60fps on M1 Air
- [ ] `prefers-reduced-motion` honored for every animation
- [ ] Lighthouse Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95
- [ ] Keyboard nav works end-to-end (Tab through, all reveals trigger, every link in §09 References is reachable)
- [ ] Screen reader reads the essay in order without animation-related dead air
- [ ] LCP < 2.0s on simulated Fast 4G
- [ ] Mobile: site is readable, motion gracefully simplifies (especially the timeline)
- [ ] OG image and Twitter card render correctly (custom, not just a screenshot)
- [ ] Every URL in §09 References resolves (run a link checker before launch)
- [ ] Inline citations throughout the essay are styled consistently and link to the correct sources
- [ ] Site is deployed at `recedinguser.com` (TBD — confirm domain with Jonny) or a path under `shurcreative.com`

### 6.2 Out of scope for v1 (note for future)

- Inline annotations / footnotes hover-reveal — interesting but heavy
- A "dark mode" toggle — site is intentionally two-tone, doesn't need it
- Comments / responses — this isn't a blog
- Multi-language — English only v1
- A companion newsletter signup — could add at v1.1 if the launch lands

---

## 7 · Copy variants for tighter screens

For mobile / narrow viewports, some headers need shorter versions. Use these:

| Original | Mobile (≤480px) |
|---|---|
| "Sixty years of shrinking distance." | "Sixty years of shrinking distance." (keep) |
| "In November 2022, that arc broke." | "November 2022. The arc broke." |
| "Three shifts happened at once. They keep getting conflated." | "Three shifts happened at once." |
| "The interface for the absent user already exists." | "It already exists." (eyebrow carries the rest) |
| "Sixty years ago, Sutherland made the drawing answer back." | "Sutherland made the drawing answer back." |

Body copy: do not condense. Long-form is the point.

---

## 8 · Open questions to confirm with Jonny before building

1. **Author byline.** Whose name on it? Jonny / Shur Creative / Totem Protocol / unsigned?
2. **Domain.** Standalone (recedinguser.com / `interface-essays.shurcreative.com`) or path under shurcreative.com?
3. **Newsletter / capture.** Any email capture at the coda, or fully unsigned outbound?
4. **OG / share image.** Want a custom typographic OG image (recommended), or just a hero crop?
5. **Public release timing.** Is this tied to a deck event / fundraising milestone, or evergreen?

---

## 9 · Appendix A — Reduced-motion fallback policy

For every animation listed above, the reduced-motion experience MUST satisfy:

1. The argument still lands (the section's thesis is communicated by static design).
2. No element is hidden — what was animated in is just *there* at section entry.
3. No `display: none` on motion-only assets; instead, render them in final state.
4. Use:
   ```jsx
   const prefersReducedMotion = useReducedMotion();
   const variants = prefersReducedMotion ? staticVariants : motionVariants;
   ```
5. Test it. Toggle the OS-level setting and walk the whole site.

---

## 10 · Appendix B — Quality bar / "would we ship this?"

Final checklist, run against the live preview before declaring done. Any "no" sends it back.

- [ ] Could this site appear on the Awwwards SOTD list? (We're not chasing the badge — we're chasing the bar.)
- [ ] Would Brett Victor or any working interface researcher find at least one thing to nod at?
- [ ] If I removed the SCP / ShurIQ links from the coda, would a stranger still know it was written by people who can build the next ten of these?
- [ ] Does the cockpit section look like a real interface, or like an illustration of one? (It must be the former.)
- [ ] Is there a single moment in the scroll where I'd send the URL to a peer just for *that* moment? (If no, find one.)
- [ ] Have I cut at least one "clever" animation that wasn't earning its weight?

---

## 11 · Appendix C — Things that would sink this

In order of severity:

1. **The cockpit demo looks like a screenshot or a meme.** This is the section that must work. If it looks unconvincing, the whole site collapses.
2. **Slop copy patterns.** The "X, not Y" construction ("it's not chat, it's a cockpit" / "fragility is a velocity, not a static score" / "the new distance is temporal, not spatial") is lazy emphasis — it sets up a strawman and knocks it down. Replace with direct assertion of what the thing *is*. Same with "more like X than Y," "not just X but Y," and "this is the X family, not the Y family." If a sentence depends on knocking down its opposite, the assertion isn't earning its weight. Also watch for empty intensifiers — "genuinely," "fundamentally," "literally," "ultimately" — and parallel triples used for rhythm rather than argument. SCP's brand voice doesn't lean on these tics; the site shouldn't either.
3. **Motion-for-motion's-sake flourishes.** Particles, mouse-trail effects, gradient meshes, "scroll for surprise" gimmicks. Cut every one.
4. **Generic AI-era aesthetics.** Frosted glass, neon-on-dark, "futuristic" sans-serif at every size, animated gradients. The site argues for a different lineage. Build accordingly.
5. **Tone slip.** A breezy "Hey there, ever wondered about AI?" anywhere in the copy. Edit it out the moment you see it.
6. **Long animations that delay reading.** Every motion must complete in <1.4s, ideally <800ms. The reader is impatient and right to be.
7. **A footer that says "Built with Next.js + Vercel."** Build credits live in a Cmd-K or `/colophon` route at most.

---

## 12 · Repository starter

Suggested commit 1:

```
mkdir the-receding-user && cd the-receding-user
npx create-next-app@latest . --typescript --tailwind --app --no-src-dir --import-alias "@/*"
npm install framer-motion gsap @gsap/react
npm install -D @types/node
# Create src/styles/tokens.css with the design tokens from §4.2
# Create src/components/Section.tsx — wrapper with progress observation
# Create src/components/Eyebrow.tsx, SectionTitle.tsx, Body.tsx, Pullquote.tsx
# Wire up the right-rail progress indicator
# Commit and push
```

Suggested commit messages:

```
chore: scaffold next.js app, tailwind, framer-motion
feat: design tokens + base typography + inline citation styling
feat(00-hero): hero section with timed reveal
feat(08-coda): coda section
feat(09-references): full bibliography with linked URLs
feat(03-three-shifts): three-shifts card sequence
feat(05-precedents): precedent cards with live micro-demos
feat(06-metaphor-family): four-card metaphor comparison
feat(01-arc): scroll-driven timeline
feat(04-duration): duration scale with bar growth
feat(02-break): axis-flip animation
feat(07-cockpit): cockpit demo composition
chore: inline citations across all sections (link audit)
chore: reduced-motion fallbacks across all sections
perf: code-split GSAP, lazy-load cockpit demo
a11y: keyboard nav + screen reader pass
chore: lighthouse pass — hit performance/a11y targets
```

---

## 13 · Final note to the Claude Code agent

The temptation on this kind of project is to over-engineer the wrong layers and under-engineer the typography. **Resist it.** A site with breathtaking type and one well-built scroll interaction will beat a site with five mediocre flourishes every time.

Three sections must be exemplary: §05 (Precedents — micro-demos must actually work), §06 (Metaphor family — the visual weighting of the cockpit card carries an argument the body copy can only gesture at), and §07 (Cockpit — the live mock dashboard is the proof-of-thesis). The rest of the site exists to deliver the reader to those moments. Everything else can be quietly competent.

§09 (References) is the site's intellectual collateral. It must look like a real bibliography — dead-typographic, every link working. A reader who scrolls there should think "they actually read the things." For the Fortune 500 audience, the existence of §09 is part of why they trust §07. Treat it with the same care as the hero.

If you find yourself adding a "this would be cool" feature that isn't in this brief, stop. Ship the brief. Bring the suggestion to Jonny before adding it.

— end of brief —
