import { useCallback } from "react"
import { booksService } from "../api/books.ts"
import { listAll } from "../api/listAll.ts"
import type { Book } from "../api/types.ts"
import { CrudPage } from "../components/CrudPage.tsx"
import { listAuthors, mergeAuthors, saveAuthors, type Author } from "../library/authors.ts"
import { nextId } from "../library/storage.ts"
import { useAsyncLoad } from "../library/useAsyncLoad.ts"

type AuthorRow = Author & { books: number }

type AuthorsData = {
  rows: AuthorRow[]
  books: Book[]
}

const emptyAuthors: AuthorsData = { rows: [], books: [] }

export function AuthorsPage() {
  const loadAuthors = useCallback(async (signal: AbortSignal) => {
    const books = await listAll(booksService.list, signal)
    const authors = mergeAuthors(books.map((book) => book.author))
    return {
      books,
      rows: authors.map((author) => ({
        ...author,
        books: books.filter((book) => book.author === author.name).length,
      })),
    }
  }, [])
  const { data, loading, error, reload } = useAsyncLoad(
    loadAuthors,
    emptyAuthors,
    "Could not load authors",
  )

  return (
    <CrudPage
      title="Authors"
      description="Author names used by the catalog. Renaming an author updates every matching book."
      rows={data.rows}
      loading={loading}
      error={error}
      emptyLabel="No authors yet."
      columns={[
        { key: "name", label: "Name" },
        { key: "books", label: "Books" },
      ]}
      fields={[{ name: "name", label: "Name", required: true }]}
      toForm={(row) => ({ name: row?.name ?? "" })}
      onSave={async (values, row) => {
        const name = values.name.trim()
        const authors = listAuthors()

        if (row) {
          const previous = row.name
          saveAuthors(
            authors.map((author) => (author.id === row.id ? { ...author, name } : author)),
          )
          await Promise.all(
            data.books
              .filter((book) => book.author === previous)
              .map((book) =>
                booksService.replace(book.id, {
                  title: book.title,
                  author: name,
                  isbn: book.isbn,
                }),
              ),
          )
        } else if (!authors.some((author) => author.name.toLowerCase() === name.toLowerCase())) {
          saveAuthors([...authors, { id: nextId(authors), name }])
        }

        reload()
      }}
      onDelete={async (row) => {
        if (row.books > 0) {
          throw new Error("Remove or reassign this author's books first")
        }
        saveAuthors(listAuthors().filter((author) => author.id !== row.id))
        reload()
      }}
    />
  )
}
