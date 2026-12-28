import { formatDateTime } from '../lib/format'
import type { Shipment } from '../types'

export function CheckpointTimeline({ shipment }: { shipment: Shipment }) {
  const items = shipment.checkpoints
    .slice()
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

  return (
    <ol className="space-y-4">
      {items.map((checkpoint, index) => (
        <li key={checkpoint.id} className="relative pl-6">
          <span
            className={`absolute left-0 top-1.5 h-3 w-3 rounded-full ${
              checkpoint.stage === 'paused' ? 'bg-amber' : index === 0 ? 'bg-emerald' : 'bg-steel'
            }`}
          />
          {index < items.length - 1 && (
            <span className="absolute left-[5px] top-5 h-[calc(100%+8px)] w-px bg-white/10" />
          )}
          <div className="text-xs text-steel">{formatDateTime(checkpoint.timestamp)}</div>
          <div className="font-display text-sm font-semibold text-white">{checkpoint.title}</div>
          <div className="text-sm text-steel">{checkpoint.location}</div>
          <p className="mt-1 text-sm text-silver/90">{checkpoint.description}</p>
        </li>
      ))}
    </ol>
  )
}
