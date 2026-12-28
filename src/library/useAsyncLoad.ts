import { useEffect, useState } from "react"
import { ApiError } from "../api/errors.ts"

export function useAsyncLoad<T>(
  loader: (signal: AbortSignal) => Promise<T>,
  initial: T,
  fallbackError: string,
) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    loader(controller.signal)
      .then((value) => {
        if (!controller.signal.aborted) {
          setData(value)
          setError(null)
        }
      })
      .catch((caught: unknown) => {
        if (!controller.signal.aborted) {
          setError(caught instanceof ApiError ? caught.message : fallbackError)
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [fallbackError, loader, reloadKey])

  return {
    data,
    loading,
    error,
    reload: () => {
      setLoading(true)
      setReloadKey((current) => current + 1)
    },
  }
}
