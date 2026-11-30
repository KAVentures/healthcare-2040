import unittest
from pathlib import Path
from model import load
from sensitivity import candidate,terminal,grid,inverse,relaxed_physical_backlog


class SensitivityTests(unittest.TestCase):
    def setUp(self):
        self.base = next(s for s in load(Path(__file__).with_name("scenarios.json"))
                         if s["name"]=="accelerated_joint")

    def test_grid_size(self):
        self.assertEqual(len(list(grid(self.base))),72)

    def test_monotonic_physical(self):
        for m in (1,3,6):
            rows = [terminal(candidate(self.base,g,m,0,0))["closing_backlog"]
                    for g in (0,.007,.02,.028,.04,.1)]
            self.assertTrue(all(b<=a+1e-7 for a,b in zip(rows,rows[1:])))

    def test_relaxed_bound(self):
        for r in list(grid(self.base)):
            s = candidate(self.base,r["physical_growth"],r["review_multiplier"],
                          r["exit_improvement"],r["additional_demand"])
            self.assertLessEqual(relaxed_physical_backlog(s),r["closing_backlog"]+1e-7)

    def test_inverse(self):
        for m in (1,3,6):
            for r in (0,.006,.012):
                result = inverse(self.base,m,r,0)
                g = result["minimum_growth"]
                if g is not None:
                    self.assertLessEqual(terminal(candidate(self.base,g,m,r,0))["closing_backlog"],1+1e-6)
                    if g>1e-5:
                        self.assertGreater(terminal(candidate(self.base,g-1e-5,m,r,0))["closing_backlog"],1)
                elif result["status"]=="role ceiling prevents clearance":
                    self.assertGreater(result["role_only_backlog"],1)

    def test_independent_inputs(self):
        s = candidate(self.base,.04,3,.006,.12)
        self.assertEqual(self.base["roles"][0]["review"],.045)
        self.assertAlmostEqual(s["roles"][0]["review"],.135)


if __name__=="__main__":
    unittest.main()
