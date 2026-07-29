import KpiCard from '../components/KpiCard'
import OverviewFilters from '../components/OverviewFilters'
import PageHeader from '../components/PageHeader'

function OverviewPage() {
  return (
    <section className="page">
      <PageHeader
        title="Обзор"
        description="Общая картина текучести сотрудников и ключевые результаты exit-опросов."
      />

      <OverviewFilters />

      <div className="kpi-grid">
        <KpiCard title="Текучесть" value="8,2%" />
        <KpiCard title="Добровольная" value="6,5%" />
        <KpiCard title="Недобровольная" value="1,7%" />
        <KpiCard title="Уволилось" value="34" />
        <KpiCard title="Exit-опросов" value="29" />
        <KpiCard title="Средний стаж" value="2,8 года" />
      </div>

      <div className="overview-empty-area" />
    </section>
  )
}

export default OverviewPage
