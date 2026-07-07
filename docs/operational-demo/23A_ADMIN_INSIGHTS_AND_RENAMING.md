# 23A — Admin Insights & Main Section Renaming

**Date:** 2026-06-28
**Task:** 23A-Admin-Dashboard-Insights-And-Main-Section-Renaming

---

## 1. Homepage Section Title Change

| | Before | After |
|---|---|---|
| Eyebrow label | الوصول السريع | خدمات المراجعين |
| `<h2>` title | مركز الوصول السريع للمراجع | مركز وصول المراجعين وإدارة الاستفسارات |
| Subtitle | ابدأ باختيار احتياجك، ثم أرسل طلبك، وسنوجهك للمسار المناسب. | اختر احتياجك، أرسل طلبك، وساعد الإدارة على تنظيم الاستفسارات بدل تشتتها بين الاتصالات والواتساب والتعليقات. |

**File changed:** `src/components/sections/QuickAccessCenter.tsx`

The demo schedule note in the clinics card ("بيانات تجريبية — قابلة للتحديث من إدارة المستشفى.") was not removed.

---

## 2. What Was Added Inside /admin-demo

All additions are inside `src/components/sections/AdminDemoDashboard.tsx`. No new page or route was created.

### Dashboard subtitle update (Part 6)

Changed from:
> نموذج مبسط يوضح كيف يمكن تنظيم طلبات المراجعين والاستفسارات في مسار واضح بدل تشتتها بين الاتصالات والواتساب والتعليقات.

Changed to:
> تعرض هذه اللوحة كيف يمكن تحويل استفسارات المراجعين إلى طلبات مصنفة ومؤشرات تساعد الإدارة على المتابعة واتخاذ القرار.

### New section: عين الإدارة على الطلبات

Positioned after the stat cards, before the empty state or requests table.

Contains five insight cards:

1. **أكثر 3 أقسام طلبًا** — ranked list of up to 3 departments
2. **أكثر نوع طلب تكرر** — single most frequent request type label
3. **طلبات تحتاج متابعة** — numeric count with amber highlight if > 0
4. **الشكاوى والمقترحات** — numeric count with red highlight if > 0
5. **ملاحظات إدارية** — generated text recommendation (full width)

When no requests exist, each card shows "لا توجد بيانات كافية بعد." and the notes card shows the empty-state prompt.

### New panel: تقرير تجريبي مختصر

Positioned immediately after the insights section.

When `requests.length < 2`: shows empty-state message and a link to the request form.

When `requests.length >= 2`: shows a row-by-row report:
- إجمالي الطلبات المسجلة
- أكثر قسم عليه طلبات
- أكثر نوع طلب تكرر
- الطلبات بانتظار الرد (amber if > 0)
- الشكاوى والمقترحات (amber if > 0)
- التوصية التجريبية للإدارة (computed text)

Always ends with disclaimer: "هذا التقرير تجريبي ويعتمد على بيانات محفوظة محليًا في هذا المتصفح، وليس تقريرًا رسميًا."

---

## 3. How Insights Are Calculated

All calculations are pure `useMemo` hooks over the `requests` state array loaded from `localStorage.getItem('hospital-demo-requests')`. No server calls, no random data, no fake statistics.

### أكثر 3 أقسام طلبًا (`topDepts`)
```
Count requests by r.department (excluding 'غير متأكد').
Sort descending by count.
Take first 3 entries → Array<[department, count]>.
```

### أكثر نوع طلب تكرر (`topType`)
```
Count requests by r.requestType.
Sort descending by count.
Return the label of the first entry (string | null).
```

### طلبات تحتاج متابعة (`pendingCount`)
```
Count requests where r.status === 'جديد' OR r.status === 'قيد المتابعة'.
```

### الشكاوى والمقترحات (`complaintCount`)
```
Count requests where r.requestType === 'شكوى أو مقترح'.
```

### ملاحظات إدارية (`adminNote`)
Priority-ordered recommendation string:
1. If requests.length === 0 → empty-state prompt
2. If pendingCount > 2 → "توجد طلبات بانتظار الرد، يُنصح بمتابعتها أولًا."
3. If complaintCount > 0 → "توجد شكاوى أو مقترحات تحتاج مراجعة إدارية."
4. If topDept exists → "يظهر أن {topDept} من أكثر الأقسام طلبًا في البيانات التجريبية."
5. Fallback → "البيانات الحالية لا تكشف عن ضغط واضح على قسم بعينه."

---

## 4. How the Demo Report Panel Works

The panel reads the same computed values (`requests.length`, `topDept`, `topType`, `pendingCount`, `complaintCount`, `adminNote`) that are already reactive to localStorage state. It re-renders whenever a status is updated in the dashboard, so the report is always in sync with the table.

The threshold for showing the full report is `requests.length >= 2` to avoid a meaningless one-row report.

---

## 5. Why No New Page/Route Was Created

The task specification explicitly required that all management insights and reporting remain within the existing `/admin-demo` route. Creating a separate `/report` page would imply a persistent, potentially public endpoint, which contradicts the prototype-only intent and the safety rules.

---

## 6. Why the Dashboard Remains localStorage-Only

- No backend, no API routes, no database, no authentication.
- All state lives in `localStorage` key `hospital-demo-requests`.
- This keeps the prototype zero-cost, zero-risk, and self-contained to the visitor's own browser.
- Data does not leave the device.

---

## 7. Safety Notes

- No sensitive medical data is collected or displayed.
- No patient records, ID numbers, diagnosis, symptoms, lab results.
- Phone numbers are masked in the table view (`maskPhone`).
- The dashboard warning box is preserved and unchanged.
- The prototype-only badge remains visible.
- No new routes were created (`/packages` and `/prototype-intro` untouched).

---

## 8. Files Changed

| File | Change |
|---|---|
| `src/components/sections/QuickAccessCenter.tsx` | Title + subtitle updated |
| `src/components/sections/AdminDemoDashboard.tsx` | Subtitle, `topDepts`, `topType`, `adminNote` memos; `InsightCard`, `ReportRow` sub-components; two new sections in render |
| `docs/operational-demo/23A_ADMIN_INSIGHTS_AND_RENAMING.md` | This file (created) |

---

## 9. Manual Tests Required

1. **Homepage title/subtitle** — open `/`, verify heading reads "مركز وصول المراجعين وإدارة الاستفسارات" and subtitle explains organizing inquiries.
2. **Submit 2–3 demo requests** — use the request form on the homepage, submit requests with different departments and types.
3. **Open /admin-demo** — verify "عين الإدارة على الطلبات" section appears with real counts.
4. **Verify management insights** — "أكثر 3 أقسام طلبًا" shows the departments you submitted, "أكثر نوع طلب تكرر" shows the most common type.
5. **Verify demo report panel** — "تقرير تجريبي مختصر" shows all 5 rows once ≥2 requests exist.
6. **Change status and confirm insights update** — change a request status from "جديد" to "تم الرد" and verify "طلبات تحتاج متابعة" count decreases.
7. **Mobile 375px** — verify layout stacks correctly, no overflow, cards readable.
8. **Empty state** — clear demo data, verify both insight section and report panel show appropriate empty messages.
