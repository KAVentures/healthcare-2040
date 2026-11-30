import copy
import json
from pathlib import Path
import unittest
from model import evaluate


class AccessTests(unittest.TestCase):
    def setUp(self):
        self.scenarios=json.loads(Path(__file__).with_name("scenarios.json").read_text())["scenarios"]

    def test_baseline(self):
        r=evaluate(self.scenarios[0])
        self.assertEqual(r["completed"],6000)
        self.assertEqual(r["unresolved"],4000)
        self.assertEqual(r["receipts"],60000)
        self.assertEqual(r["external_funding"],760000)

    def test_conservation(self):
        for s in self.scenarios:
            r=evaluate(s)
            self.assertAlmostEqual(r["eligible"],r["completed"]+r["unresolved"])
            self.assertAlmostEqual(r["human_requests"]+r["digital_completed"],r["eligible"])
            self.assertAlmostEqual(sum(g["human_completed"] for g in r["groups"]),r["human_completed"])
            self.assertAlmostEqual(r["cost"]-r["receipts"],r["external_funding"]-r["excess_receipts"])
            for g in r["groups"]:
                self.assertLessEqual(g["minimum_completed"],g["completed"]+1e-8)
                self.assertLessEqual(g["completed"],g["maximum_completed"]+1e-8)

    def test_zero_charge(self):
        r=evaluate(self.scenarios[2])
        self.assertEqual(r["cost"],r["external_funding"])

    def test_capacity_limit(self):
        s=copy.deepcopy(self.scenarios[0])
        s["slots"]=0
        r=evaluate(s)
        self.assertEqual(r["completed"],0)
        self.assertEqual(r["cost"],400000)
        self.assertIsNone(r["cost_per_completion"])

    def test_fee_change_fixed_utilization(self):
        s=copy.deepcopy(self.scenarios[0])
        before=evaluate(s)
        for g in s["groups"]:
            g["humanFee"]=0
        after=evaluate(s)
        self.assertEqual(before["completed"],after["completed"])
        self.assertAlmostEqual(after["external_funding"]-before["external_funding"],60000)

    def test_invalid(self):
        s=copy.deepcopy(self.scenarios[0])
        s["groups"][0]["uptake"]=1.1
        with self.assertRaises(ValueError):
            evaluate(s)


if __name__=="__main__":
    unittest.main()
