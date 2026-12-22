import { RouterProvider } from 'react-router'
import AuthProvider from '@/features/auth/AuthProvider'
import { router } from '@/routes/router'
import PointerTrail from '@/components/ui/PointerTrail/PointerTrail'

export default function App() {
  return (
    <AuthProvider>
      <PointerTrail />
      <RouterProvider router={router} />
    </AuthProvider>
  )
}