type Props = {
  id: string
  title: string
  active?: boolean
  onClick: (id: string) => void
}

export function SidebarItem({ id, title, active, onClick }: Props) {
  return (
    <div
      className={`sidebar-item ${active ? 'active' : ''}`}
      onClick={() => onClick(id)}
    >
      {title}
    </div>
  )
}
