import { MotionConfig } from 'framer-motion'
import { Navigate, Route, Routes } from 'react-router-dom'
import { EnquiryProvider } from './context/EnquiryContext'
import { MainLayout } from './layouts/MainLayout'
import { ServicesPage } from './pages/ServicesPage'
import { ProjectsPage } from './pages/ProjectsPage'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <EnquiryProvider>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Navigate to="/services" replace />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<Navigate to="/services" replace />} />
          </Route>
        </Routes>
      </EnquiryProvider>
    </MotionConfig>
  )
}
