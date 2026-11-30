import unittest
from model import final_error,trajectory,threshold,grid


class VerificationTests(unittest.TestCase):
    def test_examples(self):
        self.assertAlmostEqual(final_error(.1,.5,.01),.059)
        self.assertAlmostEqual(final_error(.01,.5,.01),.0149)

    def test_fixed_point(self):
        e=threshold(.5,.01)
        self.assertAlmostEqual(final_error(e,.5,.01),e)

    def test_closed_form(self):
        for r in grid():
            e,a,b=r["initial_error"],r["conditional_correction"],r["conditional_induced_error"]
            q=threshold(a,b)
            self.assertAlmostEqual(trajectory(e,a,b,5)[-1],q+(1-a-b)**5*(e-q))

    def test_degenerate(self):
        self.assertIsNone(threshold(0,0))
        self.assertEqual(trajectory(.2,0,0,2),[.2,.2,.2])
        self.assertAlmostEqual(trajectory(.2,1,1,2)[-1],.2)

    def test_invalid(self):
        with self.assertRaises(ValueError):
            final_error(.1,.5,1.1)
        with self.assertRaises(ValueError):
            trajectory(.1,.5,.01,-1)


if __name__=="__main__":
    unittest.main()
