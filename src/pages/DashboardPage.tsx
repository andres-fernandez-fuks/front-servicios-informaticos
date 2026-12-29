import { useEffect, useState } from "react"
import Alert from "@mui/material/Alert"
import Box from "@mui/material/Box"
import Paper from "@mui/material/Paper"
import Stack from "@mui/material/Stack"
import Typography from "@mui/material/Typography"
import { useTheme } from "@mui/material/styles"
import { BarChart } from "@mui/x-charts/BarChart"
import { LineChart } from "@mui/x-charts/LineChart"
import { PieChart } from "@mui/x-charts/PieChart"
import { booksService } from "../api/books.ts"
import { ApiError } from "../api/errors.ts"
import { listAll } from "../api/listAll.ts"
import type { Book, User } from "../api/types.ts"
import { usersService } from "../api/users.ts"
import { mergeAuthors } from "../library/authors.ts"
import { listLoans, type Loan } from "../library/loans.ts"
import "./DashboardPage.css"

type DashboardData = {
  members: User[]
  books: Book[]
  loans: Loan[]
}

export function DashboardPage() {
  const theme = useTheme()
  const chart = theme.vars?.palette.chart ?? theme.palette.chart
  const chartColors = [chart[1], chart[2], chart[3], chart[4]]
  const [data, setData] = useState<DashboardData>({ members: [], books: [], loans: [] })
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const [members, books] = await Promise.all([
          listAll(usersService.list, controller.signal),
          listAll(booksService.list, controller.signal),
        ])
        mergeAuthors(books.map((book) => book.author))
        setData({ members, books, loans: listLoans() })
        setError(null)
      } catch (caught) {
        if (controller.signal.aborted) {
          return
        }
        setData({ members: [], books: [], loans: listLoans() })
        setError(caught instanceof ApiError ? caught.message : "Could not load dashboard data")
      }
    }

    void load()
    return () => controller.abort()
  }, [])

  const booksByAuthor = countBy(data.books.map((book) => book.author))
  const loansByDay = countLoansByDay(data.loans)
  const openLoans = data.loans.filter((loan) => loan.status === "open").length
  const sales = data.loans.filter((loan) => loan.kind === "sale").length
  const loans = data.loans.filter((loan) => loan.kind === "loan").length

  return (
    <section className="dashboard">
      <Typography variant="h4" component="h1">
        Dashboard
      </Typography>
      <Typography color="text.secondary">
        Library activity across members, books, and loans.
      </Typography>
      {error ? <Alert severity="error">{error}</Alert> : null}

      <Box className="dashboard-stats">
        <StatCard label="Members" value={data.members.length} />
        <StatCard label="Books" value={data.books.length} />
        <StatCard label="Authors" value={booksByAuthor.labels.length} />
        <StatCard label="Open loans" value={openLoans} />
      </Box>

      <Box className="dashboard-charts">
        <Paper className="dashboard-chart">
          <Typography variant="h6">Books by author</Typography>
          <BarChart
            height={220}
            xAxis={[
              {
                data: booksByAuthor.labels.length ? booksByAuthor.labels : ["None"],
                scaleType: "band",
                categoryGapRatio: 0.55,
              },
            ]}
            colors={[chartColors[0]]}
            series={[
              { data: booksByAuthor.labels.length ? booksByAuthor.values : [0], label: "Books" },
            ]}
          />
        </Paper>
        <Paper className="dashboard-chart">
          <Typography variant="h6">Loans and sales</Typography>
          {loans + sales === 0 ? (
            <p className="dashboard-empty">No loans yet.</p>
          ) : (
            <PieChart
              height={220}
              colors={[chartColors[0], chartColors[1]]}
              series={[
                {
                  data: [
                    { id: 0, value: loans, label: "Loans" },
                    { id: 1, value: sales, label: "Sales" },
                  ],
                },
              ]}
            />
          )}
        </Paper>
        <Paper className="dashboard-chart dashboard-chart-wide">
          <Typography variant="h6">Loans over time</Typography>
          <LineChart
            height={220}
            xAxis={[{ data: loansByDay.labels, scaleType: "point" }]}
            colors={[chartColors[1]]}
            series={[{ data: loansByDay.values, label: "Loans", area: true }]}
          />
        </Paper>
      </Box>
    </section>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <Paper className="dashboard-stat">
      <Stack spacing={0.5} sx={{ alignItems: "center" }}>
        <Typography color="text.secondary">{label}</Typography>
        <Typography variant="h4">{value}</Typography>
      </Stack>
    </Paper>
  )
}

function countBy(values: string[]) {
  const counts = new Map<string, number>()
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1)
  }

  return {
    labels: [...counts.keys()],
    values: [...counts.values()],
  }
}

function countLoansByDay(loans: Loan[]) {
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    date.setDate(date.getDate() - (6 - index))
    return date
  })

  return {
    labels: days.map((day) => day.toLocaleDateString("en-US", { month: "short", day: "numeric" })),
    values: days.map((day) => {
      const next = new Date(day)
      next.setDate(day.getDate() + 1)
      return loans.filter((loan) => {
        const created = new Date(loan.created_at)
        return created >= day && created < next
      }).length
    }),
  }
}
