"""Read-only structural audit for research attempt bookkeeping."""
import argparse
from collections import Counter
from datetime import date
import json
from pathlib import Path
import sys

PHASES = {"exploration", "confirmation", "reproduction"}
STATUSES = {"pending", "failed", "candidate", "inconclusive", "no_result",
            "reported_positive", "reported_negative"}
RELATIONSHIPS = {"not_reviewed", "declared_independent", "not_independent", "unknown"}
TERMINAL = STATUSES - {"pending"}


def nonempty(x):
    return isinstance(x, str) and bool(x.strip())


def parse_date(x):
    if not isinstance(x, str):
        raise ValueError("Expected date string")
    d = date.fromisoformat(x)
    if d.isoformat() != x:
        raise ValueError("Expected YYYY-MM-DD")
    return d


def indexed(rows, label):
    if not isinstance(rows, list):
        raise ValueError(f"{label} must be a list")
    out = {}
    for row in rows:
        ident = row["id"]
        if not nonempty(ident) or ident in out:
            raise ValueError(f"{label}: invalid or duplicate ID")
        out[ident] = row
    return out


def audit(data):
    questions = indexed(data["questions"], "questions")
    attempts = indexed(data["attempts"], "attempts")
    per_question = {i: [] for i in questions}
    dates = {}
    for ident, q in questions.items():
        if not nonempty(q["question"]) or q["status"] not in {"open", "closed"}:
            raise ValueError(f"{ident}: invalid question")
        if q["status"] == "closed" and not nonempty(q["disposition"]):
            raise ValueError(f"{ident}: closed question requires disposition")
    for ident, a in attempts.items():
        qid = a["question_id"]
        if qid not in questions:
            raise ValueError(f"{ident}: unknown question")
        if a["phase"] not in PHASES or a["status"] not in STATUSES:
            raise ValueError(f"{ident}: invalid phase or status")
        if a["reviewer_relationship"] not in RELATIONSHIPS:
            raise ValueError(f"{ident}: invalid reviewer relationship")
        data_ids = a["data_ids"]
        if not isinstance(data_ids, list) or not all(nonempty(i) for i in data_ids) or len(set(data_ids)) != len(data_ids):
            raise ValueError(f"{ident}: invalid declared data IDs")
        if a["plan_id"] is not None and not nonempty(a["plan_id"]):
            raise ValueError(f"{ident}: invalid plan ID")
        start = parse_date(a["started"])
        end = parse_date(a["finished"]) if a["finished"] is not None else None
        if a["status"] in TERMINAL and (end is None or not nonempty(a["result"])):
            raise ValueError(f"{ident}: terminal attempt requires result and finish")
        if a["status"] == "pending" and (end is not None or a["result"] is not None):
            raise ValueError(f"{ident}: pending attempt cannot have final result")
        if end is not None and end < start:
            raise ValueError(f"{ident}: finish precedes start")
        dates[ident] = (start, end)
        per_question[qid].append(ident)
    for ident, a in attempts.items():
        phase = a["phase"]
        parent_id = a["parent_attempt"]
        if phase == "exploration":
            if parent_id is not None:
                raise ValueError(f"{ident}: exploration does not reference a candidate in v1")
            if a["status"] in {"reported_positive", "reported_negative"}:
                raise ValueError(f"{ident}: exploratory result must not be reported as confirmation")
            continue
        if parent_id not in attempts or parent_id == ident:
            raise ValueError(f"{ident}: missing or self-referential candidate")
        p = attempts[parent_id]
        if p["phase"] != "exploration" or p["status"] != "candidate" or p["question_id"] != a["question_id"]:
            raise ValueError(f"{ident}: parent must be an exploratory candidate for the same question")
        if dates[parent_id][1] is None or dates[parent_id][1] > dates[ident][0]:
            raise ValueError(f"{ident}: candidate must finish before confirmation/reproduction starts")
        if not nonempty(a["plan_id"]):
            raise ValueError(f"{ident}: missing declared plan")
        if phase == "confirmation":
            if not p["data_ids"] or not a["data_ids"]:
                raise ValueError(f"{ident}: confirmation requires declared data IDs")
            if set(p["data_ids"]) & set(a["data_ids"]):
                raise ValueError(f"{ident}: development/confirmation data IDs overlap")
        if a["status"] == "candidate":
            raise ValueError(f"{ident}: nonexploratory attempt cannot be a new candidate")
    flags = []
    summaries = []
    for qid, ids in sorted(per_question.items()):
        q = questions[qid]
        rows = [attempts[i] for i in ids]
        if q["status"] == "closed" and any(a["status"] == "pending" for a in rows):
            raise ValueError(f"{qid}: closed question has pending attempts")
        for a in rows:
            if a["phase"] == "exploration" and a["status"] == "candidate":
                related = [b for b in rows if b["parent_attempt"] == a["id"] and b["phase"] == "confirmation"]
                if not any(b["status"] != "pending" for b in related):
                    flags.append({"question": qid, "attempt": a["id"], "reason": "no_completed_confirmation"})
                elif not any(b["reviewer_relationship"] == "declared_independent" and b["status"] != "pending" for b in related):
                    flags.append({"question": qid, "attempt": a["id"], "reason": "no_declared_independent_completed_confirmation"})
            if a["status"] == "pending":
                flags.append({"question": qid, "attempt": a["id"], "reason": "pending"})
        if not rows:
            flags.append({"question": qid, "attempt": None, "reason": "no_attempts"})
        summaries.append({"question":qid,"status":q["status"],"attempts":len(rows),
                          "statuses":dict(sorted(Counter(a["status"] for a in rows).items()))})
    return {"notice":"Structural declarations only; no scientific verification or clinical authorization.",
            "questions":len(questions),"attempts":len(attempts),
            "phases":dict(sorted(Counter(a["phase"] for a in attempts.values()).items())),
            "statuses":dict(sorted(Counter(a["status"] for a in attempts.values()).items())),
            "per_question":summaries,"flags":sorted(flags,key=lambda x:(x["question"],x["attempt"] or "",x["reason"]))}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("register",type=Path)
    args = parser.parse_args()
    try:
        result = audit(json.loads(args.register.read_text(encoding="utf-8")))
        print(json.dumps(result,indent=2,sort_keys=True))
    except (ValueError, KeyError, TypeError, OSError) as exc:
        print(f"Invalid register: {exc}",file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
