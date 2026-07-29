import PageHeader from './PageHeader'

interface PageShellProps {
  title: string
  description: string
}

function PageShell({ title, description }: PageShellProps) {
  return (
    <section className="page">
      <PageHeader title={title} description={description} />
      <div className="workspace-placeholder">
        <p>Раздел будет добавлен на следующем этапе</p>
      </div>
    </section>
  )
}

export default PageShell
