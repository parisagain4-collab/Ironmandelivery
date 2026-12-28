import type { Shipment } from '../types'

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded = value.replace(/-/g, '+').replace(/_/g, '/')
  const pad = padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4))
  const binary = atob(padded + pad)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return bytes
}

export function encodeSnapshot(shipment: Shipment): string {
  const json = JSON.stringify(shipment)
  return bytesToBase64Url(new TextEncoder().encode(json))
}

export function decodeSnapshot(value: string): Shipment | null {
  try {
    const json = new TextDecoder().decode(base64UrlToBytes(value))
    const parsed = JSON.parse(json) as Shipment
    if (!parsed || typeof parsed.code !== 'string' || !Array.isArray(parsed.checkpoints)) {
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function readShareParam(): string | null {
  const search = new URLSearchParams(window.location.search)
  const fromSearch = search.get('s')
  if (fromSearch) return fromSearch

  const hash = window.location.hash
  const queryIndex = hash.indexOf('?')
  if (queryIndex >= 0) {
    const params = new URLSearchParams(hash.slice(queryIndex + 1))
    return params.get('s')
  }
  return null
}

export function buildShareUrl(shipment: Shipment): string {
  const base = `${window.location.origin}${import.meta.env.BASE_URL}`
  return `${base}#/track/${encodeURIComponent(shipment.code)}?s=${encodeSnapshot(shipment)}`
}

export function extractTrackingCode(text: string): string | null {
  const match = text.toUpperCase().match(/\bIMD-(?:PET|PKG)-\d{4}\b/)
  return match ? match[0] : null
}
