import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import KpiCard from '../components/KpiCard'
import OverviewFilters from '../components/OverviewFilters'
import PageHeader from '../components/PageHeader'

const dismissalTypes = [
  { name: 'Добровольные', value: 26, share: '76%', color: '#6d4aff' },
  { name: 'Недобровольные', value: 8, share: '24%', color: '#c6bcff' },
]

const companies = [
  { name: "ROSTIC'S", value: 26 },
  { name: 'Фонд', value: 8 },
]

const departments = [
  { name: 'IT', value: 9 },
  { name: 'Marketing', value: 8 },
  { name: 'Operations', value: 7 },
  { name: 'HR', value: 5 },
  { name: 'Finance', value: 5 },
]

const dismissalDetails = [
  {
    employee: 'Анна Смирнова',
    company: "ROSTIC'S",
    department: 'Marketing',
    division: 'Бренд-маркетинг',
    position: 'Менеджер по маркетингу',
    date: '18.07.2026',
    type: 'Добровольное',
    tenure: '2 года 4 мес.',
  },
  {
    employee: 'Михаил Петров',
    company: "ROSTIC'S",
    department: 'IT',
    division: 'Цифровые продукты',
    position: 'Системный аналитик',
    date: '15.07.2026',
    type: 'Добровольное',
    tenure: '3 года 1 мес.',
  },
  {
    employee: 'Елена Волкова',
    company: 'Фонд',
    department: 'HR',
    division: 'Подбор персонала',
    position: 'HR-специалист',
    date: '11.07.2026',
    type: 'Недобровольное',
    tenure: '1 год 7 мес.',
  },
  {
    employee: 'Игорь Кузнецов',
    company: "ROSTIC'S",
    department: 'Finance',
    division: 'Бюджетирование',
    position: 'Финансовый аналитик',
    date: '08.07.2026',
    type: 'Добровольное',
    tenure: '4 года 2 мес.',
  },
  {
    employee: 'Ольга Соколова',
    company: 'Фонд',
    department: 'Marketing',
    division: 'Контент',
    position: 'Контент-менеджер',
    date: '04.07.2026',
    type: 'Добровольное',
    tenure: '1 год 10 мес.',
  },
  {
    employee: 'Денис Морозов',
    company: "ROSTIC'S",
    department: 'IT',
    division: 'Разработка',
    position: 'Разработчик',
    date: '01.07.2026',
    type: 'Добровольное',
    tenure: '2 года 8 мес.',
  },
  {
    employee: 'Наталья Орлова',
    company: "ROSTIC'S",
    department: 'Operations',
    division: 'Розничные операции',
    position: 'Операционный менеджер',
    date: '27.06.2026',
    type: 'Недобровольное',
    tenure: '5 лет 3 мес.',
  },
  {
    employee: 'Алексей Фёдоров',
    company: "ROSTIC'S",
    department: 'Operations',
    division: 'Поддержка ресторанов',
    position: 'Координатор',
    date: '24.06.2026',
    type: 'Добровольное',
    tenure: '2 года 1 мес.',
  },
]

function StructurePage() {
  return (
    <section className="page">
      <PageHeader
        title="Структура увольнений"
        description="Распределение увольнений по типу, компании, подразделениям и категориям сотрудников."
      />

      <OverviewFilters />

      <div className="kpi-grid">
        <KpiCard title="Всего увольнений" value="34" />
        <KpiCard title="Добровольные" value="26" />
        <KpiCard title="Недобровольные" value="8" />
        <KpiCard title="Доля добровольных" value="76%" />
      </div>

      <div className="structure-dashboard">
        <div className="structure-chart-row">
          <section className="dashboard-block">
            <h2>Увольнения по типу</h2>
            <p className="dashboard-block__subtitle">
              Количество и доля от общего числа увольнений
            </p>
            <div className="structure-content">
              <div className="chart-container chart-container--pie">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dismissalTypes}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                    >
                      {dismissalTypes.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Сотрудников']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="structure-legend">
                {dismissalTypes.map((item) => (
                  <div className="structure-legend__item" key={item.name}>
                    <span
                      className="structure-legend__marker"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <span>{item.name}</span>
                      <strong>
                        {item.value} · {item.share}
                      </strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="dashboard-block">
            <h2>Увольнения по компаниям</h2>
            <p className="dashboard-block__subtitle">
              Количество увольнений по компании
            </p>
            <div className="chart-container chart-container--company">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={companies}
                  layout="vertical"
                  margin={{ top: 18, right: 34, bottom: 8, left: 8 }}
                >
                  <CartesianGrid stroke="#eceaf1" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 30]}
                    allowDecimals={false}
                    axisLine={{ stroke: '#dedce5' }}
                    tickLine={false}
                    tick={{ fill: '#777382', fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="name"
                    width={76}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#5f5b69', fontSize: 12 }}
                  />
                  <Tooltip formatter={(value) => [value, 'Увольнений']} />
                  <Bar dataKey="value" fill="#6d4aff" radius={[0, 6, 6, 0]}>
                    <LabelList
                      dataKey="value"
                      position="right"
                      fill="#5f5b69"
                      fontSize={12}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        <section className="dashboard-block">
          <h2>Увольнения по департаментам</h2>
          <p className="dashboard-block__subtitle">
            Количество увольнений по департаменту
          </p>
          <div className="chart-container chart-container--departments">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={departments}
                layout="vertical"
                margin={{ top: 14, right: 34, bottom: 8, left: 8 }}
              >
                <CartesianGrid stroke="#eceaf1" horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 10]}
                  allowDecimals={false}
                  axisLine={{ stroke: '#dedce5' }}
                  tickLine={false}
                  tick={{ fill: '#777382', fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={88}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#5f5b69', fontSize: 12 }}
                />
                <Tooltip formatter={(value) => [value, 'Увольнений']} />
                <Bar dataKey="value" fill="#6d4aff" radius={[0, 6, 6, 0]}>
                  <LabelList
                    dataKey="value"
                    position="right"
                    fill="#5f5b69"
                    fontSize={12}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="dashboard-block">
          <h2>Детализация увольнений</h2>
          <p className="dashboard-block__subtitle">
            Тестовые данные по последним увольнениям сотрудников
          </p>
          <div className="structure-table-wrap">
            <table className="structure-table">
              <thead>
                <tr>
                  <th>Сотрудник</th>
                  <th>Компания</th>
                  <th>Департамент</th>
                  <th>Подразделение</th>
                  <th>Должность</th>
                  <th>Дата увольнения</th>
                  <th>Тип увольнения</th>
                  <th>Стаж</th>
                </tr>
              </thead>
              <tbody>
                {dismissalDetails.map((item) => (
                  <tr key={`${item.employee}-${item.date}`}>
                    <td>{item.employee}</td>
                    <td>{item.company}</td>
                    <td>{item.department}</td>
                    <td>{item.division}</td>
                    <td>{item.position}</td>
                    <td>{item.date}</td>
                    <td>
                      <span className="dismissal-type">{item.type}</span>
                    </td>
                    <td>{item.tenure}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </section>
  )
}

export default StructurePage
