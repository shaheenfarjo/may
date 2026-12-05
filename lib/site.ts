// Site-wide facts about Mohammed, in English and Arabic. Edit here; every page, metadata and the sitemap read from this file.
// Anything marked CONFIRM still needs Mohammed's input. Arabic text approved Dec 2026.
import type { T } from "@/lib/i18n"

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const site = {
  name: { en: "Mohammed Ali Yassin", ar: "محمد علي ياسين" } satisfies T,
  shortName: "MAY",
  title: { en: "Mohammed Ali Yassin · Architecture", ar: "محمد علي ياسين · عمارة" } satisfies T,
  description: {
    en: "Architecture portfolio of Mohammed Ali Yassin, a senior-year student at the University of Technology, Baghdad. Selected work includes INBAT, a regenerative agricultural campus on the Tigris in Maysan.",
    ar: "ملف أعمال محمد علي ياسين، طالب المرحلة الأخيرة في قسم العمارة بالجامعة التكنولوجية في بغداد. من أعماله المختارة «إنبات»، مجمّع زراعي تجديدي على نهر دجلة في ميسان.",
  } satisfies T,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  location: { en: "Baghdad, Iraq", ar: "بغداد، العراق" } satisfies T,
  // Delivered through Cloudflare Email Routing on mohammedaliyassin.com.
  email: "hello@mohammedaliyassin.com",
  // Profile URL once Mohammed sets up LinkedIn; the link appears on About and in the footer automatically.
  linkedin: null as string | null,
  // Portrait in /public (e.g. "/portrait.jpg", 4:5) once taken; it appears on About automatically.
  portrait: null as { src: string; width: number; height: number } | null,
  social: [
    { label: { en: "Instagram", ar: "إنستغرام" }, href: "https://www.instagram.com/mohammed.ali.yassin" },
    { label: { en: "Behance", ar: "بيهانس" }, href: "https://www.behance.net/mohammedaliyassin" },
  ],
  // CV per language, in /public. Draft: replace the files (same names) when the CV thread updates them.
  cvPath: { en: "/Yassin_CV_EN.pdf", ar: "/Yassin_CV_AR.pdf" } as T | null,
  // Short sample portfolio PDF in /public once it exists; the full portfolio is sent by email on request (decision D165).
  portfolioPath: null as string | null,
}

// Short statement used on the home page. English is the positioning line from Mohammed's INBAT playbook (Drive).
export const intro: T = {
  en: "Architecture student designing climate-responsive, regenerative places for Iraq.",
  ar: "طالب عمارة يصمّم أماكن متجددة تستجيب للمناخ في العراق.",
}

type Entry = { period: T; title: T; detail?: T }

export const about: { bio: T[]; education: Entry[]; experience: Entry[]; tools: string[] } = {
  // English from Mohammed's previous site text, lightly edited; edit freely.
  bio: [
    {
      en: "I am a senior architecture student at the University of Technology in Baghdad and an active member of the Archi Youth Community.",
      ar: "أنا طالب في المرحلة الأخيرة بقسم العمارة في الجامعة التكنولوجية ببغداد، وعضو فاعل في مجتمع المعماريين الشباب (Archi Youth Community).",
    },
    {
      en: "I work at the crossroads of architecture, design and art, and treat experimentation as a method. My thesis, INBAT, applies that approach to agriculture, water and land rehabilitation in southern Iraq.",
      ar: "أعمل عند تقاطع العمارة والتصميم والفن، وأتخذ من التجريب منهجًا. ويطبّق مشروع تخرّجي «إنبات» هذا النهج على الزراعة والمياه وإعادة تأهيل الأراضي في جنوب العراق.",
    },
  ],
  education: [
    {
      period: { en: "Current", ar: "حاليًا" },
      title: { en: "Department of Architecture, University of Technology", ar: "قسم العمارة، الجامعة التكنولوجية" },
      detail: { en: "Senior year, Group E. Thesis: INBAT (2026–27).", ar: "المرحلة الأخيرة، المجموعة E. مشروع التخرج: «إنبات» للعام الدراسي 2026–2027." },
    },
  ],
  experience: [
    {
      period: { en: "2024", ar: "2024" },
      title: { en: "Exhibition booth, TEDxBaghdad", ar: "جناح معرض، TEDxBaghdad" },
      detail: { en: "Design of the event's exhibition booth.", ar: "تصميم جناح المعرض الخاص بالفعالية." },
    },
    {
      period: { en: "Ongoing", ar: "مستمر" },
      title: { en: "Marketing Specialist, Archi Youth Community (AYC)", ar: "أخصائي تسويق، مجتمع المعماريين الشباب (AYC)" },
      detail: {
        en: "Planned the 15-day campaign (Nov 2026) for the AYC talk “What Precedes Architecture” with the Iraqi Engineers Union.",
        ar: "أعدّ الحملة التسويقية (15 يومًا، تشرين الثاني 2026) لجلسة AYC «ما الذي يسبق العمارة» بالتعاون مع نقابة المهندسين العراقية."
      },
    },
  ],
  // CONFIRM: only tools evidenced in his work are listed. Mohammed to add the rest.
  tools: ["Canva", "Rhinoceros 3D"],
}

/** Public profiles shown in the footer, on About and in structured data (LinkedIn first once set). */
export const profiles = (): { label: T; href: string }[] => [
  ...(site.linkedin ? [{ label: { en: "LinkedIn", ar: "لينكدإن" }, href: site.linkedin }] : []),
  ...site.social,
]
