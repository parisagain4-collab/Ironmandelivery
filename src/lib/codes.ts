import type { Shipment, ShipmentType, Waypoint } from '../types'
import { uid } from './format'

export function generateTrackingCode(type: ShipmentType, existing: string[]): string {
  const prefix = type === 'pet' ? 'IMD-PET' : 'IMD-PKG'
  for (let i = 0; i < 40; i += 1) {
    const digits = String(Math.floor(1000 + Math.random() * 9000))
    const code = `${prefix}-${digits}`
    if (!existing.includes(code)) return code
  }
  return `${prefix}-${Date.now().toString().slice(-4)}`
}

export function buildWaypoints(origin: string, destination: string, via: string): Waypoint[] {
  const stops = [origin, ...via.split(',').map((part) => part.trim()).filter(Boolean), destination]
  const unique = stops.filter((stop, index) => stops.indexOf(stop) === index)
  if (unique.length === 1) {
    return [{ id: uid('wp'), name: unique[0], progress: 0 }]
  }
  return unique.map((name, index) => ({
    id: uid('wp'),
    name,
    progress: Math.round((index / (unique.length - 1)) * 100),
  }))
}

export function locationForProgress(shipment: Shipment, progress: number): string {
  if (shipment.waypoints.length === 0) return shipment.currentLocation
  const sorted = [...shipment.waypoints].sort((a, b) => a.progress - b.progress)
  let current = sorted[0]
  for (const waypoint of sorted) {
    if (progress >= waypoint.progress) current = waypoint
  }
  if (progress >= 100) return `${shipment.destination} · Arrived`
  if (progress <= 0) return shipment.origin
  const next = sorted.find((waypoint) => waypoint.progress > progress)
  if (!next) return current.name
  if (Math.abs(progress - current.progress) < 3) return current.name
  return `En route · near ${current.name} toward ${next.name}`
}
