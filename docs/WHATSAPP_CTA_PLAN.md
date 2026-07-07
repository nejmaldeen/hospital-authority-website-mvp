# WhatsApp CTA Plan — Phase 16C

## WhatsApp Number

`967733607917` (international format, no leading +)

URL base: `https://wa.me/967733607917?text=<encoded message>`

---

## Files Created / Modified

| File | Change |
|------|--------|
| `src/data/whatsapp.ts` | NEW — exports `WHATSAPP_NUMBER` and `buildWhatsAppUrl()` |
| `src/components/ui/WhatsAppCTA.tsx` | NEW — reusable CTA component |
| `src/app/specialists/[slug]/page.tsx` | MODIFIED — added WhatsApp CTA |
| `src/app/clinics/[slug]/page.tsx` | MODIFIED — added WhatsApp CTA |
| `src/app/departments/[slug]/page.tsx` | MODIFIED — added WhatsApp CTA + emergency note |
| `src/app/media/[id]/page.tsx` | NOT MODIFIED — intentionally excluded |

---

## Message Templates

### Specialist — with specialty and related clinic
```
السلام عليكم، أريد الاستفسار عن موعد مع {specialist.name} في تخصص {specialist.specialty} ضمن {relatedClinic.name}. شكراً لكم.
```

### Specialist — with specialty, no clinic
```
السلام عليكم، أريد الاستفسار عن موعد مع {specialist.name} في تخصص {specialist.specialty}. شكراً لكم.
```

### Specialist — no specialty, no clinic
```
السلام عليكم، أريد الاستفسار عن موعد مع {specialist.name} في هيئة مستشفى مأرب العام. شكراً لكم.
```

### Clinic
```
السلام عليكم، أريد الاستفسار عن {clinic.name}. شكراً لكم.
```

### Department
```
السلام عليكم، أريد الاستفسار عن {dept.name}. شكراً لكم.
```

All messages are passed through `encodeURIComponent()` before being appended to the URL.

---

## Pages Intentionally Excluded

- `src/app/media/[id]/page.tsx` — News/media pages are informational only. WhatsApp inquiry is not appropriate for news items.
- Homepage preview cards — Homepage remains clean; CTA is inside detail pages only.

---

## Safety Notes

- This is NOT a booking system.
- No backend, database, Supabase, admin panel, appointment calendar, or API is involved.
- No doctor biographies, credentials, schedules, clinic hours, prices, or phone numbers were invented.
- No medical claims were added.
- All fallback messages are preserved.
- Emergency departments show an explicit note:
  > للحالات الطارئة، يُنصح بالتوجه مباشرة إلى قسم الطوارئ في المستشفى.
- The WhatsApp CTA on emergency pages is clearly a general inquiry link only.
- All links open in a new tab with `rel="noopener noreferrer"`.
- Arabic `aria-label` is present on all CTA anchors.
- Focus states are visible (`focus-visible:outline`).
