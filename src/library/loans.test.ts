import { afterEach, expect, test } from "vitest"
import { createLoan, deleteLoan, listLoans, updateLoan } from "./loans.ts"

afterEach(() => {
  localStorage.clear()
})

test("loans can be created, updated, and deleted", () => {
  const created = createLoan({
    member_id: 1,
    book_id: 2,
    kind: "loan",
    status: "open",
  })

  expect(listLoans()).toHaveLength(1)
  expect(created.kind).toBe("loan")

  updateLoan(created.id, {
    member_id: 1,
    book_id: 2,
    kind: "sale",
    status: "closed",
  })
  expect(listLoans()[0]?.kind).toBe("sale")
  expect(listLoans()[0]?.status).toBe("closed")

  deleteLoan(created.id)
  expect(listLoans()).toEqual([])
})
