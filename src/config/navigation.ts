export type NavItem = {
  label: string
  segment: string
  path: string
}

export const navigation: NavItem[] = [
  { label: "Dashboard", segment: "dashboard", path: "/admin/dashboard" },
  {
    label: "Configuration items",
    segment: "items",
    path: "/admin/items",
  },
  { label: "Incidents", segment: "incidents", path: "/admin/incidents" },
  { label: "Problems", segment: "problems", path: "/admin/problems" },
  { label: "Changes", segment: "changes", path: "/admin/changes" },
  { label: "Known errors", segment: "errors", path: "/admin/errors" },
  { label: "User", segment: "user", path: "/admin/user" },
]

export const appName = "IT Service Management"
