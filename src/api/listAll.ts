import type { PageParams, PagedResult } from "./types.ts"

export async function listAll<T>(
  list: (params?: PageParams, signal?: AbortSignal) => Promise<PagedResult<T[]>>,
  signal?: AbortSignal,
) {
  const items: T[] = []
  let page = 1

  while (true) {
    const result = await list({ page, page_size: 100 }, signal)
    items.push(...result.items)

    const totalPages = result.pagination?.total_pages ?? 1
    if (page >= totalPages || result.items.length === 0) {
      return items
    }

    page += 1
  }
}
