"""Offline structural audit of the Healthcare 2040 editorial registers."""
from collections import Counter, defaultdict
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[2]


def read_json(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def audit(source_text, claims, recommendations, themes):
    pieces = re.split(r"^## (E\d+)[ \t]*$", source_text, flags=re.MULTILINE)
    source_ids = pieces[1::2]
    bodies = pieces[2::2]
    locators = defaultdict(list)
    no_locator = []
    for ident, body in zip(source_ids, bodies):
        match = re.search(r'https?://[^\s<>"\]]+', body)
        if match:
            locator = re.sub(r'[.,;)]$', '', match.group())
            locators[locator].append(ident)
        else:
            no_locator.append(ident)
    claim_ids = [row["id"] for row in claims]
    recommendation_ids = [row["id"] for row in recommendations]
    theme_ids = [row["id"] for row in themes]
    known_sources = set(source_ids)
    known_claims = set(claim_ids)
    covered = {c for theme in themes for c in theme.get("claims", [])}
    def duplicates(items):
        return sorted(k for k, v in Counter(items).items() if v > 1)
    return {
        "source_records": len(source_ids),
        "claim_records": len(claim_ids),
        "recommendation_records": len(recommendation_ids),
        "theme_records": len(theme_ids),
        "claim_statuses": dict(sorted(Counter(c.get("status", "missing") for c in claims).items())),
        "claim_certainty": dict(sorted(Counter(c.get("certainty", "missing") for c in claims).items())),
        "duplicate_source_ids": duplicates(source_ids),
        "duplicate_claim_ids": duplicates(claim_ids),
        "duplicate_recommendation_ids": duplicates(recommendation_ids),
        "duplicate_theme_ids": duplicates(theme_ids),
        "sources_without_primary_locator": sorted(no_locator),
        "duplicate_primary_locator_strings": [
            {"locator": url, "source_ids": ids}
            for url, ids in sorted(locators.items()) if len(ids) > 1
        ],
        "claims_missing_source_reference": sorted(
            c["id"] for c in claims if not c.get("sources")
        ),
        "unknown_claim_source_links": sorted(
            [c["id"], sid] for c in claims
            for sid in c.get("sources", []) if sid not in known_sources
        ),
        "unknown_recommendation_source_links": sorted(
            [r["id"], sid] for r in recommendations
            for sid in r.get("sources", []) if sid not in known_sources
        ),
        "unknown_recommendation_claim_links": sorted(
            [r["id"], cid] for r in recommendations
            for cid in r.get("claims", []) if cid not in known_claims
        ),
        "unknown_theme_claim_links": sorted(
            [t["id"], cid] for t in themes
            for cid in t.get("claims", []) if cid not in known_claims
        ),
        "claims_not_in_theme_registry": sorted(known_claims - covered),
    }


def main():
    report = audit(
        (ROOT / "evidence/SOURCES.md").read_text(encoding="utf-8"),
        read_json("evidence/claims.json")["claims"],
        read_json("evidence/living/recommendations.json")["recommendations"],
        read_json("blueprint/editorial/chapter-registry.json")["themes"],
    )
    print(json.dumps(report, indent=2, ensure_ascii=False))
    error_fields = (
        "duplicate_source_ids", "duplicate_claim_ids",
        "duplicate_recommendation_ids", "duplicate_theme_ids",
        "sources_without_primary_locator", "claims_missing_source_reference",
        "unknown_claim_source_links", "unknown_recommendation_source_links",
        "unknown_recommendation_claim_links", "unknown_theme_claim_links",
    )
    return int(any(report[key] for key in error_fields))


if __name__ == "__main__":
    raise SystemExit(main())
