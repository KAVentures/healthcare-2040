import unittest
from model import evaluate, grid, independent_null_probability


class DiscoveryTests(unittest.TestCase):
    def test_example(self):
        r=evaluate(1000,200,.1,.9,.05)
        self.assertAlmostEqual(r["expected_valid"],18)
        self.assertAlmostEqual(r["expected_invalid"],9)
        self.assertAlmostEqual(r["accepted_validity"],2/3)

    def test_capacity_plateau(self):
        a,b=[evaluate(n,200,.1,.9,.05) for n in (1000,10000)]
        for k in ("expected_valid","expected_invalid","accepted_validity"):
            self.assertEqual(a[k],b[k])

    def test_empty(self):
        self.assertIsNone(evaluate(0,200,.1,.9,.05)["accepted_validity"])

    def test_grid(self):
        rows=list(grid())
        self.assertEqual(len(rows),432)
        for r in rows:
            self.assertLessEqual(r["expected_valid"]+r["expected_invalid"],r["inspected"]+1e-10)
            self.assertEqual(r["inspected"]+r["uninspected"],r["candidates"])

    def test_null(self):
        self.assertAlmostEqual(independent_null_probability(2,.05),.0975)
        self.assertEqual(independent_null_probability(0,.05),0)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            evaluate(-1,200,.1,.9,.05)
        with self.assertRaises(ValueError):
            evaluate(1000,200,1.1,.9,.05)


if __name__=="__main__":
    unittest.main()
