import './page.css'
import { PageHeader } from './PageHeader'

type Props = {
  pageId: string
}

export function PageView({ pageId }: Props) {
  return (
    <section className="page">
      <PageHeader
        title="Untitled"
        onChangeTitle={() => {}}
      />

      <div className="page-content">
        {/* Phase 5: Editor masuk ke sini */}
      </div>
    </section>
  )
}
