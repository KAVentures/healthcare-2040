"""Limited structural checks for public research records. Not evidence validation."""
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[2]
ALLOWED_STATES = {"candidate", "extracted", "appraised", "independently_reviewed",
                  "editorially_adopted", "superseded", "corrected", "withdrawn", "retired"}
ALLOWED_EDITIONS = {"policymakers", "healthcare-professionals", "public"}


def unique_ids(rows, pattern, label, errors):
    ids = set()
    for row in rows:
        ident = row.get("id")
        if not isinstance(ident, str) or not re.fullmatch(pattern, ident):
            errors.append(f"{label}: invalid ID {ident!r}")
            continue
        if ident in ids:
            errors.append(f"{label}: duplicate ID {ident}")
        ids.add(ident)
    return ids


def validate(source_text, claims, recommendations):
    errors = []
    matches = re.findall(r"^## (E\d+)\b", source_text, re.MULTILINE)
    source_ids = set(matches)
    if len(matches) != len(source_ids):
        errors.append("Duplicate source IDs")
    if not source_ids:
        errors.append("No source IDs found")
    claim_ids = unique_ids(claims, r"C\d+", "claim", errors)
    unique_ids(recommendations, r"R\d+", "recommendation", errors)
    for row in claims:
        ident = row.get("id", "?")
        links = row.get("sources")
        if not isinstance(links, list) or not links:
            errors.append(f"{ident}: missing source links")
        elif any(not isinstance(x, str) or x not in source_ids for x in links):
            errors.append(f"{ident}: unknown source links")
    for row in recommendations:
        ident = row.get("id", "?")
        for field in ("type", "statement", "scope", "uncertainty", "decision_owner", "review"):
            if not isinstance(row.get(field), str) or not row[field].strip():
                errors.append(f"{ident}: missing {field}")
        state = row.get("status")
        if not isinstance(state, str) or state not in ALLOWED_STATES:
            errors.append(f"{ident}: invalid status")
        version = row.get("version")
        if type(version) is not int or version < 1:
            errors.append(f"{ident}: invalid version")
        for field, universe in (("sources", source_ids), ("claims", claim_ids),
                                ("affected_editions", ALLOWED_EDITIONS)):
            links = row.get(field)
            if not isinstance(links, list):
                errors.append(f"{ident}: {field} must be a list")
            elif any(not isinstance(x, str) or x not in universe for x in links):
                errors.append(f"{ident}: invalid {field} reference")
        if not row.get("sources") and not row.get("claims"):
            errors.append(f"{ident}: no evidence links")
        if not row.get("affected_editions"):
            errors.append(f"{ident}: no affected editions")
    return errors


def main():
    source_text = (ROOT / "evidence/SOURCES.md").read_text(encoding="utf-8")
    claims = json.loads((ROOT / "evidence/claims.json").read_text(encoding="utf-8"))["claims"]
    recommendations = json.loads((ROOT / "evidence/living/recommendations.json").read_text(
        encoding="utf-8"))["recommendations"]
    errors = validate(source_text, claims, recommendations)
    if errors:
        print("\n".join(errors), file=sys.stderr)
        return 1
    print("Structural checks passed; no claim truth or clinical authorization established.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
