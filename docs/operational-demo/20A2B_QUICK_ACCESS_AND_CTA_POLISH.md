# Phase 20A.2B — Quick Access & CTA Polish

## ما تم تحسينه

### ملفات معدّلة

| الملف | التعديل |
|---|---|
| `src/data/demoRequests.ts` | إضافة `buildRequestFormHref`، `getClinicDepartment`، `getSpecialistDepartment` |
| `src/components/sections/RequestFormSection.tsx` | دعم URL params للتعبئة التلقائية + راية "تم التعبئة" + حدث موسّع |
| `src/components/sections/QuickAccessCenter.tsx` | إعادة تصميم كاملة: مؤشر خطوات، الاحتياجات أولاً، محدد عيادات، تواصل مبسّط |
| `src/components/ui/ClinicPreviewCard.tsx` | إزالة Link كغلاف — article مع stretched-link + زر CTA منفصل |
| `src/components/sections/ClinicsPreviewSection.tsx` | تمرير `detailHref` و`requestFormHref` لكل بطاقة |
| `src/components/ui/ClinicDirectoryCard.tsx` | إزالة Link كغلاف — article مع stretched-link + زر CTA |
| `src/components/ui/SpecialistDirectoryCard.tsx` | إزالة Link كغلاف — article مع stretched-link + زر CTA |
| `src/components/sections/SpecialistsPreviewSection.tsx` | عناصر الكاروسيل: article بدلاً من Link، مع stretched-link داخلية + CTA |
| `src/app/clinics/[slug]/page.tsx` | إضافة زر "طلب موعد / استفسار عبر النموذج" بجانب WhatsApp CTA |
| `src/app/specialists/[slug]/page.tsx` | إضافة زر "استفسر عن موعد عبر النموذج" بجانب WhatsApp CTA |

---

## التحسينات الرئيسية

### 1. مساعد URL لنموذج الطلب

```typescript
// src/data/demoRequests.ts
buildRequestFormHref({ requestType?, department?, note? })
// → '/?requestType=...&department=...&note=...#request-form'

getClinicDepartment(clinicName: string): Department
getSpecialistDepartment(specialty: string | null): Department
```

### 2. تعبئة النموذج تلقائياً

آليتان متكاملتان:

**من صفحة أخرى** (مثل `/clinics/cardiology`): يُقرأ `window.location.search` عند mount → تعبئة الحقول.

**من نفس الصفحة** (QuickAccessCenter): حدث `preselect-request-type` موسّع يحمل `{ requestType, department, note }`.

عند التعبئة، تظهر راية:
> "تم تعبئة بعض الحقول تلقائيًا بناءً على اختيارك، ويمكنك تعديلها قبل الإرسال."

### 3. مركز الوصول السريع — تصميم جديد

- **مؤشر الخطوات**: ① اختر احتياجك → ② أرسل طلبك → ③ تابع التواصل
- **البطاقة الأولى "اختر احتياجك"**: تُقدم روابط Link مع `buildRequestFormHref` + dispatch حدث لحالة نفس الصفحة
- **البطاقة الثانية "دوام العيادات"**: محدد pills → عرض عيادة واحدة مع دوامها + زر واتساب + زر نموذج
- **البطاقة الثالثة "التواصل السريع"**: 3 أزرار فقط (واتساب، نموذج، اتصال) + ملاحظة طوارئ مضغوطة
- **حالة الطوارئ**: زران مخصصان (معلومات الطوارئ + اتصال مباشر) بدون رابط للنموذج

### 4. بطاقات العيادات والأخصائيين — نمط Stretched Link

لتجنب HTML غير صالح (`<a>` داخل `<a>`) مع الحفاظ على نقر الكرت بالكامل:

```
<article relative>
  <h3>
    <Link after:absolute after:inset-0>اسم العيادة</Link>  ← يغطي الكرت كله
  </h3>
  <div relative z-[1]>  ← فوق pseudo-element
    <Link href={requestFormHref}>طلب موعد / استفسار</Link>
  </div>
</article>
```

مُطبَّق في: `ClinicPreviewCard`, `ClinicDirectoryCard`, `SpecialistDirectoryCard`, و عناصر كاروسيل `SpecialistsPreviewSection`.

---

## صياغة CTAs

| الموضع | النص |
|---|---|
| بطاقات العيادات (preview + directory) | طلب موعد / استفسار |
| بطاقات الأخصائيين (directory + carousel) | استفسر عن موعد |
| صفحة تفاصيل عيادة | طلب موعد / استفسار عبر النموذج |
| صفحة تفاصيل أخصائي | استفسر عن موعد عبر النموذج |
| QuickAccessCenter → الاحتياجات | انتقل إلى نموذج الطلب |
| QuickAccessCenter → محدد العيادات | طلب موعد / استفسار |

---

## ربط القسم بالنموذج

| مصدر CTA | requestType | department |
|---|---|---|
| عيادة باطنية عامة | طلب موعد | الباطنية |
| عيادة المخ والأعصاب | طلب موعد | المخ والأعصاب |
| جراحة العظام | طلب موعد | العظام |
| عيادة الأطفال | طلب موعد | الأطفال |
| عيادة النساء والولادة | طلب موعد | النساء والولادة |
| عيادة أمراض القلب | طلب موعد | القلب |
| أخصائي بدون تخصص | طلب موعد | غير متأكد |
| "اختر العيادة المناسبة" | استفسار عام | غير متأكد |
| "دوام عيادة" | استفسار عن عيادة | العيادات الخارجية |
| "موعد أو استفسار" | طلب موعد | غير متأكد |
| "شكوى أو مقترح" | شكوى أو مقترح | غير متأكد |

---

## ضمانات السلامة

- لا يوجد "حجز مؤكد" — فقط "طلب موعد" و"استفسار عن موعد"
- البيانات الطبية الحساسة ممنوعة من النموذج (تحذير موجود)
- رسائل واتساب لا تُرسَل تلقائياً
- بيانات الدوام التجريبية مُعلَّمة بوضوح
- الطوارئ: توجيه للقسم فقط، بدون نموذج إلكتروني

---

## أرقام التواصل

| الوسيلة | الرقم |
|---|---|
| واتساب | `967733607917` |
| اتصال مباشر | `782077558` |
