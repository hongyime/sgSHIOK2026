"""P575 delta report: repaired-network subset scores vs published bundle.

Reads the completed fresh subset run (12 chunks, 1200 records) and the
published bundle score shards, computes total/bus deltas plus determinism
notes, and writes qa/p575_compare/p575_delta_report.json.
"""
from __future__ import annotations

import json
import statistics
from pathlib import Path

ROOT = Path(r"C:\sgSHIOK2026")
FRESH = ROOT / "processed/score_batches/subset_p575_networkfix_fresh_20260826"
PUBLISHED = ROOT / "web/public/data/generated_20260805_prefer_scored_routed/scores"
OUT = ROOT / "qa/p575_compare/p575_delta_report.json"

def load_new() -> dict[str, dict]:
    new: dict[str, dict] = {}
    for chunk in sorted((FRESH / "chunks").glob("chunk_*.json")):
        for rec in json.loads(chunk.read_text(encoding="utf-8")):
            new[str(rec["postal"])] = rec
    return new

def load_old(want: set[str]) -> dict[str, dict]:
    old: dict[str, dict] = {}
    for shard in sorted(PUBLISHED.glob("*.json")):
        if "index" in shard.name.lower():
            continue
        arr = json.loads(shard.read_text(encoding="utf-8"))
        if not isinstance(arr, list):
            continue
        for rec in arr:
            if not isinstance(rec, dict):
                continue
            p = str(rec.get("postal"))
            if p in want and p not in old:
                old[p] = rec
        if len(old) == len(want):
            break
    return old

def num(v) -> float | None:
    return float(v) if isinstance(v, (int, float)) else None

def main() -> None:
    new = load_new()
    want = set(new)
    old = load_old(want)
    missing = sorted(want - set(old))

    pairs = []
    state_transitions: dict[str, int] = {}
    for p in sorted(want & set(old)):
        o, n = old[p], new[p]
        so, sn = str(o.get("state")), str(n.get("state"))
        if so != sn:
            state_transitions[f"{so}->{sn}"] = state_transitions.get(f"{so}->{sn}", 0) + 1
        pairs.append((p, o, n))

    both_scored = [
        (p, o, n) for p, o, n in pairs
        if num(o.get("total")) is not None and num(n.get("total")) is not None
    ]
    abs_deltas = [abs(num(n["total"]) - num(o["total"])) for _, o, n in both_scored]
    median_abs = statistics.median(abs_deltas) if abs_deltas else None
    max_abs = max(abs_deltas) if abs_deltas else None
    changed_rows = sum(1 for d in abs_deltas if d > 1e-9)

    def bus(rec) -> float | None:
        s = rec.get("subscores") or {}
        return num(s.get("bus"))

    bus_zero_old = sum(1 for _, o, _ in pairs if bus(o) == 0.0)
    bus_zero_new = sum(1 for _, _, n in pairs if bus(n) == 0.0)
    zero_to_pos = sum(1 for _, o, n in pairs if bus(o) == 0.0 and (bus(n) or 0.0) > 0.0)
    pos_to_zero = sum(1 for _, o, n in pairs if (bus(o) or 0.0) > 0.0 and bus(n) == 0.0)

    def has_fallback(rec) -> bool:
        return "direct_bus_fallback" in (rec.get("provenance") or {})

    newly_routed_from_zero = sum(
        1 for _, o, n in pairs
        if bus(o) == 0.0 and (bus(n) or 0.0) > 0.0 and not has_fallback(n)
    )
    still_fallback_bus_zero = sum(
        1 for _, o, n in pairs if bus(o) == 0.0 and bus(n) == 0.0 and has_fallback(n)
    )
    fallback_records_new = sum(1 for _, _, n in pairs if has_fallback(n))
    fallback_records_old = sum(1 for _, o, _ in pairs if has_fallback(o))

    cr_mismatch = []
    cr_max_diff = 0.0
    for p, o, n in pairs:
        co, cn = num((o.get("paths") or {}).get("covered_ratio")), num((n.get("paths") or {}).get("covered_ratio"))
        if co is None and cn is None:
            continue
        if co is None or cn is None:
            cr_mismatch.append({"postal": p, "old": co, "new": cn})
            continue
        d = abs(co - cn)
        if d > 1e-9:
            cr_max_diff = max(cr_max_diff, d)
            cr_mismatch.append({"postal": p, "old": co, "new": cn, "absdiff": d})

    report = {
        "task": "P575",
        "subset_size": len(want),
        "matched_in_published": len(pairs),
        "missing_in_published": missing[:20],
        "missing_count": len(missing),
        "state_transitions": state_transitions,
        "pairs_both_scored": len(both_scored),
        "totals_changed_rows_gt_1e-9": changed_rows,
        "median_abs_total_delta": median_abs,
        "max_abs_total_delta": max_abs,
        "bus_zero_count_old": bus_zero_old,
        "bus_zero_count_new": bus_zero_new,
        "bus_zero_to_positive": zero_to_pos,
        "bus_positive_to_zero": pos_to_zero,
        "newly_routed_from_zero_no_fallback": newly_routed_from_zero,
        "still_fallback_and_zero": still_fallback_bus_zero,
        "fallback_records_old": fallback_records_old,
        "fallback_records_new": fallback_records_new,
        "covered_ratio_mismatch_count": len(cr_mismatch),
        "covered_ratio_max_absdiff": cr_max_diff,
        "covered_ratio_mismatch_sample": cr_mismatch[:10],
        "assertions": {
            "a_bus_zero_decreases": bus_zero_new < bus_zero_old,
            "b_covered_ratio_stable": len(cr_mismatch) == 0,
            "c_median_abs_total_le_5": (median_abs is not None and median_abs <= 5.0),
        },
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(report, indent=2, sort_keys=True) + "\n", encoding="utf-8")
    print(json.dumps(report, indent=2, sort_keys=True))

if __name__ == "__main__":
    main()
