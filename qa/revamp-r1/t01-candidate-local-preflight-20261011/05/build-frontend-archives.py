from __future__ import annotations

import hashlib
import json
import shutil
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(r"C:\sgSHIOK2026")
if Path.cwd() != ROOT:
    raise SystemExit("Wrong working root")
sys.path.insert(0, str(ROOT))
from scripts.release_staging import read_frontend_archives

RUN = ROOT / "qa/revamp-r1/t01-candidate-local-preflight-20261011"
CURRENT = ROOT / "qa/frontend-assets/active-production-20261011-dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3"
PREVIOUS = ROOT / "qa/frontend-assets/retained-production-20261011-bld_403kn1yag-no-maplibre-6_1_0"
DEPLOYMENT = {
    "id": "dpl_CYm6EAxHRq37XDcptzpQRBi5VEP3",
    "buildId": "bld_6ji4ku2ks",
    "gitCommitSha": "643c862bd8b69157605952b2b2d9bde788401462",
    "gitCommitRef": "main",
    "gitCommitRepo": "hongyime/sgSHIOK2026",
    "aliases": ["sgshiok.hong-yi.me", "sgshiok.vercel.app", "sgshiok-theprawnvercel.vercel.app"],
}


def digest(path: Path) -> tuple[int, str]:
    data = path.read_bytes()
    return len(data), hashlib.sha256(data).hexdigest()


def json_bytes(value: object) -> bytes:
    return (json.dumps(value, sort_keys=True, indent=2, allow_nan=False) + "\n").encode("utf-8")


def create_archive(destination: Path, build_id: str, source_files: list[tuple[str, Path]], receipt: dict) -> dict:
    destination.mkdir(parents=True, exist_ok=False)
    assets = destination / "assets"
    assets.mkdir()
    entries = []
    for relative, source in source_files:
        relative = relative.replace("\\", "/")
        source_bytes, source_sha = digest(source)
        target = assets / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, target)
        copied_bytes, copied_sha = digest(target)
        if (copied_bytes, copied_sha) != (source_bytes, source_sha):
            raise RuntimeError(f"copied bytes changed: {relative}")
        entries.append({"path": relative, "bytes": copied_bytes, "sha256": copied_sha})
    entries.sort(key=lambda entry: entry["path"])
    manifest = {"schemaVersion": 1, "buildId": build_id, "files": entries}
    manifest_bytes = json_bytes(manifest)
    (destination / "frontend-assets.json").write_bytes(manifest_bytes)
    receipt.update({
        "buildId": build_id,
        "fileCount": len(entries),
        "bytes": sum(entry["bytes"] for entry in entries),
        "manifestSha256": hashlib.sha256(manifest_bytes).hexdigest(),
    })
    (destination / "capture-receipt.json").write_bytes(json_bytes(receipt))
    verified = read_frontend_archives(ROOT, [(destination, receipt["manifestSha256"])])[0]
    if len(verified["files"]) != len(entries):
        raise RuntimeError("frontend archive verification count mismatch")
    return receipt


home_capture = json.loads((RUN / "03/capture.json").read_text(encoding="utf-8"))
extra_capture = json.loads((RUN / "04/capture-extra.json").read_text(encoding="utf-8"))
if home_capture.get("failure") or extra_capture.get("failure"):
    raise RuntimeError("live production capture has a top-level failure")
home = next(page for page in home_capture["pages"] if page.get("name") == "home")
if home.get("status") != "ready" or home.get("features") != 4:
    raise RuntimeError("live production home route did not reach the selected four-feature state")
moderation_chunk = "https://sgshiok.hong-yi.me/_next/static/chunks/app/moderation/page-5c5962cc3f574579.js"
if not any(entry.get("url") == moderation_chunk and entry.get("status") == 200 for entry in home_capture["responses"]):
    raise RuntimeError("live production moderator chunk was not observed with HTTP 200")
if extra_capture.get("page", {}).get("status") != "ready":
    raise RuntimeError("live production route was not ready for the runtime file capture")

captured_sources: list[tuple[str, Path]] = []
for entry in home_capture["files"]:
    if entry.get("kind") != "asset":
        continue
    if entry.get("status") != 200:
        raise RuntimeError(f"non-200 production frontend asset: {entry.get('url')}")
    pathname = urlparse(entry["url"]).path.lstrip("/")
    captured_sources.append((pathname, Path(entry["path"])))
for entry in extra_capture["files"]:
    pathname = urlparse(entry["url"]).path.lstrip("/")
    if not pathname.startswith("maplibre/6.4.1/"):
        continue
    if entry.get("status") != 200:
        raise RuntimeError(f"non-200 current MapLibre asset: {entry.get('url')}")
    captured_sources.append((pathname, Path(entry["path"])))

if len(captured_sources) != 18:
    raise RuntimeError(f"expected 15 current Next assets + 3 MapLibre 6.4.1 files, got {len(captured_sources)}")
if len({path.lower() for path, _ in captured_sources}) != len(captured_sources):
    raise RuntimeError("duplicate current production asset path")
current_receipt = {
    "schemaVersion": 1,
    "captureMethod": "headless Chromium network response bodies from the live production alias; read-only GETs",
    "deployment": DEPLOYMENT,
    "captureRuns": [
        {"path": "qa/revamp-r1/t01-candidate-local-preflight-20261011/03/capture.json", "homePage": home,
         "uniqueNextAssetBodies": 15, "moderationChunkStatus": 200},
        {"path": "qa/revamp-r1/t01-candidate-local-preflight-20261011/04/capture-extra.json",
         "currentMapLibreStatuses": extra_capture["fetched"],
         "oldServiceWorkerSha256": next(entry["sha256"] for entry in extra_capture["files"] if urlparse(entry["url"]).path == "/sw.js")},
    ],
    "scope": "Current A home and moderator Next.js assets plus the loaded MapLibre 6.4.1 runtime; prior 6.1.0 runtime files are excluded under the owner-selected T29 removal policy.",
}
current_result = create_archive(CURRENT, DEPLOYMENT["buildId"], captured_sources, current_receipt)

old_source = ROOT / "qa/frontend-assets/active-production-20261011-dpl_23q7z37TL8w4azb1kCJG22jq9GDW"
old_manifest = json.loads((old_source / "frontend-assets.json").read_text(encoding="utf-8"))
old_sources = [
    (entry["path"], old_source / "assets" / entry["path"])
    for entry in old_manifest["files"]
    if not entry["path"].startswith("maplibre/6.1.0/")
]
if len(old_sources) != 14:
    raise RuntimeError("filtered prior frontend inventory is not the expected 14 files")
previous_receipt = {
    "schemaVersion": 1,
    "captureMethod": "filtered copy of the earlier hash-pinned production archive",
    "sourceArchive": "qa/frontend-assets/active-production-20261011-dpl_23q7z37TL8w4azb1kCJG22jq9GDW",
    "sourceBuildId": old_manifest["buildId"],
    "removedPaths": [entry["path"] for entry in old_manifest["files"] if entry["path"].startswith("maplibre/6.1.0/")],
    "reason": "Owner selected removal of public MapLibre 6.1.0 files from the next release.",
}
previous_result = create_archive(PREVIOUS, old_manifest["buildId"], old_sources, previous_receipt)

print(json.dumps({"current": current_result, "previousFiltered": previous_result}, indent=2))
