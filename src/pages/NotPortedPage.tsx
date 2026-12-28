type NotPortedPageProps = {
  title: string
}

export function NotPortedPage({ title }: NotPortedPageProps) {
  return (
    <section className="status-page">
      <h1>{title}</h1>
      <p>This page has not been ported yet.</p>
    </section>
  )
}
