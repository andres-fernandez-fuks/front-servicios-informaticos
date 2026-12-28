import { Link } from "react-router"
import { homePath } from "../app/routes.tsx"
import "./NotFoundPage.css"

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h1>Page not found</h1>
      <p>That address is not part of this app.</p>
      <Link to={homePath}>Back to the dashboard</Link>
    </section>
  )
}
