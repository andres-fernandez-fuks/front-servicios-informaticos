import { apiClient, type ApiClient } from "./client.ts"
import { createResourceService } from "./resource.ts"
import type { Book, BookPatch, BookWrite } from "./types.ts"

export function createBooksService(client: ApiClient) {
  return createResourceService<Book, BookWrite, BookWrite, BookPatch>(client, "/api/v1/books")
}

export const booksService = createBooksService(apiClient)
