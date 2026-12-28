import { useState } from "react"
import "./DashboardPage.css"

type RecordCategory = "incidents" | "problems" | "changes"

const categoryLabels: Record<RecordCategory, string> = {
  incidents: "Incidents",
  problems: "Problems",
  changes: "Changes",
}

const categories: RecordCategory[] = ["incidents", "problems", "changes"]

export function DashboardPage() {
  const [category, setCategory] = useState<RecordCategory>("incidents")
  const label = categoryLabels[category]
  const lowerLabel = label.toLowerCase()

  return (
    <div className="dashboard">
      <section className="dashboard-card wide">
        <div className="card-heading">
          <div>
            <h1>{label} created per month over the last year</h1>
            <p>Total created in the last year: Not loaded</p>
          </div>
          <div className="category-toggle" role="group" aria-label="Record type">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {categoryLabels[item]}
              </button>
            ))}
          </div>
        </div>
        <div className="chart-placeholder">Chart coming later</div>
      </section>

      <section className="dashboard-card">
        <h2>{label} created by weekday</h2>
        <p>Busiest day: Not loaded</p>
        <div className="chart-placeholder">Chart coming later</div>
      </section>

      <section className="dashboard-card">
        <h2>Resolution ratio</h2>
        <p>Not loaded</p>
        <div className="chart-placeholder">Chart coming later</div>
      </section>

      <section className="dashboard-card">
        <h2>{label} solved by user (top 5)</h2>
        <p>Top solver: Not loaded</p>
        <div className="chart-placeholder">Chart coming later</div>
      </section>

      <section className="dashboard-card span-two">
        <h2>Items with the most {lowerLabel}</h2>
        <p>Top item: Not loaded</p>
        <div className="chart-placeholder">Chart coming later</div>
      </section>

      <section className="dashboard-card">
        <h2>Average resolution time</h2>
        <p>Average: Not loaded</p>
        <div className="chart-placeholder">Chart coming later</div>
      </section>
    </div>
  )
}
