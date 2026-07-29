import { Navigate, Route, Routes } from 'react-router-dom'
import DashboardLayout from './components/DashboardLayout'
import DynamicsPage from './pages/DynamicsPage'
import ExitSurveyPage from './pages/ExitSurveyPage'
import OverviewPage from './pages/OverviewPage'
import ReasonsPage from './pages/ReasonsPage'
import StructurePage from './pages/StructurePage'

function App() {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="structure" element={<StructurePage />} />
        <Route path="reasons" element={<ReasonsPage />} />
        <Route path="exit-survey" element={<ExitSurveyPage />} />
        <Route path="dynamics" element={<DynamicsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}

export default App
