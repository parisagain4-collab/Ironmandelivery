import type { ContactSettings, EmailLogEntry, Shipment } from '../types'
import { COMPANY_EMAIL, COMPANY_NAME } from '../types'
import { formatDateTime, stageLabel, typeLabel } from './format'
import { buildShareUrl } from './share'

export function buildUpdateEmail(shipment: Shipment, contact: ContactSettings): {
  subject: string
  body: string
  shareUrl: string
} {
  const shareUrl = buildShareUrl(shipment)
  const paused = shipment.pause?.isPaused
  const lines = [
    `Hello ${shipment.clientName},`,
    '',
    `${COMPANY_NAME} has a live update for ${typeLabel(shipment.type).toLowerCase()} ${shipment.code}.`,
    '',
    `Status: ${stageLabel(shipment.stage)}`,
    `Current location: ${shipment.currentLocation}`,
    `Route progress: ${shipment.progress}%`,
    `ETA: ${formatDateTime(shipment.eta)}`,
  ]

  if (paused && shipment.pause) {
    lines.push(`Van status: PAUSED / STOPPED`)
    lines.push(`Pause reason: ${shipment.pause.reason}`)
    lines.push(`Expected resume: ${formatDateTime(shipment.pause.expectedResumeAt)}`)
  } else if (shipment.stage !== 'delivered') {
    lines.push('Van status: Moving')
  }

  if (shipment.pet) {
    lines.push('')
    lines.push(`Pet: ${shipment.pet.name} (${shipment.pet.breed})`)
    lines.push(`Cabin temperature: ${shipment.pet.crateTempF}°F`)
    lines.push(`Last hydration: ${formatDateTime(shipment.pet.lastHydration)}`)
    lines.push(`Last walk: ${formatDateTime(shipment.pet.lastWalk)}`)
    lines.push(`Handler note: ${shipment.pet.handlerNotes}`)
  }

  if (shipment.package) {
    lines.push('')
    lines.push(`Package: ${shipment.package.contents}`)
    lines.push(`Weight: ${shipment.package.weightLbs} lb`)
  }

  lines.push('')
  lines.push('Open your live tracker on any phone or computer:')
  lines.push(shareUrl)
  lines.push('')
  lines.push(`Questions? Email ${contact.email || COMPANY_EMAIL}.`)
  lines.push('')
  lines.push(`— ${COMPANY_NAME} Dispatch`)

  return {
    subject: `${COMPANY_NAME} update · ${shipment.code} · ${stageLabel(shipment.stage)}`,
    body: lines.join('\n'),
    shareUrl,
  }
}

export function mailtoHref(shipment: Shipment, subject: string, body: string): string {
  const params = new URLSearchParams({
    subject,
    body,
    cc: COMPANY_EMAIL,
  })
  return `mailto:${shipment.clientEmail}?${params.toString()}`
}

export async function sendFormSubmit(
  shipment: Shipment,
  subject: string,
  body: string,
): Promise<boolean> {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${COMPANY_EMAIL}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: `${COMPANY_NAME} Dispatch`,
        email: shipment.clientEmail,
        _subject: subject,
        message: body,
        tracking_code: shipment.code,
        client_name: shipment.clientName,
        client_email: shipment.clientEmail,
        current_location: shipment.currentLocation,
        share_link: buildShareUrl(shipment),
      }),
    })
    return response.ok
  } catch {
    return false
  }
}

export function createEmailLogEntry(
  shipment: Shipment,
  subject: string,
  body: string,
  shareUrl: string,
  method: EmailLogEntry['method'],
  status: EmailLogEntry['status'],
): EmailLogEntry {
  return {
    id: `em-${Date.now().toString(36)}`,
    shipmentCode: shipment.code,
    to: shipment.clientEmail,
    subject,
    body,
    shareUrl,
    sentAt: new Date().toISOString(),
    method,
    status,
  }
}
