import copy
import csv
import json
from pathlib import Path
import unittest
from model import simulate, summarize, sensitivity


HERE=Path(__file__).parent


class HospitalFlowTests(unittest.TestCase):
    def setUp(self):
        self.c=json.loads((HERE/"inputs.json").read_text())

    def test_conservation(self):
        i=self.c["initial"]
        initial=i["waiting"]+i["boarding"]+i["ready_direct"]+i["ready_community"]+sum(i["active_due"])
        for s in self.c["scenarios"]:
            previous=initial
            for r in simulate(self.c,s):
                self.assertAlmostEqual(previous+r["arrivals"],
                    r["ed_exits"]+r["direct_discharged"]+r["community_discharged"]+r["system_stock"],places=6)
                self.assertAlmostEqual(initial+r["cumulative_arrivals"],r["cumulative_exits"]+r["system_stock"],places=6)
                self.assertAlmostEqual(r["ward_active"]+r["ward_ready_direct"]+r["ward_ready_community"],r["ward_occupancy"])
                self.assertLessEqual(r["assessed"],r["assessment_capacity"]+1e-8)
                self.assertLessEqual(r["direct_discharged"],r["direct_capacity"]+1e-8)
                self.assertLessEqual(r["community_discharged"],r["community_capacity"]+1e-8)
                previous=r["system_stock"]

    def test_no_arrivals(self):
        c=copy.deepcopy(self.c)
        c["baseline"]["arrivals"]=0
        r=simulate(c,c["scenarios"][0])[-1]
        self.assertAlmostEqual(r["system_stock"],0)

    def test_no_beds(self):
        c=copy.deepcopy(self.c)
        c["baseline"]["beds"]=0
        r=simulate(c,c["scenarios"][0])
        self.assertTrue(all(x["admitted_old"]==x["admitted_new"]==0 for x in r))

    def test_no_discharge_capacity(self):
        c=copy.deepcopy(self.c)
        c["baseline"]["direct_discharge"]=c["baseline"]["community_discharge"]=0
        r=simulate(c,c["scenarios"][0])
        self.assertTrue(all(x["direct_discharged"]==x["community_discharged"]==0 for x in r))

    def test_sensitivity(self):
        self.assertEqual(len(list(sensitivity(self.c))),192)

    def test_staged_csv(self):
        with (HERE/"scenario-summary.csv").open(newline="") as stream:
            expected={r["scenario"]:r for r in csv.DictReader(stream)}
        for s in self.c["scenarios"]:
            actual=summarize(simulate(self.c,s))
            for key,value in actual.items():
                if key!="scenario":
                    self.assertAlmostEqual(value,float(expected[s["id"]][key]),places=6)

    def test_invalid(self):
        c=copy.deepcopy(self.c)
        c["baseline"]["admission_fraction"]=1.1
        with self.assertRaises(ValueError):
            simulate(c,c["scenarios"][0])


if __name__=="__main__":
    unittest.main()
