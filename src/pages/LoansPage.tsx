import { useCallback } from "react"
import { booksService } from "../api/books.ts"
import { listAll } from "../api/listAll.ts"
import type { Book, User } from "../api/types.ts"
import { usersService } from "../api/users.ts"
import { CrudPage } from "../components/CrudPage.tsx"
import {
  createLoan,
  deleteLoan,
  listLoans,
  updateLoan,
  type Loan,
  type LoanKind,
  type LoanStatus,
} from "../library/loans.ts"
import { useAsyncLoad } from "../library/useAsyncLoad.ts"

type LoanRow = Loan & {
  member: string
  book: string
}

type LoansData = {
  rows: LoanRow[]
  members: User[]
  books: Book[]
}

const emptyLoans: LoansData = { rows: [], members: [], books: [] }

export function LoansPage() {
  const loadLoans = useCallback(async (signal: AbortSignal) => {
    const [members, books] = await Promise.all([
      listAll(usersService.list, signal),
      listAll(booksService.list, signal),
    ])

    return {
      members,
      books,
      rows: listLoans().map((loan) => ({
        ...loan,
        member:
          members.find((member) => member.id === loan.member_id)?.username ??
          `Member ${loan.member_id}`,
        book: books.find((book) => book.id === loan.book_id)?.title ?? `Book ${loan.book_id}`,
      })),
    }
  }, [])
  const { data, loading, error, reload } = useAsyncLoad(
    loadLoans,
    emptyLoans,
    "Could not load loans",
  )

  return (
    <CrudPage
      title="Loans"
      description="A loan is a member signing out or buying a book."
      rows={data.rows}
      loading={loading}
      error={error}
      emptyLabel="No loans yet."
      columns={[
        { key: "member", label: "Member" },
        { key: "book", label: "Book" },
        { key: "kind", label: "Type", render: (row) => (row.kind === "sale" ? "Sale" : "Loan") },
        {
          key: "status",
          label: "Status",
          render: (row) => (row.status === "closed" ? "Closed" : "Open"),
        },
      ]}
      fields={[
        {
          name: "member_id",
          label: "Member",
          type: "select",
          required: true,
          options: data.members.map((member) => ({
            value: String(member.id),
            label: member.username,
          })),
        },
        {
          name: "book_id",
          label: "Book",
          type: "select",
          required: true,
          options: data.books.map((book) => ({ value: String(book.id), label: book.title })),
        },
        {
          name: "kind",
          label: "Type",
          type: "select",
          required: true,
          options: [
            { value: "loan", label: "Loan" },
            { value: "sale", label: "Sale" },
          ],
        },
        {
          name: "status",
          label: "Status",
          type: "select",
          required: true,
          options: [
            { value: "open", label: "Open" },
            { value: "closed", label: "Closed" },
          ],
        },
      ]}
      toForm={(row) => ({
        member_id: row ? String(row.member_id) : data.members[0] ? String(data.members[0].id) : "",
        book_id: row ? String(row.book_id) : data.books[0] ? String(data.books[0].id) : "",
        kind: row?.kind ?? "loan",
        status: row?.status ?? "open",
      })}
      onSave={async (values, row) => {
        const payload = {
          member_id: Number(values.member_id),
          book_id: Number(values.book_id),
          kind: values.kind as LoanKind,
          status: values.status as LoanStatus,
        }
        if (!payload.member_id || !payload.book_id) {
          throw new Error("Choose a member and a book")
        }
        if (row) {
          updateLoan(row.id, payload)
        } else {
          createLoan(payload)
        }
        reload()
      }}
      onDelete={async (row) => {
        deleteLoan(row.id)
        reload()
      }}
    />
  )
}
