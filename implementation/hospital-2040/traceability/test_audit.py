import copy
import json
from pathlib import Path
import unittest
from audit import audit


HERE=Path(__file__).parent


class TraceabilityTests(unittest.TestCase):
    def setUp(self):
        self.payload=json.loads((HERE/"fixtures/recovery.json").read_text())

    def append(self, episode, obligation, typ, data):
        seq=max(e["seq"] for e in self.payload["events"])+1
        self.payload["events"].append(dict(id=f"test-{seq}",seq=seq,
            episode=episode,obligation=obligation,type=typ,data=data))

    def test_recovery_fixture(self):
        r=audit(self.payload)
        self.assertEqual(r["distinct_events"],22)
        self.assertEqual(r["identical_replays"],1)
        self.assertEqual(r["episodes"],3)
        self.assertEqual(r["obligations"],5)
        self.assertEqual(r["states"],{"confirmed":2,"open":2,"unknown":1})
        self.assertEqual(r["pending_transfers"],1)
        self.assertEqual(r["corrected_obligations"],1)
        outstanding={x["obligation"]:x for x in r["outstanding"]}
        self.assertEqual(outstanding["handoff-2"]["owner"],"service-D")
        self.assertEqual(outstanding["result-1"]["state"],"open")

    def test_conflicting_replay(self):
        e=copy.deepcopy(self.payload["events"][0])
        e["data"]["owner"]="other"
        self.payload["events"].append(e)
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_unknown_prevents_retry(self):
        self.append("episode-C","result-2","attempted",
                    dict(owner="service-D",attempt_id="retry",authority_ref="authority"))
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_transfer_requires_ack(self):
        self.append("episode-C","handoff-2","transfer_committed",
                    dict(transfer_id="transfer-2",from_owner="service-D",ack_ref="invented"))
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_ack_not_commit(self):
        self.append("episode-C","handoff-2","transfer_acknowledged",
                    dict(transfer_id="transfer-2",receiver="service-E",ack_ref="ack-2"))
        r=audit(self.payload)
        row=next(x for x in r["outstanding"] if x["obligation"]=="handoff-2")
        self.assertEqual(row["owner"],"service-D")
        self.assertEqual(row["transfer"]["ack_ref"],"ack-2")

    def test_valid_transfer(self):
        self.append("episode-C","handoff-2","transfer_acknowledged",
                    dict(transfer_id="transfer-2",receiver="service-E",ack_ref="ack-2"))
        self.append("episode-C","handoff-2","transfer_committed",
                    dict(transfer_id="transfer-2",from_owner="service-D",ack_ref="ack-2"))
        r=audit(self.payload)
        row=next(x for x in r["outstanding"] if x["obligation"]=="handoff-2")
        self.assertEqual(row["owner"],"service-E")
        self.assertIsNone(row["transfer"])

    def test_wrong_owner(self):
        self.append("episode-A","result-1","attempted",
                    dict(owner="service-B",attempt_id="retry",authority_ref="authority"))
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_unknown_reconciliation(self):
        self.append("episode-C","result-2","attempt_resolved_failed",
                    dict(owner="service-D",attempt_id="attempt-5",reconciliation_ref="reconciliation-5"))
        self.append("episode-C","result-2","attempted",
                    dict(owner="service-D",attempt_id="attempt-6",authority_ref="authority-6"))
        self.append("episode-C","result-2","confirmed",
                    dict(owner="service-D",attempt_id="attempt-6",evidence_ref="observation-6"))
        r=audit(self.payload)
        self.assertEqual(r["states"]["confirmed"],3)

    def test_completion_without_attempt(self):
        self.append("episode-A","result-1","confirmed",
                    dict(owner="service-A",attempt_id="attempt-1",evidence_ref="new"))
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_reused_evidence(self):
        self.append("episode-C","result-2","confirmed",
                    dict(owner="service-D",attempt_id="attempt-5",evidence_ref="observation-2"))
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_out_of_order(self):
        self.payload["events"][1]["seq"]=0
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_unknown_obligation(self):
        self.append("episode-C","missing","attempted",
                    dict(owner="service-D",attempt_id="attempt-X",authority_ref="authority"))
        with self.assertRaises(ValueError):
            audit(self.payload)

    def test_unrecognized_fields(self):
        self.payload["events"][0]["data"]["extra"]="unexpected"
        with self.assertRaises(ValueError):
            audit(self.payload)


if __name__=="__main__":
    unittest.main()
