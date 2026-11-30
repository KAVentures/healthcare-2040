import copy
import json
from pathlib import Path
import unittest
from model import evaluate,grid


class TransportabilityTests(unittest.TestCase):
    def setUp(self):
        self.data=json.loads(Path(__file__).with_name("inputs.json").read_text())

    def test_base(self):
        r=evaluate(self.data)
        self.assertAlmostEqual(r["lower"],-.167)
        self.assertAlmostEqual(r["upper"],.265)
        self.assertAlmostEqual(r["width"],.432)
        self.assertAlmostEqual(sum(s["weighted_width"] for s in r["strata"]),r["width"])

    def test_local_restriction(self):
        self.data["local_evidence"]=[{"id":"C","lower":-.02,"upper":.04}]
        r=evaluate(self.data)
        self.assertAlmostEqual(r["lower"],.029)
        self.assertAlmostEqual(r["upper"],.073)

    def test_conflict(self):
        self.data["local_evidence"]=[{"id":"A","lower":-.1,"upper":0}]
        self.assertEqual(evaluate(self.data)["status"],"inconsistent_assumptions")

    def test_all_unsupported(self):
        r=evaluate({"strata":[{"id":"A","target_weight":1,"source_effect":None,"deviation":None}]})
        self.assertEqual((r["lower"],r["upper"]),(-1,1))

    def test_invalid_weights(self):
        self.data["strata"][0]["target_weight"]=.4
        with self.assertRaises(ValueError):
            evaluate(self.data)

    def test_grid(self):
        rows=list(grid())
        self.assertEqual(len(rows),70)
        for a,b in zip(rows[::2],rows[1::2]):
            self.assertLessEqual(b["width"],a["width"]+1e-10)
            self.assertGreaterEqual(b["lower"]+1e-10,a["lower"])
            self.assertLessEqual(b["upper"],a["upper"]+1e-10)


if __name__=="__main__":
    unittest.main()
