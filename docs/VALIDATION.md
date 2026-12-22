# Validation

Checks run on `LaunchData.xlsx` (synthetic data) with [`scripts/compute_kpis.py`](../scripts/compute_kpis.py).

## Measure reconciliation

The same logic as the DAX measures was recalculated in Python and compared with what the Power BI report shows.

| Measure | Python | Report screenshot / video |
|---|---|---|
| Latest Readiness % (all) | 75.18% | 75.18% |
| High Risks (all) | 21 | 21 |
| Open Blockers (all) | 39 | 39 |
| Training Completion % (all) | 56.9% | 56.9% |
| Readiness, Aquarabia + Technology & ICT | 85.00% | 85.00% (video) |
| High Risks, Aquarabia + Technology & ICT | 0 | 0 (video) |
| Blocked tasks, Aquarabia + Technology & ICT | 1 | 1 (video) |
| Training, Aquarabia + Technology & ICT | 62.0% | 62.0% (video) |

The filtered case is reproduced by [`scripts/verify_video_filter.py`](../scripts/verify_video_filter.py). It also confirms the filter path: tasks and training reach destination and workstream through `DimAsset`, because the direct relationships are inactive.

## Data-quality checks (55/55 passed)

| Check | Result | Detail |
|---|---|---|
| Unique key DimAsset[AssetID] | Pass | 0 duplicates |
| Unique key DimDestination[DestinationID] | Pass | 0 duplicates |
| Unique key DimPhase[PhaseID] | Pass | 0 duplicates |
| Unique key DimVendor[VendorID] | Pass | 0 duplicates |
| Unique key DimWorkstream[WorkstreamID] | Pass | 0 duplicates |
| Unique key DimScenario[ScenarioID] | Pass | 0 duplicates |
| Unique key FactTask[TaskID] | Pass | 0 duplicates |
| Unique key FactRisk[RiskID] | Pass | 0 duplicates |
| Unique key FactInspection[InspectionID] | Pass | 0 duplicates |
| Unique key FactTraining[TrainingID] | Pass | 0 duplicates |
| Unique key FactResource[ResourceID] | Pass | 0 duplicates |
| Unique key FactDependency[DependencyID] | Pass | 0 duplicates |
| No blanks in DimAsset | Pass | 0 blank cells |
| No blanks in DimDate | Pass | 0 blank cells |
| No blanks in DimDestination | Pass | 0 blank cells |
| No blanks in DimPhase | Pass | 0 blank cells |
| No blanks in DimScenario | Pass | 0 blank cells |
| No blanks in DimVendor | Pass | 0 blank cells |
| No blanks in DimWorkstream | Pass | 0 blank cells |
| No blanks in FactDependency | Pass | 0 blank cells |
| No blanks in FactInspection | Pass | 0 blank cells |
| No blanks in FactReadinessWeekly | Pass | 0 blank cells |
| No blanks in FactResource | Pass | 0 blank cells |
| No blanks in FactRisk | Pass | 0 blank cells |
| No blanks in FactTask | Pass | 0 blank cells |
| No blanks in FactTraining | Pass | 0 blank cells |
| FK DimAsset[DestinationID] -> DimDestination | Pass | 0 orphan rows |
| FK DimAsset[WorkstreamID] -> DimWorkstream | Pass | 0 orphan rows |
| FK FactTask[AssetID] -> DimAsset | Pass | 0 orphan rows |
| FK FactTask[PhaseID] -> DimPhase | Pass | 0 orphan rows |
| FK FactTask[VendorID] -> DimVendor | Pass | 0 orphan rows |
| FK FactRisk[DestinationID] -> DimDestination | Pass | 0 orphan rows |
| FK FactRisk[WorkstreamID] -> DimWorkstream | Pass | 0 orphan rows |
| FK FactRisk[TaskID] -> FactTask | Pass | 0 orphan rows |
| FK FactInspection[AssetID] -> DimAsset | Pass | 0 orphan rows |
| FK FactInspection[TaskID] -> FactTask | Pass | 0 orphan rows |
| FK FactTraining[AssetID] -> DimAsset | Pass | 0 orphan rows |
| FK FactResource[DestinationID] -> DimDestination | Pass | 0 orphan rows |
| FK FactResource[WorkstreamID] -> DimWorkstream | Pass | 0 orphan rows |
| FK FactReadinessWeekly[DestinationID] -> DimDestination | Pass | 0 orphan rows |
| FK FactReadinessWeekly[WorkstreamID] -> DimWorkstream | Pass | 0 orphan rows |
| FK FactDependency[PredecessorTaskID] -> FactTask | Pass | 0 orphan rows |
| FK FactDependency[SuccessorTaskID] -> FactTask | Pass | 0 orphan rows |
| Date FactReadinessWeekly[SnapshotDate] in DimDate | Pass | 0 rows outside DimDate range |
| Date FactTask[DueDate] in DimDate | Pass | 0 rows outside DimDate range |
| Date FactRisk[IdentifiedDate] in DimDate | Pass | 0 rows outside DimDate range |
| Date FactInspection[InspectionDate] in DimDate | Pass | 0 rows outside DimDate range |
| Date FactTraining[Deadline] in DimDate | Pass | 0 rows outside DimDate range |
| Date DimAsset[TargetDate] in DimDate | Pass | 0 rows outside DimDate range |
| RiskScore = Probability x Impact | Pass |  |
| Probability/Impact within 1-5 | Pass |  |
| Training Completed <= Assigned | Pass | 0 rows |
| ReadinessPct within 0-100 | Pass |  |
| Task ProgressPct within 0-100 | Pass |  |
| Workstream weights sum to 100 | Pass | 100 |

## Not tested here

- Opening the PBIX/PBIP files in Power BI Desktop and running a refresh after the data-source change (GUI application). The model files were checked for valid JSON and consistent TMDL text, and `Setup.ps1` was run on a copy to confirm it rewrites the `LaunchDataPath` parameter.
- Visual layout of the Risk page in Power BI, which has no screenshot in the project.

## Reproduce

```bash
pip install pandas openpyxl pillow
python scripts/compute_kpis.py "الملف الاخير لتحليل القدية/LaunchData.xlsx" site/data/kpis.json
python scripts/build_site_assets.py . site/data/kpis.json
python scripts/verify_video_filter.py "الملف الاخير لتحليل القدية/LaunchData.xlsx"
```
