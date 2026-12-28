import { apiClient, type ApiClient } from "./client.ts"
import type { Healthz, Readyz } from "./types.ts"

export function createHealthService(client: ApiClient) {
  return {
    async live(signal?: AbortSignal) {
      const result = await client.get<Healthz>("/healthz", { signal })
      return result.data
    },

    async ready(signal?: AbortSignal) {
      const result = await client.get<Readyz>("/readyz", { signal })
      return result.data
    },
  }
}

export const healthService = createHealthService(apiClient)
