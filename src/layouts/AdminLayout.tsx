import { useState } from "react"
import { NavLink, Outlet, useLocation } from "react-router"
import { appName, navigation } from "../config/navigation.ts"
import "./AdminLayout.css"

export function AdminLayout() {
  const location = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const current = navigation.find((item) => item.path === location.pathname)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="admin-shell">
      <aside className={menuOpen ? "sidebar open" : "sidebar"}>
        <p className="brand">{appName}</p>
        <nav id="main-navigation" aria-label="Main">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
              onClick={closeMenu}
            >
              {item.label}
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
            onClick={() => setMenuOpen((open) => !open)}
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
