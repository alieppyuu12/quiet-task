import type { ReactNode } from 'react'

type Props = {
  title: string
  children: ReactNode
}

export function SidebarSection({ title, children }: Props) {
  return (
    <section className="sidebar-section">
      <div className="sidebar-section-title">{title}</div>
      <div className="sidebar-section-items">{children}</div>
    </section>
  )
}
