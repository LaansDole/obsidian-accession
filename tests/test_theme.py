import json
import re
import unittest

from support import ROOT, contrast, css_body, custom_properties, settings, theme_source, HEX_RE

MODES = ("light", "dark")
ACCENTS = ("red", "blue", "verdigris", "ochre")

# (foreground token, background token, minimum WCAG ratio)
TEXT_PAIRS = [
    ("--acc-ink", "--acc-paper", 7.0),
    ("--acc-ink", "--acc-paper-raised", 7.0),
    ("--acc-ink", "--acc-frame", 7.0),
    ("--acc-ink", "--acc-frame-deep", 7.0),
    ("--acc-ink-muted", "--acc-paper", 4.5),
    ("--acc-ink-muted", "--acc-paper-raised", 4.5),
    ("--acc-ink-muted", "--acc-frame", 4.5),
    ("--acc-ink-muted", "--acc-frame-deep", 4.5),
    ("--acc-ink-faint", "--acc-paper", 4.5),
    ("--acc-ink-faint", "--acc-paper-raised", 4.5),
    ("--acc-ink-faint", "--acc-frame", 4.5),
    ("--acc-secondary", "--acc-paper", 4.5),
    ("--acc-secondary", "--acc-frame", 4.5),
]
ACCENT_PAIRS = [
    ("--acc-accent", "--acc-paper", 4.5),
    ("--acc-accent", "--acc-paper-raised", 4.5),
    ("--acc-accent", "--acc-frame", 4.5),
    ("--acc-accent", "--acc-frame-deep", 4.5),
    ("--acc-on-accent", "--acc-accent", 4.5),
]
# Obsidian variables that must be wired to the tokens the contrast tests cover.
WIRING = {
    "--background-primary": "var(--acc-paper)",
    "--background-secondary": "var(--acc-frame)",
    "--text-normal": "var(--acc-ink)",
    "--text-muted": "var(--acc-ink-muted)",
    "--text-faint": "var(--acc-ink-faint)",
    "--text-accent": "var(--acc-accent)",
    "--interactive-accent": "var(--acc-accent)",
    "--text-on-accent": "var(--acc-on-accent)",
    "--link-unresolved-color": "var(--acc-secondary)",
}


class ManifestTest(unittest.TestCase):
    def test_manifest_matches_spec(self):
        manifest = json.loads((ROOT / "manifest.json").read_text(encoding="utf-8"))
        self.assertEqual(manifest, {
            "name": "Accession",
            "version": "1.0.0",
            "minAppVersion": "1.13.0",
            "author": "LaansDole",
            "authorUrl": "https://github.com/LaansDole",
        })


class NoNetworkTest(unittest.TestCase):
    def test_no_remote_urls(self):
        self.assertIsNone(re.search(r"url\(\s*['\"]?\s*(https?:)?//", theme_source(), re.I))

    def test_no_imports(self):
        self.assertNotIn("@import", theme_source().lower())


class StyleSettingsTest(unittest.TestCase):
    def setUp(self):
        self.doc = settings()
        self.body = css_body()

    def test_block_identity(self):
        self.assertEqual(self.doc["id"], "accession")
        self.assertEqual(self.doc["name"], "Accession")
        self.assertTrue(self.doc["settings"])

    def test_ids_are_unique(self):
        ids = [item["id"] for item in self.doc["settings"]]
        self.assertEqual(len(ids), len(set(ids)))

    def test_every_setting_changes_the_css(self):
        for item in self.doc["settings"]:
            kind = item["type"]
            with self.subTest(setting=item["id"]):
                if kind == "heading":
                    continue
                if kind == "class-toggle":
                    names = ["." + item["id"]]
                elif kind == "class-select":
                    names = ["." + option["value"] for option in item["options"]]
                    self.assertIn(item["default"], [option["value"] for option in item["options"]])
                elif kind.startswith("variable-"):
                    names = ["var(--%s" % item["id"]]
                else:
                    self.fail("unhandled setting type %r" % kind)
                for name in names:
                    self.assertRegex(self.body, re.escape(name) + r"(?![\w-])", "%s is never used" % name)

    def test_required_options_exist(self):
        ids = {item["id"] for item in self.doc["settings"]}
        required = {
            "accession-accent", "accession-body-font", "accession-heading-font",
            "accession-font-size-offset", "accession-readable-width", "accession-density",
            "accession-focus-mode", "accession-colourful-folders",
        }
        self.assertLessEqual(required, ids)
        # card ground, heading markers and box labels are on by default, so their toggles switch them off
        for feature in ("card-ground", "heading-markers", "box-labels"):
            self.assertTrue(any(feature in i for i in ids), feature)

    def test_accent_options(self):
        accent = next(i for i in self.doc["settings"] if i["id"] == "accession-accent")
        self.assertEqual([o["value"] for o in accent["options"]], ["accession-accent-" + a for a in ACCENTS])
        self.assertEqual(accent["default"], "accession-accent-red")


class ContrastTest(unittest.TestCase):
    def tokens(self, mode, accent=None):
        tokens = custom_properties(".theme-" + mode)
        if accent:
            tokens.update(custom_properties(".theme-%s.accession-accent-%s" % (mode, accent)))
        return tokens

    def check(self, tokens, pairs, label):
        for fg, bg, minimum in pairs:
            with self.subTest(label=label, fg=fg, bg=bg):
                self.assertRegex(tokens.get(fg, ""), HEX_RE)
                self.assertRegex(tokens.get(bg, ""), HEX_RE)
                ratio = contrast(tokens[fg], tokens[bg])
                self.assertGreaterEqual(ratio, minimum, "%s on %s = %.2f" % (fg, bg, ratio))

    def test_text_tokens(self):
        for mode in MODES:
            self.check(self.tokens(mode), TEXT_PAIRS, mode)

    def test_default_accent(self):
        for mode in MODES:
            self.check(self.tokens(mode), ACCENT_PAIRS, mode)

    def test_every_accent_option(self):
        for mode in MODES:
            for accent in ACCENTS:
                override = custom_properties(".theme-%s.accession-accent-%s" % (mode, accent))
                self.assertIn("--acc-accent", override, "%s/%s declares no accent" % (mode, accent))
                self.check(self.tokens(mode, accent), ACCENT_PAIRS, "%s/%s" % (mode, accent))

    def test_obsidian_variables_use_the_checked_tokens(self):
        for mode in MODES:
            tokens = self.tokens(mode)
            for variable, expected in WIRING.items():
                with self.subTest(mode=mode, variable=variable):
                    self.assertEqual(tokens.get(variable), expected)


class ReadmeTest(unittest.TestCase):
    def test_readme_lists_every_option(self):
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        for item in settings()["settings"]:
            if item["type"] == "heading":
                continue
            with self.subTest(setting=item["id"]):
                self.assertIn(item["title"], readme)
                self.assertIn("`%s`" % item["id"], readme)
                for option in item.get("options", []):
                    self.assertIn(option["label"], readme)


if __name__ == "__main__":
    unittest.main()
