from dataclasses import replace
import unittest
from model import Baseline, Scenario, annual, project, compare, examples


class TransitionTests(unittest.TestCase):
    def setUp(self):
        self.base = Baseline()
        self.reference = Scenario("reference")

    def test_baseline(self):
        row = project(self.base, self.reference)[0]
        self.assertEqual(row["completed"],100000)
        self.assertEqual(row["closing_backlog"],5000)
        self.assertEqual(row["total_cost"],10000000)

    def test_conservation(self):
        for scenario in examples():
            previous = self.base.backlog
            for row in project(self.base, scenario):
                self.assertAlmostEqual(row["opening_backlog"],previous)
                self.assertAlmostEqual(row["total_demand"],
                                       row["completed"]+row["closing_backlog"])
                self.assertLessEqual(row["completed"],row["staff_capacity_bound"])
                self.assertLessEqual(row["completed"],row["downstream_slots"])
                self.assertGreaterEqual(row["closing_backlog"],0)
                previous = row["closing_backlog"]

    def test_no_adoption(self):
        s = replace(self.reference, terminal_success=1,
                    terminal_time_reduction=1,
                    terminal_review_hours_per_use=.5)
        self.assertEqual(project(self.base,s),project(self.base,self.reference))

    def test_downstream_constraint(self):
        base = replace(self.base,downstream_slots=1000)
        s = replace(self.reference,terminal_adoption=1,terminal_success=1,
                    terminal_time_reduction=.8)
        row = project(base,s)[-1]
        self.assertAlmostEqual(row["completed"],row["downstream_slots"])

    def test_net_negative(self):
        s = replace(self.reference,terminal_adoption=1,
                    terminal_review_hours_per_use=.2)
        row = project(self.base,s)[-1]
        self.assertGreater(row["effective_hours_per_episode"],1)
        self.assertGreater(row["extra_work_hours"],0)
        self.assertEqual(row["noncapacity_released_hours"],0)

    def test_zero_demand(self):
        base = replace(self.base,demand=0,backlog=0)
        row = project(base,self.reference)[-1]
        self.assertEqual(row["completed"],0)
        self.assertIsNone(row["cost_per_completion"])

    def test_zero_staff(self):
        row = project(replace(self.base,staff_hours=0),self.reference)[-1]
        self.assertEqual(row["completed"],0)

    def test_reference_comparison(self):
        rows = project(self.base,self.reference)
        self.assertTrue(all(r["additional_completions"]==0 and
                            r["incremental_cost"]==0 and
                            r["backlog_difference"]==0
                            for r in compare(rows,rows)))

    def test_repeatable(self):
        s = examples()[3]
        self.assertEqual(project(self.base,s),project(self.base,s))

    def test_invalid_inputs(self):
        for s in (replace(self.reference,terminal_adoption=1.1),
                  replace(self.reference,staff_growth=-1),
                  replace(self.reference,terminal_review_hours_per_use=-.1)):
            with self.assertRaises(ValueError):
                project(self.base,s)
        with self.assertRaises(ValueError):
            project(replace(self.base,hours_per_episode=0),self.reference)


if __name__ == "__main__":
    unittest.main()
