import { useCallback } from "react"
import { listAll } from "../api/listAll.ts"
import { usersService } from "../api/users.ts"
import { CrudPage } from "../components/CrudPage.tsx"
import { useAsyncLoad } from "../library/useAsyncLoad.ts"

export function MembersPage() {
  const loadMembers = useCallback((signal: AbortSignal) => listAll(usersService.list, signal), [])
  const {
    data: rows,
    loading,
    error,
    reload,
  } = useAsyncLoad(loadMembers, [], "Could not load members")

  return (
    <CrudPage
      title="Members"
      description="People who can borrow or buy books. These records come from the users API."
      rows={rows}
      loading={loading}
      error={error}
      emptyLabel="No members yet."
      columns={[
        { key: "username", label: "Username" },
        { key: "email", label: "Email" },
      ]}
      fields={[
        { name: "username", label: "Username", required: true },
        { name: "email", label: "Email", type: "email", required: true },
      ]}
      toForm={(row) => ({
        username: row?.username ?? "",
        email: row?.email ?? "",
      })}
      onSave={async (values, row) => {
        const payload = {
          username: values.username.trim(),
          email: values.email.trim(),
        }
        if (row) {
          await usersService.replace(row.id, payload)
        } else {
          await usersService.create(payload)
        }
        reload()
      }}
      onDelete={async (row) => {
        await usersService.delete(row.id)
        reload()
      }}
    />
  )
}
