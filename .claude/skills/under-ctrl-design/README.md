# Under CTRL — Design System

A design system for the blog **[under-ctrl.com](https://under-ctrl.com)** by Bas Berkhout — a senior cloud engineer, co-founder of [IPMHub.io](https://ipmhub.io), writing about Azure, infrastructure-as-code (Bicep / Terraform / ARM), Kubernetes, and platform engineering.

> ## ⚙️ Redesign in progress (April 2026)
> The current source repo (`BasBerk/websites`) ships a **retro-wave** identity — orange-on-navy, gradient code blocks, gradient link underlines, scaled card hovers. **This design system retires that direction.** The new aesthetic is **clean editorial, slightly nerdy** — calm warm-paper neutrals, a single rust accent, three-family type system (Inter Tight + Source Serif 4 + JetBrains Mono), code blocks treated as a first-class reading surface. The CONTENT FUNDAMENTALS section still reflects the live site's voice, since that's a content question; the VISUAL FOUNDATIONS, ICONOGRAPHY, color tokens, and UI kit are all written to the new direction.

## Source materials

- **GitHub repo:** [`BasBerk/websites`](https://github.com/BasBerk/websites) (Hugo site, theme `hugo-curious` — a fork of Hugo Clarity / AICurious blog)
- Live site: <https://under-ctrl.com>
- Author: Bas Berkhout — Senior Cloud Engineer, co-founder of IPMHub.io
- Site description (`config.toml > params.introDescription`): _"Building DevOps solutions. Deploy using IaC, Building SaaS solutions. Sharing Knowledge"_

## Product context

There's **one product** here — a personal technical blog with two content streams:

- **Posts** — long-form deep dives (e.g. _"Linking Azure Deployment Stacks: Overcoming ARM Size Limits and Managing Dependencies"_)
- **Notes** — shorter productivity tips (e.g. _"Use Swagger Json for Github Copilot"_, _"SSH Key Authentication for Git"_)

Both share the same chrome: dark navy header with circular logo, gradient code blocks, post cards with orange/amber gradient borders, and a strong orange accent throughout.

## Index

| File | What's in it |
|---|---|
| `colors_and_type.css` | Brand color tokens (orange, ink, syntax palette), Metropolis + Roboto Slab `@font-face`, semantic helpers (`.uc-h1`–`h4`, `.uc-link`, `.uc-card-title`, etc.) |
| `fonts/` | Metropolis (display, 6 weights) — copied from theme |
| `assets/` | Logo (`logo.png`, `logo.svg`), author photo (`bas.jpeg`), cover images, sample post thumbnail |
| `assets/icons/` | Theme SVG/PNG icons (search, link, close, expand, carly, caret, bluesky, …) |
| `preview/` | Design-system spec cards (colors, type, components, …) |
| `ui_kits/under-ctrl/` | High-fidelity recreation of the blog: home feed, single post, sidebar, header, footer |
| `SKILL.md` | Agent-skill manifest so this folder works as a Claude Code skill |

## CONTENT FUNDAMENTALS

**Voice:** technical-but-warm. First-person plural ("we built", "we hit") for war stories, first-person singular ("I'm Bas", "I've got an awesome productivity hack") for tips. Speaks _to_ the reader directly: "Are you working with different Git repos…?", "Hey there!", "Let me show you…".

**Tone:** practitioner sharing scars. Posts open with the problem ("**The Problem: Hitting ARM Template Size Limits**"), narrate the dead-ends ("This creates a catch-22…"), then walk through the fix with real Bicep / Bash / Python code. Honest tics: _"I have to be honest with you, in the Conclusion section below I tell you that it took me only two minutes. That was simply not true, it was three minutes."_

**Casing:**
- Page/post titles: **Title Case With Subtitle** — colon-separated, e.g. _"Linking Azure Deployment Stacks: Overcoming ARM Size Limits and Managing Dependencies"_.
- In-post H2s: also Title Case, often signposted (`The Problem:`, `Enter Azure Deployment Stacks`, `Implementation:`, `Key Benefits`, `Lessons Learned`).
- Body sentences: standard sentence case.
- Tags: rendered ALL-CAPS in the chip (`{{ upper .Name }}`), but stored mixed-case (e.g. `Bicep`, `ARM Templates`, `Azure DevOps`, `Devops`).

**You vs I vs we:**
- "I" / "my" — when sharing personal experience, certifications, opinions
- "we" — when narrating engineering work done with a team
- "you" / "your" — when teaching ("you can swap out the hostname", "your Swagger file")

**Emoji:** sparing but present. Posts end with a 🚀 ("Happy coding! 🚀"); pro-tips marked **"Pro Tip"** in bold. Markdown emoticons / typographer characters are **disabled** in `config.toml` (`typographer = false`). The site itself uses ⚠️ in admin docs but not in published posts.

**Specific examples (copy that lives in the repo):**
- Hero quote on `_index.md`: _"Perseverance is failing 19 times and succeeding the 20th."_ — Julie Andrews
- About lede: _"**Hello!** I'm **Bas Berkhout** — a Senior Cloud Engineer and Co-founder of IPMHub.io…"_
- Self-deprecation: _"yeah, I'm old!"_ (re: Slackware days)
- Sign-offs: _"Happy coding! 🚀"_, _"Let's collaborate on solving complex infrastructure challenges together."_
- TLDR sections at the bottom of every long note (bulleted, scannable)

**Vibe:** unpolished-on-purpose. Typos and verbal tics are left in. Code blocks dominate the page. Mermaid diagrams sit alongside paragraphs. Real terminal output (with the prompt `bas@INS-…:~$`) is preferred over abstracted snippets.

## VISUAL FOUNDATIONS

> **Direction (April 2026 redesign).** The previous identity leaned retro-wave — orange-on-navy, gradient code blocks, gradient link underlines, scaled card shadows. **That is retired.** The new direction is **clean editorial, slightly nerdy** — designed to disappear behind the content and make code a first-class citizen. Restraint over flair. Hierarchy through type, not color.

**Colors.** Paper-warm neutrals + a single restrained accent. The page is `--uc-paper` `#fbfaf7` (warm off-white, not pure white — easier on eyes for long reads). Body ink is `--uc-ink` `#15140f` (warm near-black, never pure black). Headings sit one step lighter at `--uc-ink-2` `#2b2a26`. Secondary text is `--uc-mute` `#6b6a63`. The accent is **rust** `--uc-accent` `#b8431a` — used only for link underlines, `<mark>`, and the focal element in any single view. No gradients on chrome; no gradients on text. Status colors (info/success/warn/danger) are muted and only used for callouts, never decoration.

**Type.** A three-family system tuned for technical reading:
- **Editorial body — `Source Serif 4`** (Google Fonts, optical-sized 8–60). 18px / `line-height: 1.7`, set in a **`68ch` measure** for comfortable line lengths. Old-style figures (`onum`) on by default.
- **UI / display — `Inter Tight`** (400/500/600/700). Headings get `letter-spacing: -0.015em` and the lighter `--uc-ink-2`. Type scale is a **minor third (1.200)**: `12 / 14 / 16 / 18 / 20 / 22 / 26 / 32 / 42 / 60`.
- **Code — `JetBrains Mono`** (400/500/600/700). 14px in blocks, 0.92em inline. Programming ligatures (`calt`, `liga`, `ss01`) on.

Headings are **semibold not bold** (h2 600, h3 600, h4 500) — visual weight comes from size and a hairline rule above h2, not from heaviness.

**Spacing.** A 4px-base ladder: `4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96`. Content container is `1080px`; prose column inside it is `68ch`. Use the ladder; don't invent.

**Backgrounds.** Plain `--uc-paper` (warm off-white) in light mode, `--uc-dark-paper` `#14130f` in dark mode. **No gradients. No patterns. No noise/grain. No backdrop blur.** Imagery — when it appears at all — is photographic and unfiltered, no protection gradients.

**Animation.** Calm and short. Default easing is `cubic-bezier(0.2, 0, 0, 1)` (`--uc-ease`). Three durations: 120ms (color/border), 200ms (link underlines, opacity), 320ms (entry fades). Nothing scales on hover. No bounces. No 360° spins. Reduced-motion users get instant transitions — honor `prefers-reduced-motion`.

**Hover states.**
1. **Links (in prose):** `text-decoration-color` shifts from rust → ink over 200ms; text color goes rust on hover. Underline thickness `1.5px`, offset `3px`. Never animated underlines.
2. **Buttons:** secondary buttons swap `background: var(--uc-paper)` → `var(--uc-paper-2)` and border `--uc-rule-strong` → `--uc-ink-2`. Primary buttons go `--uc-ink` → `--uc-ink-2`.
3. **Cards:** border darkens `--uc-rule` → `--uc-rule-strong` and shadow goes `--uc-shadow-1` → `--uc-shadow-2`. **No translate, no scale.**
4. **Icons:** `color` shifts to `--uc-ink-2` from `--uc-mute`.

**Press / active states.** Buttons: one shade darker (`--uc-paper-3` for secondary, `#000` for primary). Inputs: same border + a focus ring `0 0 0 3px rgba(184, 67, 26, 0.25)`. Cards: no press state.

**Focus.** Always a visible ring — `var(--uc-focus-ring)` (3px rust at 25% alpha). `:focus-visible` only; never on mouse-driven focus.

**Borders.** Hairlines, almost everywhere.
- Default rule: `1px solid var(--uc-rule)` `#e6e3da`.
- Strong rule (active form fields, hovered cards): `--uc-rule-strong` `#cfcbbe`.
- H2 in prose gets a top hairline rule (signposts sections).
- Blockquotes: 3px left rust bar, no fill.
- **No gradient borders.**

**Shadows.** Three steps, all subtle and warm-tinted (`rgba(20, 18, 12, …)`):
- `--uc-shadow-1` resting card / dropdown nubbin.
- `--uc-shadow-2` hovered card / open menu.
- `--uc-shadow-3` modal / command palette.
- Dark mode keeps shadows; they're already warm/black.

**Capsules vs gradients.** Capsules are reserved for status (tag pills, badges); they sit on `--uc-paper-2` with `--uc-rule` border. **No gradient pills, no glassmorphism.** Buttons are rectangles with `--uc-r` `6px` corners.

**Layout rules.**
- Header is **not fixed** — it scrolls with the page (editorial, not app-shell).
- Single column, centered. Sidebar (TOC, related notes) is a right-rail at ≥1024px, collapses below.
- A **"reading bar"** (1px progress indicator) at the very top of the viewport is allowed.
- A **back-to-top** affordance is allowed but is a small text link, not a floating circle.

**Transparency & blur.** Don't. Surfaces are opaque. The only translucent token is `--uc-focus-ring` (rust at 25%) and `<mark>`'s soft amber.

**Imagery feel.** Photographic, untreated, lightly-lossy JPEG is fine. No filters. No grain. No b&w conversion. Images sit inside `--uc-r` corners with a `1px solid --uc-rule` border.

**Corner radii ladder:** `3px` (inline code, tag pill, mark) → `6px` (default — buttons, inputs, cards, code blocks) → `10px` (large cards, callouts, modals) → `999px` (true pills — only for chips that really should be circular). The default is **`6px`** — when in doubt, use that.

**Cards.** One flavor: `--uc-paper` (or `--uc-paper-2` on inset surfaces), 10px radius, 1px `--uc-rule` border, `--uc-shadow-1` resting, `--uc-shadow-2` on hover. Title in Inter Tight 600 16–18px, body in Source Serif 4 16px. No image-bleed. No accent borders.

**Code blocks (the heart of the design).** Light mode: `--uc-paper-3` `#ecebe4` background, 1px `--uc-rule` border, 6px radius, `JetBrains Mono` 14px, `line-height: 1.65`. A small filename / language strip lives at the top-left in `--uc-mute` Inter Tight 12px ALL-CAPS. A **copy** button sits top-right (ghost button, appears on hover). Syntax highlighting uses six tokens: comment (gray italic), keyword (purple), string (olive), number (rust), name (steel blue), type (tobacco). Dark mode flips all six but keeps semantics.

## ICONOGRAPHY

> **Pivot:** the original repo's filled, mixed-grid SVG set (`static/icons/`) was decorative — fine for a retro-wave site, off-tone for a clean editorial one. The new system uses **Lucide** stroke icons across the board. Stroke style — calm, technical, slightly nerdy — matches the new aesthetic exactly.

**Primary set: Lucide.** All UI icons are [Lucide](https://lucide.dev) — load from `https://unpkg.com/lucide@latest/dist/umd/lucide.js` and call `lucide.createIcons()`. Defaults:
- **Size:** `20px` for body icons, `16px` inline-with-text, `18px` in buttons, `24px` in nav.
- **Stroke:** `1.5` (Lucide default is 2 — drop it for a slightly more refined feel).
- **Color:** `currentColor` always — never set a fill.
- **Spacing:** `0.5em` from adjacent text.

**Canonical Lucide picks:**
- `search` — search
- `link-2` — heading deeplink (replaces theme `link.svg`)
- `copy` / `check` — code-block copy + success state
- `chevron-down` / `chevron-right` — disclosure
- `x` — close
- `arrow-up` — back-to-top
- `arrow-up-right` — external link
- `mail`, `github`, `rss`, `linkedin`, `youtube` — channels (use Lucide brand-marks)
- `tag`, `calendar`, `clock`, `book-open` — post metadata
- `terminal`, `code`, `braces` — content kind
- `sun` / `moon` — theme toggle
- `menu` — mobile nav

**Bluesky** — Lucide ships `bluesky` (a paper-airplane glyph). Use it instead of the brand PNG; if the user wants the official Bluesky logo, use the SVG from <https://web-cdn.bsky.app/static/favicon.svg> at `currentColor`.

**Bundled legacy assets** in `assets/icons/` are kept for archival reference (and so the previous theme's pages still render if someone diffs against the repo). **Do not use them in new designs** — reach for Lucide first.

**Custom marks.** When a glyph genuinely doesn't exist in Lucide (e.g. a brand mark), draw it as a 24×24 SVG with `stroke="currentColor" stroke-width="1.5" fill="none"` and store it in `assets/icons/custom/`. Match Lucide's geometry: rounded line caps, rounded joins, 2px-grid alignment.

**Emoji.** Off in body copy. Allowed only inside posts when the author is quoting themselves or being deliberately playful. Never as a UI icon.

**Unicode chars as icons.** Used sparingly: `→` for inline arrows, `·` as a meta separator (`Apr 12 · 6 min read · Bicep`). Avoid `●` / `+ ` heading prefixes from the old design — the new h2/h3 hierarchy is type-driven, not glyph-driven.

## Using this folder as a Claude Code skill

This directory is set up to drop into a Claude Code `.claude/skills/` folder unchanged. `SKILL.md` is the skill manifest — invoke it as `under-ctrl-design`, and the agent will read this README and use everything in `colors_and_type.css`, `assets/`, `preview/`, and `ui_kits/under-ctrl/`.

## Notes & known caveats

- **Roboto Slab** is the body face on the production site (loaded from Google Fonts). It's not bundled here on purpose — the CSS imports it from Google Fonts directly, which is exactly what the Hugo theme does.
- **Metropolis** is bundled (6 weights of woff2). The theme has 18; pull more from `themes/hugo-curious/static/fonts/` in the source repo if you need them.
- The site enforces dark mode by default (`enforceDarkMode = true` in `config.toml`). Light mode is supported and toggleable.
- `cover.jpg` and `logo.jpeg` in the source repo are byte-identical (same SHA, same size). We kept just `cover.jpg`.
- The `material-dashboard*` repos in the user's GitHub are **unrelated** — they're forks for reference, not part of this brand.
