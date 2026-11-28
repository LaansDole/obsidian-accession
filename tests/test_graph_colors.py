import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import graph_colors  # noqa: E402

TOPICS = ["Field recordings", "Seed library", "Tide tables: north/south"]
USER_GROUP = {"query": "tag:#draft", "color": {"a": 1, "rgb": 123456}}


class GraphColorsTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.vault = root / "vault"
        (self.vault / ".obsidian").mkdir(parents=True)
        self.graph = self.vault / ".obsidian" / "graph.json"
        self.categories = root / "categories.json"
        self.categories.write_text(json.dumps({"topics": [{"name": n, "keywords": []} for n in TOPICS]}))

    def run_cli(self, *extra):
        argv = ["--vault", str(self.vault), "--categories", str(self.categories), *extra]
        with contextlib.redirect_stdout(io.StringIO()) as out:
            code = graph_colors.main(argv)
        return code, out.getvalue()

    def groups(self):
        return json.loads(self.graph.read_text())["colorGroups"]

    def test_groups_cover_topics_types_and_index(self):
        queries = [g["query"] for g in graph_colors.build_groups(TOPICS)]
        self.assertEqual(queries, [
            'path:"Hermes Memory/Topics/Field recordings.md"',
            'path:"Hermes Memory/Topics/Seed library.md"',
            'path:"Hermes Memory/Topics/Tide tables- north-south.md"',  # same filename rule as the mirror
            'path:"Hermes Memory/Topics/General.md"',  # the mirror's catch-all topic
            'path:"Hermes Memory/Types"',
            'path:"Hermes Memory/Hermes Memory Index.md"',
        ])

    def test_colours_are_obsidian_rgb_ints_and_distinct(self):
        groups = graph_colors.build_groups(TOPICS)
        for group in groups:
            self.assertEqual(set(group["color"]), {"a", "rgb"})
            self.assertEqual(group["color"]["a"], 1)
            self.assertIsInstance(group["color"]["rgb"], int)
            self.assertTrue(0 <= group["color"]["rgb"] <= 0xFFFFFF)
        colours = [g["color"]["rgb"] for g in groups]
        self.assertEqual(len(colours), len(set(colours)))

    def test_creates_graph_json_when_missing(self):
        code, _ = self.run_cli()
        self.assertEqual(code, 0)
        self.assertEqual(self.groups(), graph_colors.build_groups(TOPICS))

    def test_preserves_foreign_keys_and_user_groups(self):
        self.graph.write_text(json.dumps({
            "scale": 0.42, "showTags": True, "collapse-filter": False,
            "colorGroups": [
                USER_GROUP,
                {"query": 'path:"Hermes Memory/Topics/Retired topic.md"', "color": {"a": 1, "rgb": 1}},
                {"query": 'path:"Hermes Memory/Types"', "color": {"a": 1, "rgb": 2}},
            ],
        }))
        self.run_cli()
        data = json.loads(self.graph.read_text())
        self.assertEqual((data["scale"], data["showTags"], data["collapse-filter"]), (0.42, True, False))
        self.assertEqual(data["colorGroups"], [USER_GROUP] + graph_colors.build_groups(TOPICS))

    def test_is_idempotent(self):
        self.graph.write_text(json.dumps({"colorGroups": [USER_GROUP]}))
        self.run_cli()
        first = self.graph.read_text()
        self.run_cli()
        self.assertEqual(self.graph.read_text(), first)

    def test_dry_run_writes_nothing(self):
        code, out = self.run_cli("--dry-run")
        self.assertEqual(code, 0)
        self.assertFalse(self.graph.exists())
        self.assertIn("Field recordings", out)

        original = json.dumps({"colorGroups": [USER_GROUP]})
        self.graph.write_text(original)
        self.run_cli("--dry-run")
        self.assertEqual(self.graph.read_text(), original)

    def test_refuses_a_folder_that_is_not_a_vault(self):
        with tempfile.TemporaryDirectory() as not_a_vault, contextlib.redirect_stderr(io.StringIO()):
            code = graph_colors.main(["--vault", not_a_vault, "--categories", str(self.categories)])
        self.assertNotEqual(code, 0)
        self.assertFalse((Path(not_a_vault) / ".obsidian").exists())


if __name__ == "__main__":
    unittest.main()
