import unittest
from sensitivity import scenarios, robust_interval, example


class SensitivityTests(unittest.TestCase):
    def test_examples(self):
        rows = example()
        self.assertEqual(len(rows), 27)
        self.assertEqual(sum(r["feasible_nonnegative_transfer"] for r in rows), 17)
        self.assertIsNone(robust_interval(rows))

    def test_fixed_robust_transfer(self):
        rows = list(scenarios([1000, 1200], [100], [200, 300]))
        self.assertEqual(robust_interval(rows), (300, 900))

    def test_individually_feasible_not_jointly(self):
        # Distinct states each permit a transfer, but the intervals do not overlap.
        rows = list(scenarios([400], [0], [300])) + list(scenarios([1000], [0], [800]))
        self.assertTrue(all(r["feasible_nonnegative_transfer"] for r in rows))
        self.assertIsNone(robust_interval(rows))

    def test_empty(self):
        with self.assertRaises(ValueError):
            robust_interval([])

    def test_invalid(self):
        with self.assertRaises(ValueError):
            list(scenarios([-1], [1], [1]))


if __name__ == "__main__":
    unittest.main()
