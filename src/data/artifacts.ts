import type { Artifact } from "@/lib/types";

export const artifacts: Artifact[] = [
  {
    id: "artifact-rosetta-stone", slug: "rosetta-stone", civIds: ["civ-ancient-egypt"], placeIds: ["place-alexandria"], status: "reviewed", sourceIds: ["src-parkinson-rosetta", "src-shaw-egypt"],
    heldAt: "British Museum, London",
    names: { en: "The Rosetta Stone", ar: "حجر رشيد", de: "Der Stein von Rosetta", fr: "La pierre de Rosette", es: "La piedra de Rosetta", it: "La stele di Rosetta", zh: "罗塞塔石碑" , hi: "रोज़ेटा शिला", pt: "A Pedra de Roseta", ru: "Розеттский камень", bn: "রোজেতা প্রস্তর", id: "Batu Rosetta"},
    summary: {
      en: "A stele inscribed with a decree of 196 BCE in hieroglyphic, demotic and Greek. French soldiers found it in 1799 near Rashid (Rosetta), and it has been in the British Museum since 1802. It was key to deciphering hieroglyphs.",
      ar: "مسلة نُقش عليها مرسوم يعود إلى عام 196 ق.م بالهيروغليفية والديموطيقية واليونانية. عثر عليها جنود فرنسيون عام 1799 قرب رشيد، وهي في المتحف البريطاني منذ 1802. وكانت مفتاحًا لفك رموز الهيروغليفية.",
    },
    keywords: ["rosetta", "رشيد", "hieroglyphs", "الهيروغليفية", "champollion", "شامبليون", "decree", "ptolemy v", "british museum"],
  },
  {
    id: "artifact-cyrus-cylinder", slug: "cyrus-cylinder", civIds: ["civ-persian-empire", "civ-mesopotamia"], placeIds: ["place-babylon"], status: "reviewed", sourceIds: ["src-finkel-cyrus", "src-briant-persia"],
    heldAt: "British Museum, London",
    names: { en: "The Cyrus Cylinder", ar: "أسطوانة قورش", de: "Der Kyros-Zylinder", fr: "Le cylindre de Cyrus", es: "El cilindro de Ciro", it: "Il cilindro di Ciro", zh: "居鲁士圆柱" , hi: "साइरस बेलन", pt: "O Cilindro de Ciro", ru: "Цилиндр Кира", bn: "কুরুশের চোঙ", id: "Silinder Koresh"},
    summary: {
      en: "A baked-clay cylinder with a cuneiform text in Akkadian, found at Babylon in 1879. It describes Cyrus's takeover of the city and his care for its temples. Calling it the first charter of human rights is a modern claim that scholars debate.",
      ar: "أسطوانة من الطين المحروق عليها نص مسماري بالأكادية، عُثر عليها في بابل عام 1879. تصف سيطرة قورش على المدينة واهتمامه بمعابدها. أما وصفها بأنها أول شرعة لحقوق الإنسان فادعاء حديث يختلف حوله الباحثون.",
    },
    keywords: ["cyrus", "قورش", "cylinder", "أسطوانة", "babylon", "بابل", "human rights", "حقوق الإنسان", "akkadian", "cuneiform", "british museum"],
  },
  {
    id: "artifact-antikythera", slug: "antikythera-mechanism", civIds: ["civ-ancient-greece"], placeIds: ["place-athens"], status: "reviewed", sourceIds: ["src-freeth-antikythera"],
    heldAt: "National Archaeological Museum, Athens",
    names: { en: "The Antikythera Mechanism", ar: "آلية أنتيكيثيرا", de: "Der Mechanismus von Antikythera", fr: "Le mécanisme d'Anticythère", es: "El mecanismo de Anticitera", it: "Il meccanismo di Antikythera", zh: "安提基特拉机械" , hi: "एंटिकीथेरा यंत्र", pt: "O Mecanismo de Anticítera", ru: "Антикитерский механизм", bn: "অ্যান্টিকিথেরা যন্ত্র", id: "Mekanisme Antikythera"},
    summary: {
      en: "A geared bronze device recovered from a shipwreck off the island of Antikythera in 1901 and dated to roughly the 2nd or 1st century BCE. It modelled astronomical cycles and could be used to predict eclipses and keep a calendar.",
      ar: "جهاز برونزي مسنّن انتُشل من حطام سفينة قرب جزيرة أنتيكيثيرا عام 1901 ويُؤرَّخ نحو القرنين الثاني أو الأول قبل الميلاد. كان يحاكي دورات فلكية ويمكن استخدامه للتنبؤ بالكسوف وضبط التقويم.",
    },
    keywords: ["antikythera", "أنتيكيثيرا", "mechanism", "آلية", "astronomical calculator", "حاسوب فلكي", "gears", "shipwreck", "computer"],
  },

  {
    id: "artifact-narmer-palette", slug: "narmer-palette", civIds: ["civ-ancient-egypt"], placeIds: [], heldAt: "Egyptian Museum, Cairo", status: "reviewed", sourceIds: ["src-shaw-egypt", "src-wilkinson-egypt"],
    names: { en: "Narmer Palette", ar: "لوحة نارمر", de: "Narmer-Palette", fr: "Palette de Narmer", es: "Paleta de Narmer", it: "Tavolozza di Narmer", zh: "那尔迈调色板", hi: "नार्मर पैलेट", pt: "Paleta de Narmer", ru: "Палетка Нармера", bn: "নারমের প্যালেট", id: "Paleta Narmer" },
    summary: {
      en: "A ceremonial slate palette from about 3100 BCE, found at Hierakonpolis, showing King Narmer wearing the crowns of Upper and Lower Egypt, a key document of Egypt's unification.",
      ar: "لوحة حجرية احتفالية من نحو 3100 ق.م، عُثر عليها في هيراكونبوليس، تُظهر الملك نارمر مرتديًا تاجي مصر العليا والسفلى، وهي وثيقة أساسية لتوحيد مصر.",
    },
    keywords: ["narmer palette", "لوحة نارمر", "hierakonpolis", "هيراكونبوليس", "unification", "التوحيد"],
  },
  {
    id: "artifact-tutankhamun-mask", slug: "tutankhamun-gold-mask", civIds: ["civ-ancient-egypt"], placeIds: [], heldAt: "Egyptian Museum, Cairo", status: "reviewed", sourceIds: ["src-shaw-egypt"],
    names: { en: "Golden Mask of Tutankhamun", ar: "قناع توت عنخ آمون الذهبي", de: "Goldmaske des Tutanchamun", fr: "Masque funéraire de Toutânkhamon", es: "Máscara funeraria de Tutankamón", it: "Maschera funeraria di Tutankhamon", zh: "图坦卡蒙黄金面具", hi: "तूतनखामुन का स्वर्ण मुखौटा", pt: "Máscara funerária de Tutancâmon", ru: "Золотая маска Тутанхамона", bn: "তুতানখামুনের স্বর্ণমুখোশ", id: "Topeng Emas Tutankhamun" },
    summary: {
      en: "The gold funerary mask found by Howard Carter in 1925 covering the mummy of Tutankhamun (reigned c. 1332-1323 BCE), whose nearly intact tomb was discovered in 1922.",
      ar: "القناع الجنائزي الذهبي الذي عثر عليه هوارد كارتر عام 1925 فوق مومياء توت عنخ آمون (حكم نحو 1332-1323 ق.م)، بعد اكتشاف مقبرته شبه السليمة عام 1922.",
    },
    keywords: ["tutankhamun", "توت عنخ آمون", "golden mask", "القناع الذهبي", "howard carter", "هوارد كارتر", "valley of the kings", "وادي الملوك", "kv62"],
  },
  {
    id: "artifact-standard-of-ur", slug: "standard-of-ur", civIds: ["civ-mesopotamia"], placeIds: ["place-ur"], heldAt: "British Museum, London", status: "reviewed", sourceIds: ["src-woolley-ur", "src-zettler-ur"],
    names: { en: "Standard of Ur", ar: "لوح أور (راية أور)", de: "Standarte von Ur", fr: "Étendard d'Our", es: "Estandarte de Ur", it: "Stendardo di Ur", zh: "乌尔军旗", hi: "ऊर का ध्वज", pt: "Estandarte de Ur", ru: "Штандарт из Ура", bn: "উরের পতাকা", id: "Panji Ur" },
    summary: {
      en: "A wooden box inlaid with shell, lapis lazuli and red limestone mosaics, from a royal tomb at Ur (c. 2600-2400 BCE). Its two main scenes show war on one side and a banquet of peace on the other.",
      ar: "صندوق خشبي مطعّم بفسيفساء من الصدف واللازورد والحجر الجيري الأحمر، من قبر ملكي في أور (نحو 2600-2400 ق.م). يُظهر مشهداه الرئيسان الحرب في وجه ووليمة سلام في الوجه الآخر.",
    },
    keywords: ["standard of ur", "راية أور", "royal cemetery", "المقبرة الملكية", "sumerian", "سومري", "mosaic", "فسيفساء"],
  },
  {
    id: "artifact-ishtar-gate", slug: "ishtar-gate", civIds: ["civ-mesopotamia"], placeIds: ["place-babylon"], heldAt: "Pergamon Museum, Berlin", status: "reviewed", sourceIds: ["src-koldewey-babylon", "src-kuhrt-ane"],
    names: { en: "Ishtar Gate", ar: "بوابة عشتار", de: "Ischtar-Tor", fr: "Porte d'Ishtar", es: "Puerta de Istar", it: "Porta di Ishtar", zh: "伊什塔尔门", hi: "इश्तार द्वार", pt: "Porta de Istar", ru: "Ворота Иштар", bn: "ইশতার ফটক", id: "Gerbang Ishtar" },
    summary: {
      en: "A monumental gate of Babylon built under Nebuchadnezzar II around 575 BCE, faced with blue glazed bricks and reliefs of bulls and dragons. Excavated by Robert Koldewey and reconstructed in Berlin.",
      ar: "بوابة ضخمة لبابل بناها نبوخذ نصر الثاني نحو 575 ق.م، مغطاة بطوب أزرق مُزجج ونقوش ثيران وتنانين. كشف عنها روبرت كولدوي وأُعيد تركيبها في برلين.",
    },
    keywords: ["ishtar gate", "بوابة عشتار", "babylon", "بابل", "nebuchadnezzar", "نبوخذ نصر", "glazed brick", "pergamon"],
  },
  {
    id: "artifact-terracotta-army", slug: "terracotta-army", civIds: ["civ-ancient-china"], placeIds: ["place-xian"], heldAt: "Emperor Qinshihuang's Mausoleum Site Museum, Xi'an (in situ)", status: "reviewed", sourceIds: ["src-portal-terracotta", "src-lewis-qin-han"],
    names: { en: "Terracotta Army", ar: "جيش التراكوتا", de: "Terrakotta-Armee", fr: "Armée de terre cuite", es: "Ejército de terracota", it: "Esercito di terracotta", zh: "兵马俑", hi: "टेराकोटा सेना", pt: "Exército de Terracota", ru: "Терракотовая армия", bn: "টেরাকোটা সেনাবাহিনী", id: "Pasukan Terakota" },
    summary: {
      en: "Thousands of life-sized clay soldiers, horses and chariots buried around 210 BCE to guard the tomb of the First Emperor of Qin, discovered by local farmers near Xi'an in 1974.",
      ar: "آلاف الجنود والخيول والعربات الطينية بالحجم الطبيعي دُفنت نحو 210 ق.م لحراسة قبر الإمبراطور الأول لتشين، واكتشفها فلاحون محليون قرب شيان عام 1974.",
    },
    keywords: ["terracotta army", "جيش التراكوتا", "bingmayong", "qin", "تشين", "xian", "شيان", "1974"],
  },
  {
    id: "artifact-behistun", slug: "behistun-inscription", civIds: ["civ-persian-empire"], placeIds: [], heldAt: "In situ, Mount Behistun, Kermanshah Province, Iran", status: "reviewed", sourceIds: ["src-kuhrt-persian-empire", "src-briant-persia"],
    names: { en: "Behistun Inscription", ar: "نقش بيستون", de: "Behistun-Inschrift", fr: "Inscription de Behistun", es: "Inscripción de Behistún", it: "Iscrizione di Behistun", zh: "贝希斯敦铭文", hi: "बेहिस्तुन शिलालेख", pt: "Inscrição de Behistun", ru: "Бехистунская надпись", bn: "বেহিস্তুন শিলালিপি", id: "Prasasti Behistun" },
    summary: {
      en: "A trilingual inscription (Old Persian, Elamite, Babylonian) carved on a cliff by Darius I around 520 BCE to record his rise to power. Its decipherment by Rawlinson and others opened cuneiform to modern readers.",
      ar: "نقش ثلاثي اللغات (فارسي قديم وعيلامي وبابلي) حفره داريوس الأول على جرف صخري نحو 520 ق.م ليسجل وصوله إلى العرش. وأتاح فك رموزه على يد رولينسون وغيره قراءة الكتابة المسمارية في العصر الحديث.",
    },
    keywords: ["behistun", "بيستون", "bisotun", "darius", "داريوس", "cuneiform", "المسمارية", "rawlinson", "رولينسون", "decipherment", "فك الرموز"],
  },
];
export const getArtifact = (slug: string) => artifacts.find((a) => a.slug === slug);
