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
  {
    id: "event-saraighat-1671", slug: "battle-of-saraighat", civIds: ["civ-ahom-kingdom"], personIds: ["person-lachit-barpukan"], placeIds: [], year: 1671, status: "reviewed", sourceIds: ["src-baruah-assam"],
    names: { en: "Battle of Saraighat", ar: "معركة سارايغات", de: "Schlacht von Saraighat", fr: "Bataille de Saraighat", es: "Batalla de Saraighat", it: "Battaglia di Saraighat", zh: "萨莱加特之战", hi: "साराईघाट का युद्ध", pt: "Batalha de Saraighat", ru: "Битва при Сарайгхате", bn: "সারাইঘাটের যুদ্ধ", id: "Pertempuran Saraighat" },
    summary: {
      en: "The naval battle on the Brahmaputra in March 1671 that ended Mughal ambitions in Assam. Aurangzeb's general Ram Singh advanced on Guwahati with a great river armada, reinforced by Mughal infantry and allied rajas, against an Ahom kingdom still recovering from Mir Jumla's invasion. Lachit Barphukan, the Ahom commander, had prepared earthen ramparts on both banks and a drilled river fleet. Though bedridden with fever, he had himself carried aboard his war-boat when the fleets met, and led a counterattack that broke and sank the Mughal flotilla. Saraighat was the last of seventeen Mughal attempts on the valley; the empire never again pushed east of the Manas river. The battle is Assam's defining military memory, and its anniversary is marked every year.",
      ar: "المعركة البحرية على نهر براهمابوترا في مارس 1671 التي أنهت أطماع المغول في آسام. تقدم رام سينغ قائد أورنغزيب نحو غواهاتي بأسطول نهري عظيم، تسنده مشاة مغولية وملوك حلفاء، في وجه مملكة أهوم التي كانت ما تزال تلملم جراح غزو مير جملة. كان لاتشيت بارفوكان، القائد الأهومي، قد جهّز سواتر ترابية على الضفتين وأسطولًا نهريًا مدرّبًا. ورغم حمّاه الطاردة، حُمل إلى زورقه الحربي حين التقى الأسطولان، وقاد هجومًا مضادًا كسر الأسطول المغولي وأغرقه. كانت سارايغات آخر محاولات المغول السبع عشرة على الوادي؛ فلم يدفعهم النصر شرق نهر ماناس بعدها قط. المعركة ذاكرة آسام العسكرية المؤسِّسة، وتُحيي ذكراها كل عام.",
    },
    keywords: ["saraighat", "سارايغات", "lachit", "لاتشيت", "ahom", "أهوم", "mughal", "المغول", "guwahati", "غواهاتي", "brahmaputra", "براهمابوترا", "1671", "1671"],
  },
  {
    id: "event-ain-jalut-1260", slug: "battle-of-ain-jalut", civIds: ["civ-mamluk-sultanate"], personIds: ["person-baybars"], placeIds: [], year: 1260, status: "reviewed", sourceIds: ["src-irwin-mamluks"],
    names: { en: "Battle of Ain Jalut", ar: "معركة عين جالوت", de: "Schlacht bei Ain Dschalut", fr: "Bataille d'Aïn Djalout", es: "Batalla de Ain Yalut", it: "Battaglia di Ain Jalut", zh: "艾因贾鲁之战", hi: "ऐन जालूत का युद्ध", pt: "Batalha de Ain Jalut", ru: "Битва при Айн-Джалуте", bn: "আইন জালুতের যুদ্ধ", id: "Pertempuran Ain Jalut" },
    summary: {
      en: "On 3 September 1260, in the Jezreel valley of Palestine, the Mamluk army of Sultan Qutuz, spearheaded by Baybars, met the Mongol corps of Kitbuqa, left behind when Hulagu withdrew most of his horde into Azerbaijan. Feigned retreats drew the Mongols into ground of the Mamluks' choosing; by the end of the day Kitbuqa was dead and his army destroyed. Ain Jalut did not end the Mongol wars - the Ilkhanate pressed the Euphrates frontier for another half century - but it fixed the western limit of Mongol expansion and saved Cairo, and with it the last great center of independent Islamic power. Within months Qutuz was assassinated and Baybars took the throne, launching the Mamluk Sultanate's classical age.",
      ar: "في 3 سبتمبر 1260، في وادي مرج ابن عامر بفلسطين، التقى جيش المماليك بقيادة السلطان قطز وطليعته بيبرس بفيلق المغول بقيادة كتبغا، الذي خلفه هولاكو حين سحب معظم جحفله إلى أذربيجان. استدرجت الانسحابات الخادعة المغول إلى أرض اختارها المماليك؛ ومع نهاية اليوم كان كتبغا قتيلاً وجيشه محطمًا. لم تُنهِ عين جالوت حروب المغول، فقد ظلت الدولة الإلخانية تضغط حدود الفرات نصف قرن آخر، لكنها رسمت الحد الغربي للتوسع المغولي وأنقذت القاهرة، ومعها آخر مركز كبير للقوة الإسلامية المستقلة. وفي غضون أشهر اغتيل قطز واعتلى بيبرس العرش، مفتتحًا العصر الذهبي لدولة المماليك.",
    },
    keywords: ["ain jalut", "عين جالوت", "baybars", "بيبرس", "qutuz", "قطز", "mongols", "المغول", "kitbuqa", "كتبغا", "1260", "1260", "mamluks", "المماليك", "hulagu", "هولاكو"],
  },
  {
    id: "event-boyaca-1819", slug: "battle-of-boyaca", civIds: ["civ-gran-colombia"], personIds: ["person-simon-bolivar"], placeIds: [], year: 1819, status: "reviewed", sourceIds: ["src-lynch-bolivar", "src-bushnell-colombia"],
    names: { en: "Battle of Boyacá", ar: "معركة بوياكا", de: "Schlacht von Boyacá", fr: "Bataille de Boyacá", es: "Batalla de Boyacá", it: "Battaglia di Boyacá", zh: "博亚卡战役", hi: "बोयाका का युद्ध", pt: "Batalha de Boyacá", ru: "Битва при Бояке", bn: "বোয়াকার যুদ্ধ", id: "Pertempuran Boyacá" },
    summary: {
      en: "The battle that decided South America's independence in the north. In mid-1819 Bolivar led some 2,500 patriots, many of them llanero horsemen and British and Irish volunteers, over the flooded llanos and the ice-cold Paramo de Pisba, an Andean crossing the royalists thought impossible in the rainy season. On 7 August 1819 his vanguard under Santander cut the royalist army in two on the road to Bogota while the main force destroyed it at the Boyaca bridge, capturing its commander Barreiro and most of his men. The viceroy fled, Bogota fell three days later, and within months the Congress of Angostura proclaimed Gran Colombia. Boyaca made Bolivar's reputation and opened the road to Carabobo and Pichincha; Colombia keeps 7 August as its army day.",
      ar: "المعركة التي حسمت استقلال شمال أمريكا الجنوبية. في منتصف 1819 قاد بوليفار نحو 2500 وطني، كثير منهم فرسان اليانوس ومتطوعون بريطانيون وإيرلنديون، عبر سهول اليانوس الغارقة وممر بارامو دي بيسبا الجليدي، عبورًا للأنديز ظنه الموالون للتاج مستحيلاً في موسم الأمطار. في 7 أغسطس 1819 قطعت طليعته بقيادة سانتاندير الجيش الملكي نصفين على طريق بوغوتا بينما دمّرت القوة الرئيسة بقيته عند جسر بوياكا، آخذة قائده باريرو ومعظم رجاله. فرّ نائب الملك، وسقطت بوغوتا بعد ثلاثة أيام، وفي غضون أشهر أعلن مؤتمر أنغوستورا كولومبيا الكبرى. صنعت بوياكا سمعة بوليفار وفتحت الطريق إلى كارابوبو وبيتشينشا؛ وتحتفل كولومبيا بالسابع من أغسطس يومًا لجيشها.",
    },
    keywords: ["boyaca", "بوياكا", "bolivar", "بوليفار", "1819", "1819", "gran colombia", "كولومبيا الكبرى", "santander", "سانتاندير", "andes crossing", "عبور الأنديز", "bogota", "بوغوتا", "independence", "الاستقلال"],
  },
  {
    id: "event-brazil-golden-law-1888", slug: "golden-law-abolishes-slavery-brazil", civIds: ["civ-empire-of-brazil"], personIds: ["person-pedro-ii-brazil"], placeIds: [], year: 1888, status: "reviewed", sourceIds: ["src-barman-brazil", "src-schwarcz-pedro"],
    names: { en: "The Golden Law abolishes slavery in Brazil", ar: "القانون الذهبي يلغي الرق في البرازيل", de: "Das Goldene Gesetz schafft die Sklaverei in Brasilien ab", fr: "La Loi d'or abolit l'esclavage au Brésil", es: "La Ley Áurea abole la esclavitud en Brasil", it: "La Legge Aurea abolisce la schiavitù in Brasile", zh: "《黄金法》废除巴西奴隶制", hi: "स्वर्ण कानून से ब्राज़ील में दासता समाप्त", pt: "A Lei Áurea abole a escravidão no Brasil", ru: "Золотой закон отменяет рабство в Бразилии", bn: "স্বর্ণ আইনে ব্রাজিলে দাসপ্রথা বিলুপ্ত", id: "Hukum Emas menghapus perbudakan di Brasil" },
    summary: {
      en: "On 13 May 1888 Princess Isabel, regent while Pedro II was in Europe, signed the Lei Aurea: two articles declaring slavery extinguished across Brazil, without compensation to owners. Brazil was the last country in the Americas to abolish slavery, after decades of erosion - the end of the African trade in 1850, the free-womb law of 1871, the freeing of sexagenarians in 1885, mass flights from the plantations, and army officers refusing to hunt runaways. Roughly seven hundred thousand people remained enslaved when the law passed, and crowds celebrated in Rio's streets for days. But abolition without land or compensation pushed the freed toward shantytowns and casual labor, and it cost the monarchy its last base: the coffee planters, uncompensated, turned republican and stood aside when the army deposed Pedro II eighteen months later.",
      ar: "في 13 مايو 1888 وقعت الأميرة إيزابيل، الوصية في غياب بيدرو الثاني بأوروبا، القانون الذهبي: مادتان تعلنان انقضاء الرق في البرازيل كلها دون تعويض للملاك. كانت البرازيل آخر بلدان الأمريكيتين إلغاءً للرق، بعد عقود من التآكل: وقف التجارة الأفريقية عام 1850، وقانون الرحم الحر عام 1871، وتحرير الستينيين عام 1885، وهروب جماعي من المزارع، وامتناع ضباط الجيش عن مطاردة الهاربين. كان نحو سبعمائة ألف إنسان ما زالوا مستعبدين حين صدر القانون، واحتفلت الحشود في شوارع ريو أيامًا. لكن الإلغاء بلا أرض ولا تعويض دفع المحرَّرين نحو أحياء الصفيح والأجر اليومي، وكلّف الملكية آخر قواعدها: ملاك البن، غير المعوَّضين، صاروا جمهوريين وتنحوا جانبًا حين خلع الجيش بيدرو الثاني بعد ثمانية عشر شهرًا.",
    },
    keywords: ["golden law", "القانون الذهبي", "lei aurea", "قانون 1888", "abolition", "إلغاء الرق", "isabel", "إيزابيل", "brazil slavery", "الرق في البرازيل", "1888", "1888", "pedro ii", "بيدرو الثاني"],
  },
  {
    id: "event-anglo-nepalese-war", slug: "anglo-nepalese-war-1814-1816", civIds: ["civ-shah-nepal"], personIds: [], placeIds: [], year: 1814, status: "reviewed", sourceIds: ["src-whelpton-nepal", "src-stiller-gorkha"],
    names: { en: "Anglo-Nepalese War (1814-1816)", ar: "الحرب الأنجلو-نيبالية (1814-1816)", de: "Britisch-Nepalesischer Krieg (1814-1816)", fr: "Guerre anglo-népalaise (1814-1816)", es: "Guerra anglo-nepalesa (1814-1816)", it: "Guerra anglo-nepalese (1814-1816)", zh: "英尼战争（1814-1816）", hi: "एंग्लो-नेपाली युद्ध (1814-1816)", pt: "Guerra Anglo-Nepalesa (1814-1816)", ru: "Англо-непальская война (1814-1816)", bn: "অ্যাংলো-নেপালি যুদ্ধ (১৮১৪-১৮১৬)", id: "Perang Inggris-Nepal (1814-1816)" },
    summary: {
      en: "The two-year mountain war that fixed Nepal's modern borders and began the Gurkha legend in British eyes. Gorkhali expansion had pushed Nepal's frontiers to the Sutlej in the west and deep into the Tarai, colliding with the East India Company's protectorates and trade. Border disputes over Butwal and Sheoraj lit the war in November 1814. British columns, expecting an easy march, were mauled in the hill forts - most famously by Balbhadra Kunwar's six hundred at Nalapani - before weight of numbers and Ochterlony's steady campaigning broke the defense in 1815. By the Treaty of Sugauli (1816) Nepal ceded about a third of its territory, accepted a British resident in Kathmandu, but was never colonized: the only South Asian power to fight the Company to a negotiated peace. Britain, impressed, began recruiting the Gurkha regiments that still serve today.",
      ar: "حرب الجبل التي دامت عامين ورسمت حدود نيبال الحديثة وبدأت أسطورة الغوركا في عيون البريطانيين. كان التوسع الغورخالي قد دفع حدود نيبال إلى ستلج غربًا وعمق تاراي، متصادمًا مع محميات شركة الهند الشرقية وتجارتها. وأشعل النزاع الحدودي على بوتوال وشيوراج الحرب في نوفمبر 1814. توقعت الأعمدة البريطانية زحفًا سهلاً فسحقت في حصون التلال، وأشهرها على يد ستائة من رجال بالبهادرا كونوار في نالاباني، قبل أن يكسر ثقل العدد وحملة أوكترلوني المنظمة الدفاع عام 1815. بمعاهدة سوغاولي (1816) تنازلت نيبال عن ثلث أراضيها تقريبًا وقبلت مقيمًا بريطانيًا في كاتماندو، لكنها لم تُستعمر قط: القوة الوحيدة في جنوب آسيا التي قاتلت الشركة حتى سلام متفاوض عليه. وأعجبت بريطانيا فبدأت تجنيد أفواج الغوركا التي ما زالت تخدم حتى اليوم.",
    },
    keywords: ["anglo-nepalese war", "الحرب الأنجلو-نيبالية", "sugauli treaty", "معاهدة سوغاولي", "gurkha", "الغوركا", "nalapani", "نالاباني", "1814", "1814", "ochterlony", "أوكترلوني", "nepal", "نيبال", "east india company", "شركة الهند الشرقية"],
  },
  {
    id: "event-fall-of-acre-1291", slug: "fall-of-acre-1291", civIds: ["civ-crusader-states"], personIds: [], placeIds: [], year: 1291, status: "reviewed", sourceIds: ["src-asbridge-crusades", "src-irwin-mamluks"],
    names: { en: "Fall of Acre", ar: "سقوط عكا", de: "Fall von Akkon", fr: "Chute d'Acre", es: "Caída de Acre", it: "Caduta di Acri", zh: "阿卡陷落", hi: "अक्का का पतन", pt: "Queda de Acre", ru: "Падение Акры", bn: "আক্কার পতন", id: "Jatuhnya Akko" },
    summary: {
      en: "The six-week siege of April-May 1291 that extinguished the Crusader states. Acre, the crowded, wealthy capital of what remained of Outremer, provoked Sultan al-Ashraf Khalil when its Italian newcomers attacked Muslim townsfolk; he answered with the largest Mamluk army yet assembled and a train of huge mangonels. The double walls were mined and battered for weeks while Templar and Hospitaller sorties failed to burn the siege engines. On 18 May the Mamluks stormed the walls; the Templar castle collapsed into the sea days later with its defenders. Thousands died, and the survivors were enslaved or ransomed. Tyre, Sidon, Beirut and Haifa abandoned themselves within weeks. After two centuries, Latin rule in the Levant was over; no serious crusade to recover the mainland ever succeeded again.",
      ar: "حصار الستة أسابيع في أبريل ومايو 1291 الذي أطفأ الدول الصليبية. استفزت عكا، عاصمة ما تبقى من أوترمير المكتظة الغنية، السلطان الأشرف خليل حين اعتدى وافدون إيطاليون جدد على مسلمي المدينة؛ فردّ بأكبر جيش مملوكي حُشد حتى يومئذ وقافلة من المنجنيقات العملاقة. لُغّمت الأسوار المزدوجة وقُصفت أسابيع بينما أخفقت غارات الداوية والإسبتارية في إحراق آلات الحصار. في 18 مايو اقتحم المماليك الأسوار؛ وانهار قلعة الداوية في البحر بعد أيام بمن فيها. قُتل الآلاف واستُرقّ الناجون أو فُدوا. وهجرت صور وصيدا وبيروت وحيفا نفسها في أسابيع. بعد قرنين، انتهى الحكم اللاتيني في الشام؛ ولم تنجح بعدها حملة صليبية جادة لاسترداد اليابسة أبدًا.",
    },
    keywords: ["acre", "عكا", "1291", "1291", "crusades", "الحملات الصليبية", "mamluks", "المماليك", "al-ashraf khalil", "الأشرف خليل", "outremer", "أوترمير", "templars", "الداوية", "siege", "الحصار"],
  },
  {
    id: "event-shimbra-kure-1529", slug: "battle-of-shimbra-kure", civIds: ["civ-adal-sultanate"], personIds: ["person-ahmad-gran"], placeIds: [], year: 1529, status: "reviewed", sourceIds: ["src-abir-ethiopia"],
    names: { en: "Battle of Shimbra Kure", ar: "معركة شمبرا كوريه", de: "Schlacht von Schimbra Kure", fr: "Bataille de Chimbra Kouré", es: "Batalla de Shimbra Kure", it: "Battaglia di Shimbra Kure", zh: "欣布拉库雷之战", hi: "शिम्ब्रा कुरे का युद्ध", pt: "Batalha de Shimbra Kure", ru: "Битва при Шимбра-Куре", bn: "শিম্বরা কুরের যুদ্ধ", id: "Pertempuran Shimbra Kure" },
    summary: {
      en: "The March 1529 battle southeast of Addis Ababa that opened Imam Ahmad Gran's conquest of highland Ethiopia. Emperor Lebna Dengel marched a great highland host against the imam despite his commanders' misgivings; Ahmad's smaller but disciplined force, stiffened by Turkish matchlockmen and cannon - weapons the highlanders had never faced in numbers - caught the imperial army in difficult ground and destroyed it over a long day's fighting. Thousands of Ethiopia's experienced soldiers and nobles died, and the empire never again fielded an army of the same quality against Adal. In the following years Ahmad's columns overran Shewa, Amhara and Tigray, burning churches and monasteries, until Portuguese muskets and Ethiopian resilience turned the tide fourteen years later. Shimbra Kure is the conventional opening of the imam's war and one of the most consequential battles in the Horn's history.",
      ar: "معركة مارس 1529 جنوب شرقي أديس أبابا التي فتحت فتح الإمام أحمد غران لمرتفعات إثيوبيا. زحف الإمبراطور لبنا دنغل بجيش جرار من المرتفعات على الإمام رغم تحفظ قادته؛ وقوة أحمد الأصغر المنضبطة، المشدودة برماة البنادق الأتراك والمدافع، أسلحة لم يواجهها أهل المرتفعات بهذه الكثافة من قبل، أمسكت الجيش الإمبراطوري في أرض وعرة وسحقته في قتال يوم طويل. مات آلاف من جنود إثيوبيا ونبلائها المجربين، ولم تخرج الإمبراطورية بعدها جيشًا بنفس النوعية في وجه عدل. وفي السنوات التالية اجتاحت أعمدة أحمد شاوة وأمهرا وتيغراي، حارقة الكنائس والأديرة، حتى قلبت البنادق البرتغالية وصمود الإثيوبيين الميزان بعد أربعة عشر عامًا. تُعد شمبرا كوريه الافتتاح التقليدي لحرب الإمام وإحدى أكثر معارك القرن الإفريقي أثرًا.",
    },
    keywords: ["shimbra kure", "شمبرا كوريه", "ahmad gran", "أحمد غران", "1529", "1529", "adal", "عدل", "ethiopia", "إثيوبيا", "lebna dengel", "لبنا دنغل", "matchlocks", "البنادق", "jihad", "الجهاد"],
  },
  {
    id: "event-founding-of-sennar-1504", slug: "founding-of-sennar-1504", civIds: ["civ-funj-sultanate"], personIds: ["person-amara-dunqas"], placeIds: [], year: 1504, status: "reviewed", sourceIds: ["src-holt-sudan"],
    names: { en: "Founding of Sennar", ar: "تأسيس سنار", de: "Gründung von Sannar", fr: "Fondation de Sennar", es: "Fundación de Sennar", it: "Fondazione di Sennar", zh: "森纳尔建都", hi: "सन्नार की स्थापना", pt: "Fundação de Sennar", ru: "Основание Сеннара", bn: "সেন্নার প্রতিষ্ঠা", id: "Berdirinya Sennar" },
    summary: {
      en: "In 1504 the Funj people under Amara Dunqas defeated the Arbaji rulers of the middle Nile and established their capital at Sennar on the Blue Nile, founding the state later chroniclers called the Black Sultanate. The takeover joined two worlds: Funj warriors from the southern Gezira, and the Arabized, nominally Muslim riverain society that had succeeded the old Christian kingdom of Alodia. Over the following generation the new sultans confirmed Islamic judges and holy men, while ruling through vassal kings - among them the Abdallabi Arabs who had helped them win - in a loose feudal federation stretching from near the Ethiopian escarpment to the Third Cataract. Sennar grew into a caravan city of markets and Quranic schools. The date 1504 comes from later Funj king-lists and is conventional, but it marks the start of three centuries of Sudanese statehood between the Ottoman north and the Ethiopian highlands.",
      ar: "في 1504 هزم قوم الفونج بقيادة عمارة دنقس حكام الأربجي في وسط النيل وأسسوا عاصمتهم سنار على النيل الأزرق، مؤسسين الدولة التي سماها المؤرخون اللاحقون السلطنة الزرقاء. جمع الاستيلاء عالمين: محاربي الفونج من الجزيرة الجنوبية، ومجتمع وادي النيل المتعرب المسلم اسمًا الذي خلف مملكة علوة المسيحية القديمة. وعبر الجيل التالي ثبّت السلاطين الجدد القضاة والفقهاء، حاكمين عبر ملوك تابعين، منهم العرب العبدلاب الذين أسعفوهم بالنصر، في اتحاد إقطاعي رخو يمتد من قرب هضبة إثيوبيا إلى الشلال الثالث. نمت سنار مدينة قوافل بأسواقها وخلاويها. التاريخ 1504 وارد من قوائم ملوك الفونج اللاحقة وهو تقليدي، لكنه يعلن بدء ثلاثة قرون من الدولة السودانية بين الشمال العثماني ومرتفعات إثيوبيا.",
    },
    keywords: ["sennar", "سنار", "funj", "الفونج", "amara dunqas", "عمارة دنقس", "1504", "1504", "black sultanate", "السلطنة الزرقاء", "sudan", "السودان", "blue nile", "النيل الأزرق", "alodia", "علوة"],
  },
  {
    id: "event-dusan-crowned-1346", slug: "dusan-crowned-emperor-1346", civIds: ["civ-medieval-serbia"], personIds: ["person-stefan-dusan"], placeIds: [], year: 1346, status: "reviewed", sourceIds: ["src-fine-late-balkans"],
    names: { en: "Stefan Dušan crowned emperor", ar: "تتويج ستيفان دوشان إمبراطورًا", de: "Krönung Stefan Dušans zum Kaiser", fr: "Couronnement impérial de Stefan Dušan", es: "Coronación imperial de Stefan Dušan", it: "Incoronazione imperiale di Stefan Dušan", zh: "斯特凡·杜尚加冕称帝", hi: "स्टेफ़न दुशान का सम्राट्-अभिषेक", pt: "Coroação imperial de Stefan Dušan", ru: "Коронация Стефана Душана", bn: "স্তেফান দুশানের সম্রাট অভিষেক", id: "Penobatan Kaisar Stefan Dušan" },
    summary: {
      en: "On Easter Sunday 1346, at Skopje, Stefan Dusan was crowned 'Emperor of the Serbs and Greeks' - the high point of medieval Serbia. The coronation was engineered as carefully as any campaign: weeks earlier, on his orders, the Serbian Church's archbishop had been raised to patriarch at an assembly of Serbian, Bulgarian and Athonite clergy, so that a patriarch of his own could place the crown on his head without asking Constantinople. The new style claimed succession to the Byzantine emperors, whose civil wars had let Dusan absorb half their Balkan lands; his court took on Byzantine titles, and his son was crowned king as junior ruler. The patriarchate and empire together gave the Nemanjic realm its mature form, sealed by the law code of 1349. The empire outlived Dusan by barely a generation, but 1346 fixed the scale of what later Serbian statehood would claim as its inheritance.",
      ar: "في أحد الفصح عام 1346، في سكوبيه، توّج ستيفان دوشان «إمبراطورًا للصرب واليونانيين»، ذروة صربيا الوسطى. دُبّر التتويج بعناية أي حملة: قبل أسابيع، وبأمره، رُفع رئيس أساقفة الكنيسة الصربية إلى بطريرك في مجمع من رجال دين صرب وبلغار وآثوسيين، ليتسنى لبطريرك خاص به وضع التاج على رأسه دون سؤال القسطنطينية. ادعى اللقب الجديد وراثة أباطرة بيزنطة، الذين مكّنت حروبهم الأهلية دوشان من ابتلاع نصف أرضهم البلقانية؛ وتبنّى بلاطه الألقاب البيزنطية وتُوّج ابنه ملكًا حاكمًا صغيرًا. أعطت البطريركية والإمبراطورية معًا لمملكة نيمانيتش صورتها الناضجة، وختمها قانون 1349. لم تعش الإمبراطورية بعد دوشان إلا جيلاً يكاد، لكن عام 1346 ثبّت حجم ما ستدعيه الدولة الصربية اللاحقة ميراثًا لها.",
    },
    keywords: ["dusan", "دوشان", "1346", "1346", "skopje", "سكوبيه", "serbian empire", "الإمبراطورية الصربية", "patriarchate", "البطريركية", "coronation", "التتويج", "byzantium", "بيزنطة"],
  },
  {
    id: "event-fall-of-trebizond-1461", slug: "fall-of-trebizond-1461", civIds: ["civ-empire-of-trebizond"], personIds: [], placeIds: [], year: 1461, status: "reviewed", sourceIds: ["src-miller-trebizond", "src-herrin-byzantium"],
    names: { en: "Fall of Trebizond", ar: "سقوط طرابزون", de: "Fall von Trapezunt", fr: "Chute de Trébizonde", es: "Caída de Trebisonda", it: "Caduta di Trebisonda", zh: "特拉比松陷落", hi: "त्रेबिज़ॉन्ड का पतन", pt: "Queda de Trebizonda", ru: "Падение Трапезунда", bn: "ত্রেবিজন্ডের পতন", id: "Jatuhnya Trebizond" },
    summary: {
      en: "In August 1461, eight years after Constantinople, the last Byzantine successor state fell. Mehmed II led a great army and fleet over the Pontic mountains, a march his own men barely survived, and appeared before Trebizond while his admiral blockaded it from the sea. The emperor David, the last Grand Komnenos, had counted on his walls, his Turkmen and Georgian allies, and Western help that never came; with the sultan before the gates and his envoys offering terms, he surrendered the city without a siege on 15 August. The imperial family was carried to Constantinople - David was executed two years later - and the city's Greeks were resettled or enslaved, though its monasteries survived. Trebizond's fall closed the Roman story that had begun with Augustus: the longest-lived fragment of Byzantium was gone, and the Black Sea became an Ottoman lake.",
      ar: "في أغسطس 1461، بعد ثماني سنوات من القسطنطينية، سقطت آخر دول بيزنطة الخلفة. قاد محمد الثاني جيشًا عظيمًا وأسطولًا عبر جبال البنطس، مسيرة كاد رجاله لا ينجون منها، وظهر أمام طرابزون بينما حاصرها أميراله من البحر. كان الإمبراطور داود، آخر الكومنينيين الكبار، يعوّل على أسواره وحلفائه التركمان والجورجيين ونجدة غربية لم تأتِ؛ ومع السلطان على الأبواب ورسله يعرضون الشروط، سلّم المدينة دون حصار في 15 أغسطس. نُقلت الأسرة الإمبراطورية إلى القسطنطينية، وأُعدم داود بعد عامين، وأُعيد توطين يونانيي المدينة أو استُرقّوا، وإن بقيت أديرتها. أسدل سقوط طرابزون الستار على القصة الرومانية التي بدأت مع أغسطس: رحل أطول شظايا بيزنطة عمرًا، وصار البحر الأسود بحيرة عثمانية.",
    },
    keywords: ["trebizond", "طرابزون", "1461", "1461", "mehmed ii", "محمد الثاني", "byzantine", "بيزنطة", "david komnenos", "داود الكومنيني", "black sea", "البحر الأسود", "trabzon", "طرابزون"],
  },
  {
    id: "event-founding-of-balhae-698", slug: "founding-of-balhae-698", civIds: ["civ-balhae"], personIds: ["person-dae-joyeong"], placeIds: [], year: 698, status: "reviewed", sourceIds: ["src-seth-korea", "src-lee-korea"],
    names: { en: "Founding of Balhae", ar: "تأسيس بالهاي", de: "Gründung von Balhae", fr: "Fondation de Balhae", es: "Fundación de Balhae", it: "Fondazione di Balhae", zh: "渤海建国", hi: "बाल्हे की स्थापना", pt: "Fundação de Balhae", ru: "Основание Пархэ", bn: "বালহে প্রতিষ্ঠা", id: "Berdirinya Balhae" },
    summary: {
      en: "In 698, thirty years after Goguryeo's fall, the general Dae Joyeong gathered Goguryeo refugees and Mohe tribesmen at Dongmo mountain in the Sungari valley, beat off a pursuing Tang army at Tianmenling, and proclaimed a new kingdom. He first named it Jin, claiming Goguryeo's mantle; in 713 the Tang court invested him as 'Prince of Bohai', the name by which the Chinese knew the state. The founding mattered because it re-founded Goguryeo rather than replacing it: Balhae's kings ruled over a mixed Goguryeo-Mohe people from five capitals on the Tang model, and Korean tradition remembers the kingdom as the 'Northern State' beside Silla's south. For two centuries Balhae traded horses, furs and ginseng with Tang China and sent students and embassies to Japan, until the Khitan destroyed it in 926. Both modern Koreas count Dae Joyeong among their founders.",
      ar: "في 698، بعد ثلاثين عامًا من سقوط غوغوريو، جمع الجنرال داي جويونغ لاجئي غوغوريو وقبائل الموهي في جبل دونغمو بوادي سونغاري، وصدّ جيش تانغ المتعقب عند تيانمنلينغ، وأعلن مملكة جديدة. سماها أولًا جين، متمسكًا بعباءة غوغوريو؛ وفي 713 قلّدته بلاط تانغ لقب «أمير بوهاي»، الاسم الذي عرفت به الصين الدولة. أهم التأسيس أنه أعاد تأسيس غوغوريو لا أنه استبدلها: حكم ملوك بالهاي شعبًا مختلطًا من الغوغوريين والموهي من خمس عواصم على النموذج التانغي، ويتذكر التراث الكوري المملكة باسم «الدولة الشمالية» إلى جانب شيلا في الجنوب. قرنين تاجرت بالهاي بالخيل والفراء والجنسنغ مع الصين التانغية وأرسلت الطلاب والبعثات إلى اليابان، حتى دمّرها الخيتان عام 926. ويحسب الكوريان اليوم داي جويونغ من مؤسسيهم.",
    },
    keywords: ["balhae", "بالهاي", "bohai", "بوهاي", "698", "698", "dae joyeong", "داي جويونغ", "goguryeo", "غوغوريو", "korea", "كوريا", "tianmenling", "تيانمنلينغ", "northern state", "الدولة الشمالية"],
  },
  {
    id: "event-sukaphaa-assam-1228", slug: "sukaphaa-enters-assam-1228", civIds: ["civ-ahom-kingdom"], personIds: ["person-sukaphaa"], placeIds: [], year: 1228, status: "reviewed", sourceIds: ["src-baruah-assam"],
    names: { en: "Sukaphaa enters Assam", ar: "دخول سوكافا آسام", de: "Sukaphaas Ankunft in Assam", fr: "Arrivée de Sukaphaa en Assam", es: "Llegada de Sukaphaa a Assam", it: "Arrivo di Sukaphaa in Assam", zh: "苏卡法进入阿萨姆", hi: "सुकाफ़ा का असम आगमन", pt: "Chegada de Sukaphaa a Assam", ru: "Приход Сукафы в Ассам", bn: "সুকাফার আসাম আগমন", id: "Kedatangan Sukaphaa di Assam" },
    summary: {
      en: "In 1228 the Tai prince Sukaphaa completed his thirteen-year migration from Mong Mao, crossing the Patkai range with his followers and descending into the Brahmaputra valley - the founding moment of the Ahom kingdom and the conventional birth-year of Assam as a historical state. Sukaphaa's band was small: the chronicles count nine thousand men, women and attendants, with elephants and horses. What made the crossing consequential was what followed it: instead of raiding and returning, the Tai settled, cleared land for wet rice, absorbed the Barahi, Moran and other valley peoples by alliance and intermarriage, and organized everyone into the paik labor units that would man Ahom armies for six centuries. The Ahom chronicle-tradition dates his arrival to 1228, and modern Assam celebrates 2 December as Asom Divas, Sukaphaa's day.",
      ar: "في 1228 أتم أمير التاي سوكافا هجرته التي دامت ثلاثة عشر عامًا من مونغ ماو، عابرًا سلسلة باتكاي مع أتباعه ونازلاً إلى وادي براهمابوترا، لحظة تأسيس مملكة أهوم وسنة الميلاد التقليدية لآسام كدولة تاريخية. كانت عصابة سوكافا صغيرة: تحصي السجلات تسعة آلاف من الرجال والنساء والخدم، مع الفيلة والخيل. وما جعل العبور مصيريًا هو ما تلاه: بدل الغزو والعودة، استقر التاي، وقطعوا الأرض لزراعة الأرز بالماء، واستوعبوا شعوب الباراهي والموران وسكان الوادي الآخرين بالتحالف والمصاهرة، ونظّموا الجميع في وحدات سُخرة «بايك» التي جنّدت جيوش أهوم ستة قرون. يؤرخ تقليد سجلات أهوم وصوله بعام 1228، وتحتفل آسام الحديثة بالثاني من ديسمبر «يوم آسام»، يوم سوكافا.",
    },
    keywords: ["sukaphaa", "سوكافا", "1228", "1228", "ahom", "أهوم", "assam", "آسام", "asom divas", "يوم آسام", "patkai", "باتكاي", "tai migration", "هجرة التاي"],
  },
];
