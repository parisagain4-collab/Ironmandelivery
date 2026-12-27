import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { sha256 } from '../lib/crypto'
import {
  cacheSharedShipment,
  isAdminSessionOpen,
  loadAdminHash,
  loadContact,
  loadEmailLog,
  loadShipments,
  saveAdminHash,
  saveContact,
  saveEmailLog,
  saveShipments,
  setAdminSession,
} from '../lib/storage'
import { decodeSnapshot, readShareParam } from '../lib/share'
import type { ContactSettings, EmailLogEntry, Shipment } from '../types'

interface AppContextValue {
  shipments: Shipment[]
  contact: ContactSettings
  emailLog: EmailLogEntry[]
  adminHash: string | null
  adminUnlocked: boolean
  activeCode: string | null
  setActiveCode: (code: string | null) => void
  getShipment: (code: string) => Shipment | undefined
  upsertShipment: (shipment: Shipment) => void
  updateContact: (contact: ContactSettings) => void
  addEmailLog: (entry: EmailLogEntry) => void
  setupAdminPasscode: (passcode: string) => Promise<void>
  unlockAdmin: (passcode: string) => Promise<boolean>
  changeAdminPasscode: (current: string, next: string) => Promise<boolean>
  lockAdmin: () => void
  applyShareSnapshotFromUrl: () => Shipment | null
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [shipments, setShipments] = useState<Shipment[]>(() => loadShipments())
  const [contact, setContact] = useState<ContactSettings>(() => loadContact())
  const [emailLog, setEmailLog] = useState<EmailLogEntry[]>(() => loadEmailLog())
  const [adminHash, setAdminHash] = useState<string | null>(() => loadAdminHash())
  const [adminUnlocked, setAdminUnlocked] = useState(() => isAdminSessionOpen())
  const [activeCode, setActiveCode] = useState<string | null>(null)
  const [shareView, setShareView] = useState<Shipment | null>(null)

  const upsertShipment = useCallback((shipment: Shipment) => {
    setShipments((current) => {
      const next = current.some((item) => item.code === shipment.code)
        ? current.map((item) => (item.code === shipment.code ? shipment : item))
        : [shipment, ...current]
      saveShipments(next)
      return next
    })
  }, [])

  const getShipment = useCallback(
    (code: string) => {
      if (shareView && shareView.code.toUpperCase() === code.toUpperCase()) return shareView
      return shipments.find((item) => item.code.toUpperCase() === code.toUpperCase())
    },
    [shareView, shipments],
  )

  const updateContact = useCallback((next: ContactSettings) => {
    setContact(next)
    saveContact(next)
  }, [])

  const addEmailLog = useCallback((entry: EmailLogEntry) => {
    setEmailLog((current) => {
      const next = [entry, ...current].slice(0, 80)
      saveEmailLog(next)
      return next
    })
  }, [])

  const setupAdminPasscode = useCallback(async (passcode: string) => {
    const hash = await sha256(passcode)
    saveAdminHash(hash)
    setAdminHash(hash)
    setAdminSession(true)
    setAdminUnlocked(true)
  }, [])

  const unlockAdmin = useCallback(
    async (passcode: string) => {
      if (!adminHash) return false
      const hash = await sha256(passcode)
      if (hash !== adminHash) return false
      setAdminSession(true)
      setAdminUnlocked(true)
      return true
    },
    [adminHash],
  )

  const changeAdminPasscode = useCallback(
    async (current: string, next: string) => {
      if (!adminHash) return false
      const currentHash = await sha256(current)
      if (currentHash !== adminHash) return false
      const nextHash = await sha256(next)
      saveAdminHash(nextHash)
      setAdminHash(nextHash)
      return true
    },
    [adminHash],
  )

  const lockAdmin = useCallback(() => {
    setAdminSession(false)
    setAdminUnlocked(false)
  }, [])

  const applyShareSnapshotFromUrl = useCallback(() => {
    const encoded = readShareParam()
    if (!encoded) {
      setShareView(null)
      return null
    }
    const snapshot = decodeSnapshot(encoded)
    if (!snapshot) {
      setShareView(null)
      return null
    }
    const next = cacheSharedShipment(snapshot)
    setShipments(next)
    setShareView(snapshot)
    setActiveCode(snapshot.code)
    return snapshot
  }, [])

  useEffect(() => {
    applyShareSnapshotFromUrl()
    const onHashChange = () => {
      applyShareSnapshotFromUrl()
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [applyShareSnapshotFromUrl])

  const value = useMemo<AppContextValue>(
    () => ({
      shipments,
      contact,
      emailLog,
      adminHash,
      adminUnlocked,
      activeCode,
      setActiveCode,
      getShipment,
      upsertShipment,
      updateContact,
      addEmailLog,
      setupAdminPasscode,
      unlockAdmin,
      changeAdminPasscode,
      lockAdmin,
      applyShareSnapshotFromUrl,
    }),
    [
      shipments,
      contact,
      emailLog,
      adminHash,
      adminUnlocked,
      activeCode,
      getShipment,
      upsertShipment,
      updateContact,
      addEmailLog,
      setupAdminPasscode,
      unlockAdmin,
      changeAdminPasscode,
      lockAdmin,
      applyShareSnapshotFromUrl,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp must be used within AppProvider')
  return value
}
