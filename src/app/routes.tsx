import type { ReactNode } from "react"
import { AuthorsPage } from "../pages/AuthorsPage.tsx"
import { BooksPage } from "../pages/BooksPage.tsx"
import { DashboardPage } from "../pages/DashboardPage.tsx"
import { LoansPage } from "../pages/LoansPage.tsx"
import { MembersPage } from "../pages/MembersPage.tsx"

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
  {
    label: "Authors",
    path: "/admin/authors",
    element: <AuthorsPage />,
  },
  {
    label: "Books",
    path: "/admin/books",
    element: <BooksPage />,
  },
  {
    label: "Members",
    path: "/admin/members",
    element: <MembersPage />,
  },
  {
    label: "Loans",
    path: "/admin/loans",
    element: <LoansPage />,
  },
]

export function findCurrentRoute(pathname: string) {
  return routes
    .filter((route) => pathname === route.path || pathname.startsWith(`${route.path}/`))
    .sort((left, right) => right.path.length - left.path.length)[0]
}
