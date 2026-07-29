import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  LabelList,
  Legend,
  Line,
  LineChart,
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

const turnoverData = [
  { month: 'Янв', total: 7.4, voluntary: 5.7 },
  { month: 'Фев', total: 7.8, voluntary: 6.0 },
  { month: 'Мар', total: 8.1, voluntary: 6.3 },
  { month: 'Апр', total: 7.6, voluntary: 5.9 },
  { month: 'Май', total: 8.4, voluntary: 6.6 },
  { month: 'Июн', total: 8.8, voluntary: 6.9 },
  { month: 'Июл', total: 8.5, voluntary: 6.7 },
  { month: 'Авг', total: 8.0, voluntary: 6.2 },
  { month: 'Сен', total: 7.7, voluntary: 6.0 },
  { month: 'Окт', total: 8.3, voluntary: 6.5 },
  { month: 'Ноя', total: 8.6, voluntary: 6.8 },
  { month: 'Дек', total: 8.2, voluntary: 6.5 },
]

const dismissalStructure = [
  { name: 'Добровольные', value: 26, share: '76%', color: '#6d4aff' },
  { name: 'Недобровольные', value: 8, share: '24%', color: '#c6bcff' },
]

const reasonsData = [
  { reason: 'Уровень дохода', value: 11 },
  { reason: 'Отсутствие развития', value: 8 },
  { reason: 'Руководитель', value: 6 },
  { reason: 'Условия труда', value: 5 },
  { reason: 'Личные причины', value: 4 },
]

const recentDismissals = [
  {
    employee: 'Анна Смирнова',
    company: "ROSTIC'S",
    department: 'Marketing',
    position: 'Менеджер по маркетингу',
    date: '18.07.2026',
    type: 'Добровольное',
    reason: 'Уровень дохода',
  },
  {
    employee: 'Михаил Петров',
    company: "ROSTIC'S",
    department: 'IT',
    position: 'Системный аналитик',
    date: '15.07.2026',
    type: 'Добровольное',
    reason: 'Отсутствие развития',
  },
  {
    employee: 'Елена Волкова',
    company: 'Фонд',
    department: 'HR',
    position: 'HR-специалист',
    date: '11.07.2026',
    type: 'Недобровольное',
    reason: 'Руководитель',
  },
  {
    employee: 'Игорь Кузнецов',
    company: "ROSTIC'S",
    department: 'Finance',
    position: 'Финансовый аналитик',
    date: '08.07.2026',
    type: 'Добровольное',
    reason: 'Условия труда',
  },
  {
    employee: 'Ольга Соколова',
    company: 'Фонд',
    department: 'Marketing',
    position: 'Контент-менеджер',
    date: '04.07.2026',
    type: 'Добровольное',
    reason: 'Личные причины',
  },
  {
    employee: 'Денис Морозов',
    company: "ROSTIC'S",
    department: 'IT',
    position: 'Разработчик',
    date: '01.07.2026',
    type: 'Добровольное',
    reason: 'Уровень дохода',
  },
]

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

      <div className="overview-dashboard">
        <section className="dashboard-block turnover-chart">
          <h2>Динамика текучести</h2>
          <p className="dashboard-block__subtitle">
            Общая и добровольная текучесть за 12 месяцев, %
          </p>
          <div className="chart-container chart-container--wide">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={turnoverData}>
                <CartesianGrid stroke="#eceaf1" vertical={false} />
                <XAxis
                  dataKey="month"
                  axisLine={{ stroke: '#dedce5' }}
                  tickLine={false}
                  tick={{ fill: '#777382', fontSize: 12 }}
                />
                <YAxis
                  width={44}
                  domain={[0, 10]}
                  tickFormatter={(value: number) => `${value}%`}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#777382', fontSize: 12 }}
                />
                <Tooltip
                  formatter={(value, name) => [`${value}%`, name]}
                />
                <Legend verticalAlign="top" height={44} iconType="line" />
                <Line
                  type="monotone"
                  dataKey="total"
                  name="Общая текучесть"
                  stroke="#6d4aff"
                  strokeWidth={3}
                  dot={{ r: 3, fill: '#6d4aff' }}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="voluntary"
                  name="Добровольная текучесть"
                  stroke="#9d8bf7"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  dot={{ r: 3, fill: '#ffffff', stroke: '#9d8bf7' }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="overview-chart-row">
          <section className="dashboard-block">
            <h2>Структура увольнений</h2>
            <p className="dashboard-block__subtitle">
              Распределение по типу увольнения
            </p>
            <div className="structure-content">
              <div className="chart-container chart-container--pie">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={dismissalStructure}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                    >
                      {dismissalStructure.map((item) => (
                        <Cell key={item.name} fill={item.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [value, 'Сотрудников']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="structure-legend">
                {dismissalStructure.map((item) => (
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
            <h2>Основные причины увольнений</h2>
            <p className="dashboard-block__subtitle">
              Количество увольнений по причине
            </p>
            <div className="chart-container chart-container--bar">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={reasonsData}
                  layout="vertical"
                  margin={{ top: 8, right: 24, bottom: 0, left: 8 }}
                >
                  <CartesianGrid stroke="#eceaf1" horizontal={false} />
                  <XAxis
                    type="number"
                    domain={[0, 12]}
                    allowDecimals={false}
                    axisLine={{ stroke: '#dedce5' }}
                    tickLine={false}
                    tick={{ fill: '#777382', fontSize: 12 }}
                  />
                  <YAxis
                    type="category"
                    dataKey="reason"
                    width={128}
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
          <h2>Последние увольнения</h2>
          <p className="dashboard-block__subtitle">
            Последние зарегистрированные увольнения сотрудников
          </p>
          <div className="dismissals-table-wrap">
            <table className="dismissals-table">
              <thead>
                <tr>
                  <th>Сотрудник</th>
                  <th>Компания</th>
                  <th>Департамент</th>
                  <th>Должность</th>
                  <th>Дата увольнения</th>
                  <th>Тип увольнения</th>
                  <th>Причина</th>
                </tr>
              </thead>
              <tbody>
                {recentDismissals.map((item) => (
                  <tr key={`${item.employee}-${item.date}`}>
                    <td>{item.employee}</td>
                    <td>{item.company}</td>
                    <td>{item.department}</td>
                    <td>{item.position}</td>
                    <td>{item.date}</td>
                    <td>
                      <span className="dismissal-type">{item.type}</span>
                    </td>
                    <td>{item.reason}</td>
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

export default OverviewPage
