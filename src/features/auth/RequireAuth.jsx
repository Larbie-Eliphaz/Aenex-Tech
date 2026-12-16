import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './useAuth'
import './RequireAuth.css'

export default function RequireAuth() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <p className="require-auth__status">Checking your session…</p>
  }

  if (!user) {
    // Remember where they were going, so login can send them back
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}