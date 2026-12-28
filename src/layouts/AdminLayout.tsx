import { useEffect, useState } from "react"
import { NavLink, Outlet, useLocation } from "react-router"
import { appName, findCurrentRoute, routes } from "../app/routes.tsx"
import "./AdminLayout.css"

const narrowQuery = "(max-width: 800px)"

export function AdminLayout() {
  const location = useLocation()
  const [menuPath, setMenuPath] = useState<string | null>(null)
  const [isNarrow, setIsNarrow] = useState(
    () => window.matchMedia(narrowQuery).matches,
  )
  const menuOpen = menuPath === location.pathname
  const current = findCurrentRoute(location.pathname)
  const sidebarClosed = isNarrow && !menuOpen

  const closeMenu = () => setMenuPath(null)

  useEffect(() => {
    const media = window.matchMedia(narrowQuery)
    const update = () => setIsNarrow(media.matches)
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!menuOpen) {
      return
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu()
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  return (
    <div className="admin-shell">
      <aside
        className={menuOpen ? "sidebar open" : "sidebar"}
        hidden={sidebarClosed}
        inert={sidebarClosed}
      >
        <p className="brand">{appName}</p>
        <nav id="main-navigation" aria-label="Main">
          {routes.map((route) => (
            <NavLink
              key={route.path}
              to={route.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {route.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {menuOpen ? (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close menu"
          onClick={closeMenu}
        />
      ) : null}
      <div className="admin-main">
        <header className="topbar">
          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() =>
              setMenuPath((openPath) =>
                openPath === location.pathname ? null : location.pathname,
              )
            }
          >
            Menu
          </button>
          <p className="topbar-title">{current?.label ?? appName}</p>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
