import unittest
from model import (Project, State, capacity, enumerate_static, greedy, sequence, examples)


class InvestmentTests(unittest.TestCase):
    def setUp(self):
        self.s,self.p,self.u,self.ds,self.dp=examples()

    def test_complementarity(self):
        s=self.s[0]
        self.assertEqual(capacity(s,()),100)
        self.assertEqual(capacity(s,(self.p[0],)),100)
        self.assertEqual(capacity(s,(self.p[1],)),100)
        self.assertEqual(capacity(s,self.p[:2]),160)

    def test_greedy_counterexample(self):
        exact=enumerate_static(self.s,self.p,2)[0]
        myopic=greedy(self.s,self.p,2)
        self.assertEqual(exact["weighted_bound"],160)
        self.assertEqual(myopic["weighted_bound"],101)

    def test_budget_and_regret(self):
        rows=enumerate_static(self.u,self.p,1)
        self.assertTrue(all(r["cost"]<=1 and r["max_regret"]>=0 for r in rows))
        self.assertTrue(any(r["portfolio"]==() for r in rows))

    def test_prerequisite_static(self):
        rows=enumerate_static(self.ds,self.dp,1)
        self.assertTrue(all("enabled_pathway" not in r["portfolio"] for r in rows))

    def test_dynamic(self):
        result=sequence(self.ds,self.dp,(1,1))
        self.assertEqual(result["periods"][0]["selected"],("shared_platform",))
        self.assertEqual(result["periods"][1]["selected"],("enabled_pathway",))
        self.assertEqual(result["discounted_bound"],250)

    def test_earliest_gate(self):
        p=(Project("late",1,(100,100),earliest=2),)
        self.assertEqual(sequence(self.s,p,(1,1))["discounted_bound"],200)

    def test_no_budget(self):
        self.assertEqual(sequence(self.s,self.p,(0,0))["discounted_bound"],200)

    def test_cycles(self):
        p=(Project("a",1,(0,0),("b",)),Project("b",1,(0,0),("a",)))
        with self.assertRaises(ValueError):
            enumerate_static(self.s,p,2)

    def test_invalid_weights(self):
        with self.assertRaises(ValueError):
            enumerate_static((State("bad",(100,100),200,.2),),self.p,2)


if __name__=="__main__":
    unittest.main()
