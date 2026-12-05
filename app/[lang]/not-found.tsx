import Link from "next/link"

// Rendered inside the locale layout; bilingual because the segment's locale isn't available here.
export default function NotFound() {
  return (
    <section className="wrap page-head">
      <p className="eyebrow">404</p>
      <h1 className="page-title">
        Page not found · <span lang="ar">الصفحة غير موجودة</span>
      </h1>
      <p>
        <Link href="/en">Home</Link> · <Link href="/ar" lang="ar">الرئيسية</Link>
      </p>
    </section>
  )
}
