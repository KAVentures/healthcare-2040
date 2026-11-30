import copy
import json
from pathlib import Path
import unittest
from model import simulate, sensitivity


class ProjectionTests(unittest.TestCase):
    def setUp(self):
        self.c=json.loads(Path(__file__).with_name("inputs.json").read_text())

    def test_conservation(self):
        for s in self.c["scenarios"]:
            previous=self.c["baseline"]["opening_backlog"]
            for r in simulate(self.c,s):
                self.assertAlmostEqual(r["opening_backlog"],previous,places=5)
                self.assertAlmostEqual(previous+r["arrivals"],r["completed"]+r["closing_backlog"],places=5)
                self.assertAlmostEqual(r["completed"],r["timely_incident"]+r["older_completed"],places=5)
                self.assertLessEqual(r["timely_incident"],r["arrivals"]+1e-8)
                self.assertLessEqual(r["older_backlog"],r["closing_backlog"]+1e-8)
                self.assertLessEqual(r["completed"],r["capacity"]+1e-8)
                previous=r["closing_backlog"]

    def test_cost_identity(self):
        for s in self.c["scenarios"]:
            for r in simulate(self.c,s):
                self.assertAlmostEqual(r["total_cost"],sum(r[k] for k in
                    ("payroll","physical_cost","variable_cost","other_cost","ai_cost","transition_cost")),places=5)
                self.assertAlmostEqual(r["total_cost"]/r["completed"],r["cost_per_completion"])

    def test_start_common(self):
        rows=[simulate(self.c,s)[0] for s in self.c["scenarios"]]
        for r in rows:
            self.assertEqual(r["adoption"],0)
            self.assertEqual(r["completed"],rows[0]["completed"])
            self.assertEqual(r["total_cost"],rows[0]["total_cost"])

    def test_stock(self):
        s=self.c["scenarios"][0]
        rows=simulate(self.c,s)
        r=self.c["baseline"]["roles"]["clinical"]
        self.assertAlmostEqual(rows[1]["clinical_fte"],r["fte"]*(1-r["exit"]*s["exit_multiplier"])+r["entrant"]*s["entrant_multiplier"])

    def test_grid(self):
        self.assertEqual(len(list(sensitivity(self.c))),81)

    def test_invalid(self):
        c=copy.deepcopy(self.c)
        c["baseline"]["roles"]["clinical"]["work"]=0
        with self.assertRaises(ValueError):
            simulate(c,c["scenarios"][0])


if __name__=="__main__":
    unittest.main()
