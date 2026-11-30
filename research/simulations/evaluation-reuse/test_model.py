import unittest
from model import Site, compare, minimum_sites_strict_saving


class ReuseTests(unittest.TestCase):
    def sites(self,n,r=1,a=10):
        return [Site(str(i),15,r,a) for i in range(n)]

    def test_strict_threshold(self):
        self.assertEqual(minimum_sites_strict_saving(40,100,10),5)
        self.assertLess(compare(40,100,self.sites(4))["saving_if_equivalent_evidence"],0)
        self.assertEqual(compare(40,100,self.sites(5))["saving_if_equivalent_evidence"],10)

    def test_partial_transfer(self):
        out=compare(40,100,self.sites(5,.5))
        self.assertEqual(out["saving_if_equivalent_evidence"],-90)

    def test_no_reuse(self):
        out=compare(40,100,self.sites(5,0))
        self.assertEqual(out["saving_if_equivalent_evidence"],-190)

    def test_local_cancels(self):
        a=compare(40,100,[Site("a",0,1,1)])
        b=compare(40,100,[Site("a",200,1,1)])
        self.assertEqual(a["saving_if_equivalent_evidence"],
                         b["saving_if_equivalent_evidence"])

    def test_no_threshold(self):
        self.assertIsNone(minimum_sites_strict_saving(40,100,40))

    def test_strict_equality(self):
        self.assertEqual(minimum_sites_strict_saving(40,40,0),3)

    def test_invalid(self):
        for sites in ([],[Site("a",0,1.1,0)],[Site("a",0,1,0)]*2):
            with self.assertRaises(ValueError):
                compare(40,100,sites)


if __name__=="__main__":
    unittest.main()
