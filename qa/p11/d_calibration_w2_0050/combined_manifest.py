from pathlib import Path
import json
import sys

combined = Path(sys.argv[1])
run_root = combined.parent
chunks = sorted((combined / "chunks").glob("chunk_*.json"))
records = 0
states = {}
for path in chunks:
    payload = json.loads(path.read_text(encoding="utf-8"))
    records += len(payload)
    for item in payload:
        state = str(item.get("state"))
        states[state] = states.get(state, 0) + 1
manifest = {"ok": True, "chunk_count": len(chunks), "records": records, "state_counts": dict(sorted(states.items()))}
for part_manifest_path in sorted(run_root.glob("part*_of*/batch_manifest.json")):
    part_manifest = json.loads(part_manifest_path.read_text(encoding="utf-8"))
    for key in ("scoring_fingerprints_by_digest", "scoring_inputs_by_digest", "networks_by_digest"):
        if isinstance(part_manifest.get(key), dict):
            manifest.setdefault(key, {}).update(part_manifest[key])
    if "scoring_provenance_at_start" not in manifest and isinstance(part_manifest.get("scoring_provenance_at_start"), dict):
        manifest["scoring_provenance_at_start"] = part_manifest["scoring_provenance_at_start"]
for name in ("combined_manifest.json", "batch_manifest.json"):
    (combined / name).write_text(
        json.dumps(manifest, indent=2, sort_keys=True),
        encoding="utf-8",
    )
print(json.dumps({"chunk_count": len(chunks), "records": records, "state_counts": dict(sorted(states.items()))}, indent=2, sort_keys=True))