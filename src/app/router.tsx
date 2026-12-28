import { BrowserRouter, Navigate, Route, Routes } from "react-router"
import { AdminLayout } from "../layouts/AdminLayout.tsx"
import { NotFoundPage } from "../pages/NotFoundPage.tsx"
import { adminBase, homePath, routes } from "./routes.tsx"

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={homePath} replace />} />
      <Route path={adminBase} element={<AdminLayout />}>
        <Route index element={<Navigate to={homePath} replace />} />
        {routes.flatMap((route) => [
          <Route key={route.path} path={route.path} element={route.element} />,
          <Route key={`${route.path}/*`} path={`${route.path}/*`} element={route.element} />,
        ])}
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
