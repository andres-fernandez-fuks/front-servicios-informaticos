export { apiClient, ApiClient, parsePagination, readApiBaseUrl } from "./client.ts"
export { ApiError } from "./errors.ts"
export { booksService, createBooksService } from "./books.ts"
export { createHealthService, healthService } from "./health.ts"
export { createResourceService } from "./resource.ts"
export type { ResourceService } from "./resource.ts"
export type {
  Book,
  BookPatch,
  BookWrite,
  Healthz,
  PageParams,
  PagedResult,
  Pagination,
  ProblemDetail,
  ProblemFieldError,
  Readyz,
  User,
  UserPatch,
  UserWrite,
} from "./types.ts"
export { createUsersService, usersService } from "./users.ts"
