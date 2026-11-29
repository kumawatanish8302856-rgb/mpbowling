import { Component } from 'react'

export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, errorInfo) {
    if (import.meta.env.DEV) {
      console.error('Unhandled application error:', error, errorInfo.componentStack)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-fallback" role="alert">
          <div>
            <h1>Something went wrong</h1>
            <p>The page could not be displayed. Refresh to try again.</p>
            <button type="button" onClick={() => window.location.reload()}>Refresh the page</button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}
