# Image Matching Report
**Task:** 15A — Asset Preparation for Visual Upgrade  
**Date:** 2026-06-25  
**Status:** PREPARATION ONLY — no changes to production

---

## Overall Summary

| Category | Input Images | Matched | Unmatched | Missing New Image |
|----------|-------------|---------|-----------|-------------------|
| Specialists | 15 | 15 | 0 | 2 |
| Clinics | 6 | 6 | 0 | 6 |
| Departments | 6 | 6 | 0 | 2 |
| Leadership | 1 | 1 | 0 | — |
| **Total** | **28** | **28** | **0** | — |

---

## Specialists — Matched (15/17)

All 15 new specialist images were matched with **HIGH confidence** using exact name matching.

| # | Original Arabic Name | Slug | Match Confidence | Current Quality | Upgrade Priority |
|---|---|---|---|---|---|
| 1 | د احمد العيسي | `ahmed-alessa` | HIGH | weak (36.9KB) | ⭐⭐⭐ Critical |
| 2 | د احمد محمد امين الحمود | `ahmed-mohammed-ameen-alhamood` | HIGH | ready (246.5KB) | ⭐⭐ Recommended |
| 3 | د امين صالح جبر | `ameen-saleh-jabr` | HIGH | ready (238.5KB) | ⭐⭐ Recommended |
| 4 | د حسين علي احمد | `hussein-ali-ahmed` | HIGH | ready (234.5KB) | ⭐⭐ Recommended |
| 5 | د خالد محمد البدوي | `khalid-mohammed-albadawi` | HIGH | ready (253.5KB) | ⭐⭐ Recommended |
| 6 | د خليل احمد قاسم صالح | `khalil-ahmed-qasim-saleh` | HIGH | weak (34.6KB) | ⭐⭐⭐ Critical |
| 7 | د شوقي حسين الحايطي | `shawqi-hussein-alhayti` | HIGH | ready (223KB) | ⭐⭐ Recommended |
| 8 | د عبدالله ناجي جديب | `abdullah-naji-jadeeb` | HIGH | ready (116.3KB) | ⭐⭐ Recommended |
| 9 | د عبدالواحد عبدالحفيظ ابراهيم | `abdulwahid-abdulhafiz-ibrahim` | HIGH | ready (258.8KB) | ⭐⭐ Recommended |
| 10 | د عبدربه ناصر عامر الصالحي | `abdurrabuh-nasser-alsalhi` | HIGH | weak (20KB) | ⭐⭐⭐ Critical |
| 11 | د عزام عدنان الطعمة | `azzam-adnan-altaama` | HIGH | ready (252.3KB) | ⭐⭐ Recommended |
| 12 | د محمد معاوية ابراهيم الخطيب | `mohammed-muawiyah-ibrahim-alkhateeb` | HIGH | weak (49.5KB) | ⭐⭐⭐ Critical |
| 13 | محمد كمال ضرار حنيش | `mohammed-kamal-dharrar-haneesh` | HIGH | ready (99.2KB) | ⭐⭐ Recommended |
| 14 | نضال علي عبده ربه القاضي | `nidhal-ali-abdu-rabbo-alqadhi` | HIGH | weak/generic (704.5KB) | ⭐⭐ Recommended |
| 15 | ياسين سالم علي نعيم | `yasin-salem-ali-naeem` | HIGH | weak (45.9KB) | ⭐⭐⭐ Critical |

### Specialists Missing New Images (2/17)

These specialists have **no new image** in the input folder and still need images:

| Slug | Name | Current Status | Action Needed |
|------|------|---------------|---------------|
| `mahyoub-almikhlafi` | مهيوب المخلافي | **MISSING** (no image at all) | Add image to `specialists-new/` in next batch |
| `nahed-ismail-zarzar` | ناهد اسماعيل زرزر | **MISSING** (no image at all) | Add image to `specialists-new/` in next batch |

---

## Clinics — Matched (6/12)

All 6 new clinic images were matched with **HIGH confidence** using exact name matching.

| # | Original Arabic Name | Slug | Match Confidence | Current Quality | Upgrade Priority |
|---|---|---|---|---|---|
| 1 | جراحة العظام | `orthopedics` | HIGH | ready (232.6KB) | ⭐⭐ Recommended |
| 2 | عيادة أمراض القلب والأوعية الدموية | `cardiology` | HIGH | **icon** (not a photo) | ⭐⭐⭐ Critical |
| 3 | عيادة الأطفال | `pediatrics` | HIGH | weak (26.1KB) | ⭐⭐⭐ Critical |
| 4 | عيادة المخ والأعصاب | `neurology` | HIGH | **icon** (not a photo) | ⭐⭐⭐ Critical |
| 5 | عيادة النساء والولادة | `obstetrics-gynecology` | HIGH | **missing** (1/5) | ⭐⭐⭐ Critical |
| 6 | عيادة باطنية عامة | `internal-medicine` | HIGH | ready (50.7KB) | ⭐⭐ Recommended |

### Clinics Missing New Images (6/12)

| Slug | Name | Current Status | Priority for Next Batch |
|------|------|---------------|------------------------|
| `endoscopy` | عيادة مناظير الجهاز الهضمي | weak (44.7KB) | Medium |
| `maxillofacial-surgery` | عيادة جراحة الوجه والفكين | ready (50.7KB) | Low |
| `urology` | عيادة المسالك البولية | **missing** | High |
| `ent` | عيادة الأنف والأذن والحنجرة | weak (39.2KB) | High |
| `general-surgery` | عيادة الجراحة العامة | ready (68.7KB) | Low |
| `psychiatry` | عيادة الرعاية النفسية | ready (102.9KB) | Low |

---

## Departments — Matched (6/8)

| # | Original Arabic Name | Slug | Match Confidence | Current Quality | Upgrade Priority |
|---|---|---|---|---|---|
| 1 | قسم الأشعة | `radiology` | HIGH | weak (44.5KB) | ⭐⭐⭐ Critical |
| 2 | قسم الباطنية | `internal-medicine-surgery` | HIGH | ready (89.9KB) | ⭐⭐ Recommended |
| 3 | قسم العناية المركزية | `intensive-care` | HIGH | ready PNG (1543KB) | ⭐ Optional |
| 4 | قسم المختبر وبنك | `laboratory-blood-bank` | HIGH | ready (85.8KB) | ⭐⭐ Recommended |
| 5 | قسم النساء والأطفال | `nursery` | **MEDIUM** | **missing** | ⭐⭐ Needs confirmation |
| 6 | قسم لطوارئ | `emergency` | HIGH | ready (249.8KB) | ⭐⭐ Recommended |

### Departments Missing New Images (2/8)

| Slug | Name | Current Status | Priority for Next Batch |
|------|------|---------------|------------------------|
| `medical-clinics` | الأقسام الطبية | ready (109.8KB) | Low |
| `surgical-operations` | غرف العمليات | **missing** | High |

---

## Leadership — Found (1)

| Original Name | New Filename | Confidence | Notes |
|---|---|---|---|
| صورة رئيس الهيئة | `chairman-message.png` | HIGH | Official portrait with text overlay. 1875×839px. Suitable for chairman message section. |

---

## Low-Confidence Matches (Needs User Confirmation)

| Image | Matched To | Reason for Medium Confidence |
|-------|-----------|------------------------------|
| `قسم النساء والأطفال.jpg` | `nursery` (حضانة المواليد) | "Women & Children ward" ≠ "Nursery" — the names differ. Could be a separate ward not yet in departments.ts. User should confirm whether this image is intended for the nursery department or a different one. |

---

## Quality Notes

### Specialists
- All new images: **1122 × 1402 px** (portrait, ~4:5 ratio)
- Consistent format across all 15 — good for uniform doctor card display
- All are PNG with transparent/clean background suitable for web use
- No text overlays detected — clean for cropping/styling

### Clinics
- All new images: **1672 × 941 px** (16:9 landscape)
- Consistent format — good for uniform clinic card display
- PNG format, high resolution

### Departments
- All new images: **1920 × 1080 px** (Full HD, 16:9 landscape)
- JPG format — more efficient for photos
- Largest file: قسم المختبر وبنك at 742.9KB

### Leadership
- **1875 × 839 px** (wide landscape, ~2.2:1 ratio)
- Contains Arabic text overlay with chairman name/title
- Suitable for chairman message section as-is
