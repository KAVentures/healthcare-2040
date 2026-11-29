from dataclasses import replace
import unittest
from model import evaluate, example


class CascadeTests(unittest.TestCase):
    def setUp(self):
        self.c = example()

    def test_test_accounting(self):
        out = evaluate(self.c)
        self.assertAlmostEqual(out["usable_tests"],
                               sum(out[k] for k in ("true_positive",
                                   "false_negative_among_tested", "true_negative",
                                   "false_positive")))

    def test_confirmation_accounting(self):
        out = evaluate(self.c)
        self.assertAlmostEqual(out["confirmation_completed"],
                               out["confirmed_true_positive"] +
                               out["confirmed_false_positive"])
        self.assertAlmostEqual(out["confirmation_demand"],
                               out["confirmation_completed"] +
                               out["confirmation_unserved"])

    def test_capacity(self):
        out = evaluate(replace(self.c, confirmation_capacity=10, action_capacity=2))
        self.assertLessEqual(out["confirmation_completed"], 10)
        self.assertLessEqual(out["appropriate_actions_completed"], 2)

    def test_zero_receiving_capacity(self):
        out = evaluate(replace(self.c, confirmation_capacity=0))
        self.assertEqual(out["confirmation_completed"],0)
        self.assertEqual(out["appropriate_actions_completed"],0)
        self.assertGreater(out["confirmation_unserved"],0)

    def test_zero_population(self):
        out = evaluate(replace(self.c, population=0))
        self.assertEqual(out["usable_tests"],0)
        self.assertEqual(out["confirmation_completed"],0)

    def test_perfect_specificity(self):
        out = evaluate(replace(self.c, specificity=1))
        self.assertAlmostEqual(out["false_positive"],0)

    def test_perfect_sensitivity(self):
        out = evaluate(replace(self.c, sensitivity=1))
        self.assertAlmostEqual(out["false_negative_among_tested"],0)

    def test_no_condition(self):
        out = evaluate(replace(self.c, prevalence=0))
        self.assertEqual(out["appropriate_actions_completed"],0)

    def test_no_access(self):
        out = evaluate(replace(self.c, access_with_condition=0,
                               access_without_condition=0))
        self.assertEqual(out["reached"],0)

    def test_invalid(self):
        for c in (replace(self.c, sensitivity=1.1),
                  replace(self.c, population=-1),
                  replace(self.c, specificity=float("nan"))):
            with self.assertRaises(ValueError):
                evaluate(c)


if __name__ == "__main__":
    unittest.main()
