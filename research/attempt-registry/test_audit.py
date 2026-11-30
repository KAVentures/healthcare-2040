import copy
import json
from pathlib import Path
import unittest
from audit import audit


class AttemptAuditTests(unittest.TestCase):
    def setUp(self):
        self.data=json.loads(Path(__file__).with_name("example.json").read_text())

    def test_example(self):
        result=audit(self.data)
        self.assertEqual(result["questions"],3)
        self.assertEqual(result["attempts"],6)
        self.assertEqual(result["statuses"]["failed"],1)
        self.assertEqual(result["statuses"]["inconclusive"],1)
        self.assertEqual({(f["attempt"],f["reason"]) for f in result["flags"]},
                         {("A4","no_completed_confirmation"),("A5","pending")})

    def test_duplicates(self):
        self.data["attempts"].append(copy.deepcopy(self.data["attempts"][0]))
        with self.assertRaises(ValueError):
            audit(self.data)

    def test_overlap(self):
        self.data["attempts"][2]["data_ids"]=["synthetic-dev-2"]
        with self.assertRaises(ValueError):
            audit(self.data)

    def test_candidate_timing(self):
        self.data["attempts"][2]["started"]="2026-11-03"
        with self.assertRaises(ValueError):
            audit(self.data)

    def test_missing_plan(self):
        self.data["attempts"][2]["plan_id"]=None
        with self.assertRaises(ValueError):
            audit(self.data)

    def test_closed_pending(self):
        self.data["questions"][1]["status"]="closed"
        with self.assertRaises(ValueError):
            audit(self.data)

    def test_no_result(self):
        self.data["attempts"][5]["result"]=None
        with self.assertRaises(ValueError):
            audit(self.data)

    def test_exploration_not_confirmation(self):
        self.data["attempts"][1]["status"]="reported_positive"
        with self.assertRaises(ValueError):
            audit(self.data)


if __name__=="__main__":
    unittest.main()
