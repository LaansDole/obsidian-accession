# Accession

An Obsidian theme set in an archive reading room. The frame (sidebars, tab bar, ribbon, status bar) is archival-box buff; the note is acid-free paper. There is one accent, conservation red, and one recurring device: the **accession label**, a small mono uppercase tag used for folder boxes, heading levels, property keys, tags and memory meta lines.

Light and dark, following the OS setting. One `theme.css`, no build step, no network requests.

| Light | Dark |
| --- | --- |
| ![Research note, light](docs/screenshots/research-light.png) | ![Research note, dark](docs/screenshots/research-dark.png) |
| ![Callouts, light](docs/screenshots/research-callouts-light.png) | ![Callouts, dark](docs/screenshots/research-callouts-dark.png) |
| ![Tasks, code and embed, light](docs/screenshots/research-tasks-light.png) | ![Tasks, code and embed, dark](docs/screenshots/research-tasks-dark.png) |
| ![Hermes Memory topic, light](docs/screenshots/memory-topic-light.png) | ![Hermes Memory topic, dark](docs/screenshots/memory-topic-dark.png) |
| ![Hermes Memory index, light](docs/screenshots/memory-index-light.png) | ![Hermes Memory index, dark](docs/screenshots/memory-index-dark.png) |
| ![Live preview with outline, light](docs/screenshots/draft-live-preview-light.png) | ![Live preview with outline, dark](docs/screenshots/draft-live-preview-dark.png) |
| ![Quick switcher, light](docs/screenshots/quick-switcher-light.png) | ![Quick switcher, dark](docs/screenshots/quick-switcher-dark.png) |
| ![Settings, CSS snippets, light](docs/screenshots/settings-snippets-light.png) | ![Settings, CSS snippets, dark](docs/screenshots/settings-snippets-dark.png) |
| ![Canvas, light](docs/screenshots/canvas-light.png) | ![Canvas, dark](docs/screenshots/canvas-dark.png) |
| ![Graph view replica, light](docs/screenshots/graph-light.png) | ![Graph view replica, dark](docs/screenshots/graph-dark.png) |
| ![Snippets: cards and tag labels, light](docs/screenshots/snippets-cards-light.png) | ![Snippets: cards and tag labels, dark](docs/screenshots/snippets-cards-dark.png) |

The screenshots are rendered from the static pages in `preview/` (synthetic content), not captured from Obsidian. More in [`docs/screenshots/`](docs/screenshots/).

## Install

Requires Obsidian 1.13.0 or later.

1. Create the folder `<vault>/.obsidian/themes/Accession/`.
2. Copy `theme.css` and `manifest.json` into it.
3. In Obsidian: Settings > Appearance > Themes, choose **Accession**.

Options need the [Style Settings](https://github.com/mgmeyers/obsidian-style-settings) plugin. Without it the theme runs on its defaults.

## Style Settings

Settings > Style Settings > Accession.

| Option | id | Values | Default |
| --- | --- | --- | --- |
| Accent | `accession-accent` | Conservation red, Archival blue, Verdigris, Ochre | Conservation red |
| Colourful top-level folders | `accession-colourful-folders` | on / off. Each top-level folder label gets its own muted hue. | off |
| Body font | `accession-body-font` | Ledger serif (Iowan Old Style), System sans, Charter | Ledger serif (Iowan Old Style) |
| Heading font | `accession-heading-font` | Ledger serif (Iowan Old Style), System sans, Charter | Ledger serif (Iowan Old Style) |
| Note text size offset | `accession-font-size-offset` | -2 to 4 px, added to Obsidian's font size, notes only | 0 |
| Readable line width | `accession-readable-width` | on / off. On caps the note column at about 46rem. | off (prose runs full width) |
| Density | `accession-density` | Comfortable, Compact | Comfortable |
| Focus mode | `accession-focus-mode` | on / off. Dims sidebars, ribbon and status bar until hovered or focused. | off |
| Hide heading level markers | `accession-no-heading-markers` | on / off. Removes the H1 to H3 labels in the margin. | off |
| Hide file explorer box labels | `accession-no-box-labels` | on / off. Top-level folders become ordinary folders. | off |
| Hide Hermes Memory card ground | `accession-no-card-ground` | on / off. Removes the faint ruling beside Hermes Memory notes. | off |
| Hide active line hint | `accession-no-active-line` | on / off. Removes the faint tint on the cursor line. | off |

Every accent has separate light and dark values; the test suite checks each against WCAG AA (4.5:1).

## Callouts

The built-in callouts keep their meaning and get a tape edge and a mono label. Five more are added:

```markdown
> [!source]
> Where a claim comes from.

> [!provenance]
> How a figure was obtained; what is known and what is inferred.

> [!memory]
> Something the agent's memory already holds.

> [!finding]
> A result worth keeping.

> [!todo-next]
> The one next action. This is the only loud callout: use one per note.
```

## Checkboxes

Works in reading view and live preview.

| Syntax | Meaning |
| --- | --- |
| `- [ ]` | open |
| `- [x]` | done (red tick, struck through) |
| `- [/]` | in progress |
| `- [!]` | important |
| `- [>]` | deferred |
| `- [<]` | scheduled |
| `- [?]` | question |
| `- [*]` | star |
| `- [i]` | info |
| `- [-]` | cancelled |

## Hermes Memory

Notes whose frontmatter carries `cssclasses: [hermes-memory, hermes-memory-<kind>]` (kind is `index`, `topic` or `type`) get their own treatment, in reading view and live preview:

- A running head above the title: `HERMES MEMORY - READ-ONLY MIRROR`, and a faint ruled card ground beside the column.
- Each list item that ends in an italic meta line becomes a catalogue entry, with the meta line set as an accession label.
- Importance is read from a tag in the meta line and never shown by colour alone:
  - `#importance/high`: a red custody rule on the left and a `HIGH` label.
  - `#importance/medium`: a hairline rule and a `MEDIUM` label.
  - `#importance/low`: muted text and a `LOW` label.
- The index note lays its topic and type lists out as a two-column drawer grid on wide panes.
- The top-level `Hermes Memory` folder in the file explorer is labelled `MIRROR` in blue-grey.

The classes and tags are written by the mnemosyne-obsidian-mirror script. Any note can opt in by adding the same `cssclasses`.

## CSS snippets

Eight optional snippets live in [`snippets/`](snippets/). Each file stands alone, starts with a comment that says what it does and how to use it, and uses Obsidian's own variables, so it also works under the default theme.

To install: copy the files you want into `<vault>/.obsidian/snippets/` (Settings > Appearance > CSS snippets has a button that opens the folder), press the reload button there, and switch each one on.

| Snippet | What it does | How to enable | How to use |
| --- | --- | --- | --- |
| `accession-cards.css` | Top-level lists become a responsive grid of filed slips. Reading view. | Per note | Frontmatter `cssclasses: cards`, then write ordinary lists. Nested items sit inside their slip. |
| `accession-wide.css` | Tables, embeds, images and canvas embeds use the full pane while prose keeps its line width. Tables get a sticky header row and zebra rows. | Per note | Frontmatter `cssclasses: wide`. The break-out shows when a line width is on (Readable line width). |
| `accession-typewriter.css` | In the editor, dims every line except the one being written. Lifts when the editor loses focus. | Global | Switch the snippet on to write, off to stop. |
| `accession-tag-labels.css` | `#todo`, `#idea`, `#question`, `#source` and `#status/*` get their own label colour and a mark in front (square, asterisk, question mark, section sign, diamond). | Global | Write the tags as usual. |
| `accession-callout-columns.css` | A `[!columns]` callout lays its children side by side; they stack on a narrow pane. | Global | `> [!columns]`, then nested callouts or lists separated by a blank `>` line. `[!columns\|titled] Title` keeps a title. |
| `accession-image-plates.css` | An embedded image with alt text gets a caption with a mono plate number. With `plates`, consecutive images form a grid. | Global for captions, per note for the grid | `![[sheet.png\|Caption text]]`. For the grid: frontmatter `cssclasses: plates` and the images on consecutive lines. |
| `accession-memory-compact.css` | Hermes Memory notes as a dense skim: meta lines and the card ground are hidden. | Global, only touches `.hermes-memory` notes | Switch on to skim, off to read in full. |
| `accession-hide-chrome.css` | Ribbon icons, tab bar and header icons and the status bar fade out until hovered or focused by keyboard. Desktop only. | Global | Switch on for calm mode. Every control keeps its place. |

`cssclasses` values can be combined: `cssclasses: [cards, wide, plates]`.

| Light | Dark |
| --- | --- |
| ![Wide table and callout columns, light](docs/screenshots/snippets-wide-light.png) | ![Wide table and callout columns, dark](docs/screenshots/snippets-wide-dark.png) |
| ![Image plates, light](docs/screenshots/snippets-plates-light.png) | ![Image plates, dark](docs/screenshots/snippets-plates-dark.png) |
| ![Typewriter and hide chrome, light](docs/screenshots/snippets-typewriter-light.png) | ![Typewriter and hide chrome, dark](docs/screenshots/snippets-typewriter-dark.png) |
| ![Memory compact, light](docs/screenshots/snippets-memory-compact-light.png) | ![Memory compact, dark](docs/screenshots/snippets-memory-compact-dark.png) |

Known limits, also stated in each file: plate captions need a vault embed (`![[...]]`), and plate numbers count the images Obsidian has rendered, so they can restart in a very long note. In the editor, nested forms of the tag labels are only certain for `#status/*`.

## Graph colours

The theme sets the graph node, line and text colours for both modes. To colour nodes by memory topic, run:

```sh
python3 scripts/graph_colors.py --vault "/path/to/vault" --dry-run   # print the result, write nothing
python3 scripts/graph_colors.py --vault "/path/to/vault"
```

It reads topic names from `$HERMES_HOME/mnemosyne-obsidian/categories.json` (override with `--categories`) and merges colour groups into `<vault>/.obsidian/graph.json`: one per topic note, one for `Hermes Memory/Types`, one for the index. Every other key in `graph.json` and every colour group outside `Hermes Memory/` is kept. Running it twice changes nothing. Close the graph view first: Obsidian rewrites `graph.json` when a graph tab closes.

Python 3 standard library only.

## Other details

| Detail | How to use it |
| --- | --- |
| Heading level markers | H1 to H3 show a small label in the margin, in the editor and reading view. Toggle: Hide heading level markers. |
| H4 to H6 | Set in letter-spaced small caps automatically. |
| File explorer as a finding aid | Top-level folders are ruled, labelled boxes; the active file has a red rule on the left. Toggle: Hide file explorer box labels. |
| Links | Internal links are solid, unresolved links dashed and blue-grey, external links end in a small arrow. |
| Tags | `#tag` renders as an accession label. |
| Highlights | `==text==` gets a translucent wash in the accent colour. |
| Tables | Ruled rows, tabular numerals, a double rule under the last row. |
| Embeds | `![[Note#Heading]]` sits in a hairline frame with a label. |
| Horizontal rule | `---` renders as a double rule. |
| Properties | Keys are set as accession labels. |
| Active line hint | A faint tint on the cursor line in the editor. Toggle: Hide active line hint. |
| Caret and selection | Use the accent colour. |
| Outline | Shows each heading's level number. |
| Quick switcher and command palette | Styled as a catalogue drawer; the selected row has the red rule. |
| Canvas | Cards are styled as filed slips; a card's own canvas colour is kept. Group and edge labels are typed labels. |
| Settings | Section groups are labelled like folder boxes; the open section has the red rule. |
| Modal backdrop | A warm ink veil in light, a black one in dark, so the page behind steps back. |
| Focus mode | Dims everything but the note. Toggle: Focus mode. |
| PDF export and print | Black ink on white, no frame, in light and in dark mode. |
| Phone | Heading markers are dropped where the margin is too narrow; the properties box keeps square corners. |
| Reduced motion | Hover transitions are 150ms at most and removed under the OS reduce-motion setting. |

## No network

`theme.css` contains no `@import` and no remote `url()`. Fonts are system stacks: Iowan Old Style, Palatino or Charter for text, the system sans for the interface, SF Mono or Menlo for code and labels. The test suite enforces this.

## Development

```sh
python3 -m unittest discover -s tests     # manifest, no-network, Style Settings wiring, contrast, snippets, graph script, README
OBSIDIAN_APP_CSS=/path/to/obsidian/app.css scripts/screenshot.sh   # headless Chrome, writes docs/screenshots/
scripts/screenshot.sh print              # only the shots whose name contains "print"
```

`preview/` holds static replicas of the Obsidian workspace DOM. Obsidian's own stylesheet is not redistributable; the screenshot script copies it from `$OBSIDIAN_APP_CSS` into the gitignored `preview/vendor/`.

Options in the page URL (see the top of `preview/shell.js`) render the surfaces a static page cannot reach on its own: `settings` and `palette` open those modals, `force` copies every `:hover` and `:focus-visible` rule onto a class so those states can be photographed, `mobile` builds the phone shell in a 390px frame, and `print` prints the note to PDF under `@media print`. The graph page is a static SVG replica that reads Obsidian's graph colour classes; it shows the tokens, not Obsidian's renderer.

## Licence

MIT. See [LICENSE](LICENSE).
