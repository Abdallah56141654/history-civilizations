import type { Technology } from "@/lib/types";

export const technologies: Technology[] = [
  {
    id: "tech-roman-concrete", slug: "roman-concrete", civIds: ["civ-roman-empire"], category: "construction", status: "reviewed", sourceIds: ["src-adam-roman-building", "src-beard-spqr"],
    names: { en: "Roman concrete", ar: "الخرسانة الرومانية", de: "Römischer Beton", fr: "Béton romain", es: "Hormigón romano", it: "Calcestruzzo romano", zh: "罗马混凝土" , hi: "रोमन कंक्रीट", pt: "Concreto romano", ru: "Римский бетон", bn: "রোমান কংক্রিট", id: "Beton Romawi"},
    summary: {
      en: "A mix of lime mortar, volcanic ash (pozzolana) and aggregate that hardens even underwater. It allowed large vaults and domes such as that of the Pantheon, finished around 126 CE. Researchers are still studying why some Roman concrete has lasted so well.",
      ar: "خليط من ملاط الجير والرماد البركاني (البوزولانا) والركام يتصلب حتى تحت الماء. أتاح بناء قباب وأقبية ضخمة مثل قبة البانثيون التي اكتملت نحو 126 م. ولا يزال الباحثون يدرسون سبب صمود بعض الخرسانة الرومانية طويلًا.",
    },
    keywords: ["concrete", "الخرسانة", "pozzolana", "pantheon", "البانثيون", "dome", "قبة", "opus caementicium", "building"],
  },
  {
    id: "tech-qanats", slug: "qanats", civIds: ["civ-persian-empire"], category: "water", status: "reviewed", sourceIds: ["src-wulff-qanats", "src-briant-persia"],
    names: { en: "Qanats (underground irrigation)", ar: "القنوات (الري الجوفي)", de: "Qanate (unterirdische Bewässerung)", fr: "Qanats (irrigation souterraine)", es: "Qanats (riego subterráneo)", it: "Qanat (irrigazione sotterranea)", zh: "坎儿井（地下灌溉）" , hi: "क़नात (भूमिगत सिंचाई)", pt: "Qanats (irrigação subterrânea)", ru: "Кяризы (подземное орошение)", bn: "কানাত (ভূগর্ভস্থ সেচ)", id: "Qanat (irigasi bawah tanah)"},
    summary: {
      en: "Gently sloping underground tunnels, reached by vertical shafts, that carry groundwater from foothills to settlements. They developed on the Iranian plateau, probably by the early first millennium BCE. Their exact origin is debated.",
      ar: "أنفاق جوفية خفيفة الانحدار تتصل بآبار رأسية، تنقل المياه الجوفية من السفوح إلى المستوطنات. نشأت في هضبة إيران، على الأرجح بحلول مطلع الألفية الأولى قبل الميلاد. ويُختلف في أصلها الدقيق.",
    },
    keywords: ["qanat", "قنوات", "kariz", "irrigation", "الري", "groundwater", "iran", "إيران", "water", "المياه"],
  },
  {
    id: "tech-papyrus", slug: "papyrus", civIds: ["civ-ancient-egypt"], category: "writing", status: "reviewed", sourceIds: ["src-lewis-papyrus", "src-shaw-egypt"],
    names: { en: "Papyrus", ar: "ورق البردي", de: "Papyrus", fr: "Papyrus", es: "Papiro", it: "Papiro", zh: "纸莎草纸" , hi: "पपीरस", pt: "Papiro", ru: "Папирус", bn: "প্যাপিরাস", id: "Papirus"},
    summary: {
      en: "A writing material made from strips of the papyrus plant laid crosswise and pressed together. It was used in Egypt for millennia. The oldest known inscribed papyri, found at Wadi al-Jarf, date to the reign of Khufu.",
      ar: "مادة للكتابة تُصنع من شرائح نبات البردي توضع متعامدة وتُضغط معًا. استُخدمت في مصر آلاف السنين. وأقدم برديات مكتوبة معروفة، عُثر عليها في وادي الجرف، تعود إلى عهد خوفو.",
    },
    keywords: ["papyrus", "البردي", "scroll", "لفافة", "writing material", "wadi al-jarf", "وادي الجرف", "paper", "ورق"],
  },
  {
    id: "tech-roman-aqueducts", slug: "roman-aqueducts", civIds: ["civ-roman-empire"], category: "water", status: "reviewed", sourceIds: ["src-hodge-aqueducts", "src-beard-spqr"],
    names: { en: "Roman aqueducts", ar: "القنوات المائية الرومانية", de: "Römische Aquädukte", fr: "Aqueducs romains", es: "Acueductos romanos", it: "Acquedotti romani", zh: "罗马水道" , hi: "रोमन जलसेतु", pt: "Aquedutos romanos", ru: "Римские акведуки", bn: "রোমান জলসেতু", id: "Akuaduk Romawi"},
    summary: {
      en: "Channels, tunnels and bridges that carried water to Roman cities by gravity. The first aqueduct of Rome, the Aqua Appia, dates to 312 BCE, and by the 3rd century CE the city was supplied by eleven.",
      ar: "قنوات وأنفاق وجسور نقلت المياه إلى المدن الرومانية بقوة الجاذبية. يعود أول قناة لروما، أكوا أبيا، إلى عام 312 ق.م، وبحلول القرن الثالث الميلادي كانت المدينة تُزوَّد بإحدى عشرة قناة.",
    },
    keywords: ["aqueduct", "قناة مائية", "aqua appia", "water supply", "المياه", "pont du gard", "arches", "الأقواس", "rome", "روما"],
  },

  {
    id: "tech-pyramid-construction", slug: "pyramid-construction", civIds: ["civ-ancient-egypt"], category: "construction", status: "reviewed", sourceIds: ["src-lehner-pyramids"],
    names: { en: "Pyramid Construction", ar: "بناء الأهرامات", de: "Pyramidenbau", fr: "Construction des pyramides", es: "Construcción de las pirámides", it: "Costruzione delle piramidi", zh: "金字塔建造", hi: "पिरामिड निर्माण", pt: "Construção das pirâmides", ru: "Строительство пирамид", bn: "পিরামিড নির্মাণ", id: "Pembangunan Piramida" },
    summary: {
      en: "The Old Kingdom methods behind the great pyramids: quarrying and hauling stone with sledges and ramps, precise surveying, and large organized workforces. The Great Pyramid of Khufu rose around 2560 BCE.",
      ar: "أساليب الدولة القديمة وراء الأهرامات العظيمة: استخراج الحجر وجره بالزلاجات والمنحدرات، ومساحة دقيقة، وقوى عاملة كبيرة منظمة. وارتفع هرم خوفو الأكبر نحو 2560 ق.م.",
    },
    keywords: ["pyramids", "الأهرامات", "khufu", "خوفو", "ramps", "المنحدرات", "quarry", "المحاجر", "giza", "الجيزة"],
  },
  {
    id: "tech-roman-roads", slug: "roman-roads", civIds: ["civ-roman-empire"], category: "construction", status: "reviewed", sourceIds: ["src-chevallier-roman-roads"],
    names: { en: "Roman Roads", ar: "الطرق الرومانية", de: "Römische Straßen", fr: "Voies romaines", es: "Calzadas romanas", it: "Strade romane", zh: "罗马道路", hi: "रोमन सड़कें", pt: "Estradas romanas", ru: "Римские дороги", bn: "রোমান সড়ক", id: "Jalan Romawi" },
    summary: {
      en: "Layered, cambered and often paved roads that tied the empire together, beginning with the Via Appia in 312 BCE. At their height they formed tens of thousands of kilometers of engineered highway.",
      ar: "طرق مدرجة الطبقات ومُحدّبة ومرصوفة غالبًا ربطت أجزاء الإمبراطورية، بدءًا من طريق أبيا عام 312 ق.م. وبلغت في ذروتها عشرات آلاف الكيلومترات من الطرق الهندسية.",
    },
    keywords: ["roman roads", "الطرق الرومانية", "via appia", "طريق أبيا", "milestones", "أعمدة المسافات", "312"],
  },
  {
    id: "tech-phoenician-alphabet", slug: "phoenician-alphabet", civIds: ["civ-phoenicia"], category: "writing", status: "reviewed", sourceIds: ["src-markoe-phoenicians", "src-daniels-bright"],
    names: { en: "Phoenician Alphabet", ar: "الأبجدية الفينيقية", de: "Phönizisches Alphabet", fr: "Alphabet phénicien", es: "Alfabeto fenicio", it: "Alfabeto fenicio", zh: "腓尼基字母", hi: "फ़ोनिशियाई वर्णमाला", pt: "Alfabeto fenício", ru: "Финикийский алфавит", bn: "ফিনিসীয় বর্ণমালা", id: "Alfabet Fenisia" },
    summary: {
      en: "A 22-letter consonantal script in use from about 1050 BCE, simple enough to spread with trade. The Greeks adapted it, and through Greek and later forms it became the ancestor of the Latin, Greek and Arabic alphabets.",
      ar: "كتابة صامتية من 22 حرفًا مستخدمة منذ نحو 1050 ق.م، بسيطة بما يكفي للانتشار مع التجارة. اقتبسها اليونانيون، وعبر اليونانية وصورها اللاحقة صارت أصل الأبجديات اللاتينية واليونانية والعربية.",
    },
    keywords: ["phoenician alphabet", "الأبجدية الفينيقية", "writing", "الكتابة", "byblos", "جبيل", "alphabet origin", "أصل الأبجدية"],
  },
  {
    id: "tech-paper-china", slug: "paper-in-china", civIds: ["civ-ancient-china"], category: "writing", status: "reviewed", sourceIds: ["src-tsien-paper"],
    names: { en: "Paper in China", ar: "الورق في الصين", de: "Papier in China", fr: "Le papier en Chine", es: "El papel en China", it: "La carta in Cina", zh: "中国造纸术", hi: "चीन में कागज़", pt: "O papel na China", ru: "Бумага в Китае", bn: "চীনে কাগজ", id: "Kertas di Tiongkok" },
    summary: {
      en: "Papermaking from plant fibers developed in Han China; tradition credits the court official Cai Lun with improving and reporting the process in 105 CE. Paper reached the Islamic world after the 8th century and Europe by the 12th.",
      ar: "تطورت صناعة الورق من الألياف النباتية في الصين في عهد هان؛ وينسب التقليد إلى المسؤول البلاطي تساي لون تحسين العملية ورفعها للإمبراطور عام 105 م. وصل الورق إلى العالم الإسلامي بعد القرن الثامن وإلى أوروبا بحلول القرن الثاني عشر.",
    },
    keywords: ["paper", "الورق", "cai lun", "تساي لون", "papermaking", "صناعة الورق", "han china", "105"],
  },
  {
    id: "tech-quipu", slug: "quipu-knotted-cords", civIds: ["civ-inca-empire"], category: "writing", status: "reviewed", sourceIds: ["src-ascher-quipu", "src-daltroy-inca"],
    names: { en: "Quipu: Knotted-Cord Records", ar: "الكيبو: سجلات الحبال المعقودة", de: "Quipu: Knotenschnüre", fr: "Quipu : les cordes à nœuds", es: "Quipu: los cordeles anudados", it: "Quipu: le corde annodate", zh: "结绳记事（奇普）", hi: "क़िपू: गाँठ वाले रस्सी-अभिलेख", pt: "Quipu: os cordões de nós", ru: "Кипу: узелковое письмо", bn: "কিপু: গিঁট-বাঁধা সুতোর হিসাব", id: "Quipu: Catatan Tali Simpul" },
    summary: {
      en: "The Inca recorded census, tribute and storehouse data as knots on colored cords, managed by specialist keepers. Whether quipus could encode narratives beyond numbers is still studied.",
      ar: "سجّل الإنكا بيانات التعداد والجزية والمخازن عقدًا على حبال ملونة، يديرها حراس متخصصون. ولا يزال موضوع قدرة الكيبو على ترميز سرديات تتجاوز الأرقام قيد الدراسة.",
    },
    keywords: ["quipu", "الكيبو", "khipu", "inca records", "سجلات الإنكا", "knots", "العقد", "andes"],
  },
  {
    id: "tech-egyptian-irrigation", slug: "egyptian-irrigation", civIds: ["civ-ancient-egypt"], category: "water", status: "reviewed", sourceIds: ["src-butzer-hydraulic"],
    names: { en: "Egyptian Irrigation", ar: "الري في مصر القديمة", de: "Ägyptische Bewässerung", fr: "Irrigation égyptienne", es: "Riego egipcio", it: "Irrigazione egizia", zh: "古埃及灌溉", hi: "मिस्र की सिंचाई", pt: "Irrigação egípcia", ru: "Египетское орошение", bn: "মিশরীয় সেচব্যবস্থা", id: "Irigasi Mesir" },
    summary: {
      en: "Basin irrigation captured the Nile's annual flood in diked fields, while nilometers measured its height and devices like the shaduf lifted water to higher ground, the system that fed Egyptian civilization.",
      ar: "التقط الري الحوضي فيضان النيل السنوي في حقول مسوّرة بالجسور، فيما قاست مقاييس النيل (النيلومترات) منسوبه، ورفعت أدوات كالشادوف الماء إلى الأراضي المرتفعة؛ وهو النظام الذي أطعم الحضارة المصرية.",
    },
    keywords: ["irrigation", "الري", "nile flood", "فيضان النيل", "shaduf", "الشادوف", "nilometer", "مقياس النيل"],
  },
];
export const getTechnology = (slug: string) => technologies.find((t) => t.slug === slug);
