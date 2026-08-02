import { BrowserRouter } from 'react-router-dom'
import { Toaster } from '@/components/ui/sonner'
import { QueryProvider } from '@/app/providers/query-provider'
import { AuthSync } from '@/app/providers/auth-sync'
import { AppRoutes } from '@/routes/AppRoutes'

export function App() {
  return (
    <QueryProvider>
      <BrowserRouter>
        <AuthSync />
        <AppRoutes />
        <Toaster richColors position="top-right" />
      </BrowserRouter>
    </QueryProvider>
  )
}
