import { nextId, readStore, writeStore } from "./storage.ts"

export type LoanKind = "loan" | "sale"
export type LoanStatus = "open" | "closed"

export type Loan = {
  id: number
  member_id: number
  book_id: number
  kind: LoanKind
  status: LoanStatus
  created_at: string
}

export type LoanWrite = {
  member_id: number
  book_id: number
  kind: LoanKind
  status: LoanStatus
}

const storeKey = "admin.loans"

export function listLoans() {
  return readStore<Loan[]>(storeKey, [])
}

export function createLoan(data: LoanWrite) {
  const loans = listLoans()
  const loan: Loan = {
    id: nextId(loans),
    ...data,
    created_at: new Date().toISOString(),
  }
  writeStore(storeKey, [...loans, loan])
  return loan
}

export function updateLoan(id: number, data: LoanWrite) {
  const loans = listLoans()
  const next = loans.map((loan) => (loan.id === id ? { ...loan, ...data } : loan))
  writeStore(storeKey, next)
  return next.find((loan) => loan.id === id)
}

export function deleteLoan(id: number) {
  writeStore(
    storeKey,
    listLoans().filter((loan) => loan.id !== id),
  )
}
