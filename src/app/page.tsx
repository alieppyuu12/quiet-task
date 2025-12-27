import { AppShell } from '@/components/layout/AppShell'
import { WorkspaceProvider } from '@/application/workspace/WorkspaceContext'

export default function Page() {
  return (
    <WorkspaceProvider>
      <AppShell />
    </WorkspaceProvider>
  )
}
