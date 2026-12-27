import { formatDateTime } from '../lib/format'
import type { Shipment } from '../types'

export function PauseBanner({ shipment }: { shipment: Shipment }) {
  if (!shipment.pause?.isPaused) return null
  return (
    <div className="pause-banner fade-up rounded-3xl border border-amber/40 bg-amber/15 px-4 py-4 text-amber sm:px-5">
      <div className="font-display text-sm font-semibold tracking-[0.18em]">PAUSED / STOP</div>
      <p className="mt-1 text-base text-[#ffe7b0]">
        The delivery van is stopped at {shipment.currentLocation}. Reason: {shipment.pause.reason}. Expected
        resume: {formatDateTime(shipment.pause.expectedResumeAt)}.
      </p>
    </div>
  )
}
