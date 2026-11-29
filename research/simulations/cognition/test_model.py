import unittest
from dataclasses import replace
from model import Task,capacity,expenditure,elasticity_example


class CognitionTests(unittest.TestCase):
    def setUp(self):
        self.t=Task(1,.4,.8,.9,.7,.04,.7,100000,100000,140000)

    def test_downstream(self):
        x=capacity(self.t)
        self.assertEqual(x["completion_bound"],100000)
        self.assertGreater(x["unconstrained_staff_multiplier"],1)

    def test_net_negative(self):
        x=capacity(replace(self.t,review_hours_per_use=1))
        self.assertLess(x["net_hours_per_episode"],0)
        self.assertLess(x["completion_bound"],100000)

    def test_zero_adoption(self):
        x=capacity(replace(self.t,adoption=0))
        self.assertEqual(x["additional_completion_bound"],0)

    def test_unit_cost_break_even(self):
        x=expenditure(100,100000,.2,.25,0)
        self.assertAlmostEqual(x["incremental_expenditure"],0)
        self.assertAlmostEqual(x["break_even_volume_growth"],.25)

    def test_fixed_cost(self):
        x=expenditure(100,100000,.2,0,200000)
        self.assertAlmostEqual(x["break_even_volume_growth"],.225)
        self.assertAlmostEqual(expenditure(100,100000,.2,.225,200000)[
            "incremental_expenditure"],0)

    def test_elasticity(self):
        self.assertAlmostEqual(elasticity_example(.8,1)["variable_expenditure_ratio"],1)
        self.assertLess(elasticity_example(.8,.5)["variable_expenditure_ratio"],1)
        self.assertGreater(elasticity_example(.8,1.5)["variable_expenditure_ratio"],1)

    def test_bad_values(self):
        with self.assertRaises(ValueError):
            capacity(replace(self.t,eligible_share=1.1))
        with self.assertRaises(ValueError):
            expenditure(100,100000,1,.1,0)


if __name__=="__main__":
    unittest.main()
