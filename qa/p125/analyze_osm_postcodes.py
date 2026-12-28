import json
from pathlib import Path

import pandas as pd


root = Path(r"C:\sgSHIOK2026")
overpass_path = root / "qa" / "p125" / "overpass_sg_addr_postcode.json"
with overpass_path.open("r", encoding="utf-8") as f:
    data = json.load(f)

elements = data.get("elements", [])
postcodes: list[str] = []
by_type: dict[str, int] = {}
invalid: list[str] = []
for element in elements:
    element_type = element.get("type", "?")
    by_type[element_type] = by_type.get(element_type, 0) + 1
    postcode = (element.get("tags") or {}).get("addr:postcode")
    if postcode is None:
        continue
    value = str(postcode).strip()
    postcodes.append(value)
    if not (len(value) == 6 and value.isdigit()):
        invalid.append(value)

distinct = sorted(set(postcodes))
valid = sorted({postcode for postcode in postcodes if len(postcode) == 6 and postcode.isdigit()})

print("overpass_elements", len(elements))
print("overpass_elements_by_type", by_type)
print("overpass_addr_postcode_values", len(postcodes))
print("overpass_distinct_addr_postcode_all", len(distinct))
print("overpass_distinct_addr_postcode_valid_6digit", len(valid))
print("overpass_invalid_distinct_count", len(set(invalid)))
print("overpass_invalid_distinct_sample", sorted(set(invalid))[:20])
print("overpass_first_20_valid", valid[:20])
print("overpass_last_20_valid", valid[-20:])

universe_path = root / "processed" / "postal_universe_candidate_full_registered_geocoded.parquet"
df = pd.read_parquet(universe_path)
print("universe_path", universe_path)
print("universe_rows", len(df))
print("universe_columns", list(df.columns))
postal_col = next((c for c in df.columns if c.lower() in ("postal", "postcode", "postal_code")), None)
if postal_col is None:
    postal_col = next(c for c in df.columns if "postal" in c.lower() or "postcode" in c.lower())
postals = sorted({str(postal).zfill(6) for postal in df[postal_col].dropna()})
print("universe_postal_column", postal_col)
print("universe_distinct_postals", len(postals))

osm_set = set(valid)
universe_set = set(postals)
print("osm_valid_in_universe", len(osm_set & universe_set))
print("osm_valid_not_in_universe", len(osm_set - universe_set))
print("universe_not_in_osm_valid", len(universe_set - osm_set))
coverage = len(osm_set & universe_set) / len(universe_set) * 100 if universe_set else 0.0
print("osm_coverage_of_universe_pct", round(coverage, 6))
print("osm_only_sample", sorted(osm_set - universe_set)[:50])
print("universe_only_sample", sorted(universe_set - osm_set)[:50])
