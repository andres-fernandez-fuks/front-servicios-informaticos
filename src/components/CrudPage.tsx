import { useMemo, useState, type ReactNode } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Dialog from "@mui/material/Dialog"
import DialogActions from "@mui/material/DialogActions"
import DialogContent from "@mui/material/DialogContent"
import DialogTitle from "@mui/material/DialogTitle"
import IconButton from "@mui/material/IconButton"
import MenuItem from "@mui/material/MenuItem"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Table from "@mui/material/Table"
import TableBody from "@mui/material/TableBody"
import TableCell from "@mui/material/TableCell"
import TableContainer from "@mui/material/TableContainer"
import TableHead from "@mui/material/TableHead"
import TableRow from "@mui/material/TableRow"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"
import EditOutlinedIcon from "@mui/icons-material/EditOutlined"

export type CrudField = {
  name: string
  label: string
  type?: "text" | "email" | "select"
  required?: boolean
  options?: { value: string; label: string }[]
}

export type CrudColumn<T> = {
  key: string
  label: string
  render?: (row: T) => ReactNode
}

type CrudPageProps<T extends { id: number }> = {
  title: string
  description: string
  rows: T[]
  columns: CrudColumn<T>[]
  fields: CrudField[]
  loading?: boolean
  error?: string | null
  emptyLabel: string
  toForm: (row?: T) => Record<string, string>
  onSave: (values: Record<string, string>, row?: T) => Promise<void>
  onDelete: (row: T) => Promise<void>
}

export function CrudPage<T extends { id: number }>({
  title,
  description,
  rows,
  columns,
  fields,
  loading = false,
  error = null,
  emptyLabel,
  toForm,
  onSave,
  onDelete,
}: CrudPageProps<T>) {
  const [editing, setEditing] = useState<T | "new" | null>(null)
  const [values, setValues] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [pendingDelete, setPendingDelete] = useState<T | null>(null)

  const dialogTitle =
    editing === "new"
      ? `Add ${title.slice(0, -1).toLowerCase()}`
      : `Edit ${title.slice(0, -1).toLowerCase()}`

  const openCreate = () => {
    setEditing("new")
    setValues(toForm())
    setFormError(null)
  }

  const openEdit = (row: T) => {
    setEditing(row)
    setValues(toForm(row))
    setFormError(null)
  }

  const closeDialog = () => {
    if (!saving) {
      setEditing(null)
    }
  }

  const save = async () => {
    setSaving(true)
    setFormError(null)
    try {
      await onSave(values, editing === "new" || editing === null ? undefined : editing)
      setEditing(null)
    } catch (caught) {
      setFormError(caught instanceof Error ? caught.message : "Could not save this record")
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!pendingDelete) {
      return
    }

    setSaving(true)
    try {
      await onDelete(pendingDelete)
      setPendingDelete(null)
    } catch (caught) {
      setFormError(caught instanceof Error ? caught.message : "Could not delete this record")
    } finally {
      setSaving(false)
    }
  }

  const visibleRows = useMemo(() => rows, [rows])

  function cellText(row: T, key: string) {
    const value = (row as Record<string, unknown>)[key]
    return typeof value === "string" || typeof value === "number" ? String(value) : ""
  }

  return (
    <Stack spacing={2}>
      <Stack
        direction="row"
        sx={{ justifyContent: "space-between", alignItems: "flex-start", gap: 2 }}
      >
        <Box>
          <Typography variant="h4" component="h1">
            {title}
          </Typography>
          <Typography color="text.secondary">{description}</Typography>
        </Box>
        <Button variant="contained" onClick={openCreate}>
          Add
        </Button>
      </Stack>

      {error ? <Alert severity="error">{error}</Alert> : null}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.key}>{column.label}</TableCell>
              ))}
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((row) => (
              <TableRow key={row.id} hover>
                {columns.map((column) => (
                  <TableCell key={column.key}>
                    {column.render ? column.render(row) : cellText(row, column.key)}
                  </TableCell>
                ))}
                <TableCell align="right">
                  <IconButton
                    aria-label={`Edit ${title.slice(0, -1).toLowerCase()}`}
                    onClick={() => openEdit(row)}
                  >
                    <EditOutlinedIcon />
                  </IconButton>
                  <IconButton
                    aria-label={`Delete ${title.slice(0, -1).toLowerCase()}`}
                    onClick={() => setPendingDelete(row)}
                  >
                    <DeleteOutlinedIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            {!loading && visibleRows.length === 0 ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1}>{emptyLabel}</TableCell>
              </TableRow>
            ) : null}
            {loading ? (
              <TableRow>
                <TableCell colSpan={columns.length + 1}>Loading…</TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={editing !== null} onClose={closeDialog} fullWidth maxWidth="sm">
        <DialogTitle>{dialogTitle}</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {formError ? <Alert severity="error">{formError}</Alert> : null}
            {fields.map((field) => (
              <TextField
                key={field.name}
                label={field.label}
                type={field.type === "email" ? "email" : "text"}
                select={field.type === "select"}
                required={field.required}
                value={values[field.name] ?? ""}
                onChange={(event) =>
                  setValues((current) => ({ ...current, [field.name]: event.target.value }))
                }
                fullWidth
              >
                {field.options?.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            ))}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDialog}>Cancel</Button>
          <Button variant="contained" onClick={() => void save()} disabled={saving}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={pendingDelete !== null} onClose={() => setPendingDelete(null)}>
        <DialogTitle>Delete this record?</DialogTitle>
        <DialogContent>
          <Typography>This cannot be undone.</Typography>
          {formError && pendingDelete ? <Alert severity="error">{formError}</Alert> : null}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPendingDelete(null)}>Cancel</Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => void confirmDelete()}
            disabled={saving}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  )
}
