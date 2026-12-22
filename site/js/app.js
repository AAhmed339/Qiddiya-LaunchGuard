/* Qiddiya LaunchGuard showcase: language switch, gallery, lightbox and the web view.
   All numbers come from window.LG_DATA (site/data/dashboard-data.js), generated from LaunchData.xlsx. */
(function () {
  "use strict";
  var D = window.LG_DATA;

  /* ---------- text ---------- */
  var T = {
    en: {
      skip: "Skip to content", "nav.dash": "Dashboards", "nav.web": "Web view", "nav.video": "Video", "nav.method": "Method", "nav.files": "Files", gh: "GitHub",
      "hero.eyebrow": "Power BI · Data Analysis · Business Intelligence",
      "hero.lead": "Launch readiness, risk and workforce analytics for a multi-destination entertainment program, modelled in Power BI.",
      "hero.by": "Project by", name: "Ahmed Aljabri",
      "hero.cta1": "View dashboards", "hero.cta2": "Watch the demo", "hero.cta3": "Source on GitHub",
      "hero.notice": "Independent portfolio project using synthetic data. Not an official Qiddiya report and not affiliated with Qiddiya.",
      "kpi.h": "Headline results", "kpi.asof": "Latest synthetic snapshot:", "kpi.src": "computed from LaunchData.xlsx with the report's DAX logic",
      "prob.h": "The problem",
      "prob.p": "Opening several destinations at once means tracking readiness across safety, technology, staffing, facilities and permits, while risks, blocked tasks and failed inspections accumulate. Leadership needs one view that shows where the program stands and what is holding the launch back.",
      "goal.h": "Objectives",
      "goal.1": "Measure weighted readiness by destination and workstream over time.",
      "goal.2": "Rank open risks on a 5×5 probability–impact matrix.",
      "goal.3": "Surface blocked tasks, failed inspections and training gaps.",
      "goal.4": "Compare planned and available staff (FTE).",
      "goal.5": "Turn the measures into a simple rule-based launch signal.",
      "dash.h": "Dashboards",
      "dash.p": "Click any image to enlarge it. Report screenshots show the Power BI pages with the model's results; design concepts are mock-ups used to plan the layout and contain illustrative numbers.",
      "tab.report": "Power BI report", "tab.concept": "Design concepts & assets",
      "web.h": "Interactive web view",
      "web.p": "A lightweight web rebuild of the main measures from the same dataset, so the results can be explored without Power BI. It is not the Power BI report itself; the original report runs in Power BI Desktop.",
      "web.filter": "Destination", all: "All destinations",
      "c.trend": "Weighted readiness trend (weekly)", "c.ws": "Latest readiness by workstream",
      "c.wsHint": "Bars below 75% are highlighted. Weights are used in the overall score.",
      "c.matrix": "Open risks: impact × probability",
      "c.matrixHint": "Cell value = number of open risks. Score = probability × impact; 15+ counts as high.",
      "c.res": "Staff: planned vs available FTE", "c.top": "Top open risks by score",
      planned: "Planned", available: "Available", impact: "Impact", probability: "Probability",
      "video.h": "Demo video",
      "video.p": "Screen recording of the Power BI report (31 seconds): page navigation and slicers. Filtering to Aquarabia and Technology & ICT changes the cards to 85.00% readiness, 0 high risks, 1 blocked task and 62.0% training, which matches the dataset.",
      "video.dl": "Download MP4 (1.2 MB)",
      "m.h": "Method",
      "m.1t": "Data", "m.1": "Synthetic workbook with 14 Excel tables: 7 dimensions and 7 fact tables (tasks, risks, inspections, training, staffing, weekly readiness, task dependencies).",
      "m.2t": "Power Query", "m.2": "Each table is loaded from a named Excel table and typed explicitly; IDs stay as text. The file path is a parameter (LaunchDataPath) so the model refreshes on any machine.",
      "m.3t": "Data model", "m.3": "Star schema with single-direction filters. Relationships that would create ambiguous paths are kept inactive; tasks and training reach destinations through the asset table.",
      "m.4t": "DAX", "m.4": "60+ measures, including weighted readiness at the latest snapshot, open and high risks, blocked tasks, training completion, FTE gap, risk-weighted delay and 25 risk-matrix cells.",
      "m.5t": "Report", "m.5": "Pages for launch overview, risk control and workforce & training, with a custom theme, slicers and background artwork.",
      "m.6t": "Checks", "m.6": "Keys, relationships, value ranges and date coverage were tested ({p}/{t} checks passed); measure results were recalculated independently in Python and matched the report screenshots and video.",
      "m.modelH": "Model tables", "m.daxH": "Key measures (DAX)",
      "f.h": "Findings from the synthetic data", "l.h": "Limitations",
      "l.1": "All records are synthetic and generated for demonstration. They are not Qiddiya data and say nothing about real operations.",
      "l.2": "The launch signal is a transparent rule, not a forecast or a trained model. \"AI\" wording in the concept mock-ups is a design idea, not a feature of the report.",
      "l.3": "In the dataset every risk is open and inspections split evenly between passed, pending and failed, so trends in those tables are limited.",
      "l.4": "The web view reproduces the main measures only. Slicer combinations beyond destination are available in Power BI Desktop.",
      "l.5": "Qiddiya and destination names and logos belong to their owners and appear only as context for this portfolio exercise.",
      "dl.h": "Files", "dl.p": "Power BI Desktop (free, Windows) is needed only to open the report files. Everything else can be viewed in the browser.",
      "dl.pbix": "Power BI Desktop file · 1.3 MB", "dl.pbip": "Editable report + semantic model (TMDL / BIM)",
      "dl.xlsx": "Source workbook (synthetic) · 14 tables", "dl.xlsx2": "Workbook with model map, measures and layout notes",
      "dl.dax": "Core DAX measures", "dl.rel": "Relationship map", "dl.theme": "Power BI theme",
      "dl.kpis": "Recomputed measures and data-quality results", "dl.zip": "All project files, design assets and media",
      "foot.role": "Data Analysis & Business Intelligence",
      "foot.disc": "Independent portfolio project with synthetic data. Not an official Qiddiya product and not affiliated with or endorsed by Qiddiya.",
      "foot.gh": "View the repository on GitHub", "lb.orig": "Original file",
      k_ready: "Overall readiness", k_ready_s: "weighted by workstream",
      k_crit: "Safety & Compliance readiness", k_crit_s: "launch rule needs ≥ 85%",
      k_high: "High open risks", k_high_s: "score ≥ 15 of {n} open",
      k_block: "Blocked tasks", k_block_s: "of {n} tasks",
      k_train: "Training completion", k_train_s: "{c} of {a} assignments",
      k_gap: "Staffing gap (FTE)", k_gap_s: "{a} available of {p} planned",
      k_fail: "Failed inspections", k_fail_s: "of {n} inspections",
      k_delay: "Risk-weighted delay", k_delay_s: "days, open risks",
      days: "days",
      sig_hold: "Launch signal: HOLD / REVIEW", sig_cond: "Launch signal: CONDITIONAL GO", sig_go: "Launch signal: GO CANDIDATE",
      th: ["Risk", "Destination", "Workstream", "P", "I", "Score", "Delay (days)"],
      mt: ["Table", "Type", "Rows", "Content"],
      f1: "Weighted readiness rose from {a} on {d1} to {b} on {d2}.",
      f2: "{w} is the weakest workstream at {v}. Safety & Compliance sits at {s}, below the 85% launch rule, so the signal is HOLD / REVIEW.",
      f3: "{d} has the lowest readiness ({v}) and the most high risks ({h}) and blocked tasks ({b}).",
      f4: "Staff coverage is {c}: {a} of {p} planned FTE. The largest gap is at {d} ({g} FTE).",
      f5: "Training completion is {v} ({c} of {a} assignments), the lowest of the headline measures.",
      f6: "{f} of {n} inspections failed; any failed inspection keeps the launch signal on review.",
      gallery: {
        "report-01-launch-overview": ["Launch overview", "Power BI page 1: readiness, high risks, blocked tasks, training, domain comparison and trend."],
        "report-02-workforce-training": ["Workforce & training", "Power BI page 2: training assigned vs completed, planned vs available staff, readiness trend."],
        "report-portfolio-board": ["Portfolio board", "Both report pages on one board."],
        "concept-executive-overview": ["Executive concept", "Early design mock-up. Numbers and AI features are illustrative and not produced by the model."],
        "concept-launch-overview": ["Launch overview concept", "Approved layout reference for page 1. Domain values are illustrative."],
        "concept-risk-control": ["Risk control layout", "Layout for the risk page: KPI cards, 5×5 matrix, top risks, dependencies."],
        "canvas-launch-overview": ["Launch overview canvas", "Page background used behind the Power BI visuals."],
        "canvas-risk-control": ["Risk control canvas", "Page background for the risk page."],
        "icon-catalog": ["Icon set", "24 icons in four colours (PNG + SVG) used across the report."]
      },
      tagReport: "Power BI", tagConcept: "Design"
    },
    ar: {
      skip: "تخطَّ إلى المحتوى", "nav.dash": "اللوحات", "nav.web": "العرض التفاعلي", "nav.video": "الفيديو", "nav.method": "المنهجية", "nav.files": "الملفات", gh: "GitHub",
      "hero.eyebrow": "Power BI · تحليل البيانات · ذكاء الأعمال",
      "hero.lead": "تحليل جاهزية الإطلاق والمخاطر والقوى العاملة لبرنامج ترفيهي متعدد الوجهات، مبني في Power BI.",
      "hero.by": "إعداد", name: "أحمد الجابري",
      "hero.cta1": "استعرض اللوحات", "hero.cta2": "شاهد الفيديو", "hero.cta3": "المصدر على GitHub",
      "hero.notice": "مشروع شخصي مستقل لمعرض الأعمال ببيانات تجريبية. ليس تقريرًا رسميًا للقدية ولا يرتبط بها.",
      "kpi.h": "أبرز النتائج", "kpi.asof": "آخر لقطة في البيانات التجريبية:", "kpi.src": "محسوبة من LaunchData.xlsx بنفس منطق DAX في التقرير",
      "prob.h": "المشكلة",
      "prob.p": "افتتاح عدة وجهات في وقت واحد يتطلب متابعة الجاهزية في السلامة والتقنية والقوى العاملة والمرافق والتصاريح، بينما تتراكم المخاطر والمهام المتوقفة والفحوصات المتعثرة. الإدارة تحتاج لوحة واحدة توضح أين يقف البرنامج وما الذي يؤخر الإطلاق.",
      "goal.h": "الأهداف",
      "goal.1": "قياس الجاهزية الموزونة حسب الوجهة ومسار العمل عبر الزمن.",
      "goal.2": "ترتيب المخاطر المفتوحة على مصفوفة احتمال × أثر (5×5).",
      "goal.3": "إبراز المهام المتوقفة والفحوصات الراسبة وفجوات التدريب.",
      "goal.4": "مقارنة الكوادر المخططة بالمتاحة (FTE).",
      "goal.5": "تحويل المؤشرات إلى قاعدة واضحة لإشارة الإطلاق.",
      "dash.h": "لوحات المعلومات",
      "dash.p": "اضغط على أي صورة لتكبيرها. لقطات التقرير تعرض صفحات Power BI بنتائج النموذج، أما التصاميم المفاهيمية فهي نماذج أولية لتخطيط الصفحات وأرقامها توضيحية.",
      "tab.report": "تقرير Power BI", "tab.concept": "التصاميم والأصول",
      "web.h": "العرض التفاعلي على الويب",
      "web.p": "إعادة بناء خفيفة لأهم المؤشرات من نفس البيانات لاستعراض النتائج بدون Power BI. هذا ليس تقرير Power BI نفسه؛ التقرير الأصلي يعمل في Power BI Desktop.",
      "web.filter": "الوجهة", all: "كل الوجهات",
      "c.trend": "اتجاه الجاهزية الموزونة (أسبوعي)", "c.ws": "آخر جاهزية حسب مسار العمل",
      "c.wsHint": "الأعمدة الأقل من 75% مميزة. الأوزان مستخدمة في المؤشر العام.",
      "c.matrix": "المخاطر المفتوحة: الأثر × الاحتمال",
      "c.matrixHint": "قيمة الخلية = عدد المخاطر المفتوحة. الدرجة = الاحتمال × الأثر، و15 فأكثر تعتبر عالية.",
      "c.res": "الكوادر: المخطط مقابل المتاح (FTE)", "c.top": "أعلى المخاطر المفتوحة حسب الدرجة",
      planned: "المخطط", available: "المتاح", impact: "الأثر", probability: "الاحتمال",
      "video.h": "الفيديو الاستعراضي",
      "video.p": "تسجيل شاشة لتقرير Power BI (31 ثانية): التنقل بين الصفحات واستخدام الفلاتر. عند اختيار Aquarabia ومسار Technology & ICT تصبح البطاقات 85.00% جاهزية، و0 مخاطر عالية، ومهمة متوقفة واحدة، و62.0% تدريب، وهذا يطابق البيانات.",
      "video.dl": "تنزيل MP4 (1.2 ميجابايت)",
      "m.h": "المنهجية",
      "m.1t": "البيانات", "m.1": "ملف Excel تجريبي من 14 جدولًا: 7 جداول أبعاد و7 جداول حقائق (المهام، المخاطر، الفحوصات، التدريب، الكوادر، الجاهزية الأسبوعية، اعتماديات المهام).",
      "m.2t": "Power Query", "m.2": "كل جدول يُحمّل من جدول Excel مسمى بأنواع بيانات محددة، والمعرفات تبقى نصًا. مسار الملف معامل (LaunchDataPath) ليعمل التحديث على أي جهاز.",
      "m.3t": "نموذج البيانات", "m.3": "مخطط نجمي بتصفية أحادية الاتجاه. العلاقات التي تسبب مسارات ملتبسة غير نشطة، والمهام والتدريب تصل للوجهات عبر جدول الأصول.",
      "m.4t": "DAX", "m.4": "أكثر من 60 مقياسًا، منها الجاهزية الموزونة في آخر لقطة، والمخاطر المفتوحة والعالية، والمهام المتوقفة، وإنجاز التدريب، وفجوة الكوادر، والتأخير الموزون بالمخاطر، و25 خلية لمصفوفة المخاطر.",
      "m.5t": "التقرير", "m.5": "صفحات للنظرة العامة على الإطلاق، ومتابعة المخاطر، والقوى العاملة والتدريب، مع ثيم مخصص وفلاتر وخلفيات تصميمية.",
      "m.6t": "الفحوصات", "m.6": "فُحصت المفاتيح والعلاقات ونطاقات القيم وتغطية التواريخ ({p} من {t} فحصًا ناجحًا)، وأعيد حساب المؤشرات بشكل مستقل في Python وطابقت لقطات التقرير والفيديو.",
      "m.modelH": "جداول النموذج", "m.daxH": "أهم المقاييس (DAX)",
      "f.h": "النتائج من البيانات التجريبية", "l.h": "القيود",
      "l.1": "كل السجلات تجريبية لأغراض العرض، وليست بيانات القدية ولا تعكس أي عمليات فعلية.",
      "l.2": "إشارة الإطلاق قاعدة واضحة وليست تنبؤًا أو نموذجًا مدربًا. عبارات \"AI\" في التصاميم المفاهيمية فكرة تصميمية وليست ميزة في التقرير.",
      "l.3": "في البيانات كل المخاطر مفتوحة، ونتائج الفحوصات موزعة بالتساوي بين ناجح ومعلّق وراسب، لذلك التحليل الزمني لهذه الجداول محدود.",
      "l.4": "العرض على الويب يعيد بناء المؤشرات الرئيسية فقط. بقية تركيبات الفلاتر متاحة في Power BI Desktop.",
      "l.5": "اسم القدية وأسماء الوجهات وشعاراتها مملوكة لأصحابها، وتظهر هنا كسياق لتمرين معرض الأعمال فقط.",
      "dl.h": "الملفات", "dl.p": "تحتاج Power BI Desktop (مجاني على ويندوز) فقط لفتح ملفات التقرير. بقية المحتوى يُعرض في المتصفح.",
      "dl.pbix": "ملف Power BI Desktop · 1.3 ميجابايت", "dl.pbip": "تقرير ونموذج دلالي قابلان للتعديل (TMDL / BIM)",
      "dl.xlsx": "ملف المصدر (تجريبي) · 14 جدولًا", "dl.xlsx2": "ملف يتضمن خريطة النموذج والمقاييس وملاحظات التخطيط",
      "dl.dax": "مقاييس DAX الأساسية", "dl.rel": "خريطة العلاقات", "dl.theme": "ثيم Power BI",
      "dl.kpis": "المؤشرات المعاد حسابها ونتائج فحص الجودة", "dl.zip": "كل ملفات المشروع والتصاميم والوسائط",
      "foot.role": "تحليل البيانات وذكاء الأعمال",
      "foot.disc": "مشروع شخصي مستقل ببيانات تجريبية. ليس منتجًا رسميًا للقدية ولا يرتبط بها أو يحظى باعتمادها.",
      "foot.gh": "استعرض المستودع على GitHub", "lb.orig": "الملف الأصلي",
      k_ready: "الجاهزية العامة", k_ready_s: "موزونة حسب مسار العمل",
      k_crit: "جاهزية السلامة والامتثال", k_crit_s: "قاعدة الإطلاق تتطلب 85% فأكثر",
      k_high: "مخاطر عالية مفتوحة", k_high_s: "درجة 15+ من {n} مفتوحة",
      k_block: "مهام متوقفة", k_block_s: "من {n} مهمة",
      k_train: "إنجاز التدريب", k_train_s: "{c} من {a} تكليف",
      k_gap: "فجوة الكوادر (FTE)", k_gap_s: "{a} متاح من {p} مخطط",
      k_fail: "فحوصات راسبة", k_fail_s: "من {n} فحص",
      k_delay: "التأخير الموزون بالمخاطر", k_delay_s: "يوم، للمخاطر المفتوحة",
      days: "يوم",
      sig_hold: "إشارة الإطلاق: إيقاف / مراجعة", sig_cond: "إشارة الإطلاق: انطلاق مشروط", sig_go: "إشارة الإطلاق: مرشح للانطلاق",
      th: ["الخطر", "الوجهة", "مسار العمل", "احتمال", "أثر", "الدرجة", "التأخير (يوم)"],
      mt: ["الجدول", "النوع", "الصفوف", "المحتوى"],
      f1: "ارتفعت الجاهزية الموزونة من {a} في {d1} إلى {b} في {d2}.",
      f2: "{w} أضعف مسار عمل بنسبة {v}. جاهزية السلامة والامتثال {s}، أقل من قاعدة 85% للإطلاق، لذلك الإشارة: إيقاف / مراجعة.",
      f3: "{d} الأقل جاهزية ({v})، والأعلى في المخاطر العالية ({h}) والمهام المتوقفة ({b}).",
      f4: "تغطية الكوادر {c}: {a} من {p} FTE مخطط. أكبر فجوة في {d} ({g} FTE).",
      f5: "إنجاز التدريب {v} ({c} من {a} تكليف)، وهو الأدنى بين المؤشرات الرئيسية.",
      f6: "رسب {f} من أصل {n} فحص، وأي فحص راسب يبقي إشارة الإطلاق على المراجعة.",
      gallery: {
        "report-01-launch-overview": ["النظرة العامة على الإطلاق", "صفحة Power BI الأولى: الجاهزية، المخاطر العالية، المهام المتوقفة، التدريب، مقارنة المجالات والاتجاه."],
        "report-02-workforce-training": ["القوى العاملة والتدريب", "صفحة Power BI الثانية: التدريب المكلف مقابل المنجز، الكوادر المخططة مقابل المتاحة، اتجاه الجاهزية."],
        "report-portfolio-board": ["لوحة معرض الأعمال", "صفحتا التقرير في لوحة واحدة."],
        "concept-executive-overview": ["تصميم مفاهيمي تنفيذي", "نموذج تصميم مبكر. الأرقام وميزات الذكاء الاصطناعي فيه توضيحية وليست من النموذج."],
        "concept-launch-overview": ["تصميم النظرة العامة", "مرجع التخطيط المعتمد للصفحة الأولى. قيم المجالات توضيحية."],
        "concept-risk-control": ["تخطيط صفحة المخاطر", "تخطيط صفحة المخاطر: بطاقات المؤشرات، مصفوفة 5×5، أعلى المخاطر، الاعتماديات."],
        "canvas-launch-overview": ["خلفية صفحة الإطلاق", "خلفية الصفحة المستخدمة خلف عناصر Power BI."],
        "canvas-risk-control": ["خلفية صفحة المخاطر", "خلفية صفحة المخاطر."],
        "icon-catalog": ["مجموعة الأيقونات", "24 أيقونة بأربعة ألوان (PNG وSVG) مستخدمة في التقرير."]
      },
      tagReport: "Power BI", tagConcept: "تصميم"
    }
  };
  var WS_AR = { W01: "السلامة والامتثال", W02: "التقنية والاتصالات", W03: "القوى العاملة والتدريب", W04: "المرافق والصيانة", W05: "العمليات والخدمات", W06: "التصاريح والموافقات" };
  var DEST_AR = { D001: "سيكس فلاغز مدينة القدية", D002: "أكواريبيا", D003: "حلبة سبيد بارك", D004: "منتزه دراغون بول", D005: "البنية التحتية لمدينة القدية" };
  var TABLES = [
    ["DimDestination", "dim", "Destinations and type", "الوجهات ونوعها"],
    ["DimWorkstream", "dim", "Workstreams and their weight in readiness", "مسارات العمل ووزنها في الجاهزية"],
    ["DimAsset", "dim", "Assets per destination and workstream", "الأصول لكل وجهة ومسار"],
    ["DimPhase / DimVendor", "dim", "Task phases and vendors", "مراحل المهام والموردون"],
    ["DimDate / DimScenario", "dim", "Calendar and what-if scenarios", "التقويم وسيناريوهات المحاكاة"],
    ["FactReadinessWeekly", "fact", "Weekly readiness % by destination × workstream", "نسبة الجاهزية الأسبوعية لكل وجهة × مسار"],
    ["FactTask", "fact", "Tasks with status, progress and hours", "المهام بحالتها وتقدمها وساعاتها"],
    ["FactRisk", "fact", "Risks with probability, impact and delay", "المخاطر باحتمالها وأثرها والتأخير"],
    ["FactInspection", "fact", "Inspection results and scores", "نتائج الفحوصات ودرجاتها"],
    ["FactTraining", "fact", "Training assigned vs completed", "التدريب المكلف مقابل المنجز"],
    ["FactResource", "fact", "Planned vs available FTE and budget", "الكوادر المخططة مقابل المتاحة والميزانية"],
    ["FactDependency", "fact", "Task-to-task dependencies", "الاعتماديات بين المهام"]
  ];
  var GALLERY = [
    ["report-01-launch-overview", "report", "الملف الاخير لتحليل القدية/الصفحة الاول.png"],
    ["report-02-workforce-training", "report", "الملف الاخير لتحليل القدية/الصفحة  الثاني.png"],
    ["report-portfolio-board", "report", "الملف الاخير لتحليل القدية/Qiddiya.png"],
    ["concept-executive-overview", "concept", "Dashboard_Approved_Final.png"],
    ["concept-launch-overview", "concept", "01_Executive_Overview/01_Executive_Overview/Preview/Design_reference.png"],
    ["concept-risk-control", "concept", "لوحة مخاطر القدية المستقبلية.png"],
    ["canvas-launch-overview", "concept", "01_Executive_Overview/6a629397-9d0c-4da2-8764-27db0a1daf69.png"],
    ["canvas-risk-control", "concept", "02_Risk_Control/f4b7da12-9ff1-4508-810e-2add410d821b.png"],
    ["icon-catalog", "concept", "أدوات/ICON_CATALOG.png"]
  ];

  var lang = "en", filter = "report", dest = "ALL", visible = [], lbIndex = 0;
  var $ = function (id) { return document.getElementById(id); };
  var t = function (k) { return (T[lang][k] !== undefined ? T[lang][k] : T.en[k]); };
  var fill = function (s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); };
  var pct = function (v, d) { return v == null ? "–" : (v * 100).toFixed(d == null ? 1 : d) + "%"; };
  var int = function (v) { return Number(v).toLocaleString("en-US"); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var wsName = function (id) { return lang === "ar" ? WS_AR[id] : D.workstreams.filter(function (w) { return w.id === id; })[0].name; };
  var destName = function (id) { return lang === "ar" ? DEST_AR[id] : D.destinations.filter(function (d) { return d.id === id; })[0].name; };
  var fmtDate = function (iso) { return new Date(iso + "T00:00:00").toLocaleDateString(lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };

  function kpiTile(color, value, label, sub) {
    return '<div class="kpi" style="--c:' + color + '"><div class="v">' + value + '</div><div class="l">' + esc(label) + '</div>' + (sub ? '<div class="s">' + esc(sub) + '</div>' : "") + "</div>";
  }
  function kpiSet(s, full) {
    var gap = s.planned - s.available;
    var html = kpiTile("var(--cyan)", pct(s.readiness, 2), t("k_ready"), t("k_ready_s")) +
      kpiTile(s.critical < 0.85 ? "var(--gold)" : "var(--teal)", pct(s.critical), t("k_crit"), t("k_crit_s")) +
      kpiTile("var(--red)", int(s.highRisks), t("k_high"), fill(t("k_high_s"), { n: s.openRisks })) +
      kpiTile("var(--gold)", int(s.blocked), t("k_block"), fill(t("k_block_s"), { n: s.tasks })) +
      kpiTile("var(--blue)", pct(s.training), t("k_train"), fill(t("k_train_s"), { c: int(s.trainingCompleted), a: int(s.trainingAssigned) }));
    if (full) {
      html += kpiTile("var(--purple)", (gap > 0 ? "−" : "+") + int(Math.abs(gap)), t("k_gap"), fill(t("k_gap_s"), { a: int(s.available), p: int(s.planned) })) +
        kpiTile("var(--red)", int(s.failedInspections), t("k_fail"), fill(t("k_fail_s"), { n: s.inspections })) +
        kpiTile("var(--teal)", s.delay.toFixed(1), t("k_delay"), t("k_delay_s"));
    }
    return html;
  }
  function signalOf(s) {
    if (s.failedInspections > 0 || s.critical < 0.85) return ["hold", t("sig_hold")];
    if (s.highRisks > 0) return ["cond", t("sig_cond")];
    return ["go", t("sig_go")];
  }

  /* ---------- charts ---------- */
  function trendChart(points) {
    var W = 560, H = 240, l = 40, r = 14, tp = 14, b = 30;
    var xs = function (i) { return l + i * (W - l - r) / (points.length - 1); };
    var ys = function (v) { return tp + (1 - v) * (H - tp - b); };
    var g = "";
    [0, 0.25, 0.5, 0.75, 1].forEach(function (v) {
      g += '<line x1="' + l + '" x2="' + (W - r) + '" y1="' + ys(v) + '" y2="' + ys(v) + '" stroke="rgba(244,240,255,.08)"/>' +
        '<text x="' + (l - 6) + '" y="' + (ys(v) + 4) + '" fill="#B9B0D9" font-size="11" text-anchor="end">' + v * 100 + "%</text>";
    });
    var path = points.map(function (p, i) { return (i ? "L" : "M") + xs(i).toFixed(1) + "," + ys(p.v).toFixed(1); }).join("");
    var area = path + "L" + xs(points.length - 1) + "," + ys(0) + "L" + xs(0) + "," + ys(0) + "Z";
    points.forEach(function (p, i) {
      // every 4th week plus the last point, skipping labels that would collide with the last one
      if ((i % 4 === 0 && i <= points.length - 3) || i === points.length - 1)
        g += '<text x="' + xs(i) + '" y="' + (H - 8) + '" fill="#B9B0D9" font-size="11" text-anchor="middle">' + esc(new Date(p.date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" })) + "</text>";
    });
    var last = points[points.length - 1];
    var dots = points.map(function (p, i) { return '<circle cx="' + xs(i) + '" cy="' + ys(p.v) + '" r="3" fill="#00D5E8"><title>' + p.date + ": " + pct(p.v) + "</title></circle>"; }).join("");
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + esc(t("c.trend")) + '">' +
      '<defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00D5E8" stop-opacity=".35"/><stop offset="1" stop-color="#00D5E8" stop-opacity="0"/></linearGradient></defs>' +
      g + '<path d="' + area + '" fill="url(#ga)"/><path d="' + path + '" fill="none" stroke="#00D5E8" stroke-width="2.5"/>' + dots +
      '<text x="' + (xs(points.length - 1) - 4) + '" y="' + (ys(last.v) - 10) + '" fill="#F4F0FF" font-size="12" font-weight="700" text-anchor="end">' + pct(last.v, 2) + "</text></svg>";
  }
  function wsBars(rows) {
    return rows.map(function (w) {
      return '<div class="row"><span class="lbl">' + esc(wsName(w.id)) + ' <small class="muted">(' + w.weight + '%)</small></span><div class="track"><div class="fill' + (w.readiness < 0.75 ? " low" : "") + '" style="width:' + (w.readiness * 100).toFixed(1) + '%"></div></div><span class="num">' + pct(w.readiness) + "</span></div>";
    }).join("");
  }
  function resBars(rows) {
    var max = Math.max.apply(null, rows.map(function (r) { return Math.max(r.planned, r.available); }));
    return '<div class="legend"><span><i style="background:var(--purple)"></i>' + t("planned") + '</span><span><i style="background:var(--teal)"></i>' + t("available") + "</span></div>" +
      rows.map(function (r) {
        return '<div class="row"><span class="lbl">' + esc(wsName(r.id)) + '</span><div><div class="track"><div class="fill plan" style="width:' + (r.planned / max * 100) + '%"></div></div><div class="track"><div class="fill avail" style="width:' + (r.available / max * 100) + '%"></div></div></div><span class="num">' + r.available + "/" + r.planned + "</span></div>";
      }).join("");
  }
  function matrixGrid(m) {
    // Rows: impact 5 → 1 (first column holds the label); last row: probability 1 → 5.
    var h = "";
    for (var i = 5; i >= 1; i--) {
      h += '<div class="ax" title="' + t("impact") + '">' + i + "</div>";
      for (var p = 1; p <= 5; p++) {
        var n = m[i - 1][p - 1], score = i * p;
        var base = score >= 15 ? "255,83,107" : score >= 8 ? "245,181,27" : "23,212,163";
        var a = n ? 0.25 + Math.min(n, 10) / 10 * 0.6 : 0.07;
        h += '<div class="cell" style="background:rgba(' + base + "," + a.toFixed(2) + ')" title="' + esc(t("impact")) + " " + i + " × " + esc(t("probability")) + " " + p + " = " + score + '">' + (n || "") + "</div>";
      }
    }
    h += '<div class="ax"></div>';
    for (var q = 1; q <= 5; q++) h += '<div class="ax">' + q + "</div>";
    return h + '<div></div><div class="axis-label">' + esc(t("impact")) + " ↑ · " + esc(t("probability")) + " →</div>";
  }
  function topTable(rows) {
    var th = t("th");
    return "<thead><tr>" + th.map(function (x, i) { return "<th" + (i > 2 ? ' class="n"' : "") + ">" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r) {
        return "<tr><td>" + r.id + "</td><td>" + esc(destName(r.dest)) + "</td><td>" + esc(wsName(r.ws)) + '</td><td class="n">' + r.p + '</td><td class="n">' + r.i + '</td><td class="n"><span class="score">' + r.score + '</span></td><td class="n">' + r.delay + "</td></tr>";
      }).join("") + "</tbody>";
  }

  /* ---------- sections ---------- */
  function renderWeb() {
    var s = D.slices[dest];
    $("kpiSlice").innerHTML = kpiSet(s, false);
    var sg = signalOf(s); $("signal").className = "signal " + sg[0]; $("signal").textContent = sg[1];
    $("trend").innerHTML = trendChart(s.trend);
    $("wsBars").innerHTML = wsBars(s.byWorkstream);
    $("matrix").innerHTML = matrixGrid(s.matrix);
    $("resBars").innerHTML = resBars(s.resources);
    $("topRisks").innerHTML = topTable(s.topRisks);
  }
  function renderStatic() {
    var a = D.slices.ALL;
    $("asOf").textContent = fmtDate(D.asOf);
    $("kpiAll").innerHTML = kpiSet(a, true);
    var sel = $("destSel");
    sel.innerHTML = '<option value="ALL">' + esc(t("all")) + "</option>" + D.destinations.map(function (d) { return '<option value="' + d.id + '">' + esc(destName(d.id)) + "</option>"; }).join("");
    sel.value = dest;
    // model table
    var mt = t("mt");
    $("modelTable").innerHTML = "<thead><tr>" + mt.map(function (x) { return "<th>" + esc(x) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      TABLES.map(function (r) {
        var rows = r[0].split(" / ").map(function (n) { return D.rowCounts[n]; }).join(" / ");
        return "<tr><td><code>" + r[0] + "</code></td><td>" + (r[1] === "fact" ? (lang === "ar" ? "حقائق" : "Fact") : (lang === "ar" ? "بُعد" : "Dimension")) + '</td><td class="n">' + rows + "</td><td>" + esc(lang === "ar" ? r[3] : r[2]) + "</td></tr>";
      }).join("") + "</tbody>";
    $("dqLine").textContent = fill(t("m.6"), { p: D.dataQuality.passed, t: D.dataQuality.total });
    // findings, derived from the data
    var tr = a.trend, ws = a.byWorkstream.slice().sort(function (x, y) { return x.readiness - y.readiness; })[0];
    var dIds = D.destinations.map(function (d) { return d.id; });
    var worst = dIds.slice().sort(function (x, y) { return D.slices[x].readiness - D.slices[y].readiness; })[0];
    var gapD = dIds.slice().sort(function (x, y) { return (D.slices[y].planned - D.slices[y].available) - (D.slices[x].planned - D.slices[x].available); })[0];
    var w = D.slices[worst], gd = D.slices[gapD];
    var f = [
      fill(t("f1"), { a: pct(tr[0].v), b: pct(tr[tr.length - 1].v), d1: fmtDate(tr[0].date), d2: fmtDate(tr[tr.length - 1].date) }),
      fill(t("f2"), { w: wsName(ws.id), v: pct(ws.readiness), s: pct(a.critical) }),
      fill(t("f3"), { d: destName(worst), v: pct(w.readiness), h: w.highRisks, b: w.blocked }),
      fill(t("f4"), { c: pct(a.available / a.planned), a: int(a.available), p: int(a.planned), d: destName(gapD), g: gd.planned - gd.available }),
      fill(t("f5"), { v: pct(a.training), c: int(a.trainingCompleted), a: int(a.trainingAssigned) }),
      fill(t("f6"), { f: a.failedInspections, n: a.inspections })
    ];
    $("findings").innerHTML = f.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
  }
  function renderGallery() {
    var g = T[lang].gallery;
    visible = GALLERY.filter(function (x) { return x[1] === filter; });
    $("gallery").innerHTML = visible.map(function (x, i) {
      return '<button type="button" class="shot" data-i="' + i + '"><img loading="lazy" decoding="async" src="site/img/' + x[0] + '-thumb.jpg" alt="' + esc(g[x[0]][0]) + '" width="640" height="400">' +
        '<div class="cap"><span class="tag' + (x[1] === "concept" ? " concept" : "") + '">' + (x[1] === "concept" ? t("tagConcept") : t("tagReport")) + "</span><b>" + esc(g[x[0]][0]) + "</b><span>" + esc(g[x[0]][1]) + "</span></div></button>";
    }).join("");
  }
  function openLb(i) {
    lbIndex = (i + visible.length) % visible.length;
    var x = visible[lbIndex], g = T[lang].gallery[x[0]];
    $("lbImg").src = "site/img/" + x[0] + ".jpg"; $("lbImg").alt = g[0];
    $("lbTitle").textContent = g[0]; $("lbCap").textContent = g[1];
    $("lbOrig").href = encodeURI(x[2]);
    var dlg = $("lightbox"); if (!dlg.open) { dlg.showModal ? dlg.showModal() : dlg.setAttribute("open", ""); }
  }
  function applyLang(l) {
    lang = l === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = lang === "ar" ? "القدية LaunchGuard | تحليل جاهزية الإطلاق في Power BI – أحمد الجابري" : "Qiddiya LaunchGuard | Power BI Launch Readiness Analytics – Ahmed Aljabri";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { var v = t(el.getAttribute("data-i18n")); if (typeof v === "string") el.textContent = v; });
    $("langBtn").textContent = lang === "ar" ? "English" : "العربية";
    try { localStorage.setItem("lg-lang", lang); } catch (e) {}
    renderStatic(); renderGallery(); renderWeb();
  }

  /* ---------- events ---------- */
  $("langBtn").addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });
  $("destSel").addEventListener("change", function (e) { dest = e.target.value; renderWeb(); });
  document.querySelectorAll(".tab").forEach(function (b) {
    b.addEventListener("click", function () {
      filter = b.getAttribute("data-filter");
      document.querySelectorAll(".tab").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      renderGallery();
    });
  });
  $("gallery").addEventListener("click", function (e) { var b = e.target.closest(".shot"); if (b) openLb(+b.getAttribute("data-i")); });
  $("lbClose").addEventListener("click", function () { $("lightbox").close(); });
  $("lbPrev").addEventListener("click", function () { openLb(lbIndex + (lang === "ar" ? 1 : -1)); });
  $("lbNext").addEventListener("click", function () { openLb(lbIndex + (lang === "ar" ? -1 : 1)); });
  $("lightbox").addEventListener("click", function (e) { if (e.target === this || e.target.id === "lbImg") this.close(); });
  document.addEventListener("keydown", function (e) {
    if (!$("lightbox").open) return;
    if (e.key === "ArrowRight") openLb(lbIndex + (lang === "ar" ? -1 : 1));
    if (e.key === "ArrowLeft") openLb(lbIndex + (lang === "ar" ? 1 : -1));
  });

  var qs = new URLSearchParams(location.search).get("lang"), saved = null;
  try { saved = localStorage.getItem("lg-lang"); } catch (e) {}
  applyLang(qs || saved || "en");
})();
