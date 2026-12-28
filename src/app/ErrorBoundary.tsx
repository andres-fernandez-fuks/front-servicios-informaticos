import { Component, type ErrorInfo, type ReactNode } from "react"
import { appName } from "./routes.tsx"
import "./ErrorBoundary.css"

type ErrorBoundaryProps = {
  children: ReactNode
}

type ErrorBoundaryState = {
  hasError: boolean
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    document.title = `Something went wrong · ${appName}`
    console.error(error, info.componentStack)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-fallback">
          <h1>Something went wrong</h1>
          <p>Reload the page and try again.</p>
          <button type="button" onClick={() => window.location.reload()}>
            Reload
          </button>
        </section>
      )
    }

    return this.props.children
  }
}
