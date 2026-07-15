import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="content-section not-found">
      <h2>404</h2>
      <p>This page doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </section>
  )
}
