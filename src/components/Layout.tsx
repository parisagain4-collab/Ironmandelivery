import { Link, NavLink } from 'react-router-dom'
import type { ReactNode } from 'react'
import { useApp } from '../context/AppContext'
import { COMPANY_EMAIL } from '../types'
import { ChatWidget } from './ChatWidget'
import { Logo } from './Logo'

export function Layout({ children }: { children: ReactNode }) {
  const { contact } = useApp()
  const phone = contact.phone.trim() || 'Coming Soon — email ironmandeliverytm@gmail.com'
  const address = contact.address.trim() || 'Coming Soon — email ironmandeliverytm@gmail.com'

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#10151c]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="no-underline">
            <Logo />
          </Link>
          <nav className="flex items-center gap-2 text-sm font-semibold sm:gap-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 ${isActive ? 'bg-white/10 text-arc' : 'text-titanium hover:text-arc'}`
              }
            >
              Track
            </NavLink>
            <NavLink
              to="/"
              onClick={() => document.getElementById('journey')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden rounded-full px-3 py-1.5 text-titanium hover:text-arc sm:inline"
            >
              Journey
            </NavLink>
            <NavLink
              to="/"
              onClick={() => document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth' })}
              className="hidden rounded-full px-3 py-1.5 text-titanium hover:text-arc sm:inline"
            >
              FAQ
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 ${isActive ? 'bg-gold/20 text-gold' : 'text-gold hover:bg-gold/10'}`
              }
            >
              Dispatch
            </NavLink>
          </nav>
        </div>
      </header>
      <main>{children}</main>
      <footer className="mt-16 border-t border-white/10 bg-black/20">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-3">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-steel">
              Climate-safe pet relocation and tracked package delivery with live checkpoint updates.
            </p>
          </div>
          <div className="text-sm text-titanium">
            <div className="font-display text-gold">Contact</div>
            <p className="mt-2">
              Email:{' '}
              <a className="text-arc" href={`mailto:${COMPANY_EMAIL}`}>
                {COMPANY_EMAIL}
              </a>
            </p>
            <p>Phone: {phone}</p>
            <p>Office: {address}</p>
            <p>Hours: {contact.hours}</p>
          </div>
          <div className="text-sm text-steel">
            <div className="font-display text-titanium">Live tracking</div>
            <p className="mt-2">Use a code such as IMD-PET-8492. Shareable links work on any phone or computer.</p>
          </div>
        </div>
      </footer>
      <ChatWidget />
    </div>
  )
}
