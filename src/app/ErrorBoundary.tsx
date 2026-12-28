import { Component, type ReactNode } from "react"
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

  render() {
    if (this.state.hasError) {
      return (
        <section className="error-fallback">
          <h1>Something went wrong</h1>
          <p>Reload the page and try again.</p>
        </section>
      )
    }

    return this.props.children
  }
}
