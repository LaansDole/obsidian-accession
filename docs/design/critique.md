# Accession: critique, audit and polish record (2026-11-28)

Evidence: the 18 screenshots in `docs/screenshots/` (9 views, light and dark), rendered by `scripts/screenshot.sh` in headless Chrome from the static pages in `preview/` with Obsidian 1.15.1's own stylesheet plus `theme.css`. Obsidian itself was never launched, so anything the static pages cannot show (hover, focus, drag, real CodeMirror measurement, mobile) is checked by reading the CSS, not by looking. That limit is stated per item below.

Mode: Read (notes) inside Operate (the workspace frame). Direction and scope are pinned by the design spec; the review judges the build against that direction and does not reopen it.

## Pass 1: critique against the direction

Looked at: research note (light), callouts (dark), tasks/code/embed (light), Hermes Memory topic (light and dark), Hermes Memory index (light), live preview with outline (dark), quick switcher (light).

Working:

- Frame and column separate cleanly in both modes: buff frame and paper column in light, near-black frame and lifted slate column in dark.
- The accession label is one system. Folder boxes, heading markers, property keys, tag pills, breadcrumb, status bar, callout titles, table heads and memory meta lines share the same mono, letter-spaced, uppercase setting.
- Hermes Memory is recognisable at a glance: running head, catalogue entries with hairlines, meta line as a label, red custody rule plus `HIGH` label for high importance, hairline plus `MEDIUM` for medium.
- The active file and the selected quick-switcher row use the red rule, not a filled blob.
- `[!todo-next]` is the only loud callout; the others are calm and distinguishable by icon and label as well as colour.
- Alternate checkboxes are distinct by glyph, not only by colour.

Issues found and fixed:

1. **Live preview headings sat directly on the following text.** A heading line followed by text with no blank line had no space below it, and the H2 rule touched the paragraph. Fix: heading lines carry bottom padding in the editor; the H2 rule is drawn inside that padding. Padding, not margin, because CodeMirror measures line boxes.
2. **The Hermes Memory card ground read as stray tick marks**, most visibly in dark. The ruling is confined to the margins by design so no line runs through text. Fix: lowered the ruling from 22% to 15% of the blue-grey so it reads as the edge of a ruled card rather than as marks. It stays toggleable.

## Pass 2: audit and polish

Looked at: live preview (light) after the fix, Hermes Memory live preview (dark), the options shot (verdigris accent, sans body, compact density, readable width, colourful folders, light), callouts (light).

- Fix 1 confirmed: space below H1 to H3 in the editor; the H2 rule clears the text.
- Live preview of a memory note keeps bullets and the raw `#importance/...` tag, which is right for an editing view; the custody rule and label styling still apply.
- All five option classes in the options shot visibly change the page.
- **Heading order in the research specimen page** jumped from H2 to H5. Fix: the H5 and H6 specimens now sit under the H4, so the page's outline is sequential. Screenshot scroll offsets adjusted to match.

Automated checks (`python3 -m unittest discover -s tests`): WCAG contrast for the declared text and background pairs in both modes and for every accent option; no `@import` or remote `url()`; every Style Settings id and class is referenced in the CSS body.

Checked in CSS only, not rendered: `:focus-visible` ring, hover transitions (120 to 150ms, `none` under `prefers-reduced-motion`), focus mode, `.is-mobile` rules, `@media print`, canvas cards, tooltips and modals. `display: none` is used three times, each on a decorative element (the footnote separator, and list bullets inside catalogue entries and the index grid).

## Detector

`impeccable detect --json preview/ theme.css`, run once: 43 findings.

False positives, all from Obsidian's own stylesheet (`preview/vendor/app.css`, not part of this theme and not committed), reported once per preview page:

- `marquee` x20: Obsidian's loading and progress-bar animations.
- `dark-glow` x5: a `#ffff00` shadow in Obsidian's stylesheet.
- `side-tab` x5: Obsidian's 5px message borders and loading stripe.
- `overused-font`, `bounce-easing` x2: Obsidian's Inter declaration and its own easings.

False positives from static analysis of the preview pages:

- `low-contrast` x3: the detector resolved colours without the `theme-light`/`theme-dark` body class (set at runtime by `preview/shell.js`) and from the `@media print` tokens. The real token pairs are covered by the contrast tests.
- `cramped-padding` x2 on live-preview code lines: Obsidian pads these lines through a variable; the rendered inset is visible in the live preview screenshots.

Real:

- `skipped-heading` (research.html): fixed, see Pass 2.

Pinned by the spec, kept:

- `side-tab` x4: the 3px red custody rule on high-importance memories. The spec requires importance to be encoded by rule weight and label, not by colour alone; the rule is that encoding. Callouts use a 2px tape edge for the same reason ("left tape + label").

## Deliberate departures from the Impeccable craft floor

Each is pinned by the owner's spec, which takes precedence:

- **Running head above the note title** on Hermes Memory notes. The craft floor bans a kicker above a heading. Here it is the orientation device the spec asks for (memory versus own notes), and it appears on generated notes only.
- **Mono used for labels**, not only for code. The accession label is the spec's signature device.
- **Body text runs the full pane width** by default rather than a 65 to 75ch measure. Owner preference; a readable-width option is provided.
- **System font stacks** rather than a sourced display face. The spec forbids network loads and embedded fonts were not asked for.
- **External-link arrow** is a CSS-drawn glyph, as the spec asks for a non-colour distinction on external links.

## Not verified

- Behaviour inside a running Obsidian (by rule, it was not launched). The preview DOM was written against Obsidian 1.15.1's stylesheet; class names not exercised by the preview pages (canvas, modals, tooltips, mobile) are unrendered.
- Graph view colours: the tokens are set per mode, but no graph was rendered.

# Round 2 (2026-11-29)

Degraded method: single context. The Impeccable critique asks for two isolated assessments; this pass was one reviewer under a fixed budget of eight image views, followed by one detector run. Two of the eight views were contact sheets (phone and print; four snippet shots at 800px each), so fine detail on those is judged at reduced size. The earlier half of round 2 (building the surfaces and the first fixes) was done by a previous session; its fixes are listed below from the diff and the tests, not from memory of its screenshots.

Evidence: the round 2 shots in `docs/screenshots/` (graph, canvas, settings, settings-snippets, command-palette, states, states-tasks, states-settings, mobile, mobile-memory, print, print-memory, snippets-*), light and dark, rendered headless from `preview/`. Obsidian was not launched. Graph is a static SVG replica that reads Obsidian's graph colour classes; it shows tokens, not Obsidian's renderer.

This supersedes the round 1 "Not verified" list for graph, canvas, modals, tooltips, hover and focus states, print and phone width. Behaviour inside a running Obsidian is still unverified.

## Scorecard

Score is 0 to 4 against the direction (4 = nothing to change). "Seen" names the shot this pass looked at; surfaces marked "not viewed" are scored from the CSS and the previous session's fixes only.

| Surface | Seen | Score | Finding | Action |
| --- | --- | --- | --- | --- |
| Graph | dark, before and after | 2, now 3 | Unfocused links used the plain rule colour: about 1.5:1 on the dark ground, the web could not be followed. | Fixed: `--graph-line` is the strong rule (at least 3:1, tested). |
| Canvas | light | 3 | Cards read as filed slips, each canvas colour keeps its edge, group and edge labels are typed labels. The group label sits on a filled chip that is heavier than the group's own outline. | Kept: Obsidian draws the chip; the colour is the group's. |
| Settings, incl. CSS snippets | light; dark crop with forced states | 3, now 3.5 | Backdrop veil, labelled nav groups and the red rule on the open section work. A switched-on toggle in dark had a white thumb on the light accent (about 2.4:1). The preview shows the "No CSS snippets found" row together with three snippets, which a real vault never does. | Fixed: thumb takes the on-accent colour. Preview row kept on purpose (it shows the empty-state copy and the "Learn more" link the owner saw); noted here so the shot is not read as a bug. |
| Toggle focus ring | dark crop | 3, now 4 | The 2px accent ring was present and visible on a switched-off toggle. On a switched-on toggle the ring sat 1px from a track of the same colour. | Fixed: 2px offset on toggles. |
| Command palette | dark | 4 | Same drawer as the quick switcher; selected row has the red rule; hotkeys are legible chips; the page steps back under the veil. | None. |
| Hover and focus states | settings crop only | 3 | Focus ring is the same 2px accent everywhere it was forced. `states` and `states-tasks` not viewed this pass. | None. |
| Print | dark-mode print, contact sheet | 4 | Black ink on white with no frame, from dark mode too; table, callout and tags hold. `print-memory` not viewed this pass. | Fixed earlier in round 2: text printed white from dark mode; the card ground printed. |
| Phone, own note | light, contact sheet | 3 | Heading markers are gone where the margin is too narrow; properties box has square corners. Long property keys truncate (`GENERATED...`), which is Obsidian's column, not the theme's. | None. |
| Phone, Hermes Memory | dark, before and after | 2, now 3 | The card-ground ruling showed as two columns of ticks in the 20px margins. | Fixed: no card ground on a phone. |
| Snippet: cards | not viewed | n/a | In the README shot; scored by the previous session only. | None. |
| Snippet: tag labels | not viewed | n/a | Contrast for every label colour is tested in both modes. | None. |
| Snippet: wide | light, contact sheet | 3 | Table takes the pane, prose keeps its line; header row and zebra rows read as a ledger. | None. |
| Snippet: callout columns | light and dark, contact sheet | 3 | Two callouts and a list sit side by side with even gutters. | None. |
| Snippet: image plates | dark, contact sheet | 3 | Three-up grid with mono plate numbers. The specimen images are light drawings, so they glare a little on the dark page; that is the content, not the snippet. | None. |
| Snippet: typewriter + hide chrome | light, contact sheet | 3 | The active paragraph is clear at once; the chrome is gone. Dimmed lines sit at 42% opacity, below AA by design: the snippet is a writing mode the writer switches on, and the dimming lifts when the editor loses focus. | Kept, stated in the snippet header. |
| Snippet: memory compact | dark, contact sheet | 3 | Meta lines and card ground are gone; entries still separate by hairline and the custody rule. | None. |

## Fixed in round 2

By the previous session, from the first renders (each has a test in `tests/test_theme.py`, `RoundTwoSurfacesTest`):

- **Modal backdrop** was Obsidian's default: now a warm ink veil in light and a black one in dark (`--acc-cover`).
- **Settings**: group titles are accession labels, setting headings use the heading face, the open section carries the red rule.
- **Canvas**: group and edge labels are typed labels.
- **Phone**: heading markers dropped, properties box squared.
- **Print from dark mode**: note text printed white (`color: initial` under a dark colour scheme); now `color-scheme: light` and ink. The Hermes Memory card ground no longer prints.
- **External-link arrow** could wrap to the next line alone; it is now drawn on a no-break space.

By this pass, the top three by impact:

1. **Graph links too faint to follow** (dark most of all). `--graph-line` now uses `--acc-rule-strong`.
2. **Toggles**: thumb of a switched-on toggle takes `--acc-on-accent`; focus ring offset 2px so it clears the filled track.
3. **Card ground on a phone** read as stray ticks; it is off under `.is-phone`.

Re-rendered after these: `graph-*`, `settings*`, `states-settings-*`, `mobile-memory-*`.

## Detector, round 2

`impeccable detect --json preview/ theme.css snippets/`, run once: 59 findings (43 in round 1; three more preview pages). No finding is in `snippets/`. No new class of finding, and none real:

- `marquee` x32, `dark-glow` x8, `side-tab` x5, `bounce-easing` x2, `overused-font` x1: Obsidian's own stylesheet, as in round 1, once per preview page.
- `side-tab` x6: the 3px custody rule on high-importance memories, reported once per page that loads `theme.css`. Pinned by the spec, see above.
- `low-contrast` x3: colours resolved without the runtime `theme-*` body class and through a gradient; the real pairs are covered by the contrast tests.
- `cramped-padding` x2 (draft.html): live-preview code lines, padded through an Obsidian variable.

## Still not verified

- Anything inside a running Obsidian, including the real graph renderer and the real Settings DOM. The toggle rules assume the focusable element is `.checkbox-container`, as Obsidian 1.15.1's stylesheet does.
- `states`, `states-tasks`, `print-memory`, `snippets-cards` and `snippets-readable-width` were rendered but not looked at in this pass.
