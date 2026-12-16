"use client"

import * as React from "react"

type Loader<P> = () => Promise<React.ComponentType<P> | { default: React.ComponentType<P> }>
type Options = { ssr?: boolean; loading?: () => React.ReactNode }

class DynamicErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    // Blocked or transient chunk load errors fall back quietly without crashing the page.
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Lazy client-only component loader. `ssr: false` renders `loading` (or nothing) until mounted in the browser. */
export default function dynamic<P extends object>(loader: Loader<P>, options: Options = {}) {
  const Lazy = React.lazy(async () => {
    try {
      const mod = await loader()
      return {
        default:
          "default" in (mod as object) ? (mod as { default: React.ComponentType<P> }).default : (mod as React.ComponentType<P>),
      }
    } catch {
      return { default: (() => null) as React.ComponentType<P> }
    }
  })
  const fallback = options.loading ? options.loading() : null
  function Dynamic(props: P) {
    const [mounted, setMounted] = React.useState(options.ssr !== false)
    React.useEffect(() => setMounted(true), [])
    if (!mounted) return <>{fallback}</>
    return (
      <DynamicErrorBoundary fallback={fallback}>
        <React.Suspense fallback={fallback}>
          <Lazy {...(props as P & React.JSX.IntrinsicAttributes)} />
        </React.Suspense>
      </DynamicErrorBoundary>
    )
  }
  return Dynamic
}
