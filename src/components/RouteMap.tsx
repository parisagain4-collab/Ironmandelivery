import { useEffect, useMemo, useRef, useState } from 'react'
import type { Shipment } from '../types'

const PATH_D = 'M 48 168 C 140 48, 230 210, 340 96 S 530 188, 652 78'

interface Point {
  x: number
  y: number
}

export function RouteMap({ shipment }: { shipment: Shipment }) {
  const pathRef = useRef<SVGPathElement>(null)
  const [van, setVan] = useState<Point>({ x: 48, y: 168 })
  const [markerPoints, setMarkerPoints] = useState<Record<string, Point>>({})
  const paused = Boolean(shipment.pause?.isPaused)
  const moving = !paused && shipment.stage !== 'delivered' && shipment.progress < 100
  const markers = useMemo(() => shipment.waypoints, [shipment.waypoints])

  useEffect(() => {
    const path = pathRef.current
    if (!path) return
    const length = path.getTotalLength()
    const point = path.getPointAtLength((shipment.progress / 100) * length)
    setVan({ x: point.x, y: point.y })
    const next: Record<string, Point> = {}
    markers.forEach((waypoint) => {
      const marker = path.getPointAtLength((waypoint.progress / 100) * length)
      next[waypoint.id] = { x: marker.x, y: marker.y }
    })
    setMarkerPoints(next)
  }, [shipment.progress, shipment.code, markers])

  return (
    <div className="metal-panel overflow-hidden rounded-3xl p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-lg text-white">Live route map</h3>
          <p className="text-sm text-steel">
            {shipment.origin} → {shipment.destination}
          </p>
        </div>
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${
            paused ? 'bg-amber/20 text-amber' : moving ? 'bg-emerald/15 text-emerald' : 'bg-white/10 text-silver'
          }`}
        >
          <span className="relative flex h-2.5 w-2.5">
            {moving && <span className="beacon-ring absolute inline-flex h-full w-full rounded-full bg-emerald" />}
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${paused ? 'bg-amber' : 'bg-emerald'}`} />
          </span>
          {paused ? 'PAUSED / STOPPED' : moving ? 'LIVE · MOVING' : shipment.stage === 'delivered' ? 'DELIVERED' : 'HOLDING'}
        </div>
      </div>
      <svg viewBox="0 0 700 240" className="h-auto w-full" role="img" aria-label="Animated shipment route">
        <defs>
          <linearGradient id="routeStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2f9e7b" />
            <stop offset="100%" stopColor="#c6a15b" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="700" height="240" rx="24" fill="#0d131a" />
        {[40, 90, 140, 190].map((y) => (
          <line key={y} x1="20" y1={y} x2="680" y2={y} stroke="rgba(255,255,255,0.04)" />
        ))}
        <path d={PATH_D} fill="none" stroke="rgba(215,222,230,0.16)" strokeWidth="10" strokeLinecap="round" />
        <path
          ref={pathRef}
          d={PATH_D}
          fill="none"
          stroke="url(#routeStroke)"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {markers.map((waypoint) => {
          const point = markerPoints[waypoint.id] ?? { x: 48, y: 168 }
          return (
            <g key={waypoint.id}>
              <circle cx={point.x} cy={point.y} r="6" fill="#10151c" stroke="#d7dee6" strokeWidth="2" />
              <text x={point.x} y={point.y + 22} textAnchor="middle" fill="#d7dee6" fontSize="11">
                {waypoint.name.split(',')[0]}
              </text>
            </g>
          )
        })}
        <g transform={`translate(${van.x} ${van.y})`}>
          {moving && <circle r="16" fill="none" stroke="#2f9e7b" className="beacon-ring" />}
          {paused && <circle r="16" fill="none" stroke="#d4922a" className="beacon-ring" />}
          <g className={moving ? 'van-bob' : ''}>
            <rect x="-16" y="-10" width="28" height="16" rx="4" fill={paused ? '#d4922a' : '#2f9e7b'} />
            <rect x="8" y="-6" width="10" height="12" rx="2" fill="#e8eef4" />
            <circle cx="-8" cy="8" r="3.2" fill="#10151c" />
            <circle cx="8" cy="8" r="3.2" fill="#10151c" />
          </g>
        </g>
      </svg>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-steel">
        <span>Current location: {shipment.currentLocation}</span>
        <span className="font-semibold text-white">{shipment.progress}% complete</span>
      </div>
    </div>
  )
}
