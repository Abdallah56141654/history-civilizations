import type { Place } from "@/lib/types";

export const places: Place[] = [
  {
    id: "place-giza", slug: "giza", civIds: ["civ-ancient-egypt"], lat: 29.9792, lng: 31.1342, status: "reviewed", sourceIds: ["src-shaw-egypt"],
    names: { en: "Giza", ar: "الجيزة", de: "Gizeh", fr: "Gizeh", es: "Guiza", it: "Giza", zh: "吉萨" , hi: "गीज़ा", pt: "Gizé", ru: "Гиза", bn: "গিজা", id: "Giza"},
    summary: {
      en: "A plateau near modern Cairo with the three main pyramids, built for the kings Khufu, Khafre and Menkaure during the Old Kingdom, together with the Great Sphinx.",
      ar: "هضبة قرب القاهرة الحديثة تضم الأهرامات الثلاثة الرئيسية التي شُيّدت للملوك خوفو وخفرع ومنكاورع في عصر الدولة القديمة، إضافة إلى أبي الهول.",
    },
    keywords: ["pyramids", "الاهرامات", "الأهرامات", "khufu", "خوفو", "sphinx", "أبو الهول", "cairo", "القاهرة"],
  },
  {
    id: "place-alexandria", slug: "alexandria", civIds: ["civ-ancient-egypt", "civ-ancient-greece"], lat: 31.2001, lng: 29.9187, status: "reviewed", sourceIds: ["src-shaw-egypt"],
    names: { en: "Alexandria", ar: "الإسكندرية", de: "Alexandria", fr: "Alexandrie", es: "Alexandría", it: "Alessandria d'Egitto", zh: "亚历山大港" , hi: "अलेक्ज़ैंड्रिया", pt: "Alexandria", ru: "Александрия", bn: "আলেকজান্দ্রিয়া", id: "Iskandariyah"},
    summary: {
      en: "A Mediterranean port city traditionally founded by Alexander the Great in 331 BCE. It became the capital of Ptolemaic Egypt and was known for its great library and the Pharos lighthouse.",
      ar: "مدينة ساحلية على المتوسط يُنسب تأسيسها تقليديًا إلى الإسكندر الأكبر عام 331 ق.م. صارت عاصمة مصر البطلمية، واشتهرت بمكتبتها الكبرى ومنارة فاروس.",
    },
    keywords: ["library of alexandria", "مكتبة الإسكندرية", "pharos", "فاروس", "ptolemaic", "البطالمة", "cleopatra", "كليوباترا"],
  },
  {
    id: "place-rome", slug: "rome", civIds: ["civ-roman-empire"], lat: 41.9028, lng: 12.4964, status: "reviewed", sourceIds: ["src-beard-spqr"],
    names: { en: "Rome", ar: "روما", de: "Rom", fr: "Rome", es: "Roma", it: "Roma", zh: "罗马" , hi: "रोम", pt: "Roma", ru: "Рим", bn: "রোম", id: "Roma"},
    summary: {
      en: "A city on the Tiber that, by Roman tradition, was founded in 753 BCE. It was the capital of the Roman Republic and of the Empire.",
      ar: "مدينة على نهر التيبر تقول التقاليد الرومانية إنها تأسست عام 753 ق.م. كانت عاصمة الجمهورية الرومانية ثم الإمبراطورية.",
    },
    keywords: ["colosseum", "الكولوسيوم", "forum", "tiber", "italy", "إيطاليا"],
  },
  {
    id: "place-athens", slug: "athens", civIds: ["civ-ancient-greece"], lat: 37.9838, lng: 23.7275, status: "reviewed", sourceIds: ["src-cartledge-greece"],
    names: { en: "Athens", ar: "أثينا", de: "Athen", fr: "Athènes", es: "Atenas", it: "Atene", zh: "雅典" , hi: "एथेंस", pt: "Atenas", ru: "Афины", bn: "এথেন্স", id: "Athena"},
    summary: {
      en: "The leading city-state of classical Greece. Its Acropolis holds the Parthenon, built in the 5th century BCE under Pericles.",
      ar: "أبرز دول المدن في اليونان الكلاسيكية. تضم أكروبوليسها البارثينون الذي بُني في القرن الخامس قبل الميلاد في عهد بريكليس.",
    },
    keywords: ["acropolis", "الأكروبوليس", "parthenon", "البارثينون", "greece", "اليونان"],
  },
  {
    id: "place-babylon", slug: "babylon", civIds: ["civ-mesopotamia"], lat: 32.5364, lng: 44.4208, status: "reviewed", sourceIds: ["src-kuhrt-ane"],
    names: { en: "Babylon", ar: "بابل", de: "Babylon", fr: "Babylone", es: "Babilonia", it: "Babilonia", zh: "巴比伦" , hi: "बेबीलोन", pt: "Babilônia", ru: "Вавилон", bn: "ব্যাবিলন", id: "Babilonia"},
    summary: {
      en: "An ancient city on the Euphrates in present-day Iraq, capital of Babylonia under rulers such as Hammurabi and Nebuchadnezzar II. Its ruins lie near the modern city of Hillah.",
      ar: "مدينة قديمة على نهر الفرات في العراق الحالي، كانت عاصمة بابل في عهد حكام منهم حمورابي ونبوخذ نصر الثاني. وتقع أطلالها قرب مدينة الحلة الحديثة.",
    },
    keywords: ["iraq", "العراق", "hillah", "الحلة", "nebuchadnezzar", "نبوخذنصر", "hanging gardens", "الحدائق المعلقة"],
  },
  {
    id: "place-persepolis", slug: "persepolis", civIds: ["civ-persian-empire"], lat: 29.9345, lng: 52.8916, status: "reviewed", sourceIds: ["src-briant-persia"],
    names: { en: "Persepolis", ar: "برسيبوليس (تخت جمشيد)", de: "Persepolis", fr: "Persépolis", es: "Persépolis", it: "Persepoli", zh: "波斯波利斯" , hi: "पर्सेपोलिस", pt: "Persépolis", ru: "Персеполь", bn: "পার্সেপলিস", id: "Persepolis"},
    summary: {
      en: "The ceremonial capital of the Achaemenid Empire in Fars, Iran. Construction began under Darius I around 518 BCE; the complex was burned in 330 BCE after Alexander the Great took it.",
      ar: "العاصمة الاحتفالية للإمبراطورية الأخمينية في إقليم فارس بإيران. بدأ بناؤها في عهد داريوس الأول نحو 518 ق.م، وأُحرق المجمع عام 330 ق.م بعد استيلاء الإسكندر الأكبر عليه.",
    },
    keywords: ["takht-e jamshid", "تخت جمشيد", "iran", "إيران", "fars", "فارس"],
  },
  {
    id: "place-palenque", slug: "palenque", civIds: ["civ-maya"], lat: 17.4839, lng: -92.0461, status: "reviewed", sourceIds: ["src-coe-maya"],
    names: { en: "Palenque", ar: "بالينكي", de: "Palenque", fr: "Palenque", es: "Palenque", it: "Palenque", zh: "帕伦克" , hi: "पालेंके", pt: "Palenque", ru: "Паленке", bn: "পালেংকে", id: "Palenque"},
    summary: {
      en: "A Maya city in Chiapas, Mexico, that flourished in the 7th century CE under K'inich Janaab' Pakal. The Temple of the Inscriptions contains his tomb.",
      ar: "مدينة مايا في ولاية تشياباس بالمكسيك ازدهرت في القرن السابع الميلادي في عهد باكال. ويضم معبد النقوش قبره.",
    },
    keywords: ["pakal", "باكال", "chiapas", "mexico", "المكسيك", "temple of the inscriptions"],
  },
  {
    id: "place-tikal", slug: "tikal", civIds: ["civ-maya"], lat: 17.222, lng: -89.6237, status: "reviewed", sourceIds: ["src-coe-maya"],
    names: { en: "Tikal", ar: "تيكال", de: "Tikal", fr: "Tikal", es: "Tikal", it: "Tikal", zh: "蒂卡尔" , hi: "तिकाल", pt: "Tikal", ru: "Тикаль", bn: "তিকাল", id: "Tikal"},
    summary: {
      en: "One of the largest Maya cities, in the Petén region of Guatemala, with tall temple-pyramids. It was a major power during the Classic period.",
      ar: "إحدى أكبر مدن المايا، في منطقة بيتين بغواتيمالا، وتضم معابد هرمية شاهقة. كانت قوة كبرى خلال العصر الكلاسيكي.",
    },
    keywords: ["guatemala", "غواتيمالا", "peten", "mayan"],
  },
  {
    id: "place-karnak", slug: "karnak", civIds: ["civ-ancient-egypt"], lat: 25.7188, lng: 32.6573, status: "reviewed", sourceIds: ["src-shaw-egypt"],
    names: { en: "Karnak", ar: "الكرنك", de: "Karnak", fr: "Karnak", es: "Karnak", it: "Karnak", zh: "卡纳克", hi: "करनक", pt: "Karnak", ru: "Карнак", bn: "কারনাক", id: "Karnak" },
    summary: {
      en: "A vast temple complex near Luxor (ancient Thebes), built and enlarged over roughly two millennia. Its Great Hypostyle Hall of the Amun temple is one of the most celebrated spaces of ancient Egypt.",
      ar: "مجمع معابد شاسع قرب الأقصر (طيبة القديمة)، بُني ووُسّع على مدى ألفي عام تقريبًا. وتعد قاعة الأعمدة الكبرى بمعبد آمون من أشهر فضاءات مصر القديمة.",
    },
    keywords: ["karnak", "الكرنك", "luxor", "الأقصر", "thebes", "طيبة", "amun", "آمون", "hypostyle"],
  },
  {
    id: "place-ur", slug: "ur", civIds: ["civ-mesopotamia"], lat: 30.9627, lng: 46.1031, status: "reviewed", sourceIds: ["src-woolley-ur", "src-kuhrt-ane"],
    names: { en: "Ur", ar: "أور", de: "Ur", fr: "Our", es: "Ur", it: "Ur", zh: "乌尔", hi: "ऊर", pt: "Ur", ru: "Ур", bn: "উর", id: "Ur" },
    summary: {
      en: "A Sumerian city in southern Iraq, home of the Great Ziggurat and, in the Bible, of Abraham. Leonard Woolley's excavations in the 1920s uncovered its Royal Cemetery with spectacular goldwork.",
      ar: "مدينة سومرية في جنوب العراق، موطن الزقورة العظيمة، وفي الكتاب المقدس موطن إبراهيم. كشفت حفريات ليونارد وولي في عشرينيات القرن الماضي عن مقبرتها الملكية وما فيها من مصوغات ذهبية مذهلة.",
    },
    keywords: ["ur", "أور", "sumer", "سومر", "ziggurat", "زقورة", "woolley", "وولي", "abraham", "إبراهيم"],
  },
  {
    id: "place-nineveh", slug: "nineveh", civIds: ["civ-mesopotamia"], lat: 36.3594, lng: 43.1528, status: "reviewed", sourceIds: ["src-kuhrt-ane"],
    names: { en: "Nineveh", ar: "نينوى", de: "Ninive", fr: "Ninive", es: "Nínive", it: "Ninive", zh: "尼尼微", hi: "नीनवे", pt: "Nínive", ru: "Ниневия", bn: "নিনভে", id: "Niniwe" },
    summary: {
      en: "The last great capital of the Assyrian Empire, on the Tigris opposite modern Mosul. It held Ashurbanipal's library of cuneiform tablets and was destroyed by a Babylonian-Median alliance in 612 BCE.",
      ar: "آخر عواصم الإمبراطورية الآشورية العظيمة، على دجلة مقابل الموصل الحالية. ضمت مكتبة آشوربانيبال من الألواح المسمارية، ودمّرها تحالف بابلي-ميدي عام 612 ق.م.",
    },
    keywords: ["nineveh", "نينوى", "assyria", "آشور", "mosul", "الموصل", "ashurbanipal library", "612"],
  },
  {
    id: "place-olympia", slug: "olympia", civIds: ["civ-ancient-greece"], lat: 37.6379, lng: 21.6297, status: "reviewed", sourceIds: ["src-cartledge-greece"],
    names: { en: "Olympia", ar: "أولمبيا", de: "Olympia", fr: "Olympie", es: "Olimpia", it: "Olimpia", zh: "奥林匹亚", hi: "ओलम्पिया", pt: "Olímpia", ru: "Олимпия", bn: "অলিম্পিয়া", id: "Olimpia" },
    summary: {
      en: "A sanctuary of Zeus in the western Peloponnese where the Olympic Games were held every four years from, traditionally, 776 BCE until late antiquity.",
      ar: "حرم لزيوس في غرب البيلوبونيز أقيمت فيه الألعاب الأولمبية كل أربع سنوات منذ 776 ق.م وفق التقليد حتى أواخر العصور القديمة.",
    },
    keywords: ["olympia", "أولمبيا", "olympic games", "الألعاب الأولمبية", "zeus", "زيوس", "776"],
  },
  {
    id: "place-delphi", slug: "delphi", civIds: ["civ-ancient-greece"], lat: 38.4824, lng: 22.501, status: "reviewed", sourceIds: ["src-cartledge-greece"],
    names: { en: "Delphi", ar: "دلفي", de: "Delphi", fr: "Delphes", es: "Delfos", it: "Delfi", zh: "德尔斐", hi: "डेल्फ़ी", pt: "Delfos", ru: "Дельфы", bn: "ডেলফি", id: "Delphi" },
    summary: {
      en: "A sanctuary of Apollo on Mount Parnassus, home of the most famous oracle of the Greek world, consulted by states and individuals for centuries.",
      ar: "حرم لأبولو على جبل برناسوس، موطن أشهر نبوءة في العالم اليوناني، استشرته الدول والأفراد قرونًا طويلة.",
    },
    keywords: ["delphi", "دلفي", "oracle", "العرافة", "apollo", "أبولو", "pythia"],
  },
  {
    id: "place-carthage-city", slug: "carthage", civIds: ["civ-carthage"], lat: 36.8528, lng: 10.3233, status: "reviewed", sourceIds: ["src-miles-carthage"],
    names: { en: "Carthage", ar: "قرطاج", de: "Karthago", fr: "Carthage", es: "Cartago", it: "Cartagine", zh: "迦太基", hi: "कार्थेज", pt: "Cartago", ru: "Карфаген", bn: "কার্থেজ", id: "Kartago" },
    summary: {
      en: "The great Punic harbor city on the coast of modern Tunis, destroyed by Rome in 146 BCE and later refounded as a Roman city. Its Byrsa hill and harbors are still excavated today.",
      ar: "مدينة الميناء البونيقية العظيمة على ساحل تونس الحالية، دمّرتها روما عام 146 ق.م ثم أعادت تأسيسها مدينةً رومانية. ولا يزال التنقيب مستمرًا في تلة بيرسا وموانيها.",
    },
    keywords: ["carthage", "قرطاج", "tunis", "تونس", "byrsa", "بيرسا", "punic", "بونيقية"],
  },
  {
    id: "place-constantinople", slug: "constantinople", civIds: ["civ-byzantine-empire", "civ-ottoman-empire"], lat: 41.0082, lng: 28.9784, status: "reviewed", sourceIds: ["src-herrin-byzantium", "src-finkel-ottomans"],
    names: { en: "Constantinople", ar: "القسطنطينية", de: "Konstantinopel", fr: "Constantinople", es: "Constantinopla", it: "Costantinopoli", zh: "君士坦丁堡", hi: "कॉन्स्टेंटिनोपल", pt: "Constantinopla", ru: "Константинополь", bn: "কনস্টান্টিনোপল", id: "Konstantinopel" },
    summary: {
      en: "Founded by Constantine in 330 on the site of Byzantium, it was the capital of the Byzantine Empire until 1453 and then of the Ottoman Empire. Today it is Istanbul.",
      ar: "أسسها قسطنطين عام 330 على موقع بيزنطة، وكانت عاصمة الإمبراطورية البيزنطية حتى 1453 ثم للدولة العثمانية. وهي اليوم إسطنبول.",
    },
    keywords: ["constantinople", "القسطنطينية", "istanbul", "إسطنبول", "byzantium", "بيزنطة", "hagia sophia", "آيا صوفيا", "bosphorus"],
  },
  {
    id: "place-jerusalem", slug: "jerusalem", civIds: ["civ-islamic-civilization"], lat: 31.7683, lng: 35.2137, status: "reviewed", sourceIds: ["src-asbridge-crusades"],
    names: { en: "Jerusalem", ar: "القدس", de: "Jerusalem", fr: "Jérusalem", es: "Jerusalén", it: "Gerusalemme", zh: "耶路撒冷", hi: "यरूशलेम", pt: "Jerusalém", ru: "Иерусалим", bn: "জেরুজালেম", id: "Yerusalem" },
    summary: {
      en: "A city sacred to Judaism, Christianity and Islam, contested through the ages: taken by Babylon in 587/586 BCE, by Rome in 70 CE, by the first crusaders in 1099 and recovered by Saladin in 1187.",
      ar: "مدينة مقدسة في اليهودية والمسيحية والإسلام، تناوبت عليها الأمم: أخذتها بابل عام 587/586 ق.م، وروما عام 70 م، والصليبيون الأوائل عام 1099، واستردها صلاح الدين عام 1187.",
    },
    keywords: ["jerusalem", "القدس", "al-quds", "temple mount", "جبل الهيكل", "aqsa", "الأقصى", "holy city"],
  },
  {
    id: "place-mecca", slug: "mecca", civIds: ["civ-islamic-civilization"], lat: 21.4225, lng: 39.8262, status: "reviewed", sourceIds: ["src-peters-mecca", "src-hodgson-islam"],
    names: { en: "Mecca", ar: "مكة المكرمة", de: "Mekka", fr: "La Mecque", es: "La Meca", it: "La Mecca", zh: "麦加", hi: "मक्का", pt: "Meca", ru: "Мекка", bn: "মক্কা", id: "Makkah" },
    summary: {
      en: "The holiest city of Islam, birthplace of the Prophet Muhammad and home of the Kaaba, toward which Muslims pray and to which they travel on the Hajj pilgrimage.",
      ar: "أقدس مدن الإسلام، مولد النبي محمد ﷺ وموطن الكعبة التي يتجه إليها المسلمون في الصلاة ويقصدونها في الحج.",
    },
    keywords: ["mecca", "مكة", "kaaba", "الكعبة", "hajj", "الحج", "qibla", "القبلة"],
  },
  {
    id: "place-timbuktu", slug: "timbuktu", civIds: ["civ-mali-empire"], lat: 16.7666, lng: -3.0026, status: "reviewed", sourceIds: ["src-levtzion-mali"],
    names: { en: "Timbuktu", ar: "تمبكتو", de: "Timbuktu", fr: "Tombouctou", es: "Timbuktú", it: "Timbuctù", zh: "廷巴克图", hi: "टिम्बक्टू", pt: "Tombuctu", ru: "Тимбукту", bn: "টিমবাকটু", id: "Timbuktu" },
    summary: {
      en: "A caravan city at the Niger bend, in present-day Mali, that grew rich on the gold-salt trade and became a famed center of Islamic scholarship, with the Sankore mosque-university at its heart.",
      ar: "مدينة قوافل عند منعطف النيجر، في مالي الحالية، ازدهرت بتجارة الذهب والملح وصارت مركزًا شهيرًا للعلم الإسلامي وفي قلبها جامع-جامعة سنكوري.",
    },
    keywords: ["timbuktu", "تمبكتو", "mali", "مالي", "sankore", "سنكوري", "manuscripts", "المخطوطات", "niger", "النيجر"],
  },
  {
    id: "place-great-zimbabwe-city", slug: "great-zimbabwe-site", civIds: ["civ-great-zimbabwe"], lat: -20.2673, lng: 30.9334, status: "reviewed", sourceIds: ["src-pikirayi-zimbabwe"],
    names: { en: "Great Zimbabwe", ar: "زيمبابوي العظمى", de: "Groß-Simbabwe", fr: "Grand Zimbabwe", es: "Gran Zimbabue", it: "Grande Zimbabwe", zh: "大津巴布韦遗址", hi: "ग्रेट ज़िम्बाब्वे", pt: "Grande Zimbábue", ru: "Большой Зимбабве", bn: "গ্রেট জিম্বাবুয়ে", id: "Zimbabwe Raya" },
    summary: {
      en: "The stone ruins of the Shona capital near Masvingo, Zimbabwe, built without mortar between about 1100 and 1450; its Great Enclosure is the largest ancient structure in sub-Saharan Africa.",
      ar: "أطلال حجرية لعاصمة شونا قرب ماسفينغو بزيمبابوي، بُنيت دون ملاط بين نحو 1100 و1450؛ ويعد سياجها العظيم أكبر بناء قديم في أفريقيا جنوب الصحراء.",
    },
    keywords: ["great zimbabwe", "زيمبابوي", "great enclosure", "السياج العظيم", "shona", "سونا", "masvingo"],
  },
  {
    id: "place-angkor", slug: "angkor", civIds: ["civ-khmer-empire"], lat: 13.4125, lng: 103.867, status: "reviewed", sourceIds: ["src-coe-angkor"],
    names: { en: "Angkor", ar: "أنغكور", de: "Angkor", fr: "Angkor", es: "Angkor", it: "Angkor", zh: "吴哥", hi: "अंगकोर", pt: "Angkor", ru: "Ангкор", bn: "আঙ্কর", id: "Angkor" },
    summary: {
      en: "The capital region of the Khmer Empire in Cambodia, holding Angkor Wat, the largest religious monument in the world by land area, and the walled city of Angkor Thom.",
      ar: "منطقة عاصمة إمبراطورية الخمير في كمبوديا، تضم أنغكور وات، أكبر نصب ديني في العالم من حيث المساحة، ومدينة أنغكور توم المسورة.",
    },
    keywords: ["angkor", "أنغكور", "angkor wat", "أنغكور وات", "cambodia", "كمبوديا", "khmer", "الخمير"],
  },
  {
    id: "place-machu-picchu", slug: "machu-picchu", civIds: ["civ-inca-empire"], lat: -13.1631, lng: -72.545, status: "reviewed", sourceIds: ["src-daltroy-inca", "src-bingham-machu"],
    names: { en: "Machu Picchu", ar: "ماتشو بيتشو", de: "Machu Picchu", fr: "Machu Picchu", es: "Machu Picchu", it: "Machu Picchu", zh: "马丘比丘", hi: "माछु पिच्छु", pt: "Machu Picchu", ru: "Мачу-Пикчу", bn: "মাচু পিচু", id: "Machu Picchu" },
    summary: {
      en: "A 15th-century Inca royal estate high in the Peruvian Andes, built under the emperor Pachacuti and brought to world attention by Hiram Bingham in 1911.",
      ar: "ضيعة ملكية إنكية من القرن الخامس عشر عالية في أنديز بيرو، بناها الإمبراطور باتشاكوتي، ولفت إليها أنظار العالم هيرام بينغهام عام 1911.",
    },
    keywords: ["machu picchu", "ماتشو بيتشو", "inca", "الإنكا", "peru", "بيرو", "pachacuti", "باتشاكوتي", "andes", "الأنديز"],
  },
  {
    id: "place-chichen-itza", slug: "chichen-itza", civIds: ["civ-maya"], lat: 20.6843, lng: -88.5678, status: "reviewed", sourceIds: ["src-coe-maya"],
    names: { en: "Chichen Itza", ar: "تشيتشن إيتزا", de: "Chichén Itzá", fr: "Chichén Itzá", es: "Chichén Itzá", it: "Chichén Itzá", zh: "奇琴伊察", hi: "चिचेन इत्ज़ा", pt: "Chichén Itzá", ru: "Чичен-Ица", bn: "চিচেন ইতজা", id: "Chichen Itza" },
    summary: {
      en: "A major Maya city in Yucatán, Mexico, flourishing in the Terminal Classic and Early Postclassic periods, famous for the pyramid of El Castillo and its sacred cenote.",
      ar: "مدينة مايا كبرى في يوكاتان بالمكسيك، ازدهرت في أواخر العصر الكلاسيكي وبداية ما بعد الكلاسيكي، وتشتهر بهرم «الكاستيو» وبئرها المقدس (السينوته).",
    },
    keywords: ["chichen itza", "تشيتشن إيتزا", "maya", "المايا", "yucatan", "يوكاتان", "el castillo", "cenote"],
  },
  {
    id: "place-xian", slug: "xian-terracotta-army-site", civIds: ["civ-ancient-china"], lat: 34.3843, lng: 109.2785, status: "reviewed", sourceIds: ["src-portal-terracotta"],
    names: { en: "Mausoleum of the First Qin Emperor, Xi'an", ar: "ضريح الإمبراطور تشين الأول، شيان", de: "Mausoleum des ersten Qin-Kaisers, Xi'an", fr: "Mausolée du premier empereur Qin, Xi'an", es: "Mausoleo del primer emperador Qin, Xi'an", it: "Mausoleo del primo imperatore Qin, Xi'an", zh: "秦始皇陵（西安）", hi: "प्रथम क़िन सम्राट का समाधि, शीआन", pt: "Mausoléu do primeiro imperador Qin, Xi'an", ru: "Мавзолей первого императора Цинь, Сиань", bn: "প্রথম ছিন সম্রাটের সমাধিসৌধ, শিয়ান", id: "Makam Kaisar Qin Pertama, Xi'an" },
    summary: {
      en: "The tomb complex of Qin Shi Huang near Xi'an, guarded by the Terracotta Army discovered by local farmers in 1974; thousands of life-sized soldiers have been excavated.",
      ar: "مجمع قبر تشين شي هوانغ قرب شيان، تحرسه ألوف الجنود الطينية بالحجم الطبيعي التي اكتشفها فلاحون محليون عام 1974.",
    },
    keywords: ["xian", "شيان", "terracotta army", "جيش التراكوتا", "qin shi huang", "تشين شي هوانغ", "mausoleum", "الضريح"],
  },
  {
    id: "place-guwahati", slug: "guwahati-saraighat", civIds: ["civ-ahom-kingdom"], lat: 26.1445, lng: 91.7362, status: "reviewed", sourceIds: ["src-baruah-assam"],
    names: { en: "Guwahati (Saraighat)", ar: "غواهاتي (سارايغات)", de: "Guwahati (Saraighat)", fr: "Guwahati (Saraighat)", es: "Guwahati (Saraighat)", it: "Guwahati (Saraighat)", zh: "古瓦哈提（萨莱加特）", hi: "गुवाहाटी (साराईघाट)", pt: "Guwahati (Saraighat)", ru: "Гувахати (Сарайгхат)", bn: "গুয়াহাটি (সারাইঘাট)", id: "Guwahati (Saraighat)" },
    summary: {
      en: "The great city of the Brahmaputra valley and the site of Assam's most famous battle. Guwahati, the Ahoms' western gateway and the seat of their Barphukan viceroy, changed hands repeatedly in the seventeenth-century wars with the Mughals: Mir Jumla took it in 1662, Lachit Barphukan retook it in 1667. On the river at Saraighat, just west of the town where the Brahmaputra narrows between hills, Lachit's fleet destroyed Ram Singh's Mughal armada in March 1671, ending Mughal expansion into the northeast. The earthen ramparts of the Ahom defenses were still visible in the nineteenth century. Today Guwahati is Assam's largest city, and the Saraighat bridge crosses the river beside the old battlefield.",
      ar: "المدينة الكبرى في وادي براهمابوترا ومسرح أشهر معارك آسام. غواهاتي، البوابة الغربية للأهوم ومقر نائب ملكهم البارفوكان، تبادلتها الأيدي مرارًا في حروب القرن السابع عشر مع المغول: أخذها مير جملة عام 1662، واستردها لاتشيت بارفوكان عام 1667. وعلى النهر عند سارايغات، غرب المدينة حيث يضيق براهمابوترا بين التلال، دمّر أسطول لاتشيت أسطول رام سينغ المغولي في مارس 1671، منهيًا التوسع المغولي في الشمال الشرقي. وكانت سواتر الدفاعات الأهومية الترابية ما تزال مرئية في القرن التاسع عشر. اليوم غواهاتي أكبر مدن آسام، ويعبر جسر سارايغات النهر بجوار ساحة المعركة القديمة.",
    },
    keywords: ["guwahati", "غواهاتي", "saraighat", "سارايغات", "ahom", "أهوم", "brahmaputra", "براهمابوترا", "assam", "آسام", "lachit", "لاتشيت", "1671", "1671"],
  },
  {
    id: "place-harar", slug: "harar", civIds: ["civ-adal-sultanate"], lat: 9.3112, lng: 42.1214, status: "reviewed", sourceIds: ["src-abir-ethiopia"],
    names: { en: "Harar", ar: "هرر", de: "Harar", fr: "Harar", es: "Harar", it: "Harar", zh: "哈勒尔", hi: "हरर", pt: "Harar", ru: "Харэр", bn: "হারার", id: "Harar" },
    summary: {
      en: "The walled Muslim city of the eastern Ethiopian highlands, capital of the Adal Sultanate's later years and one of the oldest centers of Islamic learning in Africa. Harar became the seat of the Adal emirs in 1520, and after Imam Ahmad Gran's death his successor Nur ibn Mujahid surrounded it with the wall and five gates that still stand. Inside, packed into less than a square kilometer, grew a city of some three hundred mosques and shrines, a script tradition (Ajemi, Harari written in Arabic letters), and a caravan trade in coffee, ivory and dyes that linked the highlands to Zeila and Berbera. To many Ethiopians it was the 'fourth holy city' of Islam; to emirs it was a fortress that never fell to the highland armies. Harar's old town is now a UNESCO World Heritage site.",
      ar: "المدينة المسلمة المسوَّرة في مرتفعات إثيوبيا الشرقية، عاصمة سنوات سلطنة عدل الأخيرة وأقدم مراكز العلم الإسلامي في أفريقيا. صارت هرر مقر أمراء عدل عام 1520، وبعد مقتل الإمام أحمد غران أحاطها خلفه نور بن مجاهد بسورها وبواباتها الخمس القائمة حتى اليوم. وداخلها، في أقل من كيلومتر مربع، نمت مدينة من نحو ثلاثمائة مسجد ومرقد، وتقليد كتابي (الأجمي، اللغة الهررية بحروف عربية)، وتجارة قوافل في البن والعاج والأصباغ تصل المرتفعات بزيلع وبربرة. كانت عند كثير من الإثيوبيين «المدينة المقدسة الرابعة» في الإسلام، وعند الأمراء حصنًا لم يسقط أبدًا في يد جيوش المرتفعات. مدينة هرر القديمة اليوم موقع تراث عالمي لليونسكو.",
    },
    keywords: ["harar", "هرر", "adal", "عدل", "ethiopia", "إثيوبيا", "walled city", "المدينة المسوَّرة", "ajemi", "الأجمي", "coffee", "البن", "unesco", "اليونسكو", "jugol", "جوجول"],
  },
  {
    id: "place-sennar", slug: "sennar", civIds: ["civ-funj-sultanate"], lat: 13.5536, lng: 33.5672, status: "reviewed", sourceIds: ["src-holt-sudan"],
    names: { en: "Sennar", ar: "سنار", de: "Sannar", fr: "Sennar", es: "Sennar", it: "Sennar", zh: "森纳尔", hi: "सन्नार", pt: "Sennar", ru: "Сеннар", bn: "সেন্নার", id: "Sennar" },
    summary: {
      en: "The capital of the Funj 'Black Sultanate' on the Blue Nile. From its founding by Amara Dunqas in 1504, Sennar grew from a Funj war-camp into the political center of the Sudanese riverlands: a walled city of mud-brick palaces and mosques where the sultan's court, the vassal kings' embassies and the traders of three directions met. Caravans brought gold, ivory, slaves and ostrich feathers from the south and west; downstream went the road to Egypt, upstream to Ethiopia, east to the Red Sea ports. Its Quranic schools and Sufi saints made it a center of Islamic learning for the whole region. The city declined as the Hamaj regents seized real power in the eighteenth century, and Ismail Kamil Pasha's Egyptian army took it almost unopposed in 1821. The modern town lies beside the later Sennar dam.",
      ar: "عاصمة «السلطنة الزرقاء» الفونجية على النيل الأزرق. منذ أسسها عمارة دنقس عام 1504، نمت سنار من معسكر حرب فونجي إلى مركز سياسي لأرض الأنهار السودانية: مدينة مسوَّرة بقصور ومساجد من اللبن يلتقي فيها بلاط السلطان وسفراء الملوك التابعين وتجار ثلاثة اتجاهات. جلبت القوافل الذهب والعاج والعبيد وريش النعام من الجنوب والغرب؛ وإلى المصب طريق مصر، وإلى المنبع طريق إثيوبيا، وشرقًا موانئ البحر الأحمر. جعلتها خلاويها وأولياؤها الصوفية مركز علم إسلاميًا للإقليم كله. ذبُلت المدينة حين استأثر ولاة الحمج بالسلطة الفعلية في القرن الثامن عشر، وأخذها جيش إسماعيل كامل باشا المصري بلا مقاومة تقريبًا عام 1821. تقع المدينة الحديثة بجوار سد سنار اللاحق.",
    },
    keywords: ["sennar", "سنار", "funj", "الفونج", "sudan", "السودان", "blue nile", "النيل الأزرق", "black sultanate", "السلطنة الزرقاء", "1504", "1504", "sudanese history", "التاريخ السوداني"],
  },
  {
    id: "place-skopje", slug: "skopje", civIds: ["civ-medieval-serbia"], lat: 41.9973, lng: 21.4280, status: "reviewed", sourceIds: ["src-fine-late-balkans"],
    names: { en: "Skopje", ar: "سكوبيه", de: "Skopje", fr: "Skopje", es: "Skopje", it: "Skopje", zh: "斯科普里", hi: "स्कोप्ये", pt: "Skopje", ru: "Скопье", bn: "স্কপিয়ে", id: "Skopje" },
    summary: {
      en: "The Vardar valley city where Stefan Dusan was crowned emperor of the Serbs and Greeks on Easter 1346. An Illyrian, Roman, Byzantine and Bulgarian town before the Nemanjic kings took it in 1282, Skopje became Dusan's capital because it sat at the center of his new Macedonian conquests: from its fortress above the river he governed an empire stretching from the Danube to the Gulf of Corinth, and in its churches his new patriarch crowned him. Under Ottoman rule from 1392 it became Uskub, a Balkan garrison and trading city of caravanserais, mosques and the great stone bridge that still crosses the Vardar. Today it is the capital of North Macedonia, its old bazaar and fortress overlooking layers of every state that claimed it.",
      ar: "مدينة وادي فاردار حيث توّج ستيفان دوشان إمبراطورًا للصرب واليونانيين في فصح 1346. كانت سكوبيه مدينة إيليرية ثم رومانية ثم بيزنطية ثم بلغارية قبل أن يأخذها ملوك نيمانيتش عام 1282، وصارت عاصمة دوشان لأنها قعدت في قلب فتوحاته المقدونية الجديدة: من قلعتها المطلة على النهر حكم إمبراطورية ممتدة من الدانوب إلى خليج كورنثوس، وفي كنائسها توّجه بطريركه الجديد. وتحت الحكم العثماني منذ 1392 صارت أوسكوب، مدينة حامية وتجارة بالقنايات بخاناتها ومساجدها وجسرها الحجري العظيم الذي ما زال يعبر الفاردار. اليوم هي عاصمة مقدونيا الشمالية، ويطل بازارها القديم وقلعتها على طبقات كل دولة ادعتها.",
    },
    keywords: ["skopje", "سكوبيه", "uskub", "أوسكوب", "dusan", "دوشان", "1346", "1346", "vardar", "فاردار", "macedonia", "مقدونيا", "serbia", "صربيا"],
  },
  {
    id: "place-trebizond-city", slug: "trebizond-city", civIds: ["civ-empire-of-trebizond"], lat: 41.0027, lng: 39.7168, status: "reviewed", sourceIds: ["src-miller-trebizond", "src-herrin-byzantium"],
    names: { en: "Trebizond", ar: "طرابزون", de: "Trapezunt", fr: "Trébizonde", es: "Trebisonda", it: "Trebisonda", zh: "特拉比松", hi: "त्रेबिज़ॉन्ड", pt: "Trebizonda", ru: "Трапезунд", bn: "ত্রেবিজন্ড", id: "Trebisonda" },
    summary: {
      en: "The Black Sea fortress-city that for 257 years was the capital of Byzantium's last Greek empire. Trebizond's site explains its history: a steep-walled citadel plateau between two ravines, a sheltered harbor at the end of the caravan road from Tabriz, and the Pontic mountains walling it off from the Anatolian interior. The Grand Komnenoi ruled from its citadel, filled its churches - above all the thirteenth-century Hagia Sophia with its frescoes - and grew rich on the transit trade between Central Asia and the Genoese and Venetian sea lanes. The city's Greek, Armenian, Georgian and Italian quarters made it one of the Black Sea's cosmopolitan ports. Mehmed II took it in 1461, and as Ottoman Trabzon it remained the region's great port; the old walls, Hagia Sophia and the cliff-hung Sumela monastery nearby still carry the empire's memory.",
      ar: "مدينة القلعة على البحر الأسود التي كانت 257 عامًا عاصمة آخر إمبراطوريات بيزنطة اليونانية. يفسر موقع طرابزون تاريخها: هضبة قلعة شديدة الانحدار بين واديين، ومرفأ محمي عند نهاية طريق قوافل تبريز، وجبال البنطس تحجبها عن داخل الأناضول. حكم الكومنينيون الكبار من قلعتها، وملأوا كنائسها، وأهمها آيا صوفيا القرن الثالث عشر بجدارياتها، واغتنوا من تجارة العبور بين آسيا الوسطى وخطوط الملاحة الجنوية والبندقية. جعلت أحياؤها اليونانية والأرمنية والجورجية والإيطالية منها أحد أكثر موانئ البحر الأسود عالمية. أخذها محمد الثاني عام 1461، وبقيت بوصفها طرابزون العثمانية ميناء الإقليم الكبير؛ وما زالت أسوارها القديمة وآيا صوفيا ودير سوميلا المعلّق على الجرف قربها تحمل ذاكرة الإمبراطورية.",
    },
    keywords: ["trebizond", "طرابزون", "trabzon", "طرابزون", "hagia sophia", "آيا صوفيا", "komnenos", "الكومنينيون", "black sea", "البحر الأسود", "sumela", "سوميلا", "1461", "1461"],
  },
  {
    id: "place-bidar", slug: "bidar", civIds: ["civ-bahmani-sultanate"], lat: 17.9133, lng: 77.5301, status: "reviewed", sourceIds: ["src-sherwani-bahmani", "src-jackson-delhi"],
    names: { en: "Bidar", ar: "بيدر", de: "Bidar", fr: "Bidar", es: "Bidar", it: "Bidar", zh: "比达尔", hi: "बीदर", pt: "Bidar", ru: "Бидар", bn: "বিদর", id: "Bidar" },
    summary: {
      en: "The Deccan fortress-city that the Bahmani sultans made their capital in the 1420s, moving up from Gulbarga to its healthier plateau. Bidar's fort, rebuilt in laterite and basalt with massive bastions and a triple moat, became one of the strongest in India; inside it, Ahmad Shah Wali's palaces and, above all, Mahmud Gawan's great madrasa of 1453 - a three-story Persian-style college for five hundred students, faced in glazed tile - made the city a showpiece of Deccan court culture. Persian merchants, Sufi saints, Turkish gunners and Dakhani poets all crowded its bazaars, and its craftsmen perfected Bidri ware, the black-metal inlay work still made there. After the Bahmanis collapsed, the Barid Shahi and then Adil Shahi rulers held Bidar until Aurangzeb took it in 1656; the ruined madrasa and tombs of the sultans still stand on the plateau.",
      ar: "مدينة القلعة في الدكن التي جعلها سلاطين البهمنية عاصمتهم في عشرينيات القرن الخامس عشر، منتقلين من غولبرغا إلى هضبتها الأصح هواءً. صار حصن بيدر، المجدد باللاتيريت والبازلت بأسواره الضخمة وخندقه الثلاثي، من أقوى حصون الهند؛ وداخله جعلت قصور أحمد شاه ولي، وقبل كل شيء مدرسة محمود جوان الكبرى عام 1453، كلية من ثلاثة طوابق على الطراز الفارسي لخمسمائة طالب مكسوة بالخزف المزجج، المدينة تحفة ثقافة بلاط الدكن. احتشد في بازاراتها التجار الفرس والأولياء الصوفية والمدفعجية الأتراك وشعراء الدكن، وأتقن حرفيوها صناعة «بيدري»، ترصيع المعدن الأسود الذي ما زال يُصنع فيها. بعد انهيار البهمنية، حكمها البريد شاهيون ثم العادل شاهيون حتى أخذها أورنغزيب عام 1656؛ وما زالت المدرسة الخرِبة وأضرحة السلاطين قائمة على الهضبة.",
    },
    keywords: ["bidar", "بيدر", "bahmani", "البهمنية", "madrasa", "المدرسة", "mahmud gawan", "محمود جوان", "deccan", "الدكن", "bidri", "بيدري", "1453", "1453"],
  },
  {
    id: "place-charaideo", slug: "charaideo", civIds: ["civ-ahom-kingdom"], lat: 27.0027, lng: 95.0870, status: "reviewed", sourceIds: ["src-baruah-assam"],
    names: { en: "Charaideo", ar: "تشارايديو", de: "Charaideo", fr: "Charaideo", es: "Charaideo", it: "Charaideo", zh: "查莱迪奥", hi: "चारायदेव", pt: "Charaideo", ru: "Чарайдео", bn: "চারাইদেও", id: "Charaideo" },
    summary: {
      en: "The first capital of the Ahom kingdom and the dynasty's sacred burial ground, set among the foothills of eastern Assam. Sukaphaa founded his seat here in 1253 after twenty-five years of moving down the Brahmaputra valley, and although later kings moved the court to other cities, Charaideo kept its ritual role: here the Ahom kings were buried in great vaulted maidams - earthen pyramids over brick chambers, stocked with weapons, vessels and, in the early centuries, the king's attendants for the afterlife. Ninety-odd of these royal tumuli still crown the hill, the largest concentration of such monuments in India, often compared to the pyramids for their dynasty's memory. The site's name means 'the shining city on the hill' in the Tai language. Charaideo was inscribed as a UNESCO World Heritage site in 2024.",
      ar: "أولى عواصم مملكة أهوم والمقبرة المقدسة للسلالة، بين تلال آسام الشرقية. أسس سوكافا مقره هنا عام 1253 بعد خمسة وعشرين عامًا من النزول في وادي براهمابوترا، ومع انتقال الملوك اللاحقين بالبلاط إلى مدن أخرى، احتفظت تشارايديو بدورها الطقسي: هنا دُفن ملوك أهوم في «مايدامات» عظيمة مقببة، أهرامات ترابية فوق حجرات من اللبن، مزودة بالأسلحة والأوعية، وفي القرون الأولى بخدم الملك لحياته الآخرة. ما زال نحو تسعين من هذه التلال الملكية يتوّج الهضبة، أكبر تجمع من نوعه في الهند، وكثيرًا ما يُقاس بالأهرامات في ذاكرة سلالته. اسم الموقع يعني «المدينة المشرقة على التل» بلغة التاي. أُدرجت تشارايديو موقع تراث عالمي لليونسكو عام 2024.",
    },
    keywords: ["charaideo", "تشارايديو", "maidam", "مايدام", "ahom", "أهوم", "assam", "آسام", "burial mounds", "تلال الدفن", "unesco", "اليونسكو", "sukaphaa", "سوكافا", "1253", "1253"],
  },
  {
    id: "place-dali-erhai", slug: "dali-erhai", civIds: ["civ-nanzhao"], lat: 25.6065, lng: 100.2676, status: "reviewed", sourceIds: ["src-backus-nanzhao"],
    names: { en: "Dali and Erhai", ar: "دالي وأرهاي", de: "Dali und der Erhai-See", fr: "Dali et le lac Erhai", es: "Dali y el lago Erhai", it: "Dali e il lago Erhai", zh: "大理与洱海", hi: "दाली और एरहाई झील", pt: "Dali e o lago Erhai", ru: "Дали и озеро Эрхай", bn: "দালি ও এরহাই হ্রদ", id: "Dali dan Danau Erhai" },
    summary: {
      en: "The lake basin in Yunnan that was the heartland of the Nanzhao and Dali kingdoms. Between the Cangshan mountains and the forty-kilometer Erhai lake, the Bai people built the capitals that ruled southwest China for five centuries: Taihe and then Yangjumie, near modern Dali town, defended by walls that ran from peaks to shore. Here the Nanzhao kings held court between Tang China, Tibet and Southeast Asia, raised armies that twice destroyed Tang expeditionary forces, and endowed Buddhist temples; the Three Pagodas of the Chongsheng temple, built under Nanzhao and Dali, still stand against the mountains. After the Mongol conquest of 1253 the Dali kingdom's royal family governed as Yuan vassals. The old town and its pagodas remain the region's emblem, and the Nanzhao Dehua Stele preserves the kingdom's own account of its wars.",
      ar: "حوض البحيرة في يونان الذي كان قلب مملكتي نانتشاو ودالي. بين جبال تسانغشان وبحيرة أرهاي الممتدة أربعين كيلومترًا، بنى شعب الباي العواصم التي حكمت جنوب غرب الصين خمسة قرون: تايهي ثم يانغجومييه قرب مدينة دالي الحديثة، تحميها أسوار تمتد من القمم إلى الشاطئ. هنا عقد ملوك نانتشاو بلاطهم بين الصين التانغية والتبت وجنوب شرق آسيا، وأخرجوا جيوشًا دمّرت مرتين حملات تانغ، وأوقفوا معابد بوذية؛ وما زالت الأبراج الثلاثة لمعبد تشونغشنغ، المبنية في عهدي نانتشاو ودالي، قائمة في وجه الجبال. بعد الفتح المغولي عام 1253 حكمت أسرة مملكة دالي تابعةً لليوان. تبقى المدينة القديمة وأبراجها شعار الإقليم، وتحفظ مسلة نانتشاو ديهوا سرد المملكة نفسها لحروبها.",
    },
    keywords: ["dali", "دالي", "erhai", "أرهاي", "nanzhao", "نانتشاو", "yunnan", "يونان", "three pagodas", "الأبراج الثلاثة", "bai", "الباي", "dehua stele", "مسلة ديهوا", "cangshan", "تسانغشان"],
  },
  {
    id: "place-acre-port", slug: "acre-crusader-port", civIds: ["civ-crusader-states"], lat: 32.9275, lng: 35.0816, status: "reviewed", sourceIds: ["src-asbridge-crusades", "src-irwin-mamluks"],
    names: { en: "Acre", ar: "عكا", de: "Akkon", fr: "Acre (Saint-Jean-d'Acre)", es: "Acre", it: "San Giovanni d'Acri", zh: "阿卡", hi: "अक्का", pt: "Acre", ru: "Акра", bn: "আক্কা", id: "Akko" },
    summary: {
      en: "The richest port of the Crusader Levant and the last capital of Outremer. After Jerusalem fell in 1187, Acre - Saint-Jean-d'Acre to the Franks - took its place: a double-walled peninsula city where the Templars, Hospitallers and Teutonic Knights kept their headquarters, the Italian communes of Venice, Genoa and Pisa ran fortified merchant quarters, and the spice and silk trade of the East passed into European hands. Its wealth paid for the crusading war effort, and its harbor made it the landing point of every great crusade from Richard the Lionheart's onward. When Sultan al-Ashraf Khalil stormed it in May 1291, Latin rule in the Levant died with its defenders. The Crusader city was buried under the Ottoman town, and its vaulted halls - the Hospitaller refectory, the Templar tunnel, the knights' quarter - are excavated today beneath modern Acre's streets.",
      ar: "أغنى موانئ الشام الصليبي وآخر عواصم أوترمير. بعد سقوط القدس عام 1187، حلّت عكا، «سان جان داكر» عند الفرنجة، محلها: مدينة شبه جزيرة مزدوجة الأسوار، اتخذت فيها الداوية والإسبتارية وفرسان التيوتون مقارها، وأدارت بلديات البندقية وجنوة وبيزا الإيطالية أحياء تجارية محصنة، وعبرت تجارة التوابل والحرير الشرقية إلى الأيدي الأوروبية. موّلت ثروتها المجهود الحربي الصليبي، وجعلها مرفؤها نقطة نزول كل حملة صليبية كبرى منذ حملة ريتشارد قلب الأسد. وحين اقتحمها السلطان الأشرف خليل في مايو 1291، مات الحكم اللاتيني في الشام مع مدافعيها. دُفنت المدينة الصليبية تحت البلدة العثمانية، وقاعاتها المقببة، قاعة طعام الإسبتارية ونفق الداوية وحي الفرسان، تُنقّب اليوم تحت شوارع عكا الحديثة.",
    },
    keywords: ["acre", "عكا", "akko", "عكو", "crusades", "الحملات الصليبية", "outremer", "أوترمير", "1291", "1291", "templars", "الداوية", "hospitallers", "الإسبتارية", "1291 siege", "حصار عكا"],
  },
  {
    id: "place-santa-marta", slug: "santa-marta", civIds: ["civ-gran-colombia"], lat: 11.2404, lng: -74.2110, status: "reviewed", sourceIds: ["src-lynch-bolivar"],
    names: { en: "Santa Marta", ar: "سانتا مارتا", de: "Santa Marta", fr: "Santa Marta", es: "Santa Marta", it: "Santa Marta", zh: "圣玛尔塔", hi: "सान्ता मार्ता", pt: "Santa Marta", ru: "Санта-Марта", bn: "সান্তা মার্তা", id: "Santa Marta" },
    summary: {
      en: "The oldest surviving Spanish city in Colombia (founded 1525) and the place where Simon Bolivar died. Santa Marta, a Caribbean port beneath the Sierra Nevada, was a minor backwater of Bolivar's Gran Colombia when the sick, stripped Liberator arrived in December 1830, meaning to sail into European exile. Too weak to travel, he was carried to the Quinta de San Pedro Alejandrino, a sugar estate outside town, and died there on 17 December 1830, aged forty-seven, dictating a final proclamation that begged Colombians to hold the union together: 'If my death helps to end parties and consolidate the union, I shall go to the grave content.' The estate is now a shrine of Latin American memory, guarded by Colombia's army, and the city's cathedral held his remains until they were carried to Caracas in 1842.",
      ar: "أقدم مدينة إسبانية باقية في كولومبيا (تأسست 1525) والمكان الذي مات فيه سيمون بوليفار. كانت سانتا مارتا، ميناء كاريبيًا عند سفوح سييرا نيفادا، بلدة نائية في كولومبيا الكبرى البوليفارية حين وصلها المحرر المريض المجرد من كل شيء في ديسمبر 1830، قاصدًا الإبحار إلى المنفى الأوروبي. أعياه السفر، فحُمل إلى كينتا دي سان بيدرو أليخاندرينو، مزرعة سكر خارج المدينة، ومات فيها في 17 ديسمبر 1830 عن سبعة وأربعين عامًا، مُمليًا إعلانه الأخير الذي رجا فيه الكولومبيين التمسك بالاتحاد: «إن كان موتي يساعد على إنهاء الأحزاب وتوثيق الاتحاد، فسأذهب إلى القبر قانعًا». المزرعة اليوم مزار للذاكرة اللاتينية الأمريكية تحرسه القوات الكولومبية، واحتفظت كاتدرائية المدينة برفاته حتى نُقلت إلى كاراكاس عام 1842.",
    },
    keywords: ["santa marta", "سانتا مارتا", "bolivar death", "وفاة بوليفار", "1830", "1830", "quinta de san pedro", "كينتا دي سان بيدرو", "gran colombia", "كولومبيا الكبرى", "caribbean", "الكاريبي"],
  },
  {
    id: "place-petropolis", slug: "petropolis", civIds: ["civ-empire-of-brazil"], lat: -22.5050, lng: -43.1786, status: "reviewed", sourceIds: ["src-barman-brazil", "src-schwarcz-pedro"],
    names: { en: "Petrópolis", ar: "بتروبوليس", de: "Petrópolis", fr: "Petrópolis", es: "Petrópolis", it: "Petrópolis", zh: "彼得罗波利斯", hi: "पेट्रोपोलिस", pt: "Petrópolis", ru: "Петрополис", bn: "পেত্রোপোলিস", id: "Petrópolis" },
    summary: {
      en: "The mountain summer capital of the Brazilian Empire, named for the two Pedros. Pedro I bought a cool-climate estate in the Serra dos Orgaos above Rio's heat in 1830, and his son Pedro II made the dream real from 1843, laying out a planned town settled largely by German immigrants around a summer palace. Every Brazilian summer the whole court, the diplomatic corps and the machinery of government moved up the mountain, making Petropolis the informal second capital of the empire; Pedro II's neoclassical palace, finished in 1862, was his favorite residence. The town also saw the empire's end approaching: it was there in 1887 that Princess Isabel signed the first of the abolitionist laws she would complete with the Golden Law. The palace is now the Imperial Museum, holding the crown jewels of the Brazilian monarchy.",
      ar: "العاصمة الصيفية الجبلية للإمبراطورية البرازيلية، سُميت على اسم بيدرو الأول والثاني. اشترى بيدرو الأول ضيعة معتدلة المناخ في سيرا دوس أورغاوس فوق حر ريو عام 1830، وحقق ابنه بيدرو الثاني الحلم منذ 1843، مُخططًا مدينة استقر فيها مهاجرون ألمان في الأغلب حول قصر صيفي. كان البلاط كله والسلك الدبلوماسي وجهاز الحكم ينتقل كل صيف برازيلي إلى الجبل، فصارت بتروبوليس العاصمة الثانية غير الرسمية للإمبراطورية؛ وكان قصر بيدرو الثاني النيوكلاسيكي، المكتمل عام 1862، مقره المفضل. شهدت المدينة أيضًا نهاية الإمبراطورية تقترب: فيها وقعت الأميرة إيزابيل عام 1887 أول قوانين الإلغاء التي ستكملها بالقانون الذهبي. القصر اليوم المتحف الإمبراطوري، وفيه مجوهرات تاج الملكية البرازيلية.",
    },
    keywords: ["petropolis", "بتروبوليس", "imperial palace", "القصر الإمبراطوري", "pedro ii", "بيدرو الثاني", "summer capital", "العاصمة الصيفية", "brazil", "البرازيل", "imperial museum", "المتحف الإمبراطوري"],
  },
  {
    id: "place-kathmandu-durbar", slug: "kathmandu-durbar-square", civIds: ["civ-shah-nepal"], lat: 27.7040, lng: 85.3072, status: "reviewed", sourceIds: ["src-whelpton-nepal", "src-stiller-gorkha"],
    names: { en: "Kathmandu Durbar Square", ar: "ساحة دوربار بكاتماندو", de: "Kathmandus Durbar-Platz", fr: "Place Durbar de Katmandou", es: "Plaza Durbar de Katmandú", it: "Durbar Square di Kathmandu", zh: "加德满都王宫广场", hi: "काठमांडू दरबार चौक", pt: "Praça Durbar de Catmandu", ru: "Дворцовая площадь Катманду", bn: "কাঠমান্ডু দরবার চত্ত্বর", id: "Alun-alun Durbar Kathmandu" },
    summary: {
      en: "The palace square of Kathmandu where the kings of Nepal were crowned for eight centuries. Built up by the Malla kings of the valley from the twelfth century onward, the square clustered the royal palace (Hanuman Dhoka), the pagoda temples of the tutelary deities, and the house of the Kumari, the living child-goddess who blessed the king's right to rule. When Prithvi Narayan Shah took Kathmandu in September 1768 - walking in during the Indra Jatra festival, when the whole city was in the streets - he seated himself on the Malla throne in this square and received the Kumari's blessing, legitimatizing conquest as succession. Every Shah king after him was crowned at Hanuman Dhoka, and the last, Gyanendra, held his coronation there in 2001, seven years before the monarchy ended. The square, partly rebuilt after the 2015 earthquake, is a UNESCO World Heritage site.",
      ar: "ساحة قصر كاتماندو حيث توّج ملوك نيبال ثمانية قرون. شيّدها ملوك مالا في الوادي منذ القرن الثاني عشر، فضمّت القصر الملكي (هانومان دوكا)، ومعابد الآلهة الحامية على طراز الباغودا، وبيت الكوماري، الإلهة الطفلة الحية التي تبارك حق الملك في الحكم. وحين أخذ بريثفي نارايان شاه كاتماندو في سبتمبر 1768، داخلًا أثناء مهرجان إندرا جاترا حين كانت المدينة كلها في الشوارع، جلس على عرش مالا في هذه الساحة ونال بركة الكوماري، فشرعن الفتح بوصفه خلافة. تُوّج بعده كل ملوك شاه في هانومان دوكا، وكان آخرهم غيانيندرا الذي أقام تتويجه هناك عام 2001، قبل سبع سنوات من نهاية الملكية. الساحة، المرممة جزئيًا بعد زلزال 2015، موقع تراث عالمي لليونسكو.",
    },
    keywords: ["kathmandu", "كاتماندو", "durbar square", "ساحة دوربار", "hanuman dhoka", "هانومان دوكا", "kumari", "الكوماري", "nepal", "نيبال", "1768", "1768", "malla", "مالا", "indra jatra", "إندرا جاترا"],
  },
];
