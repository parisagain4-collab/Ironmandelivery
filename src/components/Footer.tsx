import { Link } from 'react-router-dom'
import { COMPANY_EMAIL } from '../types'
import { ContactDetails } from './ContactDetails'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10 bg-[#0a0e13] pb-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm leading-6 text-steel">
            Climate-safe pet relocation and tracked package delivery, with live checkpoints from pickup through
            handover.
          </p>
        </div>
        <div>
          <div className="font-display text-lg text-gold">Contact</div>
          <div className="mt-3">
            <ContactDetails />
          </div>
        </div>
        <div>
          <div className="font-display text-lg text-white">Explore</div>
          <div className="mt-3 flex flex-col gap-2 text-sm text-steel">
            <Link to="/services" className="hover:text-gold">
              Services
            </Link>
            <Link to="/track" className="hover:text-gold">
              Track a shipment
            </Link>
            <Link to="/how-it-works" className="hover:text-gold">
              How it works
            </Link>
            <Link to="/about" className="hover:text-gold">
              About & reviews
            </Link>
            <Link to="/contact" className="hover:text-gold">
              Request a quote
            </Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-steel">
        © 2026 Iron Man Delivery · {COMPANY_EMAIL}
      </div>
    </footer>
  )
}
