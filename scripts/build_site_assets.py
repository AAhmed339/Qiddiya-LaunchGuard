"""Build web assets for the GitHub Pages showcase.
- Web-sized JPEG copies + thumbnails of the project images (originals stay untouched in the repo).
- site/data/kpis.js: aggregates computed from LaunchData.xlsx with the same logic as the DAX measures,
  sliced per destination so the web view can filter.
Usage: python build_site_assets.py <repo_root> <kpis.json from kpi.py>"""
import sys, json, pathlib
import pandas as pd
from PIL import Image

repo = pathlib.Path(sys.argv[1]); base = json.load(open(sys.argv[2], encoding="utf-8"))
img_out = repo / "site" / "img"; img_out.mkdir(parents=True, exist_ok=True)
(repo / "site" / "data").mkdir(parents=True, exist_ok=True)

GALLERY = [
    ("الملف الاخير لتحليل القدية/الصفحة الاول.png", "report-01-launch-overview"),
    ("الملف الاخير لتحليل القدية/الصفحة  الثاني.png", "report-02-workforce-training"),
    ("الملف الاخير لتحليل القدية/Qiddiya.png", "report-portfolio-board"),
    ("Dashboard_Approved_Final.png", "concept-executive-overview"),
    ("01_Executive_Overview/01_Executive_Overview/Preview/Design_reference.png", "concept-launch-overview"),
    ("لوحة مخاطر القدية المستقبلية.png", "concept-risk-control"),
    ("01_Executive_Overview/6a629397-9d0c-4da2-8764-27db0a1daf69.png", "canvas-launch-overview"),
    ("02_Risk_Control/f4b7da12-9ff1-4508-810e-2add410d821b.png", "canvas-risk-control"),
    ("أدوات/ICON_CATALOG.png", "icon-catalog"),
    ("بانوراما ليلية لمدينة ترفيهية مستقبلية.png", "hero-panorama"),
]
sizes = {}
for src, name in GALLERY:
    im = Image.open(repo / src).convert("RGB")
    sizes[name] = im.size
    for suffix, width, q in (("", 1600, 84), ("-thumb", 640, 78)):
        w = min(width, im.width)
        out = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS) if w < im.width else im
        out.save(img_out / f"{name}{suffix}.jpg", "JPEG", quality=q, optimize=True, progressive=True)
print("images:", {k: v for k, v in sizes.items()})

# ---------- per-destination slices ----------
x = repo / "الملف الاخير لتحليل القدية" / "LaunchData.xlsx"
S = lambda n: pd.read_excel(x, sheet_name=n)
A, Dd, Ws = S("DimAsset"), S("DimDestination"), S("DimWorkstream")
RW, R, Tk, Tr, Rs, In = S("FactReadinessWeekly"), S("FactRisk"), S("FactTask"), S("FactTraining"), S("FactResource"), S("FactInspection")
wmap = Ws.set_index("WorkstreamID").WeightPercent; wname = Ws.set_index("WorkstreamID").WorkstreamName
dname = Dd.set_index("DestinationID").DestinationName
RW["W"] = RW.WorkstreamID.map(wmap)
def weighted(df): return round(float((df.ReadinessPct * df.W).sum() / (df.W.sum() * 100)), 4) if len(df) else None

def slice_for(dest=None):
    f = (lambda df, col="DestinationID": df if dest is None else df[df[col] == dest])
    assets = f(A).AssetID
    rw = f(RW); last = rw.SnapshotDate.max(); latest = rw[rw.SnapshotDate == last]
    r = f(R); op = r[r.RiskStatus != "Closed"]
    tk = Tk[Tk.AssetID.isin(assets)]          # FactTask reaches DimDestination via DimAsset (active path)
    tr = Tr[Tr.AssetID.isin(assets)]          # FactTraining likewise
    ins = In[In.AssetID.isin(assets)]
    rs = f(Rs)
    return {
        "readiness": weighted(latest),
        "critical": weighted(latest[latest.WorkstreamID == "W01"]),
        "openRisks": int(len(op)), "highRisks": int((op.RiskScore >= 15).sum()),
        "blocked": int((tk.Status == "Blocked").sum()), "tasks": int(len(tk)),
        "training": round(float(tr.Completed.sum() / tr.Assigned.sum()), 4),
        "trainingCompleted": int(tr.Completed.sum()), "trainingAssigned": int(tr.Assigned.sum()),
        "failedInspections": int((ins.Result == "Failed").sum()), "inspections": int(len(ins)),
        "planned": int(rs.PlannedFTE.sum()), "available": int(rs.AvailableFTE.sum()),
        "delay": round(float((op.PotentialDelayDays * op.RiskScore).sum() / op.RiskScore.sum()), 2) if len(op) else 0,
        "byWorkstream": [{"id": w, "readiness": weighted(latest[latest.WorkstreamID == w]), "weight": int(wmap[w])} for w in Ws.WorkstreamID],
        "trend": [{"date": d.strftime("%Y-%m-%d"), "v": weighted(g)} for d, g in rw.groupby("SnapshotDate")],
        "matrix": [[int(((op.Impact == i) & (op.Probability == p)).sum()) for p in range(1, 6)] for i in range(1, 6)],
        "resources": [{"id": w, "planned": int(g.PlannedFTE.sum()), "available": int(g.AvailableFTE.sum())} for w, g in rs.groupby("WorkstreamID")],
        "topRisks": [{"id": row.RiskID, "dest": row.DestinationID, "ws": row.WorkstreamID, "p": int(row.Probability),
                      "i": int(row.Impact), "score": int(row.RiskScore), "delay": int(row.PotentialDelayDays)}
                     for row in op.sort_values(["RiskScore", "PotentialDelayDays", "RiskID"], ascending=[False, False, True]).head(6).itertuples()],
    }

data = {
    "asOf": base["LatestSnapshotDate"], "firstSnapshot": base["FirstSnapshotDate"],
    "destinations": [{"id": d, "name": dname[d], "type": Dd.set_index("DestinationID").DestinationType[d]} for d in Dd.DestinationID],
    "workstreams": [{"id": w, "name": wname[w], "weight": int(wmap[w])} for w in Ws.WorkstreamID],
    "rowCounts": base["RowCounts"],
    "dataQuality": {"passed": sum(d["pass"] for d in base["DataQuality"]), "total": len(base["DataQuality"])},
    "slices": {"ALL": slice_for()} | {d: slice_for(d) for d in Dd.DestinationID},
}
# The ALL slice must reproduce the model-level measures computed independently in kpi.py
a = data["slices"]["ALL"]
assert a["readiness"] == base["LatestReadiness"] and a["highRisks"] == base["HighRisks"]
assert a["blocked"] == base["OpenBlockers"] and a["training"] == base["TrainingCompletion"]
(repo / "site" / "data" / "kpis.json").write_text(json.dumps(base, ensure_ascii=False, indent=1), encoding="utf-8")
(repo / "site" / "data" / "dashboard-data.js").write_text(
    "// Generated from LaunchData.xlsx (synthetic demo data). Same logic as the Power BI measures.\n"
    "window.LG_DATA = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
for k, v in data["slices"].items():
    print(k, {kk: v[kk] for kk in ("readiness", "critical", "highRisks", "blocked", "training", "openRisks", "planned", "available")})
