# DO NOT DO — Project Restrictions

This file documents hard restrictions for the entire project lifetime.  
Violating these rules would damage the credibility and trustworthiness of the hospital's website.

---

## Data Restrictions

| Restriction | Why |
|---|---|
| No invented phone numbers | Unverified numbers mislead patients in medical emergencies |
| No invented email addresses | Leads to failed patient communications |
| No invented statistics (patient count, years, etc.) | Fake precision destroys institutional credibility |
| No fake doctor names or invented specialist profiles | Medical professionals must be real verified staff |
| No fake clinic schedules or hours | Wrong hours cause patients to miss appointments |
| No placeholder "lorem ipsum" text in production | Looks unprofessional in a medical context |

## Technical Restrictions

| Restriction | Reason |
|---|---|
| No backend / server-side logic | Phase 01A–05A is a presentation site only |
| No database | No data storage needed at this stage |
| No Supabase or any BaaS | Out of scope for Phase 01A–05A |
| No appointment booking system | Requires verified backend integration, out of scope now |
| No patient login / authentication | Out of scope, requires security review |
| No admin panel | Out of scope |
| No contact forms with real email sending | Out of scope until backend is planned |

## Design Restrictions

| Restriction | Reason |
|---|---|
| No glitch effects, particle effects, cursor effects | Wrong for a medical institution |
| No GSAP, Framer Motion, or JS animation libraries | CSS-only motion is sufficient and faster |
| No dark experimental aesthetics | Calm, light, trustworthy is the design direction |
| No crowded homepage that shows all content | Homepage is an index, not a directory |
| No horizontal scroll hijack | Accessibility and usability harm |
| No AI-purple gradients or neon colors | Wrong aesthetic for a hospital |
| No three-equal-card feature rows | Generic AI design pattern — use thoughtful layout |
| Do not show all sections at once — paginate with inner pages | Keeps homepage focused and not overwhelming |

## Content Restrictions

| Restriction | Reason |
|---|---|
| No testimonials without verified consent | Legal and ethical risk |
| No patient photos without verified consent | Privacy violation |
| No claims about treatment outcomes | Medical/legal liability |
| No pricing information | Not applicable for a public hospital at this stage |
| No political content | Inappropriate for a medical institution |

---

## When in Doubt

If unsure whether a piece of content or feature is appropriate, default to **less is more**.  
A clean, honest, minimal page is better than a full but inaccurate one.
