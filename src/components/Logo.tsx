interface LogoProps {
  className?: string
  markOnly?: boolean
  compact?: boolean
}

export function Logo({ className = '', markOnly = false, compact = false }: LogoProps) {
  return (
    <div className={`flex min-w-0 items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" className={`${compact ? 'h-9 w-9' : 'h-10 w-10'} shrink-0`} aria-hidden="true">
        <defs>
          <linearGradient id="imd-metal" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e8eef4" />
            <stop offset="0.45" stopColor="#8b97a6" />
            <stop offset="1" stopColor="#2a3340" />
          </linearGradient>
          <linearGradient id="imd-crest" x1="20" y1="18" x2="46" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2f9e7b" />
            <stop offset="1" stopColor="#c6a15b" />
          </linearGradient>
        </defs>
        <path
          d="M32 4 54 14v18c0 14-9.4 24.4-22 28C19.4 56.4 10 46 10 32V14L32 4Z"
          fill="url(#imd-metal)"
          stroke="#c6a15b"
          strokeWidth="1.6"
        />
        <circle cx="24" cy="25.5" r="3.1" fill="url(#imd-crest)" />
        <circle cx="32" cy="22" r="3.3" fill="url(#imd-crest)" />
        <circle cx="40" cy="25.5" r="3.1" fill="url(#imd-crest)" />
        <ellipse cx="32" cy="35.2" rx="8.4" ry="6.8" fill="url(#imd-crest)" />
        <rect x="21.5" y="42" width="21" height="7.5" rx="2" fill="#10151c" opacity="0.5" />
        <path d="M25 45.6h14" stroke="#c6a15b" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {!markOnly && (
        <div className="min-w-0 leading-tight">
          <div className="whitespace-nowrap font-display text-[15px] font-semibold tracking-wide text-white sm:text-lg">
            Iron Man Delivery
          </div>
          <div className="hidden text-[11px] text-steel sm:block">Pet relocation & tracked delivery</div>
        </div>
      )}
    </div>
  )
}
