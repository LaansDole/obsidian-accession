#!/usr/bin/env python3
"""Colour Obsidian's graph view by Hermes Memory topic.

Reads the topic names from the mnemosyne-obsidian-mirror rules file and merges one
colour group per topic note, one for the Types folder and one for the index note
into <vault>/.obsidian/graph.json. Every other key in graph.json and every colour
group outside "Hermes Memory/" is left exactly as it was.

    python3 scripts/graph_colors.py --vault "/path/to/vault" --dry-run
    python3 scripts/graph_colors.py --vault "/path/to/vault"

Close the graph view (or Obsidian) first: Obsidian rewrites graph.json when a graph
tab closes and would overwrite the change.
"""
import argparse
import json
import os
import re
import sys
from pathlib import Path

FOLDER = "Hermes Memory"
INDEX_NOTE = "Hermes Memory Index"
GENERAL = "General"  # the mirror's catch-all topic; it is not listed in the rules file
OWNED_PREFIX = 'path:"%s/' % FOLDER

# Twelve hues at one lightness and chroma (OKLCH 0.66 / 0.115), ordered so neighbours
# in the list sit far apart on the wheel. Mid-tone, so they read on paper and on slate.
TOPIC_PALETTE = [
    0xC58043, 0x5AA66C, 0x5897D6, 0xBA77B4, 0xA39335, 0x00A8A8,
    0x9185D4, 0xCF7475, 0x829E4B, 0x28A0C7, 0xA87DC7, 0x27A98E,
]
TYPES_COLOUR = 0x6D8AA3  # the theme's archival blue-grey
INDEX_COLOUR = 0xCB473F  # the theme's conservation red


def safe_filename(name):
    """Same rule the mirror uses to turn a topic name into a note filename."""
    cleaned = re.sub(r'[\\/:*?"<>|#^\[\]]', "-", name).strip(" .")
    return cleaned or "Untitled"


def group(path, rgb):
    return {"query": 'path:"%s/%s"' % (FOLDER, path), "color": {"a": 1, "rgb": rgb}}


def build_groups(topics):
    names = list(dict.fromkeys(list(topics) + [GENERAL]))
    groups = [
        group("Topics/%s.md" % safe_filename(name), TOPIC_PALETTE[i % len(TOPIC_PALETTE)])
        for i, name in enumerate(names)
    ]
    return groups + [group("Types", TYPES_COLOUR), group("%s.md" % INDEX_NOTE, INDEX_COLOUR)]


def merge(graph, groups):
    """A copy of `graph` whose Hermes Memory colour groups are replaced by `groups`."""
    kept = [g for g in graph.get("colorGroups", []) if not str(g.get("query", "")).startswith(OWNED_PREFIX)]
    return {**graph, "colorGroups": kept + groups}


def read_topics(path):
    rules = json.loads(Path(path).read_text(encoding="utf-8"))
    return [topic["name"] for topic in rules.get("topics", [])]


def main(argv=None):
    hermes_home = Path(os.environ.get("HERMES_HOME", Path.home() / ".hermes"))
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--vault", required=True, help="path to the Obsidian vault")
    parser.add_argument("--categories", default=str(hermes_home / "mnemosyne-obsidian" / "categories.json"),
                        help="topic rules JSON (default: $HERMES_HOME/mnemosyne-obsidian/categories.json)")
    parser.add_argument("--dry-run", action="store_true", help="print the result, write nothing")
    args = parser.parse_args(argv)

    config = Path(args.vault).expanduser() / ".obsidian"
    if not config.is_dir():
        print("error: %s is not an Obsidian vault (no .obsidian folder)" % args.vault, file=sys.stderr)
        return 1
    target = config / "graph.json"
    graph = json.loads(target.read_text(encoding="utf-8")) if target.exists() else {}
    merged = merge(graph, build_groups(read_topics(Path(args.categories).expanduser())))
    output = json.dumps(merged, indent=2, ensure_ascii=False) + "\n"

    if args.dry_run:
        print(output, end="")
        return 0
    target.write_text(output, encoding="utf-8")
    print("wrote %d colour groups to %s" % (len(merged["colorGroups"]), target))
    return 0


if __name__ == "__main__":
    sys.exit(main())
