import { Component, type ErrorInfo, type ReactNode } from 'react'
import SectionEyebrow from '@/components/ui/SectionEyebrow'
import { Button } from '@/components/ui/Button'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string | null
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: null,
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected rendering error occurred.',
    }
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application ErrorBoundary caught:', error, info.componentStack)
  }

  private handleReset = () => {
    this.setState({ hasError: false, message: null })
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20 bg-forge-surface">
          <SectionEyebrow center tone="blue" className="mb-3">
            SOMETHING WENT WRONG
          </SectionEyebrow>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-forge-ink tracking-[-0.025em] mb-3">
            We hit a temporary interruption.
          </h1>
          <p className="text-sm text-forge-secondary max-w-md mb-8 leading-relaxed">
            Reloading the view usually resolves this right away.
          </p>
          <Button type="button" variant="primary" size="md" onClick={this.handleReset}>
            Reload Page
          </Button>
        </div>
      )
    }

    return this.props.children
  }
}
