interface LogoProps {
  className?: string
  markOnly?: boolean
}

export function Logo({ className = '', markOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 64 64" className="h-11 w-11 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="imd-metal" x1="8" y1="4" x2="56" y2="60" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e8eef4" />
            <stop offset="0.45" stopColor="#8b97a6" />
            <stop offset="1" stopColor="#2a3340" />
          </linearGradient>
          <linearGradient id="imd-crest" x1="20" y1="18" x2="46" y2="48" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2ee6d6" />
            <stop offset="1" stopColor="#e0b14a" />
          </linearGradient>
        </defs>
        <path
          d="M32 4 54 14v18c0 14-9.4 24.4-22 28C19.4 56.4 10 46 10 32V14L32 4Z"
          fill="url(#imd-metal)"
          stroke="#2ee6d6"
          strokeWidth="1.6"
        />
        <circle cx="24" cy="25.5" r="3.1" fill="url(#imd-crest)" />
        <circle cx="32" cy="22" r="3.3" fill="url(#imd-crest)" />
        <circle cx="40" cy="25.5" r="3.1" fill="url(#imd-crest)" />
        <ellipse cx="32" cy="35.2" rx="8.4" ry="6.8" fill="url(#imd-crest)" />
        <rect x="21.5" y="42" width="21" height="7.5" rx="2" fill="#10151c" opacity="0.5" />
        <path d="M25 45.6h14" stroke="#e0b14a" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
      {!markOnly && (
        <div className="leading-tight">
          <div className="font-display text-base font-semibold tracking-wide text-titanium sm:text-lg">
            Iron Man Delivery
          </div>
          <div className="text-xs text-steel">Pet & package live tracking</div>
        </div>
      )}
    </div>
  )
}
