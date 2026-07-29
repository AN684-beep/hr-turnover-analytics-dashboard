interface PageHeaderProps {
  title: string
  description: string
}

function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="page-header">
      <p className="page-header__app-title">
        Аналитика текучести и exit-опросов
      </p>
      <h1>{title}</h1>
      <p className="page-header__description">{description}</p>
    </header>
  )
}

export default PageHeader
