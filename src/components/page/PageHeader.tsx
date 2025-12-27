import { PageTitle } from './PageTitle'
import { PageToolbar } from './PageToolbar'

type Props = {
  title: string
  onChangeTitle: (title: string) => void
}

export function PageHeader({ title, onChangeTitle }: Props) {
  return (
    <header className="page-header">
      <PageTitle
        value={title}
        onChange={onChangeTitle}
      />

      <PageToolbar />
    </header>
  )
}
