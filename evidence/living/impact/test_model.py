import json
from pathlib import Path
import unittest
from model import Graph, load_registry


class ImpactTests(unittest.TestCase):
    def setUp(self):
        self.fixture = json.loads(Path(__file__).with_name("fixture.json").read_text())["nodes"]

    def test_transitive_impact(self):
        affected = {n["id"]:n for n in Graph(self.fixture).impact(["S1"])["affected"]}
        self.assertEqual(set(affected), {"C1","R1","T1","D1","W1","P1"})
        self.assertEqual(affected["P1"]["shortest_paths"]["S1"], ["S1","C1","R1","D1","P1"])
        self.assertTrue(all(n["status"]=="review_candidate" for n in affected.values()))

    def test_multiple_triggers(self):
        affected = {n["id"]:n for n in Graph(self.fixture).impact(["S1","S2","S1"])["affected"]}
        self.assertEqual(set(affected["C1"]["shortest_paths"]), {"S1","S2"})
        self.assertIn("W2",affected)
        self.assertNotIn("S1",affected)

    def test_trigger_is_affected(self):
        affected = {n["id"]:n for n in Graph(self.fixture).impact(["S1","C1"])["affected"]}
        self.assertTrue(affected["C1"]["is_also_trigger"])
        self.assertEqual(set(affected["R1"]["shortest_paths"]), {"C1","S1"})

    def test_unknown(self):
        with self.assertRaises(ValueError):
            Graph(self.fixture).impact(["unknown"])
        with self.assertRaises(ValueError):
            Graph([{"id":"x","kind":"source","depends_on":["unknown"]}])

    def test_cycle(self):
        with self.assertRaises(ValueError):
            Graph([{"id":"x","kind":"claim","depends_on":["y"]},
                   {"id":"y","kind":"claim","depends_on":["x"]}])

    def test_duplicate(self):
        with self.assertRaises(ValueError):
            Graph([self.fixture[0],self.fixture[0]])

    def test_canonical_registry(self):
        graph=Graph(load_registry())
        inv=graph.inventory()
        self.assertGreater(inv["kinds"]["source"],0)
        self.assertGreater(inv["kinds"]["claim"],0)
        self.assertGreater(inv["edges"],0)
        self.assertIn("C134",{n["id"] for n in graph.impact(["E307"])["affected"]})


if __name__=="__main__":
    unittest.main()
