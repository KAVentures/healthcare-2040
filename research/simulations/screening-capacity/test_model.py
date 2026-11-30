import unittest
from model import Scenario,grid


class ScreeningTests(unittest.TestCase):
    def test_example(self):
        r=Scenario(100000,.5,.01,.9,.95,2000).evaluate()
        self.assertAlmostEqual(r["true_positive"],450)
        self.assertAlmostEqual(r["false_positive"],2475)
        self.assertAlmostEqual(r["proportional_true_positive_served"],2000*450/2925)

    def test_saturation(self):
        a=Scenario(100000,.5,.01,.9,.95,2000).evaluate()
        b=Scenario(100000,1,.01,.9,.95,2000).evaluate()
        self.assertAlmostEqual(a["proportional_true_positive_served"],b["proportional_true_positive_served"])
        self.assertGreater(b["unresolved_positive"],a["unresolved_positive"])

    def test_specificity(self):
        r=Scenario(100000,1,.01,.9,.99,2000).evaluate()
        self.assertAlmostEqual(r["positive"],1890)
        self.assertAlmostEqual(r["unresolved_positive"],0)

    def test_mass_and_bounds(self):
        rows=list(grid())
        self.assertEqual(len(rows),81)
        for r in rows:
            self.assertAlmostEqual(r["tested"],sum(r[k] for k in (
                "true_positive","false_positive","false_negative","true_negative")))
            self.assertLessEqual(r["lower_true_positive_served"],r["proportional_true_positive_served"]+1e-8)
            self.assertLessEqual(r["proportional_true_positive_served"],r["upper_true_positive_served"]+1e-8)

    def test_zero(self):
        r=Scenario(100000,0,.01,.9,.95,2000).evaluate()
        self.assertIsNone(r["ppv"])
        self.assertEqual(r["served"],0)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            Scenario(100000,1.1,.01,.9,.95,2000).evaluate()


if __name__=="__main__":
    unittest.main()
