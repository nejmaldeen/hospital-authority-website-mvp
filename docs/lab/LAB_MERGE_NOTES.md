# LAB Merge Notes
**Lab path:** `D:\hospital-authority-website-v2-lab-pages`  
**Target (original):** `D:\hospital-authority-website-v2`  
**Prepared:** 2026-06-24

---

## Files to Copy to Original Project

When ready to merge, copy ONLY these files from the lab to the original project. Do NOT copy anything else.

### New files (safe to copy as-is)

```
src/data/clinics.ts
src/data/departments.ts
src/components/ui/ClinicDirectoryCard.tsx
src/components/ui/DepartmentDirectoryCard.tsx
src/components/sections/ClinicsDirectorySection.tsx
src/components/sections/DepartmentsDirectorySection.tsx
src/app/clinics/page.tsx
src/app/departments/page.tsx
```

### Files NOT to copy

- `src/data/site.ts` — navigation already points to `/clinics` and `/departments` in the original; no changes needed.
- All other existing source files — unchanged.
- `docs/` — lab docs stay in lab.
- `package.json` — no dependency changes.
- `public/assets/` — already identical (robocopy'd from original).

---

## Dependency Changes

None. All new components use only:
- `next/image` (already installed)
- `next/link` (already installed)
- Standard TypeScript / React 19

No new npm packages required.

---

## Risks Before Merge

| Risk | Severity | Mitigation |
|---|---|---|
| `next/image` needs `remotePatterns` if images are from remote URLs | Low | All images are local `/assets/...` — no config change needed |
| Icon-type PNG assets (cardiology, neurology) may look odd at small sizes | Low | Tested with centered smaller render in ClinicDirectoryCard |
| `intensive-care.png` is 1.5MB — may be slow | Medium | Served via `next/image` which auto-optimizes; consider converting to WebP |
| Weak images (2/5) are shown with 80% opacity | Low | Acceptable for now; replace with better assets when available |
| Navigation in Header already wired — no changes needed | — | Confirmed: site.ts navItems already has `/clinics` and `/departments` |

---

## Visual Review Checklist

Before merging, verify these in the lab at `http://localhost:3001` (or `3000`):

### /clinics
- [ ] Page loads without hydration errors
- [ ] Breadcrumb shows: الرئيسية › العيادات الخارجية
- [ ] All 12 clinic cards visible
- [ ] No broken images (missing images show SVG fallback)
- [ ] Icon-type cards (cardiology, neurology) look correct — smaller centered render
- [ ] Grid is 1 col at 375px, 2 col at 768px, 3 col at 1280px
- [ ] RTL text alignment is correct (right-aligned)
- [ ] No horizontal overflow at any breakpoint
- [ ] Header is sticky and functional (mobile hamburger works)

### /departments
- [ ] Page loads without hydration errors
- [ ] Breadcrumb shows: الرئيسية › الأقسام الطبية
- [ ] All 8 department cards visible
- [ ] Emergency department card has red left-border accent (border-s-4)
- [ ] Missing images (nursery, surgical-operations) show SVG fallback
- [ ] Grid is 1 col at 375px, 2 col at 768px, 3 col at 1280px
- [ ] No horizontal overflow at any breakpoint

### Regression checks
- [ ] Homepage (/) still loads and looks correct
- [ ] Header navigation links to /clinics and /departments work
- [ ] No console errors
