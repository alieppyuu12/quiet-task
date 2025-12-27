import { Sidebar } from '@/components/sidebar/Sidebar'
import { AppContent } from './AppContent'

export function AppShell() {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <main style={{ flex: 1 }}>
        <AppContent />
      </main>
    </div>
  )
}
