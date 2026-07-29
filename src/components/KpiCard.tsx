interface KpiCardProps {
  title: string
  value: string
}

function KpiCard({ title, value }: KpiCardProps) {
  return (
    <article className="kpi-card">
      <h2>{title}</h2>
      <p className="kpi-card__value">{value}</p>
      <p className="kpi-card__caption">Тестовые данные</p>
    </article>
  )
}

export default KpiCard
