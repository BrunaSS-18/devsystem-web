import { Navigate } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

export default function RouterLogica({children}) {
  const {logado} = useAuth()

  if (!logado) {
    return <Navigate to="/" replace />
  }

  return children
}
