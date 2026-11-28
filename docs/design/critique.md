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
