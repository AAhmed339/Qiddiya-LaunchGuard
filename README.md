# Qiddiya LaunchGuard

**Power BI launch readiness, risk and workforce analytics** · Project by **Ahmed Aljabri**

[Live showcase](https://aahmed339.github.io/Qiddiya-LaunchGuard/) · [Demo video](Qiddiya.mp4) · [Power BI file](Qiddiya_LaunchGuard.pbix) · [العربية](#العربية)

> **Disclaimer:** Independent portfolio project built with synthetic data. It is not an official Qiddiya report, is not affiliated with or endorsed by Qiddiya, and its numbers do not describe real operations.

![Launch overview page of the Power BI report](site/img/report-01-launch-overview.jpg)

## Overview

Opening several entertainment destinations at the same time means tracking readiness across safety, technology, staffing, facilities and permits while risks, blocked tasks and failed inspections pile up. LaunchGuard brings these signals into one Power BI report so a program lead can see where each destination stands and what is holding the launch back.

**Objectives**

- Measure weighted readiness by destination and workstream, week by week.
- Rank open risks on a 5×5 probability × impact matrix.
- Surface blocked tasks, failed inspections and training gaps.
- Compare planned and available staff (FTE).
- Turn the measures into a transparent, rule-based launch signal.

## Headline results (synthetic data, snapshot 28 Feb 2027)

| Measure | Value | Definition |
|---|---|---|
| Overall readiness | **75.18%** | Workstream-weighted readiness at the latest weekly snapshot |
| Safety & Compliance readiness | **74.2%** | Same measure for the critical workstream; launch rule needs ≥ 85% |
| High open risks | **21** of 80 | Open risks with score (probability × impact) ≥ 15 |
| Blocked tasks | **39** of 240 | Tasks with status *Blocked* |
| Training completion | **56.9%** | 2,479 of 4,358 assignments completed |
| Staffing gap | **179 FTE** | 586 available vs 765 planned (76.6% coverage) |
| Failed inspections | **40** of 120 | Inspection result *Failed* |
| Risk-weighted delay | **8.0 days** | Potential delay of open risks weighted by risk score |
| Launch signal | **HOLD / REVIEW** | Failed inspections > 0 or critical readiness < 85% |

These values were recomputed independently in Python from `LaunchData.xlsx` using the same logic as the DAX measures. They match the report screenshots, and the filtered state in the demo video (Aquarabia + Technology & ICT → 85.00%, 0, 1, 62.0%) matches as well.

## Key findings

- Weighted readiness rose from **41.8%** (1 Nov 2026) to **75.2%** (28 Feb 2027).
- **Permits & Approvals** is the weakest workstream (71.4%). Safety & Compliance (74.2%) is below the 85% rule, so the signal stays on **HOLD / REVIEW**.
- **Qiddiya City Infrastructure** has the lowest readiness (71.9%), the most high risks (7) and the most blocked tasks (11).
- The largest staffing gap is at **Aquarabia**: 96 available vs 170 planned FTE.
- Training completion (56.9%) is the lowest headline measure.

## Data

- **Source:** [`LaunchData.xlsx`](الملف%20الاخير%20لتحليل%20القدية/LaunchData.xlsx), a synthetic workbook with 14 named Excel tables. It contains no real or internal Qiddiya records.
- **Coverage:** 5 destinations, 6 workstreams, 40 assets, weekly snapshots from 1 Nov 2026 to 28 Feb 2027.

| Table | Type | Rows | Content |
|---|---|---:|---|
| DimDestination | Dimension | 5 | Destinations and type |
| DimWorkstream | Dimension | 6 | Workstreams and weight in readiness (sums to 100) |
| DimAsset | Dimension | 40 | Assets per destination and workstream |
| DimPhase / DimVendor | Dimension | 4 / 5 | Task phases and vendors |
| DimDate / DimScenario | Dimension | 260 / 5 | Calendar and what-if scenarios |
| FactReadinessWeekly | Fact | 540 | Readiness % by week × destination × workstream |
| FactTask | Fact | 240 | Status, progress, priority, hours |
| FactRisk | Fact | 80 | Probability, impact, score, potential delay |
| FactInspection | Fact | 120 | Result and score |
| FactTraining | Fact | 120 | Assigned vs completed |
| FactResource | Fact | 30 | Planned vs available FTE, monthly budget |
| FactDependency | Fact | 119 | Task-to-task dependencies |

## Tools

Power BI Desktop · Power Query (M) · DAX · PBIP with TMDL / TMSL · Excel · Python (pandas) for validation · HTML/CSS/JavaScript for the web showcase.

## Method

1. **Load:** each table is read from a named Excel table with explicit data types; ID columns stay as text.
2. **Portable source:** the workbook path is the Power Query parameter `LaunchDataPath`, so the model can be refreshed on any machine.
3. **Model:** star schema with single-direction filters. Relationships that would create ambiguous filter paths are inactive; tasks and training reach destinations and workstreams through `DimAsset`.
4. **Measures:** 69 DAX measures, including weighted readiness at the latest snapshot, open/high risks, blocked tasks, training completion, FTE gap, risk-weighted delay, the launch signal and 25 risk-matrix cells.
5. **Report:** pages for launch overview, risk control and workforce & training, with a custom theme, slicers and background artwork.
6. **Validation:** 55 data-quality checks (unique keys, referential integrity, value ranges, date coverage, `RiskScore = Probability × Impact`) all pass. See [docs/VALIDATION.md](docs/VALIDATION.md).

```mermaid
flowchart LR
  X[LaunchData.xlsx<br/>14 tables] --> PQ[Power Query<br/>typed tables]
  PQ --> D[Dimensions<br/>Destination · Workstream · Asset<br/>Phase · Vendor · Date · Scenario]
  PQ --> F[Facts<br/>Readiness · Task · Risk · Inspection<br/>Training · Resource · Dependency]
  D --> M[DAX measures]
  F --> M
  M --> R[Power BI report<br/>Overview · Risk · Workforce]
```

Key DAX:

```DAX
Weighted Readiness % =
VAR WeightedPoints = SUMX ( FactReadinessWeekly,
    FactReadinessWeekly[ReadinessPct] * RELATED ( DimWorkstream[WeightPercent] ) )
VAR WeightTotal = SUMX ( FactReadinessWeekly, RELATED ( DimWorkstream[WeightPercent] ) )
RETURN DIVIDE ( WeightedPoints, WeightTotal * 100 )

Latest Readiness % =
VAR LatestWeekDate = MAX ( FactReadinessWeekly[SnapshotDate] )
RETURN CALCULATE ( [Weighted Readiness %],
    KEEPFILTERS ( FactReadinessWeekly[SnapshotDate] = LatestWeekDate ) )

Sample Launch Signal =
IF ( [Failed Inspections] > 0 || [Critical Readiness %] < 0.85, "HOLD / REVIEW",
     IF ( [High Risks] > 0, "CONDITIONAL GO", "GO CANDIDATE" ) )
```

## Report pages

| Page | What it answers |
|---|---|
| **01 Launch overview** | Overall readiness, high risks, blocked tasks, training; readiness by workstream and over time. Slicers: destination, workstream, task phase, risk level. |
| **02 Workforce & training** | Training assigned vs completed by destination, planned vs available staff by workstream, readiness trend. |
| **03 Risk control** | 5×5 probability × impact matrix of open risks, top risks, task dependencies and readiness context (in `Qiddiya.pbip`). |

| Launch overview | Workforce & training |
|---|---|
| ![Launch overview](site/img/report-01-launch-overview.jpg) | ![Workforce and training](site/img/report-02-workforce-training.jpg) |

**Design concepts.** The images below are layout mock-ups made before building the report. Their numbers and "AI" features are illustrative and are not produced by the model.

| Executive concept | Risk control layout |
|---|---|
| ![Executive concept](site/img/concept-executive-overview-thumb.jpg) | ![Risk control layout](site/img/concept-risk-control-thumb.jpg) |

More images, full-size views and an interactive web view are on the [showcase page](https://aahmed339.github.io/Qiddiya-LaunchGuard/).

## Video

[▶ Watch or download the demo (MP4, 31 s, 1.2 MB)](Qiddiya.mp4). Screen recording of the Power BI report: page navigation and slicer interaction.

## How to open

**Quick view:** open [`Qiddiya_LaunchGuard.pbix`](Qiddiya_LaunchGuard.pbix) in Power BI Desktop (free, Windows). The data is already loaded.

**Editable project with refresh:**

1. Download the repository ([ZIP](https://github.com/AAhmed339/Qiddiya-LaunchGuard/archive/refs/heads/main.zip)) and extract it.
2. Open the folder `الملف الاخير لتحليل القدية` and run `Start.cmd`. It points the `LaunchDataPath` parameter at the local `LaunchData.xlsx` and opens `Qiddiya.pbip` (three pages).
3. In Power BI Desktop choose **Home → Refresh**.

To set the path by hand instead: **Transform data → Edit parameters → LaunchDataPath**. `Qiddiya3.pbip` opens the two-page version of the report.

For the `.pbix`, refresh needs the source path updated under **Transform data → Data source settings**; viewing works without it.

## Repository structure

| Path | Content |
|---|---|
| `Qiddiya_LaunchGuard.pbix` | Power BI Desktop file |
| `الملف الاخير لتحليل القدية/` | Latest PBIP projects (`Qiddiya.pbip`, `Qiddiya3.pbip`), semantic models (TMDL / model.bim), `LaunchData.xlsx`, setup script, screenshots and video |
| `Excel/` | Data workbook with model map, measures and layout notes |
| `أدوات/` | Icons (PNG/SVG), backgrounds, theme, `MEASURES_DAX.txt`, `MODEL_RELATIONSHIPS.csv` |
| `01_Executive_Overview/`, `02_Risk_Control/` | Page design kits: canvas, artwork, icons, status images, previews |
| `مجلد جديد/` | Earlier editable three-page version kept for reference |
| `site/`, `index.html` | GitHub Pages showcase (web-sized images, data, CSS/JS) |
| `scripts/` | Python scripts used to validate the data and build the showcase data |
| `docs/` | Validation notes |

## Limitations

- All records are synthetic. The analysis demonstrates method and tooling, not real performance.
- The launch signal is a transparent rule, not a forecast or machine-learning model.
- Every risk in the dataset is open and inspection results are split evenly (40 passed, 40 pending, 40 failed), which limits trend analysis on those tables.
- The web showcase recreates the main measures with JavaScript. It is not an embedded Power BI report; the full interactivity is in Power BI Desktop.
- Qiddiya and destination names and logos belong to their owners and appear only as context for this portfolio exercise.

---

<div dir="rtl">

## العربية

# القدية LaunchGuard

**تحليل جاهزية الإطلاق والمخاطر والقوى العاملة في Power BI** · إعداد **أحمد الجابري**

[صفحة العرض](https://aahmed339.github.io/Qiddiya-LaunchGuard/?lang=ar) · [الفيديو](Qiddiya.mp4) · [ملف Power BI](Qiddiya_LaunchGuard.pbix)

> **تنبيه:** مشروع شخصي مستقل لمعرض الأعمال مبني على بيانات تجريبية. ليس تقريرًا رسميًا للقدية ولا يرتبط بها، وأرقامه لا تعكس أي عمليات فعلية.

### نبذة

افتتاح عدة وجهات ترفيهية في وقت واحد يتطلب متابعة الجاهزية في السلامة والتقنية والقوى العاملة والمرافق والتصاريح، مع تراكم المخاطر والمهام المتوقفة والفحوصات الراسبة. يجمع LaunchGuard هذه المؤشرات في تقرير Power BI واحد يوضح وضع كل وجهة وما الذي يؤخر الإطلاق.

**الأهداف**

- قياس الجاهزية الموزونة حسب الوجهة ومسار العمل أسبوعيًا.
- ترتيب المخاطر المفتوحة على مصفوفة احتمال × أثر (5×5).
- إبراز المهام المتوقفة والفحوصات الراسبة وفجوات التدريب.
- مقارنة الكوادر المخططة بالمتاحة (FTE).
- تحويل المؤشرات إلى قاعدة واضحة لإشارة الإطلاق.

### أبرز النتائج (بيانات تجريبية، لقطة 28 فبراير 2027)

| المؤشر | القيمة | التعريف |
|---|---|---|
| الجاهزية العامة | **75.18%** | الجاهزية الموزونة حسب مسار العمل في آخر لقطة أسبوعية |
| جاهزية السلامة والامتثال | **74.2%** | المسار الحرج؛ قاعدة الإطلاق تتطلب 85% فأكثر |
| مخاطر عالية مفتوحة | **21** من 80 | درجة الخطر (الاحتمال × الأثر) 15 فأكثر |
| مهام متوقفة | **39** من 240 | حالة المهمة *Blocked* |
| إنجاز التدريب | **56.9%** | 2,479 من 4,358 تكليفًا |
| فجوة الكوادر | **179 FTE** | 586 متاح مقابل 765 مخطط (تغطية 76.6%) |
| فحوصات راسبة | **40** من 120 | نتيجة الفحص *Failed* |
| التأخير الموزون بالمخاطر | **8.0 أيام** | التأخير المحتمل للمخاطر المفتوحة موزونًا بدرجتها |
| إشارة الإطلاق | **إيقاف / مراجعة** | وجود فحص راسب أو جاهزية حرجة أقل من 85% |

أعيد حساب هذه القيم بشكل مستقل في Python من `LaunchData.xlsx` بنفس منطق مقاييس DAX، وطابقت لقطات التقرير وحالة الفلترة في الفيديو.

### أهم الاستنتاجات

- ارتفعت الجاهزية الموزونة من **41.8%** (1 نوفمبر 2026) إلى **75.2%** (28 فبراير 2027).
- **التصاريح والموافقات** أضعف مسار (71.4%)، وجاهزية السلامة والامتثال (74.2%) أقل من قاعدة 85%، لذلك تبقى الإشارة على **إيقاف / مراجعة**.
- **البنية التحتية لمدينة القدية** الأقل جاهزية (71.9%) والأعلى في المخاطر العالية (7) والمهام المتوقفة (11).
- أكبر فجوة كوادر في **أكواريبيا**: 96 متاح مقابل 170 مخطط.
- إنجاز التدريب (56.9%) هو الأدنى بين المؤشرات الرئيسية.

### البيانات والأدوات

- **المصدر:** ملف `LaunchData.xlsx` تجريبي من 14 جدولًا (7 أبعاد و7 حقائق)، يغطي 5 وجهات و6 مسارات عمل و40 أصلًا ولقطات أسبوعية من نوفمبر 2026 إلى فبراير 2027.
- **الأدوات:** Power BI Desktop، Power Query (M)، DAX، PBIP مع TMDL/TMSL، Excel، Python (pandas) للتحقق، وHTML/CSS/JavaScript لصفحة العرض.

### مراحل العمل

1. تحميل كل جدول من جدول Excel مسمى بأنواع بيانات محددة، مع إبقاء المعرفات نصًا.
2. مسار الملف معامل في Power Query باسم `LaunchDataPath` ليعمل التحديث على أي جهاز.
3. نموذج نجمي بتصفية أحادية الاتجاه، والعلاقات التي تسبب مسارات ملتبسة غير نشطة.
4. 69 مقياس DAX تشمل الجاهزية الموزونة والمخاطر والمهام المتوقفة والتدريب وفجوة الكوادر وإشارة الإطلاق و25 خلية لمصفوفة المخاطر.
5. صفحات التقرير: النظرة العامة، متابعة المخاطر، القوى العاملة والتدريب.
6. 55 فحصًا لجودة البيانات (المفاتيح، العلاقات، النطاقات، التواريخ) وكلها ناجحة. التفاصيل في [docs/VALIDATION.md](docs/VALIDATION.md).

### طريقة التشغيل

- **للاستعراض السريع:** افتح `Qiddiya_LaunchGuard.pbix` في Power BI Desktop (مجاني على ويندوز).
- **للنسخة القابلة للتعديل والتحديث:** نزّل المستودع وفك الضغط، ثم افتح مجلد `الملف الاخير لتحليل القدية` وشغّل `Start.cmd`، وبعدها اختر **Home → Refresh**. يمكن أيضًا تعديل المسار يدويًا من **Transform data → Edit parameters → LaunchDataPath**.

### القيود

- كل البيانات تجريبية، والهدف إظهار المنهجية والأدوات وليس أداءً فعليًا.
- إشارة الإطلاق قاعدة واضحة وليست تنبؤًا أو نموذج تعلم آلي.
- كل المخاطر في البيانات مفتوحة، ونتائج الفحوصات موزعة بالتساوي، مما يحد من تحليل الاتجاه لهذين الجدولين.
- صفحة العرض تعيد بناء المؤشرات الرئيسية بـ JavaScript وليست تقرير Power BI مضمنًا.
- التصاميم المفاهيمية نماذج أولية بأرقام توضيحية وليست مخرجات النموذج.
- اسم القدية وأسماء الوجهات وشعاراتها مملوكة لأصحابها، وتظهر كسياق لتمرين معرض الأعمال فقط.

</div>
