import unittest
from model import Cohort,compare,missing_bounds


class OutcomeTests(unittest.TestCase):
    def test_examples(self):
        a = Cohort(.6,.8,.4)
        self.assertAlmostEqual(a.rate(),.64)
        self.assertAlmostEqual(Cohort(.8,.78,.4).rate(),.704)
        self.assertAlmostEqual(Cohort(.8,.65,.3).rate(),.58)

    def test_decomposition(self):
        a,b = Cohort(.6,.8,.4),Cohort(.8,.65,.3)
        r = compare(a,b)
        self.assertAlmostEqual(r["difference"],r["coverage_component"]+
                               r["completed_branch_component"]+r["other_branch_component"])

    def test_bounds(self):
        lo,hi = missing_bounds(.7,.8)
        self.assertAlmostEqual(lo,.56)
        self.assertAlmostEqual(hi,.86)
        self.assertEqual(missing_bounds(0,.5),(0,1))

    def test_invalid(self):
        with self.assertRaises(ValueError):
            Cohort(1.1,.8,.4).rate()


if __name__=="__main__":
    unittest.main()
