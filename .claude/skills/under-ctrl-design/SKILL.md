---
name: under-ctrl-design
description: Use this skill to generate well-branded interfaces and assets for Under CTRL (under-ctrl.com), the platform-engineering blog by Bas Berkhout — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Direction is clean editorial, slightly nerdy, optimised for knowledge sharing and code.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files. Key entry points:

- `README.md` — full design rationale, content fundamentals, visual foundations, iconography
- `colors_and_type.css` — drop-in CSS variables (`--uc-*`) for color, type, spacing, radii, shadows, motion. Import this first in any new artifact.
- `fonts/` — Metropolis WOFF2 (legacy display face, optional). New direction uses Inter Tight + Source Serif 4 + JetBrains Mono via Google Fonts (already imported in the CSS).
- `assets/` — logo, author photo, sample imagery
- `assets/icons/` — legacy SVG set kept for archival reference. **For new work, use Lucide** (`https://unpkg.com/lucide@latest`) at stroke 1.5, currentColor.
- `preview/*.html` — small spec cards demonstrating each token / component in isolation. Read these before designing — they are the source of truth for visual proportions.
- `ui_kits/under-ctrl/` — interactive React recreation of the redesigned blog (Home / Post / Notes / About). Lift components from here.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick rules of thumb

- Background `--uc-paper` (warm off-white). Body ink `--uc-ink` (warm near-black). One accent: `--uc-accent` rust `#b8431a`, used sparingly.
- Body text: Source Serif 4, 18px, line-height 1.7, 68ch measure.
- UI / headings: Inter Tight, semibold (600), `letter-spacing: -0.015em`.
- Code: JetBrains Mono, 14px in blocks, ligatures on. Code blocks have a filename strip + copy button — see `preview/code-block.html`.
- Default radius `--uc-r` (6px). Default shadow `--uc-shadow-1`. No gradients, no scale-on-hover, no backdrop-blur.
- Icons: Lucide, stroke 1.5, currentColor.
