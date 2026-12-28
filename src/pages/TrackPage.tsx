import { useParams } from 'react-router-dom'
import { ShipmentDashboard } from '../components/ShipmentDashboard'

export function TrackPage() {
  const { code = '' } = useParams()
  return <ShipmentDashboard code={code} />
}
