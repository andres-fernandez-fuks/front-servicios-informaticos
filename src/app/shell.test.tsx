import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { ThemeProvider } from "@mui/material/styles"
import { MemoryRouter } from "react-router"
import { afterEach, expect, test, vi } from "vitest"
import "@testing-library/jest-dom/vitest"
import { theme } from "../theme.ts"
import { findCurrentRoute } from "./routes.tsx"
import { AppRoutes } from "./router.tsx"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  localStorage.clear()
})

function renderAt(path: string) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation(() =>
      Promise.resolve(
        new Response("[]", {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "X-Pagination": JSON.stringify({
              total: 0,
              total_pages: 1,
              first_page: 1,
              last_page: 1,
              page: 1,
            }),
          },
        }),
      ),
    ),
  )

  return render(
    <ThemeProvider theme={theme} defaultMode="dark" noSsr>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
      </MemoryRouter>
    </ThemeProvider>,
  )
}

test("shell routes the dashboard and unknown paths", async () => {
  const dashboard = renderAt("/")
  expect(await screen.findByRole("heading", { name: "Dashboard" })).toBeInTheDocument()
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
  expect(findCurrentRoute("/admin/books")?.path).toBe("/admin/books")
  expect(findCurrentRoute("/admin/other")).toBeUndefined()
})

test("nested dashboard path renders the dashboard", async () => {
  renderAt("/admin/dashboard/15")
  expect(await screen.findByRole("heading", { name: "Dashboard" })).toBeInTheDocument()
  expect(document.title).toBe("Dashboard · Admin")
})

test("books page renders the catalog table", async () => {
  renderAt("/admin/books")
  expect(await screen.findByRole("heading", { name: "Books" })).toBeInTheDocument()
  expect(screen.getAllByRole("link", { name: "Books" }).length).toBeGreaterThan(0)
  expect(document.title).toBe("Books · Admin")
})
