import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { ErrorBoundary } from "./app/ErrorBoundary.tsx"
import { AppRouter } from "./app/router.tsx"
import "./index.css"

const root = document.getElementById("root")

if (!root) {
  throw new Error("Root element was not found")
}

createRoot(root).render(
  <StrictMode>
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  </StrictMode>,
)
