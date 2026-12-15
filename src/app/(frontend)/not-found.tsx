import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: '60vh' }}>
      <div className="page-hero__bar" aria-hidden />
      <div className="wrap">
        <span className="eyebrow">Page not found</span>
        <h1>We couldn’t find <em>that page.</em></h1>
        <p className="lead">It may have moved when we refreshed our website. Try one of these instead.</p>
        <div className="hero__actions">
          <Link href="/" className="btn">Go to the homepage <span className="arrow">→</span></Link>
          <Link href="/insights" className="btn btn--ghost">Read our insights</Link>
          <Link href="/#contact" className="btn btn--ghost">Contact us</Link>
        </div>
      </div>
    </section>
  )
}
