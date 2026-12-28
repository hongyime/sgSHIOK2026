from pathlib import Path
import sys
import pandas as pd

universe = Path(sys.argv[1])
out_dir = Path(sys.argv[2])
workers = int(sys.argv[3])
rows = pd.read_parquet(universe)
rows["postal_code"] = rows["postal_code"].astype(str).str.zfill(6)
rows = rows.sort_values("postal_code", kind="stable").reset_index(drop=True)
for index in range(workers):
    part = rows.iloc[index::workers].copy()
    part_path = out_dir / f"part{index + 1:02d}_of{workers:02d}.parquet"
    part.to_parquet(part_path, index=False)
    print(f"{part_path} rows={len(part)} ready={(part['status'] == 'READY_TO_SCORE').sum()}")