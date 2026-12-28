import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { AdminLayout } from "../layouts/AdminLayout.tsx"
import { NotFoundPage } from "../pages/NotFoundPage.tsx"
import { childPath, routes } from "./routes.tsx"

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        {routes.map((route) => (
          <Route
            key={route.path}
            path={childPath(route.path)}
            element={route.element}
          />
        ))}
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
