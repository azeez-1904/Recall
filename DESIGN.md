# Recall DESIGN.md

A design spec for the Recall app, so any agent or person building UI stays on brand without reading the whole codebase. Recall is a place to listen to the great books of philosophy read aloud, follow along line by line, unpack hard passages in plain English, answer recall questions, and keep the lines you love.

> Scope note: this is written from the public landing page (`src/pages/NeoLanding.jsx`) and its design tokens, which are verified. The signed in product (reader, Today, notebook, settings) was not read when writing this, so treat the component list as the landing's system and extend it as you confirm the rest.

---

## 1. Visual theme

Warm, literary, and calm. The feel is a dim study at night: a dark ink background, cream text, a single gold accent, and olive greens pulled from a cypress and a reading lamp. It should read like a quiet classic, not a tech product. Confident serif display moments sit next to clean sans body text. Nothing glows, nothing is loud.

Keywords: bookish, nocturnal, warm, composed, high contrast, unhurried.

---

## 2. Color palette and roles

Core tokens (defined on the page wrapper `.nl` as CSS variables):

- `--ink: #100904` — primary background, deep near black brown. The canvas everything sits on.
- `--cream: #ffedd7` — primary text and the wordmark. Warm off white.
- `--gold: #ffd75e` — the one accent. Primary buttons, the trailing dot in the wordmark, active and highlighted states, serif section labels.
- `--green: #56702f` — the brand mark green (olive). Used in the logo and as a quiet structural accent.

Supporting greens and neutrals (used in gradients and sections):

- Olive darks for section backgrounds: `#243318`, `#33451f`, `#1c2714`, `#141c0e`, `#121a0e`, `#0d130a`.
- Ink variants for cards and panels: `rgba(16,9,4,0.5)` card fill, `#141b10` menu panel, `#231a06` text on gold.
- Sage text for coach and plain English notes: `#cfe3b0`, with `rgba(188,211,142,.5)` left border accents.
- Cream at reduced alpha for secondary text: `rgba(255,237,215,0.84)` body, `0.66` muted, `0.6` fine print.

Rules:
- Gold is the only accent. Do not introduce a second accent hue. If something needs emphasis, use gold, weight, or the serif italic, not a new color.
- Text on gold is always the dark ink brown `#231a06` or `--ink`, never white.
- Backgrounds are built from radial gradients between two or three of the olive and ink darks, not flat fills, to give sections depth.
- Never use purple, blue gradients, neon, or pure black `#000`. The dark is always the warm ink brown.

---

## 3. Typography

Three families, loaded from Google Fonts at runtime:

- **Archivo** (sans) — everything structural. Display headings use weight 800 to 900 with `font-stretch: 125%` (expanded), tight letter spacing around `-0.02em` to `-0.03em`, and line height near 0.9 to 1.0. This is the brand's muscle: big, wide, confident.
- **Instrument Serif** (serif, italic) — the quiet voice. Section labels or "kickers" are serif italic in gold. Reading passages, quotes, plain English rewrites, and the coach voice are serif. It signals the literary, human side.
- **JetBrains Mono** (mono) — available but used sparingly. Do not use mono for decorative counters or stat chips (see don'ts).

Hierarchy:
- Display heading (`.disp`): Archivo 800, expanded, `clamp(34px, 5.5vw, 74px)`, cream.
- Wordmark: Archivo 900, expanded, up to `clamp(52px, 12.5vw, 168px)`, with the final `.` in gold.
- Kicker (`.kick`): Instrument Serif italic, `clamp(18px, 1.8vw, 22px)`, gold.
- Body (`.body`): Archivo 500, `clamp(15px, 1.4vw, 18px)`, cream at 84 percent.
- Reading line (`.page-line`): Instrument Serif, ~19px, 1.75 line height.

---

## 4. Component styles

- **Nav**: a fixed pill at the top, centered, `border-radius: 999px`, `width: min(1040px, calc(100% - 26px))`. Solid dark fill `rgba(13,15,10,.82)`, thin warm border `rgba(255,237,215,.14)`, soft drop shadow. Brand mark and name on the left, quiet links in the middle, a gold pill call to action on the right, a hamburger on small screens. (Note: an earlier liquid glass version was tried and removed. Keep the nav a plain solid pill.)
- **Primary button** (`.btn-gold`): gold fill, ink text, weight 700, `border-radius: 999px`, lifts 2px on hover. This is the main call to action everywhere.
- **Ghost button** (`.btn-ghost`): transparent, 1px cream border at 40 percent, cream text, subtle fill on hover. The secondary action.
- **Card / demo panel** (`.demo`): fill `rgba(16,9,4,0.5)`, 1px cream border at 14 percent, `border-radius: 18px`, generous padding, a deep soft shadow `0 34px 70px -34px rgba(0,0,0,.85)`.
- **Section label block** (`.feat`): a 2px gold left border with a serif title and a small muted meta line. Use this quiet left border pattern for accents instead of boxes or chips.
- **Comparison** (`.vs`): plain two line contrast, "A plain audiobook: ..." in muted cream over "Recall: ..." in cream with a gold lead. No checkmarks, no crosses, no colored pills. Plain lines only.
- **Mobile menu**: a right side sheet `#141b10`, large serif-free links, a gold button pinned to the bottom.

---

## 5. Layout

- Full height sections: most landing sections are `min-height: 100svh` and center their content, so the page reads as a sequence of calm full screens.
- Max content width around 1180px, generous side padding using `clamp()`.
- Feature sections use a two column split grid (`.split`), text on one side, a live demo card on the other, alternating sides down the page. Collapses to one column under 900px.
- Content is left aligned and roomy. Let whitespace breathe. Avoid dense grids and tight stacks.

---

## 6. Depth and elevation

- Depth comes from radial gradient backgrounds and long soft shadows, not borders or bright edges.
- Cards float with large, very soft, low opacity shadows (big blur, negative spread). No hard 1px drop shadows.
- Scrims: hero and carousel sections lay warm ink gradients over imagery so cream text always has contrast. When text sits on a photo, add a scrim rather than a box.
- Borders are thin and warm (cream at 12 to 22 percent), never bright white.

---

## 7. Do's and don'ts

Do:
- Keep gold as the single accent.
- Use Instrument Serif italic for the quiet, human, literary moments.
- Build backgrounds from warm ink and olive gradients.
- Let sections be full height and calm.
- Use thin warm borders and long soft shadows.

Don't (these are the Recall "unslop" rules, follow them):
- No mono numeric counters or stat chips as decoration.
- No chip or badge pills for labels. Use the serif kicker or the gold left border instead.
- No decorative diamonds, sparkles, or emoji in UI labels.
- No em dashes in copy. Use plain sentences.
- No checkmark or cross icons in comparisons. Plain lines.
- No liquid glass, backdrop blur refraction, or frosted effects on the nav. It renders unreliably and was removed. Solid pill only.
- No purple, no blue gradient, no neon, no pure black.
- No AI generated looking hero clutter. One strong wordmark, one tagline, two buttons.

---

## 8. Responsive behavior

- Mobile first care on the hero: strengthen the bottom scrim so cream text stays readable over the photo, scale the wordmark down with `clamp()`, pin the library copy near the top with a top down scrim.
- Nav links hide under 860px and become a hamburger sheet.
- Split grids collapse to one column under 900px.
- Use `svh` units for full height sections so mobile browser chrome does not clip them.
- Type scales with `clamp()` everywhere, so nothing needs per breakpoint font sizes.

---

## 9. Agent prompt guide

When asked to build or restyle a Recall screen, prompt the agent like this:

> Build this as part of Recall, a warm literary philosophy listening app. Dark warm ink background (`#100904`), cream text (`#ffedd7`), one gold accent (`#ffd75e`), olive green structure (`#56702f`). Headings in Archivo, heavy and expanded with tight letter spacing. Quiet labels, quotes, and reading text in Instrument Serif italic. Primary actions are gold pills with ink text; secondary actions are ghost buttons with thin cream borders. Cards are dark translucent panels with long soft shadows and thin warm borders. Sections are full height and calm, backgrounds are warm radial gradients. No second accent color, no chips or badges, no mono counters, no emoji in labels, no em dashes, no glass or blur effects, no pure black or blue or purple. It should feel like a quiet study at night, not a tech product.

Reference implementation: `src/pages/NeoLanding.jsx` (the landing at `/welcome` and `/new`). Its `CSS` template string holds the full token and component set.
