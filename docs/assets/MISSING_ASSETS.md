# Missing Assets — الأصول المفقودة
**Task:** 00A  
**Date:** 2026-06-23

---

## Priority 1 — Critical Missing

### Logo Transparent PNG/SVG
- **Expected path:** `public/assets/logo/official-logo-transparent.png` or `.svg`
- **What's available:** `official-logo.jpg` (96KB, opaque background)
- **Impact:** الشعار على الخلفيات الملونة سيظهر بإطار أبيض
- **Action needed:** تحويل الشعار إلى PNG شفاف أو طلب ملف SVG من المستشفى

---

## Priority 2 — High Missing

### Urology Clinic Image
- **Expected path:** `public/assets/clinics/urology.jpg`
- **Arabic:** عيادة المسالك البولية
- **What's available:** المجلد موجود في الأرشيف لكن يحتوي فقط على `_info.txt` بدون صورة
- **Action needed:** البحث عن صورة لعيادة المسالك البولية أو استخدام صورة طبية عامة

### High-Quality Hero Image
- **Expected:** صورة بانورامية أو خارجية عالية الجودة للمبنى
- **What's available:** `hero-hospital-exterior.jpg` (660KB) هي أفضل ما هو متاح
- **Action needed:** تصوير المبنى من الخارج أو الحصول على صورة أفضل جودة

---

## Priority 3 — Medium Missing

### Nursery Department Image
- **Expected path:** `public/assets/departments/nursery.jpg`
- **Arabic:** حضانة المواليد / قسم الأطفال
- **What's available:** لا شيء في الأرشيف
- **Action needed:** تصوير قسم الحضانة أو استخدام صورة طبية عامة

### Surgical Operations Department Image
- **Expected path:** `public/assets/departments/surgical-operations.jpg`
- **Arabic:** غرف العمليات الجراحية
- **What's available:** لا شيء منفصل في الأرشيف
- **Action needed:** تصوير غرف العمليات أو استخدام صورة طبية عامة

---

## Priority 4 — Weak Images Needing Replacement

### Clinics — ضعيفة تحتاج استبدال

| File | Arabic | Current Size | Issue |
|---|---|---|---|
| clinics/obstetrics-gynecology.jpg | النساء والولادة | 15 KB | صغيرة جداً — ستبدو ضبابية |
| clinics/pediatrics.jpg | الأطفال | 26 KB | صغيرة |
| clinics/ent.jpg | الأنف والأذن والحنجرة | 39 KB | صغيرة |
| clinics/endoscopy.jpg | مناظير الجهاز الهضمي | 45 KB | صغيرة |

### Specialists — ضعيفة جداً (على الأرجح placeholders)

| File | Arabic | Current Size | Issue |
|---|---|---|---|
| specialists/nahed-ismail-zarzar.jpg | ناهد اسماعيل زرزر | 7.6 KB | ضعيفة جداً |
| specialists/mahyoub-almikhlafi.jpg | مهيوب المخلافي | 9.4 KB | ضعيفة جداً |
| specialists/abdurrabuh-nasser-alsalhi.jpg | د/ عبدربه ناصر الصالحي | 20 KB | صغيرة |

### Departments — ضعيفة

| File | Arabic | Current Size | Issue |
|---|---|---|---|
| departments/radiology.jpg | الأشعة | 44 KB | صغيرة |

---

## Summary

| Priority | Count | Items |
|---|---|---|
| Critical | 1 | Logo transparent |
| High | 2 | Urology clinic, Hero photo |
| Medium | 2 | Nursery, Surgical operations |
| Weak replacements | 10 | Various clinics and specialists |
