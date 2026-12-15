import { Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { SiteLayout } from '@/components/layout/SiteLayout'
import { GlobalHead } from '@/components/seo/GlobalHead'
import { routes } from '@/routes'

export function App() {
  return (
    <SiteLayout>
      <GlobalHead />
      <Suspense fallback={null}>
        <Routes>
          {routes.map(({ pattern, Component }) => (
            <Route key={pattern} path={pattern} element={<Component />} />
          ))}
        </Routes>
      </Suspense>
    </SiteLayout>
  )
}
