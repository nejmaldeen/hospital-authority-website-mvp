# Unmatched Images
**Task:** 15A — Asset Preparation for Visual Upgrade  
**Date:** 2026-06-25

---

## Result: No Unmatched Images

All 28 input images were matched with at least MEDIUM confidence to existing items in the data files.

No images were copied to `public/assets-next/unmatched/`.

---

## Near-Miss: One Image Needs Confirmation

One image received a **MEDIUM** confidence match and may need user input:

| Image | Location | Proposed Match | Confidence | Issue |
|-------|----------|---------------|-----------|-------|
| `قسم النساء والأطفال.jpg` | `departments-new/` | `nursery` (حضانة المواليد) | MEDIUM | Name mismatch: "Women & Children Ward" ≠ "Newborn Nursery". The image was placed in `departments/department-nursery-women-children.jpg` as the closest match, but the intent should be confirmed. |

### Suggested User Action for This Image

Please review `public/assets-next/departments/department-nursery-women-children.jpg` and confirm:

**Option A:** Use it for the `nursery` department (حضانة المواليد)  
→ No change needed to departments.ts structure

**Option B:** Use it for a new Women's Ward department  
→ A new entry would need to be added to `departments.ts`  
→ Suggested slug: `womens-ward` or `obstetrics-department`

**Option C:** Do not use this image yet  
→ The image will remain in `assets-next/departments/` but won't be wired in

---

## Specialists with No New Image (Not Unmatched — Just Missing Input)

These are specialists in the system that have NO new image in the input folder:

| Slug | Name | Why No Match |
|------|------|-------------|
| `mahyoub-almikhlafi` | مهيوب المخلافي | No image with this name was found in `specialists-new/`. Current image is missing entirely. |
| `nahed-ismail-zarzar` | ناهد اسماعيل زرزر | No image with this name was found in `specialists-new/`. Current image is missing entirely. |

**Suggested Action:** If images exist for these two specialists, add them to `specialists-new/` and re-run the preparation task.

---

## Clinics with No New Image (Not Unmatched — Just Missing Input)

| Slug | Name | Why No Match |
|------|------|-------------|
| `endoscopy` | عيادة مناظير الجهاز الهضمي | No matching image found in `clinics-new/` |
| `maxillofacial-surgery` | عيادة جراحة الوجه والفكين | No matching image found in `clinics-new/` |
| `urology` | عيادة المسالك البولية | No matching image found in `clinics-new/` |
| `ent` | عيادة الأنف والأذن والحنجرة | No matching image found in `clinics-new/` |
| `general-surgery` | عيادة الجراحة العامة | No matching image found in `clinics-new/` |
| `psychiatry` | عيادة الرعاية النفسية | No matching image found in `clinics-new/` |

---

## Departments with No New Image (Not Unmatched — Just Missing Input)

| Slug | Name | Why No Match |
|------|------|-------------|
| `medical-clinics` | الأقسام الطبية | No matching image found in `departments-new/` |
| `surgical-operations` | غرف العمليات | No matching image found in `departments-new/` |
