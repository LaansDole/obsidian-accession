# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

(An Obsidian theme: one CSS file loaded into Obsidian's Electron app on macOS. It styles Obsidian's own DOM and CSS variables; it cannot change markup.)

## Stack

Plain CSS (`theme.css` + `manifest.json`), Obsidian community-theme format, with a Style Settings `@settings` block. Chosen by the coordinator (delegated): it is the only format Obsidian loads.

## Users

One owner: a researcher and developer on macOS who uses Obsidian as a local-first second brain. Reads Hermes Memory (an auto-generated, categorised mirror of the AI agent's long-term memory), keeps research notes for a scoping review on LLM multi-agent systems in healthcare, and writes long drafts. Has ADHD: wants the next action and structure obvious, without noise.

## Product Purpose

A personal Obsidian theme that makes three jobs feel native in one vault: scanning categorised memory notes, reading and annotating research notes, and writing long drafts. Success: the owner can tell where they are (memory vs. own notes) at a glance, reads comfortably for long stretches in both light and dark, and can tweak accent, fonts and width without editing CSS.

## Positioning

Built for this vault, not the category: it gives the Hermes Memory mirror (Index, Topics/, Types/ notes with `generated_by: mnemosyne-obsidian-mirror` frontmatter, per-memory date/importance/id meta lines) its own recognisable treatment, which no general theme does.

## Operating Context

- macOS, Obsidian 1.15.x desktop, follows the OS light/dark setting (both modes required).
- Vault: `~/Documents/Obsidian Vault`; Hermes Memory folder regenerated daily at 03:00 by a script; the owner's own notes sit alongside.
- Content: markdown with headings, lists, wikilinks, tags, callouts, tables, code, tasks, frontmatter properties, graph view, canvas.
- Style Settings plugin (1.0.9) installed; Blue Topaz to be removed after this theme ships.

## Capabilities and Constraints

- CSS only; target Obsidian's documented CSS variables and stable classes; no external network loads (fonts self-hosted inside the CSS as base64 or system stacks; Obsidian themes cannot reference local files reliably).
- Must not break Obsidian functionality (editing, live preview, reading view, PDF export, mobile safe).
- Owner preference: prose runs full width; no narrow ch/px measure caps on paragraphs (a Style Settings toggle may offer a readable width, off by default).
- Published as a public GitHub repo under the owner's account, MIT licence.

## Brand Commitments

None beyond the owner's name for the repo. Theme name to be chosen with the visual direction.

## Evidence on Hand

Real content: the vault's Hermes Memory notes (Index, 10 topic notes, 8 type notes; ~100 memories). No screenshots, testimonials or usage claims exist; the README must not invent any.

## Product Principles

1. Orientation first: where am I, what kind of note is this, what matters most.
2. Calm over decoration for long reading; signal reserved for meaning (memory type, importance, tasks).
3. Owner control through Style Settings, not CSS edits.
4. Local-first and dependency-free.

## Accessibility & Inclusion

ADHD-friendly hierarchy (clear headings, scannable lists, low visual noise). Text contrast at least WCAG AA (4.5:1) in both modes.
