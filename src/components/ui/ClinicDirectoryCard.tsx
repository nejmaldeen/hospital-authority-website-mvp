import Link from 'next/link'
import Image from 'next/image'
import type { Clinic } from '@/data/clinics'
import { buildRequestFormHref, getClinicDepartment } from '@/data/demoRequests'

interface Props {
  clinic: Clinic
}

function MedicalPlaceholderIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="text-[#0E9F8C]"
    >
      <rect x="4" y="12" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="2" />
      <path
        d="M24 20v12M18 26h12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path d="M16 12V9a2 2 0 012-2h12a2 2 0 012 2v3" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export default function ClinicDirectoryCard({ clinic }: Props) {
  const showImage = clinic.image !== null && clinic.imageStatus !== 'missing'
  const isIconAsset = clinic.imageStatus === 'icon'
  const requestFormHref = buildRequestFormHref({
    requestType: 'طلب موعد',
    department:  getClinicDepartment(clinic.name),
    note:        `أريد الاستفسار عن موعد في ${clinic.name}.`,
  })

  return (
    <article
      className={[
        'group relative flex flex-col rounded-2xl bg-white overflow-hidden',
        'border border-[rgba(0,0,0,0.05)]',
        'shadow-[0_2px_8px_rgba(0,122,90,0.05)]',
        'hover:shadow-[0_8px_24px_rgba(0,122,90,0.12)] hover:-translate-y-0.5',
        'transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Image / fallback area */}
      <div className="relative h-44 w-full bg-[#edf7f4] shrink-0 flex items-center justify-center overflow-hidden">
        {showImage && !isIconAsset ? (
          <Image
            src={clinic.image!}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className={[
              'object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]',
              clinic.imageStatus === 'weak' ? 'opacity-80' : '',
            ].join(' ')}
          />
        ) : showImage && isIconAsset ? (
          <div className="relative h-28 w-28">
            <Image src={clinic.image!} alt="" fill sizes="112px" className="object-contain" />
          </div>
        ) : (
          <MedicalPlaceholderIcon />
        )}

        {showImage && !isIconAsset && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent 50%, rgba(23,50,77,0.18) 100%)',
            }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Card body — name has stretched link covering the whole card */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="font-semibold text-[#17324D] text-base leading-snug mb-2">
          <Link
            href={`/clinics/${clinic.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {clinic.name}
          </Link>
        </h3>
        <p className="text-sm text-[#667085] leading-relaxed flex-1">{clinic.description}</p>
      </div>

      {/* CTA footer — sits above stretched link */}
      <div className="relative z-[1] border-t border-[rgba(0,0,0,0.06)] px-5 py-3">
        <Link
          href={requestFormHref}
          className="text-xs font-semibold text-[#007A5A] hover:text-[#005c42] transition-colors duration-150"
        >
          طلب موعد / استفسار
        </Link>
      </div>
    </article>
  )
}
