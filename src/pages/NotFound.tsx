import { Link } from 'react-router-dom'

// بتظهر لو المستخدم كتب رابط مش موجود (404)
export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-dark-soft">
      <h1 className="font-heading text-6xl font-bold text-brand">404</h1>
      <p className="text-white">Page not found</p>
      {/* Link بدل <a>: بينقل لصفحة تانية من غير ما يعمل reload للموقع */}
      <Link to="/" className="rounded-full bg-brand px-6 py-2 text-white">
        Back Home
      </Link>
    </section>
  )
}