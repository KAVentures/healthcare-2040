import unittest
from model import sequential_retention, union_recall, sensitivity


class PipelineTests(unittest.TestCase):
    def test_examples(self):
        self.assertAlmostEqual(sequential_retention(.8,.95,.9),.684)
        self.assertAlmostEqual(sequential_retention(.8,.99,.9),.7128)
        self.assertAlmostEqual(sequential_retention(.95,.95,.9),.81225)

    def test_union(self):
        self.assertAlmostEqual(union_recall(.8,.8,.8),.8)
        self.assertAlmostEqual(union_recall(.8,.8,.64),.96)
        self.assertAlmostEqual(union_recall(.8,.8,.6),1)

    def test_grid(self):
        rows=list(sensitivity())
        self.assertEqual(len(rows),288)
        for r in rows:
            self.assertGreaterEqual(r["union"]+1e-12,max(r["search_a"],r["search_b"]))
            self.assertLessEqual(r["union"],1)
            self.assertLessEqual(r["retention"],r["union"]+1e-12)

    def test_invalid(self):
        for x in (-.1,1.1,float("nan"),True):
            with self.assertRaises(ValueError):
                sequential_retention(x)
        with self.assertRaises(ValueError):
            union_recall(.8,.8,.1)


if __name__=="__main__":
    unittest.main()
