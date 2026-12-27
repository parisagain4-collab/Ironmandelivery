import type { ContactSettings, EmailLogEntry, Shipment } from '../types'
import { DEFAULT_CONTACT, SEED_SHIPMENTS } from './seed'

const SHIPMENTS_KEY = 'imd.shipments.v1'
const CONTACT_KEY = 'imd.contact.v1'
const EMAIL_KEY = 'imd.emailLog.v1'
const ADMIN_HASH_KEY = 'imd.adminHash.v1'
const ADMIN_SESSION_KEY = 'imd.adminSession.v1'

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadShipments(): Shipment[] {
  const stored = readJson<Shipment[] | null>(SHIPMENTS_KEY, null)
  if (!stored || stored.length === 0) {
    writeJson(SHIPMENTS_KEY, SEED_SHIPMENTS)
    return SEED_SHIPMENTS
  }
  const codes = new Set(stored.map((item) => item.code))
  const missing = SEED_SHIPMENTS.filter((item) => !codes.has(item.code))
  if (missing.length > 0) {
    const merged = [...stored, ...missing]
    writeJson(SHIPMENTS_KEY, merged)
    return merged
  }
  return stored
}

export function saveShipments(shipments: Shipment[]): void {
  writeJson(SHIPMENTS_KEY, shipments)
}

export function loadContact(): ContactSettings {
  return { ...DEFAULT_CONTACT, ...readJson<Partial<ContactSettings>>(CONTACT_KEY, {}) }
}

export function saveContact(contact: ContactSettings): void {
  writeJson(CONTACT_KEY, contact)
}

export function loadEmailLog(): EmailLogEntry[] {
  return readJson<EmailLogEntry[]>(EMAIL_KEY, [])
}

export function saveEmailLog(entries: EmailLogEntry[]): void {
  writeJson(EMAIL_KEY, entries)
}

export function loadAdminHash(): string | null {
  return localStorage.getItem(ADMIN_HASH_KEY)
}

export function saveAdminHash(hash: string): void {
  localStorage.setItem(ADMIN_HASH_KEY, hash)
}

export function isAdminSessionOpen(): boolean {
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1'
}

export function setAdminSession(open: boolean): void {
  if (open) sessionStorage.setItem(ADMIN_SESSION_KEY, '1')
  else sessionStorage.removeItem(ADMIN_SESSION_KEY)
}

export function cacheSharedShipment(shipment: Shipment): Shipment[] {
  const current = loadShipments()
  const existing = current.find((item) => item.code === shipment.code)
  if (existing && new Date(existing.updatedAt).getTime() > new Date(shipment.updatedAt).getTime()) {
    return current
  }
  const next = existing
    ? current.map((item) => (item.code === shipment.code ? shipment : item))
    : [shipment, ...current]
  saveShipments(next)
  return next
}
