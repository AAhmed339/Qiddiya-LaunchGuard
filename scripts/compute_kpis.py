"""Recompute LaunchGuard DAX measures from LaunchData.xlsx and run data-quality checks.
Usage: python kpi.py <xlsx> <out_json>"""
import sys, io, json
import pandas as pd

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding="utf-8")
xlsx, out = sys.argv[1], sys.argv[2]
names = ["DimAsset","DimDate","DimDestination","DimPhase","DimScenario","DimVendor","DimWorkstream",
         "FactDependency","FactInspection","FactReadinessWeekly","FactResource","FactRisk","FactTask","FactTraining"]
T = {n: pd.read_excel(xlsx, sheet_name=n) for n in names}

# ---------- data quality ----------
dq = []
def chk(name, ok, detail=""):
    dq.append({"check": name, "pass": bool(ok), "detail": detail})
pk = {"DimAsset":"AssetID","DimDestination":"DestinationID","DimPhase":"PhaseID","DimVendor":"VendorID",
      "DimWorkstream":"WorkstreamID","DimScenario":"ScenarioID","FactTask":"TaskID","FactRisk":"RiskID",
      "FactInspection":"InspectionID","FactTraining":"TrainingID","FactResource":"ResourceID","FactDependency":"DependencyID"}
for t,c in pk.items():
    d = T[t][c].duplicated().sum(); chk(f"Unique key {t}[{c}]", d==0, f"{d} duplicates")
for t,df in T.items():
    n = int(df.isna().sum().sum()); chk(f"No blanks in {t}", n==0, f"{n} blank cells")
fks = [("DimAsset","DestinationID","DimDestination"),("DimAsset","WorkstreamID","DimWorkstream"),
       ("FactTask","AssetID","DimAsset"),("FactTask","PhaseID","DimPhase"),("FactTask","VendorID","DimVendor"),
       ("FactRisk","DestinationID","DimDestination"),("FactRisk","WorkstreamID","DimWorkstream"),("FactRisk","TaskID","FactTask"),
       ("FactInspection","AssetID","DimAsset"),("FactInspection","TaskID","FactTask"),("FactTraining","AssetID","DimAsset"),
       ("FactResource","DestinationID","DimDestination"),("FactResource","WorkstreamID","DimWorkstream"),
       ("FactReadinessWeekly","DestinationID","DimDestination"),("FactReadinessWeekly","WorkstreamID","DimWorkstream"),
       ("FactDependency","PredecessorTaskID","FactTask"),("FactDependency","SuccessorTaskID","FactTask")]
for ft,col,dt in fks:
    key = pk.get(dt, col) if dt!="FactTask" else "TaskID"
    orphans = (~T[ft][col].isin(T[dt][key])).sum()
    chk(f"FK {ft}[{col}] -> {dt}", orphans==0, f"{orphans} orphan rows")
dates = set(pd.to_datetime(T["DimDate"]["Date"]))
for ft,col in [("FactReadinessWeekly","SnapshotDate"),("FactTask","DueDate"),("FactRisk","IdentifiedDate"),
               ("FactInspection","InspectionDate"),("FactTraining","Deadline"),("DimAsset","TargetDate")]:
    miss = (~pd.to_datetime(T[ft][col]).isin(dates)).sum()
    chk(f"Date {ft}[{col}] in DimDate", miss==0, f"{miss} rows outside DimDate range")
r = T["FactRisk"]
chk("RiskScore = Probability x Impact", (r.RiskScore == r.Probability*r.Impact).all())
chk("Probability/Impact within 1-5", r.Probability.between(1,5).all() and r.Impact.between(1,5).all())
tr = T["FactTraining"]; chk("Training Completed <= Assigned", (tr.Completed <= tr.Assigned).all(), f"{(tr.Completed>tr.Assigned).sum()} rows")
chk("ReadinessPct within 0-100", T["FactReadinessWeekly"].ReadinessPct.between(0,100).all())
chk("Task ProgressPct within 0-100", T["FactTask"].ProgressPct.between(0,100).all())
chk("Workstream weights sum to 100", T["DimWorkstream"].WeightPercent.sum()==100, str(T["DimWorkstream"].WeightPercent.sum()))

# ---------- measures (no slicers, same logic as model.bim) ----------
ws = T["DimWorkstream"].set_index("WorkstreamID"); dest = T["DimDestination"].set_index("DestinationID")
rw = T["FactReadinessWeekly"].copy(); rw["SnapshotDate"] = pd.to_datetime(rw.SnapshotDate)
rw["W"] = rw.WorkstreamID.map(ws.WeightPercent)
def weighted(df):  # [Weighted Readiness %]
    return (df.ReadinessPct*df.W).sum() / (df.W.sum()*100) if len(df) else None
last = rw.SnapshotDate.max(); latest = rw[rw.SnapshotDate==last]
safety_id = ws.index[ws.WorkstreamName=="Safety & Compliance"][0]
task = T["FactTask"]; insp = T["FactInspection"]; res = T["FactResource"]
open_r = r[r.RiskStatus!="Closed"]
crit = weighted(latest[latest.WorkstreamID==safety_id])
high = int((open_r.RiskScore>=15).sum()); failed = int((insp.Result=="Failed").sum())
signal = "HOLD / REVIEW" if (failed>0 or crit<0.85) else ("CONDITIONAL GO" if high>0 else "GO CANDIDATE")
k = {
 "Tasks": len(task), "Assets": T["DimAsset"].AssetID.nunique(), "Destinations": len(dest),
 "LatestSnapshotDate": last.strftime("%Y-%m-%d"), "FirstSnapshotDate": rw.SnapshotDate.min().strftime("%Y-%m-%d"),
 "LatestReadiness": round(weighted(latest),4), "CriticalReadiness": round(crit,4),
 "OpenRisks": len(open_r), "HighRisks": high, "TotalRisks": len(r),
 "OpenBlockers": int((task.Status=="Blocked").sum()), "FailedInspections": failed, "Inspections": len(insp),
 "TrainingCompletion": round(tr.Completed.sum()/tr.Assigned.sum(),4),
 "TrainingAssigned": int(tr.Assigned.sum()), "TrainingCompleted": int(tr.Completed.sum()),
 "PlannedFTE": int(res.PlannedFTE.sum()), "AvailableFTE": int(res.AvailableFTE.sum()),
 "NetResourceGapFTE": int(res.PlannedFTE.sum()-res.AvailableFTE.sum()),
 "StaffCoverage": round(res.AvailableFTE.sum()/res.PlannedFTE.sum(),4),
 "RiskWeightedDelayDays": round((open_r.PotentialDelayDays*open_r.RiskScore).sum()/open_r.RiskScore.sum(),2),
 "MeanDelayDays": round(r.PotentialDelayDays.mean(),2),
 "DependencyLinks": len(T["FactDependency"]), "SampleLaunchSignal": signal,
}
# breakdowns for the web view
k["ReadinessByDestination"] = [{"id":d,"name":dest.loc[d,"DestinationName"],"type":dest.loc[d,"DestinationType"],
    "readiness":round(weighted(latest[latest.DestinationID==d]),4)} for d in dest.index]
k["ReadinessByWorkstream"] = [{"id":w,"name":ws.loc[w,"WorkstreamName"],"weight":int(ws.loc[w,"WeightPercent"]),
    "readiness":round(weighted(latest[latest.WorkstreamID==w]),4)} for w in ws.index]
k["ReadinessTrend"] = [{"date":d.strftime("%Y-%m-%d"),"readiness":round(weighted(g),4)} for d,g in rw.groupby("SnapshotDate")]
k["RiskMatrixOpen"] = [[int(((open_r.Impact==i)&(open_r.Probability==p)).sum()) for p in range(1,6)] for i in range(1,6)]
k["RiskStatus"] = r.RiskStatus.value_counts().to_dict()
k["TaskStatus"] = task.Status.value_counts().to_dict()
k["InspectionResult"] = insp.Result.value_counts().to_dict()
k["OpenRisksByWorkstream"] = {ws.loc[w,"WorkstreamName"]:int(n) for w,n in open_r.WorkstreamID.value_counts().items()}
k["OpenRisksByDestination"] = {dest.loc[d,"DestinationName"]:int(n) for d,n in open_r.DestinationID.value_counts().items()}
k["ResourceByWorkstream"] = [{"name":ws.loc[w,"WorkstreamName"],"planned":int(g.PlannedFTE.sum()),"available":int(g.AvailableFTE.sum())} for w,g in res.groupby("WorkstreamID")]
k["TopOpenRisks"] = open_r.sort_values(["RiskScore","PotentialDelayDays"],ascending=False).head(8).assign(
    Destination=lambda d: d.DestinationID.map(dest.DestinationName), Workstream=lambda d: d.WorkstreamID.map(ws.WorkstreamName)
)[["RiskID","Destination","Workstream","Probability","Impact","RiskScore","PotentialDelayDays","RiskStatus"]].to_dict("records")
k["RowCounts"] = {n:len(df) for n,df in T.items()}
k["DataQuality"] = dq
json.dump(k, open(out,"w",encoding="utf-8"), ensure_ascii=False, indent=1, default=int)
for key,v in k.items():
    if not isinstance(v,(list,dict)): print(f"{key}: {v}")
print("ByDest", k["ReadinessByDestination"]); print("ByWS", k["ReadinessByWorkstream"])
print("RiskStatus", k["RiskStatus"], "TaskStatus", k["TaskStatus"], "Insp", k["InspectionResult"])
print("Trend points", len(k["ReadinessTrend"]), k["ReadinessTrend"][0], k["ReadinessTrend"][-1])
fails = [d for d in dq if not d["pass"]]
print(f"DQ: {len(dq)-len(fails)}/{len(dq)} passed"); [print("  FAIL", f) for f in fails]
