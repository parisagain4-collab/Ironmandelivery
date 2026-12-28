import { formatDateTime, typeLabel } from '../lib/format'
import type { Shipment } from '../types'

export function ShipmentDetails({ shipment }: { shipment: Shipment }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="metal-panel rounded-3xl p-5">
        <div className="text-xs uppercase tracking-[0.18em] text-steel">{typeLabel(shipment.type)}</div>
        <h2 className="mt-1 font-display text-2xl text-white">{shipment.code}</h2>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-steel">Client</dt>
            <dd className="font-semibold text-white">{shipment.clientName}</dd>
          </div>
          <div>
            <dt className="text-steel">ETA</dt>
            <dd className="font-semibold text-white">{formatDateTime(shipment.eta)}</dd>
          </div>
          <div>
            <dt className="text-steel">Origin</dt>
            <dd className="text-white">{shipment.origin}</dd>
          </div>
          <div>
            <dt className="text-steel">Destination</dt>
            <dd className="text-white">{shipment.destination}</dd>
          </div>
        </dl>
      </section>
      {shipment.pet && (
        <section className="metal-panel rounded-3xl p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg text-white">Pet care telemetry</h3>
            <span className="rounded-full bg-emerald/15 px-3 py-1 text-xs font-bold text-emerald">
              Cabin {shipment.pet.crateTempF}°F
            </span>
          </div>
          <p className="mt-2 text-white">
            {shipment.pet.name} · {shipment.pet.breed} · {shipment.pet.species}
          </p>
          <ul className="mt-3 space-y-1 text-sm text-steel">
            <li>Last hydration: {formatDateTime(shipment.pet.lastHydration)}</li>
            <li>Last walk: {formatDateTime(shipment.pet.lastWalk)}</li>
            <li>Last feeding: {formatDateTime(shipment.pet.lastFeeding)}</li>
          </ul>
          <p className="mt-3 rounded-2xl bg-white/5 p-3 text-sm text-white">{shipment.pet.handlerNotes}</p>
        </section>
      )}
      {shipment.package && (
        <section className="metal-panel rounded-3xl p-5">
          <h3 className="font-display text-lg text-white">Package details</h3>
          <ul className="mt-3 space-y-1 text-sm text-steel">
            <li>Contents: {shipment.package.contents}</li>
            <li>Weight: {shipment.package.weightLbs} lb</li>
            <li>Dimensions: {shipment.package.dimensions}</li>
            <li>Service: {shipment.package.serviceLevel}</li>
          </ul>
        </section>
      )}
    </div>
  )
}
