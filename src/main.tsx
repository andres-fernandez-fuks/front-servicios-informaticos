import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import CssBaseline from "@mui/material/CssBaseline"
import { ThemeProvider } from "@mui/material/styles"
import { ErrorBoundary } from "./app/ErrorBoundary.tsx"
import { AppRouter } from "./app/router.tsx"
import { theme } from "./theme.ts"
import "./index.css"

const root = document.getElementById("root")

if (!root) {
  throw new Error("Root element was not found")
}

createRoot(root).render(
  <StrictMode>
    <ThemeProvider theme={theme} defaultMode="dark" noSsr>
      <CssBaseline />
      <ErrorBoundary>
        <AppRouter />
      </ErrorBoundary>
    </ThemeProvider>
  </StrictMode>,
)
