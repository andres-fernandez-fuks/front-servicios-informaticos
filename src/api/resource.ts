import type { ApiClient } from "./client.ts"
import { parsePagination } from "./client.ts"
import type { PageParams, PagedResult } from "./types.ts"

export type ResourceService<TItem, TCreate, TReplace, TPatch> = {
  list: (params?: PageParams, signal?: AbortSignal) => Promise<PagedResult<TItem[]>>
  getById: (id: number, signal?: AbortSignal) => Promise<TItem>
  create: (data: TCreate, signal?: AbortSignal) => Promise<TItem>
  replace: (id: number, data: TReplace, signal?: AbortSignal) => Promise<TItem>
  patch: (id: number, data: TPatch, signal?: AbortSignal) => Promise<TItem>
  delete: (id: number, signal?: AbortSignal) => Promise<void>
}

export function createResourceService<TItem, TCreate, TReplace, TPatch>(
  client: ApiClient,
  collectionPath: string,
): ResourceService<TItem, TCreate, TReplace, TPatch> {
  const itemPath = (id: number) => `${collectionPath}/${id}`

  return {
    async list(params, signal) {
      const result = await client.get<TItem[]>(`${collectionPath}/`, {
        query: params,
        signal,
      })

      return {
        items: result.data,
        pagination: parsePagination(result.headers.get("X-Pagination")),
      }
    },

    async getById(id, signal) {
      const result = await client.get<TItem>(itemPath(id), { signal })
      return result.data
    },

    async create(data, signal) {
      const result = await client.post<TItem>(`${collectionPath}/`, data, { signal })
      return result.data
    },

    async replace(id, data, signal) {
      const result = await client.put<TItem>(itemPath(id), data, { signal })
      return result.data
    },

    async patch(id, data, signal) {
      const result = await client.patch<TItem>(itemPath(id), data, { signal })
      return result.data
    },

    async delete(id, signal) {
      await client.delete(itemPath(id), { signal })
    },
  }
}
