import { useCallback } from "react"
import { booksService } from "../api/books.ts"
import { listAll } from "../api/listAll.ts"
import { CrudPage } from "../components/CrudPage.tsx"
import { rememberAuthor } from "../library/authors.ts"
import { useAsyncLoad } from "../library/useAsyncLoad.ts"

export function BooksPage() {
  const loadBooks = useCallback((signal: AbortSignal) => listAll(booksService.list, signal), [])
  const { data: rows, loading, error, reload } = useAsyncLoad(loadBooks, [], "Could not load books")

  return (
    <CrudPage
      title="Books"
      description="Catalog titles, authors, and ISBNs."
      rows={rows}
      loading={loading}
      error={error}
      emptyLabel="No books yet."
      columns={[
        { key: "title", label: "Title" },
        { key: "author", label: "Author" },
        { key: "isbn", label: "ISBN", render: (row) => row.isbn ?? "—" },
      ]}
      fields={[
        { name: "title", label: "Title", required: true },
        { name: "author", label: "Author", required: true },
        { name: "isbn", label: "ISBN" },
      ]}
      toForm={(row) => ({
        title: row?.title ?? "",
        author: row?.author ?? "",
        isbn: row?.isbn ?? "",
      })}
      onSave={async (values, row) => {
        const payload = {
          title: values.title.trim(),
          author: values.author.trim(),
          isbn: values.isbn.trim() || null,
        }
        if (row) {
          await booksService.replace(row.id, payload)
        } else {
          await booksService.create(payload)
        }
        rememberAuthor(payload.author)
        reload()
      }}
      onDelete={async (row) => {
        await booksService.delete(row.id)
        reload()
      }}
    />
  )
}
