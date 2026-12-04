// Research page: Mohammed's site study for INBAT (climate, water and displacement in Maysan).
// Figures follow the fact-checked list in the project's research file: always say "relative to population" for Maysan,
// and "55.5% desert or threatened by desertification" for Iraq (never "55–60% desertified").
import type { T } from "@/lib/i18n"
import type { Block, Img } from "@/lib/projects"

const fig = (name: string, width: number, height: number, alt: T, caption: T): Img => ({
  src: `/research/${name}.png`,
  width,
  height,
  alt,
  caption,
})

export const research: { title: T; subtitle: T; summary: T; blocks: Block[] } = {
  title: { en: "Research", ar: "البحث" },
  subtitle: {
    en: "Climate, water and displacement in Maysan: the site study behind INBAT",
    ar: "المناخ والمياه والنزوح في ميسان: دراسة الموقع التي يقوم عليها مشروع «إنبات»",
  },
  summary: {
    en: "Before designing INBAT, I analysed daily records from Maysan's agrometeorological stations and IOM displacement data to understand what the site demands. The findings set the building's orientation, water strategy and programme.",
    ar: "قبل تصميم «إنبات» حلّلتُ السجلات اليومية لمحطات الأرصاد الزراعية في ميسان وبيانات المنظمة الدولية للهجرة عن النزوح، لفهم ما يتطلبه الموقع. وقد حدّدت النتائج توجيه المبنى واستراتيجية المياه والبرنامج.",
  },
  blocks: [
    {
      kind: "text",
      heading: { en: "Heat", ar: "الحرارة" },
      body: [
        {
          en: "At the Al-Salam station, mean daily maxima reach about 46 °C in July and August and the record is 49.7 °C. About 128 days a year reach 40 °C and about 64 reach 45 °C. Greenhouse cooling, outdoor work hours and visitor routes have to be designed for these days, not for the monthly mean.",
          ar: "في محطة السلام يبلغ متوسط الحرارة العظمى اليومية نحو 46 °م في تموز وآب، وأعلى قيمة مسجلة 49.7 °م. ويصل نحو 128 يومًا في السنة إلى 40 °م، ونحو 64 يومًا إلى 45 °م. لذا يجب أن يُصمَّم تبريد البيوت الزجاجية وساعات العمل في الهواء الطلق ومسارات الزوار لهذه الأيام، لا للمتوسط الشهري.",
        },
      ],
    },
    {
      kind: "image",
      image: fig(
        "heat-days",
        2000,
        1082,
        {
          en: "Bar chart of extreme-heat days per month at Al-Salam station: days at or above 40 °C from April to September, peaking at 31 in July and August; days at or above 45 °C peaking at 26 in August",
          ar: "مخطط أعمدة لأيام الحر الشديد شهريًا في محطة السلام: أيام تبلغ 40 °م أو أكثر من نيسان إلى أيلول، تبلغ ذروتها 31 يومًا في تموز وآب، وأيام تبلغ 45 °م أو أكثر تبلغ ذروتها 26 يومًا في آب",
        },
        { en: "Extreme-heat days per month, Al-Salam station.", ar: "أيام الحر الشديد شهريًا، محطة السلام." },
      ),
    },
    {
      kind: "text",
      heading: { en: "Water", ar: "المياه" },
      body: [
        {
          en: "Rain is about 105 mm a year and falls only between November and April. Evaporation is about 2,130 mm a year, roughly twenty times the rain, leaving a deficit of about 2,026 mm. Irrigation has to come from the Tigris and recycled water, and open water on the site has to be shaded.",
          ar: "يبلغ المطر نحو 105 ملم سنويًا ولا يهطل إلا بين تشرين الثاني ونيسان، بينما يبلغ التبخر نحو 2,130 ملم سنويًا، أي قرابة عشرين ضعف المطر، فيبقى عجز قدره نحو 2,026 ملم. لذا يجب أن يأتي الري من نهر دجلة والمياه المعاد تدويرها، وأن تُظلَّل المسطحات المائية المكشوفة في الموقع.",
        },
      ],
    },
    {
      kind: "image",
      image: fig(
        "rain-evaporation",
        2000,
        1189,
        {
          en: "Monthly rainfall against evaporation at Al-Salam station: evaporation peaks at 288 mm in June while rainfall never exceeds 44 mm; annual rainfall about 105 mm, evaporation about 2,131 mm, a water deficit of about 2,026 mm a year",
          ar: "المطر الشهري مقابل التبخر في محطة السلام: يبلغ التبخر ذروته 288 ملم في حزيران بينما لا يتجاوز المطر 44 ملم، والمطر السنوي نحو 105 ملم والتبخر نحو 2,131 ملم، بعجز مائي قدره نحو 2,026 ملم سنويًا",
        },
        { en: "Rainfall against evaporation: the water deficit.", ar: "المطر مقابل التبخر: العجز المائي." },
      ),
    },
    {
      kind: "text",
      heading: { en: "Wind and sun", ar: "الرياح والشمس" },
      body: [
        {
          en: "Wind comes mostly from the west and west-north-west, at low mean speeds of 2–3 m/s but with spring gusts up to 26 m/s. Mean daily radiation is about 5.6 kWh/m². The site therefore needs a tree windbreak on its west edge, courtyards and shaded corridors for cross-ventilation, and solar power rather than wind as its main energy source.",
          ar: "تهب الرياح غالبًا من الغرب والغرب الشمالي الغربي بسرعات متوسطة منخفضة بين 2 و3 م/ث، لكن هباتها الربيعية تصل إلى 26 م/ث. ويبلغ متوسط الإشعاع اليومي نحو 5.6 كيلوواط ساعة/م². لذا يحتاج الموقع إلى مصدّ أشجار على حافته الغربية، وأفنية وممرات مظللة للتهوية المستعرضة، وإلى الطاقة الشمسية بدل طاقة الرياح مصدرًا رئيسيًا للطاقة.",
        },
      ],
    },
    {
      kind: "image",
      image: fig(
        "wind-rose",
        2000,
        1010,
        {
          en: "Three wind roses for Al-Salam station, annual, summer and winter, all dominated by winds from the west and west-north-west",
          ar: "ثلاث وردات رياح لمحطة السلام، سنوية وصيفية وشتوية، تغلب عليها جميعًا الرياح الغربية والغربية الشمالية الغربية",
        },
        { en: "Wind rose: direction the wind blows from.", ar: "وردة الرياح: الاتجاه الذي تهب منه الرياح." },
      ),
    },
    {
      kind: "text",
      heading: { en: "Displacement", ar: "النزوح" },
      body: [
        {
          en: "Water loss in southern Iraq is driving families off the land. In IOM's December 2022 count, Maysan hosted the most climate-displaced families relative to its population (26.4 per 10,000 residents) and also lost the most (28.7 per 10,000). Thi-Qar sends more families in absolute numbers, but Maysan is the only governorate in the top two as both a source and a destination.",
          ar: "يدفع شحّ المياه في جنوب العراق العائلات إلى ترك أراضيها. ففي إحصاء المنظمة الدولية للهجرة لكانون الأول 2022 استضافت ميسان أكبر عدد من العائلات النازحة بسبب المناخ نسبةً إلى عدد سكانها (26.4 عائلة لكل 10,000 نسمة)، وكانت أيضًا الأكثر خسارة لسكانها (28.7 لكل 10,000). وتبقى ذي قار مصدر العدد الأكبر من العائلات بالأرقام المطلقة، لكن ميسان هي المحافظة الوحيدة بين الأولى والثانية مصدرًا ووجهةً معًا.",
        },
      ],
    },
    {
      kind: "image",
      image: fig(
        "displacement-per-10000",
        2000,
        1476,
        {
          en: "Map of southern and central Iraq shaded by climate-displaced families hosted per 10,000 residents, with Maysan highest at 26.4 hosted and 28.7 displaced from",
          ar: "خريطة لجنوب العراق ووسطه ملوّنة حسب عدد العائلات النازحة بسبب المناخ المستضافة لكل 10,000 نسمة، وتتصدرها ميسان بـ26.4 عائلة مستضافة و28.7 عائلة نازحة منها",
        },
        { en: "Climate displacement relative to population, December 2022.", ar: "النزوح المناخي نسبةً إلى عدد السكان، كانون الأول 2022." },
      ),
    },
    {
      kind: "text",
      heading: { en: "From drought to the city", ar: "من الجفاف إلى المدينة" },
      body: [
        {
          en: "Fields, reed beds and buffalo pasture all depend on the same marsh water, and land is both home and job, so a drought takes a family's income at once. IOM finds that 83% of climate-displaced families stay within their governorate and 63% move to urban areas. In Maysan the main flow runs from Qal'at Saleh to Amara, 1,597 families in September 2025. The INBAT site at Abu Shteib sits beside Amara, at the end of that flow.",
          ar: "تعتمد الحقول ومواقع القصب ومراعي الجاموس جميعها على مياه الأهوار نفسها، والأرض هي البيت والعمل معًا، لذا يفقد الجفاف العائلة دخلها دفعة واحدة. وتشير المنظمة الدولية للهجرة إلى أن 83% من العائلات النازحة بسبب المناخ تبقى داخل محافظتها وأن 63% منها تنتقل إلى المناطق الحضرية. وفي ميسان يتجه التدفق الرئيسي من قلعة صالح إلى العمارة، بواقع 1,597 عائلة في أيلول 2025. ويقع موقع «إنبات» في أبو شطيب قرب العمارة، عند نهاية هذا التدفق.",
        },
      ],
    },
    {
      kind: "image",
      image: fig(
        "drought-to-displacement",
        2000,
        846,
        {
          en: "Diagram of the chain from water loss, through failing fields, reeds and buffalo herding, to collapsing household income and a move to the city",
          ar: "مخطط للسلسلة التي تبدأ بفقدان المياه، مرورًا بتراجع الحقول والقصب وتربية الجاموس، وصولًا إلى انهيار دخل الأسرة والانتقال إلى المدينة",
        },
        { en: "From drought to displacement.", ar: "من الجفاف إلى النزوح." },
      ),
    },
    {
      kind: "image",
      narrow: true,
      image: fig(
        "maysan-flow",
        1992,
        2684,
        {
          en: "Map of Maysan showing district population growth from 2009 to 2024, with Amara growing 55%, and the displacement flow of 1,597 families from Qal'at Saleh to Amara beside the INBAT site at Abu Shteib",
          ar: "خريطة ميسان تُظهر نمو سكان الأقضية بين 2009 و2024، إذ نمت العمارة بنسبة 55%، وتدفق نزوح 1,597 عائلة من قلعة صالح إلى العمارة قرب موقع «إنبات» في أبو شطيب",
        },
        { en: "Inside Maysan: the flow to Amara and the INBAT site.", ar: "داخل ميسان: التدفق نحو العمارة وموقع «إنبات»." },
      ),
    },
    {
      kind: "bullets",
      heading: { en: "What it means for the design", ar: "ما يعنيه ذلك للتصميم" },
      items: [
        {
          en: "Run buildings east–west, shade south façades deeply and keep openings to the east and west small.",
          ar: "توجيه المباني شرق–غرب، وتظليل الواجهات الجنوبية بعمق، وتقليل الفتحات شرقًا وغربًا.",
        },
        {
          en: "Shade every channel and pool; irrigate from the Tigris and recycled water, not rain.",
          ar: "تظليل كل قناة وبركة، والري من دجلة والمياه المعاد تدويرها لا من المطر.",
        },
        {
          en: "Plant a windbreak on the west edge and use courtyards for cross-ventilation; carry the energy load with solar power.",
          ar: "زراعة مصدّ رياح على الحافة الغربية واستخدام الأفنية للتهوية المستعرضة، والاعتماد على الطاقة الشمسية لتأمين الطاقة.",
        },
        {
          en: "Programme for all three livelihoods, farming, reed craft and buffalo herding, not farming alone.",
          ar: "برنامج يخدم سبل العيش الثلاثة، الزراعة وحرفة القصب وتربية الجاموس، لا الزراعة وحدها.",
        },
        {
          en: "Cluster temporary housing by family group around shared courtyards, and link it to work and a route back to rehabilitated land.",
          ar: "تجميع السكن المؤقت حسب المجموعات العائلية حول أفنية مشتركة، وربطه بالعمل وبمسار للعودة إلى الأراضي المؤهَّلة.",
        },
      ],
    },
    {
      kind: "text",
      heading: { en: "Wider context", ar: "السياق الأوسع" },
      body: [
        {
          en: "According to Iraq's Ministry of Planning, 55.5% of the country's land is desert or threatened by desertification. INBAT proposes a national institution to work on land rehabilitation, starting in Maysan.",
          ar: "بحسب وزارة التخطيط العراقية، فإن 55.5% من أراضي البلاد صحراوية أو مهددة بالتصحر. ويقترح «إنبات» مؤسسة وطنية تعمل على إعادة تأهيل الأراضي، بدءًا من ميسان.",
        },
      ],
    },
    {
      kind: "sources",
      heading: { en: "Sources", ar: "المصادر" },
      items: [
        {
          text: "Ministry of Agriculture, Agrometeorological Centre, Maysan. Al-Salam station (46.98°E, 31.57°N), daily records Jan 2025 – Aug 2026; Ali Al-Gharbi (2011–14) and Al-Kahla (2010–12) stations for comparison.",
        },
        {
          text: "IOM Iraq (2022). DTM Emergency Tracking: Climate-Induced Displacement, Southern Iraq. Data collection 1–15 December 2022.",
          href: "https://iraqdtm.iom.int",
        },
        {
          text: "IOM Iraq (2025). Climate-Induced Displacement in Central and Southern Iraq. Data collection September 2025.",
          href: "https://iraqdtm.iom.int/files/Climate/2025112774624_Climate_ET_Nov_2025_v2.pdf",
        },
        {
          text: "COSIT, Ministry of Planning (2025). General Population and Housing Census 2024; 2009 and 2018 population estimates, via City Population.",
          href: "https://citypopulation.de/en/iraq/admin/34__maysān/",
        },
        {
          text: "Shafaq News (24 Nov 2025). Over half of Iraq now at risk of desertification, ministry warns.",
          href: "https://shafaq.com/en/society/Over-half-of-Iraq-now-at-risk-of-desertification-ministry-warns",
        },
        { text: "Boundaries: geoBoundaries gbOpen IRQ ADM1." },
      ],
    },
  ],
}
