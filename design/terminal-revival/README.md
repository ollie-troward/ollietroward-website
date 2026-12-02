# Terminal Revival: design reference

Source: the Terminal artboard from Ollie's design canvas, exported 1 December 2026.

- `homepage.html`: static render of the artboard. Open it in a browser; this is the reference to match.
- `Terminal.dc.html`: the original canvas source, kept for provenance. It needs the canvas runtime, so don't build from it directly.

## Tokens

| Token | Value | Use |
|---|---|---|
| `bg` | `#0E1116` | Page background |
| `surface` | `#151A22` | Cards, terminal panel |
| `border` | `#242B36` | Section rules, card borders |
| `border-subtle` | `#1C222C` | Post list dividers |
| `text` | `#E6EDF3` | Primary text |
| `text-muted` | `#AEB7C2` | Body copy, nav links |
| `text-faint` | `#8B949E` | Dates, footer |
| `dot` | `#3A4250` | Terminal window dots |
| `accent` | `#7EE787` | Prompt `$`, cursor, links (hover `#B4F5BA`) |

Category colours: leadership `#79C0FF`, practice `#7EE787`, modding `#FFA657`, wellbeing `#D2A8FF`, notes `#8B949E`. The canvas offers these four as alternative accents too.

## Type

- Body and headings: Inter 400/500/600. H1 54px, line-height 1.08, weight 600, letter-spacing -0.02em. Lead copy 18px/1.6.
- Mono: JetBrains Mono 400/500/700 for nav, prompts, labels, dates, terminal panel, footer.
- Self-host both (for example `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono`); no Google Fonts requests in production.

## Layout

- Content max-width 1080px, horizontal padding 32px.
- Hero: two columns that wrap; copy plus the `cat now.txt` terminal panel (radius 12px).
- `$ ls ./writing`: category cards in a grid, `minmax(220px, 1fr)`, radius 10px.
- `$ git log --oneline posts`: date (mono, 110px), title (18px, 600), `#category` tag in its colour. Drafts show `draft` in orange; on the live site drafts are not shown at all.
- Footer: `exit 0 · © Ollie Troward`, links to LinkedIn, GitHub, RSS.

## Differences from the brief (the brief wins)

- Nav shows `/projects` and `/cv`. These are not in the brief; ask Ollie before adding them.
- Category cards show four categories; `notes` is missing. Ask whether notes gets a card or stays list-only.
- The terminal panel is `aria-hidden` in the mock. On the site the `now.txt` content must be readable text, not hidden from assistive technology.
- `now.txt` content should come from one editable data file (for example `src/data/now.ts`), so it can be updated from a phone with a one-line pull request.
- The mock's links are `#`; wire them to real routes.
