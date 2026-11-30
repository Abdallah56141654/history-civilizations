import type { HistoricalEvent } from "@/lib/types";

export const events: HistoricalEvent[] = [
  {
    id: "event-egypt-unification", slug: "unification-of-egypt", civIds: ["civ-ancient-egypt"], personIds: [], placeIds: [], year: -3100, approx: true, status: "reviewed", sourceIds: ["src-shaw-egypt", "src-wilkinson-egypt"],
    names: { en: "Unification of Egypt (traditional date)", ar: "توحيد مصر (تاريخ تقليدي)", de: "Einigung Ägyptens (traditionelles Datum)", fr: "Unification de l'Égypte (date traditionnelle)", es: "Unificación de Egipto (fecha tradicional)", it: "Unificazione dell'Egitto (data tradizionale)", zh: "埃及统一（传统年代）" , hi: "मिस्र का एकीकरण (पारंपरिक तिथि)", pt: "Unificação do Egito (data tradicional)", ru: "Объединение Египта (традиционная дата)", bn: "মিশরের ঐক্য (প্রচলিত তারিখ)", id: "Penyatuan Mesir (tanggal tradisional)"},
    summary: {
      en: "By tradition, Upper and Lower Egypt were joined under a single ruler around 3100 BCE. The date is approximate, and scholars debate how the unification actually happened.",
      ar: "تفيد التقاليد بأن مصر العليا والسفلى اتحدتا تحت حاكم واحد نحو عام 3100 ق.م. والتاريخ تقريبي، ويختلف الباحثون في كيفية حدوث التوحيد فعليًا.",
    },
    keywords: ["narmer", "نعرمر", "menes", "مينا", "first dynasty", "الأسرة الأولى", "upper egypt", "lower egypt"],
  },
  {
    id: "event-hammurabi-stele", slug: "hammurabi-law-stele", civIds: ["civ-mesopotamia"], personIds: ["person-hammurabi"], placeIds: ["place-babylon"], year: -1754, approx: true, status: "reviewed", sourceIds: ["src-roth-laws", "src-kuhrt-ane"],
    names: { en: "Hammurabi's law stele", ar: "مسلة قوانين حمورابي", de: "Stele mit dem Kodex Hammurabi", fr: "Stèle du code d'Hammurabi", es: "Estela del código de Hammurabi", it: "Stele del codice di Hammurabi", zh: "汉谟拉比法典石碑" , hi: "हम्मुराबी की विधि-शिलालेख", pt: "Estela das leis de Hamurabi", ru: "Стела законов Хаммурапи", bn: "হাম্মুরাবির আইন-স্তম্ভ", id: "Prasasti hukum Hammurabi"},
    summary: {
      en: "A stone stele carrying a prologue, some 280 legal provisions and an epilogue was set up under Hammurabi of Babylon. It was found at Susa in 1901–1902 and is now in the Louvre.",
      ar: "مسلة حجرية تحمل مقدمة ونحو 280 مادة قانونية وخاتمة أقيمت في عهد حمورابي ملك بابل. عُثر عليها في سوسة عامي 1901–1902 وهي اليوم في متحف اللوفر.",
    },
    keywords: ["code of hammurabi", "شريعة حمورابي", "قانون حمورابي", "laws", "louvre", "اللوفر", "susa", "سوسة"],
  },
  {
    id: "event-cyrus-babylon", slug: "persian-conquest-of-babylon", monthDay: [10, 12], civIds: ["civ-persian-empire", "civ-mesopotamia"], personIds: ["person-cyrus-the-great"], placeIds: ["place-babylon"], year: -539, status: "reviewed", sourceIds: ["src-briant-persia", "src-kuhrt-ane"],
    names: { en: "Persian conquest of Babylon", ar: "الفتح الفارسي لبابل", de: "Persische Eroberung Babylons", fr: "Conquête de Babylone par les Perses", es: "Conquista persa de Babilonia", it: "Conquista persiana di Babilonia", zh: "波斯征服巴比伦" , hi: "बेबीलोन पर फ़ारसी विजय", pt: "Conquista persa da Babilônia", ru: "Персидское завоевание Вавилона", bn: "ব্যাবিলনের পারসিক বিজয়", id: "Penaklukan Babilonia oleh Persia"},
    summary: {
      en: "In 539 BCE the army of Cyrus took Babylon, ending the Neo-Babylonian kingdom and bringing Mesopotamia into the Achaemenid Empire.",
      ar: "في عام 539 ق.م دخل جيش قورش بابل، فانتهت المملكة البابلية الحديثة وصارت بلاد الرافدين جزءًا من الإمبراطورية الأخمينية.",
    },
    keywords: ["cyrus", "قورش", "babylon", "بابل", "neo-babylonian", "nabonidus", "نابونيد"],
  },
  {
    id: "event-marathon", slug: "battle-of-marathon", civIds: ["civ-ancient-greece", "civ-persian-empire"], personIds: ["person-darius-i"], placeIds: [], year: -490, status: "reviewed", sourceIds: ["src-cartledge-greece", "src-briant-persia"],
    names: { en: "Battle of Marathon", ar: "معركة ماراثون", de: "Schlacht bei Marathon", fr: "Bataille de Marathon", es: "Batalla de Maratón", it: "Battaglia di Maratona", zh: "马拉松战役" , hi: "मैराथन का युद्ध", pt: "Batalha de Maratona", ru: "Битва при Марафоне", bn: "ম্যারাথনের যুদ্ধ", id: "Pertempuran Marathon"},
    summary: {
      en: "In 490 BCE an Athenian-led force defeated a Persian expeditionary force at Marathon in Attica, during the first Persian invasion of Greece.",
      ar: "في عام 490 ق.م هزمت قوة بقيادة أثينا قوة فارسية استكشافية في ماراثون بإقليم أتيكا، خلال الغزو الفارسي الأول لليونان.",
    },
    keywords: ["marathon", "ماراثون", "persian wars", "الحروب الفارسية", "athens", "أثينا", "greco-persian"],
  },
  {
    id: "event-gaugamela", slug: "battle-of-gaugamela", monthDay: [10, 1], civIds: ["civ-ancient-greece", "civ-persian-empire"], personIds: ["person-alexander-the-great"], placeIds: [], year: -331, status: "reviewed", sourceIds: ["src-briant-persia"],
    names: { en: "Battle of Gaugamela", ar: "معركة غوغميلا", de: "Schlacht von Gaugamela", fr: "Bataille de Gaugamèles", es: "Batalla de Gaugamela", it: "Battaglia di Gaugamela", zh: "高加米拉战役" , hi: "गौगामेला का युद्ध", pt: "Batalha de Gaugamela", ru: "Битва при Гавгамелах", bn: "গাউগামেলার যুদ্ধ", id: "Pertempuran Gaugamela"},
    summary: {
      en: "In 331 BCE Alexander the Great defeated the Persian king Darius III at Gaugamela in northern Mesopotamia, a decisive battle in the conquest of the Achaemenid Empire.",
      ar: "في عام 331 ق.م هزم الإسكندر الأكبر الملك الفارسي داريوس الثالث في غوغميلا بشمال بلاد الرافدين، وهي معركة حاسمة في فتح الإمبراطورية الأخمينية.",
    },
    keywords: ["alexander", "الإسكندر", "darius iii", "داريوس الثالث", "arbela", "أربيل"],
  },
  {
    id: "event-caesar-assassination", slug: "assassination-of-julius-caesar", monthDay: [3, 15], civIds: ["civ-roman-empire"], personIds: ["person-julius-caesar"], placeIds: ["place-rome"], year: -44, status: "reviewed", sourceIds: ["src-beard-spqr"],
    names: { en: "Assassination of Julius Caesar", ar: "اغتيال يوليوس قيصر", de: "Ermordung Caesars", fr: "Assassinat de Jules César", es: "Asesinato de Julio César", it: "Assassinio di Giulio Cesare", zh: "凯撒遇刺" , hi: "जूलियस सीज़र की हत्या", pt: "Assassinato de Júlio César", ru: "Убийство Юлия Цезаря", bn: "জুলিয়াস সিজারের হত্যাকাণ্ড", id: "Pembunuhan Yulius Kaisar"},
    summary: {
      en: "On 15 March 44 BCE Julius Caesar was killed in Rome by a group of senators. The killing did not restore the Republic and was followed by new civil wars.",
      ar: "في 15 مارس 44 ق.م قتلت مجموعة من أعضاء مجلس الشيوخ يوليوس قيصر في روما. ولم يُعِد القتل الجمهورية، بل تبعته حروب أهلية جديدة.",
    },
    keywords: ["ides of march", "brutus", "بروتوس", "cassius", "senate", "مجلس الشيوخ"],
  },
  {
    id: "event-actium", slug: "battle-of-actium", monthDay: [9, 2], civIds: ["civ-roman-empire", "civ-ancient-egypt"], personIds: ["person-augustus", "person-cleopatra-vii"], placeIds: [], year: -31, status: "reviewed", sourceIds: ["src-beard-spqr", "src-shaw-egypt"],
    names: { en: "Battle of Actium", ar: "معركة أكتيوم", de: "Schlacht bei Aktium", fr: "Bataille d'Actium", es: "Batalla de Accio", it: "Battaglia di Azio", zh: "亚克兴海战" , hi: "एक्टियम का युद्ध", pt: "Batalha de Ácio", ru: "Битва при Акции", bn: "অ্যাক্টিয়ামের যুদ্ধ", id: "Pertempuran Actium"},
    summary: {
      en: "In 31 BCE the fleet of Octavian defeated the forces of Mark Antony and Cleopatra off Actium in western Greece. In 30 BCE Octavian took Alexandria and Egypt came under Roman control.",
      ar: "في عام 31 ق.م هزم أسطول أوكتافيان قوات مارك أنتوني وكليوباترا قبالة أكتيوم في غرب اليونان. وفي 30 ق.م دخل أوكتافيان الإسكندرية وخضعت مصر للسيطرة الرومانية.",
    },
    keywords: ["octavian", "أوكتافيان", "mark antony", "مارك أنطونيوس", "cleopatra", "كليوباترا", "naval battle"],
  },
  {
    id: "event-fall-western-rome", slug: "fall-of-the-western-roman-empire", monthDay: [9, 4], civIds: ["civ-roman-empire"], personIds: [], placeIds: ["place-rome"], year: 476, status: "reviewed", sourceIds: ["src-beard-spqr"],
    names: { en: "Fall of the Western Roman Empire", ar: "سقوط الإمبراطورية الرومانية الغربية", de: "Untergang des Weströmischen Reiches", fr: "Chute de l'Empire romain d'Occident", es: "Caída del Imperio romano de Occidente", it: "Caduta dell'Impero romano d'Occidente", zh: "西罗马帝国灭亡" , hi: "पश्चिमी रोमन साम्राज्य का पतन", pt: "Queda do Império Romano do Ocidente", ru: "Падение Западной Римской империи", bn: "পশ্চিমা রোমান সাম্রাজ্যের পতন", id: "Runtuhnya Kekaisaran Romawi Barat"},
    summary: {
      en: "In 476 CE the Germanic commander Odoacer deposed the last western emperor, Romulus Augustulus. Historians often use this date as a convenient marker, although the decline of the Western Empire was gradual.",
      ar: "في عام 476 م عزل القائد الجرماني أودواكر آخر أباطرة الغرب، رومولوس أغسطولوس. يستخدم المؤرخون هذا التاريخ كعلامة مناسبة، رغم أن تراجع الإمبراطورية الغربية كان تدريجيًا.",
    },
    keywords: ["odoacer", "أودواكر", "romulus augustulus", "decline of rome", "سقوط روما", "476"],
  },
  {
    id: "event-kadesh", slug: "battle-of-kadesh", civIds: ["civ-ancient-egypt", "civ-hittites"], personIds: ["person-ramesses-ii"], placeIds: [], year: -1274, status: "reviewed", sourceIds: ["src-kitchen-ramesses", "src-gurney-hittites"],
    names: { en: "Battle of Kadesh", ar: "معركة قادش", de: "Schlacht von Kadesch", fr: "Bataille de Qadesh", es: "Batalla de Kadesh", it: "Battaglia di Qadesh", zh: "卡迭石之战", hi: "कादेश का युद्ध", pt: "Batalha de Kadesh", ru: "Битва при Кадеше", bn: "কাদেশের যুদ্ধ", id: "Pertempuran Kadesh" },
    summary: {
      en: "Around 1274 BCE, Ramesses II of Egypt and the Hittite king Muwatalli II clashed at Kadesh in Syria. Both sides claimed victory; the two powers later concluded one of the earliest surviving peace treaties.",
      ar: "نحو 1274 ق.م اشتبك رمسيس الثاني ملك مصر مع الملك الحثي مواتالي الثاني عند قادش في الشام. ادعى الطرفان النصر، وعقدا لاحقًا إحدى أقدم معاهدات السلام الباقية.",
    },
    keywords: ["kadesh", "قادش", "ramesses", "رمسيس", "hittites", "الحثيون", "muwatalli", "peace treaty", "معاهدة سلام"],
  },
  {
    id: "event-rome-foundation", slug: "legendary-founding-of-rome", civIds: ["civ-roman-empire"], personIds: [], placeIds: ["place-rome"], year: -753, approx: true, status: "reviewed", sourceIds: ["src-beard-spqr"],
    names: { en: "Legendary Founding of Rome", ar: "التأسيس الأسطوري لروما", de: "Sagenhafte Gründung Roms", fr: "Fondation légendaire de Rome", es: "Fundación legendaria de Roma", it: "Fondazione leggendaria di Roma", zh: "罗马建城传说", hi: "रोम की पौराणिक स्थापना", pt: "Fundação lendária de Roma", ru: "Легендарное основание Рима", bn: "রোমের কিংবদন্তি প্রতিষ্ঠা", id: "Berdirinya Roma secara Legendaris" },
    summary: {
      en: "Roman tradition dated the founding of the city by Romulus to 753 BCE. It is a legendary date, not a documented one, but it anchored the Romans' own calendar and sense of identity.",
      ar: "حددت التقاليد الرومانية تأسيس المدينة على يد رومولوس عام 753 ق.م. وهو تاريخ أسطوري لا وثائقي، لكنه شكّل أساس التقويم الروماني والهوية الرومانية.",
    },
    keywords: ["romulus", "رومولوس", "remus", "foundation of rome", "تأسيس روما", "753"],
  },
  {
    id: "event-thermopylae", slug: "battle-of-thermopylae", civIds: ["civ-ancient-greece", "civ-persian-empire"], personIds: [], placeIds: [], year: -480, status: "reviewed", sourceIds: ["src-herodotus"],
    names: { en: "Battle of Thermopylae", ar: "معركة ثيرموبيلاي", de: "Schlacht bei den Thermopylen", fr: "Bataille des Thermopyles", es: "Batalla de las Termópilas", it: "Battaglia delle Termopili", zh: "温泉关战役", hi: "थर्मोपिले का युद्ध", pt: "Batalha das Termópilas", ru: "Фермопильское сражение", bn: "থার্মোপিলির যুদ্ধ", id: "Pertempuran Thermopylae" },
    summary: {
      en: "In 480 BCE a small Greek force led by the Spartan king Leonidas held the pass of Thermopylae against Xerxes' invading army for days before being overwhelmed; the stand became a byword for sacrificial resistance.",
      ar: "في 480 ق.م صمدت قوة يونانية صغيرة بقيادة الملك الإسبرطي ليونيداس عند ممر ثيرموبيلاي أيامًا أمام جيش خشايارشا الغازي قبل أن تُسحق؛ وصار صمودها مضرب المثل في المقاومة الفدائية.",
    },
    keywords: ["thermopylae", "ثيرموبيلاي", "leonidas", "ليونيداس", "300 spartans", "xerxes", "خشايارشا"],
  },
  {
    id: "event-peloponnesian-war", slug: "peloponnesian-war-begins", civIds: ["civ-ancient-greece"], personIds: [], placeIds: ["place-athens"], year: -431, status: "reviewed", sourceIds: ["src-thucydides"],
    names: { en: "Peloponnesian War Begins", ar: "اندلاع الحرب البيلوبونيزية", de: "Beginn des Peloponnesischen Krieges", fr: "Début de la guerre du Péloponnèse", es: "Inicio de la guerra del Peloponeso", it: "Inizio della guerra del Peloponneso", zh: "伯罗奔尼撒战争爆发", hi: "पेलोपोनीशियाई युद्ध की शुरुआत", pt: "Início da Guerra do Peloponeso", ru: "Начало Пелопоннесской войны", bn: "পেলোপনিসীয় যুদ্ধ শুরু", id: "Dimulainya Perang Peloponnesos" },
    summary: {
      en: "In 431 BCE the long rivalry between Athens and Sparta broke into open war that lasted, with pauses, until 404 BCE and ended in Athens' defeat. Thucydides, who fought in it, wrote its classic history.",
      ar: "في 431 ق.م تحول التنافس الطويل بين أثينا وإسبرطة إلى حرب مفتوحة استمرت، مع هدنات، حتى 404 ق.م وانتهت بهزيمة أثينا. وكتب ثوقيديدس، الذي قاتل فيها، تاريخها الكلاسيكي.",
    },
    keywords: ["peloponnesian war", "الحرب البيلوبونيزية", "athens", "أثينا", "sparta", "إسبرطة", "thucydides", "ثوقيديدس"],
  },
  {
    id: "event-zama", slug: "battle-of-zama", civIds: ["civ-roman-empire", "civ-carthage"], personIds: [], placeIds: [], year: -202, status: "reviewed", sourceIds: ["src-miles-carthage", "src-beard-spqr"],
    names: { en: "Battle of Zama", ar: "معركة زاما", de: "Schlacht bei Zama", fr: "Bataille de Zama", es: "Batalla de Zama", it: "Battaglia di Zama", zh: "扎马战役", hi: "ज़ामा का युद्ध", pt: "Batalha de Zama", ru: "Битва при Заме", bn: "জামার যুদ্ধ", id: "Pertempuran Zama" },
    summary: {
      en: "In 202 BCE Scipio defeated Hannibal at Zama in North Africa, ending the Second Punic War and leaving Rome the dominant power of the western Mediterranean.",
      ar: "في 202 ق.م هزم سكيبيو هانيبعل في زاما بشمال أفريقيا، منهيًا الحرب البونيقية الثانية وتاركًا روما القوة المهيمنة على غرب المتوسط.",
    },
    keywords: ["zama", "زاما", "hannibal", "هانيبعل", "scipio", "سكيبيو", "punic wars", "الحروب البونيقية"],
  },
  {
    id: "event-teutoburg", slug: "battle-of-the-teutoburg-forest", civIds: ["civ-roman-empire"], personIds: [], placeIds: [], year: 9, status: "reviewed", sourceIds: ["src-wells-teutoburg"],
    names: { en: "Battle of the Teutoburg Forest", ar: "معركة غابة تويتوبورغ", de: "Schlacht im Teutoburger Wald", fr: "Bataille de Teutobourg", es: "Batalla del bosque de Teutoburgo", it: "Battaglia della foresta di Teutoburgo", zh: "条顿堡森林战役", hi: "ट्यूटोबर्ग वन का युद्ध", pt: "Batalha da Floresta de Teutoburgo", ru: "Битва в Тевтобургском лесу", bn: "টিউটোবার্গ বনের যুদ্ধ", id: "Pertempuran Hutan Teutoburg" },
    summary: {
      en: "In 9 CE an alliance of Germanic tribes under Arminius destroyed three Roman legions under Varus. The disaster checked Roman expansion across the Rhine and shaped the later frontier of the empire.",
      ar: "في عام 9 م دمّر تحالف من القبائل الجرمانية بقيادة أرمينيوس ثلاث فيالق رومانية بقيادة فاروس. أوقفت الكارثة التوسع الروماني شرق الراين ورسمت حدود الإمبراطورية اللاحقة.",
    },
    keywords: ["teutoburg", "تويتوبورغ", "arminius", "varus", "فاروس", "legions", "الفيلق"],
  },
  {
    id: "event-pompeii", slug: "eruption-of-vesuvius", monthDay: [8, 24], civIds: ["civ-roman-empire"], personIds: [], placeIds: [], year: 79, approx: true, status: "reviewed", sourceIds: ["src-beard-pompeii"],
    names: { en: "Eruption of Vesuvius and Destruction of Pompeii", ar: "ثوران فيزوف وتدمير بومبي", de: "Vesuvausbruch und Untergang Pompejis", fr: "Éruption du Vésuve et destruction de Pompéi", es: "Erupción del Vesubio y destrucción de Pompeya", it: "Eruzione del Vesuvio e distruzione di Pompei", zh: "维苏威火山爆发与庞贝毁灭", hi: "वेसुवियस विस्फोट और पॉम्पेई का विनाश", pt: "Erupção do Vesúvio e destruição de Pompeia", ru: "Извержение Везувия и гибель Помпеи", bn: "ভেসুভিয়াস বিস্ফোরণ ও পম্পেই ধ্বংস", id: "Letusan Vesuvius dan Kehancuran Pompeii" },
    summary: {
      en: "In 79 CE Mount Vesuvius erupted and buried the towns of Pompeii and Herculaneum, preserving them in ash. The traditional date is 24 August, though evidence suggesting an autumn eruption is debated.",
      ar: "في عام 79 م ثار جبل فيزوف وطمر مدينتي بومبي وهيركولانيوم بالرماد محفظًا إياهما. التاريخ التقليدي هو 24 أغسطس، وإن كانت أدلة تشير إلى ثوران خريفي محل نقاش.",
    },
    keywords: ["pompeii", "بومبي", "vesuvius", "فيزوف", "herculaneum", "volcano", "بركان"],
  },
  {
    id: "event-edict-milan", slug: "edict-of-milan", civIds: ["civ-roman-empire"], personIds: ["person-constantine"], placeIds: [], year: 313, status: "reviewed", sourceIds: ["src-eusebius", "src-herrin-byzantium"],
    names: { en: "Edict of Milan", ar: "مرسوم ميلانو", de: "Mailänder Toleranzvereinbarung", fr: "Édit de Milan", es: "Edicto de Milán", it: "Editto di Milano", zh: "米兰敕令", hi: "मिलान का फ़रमान", pt: "Édito de Milão", ru: "Миланский эдикт", bn: "মিলানের আদেশনামা", id: "Maklumat Milan" },
    summary: {
      en: "In 313 the emperors Constantine and Licinius agreed at Milan to grant legal tolerance to Christianity throughout the empire, ending the period of official persecutions.",
      ar: "في عام 313 اتفق الإمبراطوران قسطنطين وليسينيوس في ميلانو على منح المسيحية التسامح القانوني في أنحاء الإمبراطورية، منهيين عصر الاضطهادات الرسمية.",
    },
    keywords: ["edict of milan", "مرسوم ميلانو", "constantine", "قسطنطين", "licinius", "christianity", "المسيحية"],
  },
  {
    id: "event-nicaea", slug: "first-council-of-nicaea", civIds: ["civ-roman-empire", "civ-byzantine-empire"], personIds: ["person-constantine"], placeIds: [], year: 325, status: "reviewed", sourceIds: ["src-eusebius"],
    names: { en: "First Council of Nicaea", ar: "مجمع نيقية الأول", de: "Erstes Konzil von Nicäa", fr: "Premier concile de Nicée", es: "Primer Concilio de Nicea", it: "Primo Concilio di Nicea", zh: "第一次尼西亚公会议", hi: "निसिया का प्रथम परिषद", pt: "Primeiro Concílio de Niceia", ru: "Первый Никейский собор", bn: "নিসিয়ার প্রথম পরিষদ", id: "Konsili Nicea Pertama" },
    summary: {
      en: "In 325 Constantine convened bishops at Nicaea to settle the Arian controversy. The council produced the first version of the Nicene Creed, a landmark in Christian doctrine.",
      ar: "في عام 325 جمع قسطنطين الأساقفة في نيقية لتسوية الجدل الآريوسي. أخرج المجمع الصيغة الأولى لقانون الإيمان النيقاوي، علامة فارقة في العقيدة المسيحية.",
    },
    keywords: ["nicaea", "نيقية", "council", "مجمع", "arianism", "الآريوسية", "creed", "قانون الإيمان"],
  },
  {
    id: "event-sack-rome-410", slug: "sack-of-rome-410", monthDay: [8, 24], civIds: ["civ-roman-empire"], personIds: [], placeIds: ["place-rome"], year: 410, status: "reviewed", sourceIds: ["src-heather-fall"],
    names: { en: "Sack of Rome by the Visigoths", ar: "نهب القوط الغربيين لروما", de: "Plünderung Roms durch die Westgoten", fr: "Sac de Rome par les Wisigoths", es: "Saqueo de Roma por los visigodos", it: "Sacco di Roma da parte dei Visigoti", zh: "西哥特人洗劫罗马", hi: "विज़िगॉथों द्वारा रोम की लूट", pt: "Saque de Roma pelos visigodos", ru: "Разграбление Рима вестготами", bn: "ভিসিগথদের রোম লুণ্ঠন", id: "Penjarahan Roma oleh Visigoth" },
    summary: {
      en: "In August 410 the Visigoths of Alaric entered and plundered Rome for three days. The city had not fallen to an outside army in eight centuries, and the shock reverberated across the empire.",
      ar: "في أغسطس 410 دخل القوط الغربيون بقيادة ألاريك روما ونهبوها ثلاثة أيام. لم تسقط المدينة بيد جيش خارجي منذ ثمانية قرون، وأحدثت الصدمة صدى في الإمبراطورية كلها.",
    },
    keywords: ["alaric", "ألاريك", "visigoths", "القوط الغربيون", "sack of rome", "نهب روما", "410"],
  },
  {
    id: "event-hijra", slug: "hijra-to-medina", civIds: ["civ-islamic-civilization"], personIds: [], placeIds: ["place-mecca"], year: 622, status: "reviewed", sourceIds: ["src-hodgson-islam"],
    names: { en: "The Hijra to Medina", ar: "الهجرة إلى المدينة", de: "Die Hidschra nach Medina", fr: "L'Hégire vers Médine", es: "La Hégira a Medina", it: "L'Egira a Medina", zh: "迁徙麦地那", hi: "मदीना की हिजरत", pt: "A Hégira para Medina", ru: "Хиджра в Медину", bn: "মদিনায় হিজরত", id: "Hijrah ke Madinah" },
    summary: {
      en: "In 622 the Prophet Muhammad and his followers emigrated from Mecca to Yathrib, later Medina. The event became the starting point of the Islamic calendar and a turning point in the formation of the Muslim community.",
      ar: "في عام 622 هاجر النبي محمد ﷺ وأصحابه من مكة إلى يثرب، المدينة لاحقًا. صارت الهجرة بداية التقويم الهجري ونقطة تحول في نشأة الأمة الإسلامية.",
    },
    keywords: ["hijra", "الهجرة", "muhammad", "محمد", "medina", "المدينة", "mecca", "مكة", "islamic calendar", "التقويم الهجري"],
  },
  {
    id: "event-yarmouk", slug: "battle-of-yarmouk", monthDay: [8, 15], civIds: ["civ-islamic-civilization", "civ-byzantine-empire"], personIds: [], placeIds: [], year: 636, status: "reviewed", sourceIds: ["src-kaegi-byzantium-conquests", "src-hodgson-islam"],
    names: { en: "Battle of Yarmouk", ar: "معركة اليرموك", de: "Schlacht am Jarmuk", fr: "Bataille du Yarmouk", es: "Batalla del Yarmuk", it: "Battaglia dello Yarmuk", zh: "雅尔穆克战役", hi: "यरमूक का युद्ध", pt: "Batalha de Yarmouk", ru: "Битва на Ярмуке", bn: "ইয়ারমুকের যুদ্ধ", id: "Pertempuran Yarmuk" },
    summary: {
      en: "Over six days from 15 August 636, the Rashidun army under Khalid ibn al-Walid defeated a much larger Byzantine force near the Yarmouk River, decisively shifting Syria and the Levant from Byzantine to Muslim rule.",
      ar: "على مدى ستة أيام ابتداءً من 15 أغسطس 636، هزم جيش الخلافة الراشدة بقيادة خالد بن الوليد جيشًا بيزنطيًا أكبر بكثير قرب نهر اليرموك، فحسم انتقال الشام من الحكم البيزنطي إلى الحكم الإسلامي.",
    },
    keywords: ["yarmouk", "اليرموك", "khalid ibn al-walid", "خالد بن الوليد", "rashidun", "الراشدين", "byzantine", "بيزنطة"],
  },
  {
    id: "event-tours", slug: "battle-of-tours", civIds: ["civ-islamic-civilization"], personIds: [], placeIds: [], year: 732, status: "reviewed", sourceIds: ["src-bachrach-carolingian"],
    names: { en: "Battle of Tours (Poitiers)", ar: "معركة بلاط الشهداء (تور)", de: "Schlacht von Tours und Poitiers", fr: "Bataille de Poitiers (Tours)", es: "Batalla de Poitiers (Tours)", it: "Battaglia di Poitiers (Tours)", zh: "图尔-普瓦捷战役", hi: "टूर्स (पोइतीये) का युद्ध", pt: "Batalha de Tours (Poitiers)", ru: "Битва при Пуатье (Тур)", bn: "তুর (পোয়াতিয়ে) যুদ্ধ", id: "Pertempuran Tours (Poitiers)" },
    summary: {
      en: "In 732, near Tours and Poitiers, a Frankish army under Charles Martel defeated an Umayyad raiding force from al-Andalus. Later historians debated how decisive the battle really was, but it became a marker in Frankish and European memory.",
      ar: "في عام 732، قرب تور وبواتييه، هزم جيش فرنجي بقيادة شارل مارتل قوة أموية غازية قادمة من الأندلس. ناقش المؤرخون اللاحقون مدى حسم المعركة فعليًا، لكنها صارت علامة في الذاكرة الفرنجية والأوروبية.",
    },
    keywords: ["tours", "تور", "poitiers", "بلاط الشهداء", "charles martel", "شارل مارتل", "umayyad", "الأمويون", "732"],
  },
  {
    id: "event-lindisfarne", slug: "viking-raid-on-lindisfarne", monthDay: [6, 8], civIds: ["civ-norse"], personIds: [], placeIds: [], year: 793, status: "reviewed", sourceIds: ["src-roesdahl-vikings"],
    names: { en: "Viking Raid on Lindisfarne", ar: "غارة الفايكنج على ليندسفارن", de: "Wikingerüberfall auf Lindisfarne", fr: "Raid viking sur Lindisfarne", es: "Saqueo vikingo de Lindisfarne", it: "Incursione vichinga su Lindisfarne", zh: "维京人袭击林迪斯法恩", hi: "लिंडिस्फ़ार्न पर वाइकिंग हमला", pt: "Ataque viking a Lindisfarne", ru: "Набег викингов на Линдисфарн", bn: "লিন্ডিসফার্নে ভাইকিং আক্রমণ", id: "Serangan Viking di Lindisfarne" },
    summary: {
      en: "On 8 June 793 Norse raiders attacked the monastery of Lindisfarne off the Northumbrian coast. English chroniclers recorded the shock of the raid, which conventionally opens the Viking Age.",
      ar: "في 8 يونيو 793 هاجم غزاة نورس دير ليندسفارن قبالة ساحل نورثمبريا. سجّل المؤرخون الإنجليز صدمة الغارة التي يُؤرَّخ بها تقليديًا مطلع عصر الفايكنج.",
    },
    keywords: ["lindisfarne", "ليندسفارن", "vikings", "الفايكنج", "monastery", "دير", "793", "viking age", "عصر الفايكنج"],
  },
  {
    id: "event-charlemagne-crowned", slug: "charlemagne-crowned-emperor", monthDay: [12, 25], civIds: [], personIds: ["person-charlemagne"], placeIds: ["place-rome"], year: 800, status: "reviewed", sourceIds: ["src-mckitterick-charlemagne"],
    names: { en: "Charlemagne Crowned Emperor", ar: "تتويج شارلمان إمبراطورًا", de: "Krönung Karls des Großen zum Kaiser", fr: "Couronnement impérial de Charlemagne", es: "Coronación imperial de Carlomagno", it: "Incoronazione imperiale di Carlo Magno", zh: "查理曼加冕称帝", hi: "शार्लेमेन का सम्राट अभिषेक", pt: "Coroação imperial de Carlos Magno", ru: "Коронация Карла Великого", bn: "শার্লমাইনের সম্রাট অভিষেক", id: "Penobatan Charlemagne sebagai Kaisar" },
    summary: {
      en: "On Christmas Day 800, Pope Leo III crowned the Frankish king Charlemagne emperor in Rome, reviving the imperial title in the West after more than three centuries.",
      ar: "في يوم عيد الميلاد عام 800، توّج البابا ليون الثالث ملك الفرنجة شارلمان إمبراطورًا في روما، مُحييًا اللقب الإمبراطوري في الغرب بعد أكثر من ثلاثة قرون.",
    },
    keywords: ["charlemagne", "شارلمان", "coronation", "التتويج", "pope leo", "البابا ليون", "800", "emperor"],
  },
  {
    id: "event-hastings", slug: "battle-of-hastings", monthDay: [10, 14], civIds: [], personIds: [], placeIds: [], year: 1066, status: "reviewed", sourceIds: ["src-howarth-1066"],
    names: { en: "Battle of Hastings", ar: "معركة هاستينغز", de: "Schlacht bei Hastings", fr: "Bataille d'Hastings", es: "Batalla de Hastings", it: "Battaglia di Hastings", zh: "黑斯廷斯战役", hi: "हेस्टिंग्स का युद्ध", pt: "Batalha de Hastings", ru: "Битва при Гастингсе", bn: "হেস্টিংসের যুদ্ধ", id: "Pertempuran Hastings" },
    summary: {
      en: "On 14 October 1066, William of Normandy defeated and killed the English king Harold Godwinson near Hastings. The Norman Conquest that followed transformed England's language, aristocracy and institutions.",
      ar: "في 14 أكتوبر 1066، هزم وليام النورماندي الملك الإنجليزي هارولد غودوينسون وقتله قرب هاستينغز. وغيّر الغزو النورماندي الذي تلاها لغة إنجلترا وطبقتها الأرستقراطية ومؤسساتها.",
    },
    keywords: ["hastings", "هاستينغز", "william the conqueror", "وليام الفاتح", "norman conquest", "الغزو النورماندي", "harold", "هارولد"],
  },
  {
    id: "event-jerusalem-1099", slug: "first-crusade-captures-jerusalem", monthDay: [7, 15], civIds: ["civ-islamic-civilization"], personIds: [], placeIds: ["place-jerusalem"], year: 1099, status: "reviewed", sourceIds: ["src-asbridge-crusades"],
    names: { en: "First Crusade Captures Jerusalem", ar: "الحملة الصليبية الأولى تستولي على القدس", de: "Eroberung Jerusalems im Ersten Kreuzzug", fr: "Prise de Jérusalem par la première croisade", es: "La Primera Cruzada toma Jerusalén", it: "La prima crociata conquista Gerusalemme", zh: "第一次十字军攻占耶路撒冷", hi: "प्रथम क्रूसेड का यरूशलेम पर कब्ज़ा", pt: "A Primeira Cruzada toma Jerusalém", ru: "Взятие Иерусалима крестоносцами", bn: "প্রথম ক্রুসেডে জেরুজালেম দখল", id: "Perang Salib I Merebut Yerusalem" },
    summary: {
      en: "On 15 July 1099 the armies of the First Crusade stormed Jerusalem and massacred much of its population, founding crusader states in the Levant that lasted, in part, nearly two centuries.",
      ar: "في 15 يوليو 1099 اقتحمت جيوش الحملة الصليبية الأولى القدس وأبادت كثيرًا من سكانها، وأقامت إمارات صليبية في الشام دام بعضها قرابة قرنين.",
    },
    keywords: ["jerusalem", "القدس", "first crusade", "الحملة الصليبية الأولى", "1099", "crusaders", "الصليبيون"],
  },
  {
    id: "event-hattin", slug: "battle-of-hattin", monthDay: [7, 4], civIds: ["civ-islamic-civilization"], personIds: ["person-saladin"], placeIds: [], year: 1187, status: "reviewed", sourceIds: ["src-asbridge-crusades", "src-ehrenkreutz-saladin"],
    names: { en: "Battle of Hattin", ar: "معركة حطين", de: "Schlacht bei Hattin", fr: "Bataille de Hattin", es: "Batalla de Hattin", it: "Battaglia di Hattin", zh: "哈丁战役", hi: "हत्तीन का युद्ध", pt: "Batalha de Hattin", ru: "Битва при Хаттине", bn: "হাত্তিনের যুদ্ধ", id: "Pertempuran Hattin" },
    summary: {
      en: "On 4 July 1187 Saladin destroyed the crusader field army at the Horns of Hattin, opening the way to the Muslim recovery of Jerusalem that October.",
      ar: "في 4 يوليو 1187 دمّر صلاح الدين الجيش الصليبي الرئيس عند قرون حطين، فمهّد الطريق لاسترداد القدس في أكتوبر من العام نفسه.",
    },
    keywords: ["hattin", "حطين", "saladin", "صلاح الدين", "1187", "jerusalem", "القدس"],
  },
  {
    id: "event-magna-carta", slug: "magna-carta-sealed", monthDay: [6, 15], civIds: [], personIds: [], placeIds: [], year: 1215, status: "reviewed", sourceIds: ["src-holt-magna-carta"],
    names: { en: "Magna Carta Sealed", ar: "التصديق على الماغنا كارتا", de: "Siegelung der Magna Carta", fr: "Sceau de la Magna Carta", es: "Sellado de la Carta Magna", it: "Sigillo della Magna Carta", zh: "《大宪章》签署", hi: "मैग्ना कार्टा पर मुहर", pt: "Selagem da Magna Carta", ru: "Подписание Великой хартии вольностей", bn: "ম্যাগনা কার্টায় সিলমোহর", id: "Pengesahan Magna Carta" },
    summary: {
      en: "On 15 June 1215, at Runnymede, King John of England agreed to a charter of liberties demanded by his barons. Later centuries read it as a foundation of the idea that rulers are bound by law.",
      ar: "في 15 يونيو 1215، في رانيميد، وافق الملك جون ملك إنجلترا على وثيقة حريات طالب بها باروناته. قرأتها القرون اللاحقة أساسًا لفكرة أن الحكام مقيدون بالقانون.",
    },
    keywords: ["magna carta", "الماغنا كارتا", "king john", "الملك جون", "runnymede", "1215", "rule of law", "سيادة القانون"],
  },
  {
    id: "event-baghdad-1258", slug: "mongol-sack-of-baghdad", monthDay: [2, 10], civIds: ["civ-mongol-empire", "civ-islamic-civilization"], personIds: [], placeIds: [], year: 1258, status: "reviewed", sourceIds: ["src-morgan-mongols"],
    names: { en: "Mongol Sack of Baghdad", ar: "سقوط بغداد بيد المغول", de: "Mongolische Eroberung Bagdads", fr: "Sac de Bagdad par les Mongols", es: "Saqueo mongol de Bagdad", it: "Sacco di Bagdad da parte dei Mongoli", zh: "蒙古人攻陷巴格达", hi: "मंगोलों द्वारा बग़दाद की लूट", pt: "Saque mongol de Bagdá", ru: "Взятие Багдада монголами", bn: "মোঙ্গলদের বাগদাদ দখল", id: "Penjarahan Baghdad oleh Mongol" },
    summary: {
      en: "On 10 February 1258 the Abbasid caliph al-Musta'sim surrendered Baghdad to the Mongol army of Hulegu; the city was sacked and the caliph executed. The fall is often taken as the end of the Islamic Golden Age, though its long-term effects are debated.",
      ar: "في 10 فبراير 1258 سلّم الخليفة العباسي المستعصم بغداد إلى جيش المغول بقيادة هولاكو؛ فنُهبت المدينة وأُعدم الخليفة. يُنظر إلى السقوط غالبًا كنهاية العصر الذهبي الإسلامي، وإن كانت آثاره البعيدة محل نقاش.",
    },
    keywords: ["baghdad", "بغداد", "hulegu", "هولاكو", "mongols", "المغول", "abbasid", "العباسيون", "1258"],
  },
  {
    id: "event-black-death", slug: "black-death-reaches-europe", civIds: [], personIds: [], placeIds: [], year: 1347, status: "reviewed", sourceIds: ["src-benedictow-black-death"],
    names: { en: "The Black Death Reaches Europe", ar: "وصول الطاعون الأسود إلى أوروبا", de: "Der Schwarze Tod erreicht Europa", fr: "La peste noire atteint l'Europe", es: "La peste negra llega a Europa", it: "La peste nera arriva in Europa", zh: "黑死病蔓延至欧洲", hi: "ब्लैक डेथ का यूरोप में आगमन", pt: "A peste negra chega à Europa", ru: "Чёрная смерть приходит в Европу", bn: "ইউরোপে ব্ল্যাক ডেথের আগমন", id: "Wabah Hitam Tiba di Eropa" },
    summary: {
      en: "From 1347 the plague pandemic known as the Black Death spread through the Mediterranean and Europe, killing a large share of the population within a few years and transforming labor, faith and society across the region.",
      ar: "ابتداءً من 1347 انتشر وباء الطاعون المعروف بالموت الأسود عبر المتوسط وأوروبا، فأودى بحصة كبيرة من السكان في سنوات قليلة وحوّل العمل والإيمان والمجتمع في المنطقة كلها.",
    },
    keywords: ["black death", "الطاعون الأسود", "plague", "الطاعون", "1347", "pandemic", "وباء"],
  },
  {
    id: "event-constantinople-1453", slug: "fall-of-constantinople", monthDay: [5, 29], civIds: ["civ-ottoman-empire", "civ-byzantine-empire"], personIds: ["person-mehmed-ii"], placeIds: ["place-constantinople"], year: 1453, status: "reviewed", sourceIds: ["src-babinger-mehmed", "src-finkel-ottomans"],
    names: { en: "Fall of Constantinople", ar: "سقوط القسطنطينية", de: "Fall von Konstantinopel", fr: "Chute de Constantinople", es: "Caída de Constantinopla", it: "Caduta di Costantinopoli", zh: "君士坦丁堡陷落", hi: "कॉन्स्टेंटिनोपल का पतन", pt: "Queda de Constantinopla", ru: "Падение Константинополя", bn: "কনস্টান্টিনোপলের পতন", id: "Jatuhnya Konstantinopel" },
    summary: {
      en: "On 29 May 1453 the Ottoman army of Mehmed II took Constantinople after a 53-day siege, ending the Byzantine Empire after more than a thousand years and making the city the Ottoman capital.",
      ar: "في 29 مايو 1453 استولى الجيش العثماني بقيادة محمد الفاتح على القسطنطينية بعد حصار دام 53 يومًا، منهيًا الإمبراطورية البيزنطية بعد أكثر من ألف عام، ومتخذًا المدينة عاصمة عثمانية.",
    },
    keywords: ["constantinople", "القسطنطينية", "1453", "mehmed", "محمد الفاتح", "byzantine", "بيزنطية", "istanbul", "إسطنبول"],
  },
  {
    id: "event-columbus", slug: "columbus-reaches-the-americas", monthDay: [10, 12], civIds: [], personIds: [], placeIds: [], year: 1492, status: "reviewed", sourceIds: ["src-phillips-columbus"],
    names: { en: "Columbus Reaches the Americas", ar: "كولومبوس يبلغ الأمريكيتين", de: "Kolumbus erreicht Amerika", fr: "Colomb atteint l'Amérique", es: "Colón llega a América", it: "Colombo raggiunge le Americhe", zh: "哥伦布抵达美洲", hi: "कोलंबस का अमेरिका आगमन", pt: "Colombo chega às Américas", ru: "Колумб достигает Америки", bn: "কলম্বাসের আমেরিকা পৌঁছানো", id: "Kolumbus Tiba di Amerika" },
    summary: {
      en: "On 12 October 1492 Christopher Columbus, sailing for Spain, made landfall in the Caribbean, opening sustained contact between Europe and the Americas with world-changing consequences for both.",
      ar: "في 12 أكتوبر 1492 وصل كريستوفر كولومبوس، مبحرًا لحساب إسبانيا، إلى جزر الكاريبي، فاتحًا تواصلًا مستدامًا بين أوروبا والأمريكيتين بعواقب غيّرت العالم لكلا الطرفين.",
    },
    keywords: ["columbus", "كولومبوس", "1492", "americas", "الأمريكيتان", "caribbean", "الكاريبي", "new world", "العالم الجديد"],
  },
  {
    id: "event-tenochtitlan-1521", slug: "fall-of-tenochtitlan", monthDay: [8, 13], civIds: ["civ-aztec-empire"], personIds: [], placeIds: [], year: 1521, status: "reviewed", sourceIds: ["src-smith-aztecs"],
    names: { en: "Fall of Tenochtitlan", ar: "سقوط تينوتشتيتلان", de: "Fall von Tenochtitlan", fr: "Chute de Tenochtitlan", es: "Caída de Tenochtitlán", it: "Caduta di Tenochtitlán", zh: "特诺奇蒂特兰陷落", hi: "टेनोच्तित्लान का पतन", pt: "Queda de Tenochtitlán", ru: "Падение Теночтитлана", bn: "টেনোচটিতলানের পতন", id: "Jatuhnya Tenochtitlan" },
    summary: {
      en: "On 13 August 1521, after a months-long siege, Hernán Cortés and his indigenous allies captured Tenochtitlan, the Aztec capital. The conquest destroyed the empire and founded Mexico City on its ruins.",
      ar: "في 13 أغسطس 1521، بعد حصار استمر شهورًا، استولى هيرنان كورتيس وحلفاؤه من السكان الأصليين على تينوتشتيتلان عاصمة الأزتك. دمّر الفتح الإمبراطورية وأقام مكسيكو سيتي على أنقاضها.",
    },
    keywords: ["tenochtitlan", "تينوتشتيتلان", "cortes", "كورتيس", "aztec", "الأزتك", "1521", "mexico city", "مكسيكو سيتي"],
  },
  {
    id: "event-lepanto", slug: "battle-of-lepanto", monthDay: [10, 7], civIds: ["civ-ottoman-empire"], personIds: [], placeIds: [], year: 1571, status: "reviewed", sourceIds: ["src-finkel-ottomans"],
    names: { en: "Battle of Lepanto", ar: "معركة ليبانتو", de: "Seeschlacht von Lepanto", fr: "Bataille de Lépante", es: "Batalla de Lepanto", it: "Battaglia di Lepanto", zh: "勒班陀海战", hi: "लेपैंतो का युद्ध", pt: "Batalha de Lepanto", ru: "Битва при Лепанто", bn: "লেপান্তোর যুদ্ধ", id: "Pertempuran Lepanto" },
    summary: {
      en: "On 7 October 1571 a fleet of the Holy League, led by Don John of Austria, destroyed the main Ottoman fleet near Lepanto in Greece, one of the largest naval battles of the age. The Ottoman navy was rebuilt within years, but the myth of invincibility was broken.",
      ar: "في 7 أكتوبر 1571 دمّر أسطول العصبة المقدسة بقيادة دون خوان النمساوي الأسطول العثماني الرئيس قرب ليبانتو في اليونان، في واحدة من أكبر المعارك البحرية في عصرها. أُعيد بناء الأسطول العثماني خلال سنوات، لكن أسطورة عدم القهر انكسرت.",
    },
    keywords: ["lepanto", "ليبانتو", "1571", "holy league", "العصبة المقدسة", "naval battle", "معركة بحرية", "ottoman navy"],
  },
];
