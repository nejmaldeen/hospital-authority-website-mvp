import { specialists, type Specialist } from './specialists'
import { clinics, type Clinic } from './clinics'
import { departments, type Department } from './departments'
import { mediaItems, type MediaItem } from './media'

export function getSpecialistBySlug(slug: string): Specialist | undefined {
  return specialists.find((s) => s.slug === slug)
}

export function getClinicBySlug(slug: string): Clinic | undefined {
  return clinics.find((c) => c.slug === slug)
}

export function getDepartmentBySlug(slug: string): Department | undefined {
  return departments.find((d) => d.slug === slug)
}

export function getMediaItemById(id: string): MediaItem | undefined {
  return mediaItems.find((m) => m.id === id)
}

export function getRelatedClinic(specialty: string | null): Clinic | null {
  if (!specialty) return null
  return (
    clinics.find(
      (c) =>
        c.name === specialty ||
        c.name.includes(specialty) ||
        specialty.includes(c.name)
    ) ?? null
  )
}

export function getRelatedSpecialists(clinicName: string): Specialist[] {
  return specialists.filter(
    (s) =>
      s.specialty !== null &&
      (s.specialty === clinicName ||
        clinicName.includes(s.specialty) ||
        s.specialty.includes(clinicName))
  )
}
