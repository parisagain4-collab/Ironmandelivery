import { useMemo, useState, type FormEvent, type ReactNode } from 'react'
import { useApp } from '../context/AppContext'
import { buildWaypoints, generateTrackingCode, locationForProgress } from '../lib/codes'
import {
  buildUpdateEmail,
  createEmailLogEntry,
  mailtoHref,
  sendFormSubmit,
} from '../lib/email'
import {
  clampProgress,
  formatDateTime,
  fromLocalInputValue,
  nowIso,
  stageLabel,
  toLocalInputValue,
  typeLabel,
  uid,
} from '../lib/format'
import { buildShareUrl } from '../lib/share'
import {
  COMPANY_EMAIL,
  PAUSE_REASONS,
  STAGES,
  type Shipment,
  type ShipmentStage,
  type ShipmentType,
} from '../types'

function emptyPet() {
  const stamp = nowIso()
  return {
    name: '',
    species: 'Dog',
    breed: '',
    crateTempF: 70,
    lastHydration: stamp,
    lastWalk: stamp,
    lastFeeding: stamp,
    handlerNotes: '',
  }
}

export function AdminPage() {
  const {
    adminHash,
    adminUnlocked,
    setupAdminPasscode,
    unlockAdmin,
    lockAdmin,
    shipments,
    upsertShipment,
    contact,
    updateContact,
    emailLog,
    addEmailLog,
    changeAdminPasscode,
  } = useApp()

  const [passcode, setPasscode] = useState('')
  const [confirm, setConfirm] = useState('')
  const [authError, setAuthError] = useState('')
  const [selectedCode, setSelectedCode] = useState(shipments[0]?.code ?? '')
  const selected = shipments.find((item) => item.code === selectedCode) ?? shipments[0]

  if (!adminHash) {
    return (
      <AuthCard
        title="Create your dispatch passcode"
        subtitle="First visit setup. Choose a passcode you can remember. It is stored only in this browser as a SHA-256 hash."
        error={authError}
        onSubmit={async (event) => {
          event.preventDefault()
          if (passcode.trim().length < 4) {
            setAuthError('Use at least 4 characters.')
            return
          }
          if (passcode !== confirm) {
            setAuthError('Passcodes do not match.')
            return
          }
          await setupAdminPasscode(passcode.trim())
        }}
      >
        <input
          type="password"
          value={passcode}
          onChange={(event) => setPasscode(event.target.value)}
          placeholder="New dispatch passcode"
          className="w-full rounded-2xl border border-white/10 bg-[#0d131a] px-4 py-3 text-titanium"
        />
        <input
          type="password"
          value={confirm}
          onChange={(event) => setConfirm(event.target.value)}
          placeholder="Confirm passcode"
          className="w-full rounded-2xl border border-white/10 bg-[#0d131a] px-4 py-3 text-titanium"
        />
      </AuthCard>
    )
  }

  if (!adminUnlocked) {
    return (
      <AuthCard
        title="Dispatch unlock"
        subtitle="Enter the passcode created on this browser. You can change it later in Settings."
        error={authError}
        onSubmit={async (event) => {
          event.preventDefault()
          const ok = await unlockAdmin(passcode)
          if (!ok) setAuthError('That passcode does not match.')
        }}
      >
        <input
          type="password"
          value={passcode}
          onChange={(event) => setPasscode(event.target.value)}
          placeholder="Dispatch passcode"
          className="w-full rounded-2xl border border-white/10 bg-[#0d131a] px-4 py-3 text-titanium"
        />
      </AuthCard>
    )
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Dispatch console</p>
          <h1 className="font-display text-3xl text-titanium">Iron Man Delivery admin</h1>
        </div>
        <button
          type="button"
          onClick={lockAdmin}
          className="rounded-full border border-white/10 px-4 py-2 text-sm text-steel"
        >
          Lock console
        </button>
      </div>

      <CreateShipmentForm
        existingCodes={shipments.map((item) => item.code)}
        onCreate={(shipment) => {
          upsertShipment(shipment)
          setSelectedCode(shipment.code)
        }}
      />

      <div className="grid min-w-0 gap-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="metal-panel min-w-0 rounded-3xl p-4">
          <h2 className="font-display text-lg text-titanium">Shipments</h2>
          <div className="mt-3 space-y-2">
            {shipments.map((shipment) => (
              <button
                key={shipment.code}
                type="button"
                onClick={() => setSelectedCode(shipment.code)}
                className={`w-full rounded-2xl px-3 py-2 text-left text-sm ${
                  selected?.code === shipment.code ? 'bg-arc/15 text-arc' : 'bg-white/5 text-titanium'
                }`}
              >
                <div className="font-semibold">{shipment.code}</div>
                <div className="text-xs text-steel">
                  {stageLabel(shipment.stage)} · {shipment.progress}%
                </div>
              </button>
            ))}
          </div>
        </aside>
        {selected && (
          <ShipmentEditor
            key={selected.code}
            shipment={selected}
            onSave={upsertShipment}
            onEmail={addEmailLog}
            contactEmail={contact.email}
          />
        )}
      </div>

      <section className="metal-panel rounded-3xl p-5">
        <h2 className="font-display text-xl text-titanium">Email update history</h2>
        {emailLog.length === 0 ? (
          <p className="mt-2 text-sm text-steel">No client updates have been prepared yet.</p>
        ) : (
          <div className="mt-4 space-y-3">
            {emailLog.map((entry) => (
              <article key={entry.id} className="rounded-2xl bg-white/5 p-4">
                <div className="flex flex-wrap justify-between gap-2 text-sm">
                  <strong className="text-titanium">{entry.subject}</strong>
                  <span className="text-steel">{formatDateTime(entry.sentAt)}</span>
                </div>
                <p className="text-xs text-steel">
                  To {entry.to} · {entry.method} · {entry.status}
                </p>
                <pre className="mt-2 max-w-full overflow-auto whitespace-pre-wrap break-all text-xs text-titanium/90">{entry.body}</pre>
              </article>
            ))}
          </div>
        )}
      </section>

      <SettingsPanel
        contact={contact}
        onSaveContact={updateContact}
        onChangePasscode={changeAdminPasscode}
      />
    </div>
  )
}

function AuthCard({
  title,
  subtitle,
  error,
  onSubmit,
  children,
}: {
  title: string
  subtitle: string
  error: string
  onSubmit: (event: FormEvent) => void
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-lg px-4 py-16">
      <form onSubmit={onSubmit} className="metal-panel space-y-4 rounded-3xl p-6">
        <h1 className="font-display text-2xl text-titanium">{title}</h1>
        <p className="text-sm text-steel">{subtitle}</p>
        {children}
        {error && <p className="text-sm text-amber">{error}</p>}
        <button type="submit" className="w-full rounded-2xl bg-gold px-4 py-3 font-semibold text-graphite">
          Continue
        </button>
      </form>
    </div>
  )
}

function CreateShipmentForm({
  existingCodes,
  onCreate,
}: {
  existingCodes: string[]
  onCreate: (shipment: Shipment) => void
}) {
  const [type, setType] = useState<ShipmentType>('pet')
  const [clientName, setClientName] = useState('')
  const [clientEmail, setClientEmail] = useState('')
  const [origin, setOrigin] = useState('')
  const [destination, setDestination] = useState('')
  const [via, setVia] = useState('')
  const [eta, setEta] = useState('')
  const [petName, setPetName] = useState('')
  const [breed, setBreed] = useState('')
  const [contents, setContents] = useState('')
  const [weight, setWeight] = useState('5')
  const [message, setMessage] = useState('')

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (!clientName || !clientEmail || !origin || !destination || !eta) {
      setMessage('Client, route, and ETA are required.')
      return
    }
    const code = generateTrackingCode(type, existingCodes)
    const createdAt = nowIso()
    const shipment: Shipment = {
      code,
      type,
      clientName,
      clientEmail,
      origin,
      destination,
      waypoints: buildWaypoints(origin, destination, via),
      progress: 0,
      currentLocation: origin,
      stage: 'info_received',
      eta: fromLocalInputValue(eta),
      pause: null,
      checkpoints: [
        {
          id: uid('cp'),
          timestamp: createdAt,
          title: 'Info Received',
          description: 'Shipment created in Dispatch Admin and tracking code issued.',
          location: origin,
          stage: 'info_received',
        },
      ],
      createdAt,
      updatedAt: createdAt,
      pet:
        type === 'pet'
          ? { ...emptyPet(), name: petName || 'Pet', breed: breed || 'Companion' }
          : undefined,
      package:
        type === 'package'
          ? {
              weightLbs: Number(weight) || 1,
              contents: contents || 'Package',
              dimensions: 'Pending measure',
              serviceLevel: 'Tracked Ground',
            }
          : undefined,
    }
    onCreate(shipment)
    setMessage(`Created ${code}`)
    setClientName('')
    setClientEmail('')
  }

  return (
    <form onSubmit={onSubmit} className="metal-panel grid min-w-0 gap-3 overflow-hidden rounded-3xl p-5 sm:grid-cols-2">
      <h2 className="font-display text-xl text-titanium sm:col-span-2">Create new shipment</h2>
      <select
        value={type}
        onChange={(event) => setType(event.target.value as ShipmentType)}
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      >
        <option value="pet">Pet Transport</option>
        <option value="package">Package Delivery</option>
      </select>
      <input
        value={clientName}
        onChange={(event) => setClientName(event.target.value)}
        placeholder="Client name"
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <input
        value={clientEmail}
        onChange={(event) => setClientEmail(event.target.value)}
        placeholder="Client email"
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <input
        value={eta}
        onChange={(event) => setEta(event.target.value)}
        type="datetime-local"
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <input
        value={origin}
        onChange={(event) => setOrigin(event.target.value)}
        placeholder="Origin"
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <input
        value={destination}
        onChange={(event) => setDestination(event.target.value)}
        placeholder="Destination"
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <input
        value={via}
        onChange={(event) => setVia(event.target.value)}
        placeholder="Waypoints, comma separated"
        className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium sm:col-span-2"
      />
      {type === 'pet' ? (
        <>
          <input
            value={petName}
            onChange={(event) => setPetName(event.target.value)}
            placeholder="Pet name"
            className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
          />
          <input
            value={breed}
            onChange={(event) => setBreed(event.target.value)}
            placeholder="Breed"
            className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
          />
        </>
      ) : (
        <>
          <input
            value={contents}
            onChange={(event) => setContents(event.target.value)}
            placeholder="Package contents"
            className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
          />
          <input
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            placeholder="Weight lb"
            className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
          />
        </>
      )}
      <button type="submit" className="rounded-2xl bg-arc px-4 py-2 font-semibold text-graphite sm:col-span-2">
        Generate tracking code
      </button>
      {message && <p className="text-sm text-gold sm:col-span-2">{message}</p>}
    </form>
  )
}

function ShipmentEditor({
  shipment,
  onSave,
  onEmail,
  contactEmail,
}: {
  shipment: Shipment
  onSave: (shipment: Shipment) => void
  onEmail: (entry: ReturnType<typeof createEmailLogEntry>) => void
  contactEmail: string
}) {
  const [progress, setProgress] = useState(shipment.progress)
  const [location, setLocation] = useState(shipment.currentLocation)
  const [stage, setStage] = useState<ShipmentStage>(shipment.stage)
  const [pauseReason, setPauseReason] = useState<string>(PAUSE_REASONS[0])
  const [customReason, setCustomReason] = useState('')
  const [resumeAt, setResumeAt] = useState(
    toLocalInputValue(shipment.pause?.expectedResumeAt || new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString()),
  )
  const [copied, setCopied] = useState('')
  const [emailNote, setEmailNote] = useState('')
  const preview = useMemo(() => buildUpdateEmail(shipment, { email: contactEmail, phone: '', address: '', hours: '' }), [shipment, contactEmail])

  function commit(next: Shipment) {
    onSave({ ...next, updatedAt: nowIso() })
    setProgress(next.progress)
    setLocation(next.currentLocation)
    setStage(next.stage)
  }

  function applyMovement() {
    const nextProgress = clampProgress(progress)
    const nextLocation = location.trim() || locationForProgress(shipment, nextProgress)
    commit({
      ...shipment,
      progress: nextProgress,
      currentLocation: nextLocation,
      stage,
      pause: stage === 'paused' ? shipment.pause : shipment.pause?.isPaused ? { ...shipment.pause, isPaused: false } : shipment.pause,
      checkpoints: [
        ...shipment.checkpoints,
        {
          id: uid('cp'),
          timestamp: nowIso(),
          title: stageLabel(stage),
          description: `Dispatch updated progress to ${nextProgress}% at ${nextLocation}.`,
          location: nextLocation,
          stage,
        },
      ],
    })
  }

  function pauseVan() {
    const reason = customReason.trim() || pauseReason
    const pausedAt = nowIso()
    const expectedResumeAt = fromLocalInputValue(resumeAt)
    commit({
      ...shipment,
      stage: 'paused',
      pause: { isPaused: true, reason, expectedResumeAt, pausedAt },
      checkpoints: [
        ...shipment.checkpoints,
        {
          id: uid('cp'),
          timestamp: pausedAt,
          title: 'Paused / Rest Stop',
          description: `Van paused. Reason: ${reason}. Expected resume ${formatDateTime(expectedResumeAt)}.`,
          location: shipment.currentLocation,
          stage: 'paused',
        },
      ],
    })
  }

  function resumeVan() {
    const resumedAt = nowIso()
    const nextStage: ShipmentStage = shipment.progress >= 85 ? 'out_for_delivery' : 'in_transit'
    commit({
      ...shipment,
      stage: nextStage,
      pause: shipment.pause ? { ...shipment.pause, isPaused: false } : null,
      checkpoints: [
        ...shipment.checkpoints,
        {
          id: uid('cp'),
          timestamp: resumedAt,
          title: 'In Transit',
          description: 'Van resumed after the rest stop.',
          location: shipment.currentLocation,
          stage: nextStage,
        },
      ],
    })
  }

  async function copyLink() {
    const url = buildShareUrl(shipment)
    await navigator.clipboard.writeText(url)
    setCopied('Shareable tracking link copied.')
  }

  async function sendEmail() {
    const ok = await sendFormSubmit(shipment, preview.subject, preview.body)
    onEmail(
      createEmailLogEntry(
        shipment,
        preview.subject,
        preview.body,
        preview.shareUrl,
        'formsubmit',
        ok ? 'sent' : 'failed',
      ),
    )
    setEmailNote(
      ok
        ? `Update sent through FormSubmit to ${COMPANY_EMAIL}.`
        : `FormSubmit could not confirm delivery. Use the mailto button or copy the shareable link. Dispatch inbox: ${COMPANY_EMAIL}.`,
    )
  }

  return (
    <section className="metal-panel min-w-0 space-y-5 overflow-hidden rounded-3xl p-5">
      <div>
        <div className="text-xs uppercase tracking-[0.18em] text-steel">{typeLabel(shipment.type)}</div>
        <h2 className="font-display text-2xl text-titanium">{shipment.code}</h2>
        <p className="text-sm text-steel">
          {shipment.clientName} · {shipment.clientEmail}
        </p>
      </div>

      <div>
        <label className="text-sm text-steel">Progress {progress}%</label>
        <input
          type="range"
          min={0}
          max={100}
          value={progress}
          onChange={(event) => {
            const next = Number(event.target.value)
            setProgress(next)
            setLocation(locationForProgress(shipment, next))
          }}
          className="mt-2 w-full"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          {shipment.waypoints.map((waypoint) => (
            <button
              key={waypoint.id}
              type="button"
              onClick={() => {
                setProgress(waypoint.progress)
                setLocation(waypoint.name)
              }}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-titanium"
            >
              {waypoint.name}
            </button>
          ))}
        </div>
      </div>

      <input
        value={location}
        onChange={(event) => setLocation(event.target.value)}
        className="w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <select
        value={stage}
        onChange={(event) => setStage(event.target.value as ShipmentStage)}
        className="w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      >
        {STAGES.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
      <button type="button" onClick={applyMovement} className="rounded-2xl bg-white/10 px-4 py-2 text-sm text-titanium">
        Save live movement
      </button>

      <div className="rounded-2xl border border-amber/30 bg-amber/10 p-4">
        <h3 className="font-display text-lg text-amber">Pause / resume van</h3>
        <select
          value={pauseReason}
          onChange={(event) => setPauseReason(event.target.value)}
          className="mt-3 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        >
          {PAUSE_REASONS.map((reason) => (
            <option key={reason}>{reason}</option>
          ))}
        </select>
        <input
          value={customReason}
          onChange={(event) => setCustomReason(event.target.value)}
          placeholder="Custom stop note (optional)"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <label className="mt-2 block text-sm text-steel">Expected resume</label>
        <input
          type="datetime-local"
          value={resumeAt}
          onChange={(event) => setResumeAt(event.target.value)}
          className="mt-1 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={pauseVan} className="rounded-2xl bg-amber px-4 py-2 font-semibold text-graphite">
            Pause van
          </button>
          <button type="button" onClick={resumeVan} className="rounded-2xl bg-arc px-4 py-2 font-semibold text-graphite">
            Resume van
          </button>
        </div>
      </div>

      {shipment.pet && (
        <PetTelemetryEditor shipment={shipment} onSave={commit} />
      )}

      <div className="rounded-2xl bg-white/5 p-4">
        <h3 className="font-display text-lg text-titanium">Client email update</h3>
        <p className="mt-1 text-sm text-steel">Preview uses the latest saved shipment record and shareable link.</p>
        <pre className="mt-3 max-h-56 max-w-full overflow-auto whitespace-pre-wrap break-all rounded-2xl bg-black/20 p-3 text-xs text-titanium">
          {preview.body}
        </pre>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={sendEmail} className="rounded-2xl bg-gold px-4 py-2 font-semibold text-graphite">
            Send Email Update to Client
          </button>
          <a
            href={mailtoHref(shipment, preview.subject, preview.body)}
            onClick={() =>
              onEmail(createEmailLogEntry(shipment, preview.subject, preview.body, preview.shareUrl, 'mailto', 'opened'))
            }
            className="rounded-2xl border border-white/10 px-4 py-2 text-sm text-titanium"
          >
            Open mailto
          </a>
          <button type="button" onClick={copyLink} className="rounded-2xl border border-arc/40 px-4 py-2 text-sm text-arc">
            Copy Shareable Tracking Link
          </button>
        </div>
        {copied && <p className="mt-2 text-sm text-arc">{copied}</p>}
        {emailNote && <p className="mt-2 text-sm text-gold">{emailNote}</p>}
      </div>
    </section>
  )
}

function PetTelemetryEditor({
  shipment,
  onSave,
}: {
  shipment: Shipment
  onSave: (shipment: Shipment) => void
}) {
  const pet = shipment.pet!
  const [temp, setTemp] = useState(String(pet.crateTempF))
  const [notes, setNotes] = useState(pet.handlerNotes)
  const [hydration, setHydration] = useState(toLocalInputValue(pet.lastHydration))
  const [walk, setWalk] = useState(toLocalInputValue(pet.lastWalk))

  return (
    <div className="rounded-2xl border border-arc/20 p-4">
      <h3 className="font-display text-lg text-titanium">Pet care telemetry</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <input
          value={temp}
          onChange={(event) => setTemp(event.target.value)}
          className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <input
          type="datetime-local"
          value={hydration}
          onChange={(event) => setHydration(event.target.value)}
          className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <input
          type="datetime-local"
          value={walk}
          onChange={(event) => setWalk(event.target.value)}
          className="rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
      </div>
      <textarea
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        className="mt-2 min-h-24 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
      />
      <button
        type="button"
        onClick={() =>
          onSave({
            ...shipment,
            pet: {
              ...pet,
              crateTempF: Number(temp) || pet.crateTempF,
              lastHydration: fromLocalInputValue(hydration),
              lastWalk: fromLocalInputValue(walk),
              handlerNotes: notes,
            },
            checkpoints: [
              ...shipment.checkpoints,
              {
                id: uid('cp'),
                timestamp: nowIso(),
                title: 'Pet care check-in',
                description: notes || 'Handler updated pet-care telemetry.',
                location: shipment.currentLocation,
                stage: shipment.stage,
              },
            ],
          })
        }
        className="mt-3 rounded-2xl bg-arc px-4 py-2 text-sm font-semibold text-graphite"
      >
        Save pet telemetry
      </button>
    </div>
  )
}

function SettingsPanel({
  contact,
  onSaveContact,
  onChangePasscode,
}: {
  contact: { email: string; phone: string; address: string; hours: string }
  onSaveContact: (contact: { email: string; phone: string; address: string; hours: string }) => void
  onChangePasscode: (current: string, next: string) => Promise<boolean>
}) {
  const [phone, setPhone] = useState(contact.phone)
  const [address, setAddress] = useState(contact.address)
  const [hours, setHours] = useState(contact.hours)
  const [currentPass, setCurrentPass] = useState('')
  const [nextPass, setNextPass] = useState('')
  const [note, setNote] = useState('')

  return (
    <section className="metal-panel grid min-w-0 gap-4 overflow-hidden rounded-3xl p-5 sm:grid-cols-2">
      <div>
        <h2 className="font-display text-xl text-titanium">Contact settings</h2>
        <p className="mt-1 text-sm text-steel">Public site shows Coming Soon until phone and address are saved.</p>
        <input
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="Phone number"
          className="mt-3 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <input
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          placeholder="Office address"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <input
          value={hours}
          onChange={(event) => setHours(event.target.value)}
          placeholder="Support hours"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <button
          type="button"
          onClick={() => {
            onSaveContact({ ...contact, phone, address, hours, email: COMPANY_EMAIL })
            setNote('Contact settings saved.')
          }}
          className="mt-3 rounded-2xl bg-white/10 px-4 py-2 text-sm text-titanium"
        >
          Save contact settings
        </button>
      </div>
      <div>
        <h2 className="font-display text-xl text-titanium">Change dispatch passcode</h2>
        <input
          type="password"
          value={currentPass}
          onChange={(event) => setCurrentPass(event.target.value)}
          placeholder="Current passcode"
          className="mt-3 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <input
          type="password"
          value={nextPass}
          onChange={(event) => setNextPass(event.target.value)}
          placeholder="New passcode"
          className="mt-2 w-full rounded-2xl border border-white/10 bg-[#0d131a] px-3 py-2 text-titanium"
        />
        <button
          type="button"
          onClick={async () => {
            const ok = await onChangePasscode(currentPass, nextPass)
            setNote(ok ? 'Passcode updated.' : 'Current passcode did not match.')
          }}
          className="mt-3 rounded-2xl bg-gold px-4 py-2 text-sm font-semibold text-graphite"
        >
          Update passcode
        </button>
        {note && <p className="mt-2 text-sm text-gold">{note}</p>}
      </div>
    </section>
  )
}
