# the-receding-user — project CLAUDE.md

## Decisions locked in Phase 1

- **Byline:** Jonny Dubowsky.
- **Deploy target:** Cloudflare Pages, account `jonny@weareshur.com`. This overrides §3 of `Receding_User_Site_Handoff.md` which specifies Vercel.
- **Build mode:** Next.js static export (`output: "export"`) producing `./out`, deployed via `npx wrangler pages deploy out --project-name the-receding-user`. The `@cloudflare/next-on-pages` adapter is not used — its peer range caps at Next 15.5.2 and the marketing site has no server-side dynamics that would need an edge runtime.
- **Next.js version:** pinned to `15.5.2` (not 16) so the door stays open to swap in `@cloudflare/next-on-pages` later if a section needs server components or middleware.
- **Font substitution:** GT Sectra is paywalled. Self-hosted via `next/font/google`: `EB Garamond` (serif, body + section titles + italic display), `Inter` (sans, eyebrows + UI), `JetBrains Mono` (mono, code-like content for §05 Unix + §07 cockpit).
- **Tokens:** `app/styles/tokens.css` holds CSS custom properties verbatim from §4.2 of the brief, with the font stacks adjusted for the substitution above. Tailwind v4 picks them up through `@theme` in `app/globals.css`.

## Brief pointer

Full production brief: `Receding_User_Site_Handoff.md` at the repo root. Read §11 (anti-slop) before writing any copy.

## Anti-slop reminder (§11.2)

No "X, not Y" constructions. No "not just X but Y." No empty intensifiers ("genuinely," "fundamentally," "literally," "ultimately"). No parallel triples used for rhythm rather than argument. Direct assertion of what the thing is.

## Layout convention

Components live at `components/` (flat). Styles at `app/styles/`. Path alias `@/*` maps to repo root.

## Phase status

Phase 1 complete: empty shell with 10 sections, right-rail progress, tokens wired, fonts loaded. Sections §00–§09 are placeholders with only the eyebrow rendered. Do not build section bodies without Jonny's explicit go-ahead.
