import { STAGES, type Shipment, type ShipmentStage } from '../types'

function stageIndex(stage: ShipmentStage): number {
  return STAGES.findIndex((item) => item.id === stage)
}

export function MilestoneBar({ shipment }: { shipment: Shipment }) {
  const current = stageIndex(shipment.stage)
  const pausedPassed = shipment.checkpoints.some((item) => item.stage === 'paused')

  return (
    <ol className="grid gap-3 sm:grid-cols-6">
      {STAGES.map((stage, index) => {
        const isPauseStep = stage.id === 'paused'
        const complete =
          index < current ||
          shipment.stage === 'delivered' ||
          (isPauseStep && pausedPassed && shipment.stage !== 'paused')
        const active = index === current
        const skipped = isPauseStep && !pausedPassed && shipment.stage !== 'paused' && current > index
        return (
          <li
            key={stage.id}
            className={`rounded-2xl border px-3 py-3 ${
              active
                ? shipment.stage === 'paused'
                  ? 'border-amber/50 bg-amber/15'
                  : 'border-emerald/40 bg-emerald/10'
                : complete
                  ? 'border-white/10 bg-white/5'
                  : 'border-white/5 bg-black/10'
            }`}
          >
            <div className="text-[11px] uppercase tracking-wider text-steel">Step {index + 1}</div>
            <div className={`mt-1 text-sm font-semibold ${active ? 'text-white' : 'text-steel'}`}>
              {stage.label}
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className={`h-full ${
                  active && shipment.stage === 'paused'
                    ? 'bg-amber'
                    : complete || active
                      ? 'bg-emerald'
                      : 'bg-transparent'
                }`}
                style={{ width: complete || active ? '100%' : skipped ? '35%' : '0%' }}
              />
            </div>
          </li>
        )
      })}
    </ol>
  )
}
