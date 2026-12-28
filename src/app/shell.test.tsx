import { fireEvent, render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { expect, test } from "vitest"
import "@testing-library/jest-dom/vitest"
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
  expect(
    screen.getByRole("heading", { name: "Dashboard" }),
  ).toBeInTheDocument()

  fireEvent.click(screen.getByRole("link", { name: "Dashboard" }))
  expect(
    screen.getByRole("heading", { name: "Dashboard" }),
  ).toBeInTheDocument()
  dashboard.unmount()

  renderAt("/missing")
  expect(
    screen.getByRole("heading", { name: "Page not found" }),
  ).toBeInTheDocument()
})
