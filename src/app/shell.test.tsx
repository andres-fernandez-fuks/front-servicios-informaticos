import { fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { expect, test } from "vitest"
import "@testing-library/jest-dom/vitest"
import { findCurrentRoute } from "./routes.tsx"
import { AppRoutes } from "./router.tsx"

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

test("shell routes the dashboard and unknown paths", () => {
  const dashboard = renderAt("/")
  expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument()
  expect(document.title).toBe("Dashboard · Admin")

  fireEvent.click(screen.getByRole("link", { name: "Dashboard" }))
  expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument()
  dashboard.unmount()

  renderAt("/missing")
  expect(screen.getByRole("heading", { name: "Page not found" })).toBeInTheDocument()
  expect(document.title).toBe("Page not found · Admin")
})

test("current route matches a nested dashboard path", () => {
  expect(findCurrentRoute("/admin/dashboard/15")?.path).toBe("/admin/dashboard")
  expect(findCurrentRoute("/admin/other")).toBeUndefined()
})

test("nested dashboard path renders the dashboard", () => {
  renderAt("/admin/dashboard/15")
  expect(screen.getByRole("heading", { name: "Dashboard" })).toBeInTheDocument()
  expect(document.title).toBe("Dashboard · Admin")
})
