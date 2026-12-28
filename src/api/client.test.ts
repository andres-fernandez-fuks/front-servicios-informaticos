import { afterEach, expect, test, vi } from "vitest"
import { createBooksService } from "./books.ts"
import { ApiClient } from "./client.ts"
import { ApiError } from "./errors.ts"
import { createHealthService } from "./health.ts"
import { createUsersService } from "./users.ts"

const baseUrl = "http://127.0.0.1:5000"

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

function jsonResponse(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...headers },
  })
}

function requestUrl(fetchMock: ReturnType<typeof vi.fn>, index = 0) {
  const call = fetchMock.mock.calls[index]
  if (!call) {
    throw new Error("Expected fetch to be called")
  }

  return call[0] as URL
}

test("users list sends pagination query and reads X-Pagination", async () => {
  const fetchMock = vi.fn().mockResolvedValue(
    jsonResponse(
      [
        {
          id: 1,
          uuid: "u-1",
          username: "alice",
          email: "alice@example.com",
          created_at: "2026-01-01T00:00:00+00:00",
          updated_at: "2026-01-01T00:00:00+00:00",
        },
      ],
      200,
      {
        "X-Pagination": JSON.stringify({
          total: 1,
          total_pages: 1,
          first_page: 1,
          last_page: 1,
          page: 1,
        }),
      },
    ),
  )
  vi.stubGlobal("fetch", fetchMock)

  const users = createUsersService(new ApiClient(baseUrl))
  const result = await users.list({ page: 1, page_size: 10 })

  expect(fetchMock).toHaveBeenCalledOnce()
  expect(requestUrl(fetchMock).toString()).toBe(
    "http://127.0.0.1:5000/api/v1/users/?page=1&page_size=10",
  )
  expect(result.items).toHaveLength(1)
  expect(result.items[0]?.username).toBe("alice")
  expect(result.pagination).toEqual({
    total: 1,
    total_pages: 1,
    first_page: 1,
    last_page: 1,
    page: 1,
  })
})

test("books create posts JSON to the versioned collection", async () => {
  const created = {
    id: 1,
    uuid: "b-1",
    title: "Dune",
    author: "Frank Herbert",
    isbn: "9780441172719",
    created_at: "2026-01-01T00:00:00+00:00",
    updated_at: "2026-01-01T00:00:00+00:00",
  }
  const fetchMock = vi.fn().mockResolvedValue(jsonResponse(created, 201))
  vi.stubGlobal("fetch", fetchMock)

  const books = createBooksService(new ApiClient(baseUrl))
  const result = await books.create({
    title: "Dune",
    author: "Frank Herbert",
    isbn: "9780441172719",
  })

  const call = fetchMock.mock.calls[0]
  if (!call) {
    throw new Error("Expected fetch to be called")
  }

  const init = call[1] as RequestInit
  expect(requestUrl(fetchMock).toString()).toBe("http://127.0.0.1:5000/api/v1/books/")
  expect(init.method).toBe("POST")
  expect(init.body).toBe(
    JSON.stringify({ title: "Dune", author: "Frank Herbert", isbn: "9780441172719" }),
  )
  expect(result.title).toBe("Dune")
})

test("problem details become an ApiError", async () => {
  const problem = {
    type: "about:blank",
    title: "Not Found",
    status: 404,
    detail: "User not found",
    instance: "/api/v1/users/999",
  }
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify(problem), {
          status: 404,
          headers: { "Content-Type": "application/problem+json" },
        }),
      ),
    ),
  )

  const users = createUsersService(new ApiClient(baseUrl))

  try {
    await users.getById(999)
    throw new Error("Expected getById to fail")
  } catch (error) {
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({
      name: "ApiError",
      status: 404,
      message: "User not found",
      problem,
    })
  }
})

test("delete accepts an empty 204 response", async () => {
  const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
  vi.stubGlobal("fetch", fetchMock)

  const books = createBooksService(new ApiClient(baseUrl))
  await expect(books.delete(1)).resolves.toBeUndefined()
  expect(requestUrl(fetchMock).pathname).toBe("/api/v1/books/1")
})

test("health checks call the unversioned probes", async () => {
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(jsonResponse({ status: "ok" }))
    .mockResolvedValueOnce(jsonResponse({ status: "ok", database: "ok" }))
  vi.stubGlobal("fetch", fetchMock)

  const health = createHealthService(new ApiClient(baseUrl))
  await expect(health.live()).resolves.toEqual({ status: "ok" })
  await expect(health.ready()).resolves.toEqual({ status: "ok", database: "ok" })
  expect(requestUrl(fetchMock, 0).pathname).toBe("/healthz")
  expect(requestUrl(fetchMock, 1).pathname).toBe("/readyz")
})

test("aborted requests are rethrown", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new DOMException("Aborted", "AbortError")))

  const client = new ApiClient(baseUrl)
  await expect(client.get("/healthz")).rejects.toMatchObject({ name: "AbortError" })
})
