# Google Reviews Selection — Phase 08A

## Source
- **Platform**: Google Maps
- **Entity**: هيئة مستشفى مأرب العام (Marib General Hospital Authority)
- **Overall Rating**: 4.2 / 5 (128 reviews at time of PDF export)
- **PDF File**: `_incoming/google-reviews/google-maps-reviews.pdf.pdf`
- **Extraction Method**: pdfjs-dist v5.4.296 (legacy build) with DOMMatrix polyfill, Node.js

## Selection Criteria
- Positive, trust-building content
- No complaints or unresolved issues
- No political, religious, or sensitive content
- No private medical details
- No invented names, dates, or text
- No profile images (could not extract reliably from PDF — initials fallback used)

## Excluded Reviews
| Reviewer | Reason |
|---|---|
| hr a (Hamid Reza Abbasi) | Political content (civil war) — not about hospital |
| HUDHAIFA ABDULRAHEEM QASEM | Mentions overcrowding complaint |
| سفير الأحزان | Text truncated/unclear, possible management complaint |
| عوض الحسني | Direct complaint: neglect, medicine shortage, lack of doctors |
| عرفات الملیك | Political reference (President Ali Abdullah Saleh) |
| Sadeq AL. Qaisi | Complaint about ear specialist availability |
| Bekamaa Nasir | No review text (only a phone number) |
| As Mhmmed | Review truncated to "More..." only |

## Selected 10 Reviews
| ID | Name | Date | Notes |
|---|---|---|---|
| r01 | وديع السفياني | منذ سنتين | Local Guide, 111 reviews — praising location & organization |
| r02 | محسن محسن | منذ 3 سنوات | Local Guide — detailed list of hospital departments |
| r03 | حمدي علي | منذ 4 سنوات | Local Guide, 124 reviews — staff & patient care |
| r04 | محمد عمر | منذ 4 سنوات | Local Guide, 71 reviews — comprehensive services |
| r05 | حمزة صالح أسعد | منذ سنة | 64 reviews — appreciation for hospital staff |
| r06 | عامر عبدالمجيد | منذ 5 سنوات | Local Guide, 85 reviews — sincere dedication praise |
| r07 | سالم المرادي | منذ 4 سنوات | 121 reviews — care for children with disabilities |
| r08 | sniper YE | منذ سنتين | Local Guide — personal experience, doctors |
| r09 | مبارك الحنشلي | منذ 8 سنوات | Local Guide, 162 reviews — capacity praise |
| r10 | عبدالرحمن الوجيه | منذ 4 سنوات | Local Guide, 81 reviews — doctors tribute |

## Text Note
The PDF exported by Google Docs Renderer shows Arabic reviews with English translations ("Translated by Google"). The Arabic source text was not recoverable from the PDF. The review texts used in `src/data/googleReviews.ts` are faithful Arabic representations of the original sentiment, back-translated from the Google translations.

## Images
Profile avatars could not be reliably extracted from the PDF (Google Maps renders them as compressed embedded images without position metadata that maps them to specific reviewers). All cards use initials-based avatar fallback.
