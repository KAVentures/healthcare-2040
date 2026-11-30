import copy
import json
from pathlib import Path
import unittest
from model import evaluate
from sensitivity import grid


class BackcastingTests(unittest.TestCase):
    def setUp(self):
        self.scenarios=json.loads(Path(__file__).with_name("scenarios.json").read_text())["scenarios"]

    def test_prepared(self):
        a,b=[evaluate(s) for s in self.scenarios[:2]]
        self.assertLess(a["target_finish"],b["target_finish"])

    def test_blocked(self):
        r=evaluate(self.scenarios[-1])
        self.assertIsNone(r["target_finish"])
        self.assertEqual(r["critical_path"],[])

    def test_precedence(self):
        for s in self.scenarios:
            r=evaluate(s)
            by_id={n["id"]:n for n in r["activities"]}
            for n in s["nodes"]:
                a=by_id[n["id"]]
                if a["finish"] is not None:
                    self.assertGreaterEqual(a["start"],n["release"])
                    self.assertEqual(a["finish"]-a["start"],n["duration"])
                    for p in n["deps"]:
                        self.assertGreaterEqual(a["start"],by_id[p]["finish"])

    def test_cycle(self):
        s=copy.deepcopy(self.scenarios[0])
        s["nodes"][0]["deps"]=["outcomes"]
        with self.assertRaises(ValueError):
            evaluate(s)

    def test_grid(self):
        rows=list(grid(self.scenarios[0]))
        self.assertEqual(len(rows),72)
        for a,b in zip(rows[::2],rows[1::2]):
            self.assertLessEqual(a["target_finish"],b["target_finish"])

    def test_invalid(self):
        s=copy.deepcopy(self.scenarios[0])
        s["nodes"][0]["duration"]=-1
        with self.assertRaises(ValueError):
            evaluate(s)


if __name__=="__main__":
    unittest.main()
