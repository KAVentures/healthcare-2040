import unittest
from model import (Group,evaluate,compare,standardized_rate,missing_outcome_bounds,
                   difference_bounds,cascade)


class EquityTests(unittest.TestCase):
    def test_population_denominator(self):
        r=evaluate([Group("A",1000,.8,.75)])
        self.assertAlmostEqual(r["completed"],600)
        self.assertAlmostEqual(r["population_completion_rate"],.6)
        self.assertAlmostEqual(r["reached_case_completion_rate"],.75)

    def test_access_counterexample(self):
        r=compare([Group("A",1000,.8,.75)],[Group("A",1000,.6,.9)])
        self.assertAlmostEqual(r["completion_rate_change"],-.06)
        self.assertGreater(r["new"]["reached_case_completion_rate"],
                           r["old"]["reached_case_completion_rate"])

    def test_zero_reach(self):
        r=evaluate([Group("A",100,0,.8)])
        self.assertEqual(r["completed"],0)
        self.assertIsNone(r["reached_case_completion_rate"])

    def test_weighted_population(self):
        r=evaluate([Group("A",100,1,1),Group("B",300,1,.5)])
        self.assertAlmostEqual(r["population_completion_rate"],.625)
        self.assertAlmostEqual(r["population_completion_range"],.5)

    def test_standardization(self):
        self.assertAlmostEqual(standardized_rate({"A":.9,"B":.6},
                                                {"A":.5,"B":.5}),.75)

    def test_missing_bounds(self):
        lo,hi=missing_outcome_bounds(.7,.9)
        self.assertAlmostEqual(lo,.63)
        self.assertAlmostEqual(hi,.93)
        self.assertEqual(missing_outcome_bounds(0,.4),(0,1))
        lo,hi=missing_outcome_bounds(1,.4)
        self.assertAlmostEqual(lo,.4)
        self.assertAlmostEqual(hi,.4)

    def test_difference_bounds(self):
        lo,hi=difference_bounds((.63,.93),(.5,.8))
        self.assertAlmostEqual(lo,-.17)
        self.assertAlmostEqual(hi,.43)

    def test_cascade(self):
        self.assertAlmostEqual(cascade([.8,.75,.9]),.54)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            evaluate([Group("A",0,1,1)])
        with self.assertRaises(ValueError):
            standardized_rate({"A":.9},{"A":.8})
        with self.assertRaises(ValueError):
            compare([Group("A",100,1,1)],[Group("A",200,1,1)])
        with self.assertRaises(ValueError):
            difference_bounds((.8,.4),(.1,.2))


if __name__=="__main__":
    unittest.main()
