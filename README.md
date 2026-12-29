# رصد الجاهزية | Readiness Monitor

![هوية رصد الجاهزية](public/logo.png)

**جاهزية تُرصد، وكفاءة تُعزّز. — Monitor Readiness. Enhance Efficiency.**

منصة محلية لإدارة المباني والمعامل والأجهزة، وتوثيق التجهيز، واستيراد أدلة الفحص وإعداد التقارير. مبادرة تطويرية ضمن برنامج SPARK بجامعة الملك خالد، عمادة الخدمات الإلكترونية، مسار البنية التحتية والشبكات. لا تمثل اعتمادًا مؤسسيًا نهائيًا.

A local-first infrastructure workspace for inventory, deployment records, inspection evidence and operational reporting. A SPARK development initiative at King Khalid University, Deanship of E-Services, Infrastructure & Networks. It does not imply institutional approval.

[العرض المباشر / Live demo](https://ish3-is.github.io/Spark/) · [المستودع / Repository](https://github.com/ish3-is/Spark)

## الفريق / Team

| الدور / Role | الاسم / Name |
|---|---|
| التطوير والمبادرة / Project team | مشعل الجذمي — Meshal Aljathmi |
| التطوير والمبادرة / Project team | محمد العسيري — Mohammed Alasiri |
| الإشراف الميداني / Field supervisor | المهندس مشاري محمد يحيى خلبان — Technical Support Engineer |

## الدافع والمصدر / Origin and evidence

نشأت المبادرة من أعمال تثبيت Exam Browser 19.1126 على **375 جهازًا في 15 معملًا بمبنيين**. هذه أعمال تثبيت مكتملة وفق إفادة الفريق؛ ليست نتائج فحص آلي أو اعتماد جاهزية. تفاصيل المواقع والسجلات محفوظة في ملف محلي منفصل وغير منشور.

The initiative follows reported installation work on **375 endpoints in 15 labs across two buildings**. Installation completion is distinct from automated inspection and final readiness approval. Detailed field records remain in an unpublished local import file.

## الواجهة / Interface

![لوحة العرض الاصطناعي / Synthetic demo dashboard](docs/screenshots/overview.png)

الهوية تستخدم البترولي #123D43، والأخضر المزرق #4E8B83، والذهبي #B6975E. خطا The Year of the Camel المرفقان مضمنان محليًا للعناوين والنصوص التعريفية؛ Noto Sans Arabic المحلي يدعم وضوح الجداول والنصوص التشغيلية الصغيرة. الشعار الأصلي محفوظ النسب والألوان.

The original logo is preserved. Locally embedded Camel ExtraBold and ExtraLight carry the identity; local Noto Sans Arabic supports dense operational text. Arabic RTL, English LTR, dark/light themes and responsive layouts are supported.

## المميزات / Features

- مبانٍ وأدوار ومعامل وأجهزة مع تحقق مرجعي ومنع التكرار / Validated hierarchy CRUD.
- سجلات تجهيز ومشكلات ومهام، Kanban، قوائم إنجاز ومرفقات محلية / Deployments, issues, tasks and attachments.
- محرك فحص يفصل التثبيت والمطابقة والاعتماد / Evidence-based readiness classification.
- استيراد JSON وCSV وXLSX، معاينة وربط أعمدة، نسخ احتياطي واستعادة / Import mapping, backup and restore.
- تقارير A4 مستقلة عن واجهة التطبيق / Dedicated print layouts.
- PowerShell محلي للقراءة فقط / Read-only local Windows inspection.
- مساحتا عمل منفصلتان للعرض والبيانات الفعلية / Isolated demo and local workspaces.

## التشغيل / Quick start

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:5173/Spark/`. Development loads `private/reported-workspace.json` only when supplied locally. The public build starts with synthetic data; users can import their own records locally.

```sh
npm run build
npm run preview
```

Production base is `/Spark/`; hash routes support browser refresh on GitHub Pages. Static assets are cached for offline reuse after an initial successful online load. Updates activate after old tabs close.

## المعمارية / Architecture

```mermaid
flowchart LR
  A[Authorized Windows endpoint] --> B[Read-only PowerShell]
  B --> C[CSV / JSON]
  C --> D[Zod validation]
  D --> E[React workspace]
  E --> F[IndexedDB / Dexie]
  E --> G[A4 reports]
```

React + TypeScript + Vite; Zod schemas; replaceable Dexie storage adapter; pure readiness engine; Playwright and Vitest. No mandatory backend, authentication or shared team database.

## الاختبارات / Validation

```sh
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
npm audit
```

The local suite includes 28 unit cases and five browser workflows. A field-data test is intentionally skipped in public CI because its private fixture is excluded. See [TEST_REPORT.md](TEST_REPORT.md) for verified results and limits.

## الوثائق والخصوصية / Documentation and privacy

[User guide](USER_GUIDE.md) · [Architecture](ARCHITECTURE.md) · [Data model](DATA_MODEL.md) · [Automation](AUTOMATION_GUIDE.md) · [Deployment](DEPLOYMENT.md) · [Security](SECURITY.md) · [Privacy](PRIVACY.md)

Browser storage is local and editable. Keep backups. Do not treat the activity log as tamper-resistant or the static app as an institutional access-control system. No university network scan or remote connection is performed. `private/` and local Wasl deliverables are excluded from Git.

## الحدود / Limits

Final approval remains a manual record. Local network checks do not prove exam-service reachability. The supplied deanship logo was not available, so no substitute institutional logo is invented. Some advanced institutional settings, task timelines and specialized report layouts remain future enhancements; see [ROADMAP.md](ROADMAP.md).
