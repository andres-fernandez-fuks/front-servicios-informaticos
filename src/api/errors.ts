import type { ProblemDetail } from "./types.ts"

export class ApiError extends Error {
  readonly status: number
  readonly problem: ProblemDetail | null

  constructor(message: string, status: number, problem: ProblemDetail | null) {
    super(message)
    this.name = "ApiError"
    this.status = status
    this.problem = problem
  }
}

export function isProblemDetail(value: unknown): value is ProblemDetail {
  if (typeof value !== "object" || value === null) {
    return false
  }

  const record = value as Record<string, unknown>
  return (
    typeof record.type === "string" &&
    typeof record.title === "string" &&
    typeof record.status === "number" &&
    typeof record.detail === "string" &&
    typeof record.instance === "string"
  )
}
