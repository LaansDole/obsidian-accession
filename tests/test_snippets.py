import re
import unittest

from support import ROOT, COMMENT_RE, HEX_RE, contrast, custom_properties

SNIPPETS = ROOT / "snippets"
NAMES = [
    "accession-cards", "accession-wide", "accession-typewriter", "accession-tag-labels",
    "accession-callout-columns", "accession-image-plates", "accession-memory-compact",
    "accession-hide-chrome",
]
TAGS = ("todo", "idea", "question", "source", "status")
# Note grounds a tag can sit on: Accession's paper tokens, and Obsidian's default theme.
DEFAULT_GROUNDS = {"light": ["#ffffff", "#f6f6f6"], "dark": ["#1e1e1e", "#262626"]}
ACCESSION_GROUNDS = ("--acc-paper", "--acc-paper-raised", "--acc-slip")


def source(name):
    return (SNIPPETS / (name + ".css")).read_text(encoding="utf-8")


class SnippetPackTest(unittest.TestCase):
    def test_pack_is_exactly_the_documented_set(self):
        self.assertEqual(sorted(p.stem for p in SNIPPETS.glob("*.css")), sorted(NAMES))

    def test_header_comment(self):
        for name in NAMES:
            with self.subTest(snippet=name):
                header = re.match(r"/\*(.*?)\*/", source(name), re.S)
                self.assertIsNotNone(header, "must start with a comment header")
                for needle in ("Part of Accession", "What it does:", "How to use:"):
                    self.assertIn(needle, header.group(1))

    def test_no_network(self):
        for name in NAMES:
            with self.subTest(snippet=name):
                self.assertIsNone(re.search(r"url\(\s*['\"]?\s*(https?:)?//", source(name), re.I))
                self.assertNotIn("@import", source(name).lower())

    def test_balanced_braces(self):
        for name in NAMES:
            with self.subTest(snippet=name):
                depth = 0
                for char in COMMENT_RE.sub("", source(name)):
                    depth += (char == "{") - (char == "}")
                    self.assertGreaterEqual(depth, 0)
                self.assertEqual(depth, 0)

    def test_listed_in_readme(self):
        readme = (ROOT / "README.md").read_text(encoding="utf-8")
        self.assertIn("## CSS snippets", readme)
        for name in NAMES:
            with self.subTest(snippet=name):
                self.assertIn("`%s.css`" % name, readme)

    def test_tag_label_colours_pass_contrast(self):
        css = COMMENT_RE.sub("", source("accession-tag-labels"))
        for mode in ("light", "dark"):
            colours = custom_properties(".theme-" + mode, css)
            theme = custom_properties(".theme-" + mode)
            grounds = DEFAULT_GROUNDS[mode] + [theme[token] for token in ACCESSION_GROUNDS]
            for tag in TAGS:
                colour = colours.get("--accession-tag-" + tag, "")
                self.assertRegex(colour, HEX_RE, "%s/%s" % (mode, tag))
                self.assertIn("var(--accession-tag-%s)" % tag, css)
                for ground in grounds:
                    with self.subTest(mode=mode, tag=tag, ground=ground):
                        self.assertGreaterEqual(contrast(colour, ground), 4.5)

    def test_tag_labels_carry_a_glyph(self):
        css = COMMENT_RE.sub("", source("accession-tag-labels"))
        self.assertGreaterEqual(len(re.findall(r"content:\s*\"[^\"]+\"", css)), len(TAGS))


if __name__ == "__main__":
    unittest.main()
