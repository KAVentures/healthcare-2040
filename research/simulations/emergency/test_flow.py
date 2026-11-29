import unittest
from dataclasses import replace
from flow import Config, Episode, Simulation, experiment, generate, simulate


class FlowTests(unittest.TestCase):
    def config(self, **kwargs):
        return replace(Config(hours=10, warmup=0, spaces=2, clinicians=1, beds=1),
                       **kwargs)

    def test_empty(self):
        result = simulate(self.config(arrival_rate=0), 42)
        self.assertEqual(result["cohort"], 0)
        self.assertIsNone(result["cohort_ed_exit_fraction"])
        self.assertEqual(result["ed_mean_occupancy"], 0)

    def test_exogenous_cases_unchanged(self):
        base = self.config()
        faster = replace(base, assessment_multiplier=.8, beds=3)
        self.assertEqual(generate(base, 42), generate(faster, 42))

    def test_one_nonadmitted(self):
        case = Episode(0, 1, 2, False, 4, 1)
        result = Simulation(self.config(), [case]).run()
        self.assertEqual(result["ed_exits_interval"], 1)
        self.assertEqual(result["ed_los_p90_exited_hours"], 2)
        self.assertEqual(result["assessment_wait_p90_started_hours"], 0)
        self.assertAlmostEqual(result["ed_mean_occupancy"], 2 / 20)

    def test_blocking(self):
        cases = [Episode(0, 0, 1, True, 20, 1),
                 Episode(1, 0.1, 1, True, 20, 1)]
        result = Simulation(self.config(), cases).run()
        self.assertEqual(result["ed_exits_interval"], 1)
        self.assertEqual(result["boarding_at_cutoff"], 1)
        self.assertEqual(result["outstanding_cohort"], 1)

    def test_ward_transfer_releases_ed(self):
        cases = [Episode(0, 0, 1, True, 2, 1),
                 Episode(1, 0.1, 1, True, 2, 1)]
        result = Simulation(self.config(), cases).run()
        self.assertEqual(result["ed_exits_interval"], 2)
        self.assertEqual(result["ward_exits_interval"], 2)
        self.assertEqual(result["boarding_p90_transferred_hours"], 1)
        self.assertEqual(result["outstanding_cohort"], 0)

    def test_censoring(self):
        case = Episode(0, 9.5, 2, False, 4, 1)
        result = Simulation(self.config(), [case]).run()
        self.assertEqual(result["cohort"], 1)
        self.assertEqual(result["cohort_assessment_fraction"], 1)
        self.assertEqual(result["cohort_ed_exit_fraction"], 0)
        self.assertIsNone(result["ed_los_p90_exited_hours"])

    def test_repeatable(self):
        self.assertEqual(simulate(self.config(), 42), simulate(self.config(), 42))

    def test_warmup_and_interval_exit(self):
        case = Episode(0, 1, 4, False, 4, 1)
        result = Simulation(self.config(warmup=3), [case]).run()
        self.assertEqual(result["arrivals_interval"], 0)
        self.assertEqual(result["ed_exits_interval"], 1)
        self.assertEqual(result["cohort"], 0)

    def test_validation(self):
        for cfg in (self.config(beds=0), self.config(warmup=10),
                    self.config(admission_probability=1.1)):
            with self.assertRaises(ValueError):
                generate(cfg, 42)

    def test_experiment(self):
        report = experiment(self.config(), 2, 42)
        self.assertEqual(report["baseline"]["paired_difference"], {})
        self.assertEqual(report["demand_surge"]["paired_difference"], {})
        self.assertEqual(report["added_beds"]["paired_difference"]["cohort"]["mean"], 0)


if __name__ == "__main__":
    unittest.main()
