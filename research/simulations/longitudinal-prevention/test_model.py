import copy
import json
from pathlib import Path
import unittest
from model import simulate, sensitivity


class CohortTests(unittest.TestCase):
    def setUp(self):
        self.c=json.loads(Path(__file__).with_name("inputs.json").read_text())

    def test_population_conservation(self):
        for s in self.c["scenarios"]:
            previous=0
            for r in simulate(self.c,s):
                self.assertAlmostEqual(sum(r[k] for k in ("active","inactive","disease","dead")),self.c["cohort"])
                self.assertTrue(all(r[k]>=0 for k in ("active","inactive","disease","dead")))
                self.assertGreaterEqual(r["cumulative_incidence"],previous)
                self.assertLessEqual(r["cumulative_incidence"],self.c["cohort"]+1e-8)
                previous=r["cumulative_incidence"]

    def test_no_effect_incidence_independent_of_reach(self):
        s=dict(self.c["scenarios"][-1])
        a=simulate(self.c,s)[-1]
        s["reach"]=0
        b=simulate(self.c,s)[-1]
        self.assertAlmostEqual(a["cumulative_incidence"],b["cumulative_incidence"])
        self.assertAlmostEqual(a["disease_free_person_years"],b["disease_free_person_years"])

    def test_no_incidence(self):
        c=copy.deepcopy(self.c)
        c["annual_incidence"]=0
        self.assertEqual(simulate(c,c["scenarios"][0])[-1]["cumulative_incidence"],0)

    def test_retention_and_waning(self):
        s=dict(self.c["scenarios"][0],reach=.8,retention=1,waning=0)
        a=simulate(self.c,s)[-1]
        b=simulate(self.c,dict(s,retention=.5,waning=.5))[-1]
        self.assertLess(a["cumulative_incidence"],b["cumulative_incidence"])

    def test_grid(self):
        self.assertEqual(len(list(sensitivity(self.c))),144)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            simulate(self.c,dict(self.c["scenarios"][0],reach=1.1))


if __name__=="__main__":
    unittest.main()
