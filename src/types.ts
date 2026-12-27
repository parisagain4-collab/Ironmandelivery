export type ShipmentType = 'pet' | 'package'

export type ShipmentStage =
  | 'info_received'
  | 'picked_up'
  | 'in_transit'
  | 'paused'
  | 'out_for_delivery'
  | 'delivered'

export interface Waypoint {
  id: string
  name: string
  progress: number
}

export interface Checkpoint {
  id: string
  timestamp: string
  title: string
  description: string
  location: string
  stage: ShipmentStage
}

export interface PetDetails {
  name: string
  species: string
  breed: string
  crateTempF: number
  lastHydration: string
  lastWalk: string
  lastFeeding: string
  handlerNotes: string
}

export interface PackageDetails {
  weightLbs: number
  contents: string
  dimensions: string
  serviceLevel: string
}

export interface PauseInfo {
  isPaused: boolean
  reason: string
  expectedResumeAt: string
  pausedAt: string
}

export interface Shipment {
  code: string
  type: ShipmentType
  clientName: string
  clientEmail: string
  origin: string
  destination: string
  waypoints: Waypoint[]
  progress: number
  currentLocation: string
  stage: ShipmentStage
  eta: string
  pause: PauseInfo | null
  pet?: PetDetails
  package?: PackageDetails
  checkpoints: Checkpoint[]
  createdAt: string
  updatedAt: string
}

export interface ContactSettings {
  email: string
  phone: string
  address: string
  hours: string
}

export interface EmailLogEntry {
  id: string
  shipmentCode: string
  to: string
  subject: string
  body: string
  shareUrl: string
  sentAt: string
  method: 'formsubmit' | 'mailto' | 'preview'
  status: 'sent' | 'opened' | 'failed' | 'preview'
}

export const STAGES: { id: ShipmentStage; label: string }[] = [
  { id: 'info_received', label: 'Info Received' },
  { id: 'picked_up', label: 'Picked Up' },
  { id: 'in_transit', label: 'In Transit' },
  { id: 'paused', label: 'Paused / Rest Stop' },
  { id: 'out_for_delivery', label: 'Out for Delivery' },
  { id: 'delivered', label: 'Delivered' },
]

export const PAUSE_REASONS = [
  'Pet Hydration & Walk Break',
  'Driver Rest Stop',
  'Weather / Road Delay',
  'Fuel & Vehicle Check',
  'Customs / Inspection Hold',
] as const

export const COMPANY_EMAIL = 'ironmandeliverytm@gmail.com'
export const COMPANY_NAME = 'Iron Man Delivery'
