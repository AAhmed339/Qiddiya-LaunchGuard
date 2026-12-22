"""Reproduce the filtered state shown in the demo video: Destination=Aquarabia (D002), Workstream=Technology & ICT (W02).
Filter paths follow the model's active relationships (FactTask/FactTraining reach Destination and Workstream through DimAsset)."""
import sys, pandas as pd
x = sys.argv[1]; S = lambda n: pd.read_excel(x, sheet_name=n)
a, t, tr, rw, r = S("DimAsset"), S("FactTask"), S("FactTraining"), S("FactReadinessWeekly"), S("FactRisk")
D, W = "D002", "W02"
assets = a[(a.DestinationID == D) & (a.WorkstreamID == W)].AssetID
rwf = rw[(rw.DestinationID == D) & (rw.WorkstreamID == W)]
latest = rwf[rwf.SnapshotDate == rwf.SnapshotDate.max()]
print("Readiness", latest.ReadinessPct.mean() / 100)
rf = r[(r.DestinationID == D) & (r.WorkstreamID == W) & (r.RiskStatus != "Closed")]
print("High risks", (rf.RiskScore >= 15).sum())
print("Blocked (via DimAsset)", ((t.AssetID.isin(assets)) & (t.Status == "Blocked")).sum())
trf = tr[tr.AssetID.isin(assets)]
print("Training", trf.Completed.sum() / trf.Assigned.sum())
