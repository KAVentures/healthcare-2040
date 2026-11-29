import unittest
from validate import validate


class RegistryTests(unittest.TestCase):
    def setUp(self):
        self.src = "## E001\nExample\n"
        self.claim = {"id":"C001","sources":["E001"]}
        self.rec = {"id":"R001","version":1,"status":"candidate",
                    "type":"research_design","statement":"Example","scope":"Research only",
                    "sources":["E001"],"claims":["C001"],"uncertainty":"Unknown",
                    "decision_owner":"Reviewer","affected_editions":["public"],"review":"Pending"}

    def test_valid(self):
        self.assertEqual(validate(self.src,[self.claim],[self.rec]),[])

    def test_missing_source(self):
        self.assertTrue(validate(self.src,[{"id":"C001","sources":["E002"]}],[self.rec]))

    def test_duplicate(self):
        self.assertTrue(validate(self.src+self.src,[self.claim,self.claim],[self.rec]))

    def test_unknown_claim(self):
        self.assertTrue(validate(self.src,[self.claim],[dict(self.rec,claims=["C002"])]))

    def test_bad_status(self):
        self.assertTrue(validate(self.src,[self.claim],[dict(self.rec,status="approved_clinical")]))

    def test_missing_scope(self):
        self.assertTrue(validate(self.src,[self.claim],[dict(self.rec,scope="")]))


if __name__ == "__main__":
    unittest.main()
