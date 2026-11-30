import unittest
from contract import Request,Grant,State,Store,Workflow


class ContractTests(unittest.TestCase):
    def setUp(self):
        self.store=Store()
        self.store.add("synthetic-a")
        self.store.add("synthetic-b")
        self.r=Request("req-1","synthetic-a",0,"attach_marker","example")
        self.g=Grant(self.r,True)

    def test_complete(self):
        w=Workflow(self.r)
        w.authorize(self.g)
        w.dispatch(self.store)
        self.assertEqual(w.state,State.ACKNOWLEDGED)
        self.assertTrue(w.verify(self.store))
        self.assertEqual(w.state,State.COMPLETED)

    def test_no_proposal_execution(self):
        with self.assertRaises(ValueError):
            Workflow(self.r).dispatch(self.store)

    def test_wrong_scope(self):
        w=Workflow(self.r)
        w.authorize(Grant(Request("req-1","synthetic-b",0,"attach_marker","example"),True))
        self.assertEqual(w.state,State.REJECTED)
        self.assertEqual(self.store.read("synthetic-b"),(0,()))

    def test_retry(self):
        first=self.store.apply(self.r,self.g)
        self.assertEqual(first,self.store.apply(self.r,self.g))
        self.assertEqual(self.store.read("synthetic-a"),(1,("example",)))

    def test_uncertain_reply(self):
        w=Workflow(self.r)
        w.authorize(self.g)
        w.dispatch(self.store,lose_reply=True)
        self.assertEqual(w.state,State.UNCERTAIN)
        self.assertTrue(w.reconcile(self.store))
        self.assertTrue(w.verify(self.store))

    def test_stale(self):
        self.store.apply(self.r,self.g)
        other=Request("req-2","synthetic-a",0,"attach_marker","other")
        with self.assertRaises(ValueError):
            self.store.apply(other,Grant(other,True))

    def test_changed_state(self):
        w=Workflow(self.r)
        w.authorize(self.g)
        w.dispatch(self.store)
        other=Request("req-2","synthetic-a",1,"attach_marker","other")
        self.store.apply(other,Grant(other,True))
        self.assertFalse(w.verify(self.store))
        self.assertEqual(w.state,State.UNCERTAIN)

    def test_unsupported_operation(self):
        r=Request("req-2","synthetic-a",0,"unapproved","x")
        with self.assertRaises(PermissionError):
            self.store.apply(r,Grant(r,True))


if __name__=="__main__":
    unittest.main()
