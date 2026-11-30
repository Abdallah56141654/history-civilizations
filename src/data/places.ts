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
];
