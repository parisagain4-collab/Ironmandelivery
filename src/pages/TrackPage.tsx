import { Link, useParams } from 'react-router-dom'
import { ShipmentDashboard } from '../components/ShipmentDashboard'
import { TrackingLookup } from '../components/TrackingLookup'

export function TrackPage() {
  const { code } = useParams()

  if (!code) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-gold">Live tracking</p>
        <h1 className="mt-3 font-display text-4xl text-white">Follow a shipment in real time</h1>
        <p className="mt-3 text-steel">
          Enter the tracking code from your confirmation email to open the live route, care notes, and checkpoint
          history.
        </p>
        <div className="metal-panel mt-8 rounded-3xl p-5">
          <TrackingLookup showSamples />
        </div>
        <p className="mt-6 text-sm text-steel">
          Need a new booking?{' '}
          <Link to="/contact" className="font-semibold text-gold hover:underline">
            Request a quote
          </Link>
          .
        </p>
      </div>
    )
  }

  return <ShipmentDashboard code={code} />
}
