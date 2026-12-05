"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { htmlLang, type Locale, ui } from "@/lib/i18n"

// Links to the same page in the other language.
export function LocaleSwitch({ lang }: { lang: Locale }) {
  const pathname = usePathname() ?? `/${lang}`
  const other: Locale = lang === "en" ? "ar" : "en"
  const target = pathname.replace(new RegExp(`^/${lang}(?=/|$)`), `/${other}`)
  return (
    <Link href={target} hrefLang={other} lang={htmlLang(other)} aria-label={ui.switchLabel[lang]} className="locale-switch">
      {ui.switchTo[lang]}
    </Link>
  )
}
