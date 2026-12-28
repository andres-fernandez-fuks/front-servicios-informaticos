import type { ReactNode } from "react"
import { DashboardPage } from "../pages/DashboardPage.tsx"

export const appName = "Admin"

export type AppRoute = {
  label: string
  path: string
  element: ReactNode
}

export const routes: AppRoute[] = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
    element: <DashboardPage />,
  },
]

export function findCurrentRoute(pathname: string) {
  return routes.find(
    (route) =>
      pathname === route.path || pathname.startsWith(`${route.path}/`),
  )
}

export function childPath(path: string) {
  return path.replace(/^\/admin\/?/, "")
}
