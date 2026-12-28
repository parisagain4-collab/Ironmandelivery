import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from './Logo'

export function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0e13] text-silver">
      <header className="border-b border-white/10 bg-[#0d1218]">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <Logo compact />
            <span className="hidden rounded-full border border-gold/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-gold sm:inline">
              Staff portal
            </span>
          </div>
          <Link to="/" className="text-sm font-semibold text-steel hover:text-gold">
            Return to site
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
