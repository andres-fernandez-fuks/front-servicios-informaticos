import { nextId, readStore, writeStore } from "./storage.ts"

export type Author = {
  id: number
  name: string
}

const storeKey = "admin.authors"

export function listAuthors() {
  return readStore<Author[]>(storeKey, [])
}

export function saveAuthors(authors: Author[]) {
  writeStore(storeKey, authors)
}

export function rememberAuthor(name: string) {
  const trimmed = name.trim()
  if (!trimmed) {
    return listAuthors()
  }

  const authors = listAuthors()
  if (authors.some((author) => author.name.toLowerCase() === trimmed.toLowerCase())) {
    return authors
  }

  const next = [...authors, { id: nextId(authors), name: trimmed }]
  saveAuthors(next)
  return next
}

export function mergeAuthors(bookAuthors: string[]) {
  let authors = listAuthors()
  for (const name of bookAuthors) {
    authors = rememberAuthor(name)
  }
  return authors
}
