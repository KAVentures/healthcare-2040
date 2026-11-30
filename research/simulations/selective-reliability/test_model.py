import unittest
from model import evaluate, grid, delay_bounds


class ReliabilityTests(unittest.TestCase):
    def test_examples(self):
        self.assertAlmostEqual(evaluate(10000,.8,.02,.04,.15,2000,.03)["all_case_risk"],.024)
        self.assertAlmostEqual(evaluate(10000,.5,.01,.04,.15,2000,.03)["all_case_risk"],.058)
        self.assertAlmostEqual(evaluate(10000,.5,.01,.04,.15,5000,.03)["all_case_risk"],.025)

    def test_grid(self):
        rows=list(grid())
        self.assertEqual(len(rows),192)
        for row in rows:
            self.assertAlmostEqual(row["accepted"]+row["served"]+row["unserved"],row["eligible"])
            self.assertEqual(row["feasible_target"],row["all_case_risk"]<=.03+1e-12)

    def test_capacity(self):
        r=evaluate(10000,.5,.01,.04,.15,5000,.03)
        self.assertAlmostEqual(r["required_slots"],4545.45454545,places=5)
        self.assertTrue(r["feasible_target"])

    def test_no_response_advantage(self):
        self.assertIsNone(evaluate(10000,.5,.01,.15,.15,5000,.03)["required_slots"])

    def test_delay_bounds(self):
        lo,hi=delay_bounds([1000]*6,[-.002]*6,[.005]*6)
        self.assertAlmostEqual(lo,-12)
        self.assertAlmostEqual(hi,30)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            evaluate(0,.5,.01,.04,.15,5000,.03)
        with self.assertRaises(ValueError):
            delay_bounds([1],[.5],[.4])


if __name__=="__main__":
    unittest.main()
