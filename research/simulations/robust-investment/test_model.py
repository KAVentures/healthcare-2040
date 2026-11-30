import copy
import json
from pathlib import Path
import unittest
from model import evaluate


class PortfolioTests(unittest.TestCase):
    def setUp(self):
        self.data=json.loads(Path(__file__).with_name("inputs.json").read_text())

    def test_constraints(self):
        for p in evaluate(self.data,100)["portfolios"]:
            ids=set(p["ids"].split("+"))
            self.assertNotIn("research",ids)
            if "agent" in ids or "navigation" in ids:
                self.assertIn("interface",ids)
            self.assertFalse({"ordinary","navigation"}<=ids)
            self.assertLessEqual(max(p["cost"]),100)

    def test_criteria(self):
        r=evaluate(self.data,100)
        self.assertEqual(r["maximin"]["worst_value"],max(p["worst_value"] for p in r["portfolios"]))
        self.assertEqual(r["minimax"]["worst_regret"],min(p["worst_regret"] for p in r["portfolios"]))
        for p in r["portfolios"]:
            self.assertEqual(p["regrets"],[a-b for a,b in zip(r["scenario_best"],p["value"])])

    def test_budget_monotonicity(self):
        values=[evaluate(self.data,b)["maximin"]["worst_value"] for b in (0,60,80,100,120,140)]
        self.assertEqual(values,sorted(values))

    def test_empty(self):
        r=evaluate(self.data,0)
        self.assertEqual(r["feasible"],1)
        self.assertEqual(r["maximin"]["ids"],"none")

    def test_interaction(self):
        r=evaluate(self.data,200)
        p=next(p for p in r["portfolios"] if p["ids"]=="agent+interface+response")
        self.assertEqual(p["value"],[780,400,180])
        self.assertEqual(p["cost"],[70,80,90])

    def test_invalid(self):
        with self.assertRaises(ValueError):
            evaluate(self.data,-1)
        bad=copy.deepcopy(self.data)
        bad["options"][0]["requires"]=["unknown"]
        with self.assertRaises(ValueError):
            evaluate(bad,100)


if __name__=="__main__":
    unittest.main()
