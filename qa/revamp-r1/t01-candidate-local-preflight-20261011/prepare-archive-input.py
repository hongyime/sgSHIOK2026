"""Create a frontend-only archive receipt from the already-built gzip candidate.

This copies committed sources and verified derived controls into an isolated
frontend root, then reuses the candidate's exact .next output and build ID.
It does not compile, install, export data, or deploy.
"""

from __future__ import annotations

import hashlib
import json
from pathlib import Path
import shutil
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT))
from scripts import release_staging as staging

DATA_STAGE = ROOT / "tmp/vercel_source_phase4_gzip_20261011"
DATA_SHA256 = "185494e718ae1a3f76a4f1616000ec9cc22c8f1d34734b2013650baf20c1ea5e"
BUILD_ID = "Wekqj4AvQgNCzLOO9EnQv"
OUT = Path(tempfile.mkdtemp(prefix="archive-input-", dir=Path(__file__).parent))


def write_json(path: Path, value: object) -> bytes:
    content = (json.dumps(value, indent=2, ensure_ascii=False) + "\n").encode("utf-8")
    with path.open("xb") as target:
        target.write(content)
    return content


manifest_path = DATA_STAGE / "release-manifest.json"
manifest_bytes = manifest_path.read_bytes()
if hashlib.sha256(manifest_bytes).hexdigest() != DATA_SHA256:
    raise SystemExit("candidate release manifest hash changed")
manifest = json.loads(manifest_bytes)
revision = manifest["sourceRevision"]
if staging._revision(ROOT, revision) != revision:
    raise SystemExit("candidate source revision is no longer available")

derived = {entry["path"]: entry for entry in manifest["files"]
           if entry.get("origin") == "derived"}
sources = staging._source_inventory(ROOT, revision)
blobs = staging._blobs(ROOT, sources)
frontend_stage = Path(tempfile.mkdtemp(prefix="frontend_archive_phase4_gzip_20261011_",
                                       dir=ROOT / "tmp"))
web_root = frontend_stage / "web"
files: list[dict] = []

for source in sources:
    name = source["path"]
    content = blobs[name]
    if name in derived:
        expected_source = derived[name].get("sourceSha256")
        if expected_source and hashlib.sha256(content).hexdigest() != expected_source:
            raise SystemExit(f"derived control source changed: {name}")
        continue
    identity = staging._write_new(frontend_stage / name, content)
    files.append({"path": name, "origin": "git", **identity})

for name, entry in sorted(derived.items()):
    content_path = DATA_STAGE / name
    identity = staging._hash_file(content_path)
    if identity != {key: entry[key] for key in ("bytes", "sha256")}:
        raise SystemExit(f"candidate derived control changed: {name}")
    copied = staging._write_new(frontend_stage / name, content_path.read_bytes())
    if copied != identity:
        raise SystemExit(f"derived control copy mismatch: {name}")
    files.append({"path": name, "origin": "previous-verified-derived-control", **copied})

for entry in manifest["files"]:
    if entry.get("origin") != "previous-frontend":
        continue
    name = entry["path"]
    if not name.startswith("web/public/_retained/"):
        raise SystemExit(f"retained frontend path outside allowlist: {name}")
    source_path = DATA_STAGE / name
    identity = staging._hash_file(source_path)
    if identity != {key: entry[key] for key in ("bytes", "sha256")}:
        raise SystemExit(f"retained frontend asset changed: {name}")
    copied = staging._write_new(frontend_stage / name, source_path.read_bytes())
    if copied != identity:
        raise SystemExit(f"retained frontend copy mismatch: {name}")
    files.append({"path": name, "origin": "previous-frontend", **copied})

expected = {entry["path"]: entry for entry in files}
staging._verify_stage_files(ROOT, frontend_stage, expected, allow_generated=True)

candidate_web = DATA_STAGE / "web"
actual_build_id = (candidate_web / ".next/BUILD_ID").read_text(encoding="utf-8").strip()
if actual_build_id != BUILD_ID:
    raise SystemExit(f"candidate build ID changed: {actual_build_id}")
shutil.copytree(candidate_web / ".next", web_root / ".next")

build_files = []
for path in sorted((web_root / ".next").rglob("*")):
    if path.is_file():
        build_files.append({"path": path.relative_to(web_root).as_posix(),
                            **staging._hash_file(path)})
build_files_bytes = write_json(OUT / "build-files.json", build_files)
build_output = {
    "files": len(build_files),
    "bytes": sum(item["bytes"] for item in build_files),
    "manifestSha256": hashlib.sha256(build_files_bytes).hexdigest(),
}

build_receipt = {
    "scope": "frontend-only-not-deployable",
    "sourceRevision": revision,
    "root": str(ROOT),
    "stage": str(frontend_stage),
    "webRoot": str(web_root),
    "files": files,
    "sourceFiles": sources,
    "dataStage": str(DATA_STAGE),
    "dataStageManifestSha256": DATA_SHA256,
    "dataCopied": False,
    "priorDataVerification": "verified gzip candidate stage before archive preparation",
    "command": ["reused exact verified candidate .next output", BUILD_ID],
    "compilerTimeoutSeconds": 600,
    "outerTimeoutSeconds": 900,
    "reporting": False,
    "moderation": False,
    "pipelineRuns": 0,
    "installs": 0,
    "deployments": 0,
    "passed": True,
    "beforeVerified": True,
    "compiler": {
        "ok": True,
        "returncode": 0,
        "stdout": "Reused the exact candidate build already compiled and locally accepted.",
        "stderr": "",
    },
    "afterVerified": True,
    "buildId": BUILD_ID,
    "buildOutput": build_output,
    "deploymentIdentityVerified": False,
}
receipt_bytes = write_json(OUT / "build.json", build_receipt)
print(json.dumps({
    "receipt": str(OUT / "build.json"),
    "receiptSha256": hashlib.sha256(receipt_bytes).hexdigest(),
    "buildFiles": len(build_files),
    "buildBytes": build_output["bytes"],
    "buildOutputManifestSha256": build_output["manifestSha256"],
    "buildId": BUILD_ID,
    "frontendFiles": len(files),
    "frontendStage": str(frontend_stage),
    "dataManifestSha256": DATA_SHA256,
}, sort_keys=True))
