"""Read-only synthetic obligation traceability; no clinical decisions or execution."""
import argparse
from collections import Counter
import json
from pathlib import Path
import sys


KINDS = {"result", "handoff", "administrative"}
EVENTS = {"open", "transfer_proposed", "transfer_acknowledged", "transfer_committed",
          "transfer_cancelled", "attempted", "unknown", "confirmed", "corrected",
          "attempt_resolved_failed"}
BASE = {"id", "seq", "episode", "obligation", "type", "data"}
FIELDS = {
    "open": {"kind", "owner"},
    "transfer_proposed": {"from_owner", "to_owner", "transfer_id"},
    "transfer_acknowledged": {"transfer_id", "receiver", "ack_ref"},
    "transfer_committed": {"transfer_id", "from_owner", "ack_ref"},
    "transfer_cancelled": {"transfer_id", "from_owner", "reason"},
    "attempted": {"owner", "attempt_id", "authority_ref"},
    "unknown": {"owner", "attempt_id", "reason"},
    "confirmed": {"owner", "attempt_id", "evidence_ref"},
    "corrected": {"owner", "evidence_ref", "reason"},
    "attempt_resolved_failed": {"owner", "attempt_id", "reconciliation_ref"}
}


def nonempty(x):
    return isinstance(x, str) and bool(x.strip())


def require(test, event, reason):
    if not test:
        raise ValueError(f"{event}: {reason}")


def validate_event(e):
    require(isinstance(e, dict), "event", "expected object")
    require(set(e) == BASE, e.get("id","event"), "unexpected or missing fields")
    ident = e["id"]
    require(all(nonempty(e[k]) for k in ("id","episode","obligation","type")),
            ident,"expected nonempty identifier")
    require(type(e["seq"]) is int and e["seq"] >= 0, ident, "invalid sequence")
    require(e["type"] in EVENTS,ident,"unknown event type")
    d = e["data"]
    require(isinstance(d, dict) and set(d) == FIELDS[e["type"]],
            ident,"wrong event data fields")
    require(all(nonempty(v) for v in d.values()), ident,"empty event data")
    return ident


def audit(payload):
    if not isinstance(payload,dict) or not isinstance(payload.get("events"),list):
        raise ValueError("Expected event list")
    states = {}
    seen = {}
    used_attempts = set()
    used_transfers = set()
    used_confirmations = set()
    last_seq = -1
    duplicate_count = 0
    event_counts = Counter()
    for e in payload["events"]:
        ident = validate_event(e)
        if ident in seen:
            require(seen[ident] == e,ident,"conflicting replay")
            duplicate_count += 1
            continue
        require(e["seq"] > last_seq,ident,"sequence not increasing")
        seen[ident] = e
        last_seq = e["seq"]
        event_counts[e["type"]] += 1
        key = (e["episode"],e["obligation"])
        d, typ = e["data"],e["type"]
        if typ == "open":
            require(key not in states,ident,"obligation already opened")
            require(d["kind"] in KINDS,ident,"invalid obligation kind")
            states[key] = {"episode":key[0],"obligation":key[1],"kind":d["kind"],
                           "owner":d["owner"],"state":"open","transfer":None,
                           "attempt":None,"evidence_ref":None,"corrections":0}
            continue
        require(key in states,ident,"unknown obligation")
        s = states[key]
        owner = s["owner"]
        pending = s["transfer"]
        attempt = s["attempt"]

        if typ == "transfer_proposed":
            require(s["state"]=="open" and pending is None and attempt is None,
                    ident,"transfer requires unresolved open obligation with no active operation")
            require(d["from_owner"]==owner and d["to_owner"]!=owner,
                    ident,"incorrect transfer endpoints")
            require(d["transfer_id"] not in used_transfers,ident,"reused transfer ID")
            used_transfers.add(d["transfer_id"])
            s["transfer"]={"id":d["transfer_id"],"receiver":d["to_owner"],"ack_ref":None}

        elif typ == "transfer_acknowledged":
            require(pending is not None and pending["id"]==d["transfer_id"],
                    ident,"no matching transfer")
            require(pending["receiver"]==d["receiver"] and pending["ack_ref"] is None,
                    ident,"wrong receiver or repeated acknowledgment")
            pending["ack_ref"]=d["ack_ref"]

        elif typ == "transfer_committed":
            require(pending is not None and pending["id"]==d["transfer_id"],
                    ident,"no matching transfer")
            require(d["from_owner"]==owner and pending["ack_ref"]==d["ack_ref"],
                    ident,"owner or acknowledgment mismatch")
            s["owner"]=pending["receiver"]
            s["transfer"]=None

        elif typ == "transfer_cancelled":
            require(pending is not None and pending["id"]==d["transfer_id"],
                    ident,"no matching transfer")
            require(d["from_owner"]==owner,ident,"wrong transfer owner")
            s["transfer"]=None

        elif typ == "attempted":
            require(s["state"]=="open" and pending is None and attempt is None,
                    ident,"unresolved attempt or transfer prevents another attempt")
            require(d["owner"]==owner,ident,"wrong attempt owner")
            require(d["attempt_id"] not in used_attempts,ident,"reused attempt ID")
            used_attempts.add(d["attempt_id"])
            s["attempt"]={"id":d["attempt_id"],"authority_ref":d["authority_ref"]}
            s["state"]="attempted"

        elif typ == "unknown":
            require(s["state"]=="attempted" and attempt is not None and attempt["id"]==d["attempt_id"],
                    ident,"no matching attempted operation")
            require(d["owner"]==owner,ident,"wrong attempt owner")
            s["state"]="unknown"

        elif typ == "confirmed":
            require(s["state"] in {"attempted","unknown"} and attempt is not None
                    and attempt["id"]==d["attempt_id"],ident,"no matching pending operation")
            require(d["owner"]==owner,ident,"wrong confirmation owner")
            require(d["evidence_ref"] != attempt["authority_ref"]
                    and d["evidence_ref"] != attempt["id"],
                    ident,"completion reference must be distinct from attempt and declared authority")
            require(d["evidence_ref"] not in used_confirmations,ident,"reused completion reference")
            used_confirmations.add(d["evidence_ref"])
            s["state"]="confirmed"
            s["evidence_ref"]=d["evidence_ref"]
            s["attempt"]=None

        elif typ == "attempt_resolved_failed":
            require(s["state"] in {"attempted","unknown"} and attempt is not None
                    and attempt["id"]==d["attempt_id"],ident,"no matching pending operation")
            require(d["owner"]==owner,ident,"wrong reconciliation owner")
            require(d["reconciliation_ref"] not in {attempt["authority_ref"],attempt["id"]},
                    ident,"reconciliation reference must be distinct")
            s["state"]="open"
            s["attempt"]=None

        elif typ == "corrected":
            require(s["state"]=="confirmed" and d["evidence_ref"]==s["evidence_ref"],
                    ident,"correction does not reference current completion")
            require(d["owner"]==owner,ident,"wrong correction owner")
            s["state"]="open"
            s["evidence_ref"]=None
            s["corrections"]+=1

    rows=[states[k] for k in sorted(states)]
    return {
        "notice":"Declared synthetic state only; no clinical verification or authorization.",
        "distinct_events":len(seen),"identical_replays":duplicate_count,
        "event_counts":dict(sorted(event_counts.items())),
        "episodes":len({s["episode"] for s in rows}),
        "obligations":len(rows),
        "states":dict(sorted(Counter(s["state"] for s in rows).items())),
        "pending_transfers":sum(s["transfer"] is not None for s in rows),
        "corrected_obligations":sum(s["corrections"]>0 for s in rows),
        "outstanding":[s for s in rows if s["state"]!="confirmed"],
        "confirmed":[s for s in rows if s["state"]=="confirmed"]
    }


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("fixture",type=Path)
    args=parser.parse_args()
    try:
        result=audit(json.loads(args.fixture.read_text(encoding="utf-8")))
        print(json.dumps(result,indent=2,sort_keys=True))
    except (ValueError,KeyError,TypeError,OSError) as exc:
        print(f"Invalid event ledger: {exc}",file=sys.stderr)
        return 1
    return 0


if __name__=="__main__":
    raise SystemExit(main())
