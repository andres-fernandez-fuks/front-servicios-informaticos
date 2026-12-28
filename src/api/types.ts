export type ProblemFieldError = {
  detail: string
  pointer: string
}

export type ProblemDetail = {
  type: string
  title: string
  status: number
  detail: string
  instance: string
  errors?: ProblemFieldError[]
}

export type Pagination = {
  total: number
  total_pages: number
  first_page: number
  last_page: number
  page: number
  next_page?: number
  previous_page?: number
}

export type PageParams = {
  page?: number
  page_size?: number
}

export type PagedResult<T> = {
  items: T
  pagination: Pagination | null
}

export type Healthz = {
  status: string
}

export type Readyz = {
  status: string
  database: string
}

export type User = {
  id: number
  uuid: string
  username: string
  email: string
  created_at: string
  updated_at: string
}

export type UserWrite = {
  username: string
  email: string
}

export type UserPatch = Partial<UserWrite>

export type Book = {
  id: number
  uuid: string
  title: string
  author: string
  isbn: string | null
  created_at: string
  updated_at: string
}

export type BookWrite = {
  title: string
  author: string
  isbn?: string | null
}

export type BookPatch = {
  title?: string
  author?: string
  isbn?: string | null
}
