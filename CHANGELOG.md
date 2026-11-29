# Changelog

## [1.1.0] - 2026-11-29

### Added

- CSS snippet pack in `snippets/`, eight standalone files that also work under the default theme: `accession-cards`, `accession-wide`, `accession-typewriter`, `accession-tag-labels`, `accession-callout-columns`, `accession-image-plates`, `accession-memory-compact`, `accession-hide-chrome`. Usage is in the README and in each file's header.
- Preview pages and screenshots for surfaces round 1 never rendered: graph view (static replica), Canvas, Settings with the CSS snippets section, command palette, hover and focus states, tooltip, print, phone width, and the snippets.
- `scripts/screenshot.sh` takes phone and print shots and filters by name.

### Fixed

- Modal backdrop is themed in both modes instead of Obsidian's default.
- Settings: group titles are accession labels, the open section carries the red rule.
- Toggles: a switched-on toggle's thumb is legible in dark mode; the focus ring clears the filled track.
- Graph: links use the strong rule colour so they can be followed, most of all in dark.
- Canvas: group and edge labels are typed labels.
- Print and PDF export from dark mode printed white text; it is now black ink on white. The Hermes Memory card ground no longer prints.
- Phone: heading markers and the Hermes Memory card ground are dropped where the margin is too narrow; the properties box keeps square corners.
- The external-link arrow can no longer wrap to the next line on its own.

## [1.0.0] - 2026-11-28

Initial release.

- One `theme.css`, light and dark, system font stacks, no network loads.
- Archive direction: paper column in a buff frame, mono accession labels, red rule for the active item.
- Hermes Memory notes get their own treatment: running head, catalogue entries, custody rule and label for importance, optional card ground.
- Callouts, tables, tasks with alternate checkboxes, code, properties, tags, quick switcher, outline.
- Style Settings options: accent, fonts, density, readable width, colourful folders, focus mode and feature toggles.
- `scripts/graph_colors.py` for graph colour groups, a static preview harness and a headless screenshot script.
