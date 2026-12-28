import type { ContactSettings, Shipment } from '../types'
import { COMPANY_EMAIL, COMPANY_NAME } from '../types'
import { formatDateTime, stageLabel, typeLabel } from './format'
import { extractTrackingCode } from './share'

export interface ChatAnswer {
  text: string
  shipmentCode?: string
}

function contactFallback(contact: ContactSettings): string {
  const phone = contact.phone.trim()
    ? ` Phone on file: ${contact.phone}.`
    : ' Phone and office address are coming soon.'
  return `If you need a detail that is not on the live record, email ${contact.email || COMPANY_EMAIL}.${phone}`
}

function describePause(shipment: Shipment): string {
  if (shipment.pause?.isPaused) {
    return `The van is paused / stopped. Reason: ${shipment.pause.reason}. Expected resume: ${formatDateTime(shipment.pause.expectedResumeAt)}.`
  }
  if (shipment.stage === 'delivered') {
    return 'The van is no longer moving because this shipment is delivered.'
  }
  return 'The van is currently moving. There is no active pause on this record.'
}

function describePet(shipment: Shipment, contact: ContactSettings): string {
  if (!shipment.pet) {
    return `This tracking code is a package delivery, so there is no pet-care telemetry on the record. ${contactFallback(contact)}`
  }
  const pet = shipment.pet
  return [
    `${pet.name} is a ${pet.breed} (${pet.species}) traveling on ${shipment.code}.`,
    `Cabin / crate temperature: ${pet.crateTempF}°F.`,
    `Last hydration check-in: ${formatDateTime(pet.lastHydration)}.`,
    `Last walk check-in: ${formatDateTime(pet.lastWalk)}.`,
    `Last feeding: ${formatDateTime(pet.lastFeeding)}.`,
    `Handler note: ${pet.handlerNotes}`,
  ].join(' ')
}

function describeHistory(shipment: Shipment): string {
  const lines = shipment.checkpoints
    .slice()
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
    .map(
      (checkpoint) =>
        `• ${formatDateTime(checkpoint.timestamp)} — ${checkpoint.title} at ${checkpoint.location}: ${checkpoint.description}`,
    )
  return `Checkpoint history for ${shipment.code}:\n${lines.join('\n')}`
}

function describeStatus(shipment: Shipment): string {
  return [
    `${shipment.code} is a ${typeLabel(shipment.type)} for ${shipment.clientName}.`,
    `Stage: ${stageLabel(shipment.stage)}.`,
    `Current location: ${shipment.currentLocation}.`,
    `Route: ${shipment.origin} → ${shipment.destination}.`,
    `Progress: ${shipment.progress}%.`,
    `ETA: ${formatDateTime(shipment.eta)}.`,
    describePause(shipment),
  ].join(' ')
}

function policyAnswer(question: string, contact: ContactSettings): string | null {
  const q = question.toLowerCase()
  if (/(phone|call|number)/.test(q)) {
    return contact.phone.trim()
      ? `Dispatch phone: ${contact.phone}. You can also email ${contact.email || COMPANY_EMAIL}.`
      : `A public phone number is coming soon. Please email ${contact.email || COMPANY_EMAIL}.`
  }
  if (/(address|office|where are you located|headquarters)/.test(q)) {
    return contact.address.trim()
      ? `Office address: ${contact.address}. Hours: ${contact.hours}.`
      : `The physical office address is coming soon. Please email ${contact.email || COMPANY_EMAIL}. Hours: ${contact.hours}.`
  }
  if (/(email|contact|support)/.test(q)) {
    return `You can reach ${COMPANY_NAME} at ${contact.email || COMPANY_EMAIL}. ${contact.hours}.`
  }
  if (/(climate|temperature|kennel|crate|safety|ipata|policy|policies)/.test(q)) {
    return `${COMPANY_NAME} pet transports use climate-monitored cabins, scheduled hydration and walk breaks, and handler check-ins logged on the live tracker. Package shipments keep a checkpoint timeline from pickup through delivery. For a specific trip, share the tracking code so I can read that live record.`
  }
  if (/(hour|open|when can i)/.test(q) && !/(arrive|eta|delivery)/.test(q)) {
    return `Support hours: ${contact.hours}. Email ${contact.email || COMPANY_EMAIL} anytime.`
  }
  return null
}

export function answerTrackingQuestion(
  question: string,
  activeShipment: Shipment | null,
  shipments: Shipment[],
  contact: ContactSettings,
): ChatAnswer {
  const trimmed = question.trim()
  const mentioned = extractTrackingCode(trimmed)
  const shipment =
    (mentioned ? shipments.find((item) => item.code === mentioned) : null) ?? activeShipment

  if (mentioned && !shipments.find((item) => item.code === mentioned)) {
    return {
      text: `I could not find tracking code ${mentioned} in the live shipment store. Double-check the code, open the shareable tracking link from dispatch, or email ${contact.email || COMPANY_EMAIL}.`,
    }
  }

  const policy = policyAnswer(trimmed, contact)
  const q = trimmed.toLowerCase()
  const asksShipment =
    /(where|location|progress|percent|pause|paused|stop|stopped|resume|pet|dog|cat|hydrat|walk|temp|cabin|eta|arrive|when|history|checkpoint|status|moving|van|deliver)/.test(
      q,
    )

  if (!shipment) {
    if (policy && !asksShipment) return { text: policy }
    return {
      text: `I can look up a live Iron Man Delivery shipment as soon as I have a tracking code. Please share a code such as IMD-PET-8492, or open a tracking page first. ${contactFallback(contact)}`,
    }
  }

  if (/(why).*(pause|stop)|pause|paused|stopped|resume|why is the van/.test(q)) {
    return { text: `${describePause(shipment)} Current location: ${shipment.currentLocation}.`, shipmentCode: shipment.code }
  }
  if (/(pet|dog|cat|hydrat|walk|temp|cabin|comfort|feeding|handler)/.test(q)) {
    return { text: describePet(shipment, contact), shipmentCode: shipment.code }
  }
  if (/(history|checkpoint|timeline|what happened)/.test(q)) {
    return { text: describeHistory(shipment), shipmentCode: shipment.code }
  }
  if (/(eta|when will|arrive|arrival)/.test(q)) {
    return {
      text: `The live ETA for ${shipment.code} is ${formatDateTime(shipment.eta)}. Current stage: ${stageLabel(shipment.stage)}. ${describePause(shipment)}`,
      shipmentCode: shipment.code,
    }
  }
  if (/(progress|percent|how far)/.test(q)) {
    return {
      text: `${shipment.code} is ${shipment.progress}% of the way from ${shipment.origin} to ${shipment.destination}. Current location: ${shipment.currentLocation}.`,
      shipmentCode: shipment.code,
    }
  }
  if (/(where|location|right now|status|moving|van)/.test(q)) {
    return { text: describeStatus(shipment), shipmentCode: shipment.code }
  }
  if (policy) {
    return { text: `${policy} For ${shipment.code}: ${describeStatus(shipment)}`, shipmentCode: shipment.code }
  }

  return {
    text: `${describeStatus(shipment)} ${shipment.pet ? describePet(shipment, contact) : ''} I only report details stored on this live record. ${contactFallback(contact)}`.trim(),
    shipmentCode: shipment.code,
  }
}
