import { Inter, Noto_Sans_Arabic } from "next/font/google"

// Placeholder typefaces until the personal brand is chosen. Swap them here; tokens.css maps them to roles.
const sans = Inter({ subsets: ["latin"], variable: "--font-latin", display: "swap" })
const arabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic", display: "swap" })

export const fontClasses = `${sans.variable} ${arabic.variable}`
