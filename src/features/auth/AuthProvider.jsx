import { useCallback, useEffect, useMemo, useState } from 'react'
import { AuthContext } from './AuthContext'
import { getMe, login as loginRequest, setUnauthorizedHandler, tokenStore } from '@/lib/api'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  // Only "loading" if there is a saved token we still need to verify
  const [loading, setLoading] = useState(() => Boolean(tokenStore.get()))

  // If any protected request returns 401, drop the session
  useEffect(() => {
    setUnauthorizedHandler(() => {
      tokenStore.clear()
      setUser(null)
    })
    return () => setUnauthorizedHandler(null)
  }, [])

  // On first load, verify the saved token with the server
  useEffect(() => {
    if (!tokenStore.get()) return
    let cancelled = false

    getMe()
      .then((data) => !cancelled && setUser(data.user))
      .catch(() => {}) // a 401 is already handled by the handler above
      .finally(() => !cancelled && setLoading(false))

    return () => {
      cancelled = true
    }
  }, [])

  const login = useCallback(async (email, password) => {
    const data = await loginRequest(email, password)
    tokenStore.set(data.token)
    setUser(data.user)
    return data.user
  }, [])

  const logout = useCallback(() => {
    tokenStore.clear()
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, loading, login, logout }), [user, loading, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}