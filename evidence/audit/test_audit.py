import unittest
from audit import audit


class AuditTests(unittest.TestCase):
    def setUp(self):
        self.sources = "# Register\n\n## E001\nExample https://example.org/a\n"
        self.claims = [{"id": "C001", "sources": ["E001"], "status": "extracted",
                        "certainty": "not assessed"}]
        self.recs = [{"id": "R001", "sources": ["E001"], "claims": ["C001"]}]
        self.themes = [{"id": "T01", "claims": ["C001"]}]

    def test_valid(self):
        result = audit(self.sources, self.claims, self.recs, self.themes)
        self.assertEqual(result["source_records"], 1)
        self.assertEqual(result["unknown_claim_source_links"], [])
        self.assertEqual(result["claims_not_in_theme_registry"], [])

    def test_duplicate_locator(self):
        result = audit(self.sources + "\n## E002\nOther https://example.org/a\n",
                       self.claims, self.recs, self.themes)
        self.assertEqual(result["duplicate_primary_locator_strings"][0]["source_ids"],
                         ["E001", "E002"])

    def test_missing_links(self):
        result = audit(self.sources, [{"id": "C002", "sources": ["E099"]}],
                       self.recs, self.themes)
        self.assertEqual(result["unknown_claim_source_links"], [["C002", "E099"]])
        self.assertEqual(result["unknown_theme_claim_links"], [["T01", "C001"]])

    def test_duplicate_ids(self):
        result = audit(self.sources + "\n## E001\nOther https://example.org/b\n",
                       self.claims * 2, self.recs * 2, self.themes * 2)
        self.assertEqual(result["duplicate_source_ids"], ["E001"])
        self.assertEqual(result["duplicate_claim_ids"], ["C001"])
        self.assertEqual(result["duplicate_recommendation_ids"], ["R001"])
        self.assertEqual(result["duplicate_theme_ids"], ["T01"])


if __name__ == "__main__":
    unittest.main()
