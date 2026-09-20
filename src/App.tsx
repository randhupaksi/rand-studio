import { Route, Routes } from 'react-router-dom'
import { SiteShell } from './components/site'
import { AboutPage, FaqPage, NotFoundPage, ProductsPage, ServicesPage, WorkPage } from './pages/StudioPages'
import { BriefPage } from './pages/BriefPage'
import { HomePage } from './pages/HomePage'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteShell />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="faq" element={<FaqPage />} />
        <Route path="brief" element={<BriefPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
