export const locales = ["en", "ar"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

/** A piece of text in every locale. */
export type T = Record<Locale, string>

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v)
export const dir = (l: Locale) => (l === "ar" ? "rtl" : "ltr")
export const htmlLang = (l: Locale) => (l === "ar" ? "ar" : "en-GB")
export const ogLocale = (l: Locale) => (l === "ar" ? "ar_IQ" : "en_GB")

/** Path for a locale, e.g. href("ar", "/about") → "/ar/about". */
export const href = (l: Locale, path = "") => `/${l}${path}`

/** hreflang alternates for a path shared by every locale. */
export const languages = (path = "") => ({
  ...Object.fromEntries(locales.map((l) => [l, href(l, path)])),
  "x-default": href(defaultLocale, path),
})

export const ui = {
  work: { en: "Work", ar: "الأعمال" },
  about: { en: "About", ar: "نبذة" },
  research: { en: "Research", ar: "البحث" },
  portraitAlt: { en: "Portrait of Mohammed Ali Yassin", ar: "صورة شخصية لمحمد علي ياسين" },
  contact: { en: "Contact", ar: "تواصل" },
  selectedWork: { en: "Selected work", ar: "أعمال مختارة" },
  skip: { en: "Skip to content", ar: "انتقل إلى المحتوى" },
  newTab: { en: "(opens in a new tab)", ar: "(يفتح في نافذة جديدة)" },
  email: { en: "Email", ar: "البريد الإلكتروني" },
  location: { en: "Location", ar: "الموقع" },
  year: { en: "Year", ar: "السنة" },
  status: { en: "Status", ar: "الحالة" },
  allWork: { en: "All work", ar: "كل الأعمال" },
  next: { en: "Next", ar: "التالي" },
  education: { en: "Education", ar: "التعليم" },
  experience: { en: "Experience", ar: "الخبرة" },
  tools: { en: "Tools", ar: "البرامج" },
  portfolio: { en: "Download sample portfolio (PDF)", ar: "تحميل نموذج من ملف الأعمال (PDF)" },
  portfolioFull: { en: "Full portfolio available by email on request.", ar: "ملف الأعمال الكامل متاح عبر البريد الإلكتروني عند الطلب." },
  imageCredit: { en: "© Mohammed Ali Yassin", ar: "© محمد علي ياسين" },
  rights: { en: "All work and images © Mohammed Ali Yassin. All rights reserved.", ar: "جميع الأعمال والصور © محمد علي ياسين. جميع الحقوق محفوظة." },
  privacy: {
    en: "This site uses cookie-free, anonymous visitor statistics (Vercel Web Analytics). Emails you send are used only to reply to you.",
    ar: "يستخدم هذا الموقع إحصاءات زوار مجهولة الهوية ومن دون ملفات تعريف الارتباط (Vercel Web Analytics). وتُستخدم الرسائل التي ترسلها للرد عليك فقط.",
  },
  course: { en: "Course", ar: "المادة" },
  tutor: { en: "Tutor", ar: "المشرف" },
  team: { en: "Team", ar: "الفريق" },
  role: { en: "Role", ar: "الدور" },
  cv: { en: "Download CV (PDF)", ar: "تحميل السيرة الذاتية (PDF)" },
  openImage: { en: "Open full-size image", ar: "فتح الصورة بالحجم الكامل" },
  notFound: { en: "Page not found", ar: "الصفحة غير موجودة" },
  backHome: { en: "Back to the home page", ar: "العودة إلى الصفحة الرئيسية" },
  switchTo: { en: "العربية", ar: "English" },
  switchLabel: { en: "اقرأ الموقع بالعربية", ar: "Read this site in English" },
  projectNav: { en: "Project navigation", ar: "التنقل بين المشاريع" },
  primary: { en: "Primary", ar: "الرئيسية" },
  aboutDescription: { en: "Education, experience and contact.", ar: "التعليم والخبرة ومعلومات التواصل." },
} satisfies Record<string, T>
