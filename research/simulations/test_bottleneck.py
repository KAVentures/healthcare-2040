import unittest
from bottleneck import BASELINE, capacity_bound, intervene


class CapacityTests(unittest.TestCase):
    def test_baseline(self):
        self.assertEqual(capacity_bound(BASELINE, 150), 90)

    def test_nonbinding_improvement(self):
        self.assertEqual(capacity_bound(intervene(BASELINE, {"clinician": .2}), 150), 90)

    def test_bottleneck_moves(self):
        self.assertEqual(capacity_bound(intervene(BASELINE, {"diagnostics": .2}), 150), 100)

    def test_combined(self):
        self.assertAlmostEqual(capacity_bound(intervene(BASELINE, {"diagnostics": .2, "rooms": .2}), 150), 108)

    def test_demand_limited(self):
        self.assertEqual(capacity_bound(BASELINE, 80), 80)

    def test_zero_capacity(self):
        self.assertEqual(capacity_bound(intervene(BASELINE, {"diagnostics": -1}), 150), 0)

    def test_invalid_inputs(self):
        for caps, demand in [({}, 100), ({"x": -1}, 100), (BASELINE, -1), (BASELINE, float("nan"))]:
            with self.assertRaises(ValueError):
                capacity_bound(caps, demand)
        with self.assertRaises(ValueError):
            intervene(BASELINE, {"unknown": .1})
        with self.assertRaises(ValueError):
            intervene(BASELINE, {"clinician": -1.1})


if __name__ == "__main__":
    unittest.main()
