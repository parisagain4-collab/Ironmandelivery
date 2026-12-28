import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { formatDateTime, stageLabel } from '../lib/format'
import { CheckpointTimeline } from './CheckpointTimeline'
import { MilestoneBar } from './MilestoneBar'
import { PauseBanner } from './PauseBanner'
import { RouteMap } from './RouteMap'
import { ShipmentDetails } from './ShipmentDetails'
import { TrackingLookup } from './TrackingLookup'

export function ShipmentDashboard({ code }: { code: string }) {
  const { getShipment, setActiveCode } = useApp()
  const shipment = getShipment(code)

  useEffect(() => {
    setActiveCode(code.toUpperCase())
    return () => setActiveCode(null)
  }, [code, setActiveCode])

  if (!shipment) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12">
        <div className="metal-panel rounded-3xl p-6">
          <h1 className="font-display text-2xl text-white">Tracking code not found</h1>
          <p className="mt-2 text-steel">
            No live record is stored for {code.toUpperCase()} on this device. Check the code, open the shareable
            tracking link from dispatch, or email ironmandeliverytm@gmail.com.
          </p>
          <div className="mt-5">
            <TrackingLookup />
          </div>
          <Link to="/track" className="mt-4 inline-flex text-sm font-semibold text-gold hover:underline">
            Back to tracking
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-8">
      <TrackingLookup initialCode={shipment.code} />
      <PauseBanner shipment={shipment} />
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-steel">Live shipment</p>
          <h1 className="font-display text-3xl text-white">{shipment.code}</h1>
        </div>
        <div className="rounded-2xl bg-white/5 px-4 py-2 text-sm">
          <span className="text-steel">Stage · </span>
          <span className="font-semibold text-emerald">{stageLabel(shipment.stage)}</span>
          <span className="mx-2 text-steel">ETA</span>
          <span className="text-white">{formatDateTime(shipment.eta)}</span>
        </div>
      </div>
      <ShipmentDetails shipment={shipment} />
      <RouteMap shipment={shipment} />
      <section className="metal-panel rounded-3xl p-5">
        <h3 className="mb-4 font-display text-lg text-white">Milestone progress</h3>
        <MilestoneBar shipment={shipment} />
      </section>
      <section className="metal-panel rounded-3xl p-5">
        <h3 className="mb-4 font-display text-lg text-white">Checkpoint history</h3>
        <CheckpointTimeline shipment={shipment} />
      </section>
    </div>
  )
}
