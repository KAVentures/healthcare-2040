from dataclasses import replace
import unittest
from model import example, evaluate, eligible_results


class DelegationTests(unittest.TestCase):
    def setUp(self):
        self.a = example()

    def test_accounting(self):
        r = evaluate(self.a)
        self.assertAlmostEqual(r["accepted"], 7000)
        self.assertAlmostEqual(r["deferred"], 3000)
        self.assertAlmostEqual(r["timely_deferred"] + r["late_deferred"], 3000)
        self.assertAlmostEqual(r["required_human_hours"], 2450)
        self.assertAlmostEqual(r["total_resource_cost_in_scope"], 180500)

    def test_endpoint(self):
        r = evaluate(self.a)
        expected = 7000*.002 + 2850*.005 + 150*.05
        self.assertAlmostEqual(r["expected_hypothetical_endpoint_events"], expected)
        self.assertAlmostEqual(r["hypothetical_endpoint_probability"], expected/10000)

    def test_fallback(self):
        poor = evaluate(replace(self.a, timely_deferral_fraction=.5))
        good = evaluate(self.a)
        self.assertGreater(poor["hypothetical_endpoint_probability"],
                           good["hypothetical_endpoint_probability"])
        self.assertEqual(poor["required_human_hours"], good["required_human_hours"])

    def test_shortfall(self):
        r = evaluate(replace(self.a, staffed_hours=100))
        self.assertAlmostEqual(r["staffed_shortfall_hours"], 2350)

    def test_zero_cases(self):
        r = evaluate(replace(self.a, eligible_cases=0))
        self.assertIsNone(r["hypothetical_endpoint_probability"])
        self.assertEqual(r["required_human_hours"], 100)

    def test_external_eligibility(self):
        self.assertEqual(eligible_results([self.a]), [])
        self.assertEqual(len(eligible_results([replace(self.a, evidence_eligible_assumption=True)])), 1)

    def test_bad_parameters(self):
        for a in (replace(self.a, accepted_fraction=1.1),
                  replace(self.a, staffed_hours=-1),
                  replace(self.a, accepted_human_hours=float("nan"))):
            with self.assertRaises(ValueError):
                evaluate(a)


if __name__ == "__main__":
    unittest.main()
