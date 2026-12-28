import { ApiError, isProblemDetail } from "./errors.ts"
import type { Pagination } from "./types.ts"

const defaultApiUrl = "http://127.0.0.1:5000"

export type QueryValue = string | number | boolean | undefined

export type RequestOptions = {
  method?: string
  body?: unknown
  query?: Record<string, QueryValue>
  signal?: AbortSignal
  headers?: HeadersInit
}

export type ApiResult<T> = {
  data: T
  status: number
  headers: Headers
}

export function readApiBaseUrl() {
  const value = import.meta.env.VITE_API_URL?.trim()
  if (value) {
    return value
  }

  return import.meta.env.DEV ? "" : defaultApiUrl
}

export class ApiClient {
  readonly baseUrl: string

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/$/, "")
  }

  get<T>(path: string, options: Omit<RequestOptions, "method" | "body"> = {}) {
    return this.request<T>(path, { ...options, method: "GET" })
  }

  post<T>(path: string, body: unknown, options: Omit<RequestOptions, "method" | "body"> = {}) {
    return this.request<T>(path, { ...options, method: "POST", body })
  }

  put<T>(path: string, body: unknown, options: Omit<RequestOptions, "method" | "body"> = {}) {
    return this.request<T>(path, { ...options, method: "PUT", body })
  }

  patch<T>(path: string, body: unknown, options: Omit<RequestOptions, "method" | "body"> = {}) {
    return this.request<T>(path, { ...options, method: "PATCH", body })
  }

  delete<T = undefined>(path: string, options: Omit<RequestOptions, "method" | "body"> = {}) {
    return this.request<T>(path, { ...options, method: "DELETE" })
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<ApiResult<T>> {
    const headers = new Headers(options.headers)
    headers.set("Accept", "application/json, application/problem+json")

    if (options.body !== undefined && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json")
    }

    let response: Response
    try {
      response = await fetch(this.buildUrl(path, options.query), {
        method: options.method ?? "GET",
        headers,
        body: options.body === undefined ? undefined : JSON.stringify(options.body),
        signal: options.signal,
      })
    } catch (error) {
      if (isAbortError(error)) {
        throw error
      }

      throw new ApiError("Network request failed", 0, null)
    }

    if (response.status === 204) {
      return {
        data: undefined as T,
        status: response.status,
        headers: response.headers,
      }
    }

    const payload = await readPayload(response)

    if (!response.ok) {
      const problem = isProblemDetail(payload) ? payload : null
      throw new ApiError(
        problem?.detail ?? (response.statusText || "Request failed"),
        response.status,
        problem,
      )
    }

    return {
      data: payload as T,
      status: response.status,
      headers: response.headers,
    }
  }

  private buildUrl(path: string, query?: Record<string, QueryValue>) {
    const origin =
      this.baseUrl || (typeof window === "undefined" ? defaultApiUrl : window.location.origin)
    const url = new URL(path, `${origin}/`)

    if (query) {
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined) {
          url.searchParams.set(key, String(value))
        }
      }
    }

    return url
  }
}

export function parsePagination(header: string | null): Pagination | null {
  if (!header) {
    return null
  }

  try {
    const value: unknown = JSON.parse(header)
    return isPagination(value) ? value : null
  } catch {
    return null
  }
}

export const apiClient = new ApiClient(readApiBaseUrl())

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError"
}

async function readPayload(response: Response): Promise<unknown> {
  const text = await response.text()
  if (!text) {
    return undefined
  }

  try {
    return JSON.parse(text) as unknown
  } catch {
    throw new ApiError("Response was not valid JSON", response.status, null)
  }
}

function isPagination(value: unknown): value is Pagination {
  if (typeof value !== "object" || value === null) {
    return false
  }

  const record = value as Record<string, unknown>
  return (
    typeof record.total === "number" &&
    typeof record.total_pages === "number" &&
    typeof record.first_page === "number" &&
    typeof record.last_page === "number" &&
    typeof record.page === "number"
  )
}
