import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { navigation } from "../config/navigation.ts"
import { AdminLayout } from "../layouts/AdminLayout.tsx"
import { DashboardPage } from "../pages/DashboardPage.tsx"
import { NotFoundPage } from "../pages/NotFoundPage.tsx"
import { NotPortedPage } from "../pages/NotPortedPage.tsx"

export function AppRouter() {
  const laterPages = navigation.filter((item) => item.segment !== "dashboard")

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          {laterPages.map((item) => (
            <Route
              key={item.path}
              path={item.segment}
              element={<NotPortedPage title={item.label} />}
            />
          ))}
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}
