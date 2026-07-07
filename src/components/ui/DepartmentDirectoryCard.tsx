import Link from 'next/link'
import Image from 'next/image'
import type { Department } from '@/data/departments'

interface Props {
  department: Department
}

function DeptPlaceholderIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="text-[#0E9F8C]"
    >
      <rect x="6" y="10" width="36" height="30" rx="4" stroke="currentColor" strokeWidth="2" />
      <path d="M16 10V7a2 2 0 012-2h12a2 2 0 012 2v3" stroke="currentColor" strokeWidth="2" />
      <path d="M24 20v8M20 24h8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export default function DepartmentDirectoryCard({ department }: Props) {
  const showImage = department.image !== null && department.imageStatus !== 'missing'

  return (
    <Link
      href={`/departments/${department.slug}`}
      className={[
        'group flex flex-col rounded-2xl bg-white overflow-hidden',
        department.isEmergency
          ? 'border border-[rgba(200,50,64,0.2)] border-s-2 border-s-[#C83240] shadow-[0_2px_8px_rgba(200,50,64,0.06)] hover:shadow-[0_8px_24px_rgba(200,50,64,0.12)]'
          : 'border border-[rgba(0,0,0,0.05)] shadow-[0_2px_8px_rgba(0,122,90,0.05)] hover:shadow-[0_8px_24px_rgba(0,122,90,0.12)]',
        'hover:-translate-y-0.5 transition-[box-shadow,transform] duration-200 motion-reduce:transition-none',
      ].join(' ')}
    >
      {/* Image / fallback area */}
      <div className="relative h-44 w-full bg-[#edf7f4] shrink-0 flex items-center justify-center overflow-hidden">
        {showImage ? (
          <Image
            src={department.image!}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className={[
              'object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]',
              department.imageStatus === 'weak' ? 'opacity-80' : '',
            ].join(' ')}
          />
        ) : (
          <DeptPlaceholderIcon />
        )}

        {showImage && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, transparent 50%, rgba(23,50,77,0.18) 100%)',
            }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-5">
        <div className="flex items-center gap-2 mb-2">
          {department.isEmergency && (
            <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#C83240]" aria-hidden="true" />
          )}
          <h3 className="font-semibold text-[#17324D] text-base leading-snug">{department.name}</h3>
        </div>
        <p className="text-sm text-[#667085] leading-relaxed flex-1">{department.description}</p>
      </div>
    </Link>
  )
}
