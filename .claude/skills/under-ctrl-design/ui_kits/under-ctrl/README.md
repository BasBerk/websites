# Under CTRL — UI kit

A high-fidelity, click-through recreation of the **redesigned** under-ctrl.com — clean editorial, slightly nerdy, code as a first-class surface.

Open `index.html` to see the prototype. Three screens are wired up:

1. **Home** — feed of posts + notes with filter chips
2. **Post** — single article view with TOC sidebar, reading bar, callouts, code blocks
3. **Notes** — short-form list

Components (`*.jsx`) are written as small, focused, mostly-cosmetic React components — they're meant to be lifted into real designs, not run as production code.

| File | What it is |
|---|---|
| `index.html` | Loads tokens + Lucide + Babel + all components, mounts `<App/>` |
| `App.jsx` | Top-level router (3 fake screens), reading bar, theme toggle |
| `Header.jsx` | Nav bar — logo lockup, sections, search, theme toggle |
| `Footer.jsx` | Author lockup + channels |
| `Hero.jsx` | Home-page intro stripe |
| `PostCard.jsx` | Feed item — meta strip, title, excerpt, tags |
| `NoteRow.jsx` | Compact list row for /notes |
| `PostMeta.jsx` | Date · read-time · kind separators |
| `TagPill.jsx` | Uppercase tag chip |
| `FilterChips.jsx` | Pill-style segmented filter |
| `CodeBlock.jsx` | Filename strip + copy + tokenized `<pre>` |
| `Callout.jsx` | Note / pro-tip / warn / danger admonition |
| `Toc.jsx` | Right-rail table of contents (sticky) |
| `Article.jsx` | Single-post layout shell |
| `ReadingBar.jsx` | 1px scroll progress at the top of viewport |
| `IconButton.jsx` | Square ghost button wrapping a Lucide icon |

> ## Visual ground rules
> - Tokens live in `../../colors_and_type.css`. Do not introduce new colors.
> - Lucide for all icons (`stroke-width: 1.5`, `currentColor`).
> - No gradients, no scale-on-hover, no fixed nav, no backdrop-blur.
> - Code block layout (filename strip + copy) is **the** signature component — keep its proportions exactly as built.
