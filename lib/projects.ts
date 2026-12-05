// Project content in English and Arabic. To add a project: put images in /public/work/<slug>/ and add an entry below.
// Projects with `blocks` get their own case-study page at /<lang>/work/<slug>; the rest show as cards only.
import type { T } from "@/lib/i18n"

export type Img = {
  src: string
  alt: T
  width: number
  height: number
  caption?: T
}

export type Block =
  | { kind: "text"; heading: T; body: T[] }
  | { kind: "image"; image: Img; wide?: boolean; narrow?: boolean }
  | { kind: "pair"; images: [Img, Img] }
  | { kind: "list"; heading: T; intro?: T; items: { label: T; value: string; swatch?: string }[] }
  | { kind: "bullets"; heading: T; items: T[] }
  | { kind: "sources"; heading: T; items: { text: string; href?: string }[] }

export type Project = {
  slug: string
  title: T
  subtitle: T
  year: string
  type: T
  location?: T
  status?: T
  summary?: T
  cover: Img
  /** Credits graduate schools ask for (e.g. Harvard GSD): course, tutor, individual or group, and his exact role. */
  credits?: { course?: T; tutor?: T; team?: T; role?: T }
  facts?: { label: T; value: T }[]
  blocks?: Block[]
}

const inbat = (name: string, alt: T, width = 2400, height = 1500, caption?: T): Img => ({
  src: `/work/inbat/${name}.jpg`,
  alt,
  width,
  height,
  caption,
})

export const projects: Project[] = [
  {
    slug: "inbat",
    title: { en: "INBAT", ar: "إنبات" },
    subtitle: {
      en: "Iraqi National Bureau for Agricultural & Territorial Rehabilitation",
      ar: "المكتب الوطني العراقي لإعادة التأهيل الزراعي والإقليمي",
    },
    year: "2026–27",
    type: { en: "Thesis · Agricultural research campus", ar: "مشروع تخرج · مجمّع بحثي زراعي" },
    location: { en: "Maysan, Iraq", ar: "ميسان، العراق" },
    status: { en: "Design development, in progress", ar: "قيد التطوير التصميمي" },
    summary: {
      en: "A national centre for agricultural and land rehabilitation on the Tigris in Maysan, organised as a seed-like system of research, training and community spaces under one continuous lattice canopy.",
      ar: "مركز وطني لإعادة تأهيل الأراضي الزراعية على نهر دجلة في ميسان، يُنظَّم كمنظومة تشبه البذرة من فضاءات البحث والتدريب والمجتمع تحت مظلة شبكية واحدة متصلة.",
    },
    cover: inbat("overall-east", {
      en: "Aerial view of INBAT: white two-storey masses linked by a fluid white lattice canopy, set in agricultural fields crossed by water channels",
      ar: "منظور جوي لمشروع إنبات: كتل بيضاء من طابقين تربطها مظلة شبكية بيضاء انسيابية وسط حقول زراعية تتخللها قنوات مائية",
    }),
    facts: [
      { label: { en: "Programme", ar: "البرنامج" }, value: { en: "Research, training, nursery, community housing", ar: "بحث، تدريب، مشاتل، سكن مجتمعي" } },
      { label: { en: "Site area", ar: "مساحة الموقع" }, value: { en: "129,498 m², on the Tigris", ar: "129,498 م²، على نهر دجلة" } },
      { label: { en: "Brief area", ar: "مساحة البرنامج" }, value: { en: "23,293 m² across nine zones", ar: "23,293 م² موزعة على تسع مناطق" } },
    ],
    credits: {
      course: { en: "Senior design thesis, University of Technology", ar: "مشروع التخرج، الجامعة التكنولوجية" },
      // CONFIRM with Mohammed: tutor's name, individual or group, and his role. Fields appear once filled in.
    },
    blocks: [
      {
        kind: "text",
        heading: { en: "Concept: the seed as a system", ar: "الفكرة: البذرة بوصفها منظومة" },
        body: [
          {
            en: "“The Regenerative Earth” reads the campus as a seed developing in four stages. Potential is the seed itself; Catalysis is the network of water channels; Germination is the woven mat and the mudhif, the reed guest-house of the southern marshes; Flourishing is the agricultural mosaic that spreads across the site.",
            ar: "تقرأ فكرة «الأرض المتجددة» المجمّع كبذرة تنمو على أربع مراحل: الكمون هو البذرة نفسها، والتحفيز هو شبكة القنوات المائية، والإنبات هو الحصير المنسوج والمضيف، بيت الضيافة القصبي في أهوار الجنوب، والازدهار هو الفسيفساء الزراعية الممتدة عبر الموقع.",
          },
          {
            en: "Each stage shapes part of the plan, from the channels that run between the buildings to the patchwork of fields around them.",
            ar: "وتشكّل كل مرحلة جزءًا من المخطط، من القنوات التي تجري بين المباني إلى رقعة الحقول المحيطة بها.",
          },
        ],
      },
      {
        kind: "image",
        image: inbat(
          "phase-07",
          { en: "Overall massing in its agricultural mosaic, showing the canopy over the central water court", ar: "التكوين الكتلي العام وسط الفسيفساء الزراعية، وتظهر المظلة فوق الفناء المائي المركزي" },
          2400,
          1500,
          { en: "Overall massing within the agricultural mosaic.", ar: "التكوين الكتلي العام ضمن الفسيفساء الزراعية." },
        ),
      },
      {
        kind: "text",
        heading: { en: "Massing", ar: "التكوين الكتلي" },
        body: [
          {
            en: "Soft, pebble-like masses gather around a central water court. Most are two storeys (roof at +8.40 m); the triangular mass at the main entrance rises to three (+12.60 m). Bridging masses carry floors across the water channels on round cores, and a fluid bridge neck joins the north-west group to the north-east block at first-floor level.",
            ar: "تتجمع كتل ناعمة تشبه الحصى حول فناء مائي مركزي. معظمها من طابقين (السطح عند منسوب +8.40 م)، بينما ترتفع الكتلة المثلثة عند المدخل الرئيسي إلى ثلاثة طوابق (+12.60 م). وتمتد كتل جسرية فوق القنوات المائية محمولة على أنوية دائرية، ويربط عنق جسري انسيابي المجموعة الشمالية الغربية بالكتلة الشمالية الشرقية عند مستوى الطابق الأول.",
          },
        ],
      },
      {
        kind: "pair",
        images: [
          inbat("overall-aerial", { en: "Low aerial view across the masses and canopy towards the river", ar: "منظور جوي منخفض عبر الكتل والمظلة باتجاه النهر" }, 2400, 1370),
          inbat("canopy-court", { en: "View over the roofs to the lattice canopy above the central pool court", ar: "منظر فوق السطوح نحو المظلة الشبكية أعلى فناء البركة المركزي" }),
        ],
      },
      {
        kind: "text",
        heading: { en: "Canopy", ar: "المظلة" },
        body: [
          {
            en: "A single, continuous white lattice, developed from a 3D-printed study model, floats at least four metres above the roofs. It rests on 23 splayed legs with concrete footings, covers about 9,000 m², and stitches the separate masses into one campus while shading the open ground between them.",
            ar: "شبكة بيضاء واحدة متصلة، طُوّرت من نموذج دراسي مطبوع ثلاثي الأبعاد، تعلو السطوح بأربعة أمتار على الأقل. ترتكز على 23 ساقًا مائلة بقواعد خرسانية، وتغطي نحو 9,000 م²، فتربط الكتل المنفصلة في مجمّع واحد وتظلّل الساحات المفتوحة بينها.",
          },
        ],
      },
      {
        kind: "text",
        heading: { en: "Entrance", ar: "المدخل" },
        body: [
          {
            en: "At the main entrance the ground floor of the southern pair is carved away to form a public plaza. Low stepped landscape ribs with planted beds lead visitors along a paved walk into the central court, framed by the three-storey front mass.",
            ar: "عند المدخل الرئيسي يُقتطع الطابق الأرضي من الكتلتين الجنوبيتين لتشكيل ساحة عامة. وتقود أضلاع مدرّجة منخفضة تتخللها أحواض مزروعة الزوار عبر ممر مرصوف إلى الفناء المركزي، تؤطرها الكتلة الأمامية ذات الطوابق الثلاثة.",
          },
        ],
      },
      {
        kind: "image",
        image: inbat(
          "entry-approach",
          { en: "Approach to the main entrance under the canopy, with stepped planted terraces between the masses", ar: "الاقتراب من المدخل الرئيسي تحت المظلة، مع مصاطب مزروعة مدرّجة بين الكتل" },
          2400,
          1500,
          { en: "Approach to the main entrance.", ar: "الاقتراب من المدخل الرئيسي." },
        ),
      },
      {
        kind: "pair",
        images: [
          inbat("entry-aerial", { en: "Aerial view of the carved entrance plaza and its stepped landscape ribs", ar: "منظور جوي لساحة المدخل المقتطعة وأضلاعها المدرّجة" }),
          inbat("entry-terraces", { en: "Stepped landscape terraces leading into the central court", ar: "مصاطب مدرّجة تقود إلى الفناء المركزي" }),
        ],
      },
      {
        kind: "list",
        heading: { en: "Programme", ar: "البرنامج" },
        intro: {
          en: "Nine zones, 23,293 m² gross floor area in the brief. Propagation and nursery is mostly outdoors.",
          ar: "تسع مناطق بمساحة طابقية إجمالية قدرها 23,293 م² وفق البرنامج. ويقع الإكثار والمشاتل في الهواء الطلق في معظمه.",
        },
        items: [
          { label: { en: "Z1 Public & Institutional", ar: "Z1 العام والمؤسسي" }, value: "4,862 m²", swatch: "#e8901a" },
          { label: { en: "Z2 Research", ar: "Z2 البحث" }, value: "3,200 m²", swatch: "#4f9fd6" },
          { label: { en: "Z3 Propagation & Nursery", ar: "Z3 الإكثار والمشاتل" }, value: "1,308 m²", swatch: "#7e9a2e" },
          { label: { en: "Z4 Rehabilitation & Experimental", ar: "Z4 إعادة التأهيل والتجريب" }, value: "132 m²", swatch: "#9dba45" },
          { label: { en: "Z5 Productive Agriculture", ar: "Z5 الزراعة الإنتاجية" }, value: "1,070 m²", swatch: "#c2a14a" },
          { label: { en: "Z6 Training & Education", ar: "Z6 التدريب والتعليم" }, value: "3,406 m²", swatch: "#b07cc6" },
          { label: { en: "Z7 Community & Temporary Housing", ar: "Z7 المجتمع والسكن المؤقت" }, value: "6,946 m²", swatch: "#d9730d" },
          { label: { en: "Z8 Water & Energy", ar: "Z8 المياه والطاقة" }, value: "869 m²", swatch: "#5fb3b3" },
          { label: { en: "Z9 Operations & Services", ar: "Z9 التشغيل والخدمات" }, value: "1,501 m²", swatch: "#8e9087" },
        ],
      },
      {
        kind: "image",
        wide: true,
        image: inbat(
          "section-a",
          {
            en: "Longitudinal section A–A through the west group, the pool court and the east wing, showing floor levels and the lattice canopy",
            ar: "المقطع الطولي A–A عبر المجموعة الغربية وفناء البركة والجناح الشرقي، ويُظهر مناسيب الطوابق والمظلة الشبكية",
          },
          3000,
          347,
          { en: "Section A–A, longitudinal, looking south.", ar: "المقطع A–A، طولي، باتجاه الجنوب." },
        ),
      },
    ],
  },
  {
    slug: "primary-school",
    title: { en: "Primary School", ar: "مدرسة ابتدائية" },
    subtitle: { en: "Community primary school", ar: "مدرسة ابتدائية مجتمعية" },
    year: "2025",
    type: { en: "Community", ar: "مجتمعي" },
    cover: {
      src: "/work/primary-school/cover.jpg",
      alt: { en: "Rendering of the community primary school project", ar: "منظور لمشروع المدرسة الابتدائية المجتمعية" },
      width: 1280,
      height: 720,
    },
  },
  {
    slug: "tedx-baghdad",
    title: { en: "Booth Exhibition", ar: "جناح معرض" },
    subtitle: { en: "Exhibition booth for TEDxBaghdad", ar: "جناح معرض لفعالية TEDxBaghdad" },
    year: "2024",
    type: { en: "Exhibition · TEDxBaghdad", ar: "معرض · TEDxBaghdad" },
    cover: {
      src: "/work/tedx-baghdad/cover.jpg",
      alt: { en: "Exhibition booth designed for TEDxBaghdad", ar: "جناح معرض صُمّم لفعالية TEDxBaghdad" },
      width: 1280,
      height: 720,
    },
  },
]

export const caseStudies = projects.filter((p) => p.blocks?.length)

export function getProject(slug: string) {
  return caseStudies.find((p) => p.slug === slug)
}
