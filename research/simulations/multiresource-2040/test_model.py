import copy
import unittest
from pathlib import Path
from model import load, simulate, role_capacity, validate


class TransitionTests(unittest.TestCase):
    def setUp(self):
        self.scenarios = {s["name"]:s for s in load(Path(__file__).with_name("scenarios.json"))}

    def rows(self, name):
        return list(simulate(self.scenarios[name]))

    def test_baseline(self):
        r = self.rows("reference")[0]
        self.assertAlmostEqual(r["completions"],120000)
        self.assertAlmostEqual(r["closing_backlog"],10000)
        self.assertEqual(r["binding"],"physical")

    def test_mass_balance_and_bounds(self):
        for name in self.scenarios:
            rows = self.rows(name)
            self.assertEqual(len(rows),15)
            for i,r in enumerate(rows):
                self.assertAlmostEqual(r["opening_backlog"]+r["arrivals"],
                                       r["completions"]+r["closing_backlog"])
                self.assertGreaterEqual(r["closing_backlog"],0)
                for k in ("physician_capacity","nursing_capacity","physical_capacity"):
                    self.assertLessEqual(r["completions"],r[k]+1e-8)
                if i:
                    self.assertAlmostEqual(r["opening_backlog"],rows[i-1]["closing_backlog"])

    def test_complementarity(self):
        a,b = self.rows("reference"), self.rows("cognition_only")
        self.assertAlmostEqual(a[-1]["completions"],b[-1]["completions"])
        self.assertGreater(self.rows("accelerated_joint")[-1]["completions"],a[-1]["completions"])

    def test_high_review(self):
        low,high = self.rows("accelerated_joint")[-1],self.rows("accelerated_high_review")[-1]
        self.assertGreater(high["physician_effective_hours"],low["physician_effective_hours"])
        self.assertLessEqual(high["completions"],low["completions"])

    def test_retention(self):
        a,b = self.rows("accelerated_joint")[-1],self.rows("accelerated_retention")[-1]
        self.assertGreater(b["physician_fte"],a["physician_fte"])
        self.assertGreater(b["nursing_fte"],a["nursing_fte"])

    def test_negative_net_release(self):
        r = copy.deepcopy(self.scenarios["reference"]["roles"][0])
        r.update(adoption=1, review=.2)
        out = role_capacity(r,100,1)
        self.assertAlmostEqual(out["hours_per_episode"],1.2)

    def test_no_demand(self):
        s = copy.deepcopy(self.scenarios["reference"])
        s.update(demand=0,backlog=0)
        self.assertIsNone(list(simulate(s))[0]["cost_per_completion"])

    def test_invalid(self):
        s = copy.deepcopy(self.scenarios["reference"])
        s["roles"][0]["exit_improvement"] = 1
        with self.assertRaises(ValueError):
            validate(s)


if __name__ == "__main__":
    unittest.main()
