import type { Metadata } from "next"
import Link from "next/link"
import { fontClasses } from "@/lib/fonts"
import "./tokens.css"
import "./globals.css"

export const metadata: Metadata = { title: "404 · Page not found", robots: { index: false } }

export default function GlobalNotFound() {
  return (
    <html lang="en-GB" className={fontClasses}>
      <body>
        <main id="main" className="wrap page-head">
          <p className="eyebrow">404</p>
          <h1 className="page-title">
            Page not found · <span lang="ar" dir="rtl">الصفحة غير موجودة</span>
          </h1>
          <p>
            <Link href="/en">Home</Link> · <Link href="/ar" lang="ar">الرئيسية</Link>
          </p>
        </main>
      </body>
    </html>
  )
}
