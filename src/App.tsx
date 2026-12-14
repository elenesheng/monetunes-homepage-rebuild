import { Suspense } from 'react'
import { Route, Routes } from 'react-router'
import { routes } from '@/routes'

export function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        {routes.map(({ pattern, Component }) => (
          <Route key={pattern} path={pattern} element={<Component />} />
        ))}
      </Routes>
    </Suspense>
  )
}
