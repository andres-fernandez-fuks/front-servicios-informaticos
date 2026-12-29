import { useEffect } from "react"
import { NavLink, Outlet, useLocation } from "react-router"
import { ColorModeToggle } from "../components/ColorModeToggle.tsx"
import { appName, findCurrentRoute, routes } from "../app/routes.tsx"
import "./AdminLayout.css"

export function AdminLayout() {
  const location = useLocation()
  const current = findCurrentRoute(location.pathname)

  useEffect(() => {
    document.title = current ? `${current.label} · ${appName}` : appName
  }, [current])

  return (
    <div className="admin-shell">
      <aside className="sidebar">
        <p className="brand">{appName}</p>
        <nav aria-label="Main">
          {routes.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              {route.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="admin-main">
        <header className="topbar">
          <p className="topbar-title">{current?.label ?? appName}</p>
          <ColorModeToggle />
        </header>
        <main className="content">
          <div className="content-inner">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
