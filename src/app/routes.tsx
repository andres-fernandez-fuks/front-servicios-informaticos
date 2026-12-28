import type { ReactNode } from "react"
import { DashboardPage } from "../pages/DashboardPage.tsx"

export const appName = "Admin"
export const adminBase = "/admin"
export const homePath = "/admin/dashboard"

export type AppRoute = {
  label: string
  path: string
  element: ReactNode
}

export const routes: AppRoute[] = [
  {
    label: "Dashboard",
    path: homePath,
    element: <DashboardPage />,
  },
]

export function findCurrentRoute(pathname: string) {
  return routes
    .filter(
      (route) =>
        pathname === route.path || pathname.startsWith(`${route.path}/`),
    )
    .sort((left, right) => right.path.length - left.path.length)[0]
}
