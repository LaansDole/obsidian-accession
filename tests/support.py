"""Shared helpers for the Accession test suite (stdlib + PyYAML only)."""
import re
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
THEME = ROOT / "theme.css"

SETTINGS_RE = re.compile(r"/\*\s*@settings\s*(.*?)\*/", re.S)
COMMENT_RE = re.compile(r"/\*.*?\*/", re.S)
BLOCK_RE = re.compile(r"([^{}]+)\{([^{}]*)\}")
HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


def theme_source():
    return THEME.read_text(encoding="utf-8")


def settings():
    """The parsed Style Settings YAML document."""
    match = SETTINGS_RE.search(theme_source())
    assert match, "theme.css has no /* @settings */ block"
    return yaml.safe_load(match.group(1))


def css_body():
    """theme.css with every comment (including @settings) removed."""
    return COMMENT_RE.sub("", theme_source())


def custom_properties(selector, css=None):
    """Custom properties declared in blocks whose selector list contains exactly `selector`.

    Reads theme.css unless comment-free `css` is given."""
    found = {}
    for selectors, declarations in BLOCK_RE.findall(css_body() if css is None else css):
        if selector not in [s.strip() for s in selectors.split(",")]:
            continue
        for declaration in declarations.split(";"):
            name, _, value = declaration.partition(":")
            if name.strip().startswith("--"):
                found[name.strip()] = value.strip()
    return found


def _channel(value):
    value /= 255
    return value / 12.92 if value <= 0.04045 else ((value + 0.055) / 1.055) ** 2.4


def luminance(hex_colour):
    r, g, b = (int(hex_colour[i:i + 2], 16) for i in (1, 3, 5))
    return 0.2126 * _channel(r) + 0.7152 * _channel(g) + 0.0722 * _channel(b)


def contrast(first, second):
    """WCAG 2.x contrast ratio of two #rrggbb colours."""
    lighter, darker = sorted((luminance(first), luminance(second)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)
