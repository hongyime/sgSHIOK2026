from pathlib import Path
import json
import sys

combined = Path(sys.argv[1])
chunks = sorted((combined / "chunks").glob("chunk_*.json"))
records = 0
states = {}
for path in chunks:
    payload = json.loads(path.read_text(encoding="utf-8"))
    records += len(payload)
    for item in payload:
        state = str(item.get("state"))
        states[state] = states.get(state, 0) + 1
(combined / "combined_manifest.json").write_text(
    json.dumps({"ok": True, "chunk_count": len(chunks), "records": records, "state_counts": dict(sorted(states.items()))}, indent=2, sort_keys=True),
    encoding="utf-8",
)
print(json.dumps({"chunk_count": len(chunks), "records": records, "state_counts": dict(sorted(states.items()))}, indent=2, sort_keys=True))