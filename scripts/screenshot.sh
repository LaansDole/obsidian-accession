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

PACK="snippets=cards+wide+tag-labels+callout-columns+image-plates"

# name | page | options (see preview/shell.js) | kind
#   kind: empty = desktop window ($SIZE); phone = 390x844 viewport; print = print to PDF
#   (@media print), first page rasterised with sips.
SHOTS=(
  "research|research.html||"
  "research-callouts|research.html|scroll=1300|"
  "research-tasks|research.html|scroll=2210|"
  "draft-live-preview|draft.html|outline|"
  "memory-topic|memory-topic.html||"
  "memory-topic-live-preview|memory-topic-edit.html||"
  "memory-index|memory-index.html||"
  "quick-switcher|draft.html|prompt|"
  "options|research.html|class=accession-accent-verdigris+accession-colourful-folders+accession-readable-width+accession-body-sans+accession-density-compact|"
  "command-palette|draft.html|palette|"
  "settings|research.html|settings|"
  "settings-snippets|research.html|settings=430|"
  "graph|graph.html||"
  "canvas|canvas.html||"
  "states|research.html|force|"
  "states-tasks|research.html|scroll=2210,force|"
  "states-settings|research.html|settings=430,force|"
  "mobile|research.html|mobile|phone"
  "mobile-memory|memory-topic.html|mobile|phone"
  "print|research.html|print|print"
  "print-memory|memory-topic.html|print|print"
  "snippets-cards|snippets.html|$PACK|"
  "snippets-wide|snippets.html|$PACK,scroll=560|"
  "snippets-plates|snippets.html|$PACK,scroll=1400|"
  "snippets-readable-width|snippets.html|$PACK,scroll=560,class=accession-readable-width|"
  "snippets-memory-compact|memory-topic.html|snippets=memory-compact|"
  "snippets-typewriter|draft.html|snippets=typewriter+hide-chrome|"
)

chrome() {
  # --allow-file-access-from-files lets shell.js read the stylesheets' rules for the "force" option.
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --no-first-run --no-default-browser-check \
    --allow-file-access-from-files --user-data-dir="$PROFILE" --force-device-scale-factor=1 \
    --virtual-time-budget=2000 "$@" >/dev/null 2>&1
}

for shot in "${SHOTS[@]}"; do
  IFS='|' read -r name page options kind <<<"$shot"
  [[ -z "$FILTER" || "$name" == *"$FILTER"* ]] || continue
  for mode in light dark; do
    hash="$options"
    [ "$mode" = dark ] && hash="dark${options:+,$options}"
    url="file://$ROOT/preview/$page#$hash"
    png="$OUT/$name-$mode.png"
    case "$kind" in
      print)
        chrome --no-pdf-header-footer --print-to-pdf="$PROFILE/print.pdf" "$url"
        sips -s format png -Z 1584 "$PROFILE/print.pdf" --out "$png" >/dev/null
        ;;
      phone)
        # Headless Chrome will not open a window narrower than 500px, so the page is framed at
        # 390x844 in the middle of a wider window and sips crops the frame out (it crops centred).
        frame="$PROFILE/phone.html"
        printf '<!doctype html><body style="margin:0"><iframe src="%s" style="display:block;margin:0 auto;border:0;width:390px;height:844px"></iframe>' "$url" >"$frame"
        chrome --window-size=600,844 --screenshot="$png" "file://$frame"
        sips -c 844 390 "$png" >/dev/null
        ;;
      *)
        chrome --window-size="$SIZE" --screenshot="$png" "$url"
        ;;
    esac
    echo "$png"
  done
done
