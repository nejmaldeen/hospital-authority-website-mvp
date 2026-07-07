# Image Replacement Plan
**Task:** 15A — Asset Preparation for Visual Upgrade  
**Date:** 2026-06-25  
**Status:** PLAN ONLY — replacements NOT yet executed  
**Next phase:** 15B or equivalent visual upgrade prompt

---

## How to Use This Plan

1. Review each row below.
2. For `recommended` items: safe to replace in the next phase.
3. For `needs_confirmation` items: ask the user before replacing.
4. Do NOT perform replacements until the next visual upgrade phase begins.
5. After replacement, update `imageStatus` and `image` fields in the relevant `.ts` data files.

---

## Specialists Replacement Plan (15 items)

Priority legend: ⭐⭐⭐ = Critical (weak/missing now) · ⭐⭐ = Recommended · ⭐ = Optional

| Priority | Slug | Old Path | New Path | Confidence | Action |
|----------|------|----------|----------|-----------|--------|
| ⭐⭐⭐ | `ahmed-alessa` | `/assets/specialists/ahmed-alessa.jpg` | `/assets-next/specialists/dr-ahmed-alessa.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `khalil-ahmed-qasim-saleh` | `/assets/specialists/khalil-ahmed-qasim-saleh.jpg` | `/assets-next/specialists/dr-khalil-ahmed-qasim-saleh.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `abdurrabuh-nasser-alsalhi` | `/assets/specialists/abdurrabuh-nasser-alsalhi.jpg` | `/assets-next/specialists/dr-abdurrabuh-nasser-alsalhi.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `mohammed-muawiyah-ibrahim-alkhateeb` | `/assets/specialists/mohammed-muawiyah-ibrahim-alkhateeb.jpg` | `/assets-next/specialists/dr-mohammed-muawiyah-ibrahim-alkhateeb.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `yasin-salem-ali-naeem` | `/assets/specialists/yasin-salem-ali-naeem.jpg` | `/assets-next/specialists/yasin-salem-ali-naeem.png` | HIGH | **recommended** |
| ⭐⭐ | `ahmed-mohammed-ameen-alhamood` | `/assets/specialists/ahmed-mohammed-ameen-alhamood.jpg` | `/assets-next/specialists/dr-ahmed-mohammed-ameen-alhamood.png` | HIGH | **recommended** |
| ⭐⭐ | `ameen-saleh-jabr` | `/assets/specialists/ameen-saleh-jabr.jpg` | `/assets-next/specialists/dr-ameen-saleh-jabr.png` | HIGH | **recommended** |
| ⭐⭐ | `hussein-ali-ahmed` | `/assets/specialists/hussein-ali-ahmed.jpg` | `/assets-next/specialists/dr-hussein-ali-ahmed.png` | HIGH | **recommended** |
| ⭐⭐ | `khalid-mohammed-albadawi` | `/assets/specialists/khalid-mohammed-albadawi.jpg` | `/assets-next/specialists/dr-khalid-mohammed-albadawi.png` | HIGH | **recommended** |
| ⭐⭐ | `shawqi-hussein-alhayti` | `/assets/specialists/shawqi-hussein-alhayti.jpg` | `/assets-next/specialists/dr-shawqi-hussein-alhayti.png` | HIGH | **recommended** |
| ⭐⭐ | `abdullah-naji-jadeeb` | `/assets/specialists/abdullah-naji-jadeeb.jpg` | `/assets-next/specialists/dr-abdullah-naji-jadeeb.png` | HIGH | **recommended** |
| ⭐⭐ | `abdulwahid-abdulhafiz-ibrahim` | `/assets/specialists/abdulwahid-abdulhafiz-ibrahim.jpg` | `/assets-next/specialists/dr-abdulwahid-abdulhafiz-ibrahim.png` | HIGH | **recommended** |
| ⭐⭐ | `azzam-adnan-altaama` | `/assets/specialists/azzam-adnan-altaama.jpg` | `/assets-next/specialists/dr-azzam-adnan-altaama.png` | HIGH | **recommended** |
| ⭐⭐ | `mohammed-kamal-dharrar-haneesh` | `/assets/specialists/mohammed-kamal-dharrar-haneesh.jpg` | `/assets-next/specialists/dr-mohammed-kamal-dharrar-haneesh.png` | HIGH | **recommended** |
| ⭐⭐ | `nidhal-ali-abdu-rabbo-alqadhi` | `/assets/specialists/nidhal-ali-abdu-rabbo-alqadhi.jpg` | `/assets-next/specialists/nidhal-ali-abdu-rabbo-alqadhi.png` | HIGH | **recommended** |

### What the next phase must also update in `specialists.ts`

For each replaced specialist, update:
- `image`: change from old `/assets/specialists/xxx.jpg` to new `/assets/specialists/xxx.png` (or keep in assets-next if serving from there)
- `imageStatus`: change from `'weak'` to `'ready'`
- `sourceNote`: update to reflect new image source

---

## Clinics Replacement Plan (6 items)

| Priority | Slug | Old Path | New Path | Confidence | Action |
|----------|------|----------|----------|-----------|--------|
| ⭐⭐⭐ | `cardiology` | `/assets/clinics/cardiology.png` (icon) | `/assets-next/clinics/clinic-cardiology.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `pediatrics` | `/assets/clinics/pediatrics.jpg` (weak 26KB) | `/assets-next/clinics/clinic-pediatrics.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `neurology` | `/assets/clinics/neurology.png` (icon) | `/assets-next/clinics/clinic-neurology.png` | HIGH | **recommended** |
| ⭐⭐⭐ | `obstetrics-gynecology` | `null` (missing) | `/assets-next/clinics/clinic-obstetrics-gynecology.png` | HIGH | **recommended** |
| ⭐⭐ | `internal-medicine` | `/assets/clinics/internal-medicine.jpg` | `/assets-next/clinics/clinic-internal-medicine.png` | HIGH | **recommended** |
| ⭐⭐ | `orthopedics` | `/assets/clinics/orthopedics.jpg` | `/assets-next/clinics/clinic-orthopedics.png` | HIGH | **recommended** |

---

## Departments Replacement Plan (6 items)

| Priority | Slug | Old Path | New Path | Confidence | Action |
|----------|------|----------|----------|-----------|--------|
| ⭐⭐⭐ | `radiology` | `/assets/departments/radiology.jpg` (weak 44KB) | `/assets-next/departments/department-radiology.jpg` | HIGH | **recommended** |
| ⭐⭐ | `internal-medicine-surgery` | `/assets/departments/internal-medicine-surgery.jpg` | `/assets-next/departments/department-internal-medicine-surgery.jpg` | HIGH | **recommended** |
| ⭐⭐ | `laboratory-blood-bank` | `/assets/departments/laboratory-blood-bank.jpg` | `/assets-next/departments/department-laboratory-blood-bank.jpg` | HIGH | **recommended** |
| ⭐⭐ | `emergency` | `/assets/departments/emergency.jpg` | `/assets-next/departments/department-emergency.jpg` | HIGH | **recommended** |
| ⭐⭐ | `nursery` | `null` (missing) | `/assets-next/departments/department-nursery-women-children.jpg` | **MEDIUM** | **needs_confirmation** |
| ⭐ | `intensive-care` | `/assets/departments/intensive-care.png` | `/assets-next/departments/department-intensive-care.jpg` | HIGH | **optional** (current is good) |

---

## Leadership Addition Plan (1 item)

| Item | Old Path | New Path | Confidence | Action |
|------|----------|----------|-----------|--------|
| رئيس الهيئة | `null` (no current chairman image) | `/assets-next/leadership/chairman-message.png` | HIGH | **add_new** — this is a new section/image not yet in production |

Note: Adding the chairman image will require adding a new section or wiring in `site.ts`. This is a code change beyond scope of Task 15A.

---

## Items Requiring User Confirmation Before Replacement

### 1. `قسم النساء والأطفال.jpg` → `nursery`

**Issue:** The image filename means "Women & Children's Department" but the only matching department in `departments.ts` is `nursery` (حضانة المواليد — Newborn Nursery).

**User question:** Is this image intended for the nursery/حضانة المواليد department? Or is it for a different department (e.g., a Women's Ward) that should be added to departments.ts?

**Options:**
1. Use it for `nursery` — update `departments.ts` nursery entry with this image.
2. Add a new `womens-ward` department to `departments.ts` and use this image there.
3. Hold — do not use this image yet.

---

## Technical Notes for the Next Phase

When replacing images, the next phase should:

1. **Copy final images** from `public/assets-next/[category]/` to `public/assets/[category]/`
2. **Update data files** (`specialists.ts`, `clinics.ts`, `departments.ts`) to point to new paths
3. **Change imageStatus** from `weak` or `icon` to `ready` for replaced items
4. **Convert PNG to WebP** optionally for performance (use `sharp` or similar)
5. **Keep originals** in `public/assets-next/` as backup until verified in production
6. **Do NOT delete** files from `D:\hospital-authority-website-v2\_incoming\visual-upgrade-assets\`
