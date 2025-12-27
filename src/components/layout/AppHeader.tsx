type Props = {
  title?: string
}

export function AppHeader({ title }: Props) {
  return (
    <header className="app-header">
      <h1>{title}</h1>
    </header>
  )
}
