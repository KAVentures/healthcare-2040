import unittest
from model import transfer_interval, after_transfer, released_hours, allocation, bound


class CrossBoundaryTests(unittest.TestCase):
    def test_feasible(self):
        self.assertEqual(transfer_interval(1200000,-700000),(700000,1200000))

    def test_infeasible(self):
        self.assertIsNone(transfer_interval(400000,-700000))
        self.assertIsNone(transfer_interval(-1,100))

    def test_boundary(self):
        self.assertEqual(transfer_interval(700000,-700000),(700000,700000))

    def test_conservation(self):
        self.assertEqual(after_transfer(1200000,-700000,900000),
                         {"first_net":300000,"second_net":200000,"joint_net":500000})

    def test_hours(self):
        self.assertAlmostEqual(released_hours(10000,.8,.9,12,3,100),940)

    def test_allocation(self):
        r=allocation(940,.6,.1,.2)
        self.assertAlmostEqual(sum(r.values()),940)
        self.assertEqual(allocation(-10,.6,.1,.2)["additional_work_hours"],10)
        with self.assertRaises(ValueError):
            allocation(10,.6,.6,0)

    def test_capacity(self):
        self.assertEqual(bound(160,140,100),100)
        self.assertEqual(bound(160,140,130),130)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            transfer_interval(float("nan"),1)
        with self.assertRaises(ValueError):
            released_hours(100,.8,1.1,10,2,0)


if __name__ == "__main__":
    unittest.main()
