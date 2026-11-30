"""Read-only evidence dependency graph. Not a clinical or deployment decision engine."""
import argparse
from collections import deque
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[3]
KINDS = {"source", "claim", "recommendation", "theme", "decision",
         "workflow", "communication"}


def load_registry(root=ROOT):
    source_text = (root / "evidence/SOURCES.md").read_text(encoding="utf-8")
    sources = re.findall(r"^## (E\d+)[ \t]*$", source_text, re.MULTILINE)
    claims = json.loads((root / "evidence/claims.json").read_text(encoding="utf-8"))["claims"]
    recs = json.loads((root / "evidence/living/recommendations.json").read_text(encoding="utf-8"))["recommendations"]
    themes = json.loads((root / "blueprint/editorial/chapter-registry.json").read_text(encoding="utf-8"))["themes"]
    if not sources:
        raise ValueError("No registered sources")
    nodes = [{"id": s, "kind": "source", "depends_on": []} for s in sources]
    nodes.extend({"id": c["id"], "kind": "claim", "depends_on": c["sources"]} for c in claims)
    nodes.extend({"id": r["id"], "kind": "recommendation",
                  "depends_on": sorted(set(r["sources"] + r["claims"]))} for r in recs)
    nodes.extend({"id": t["id"], "kind": "theme", "depends_on": t["claims"]} for t in themes)
    return nodes


class Graph:
    def __init__(self, nodes):
        self.nodes = {}
        for node in nodes:
            ident, kind, deps = node["id"], node["kind"], node["depends_on"]
            if not isinstance(ident, str) or not ident.strip() or ident in self.nodes:
                raise ValueError("Invalid or duplicate node ID")
            if kind not in KINDS or not isinstance(deps, list) or any(
                not isinstance(d, str) or not d.strip() for d in deps
            ):
                raise ValueError("Invalid node type or dependencies")
            self.nodes[ident] = {"id": ident, "kind": kind, "depends_on": sorted(set(deps))}
        self.reverse = {ident: [] for ident in self.nodes}
        for ident, node in self.nodes.items():
            for dep in node["depends_on"]:
                if dep not in self.nodes:
                    raise ValueError(f"{ident}: unknown dependency {dep}")
                self.reverse[dep].append(ident)
        for values in self.reverse.values():
            values.sort()
        self._check_acyclic()

    def _check_acyclic(self):
        incoming = {i: len(n["depends_on"]) for i,n in self.nodes.items()}
        todo = deque(sorted(i for i,n in incoming.items() if not n))
        count = 0
        while todo:
            ident = todo.popleft()
            count += 1
            for nxt in self.reverse[ident]:
                incoming[nxt] -= 1
                if incoming[nxt] == 0:
                    todo.append(nxt)
        if count != len(self.nodes):
            raise ValueError("Cyclic dependencies")

    def impact(self, triggers):
        triggers = sorted(set(triggers))
        if not triggers or any(t not in self.nodes for t in triggers):
            raise ValueError("At least one known trigger is required")
        found = {}
        for trigger in triggers:
            paths = {trigger: [trigger]}
            todo = deque([trigger])
            while todo:
                ident = todo.popleft()
                for nxt in self.reverse[ident]:
                    if nxt not in paths:
                        paths[nxt] = paths[ident] + [nxt]
                        todo.append(nxt)
            for ident, path in paths.items():
                if ident != trigger:
                    found.setdefault(ident, {})[trigger] = path
        return {"notice": "Registered review candidates only; no automatic change or authorization.",
                "triggers": triggers,
                "affected": [{"id": i, "kind": self.nodes[i]["kind"],
                              "is_also_trigger": i in triggers,
                              "shortest_paths": found[i],
                              "status": "review_candidate"}
                             for i in sorted(found)]}

    def inventory(self):
        kinds = {k: 0 for k in sorted(KINDS)}
        for node in self.nodes.values():
            kinds[node["kind"]] += 1
        return {"notice": "Registered graph only; no clinical impact estimate.",
                "nodes": len(self.nodes), "edges": sum(len(n["depends_on"]) for n in self.nodes.values()),
                "kinds": kinds,
                "sources_without_registered_dependents": sorted(
                    i for i,n in self.nodes.items() if n["kind"]=="source" and not self.reverse[i]),
                "claims_without_registered_downstream": sorted(
                    i for i,n in self.nodes.items() if n["kind"]=="claim" and not self.reverse[i])}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--fixture", type=Path)
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("inventory")
    p = sub.add_parser("impact")
    p.add_argument("triggers", nargs="+")
    args = parser.parse_args()
    try:
        nodes = json.loads(args.fixture.read_text(encoding="utf-8"))["nodes"] if args.fixture else load_registry()
        graph = Graph(nodes)
        result = graph.inventory() if args.command=="inventory" else graph.impact(args.triggers)
        print(json.dumps(result, indent=2, sort_keys=True))
    except (ValueError, KeyError, TypeError, OSError) as exc:
        print(f"Invalid registry or input: {exc}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
