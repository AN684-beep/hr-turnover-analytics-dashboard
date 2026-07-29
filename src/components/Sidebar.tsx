import {
  BarChart3,
  ChartNoAxesCombined,
  ClipboardList,
  LayoutDashboard,
  LogOut,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigationItems = [
  { label: 'Обзор', path: '/', icon: LayoutDashboard, end: true },
  {
    label: 'Структура увольнений',
    path: '/structure',
    icon: BarChart3,
  },
  { label: 'Причины увольнений', path: '/reasons', icon: LogOut },
  { label: 'Exit-опросы', path: '/exit-survey', icon: ClipboardList },
  { label: 'Динамика', path: '/dynamics', icon: ChartNoAxesCombined },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand" aria-label="HR Analytics">
        <span className="sidebar__brand-mark">HR</span>
        <span className="sidebar__brand-text">Analytics</span>
      </div>

      <nav className="sidebar__navigation" aria-label="Основная навигация">
        {navigationItems.map(({ label, path, icon: Icon, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `sidebar__link${isActive ? ' sidebar__link--active' : ''}`
            }
          >
            <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
