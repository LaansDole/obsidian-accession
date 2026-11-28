#!/usr/bin/env bash
# Render the preview pages in headless Chrome (light + dark) into docs/screenshots/.
# Nothing is shown on screen: Chrome runs with --headless=new and Obsidian is never launched.
#
#   scripts/screenshot.sh                 render every shot
#   scripts/screenshot.sh memory          render only shots whose name contains "memory"
#   OUT=/tmp/shots SIZE=1440,2400 scripts/screenshot.sh research
#
# Obsidian's own stylesheet is not redistributable, so it is copied from $OBSIDIAN_APP_CSS
# into the gitignored preview/vendor/ folder.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
APP_CSS="${OBSIDIAN_APP_CSS:-$HOME/.hermes/cache/obsidian-theme/obs-app/app.css}"
OUT="${OUT:-$ROOT/docs/screenshots}"
SIZE="${SIZE:-1440,900}"
FILTER="${1:-}"

[ -x "$CHROME" ] || { echo "Chrome not found at: $CHROME (set CHROME=...)" >&2; exit 1; }
[ -f "$APP_CSS" ] || { echo "Obsidian app.css not found at: $APP_CSS (set OBSIDIAN_APP_CSS=...)" >&2; exit 1; }

mkdir -p "$ROOT/preview/vendor" "$OUT"
cp "$APP_CSS" "$ROOT/preview/vendor/app.css"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

# name | page | options (see preview/shell.js)
SHOTS=(
  "research|research.html|"
  "research-callouts|research.html|scroll=1300"
  "research-tasks|research.html|scroll=2210"
  "draft-live-preview|draft.html|outline"
  "memory-topic|memory-topic.html|"
  "memory-topic-live-preview|memory-topic-edit.html|"
  "memory-index|memory-index.html|"
  "quick-switcher|draft.html|prompt"
  "options|research.html|class=accession-accent-verdigris+accession-colourful-folders+accession-readable-width+accession-body-sans+accession-density-compact"
)

for shot in "${SHOTS[@]}"; do
  IFS='|' read -r name page options <<<"$shot"
  [[ -z "$FILTER" || "$name" == *"$FILTER"* ]] || continue
  for mode in light dark; do
    hash="$options"
    [ "$mode" = dark ] && hash="dark${options:+,$options}"
    "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
      --user-data-dir="$PROFILE" --force-device-scale-factor=1 --window-size="$SIZE" \
      --virtual-time-budget=2000 --screenshot="$OUT/$name-$mode.png" \
      "file://$ROOT/preview/$page#$hash" >/dev/null 2>&1
    echo "$OUT/$name-$mode.png"
  done
done
