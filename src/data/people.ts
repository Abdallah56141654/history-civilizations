import type { Person } from "@/lib/types";

export const people: Person[] = [
  {
    id: "person-cleopatra-vii", slug: "cleopatra-vii", civIds: ["civ-ancient-egypt"], role: "ruler", birthYear: -69, deathYear: -30, status: "reviewed", sourceIds: ["src-shaw-egypt", "src-wilkinson-egypt"],
    names: { en: "Cleopatra VII", ar: "كليوباترا السابعة", de: "Kleopatra VII.", fr: "Cléopâtre VII", es: "Cleopatra VII", it: "Cleopatra VII", zh: "克利奥帕特拉七世" , hi: "क्लियोपेट्रा सप्तम", pt: "Cleópatra VII", ru: "Клеопатра VII", bn: "সপ্তম ক্লিওপাত্রা", id: "Kleopatra VII"},
    summary: {
      en: "The last active ruler of Ptolemaic Egypt. She allied with Julius Caesar and later Mark Antony, and died in 30 BCE after Octavian's victory, after which Egypt became a Roman province.",
      ar: "آخر حكام مصر البطلمية الفاعلين. تحالفت مع يوليوس قيصر ثم مع مارك أنتوني، وتوفيت عام 30 ق.م بعد انتصار أوكتافيان، فأصبحت مصر بعدها ولاية رومانية.",
    },
    keywords: ["cleopatra", "كليوباترا", "ptolemaic", "البطالمة", "mark antony", "مارك أنطونيوس", "queen of egypt"],
  },
  {
    id: "person-ramesses-ii", slug: "ramesses-ii", civIds: ["civ-ancient-egypt"], role: "ruler", birthYear: -1303, deathYear: -1213, approx: true, status: "reviewed", sourceIds: ["src-shaw-egypt"],
    names: { en: "Ramesses II", ar: "رمسيس الثاني", de: "Ramses II.", fr: "Ramsès II", es: "Ramsés II", it: "Ramses II", zh: "拉美西斯二世" , hi: "रामेसेस द्वितीय", pt: "Ramessés II", ru: "Рамсес II", bn: "দ্বিতীয় রামেসেস", id: "Ramses II"},
    summary: {
      en: "A pharaoh of the 19th Dynasty who reigned for about 66 years, from roughly 1279 to 1213 BCE. He is known for large building projects such as Abu Simbel and for the Battle of Kadesh.",
      ar: "فرعون من الأسرة التاسعة عشرة حكم نحو 66 عامًا، من حوالي 1279 إلى 1213 ق.م. اشتهر بمشاريع بناء ضخمة مثل أبو سمبل وبمعركة قادش.",
    },
    keywords: ["ramses", "رمسيس", "pharaoh", "فرعون", "abu simbel", "أبو سمبل", "kadesh", "قادش", "ramses the great"],
  },
  {
    id: "person-augustus", slug: "augustus", civIds: ["civ-roman-empire"], role: "ruler", birthYear: -63, deathYear: 14, status: "reviewed", sourceIds: ["src-beard-spqr"],
    names: { en: "Augustus", ar: "أغسطس", de: "Augustus", fr: "Auguste", es: "Augusto", it: "Augusto", zh: "奥古斯都" , hi: "अगस्तस", pt: "Augusto", ru: "Август", bn: "অগাস্টাস", id: "Augustus"},
    summary: {
      en: "The first Roman emperor. Born Octavian and adopted as Caesar's heir, he won the civil wars and, from 27 BCE, ruled while keeping the outward forms of the Republic.",
      ar: "أول أباطرة روما. وُلد باسم أوكتافيان وتبنّاه قيصر وريثًا له، وانتصر في الحروب الأهلية، وحكم منذ 27 ق.م مع الإبقاء على الأشكال الظاهرية للجمهورية.",
    },
    keywords: ["octavian", "أوكتافيان", "caesar augustus", "emperor", "إمبراطور", "principate"],
  },
  {
    id: "person-julius-caesar", slug: "julius-caesar", civIds: ["civ-roman-empire"], role: "statesman", birthYear: -100, deathYear: -44, status: "reviewed", sourceIds: ["src-beard-spqr"],
    names: { en: "Julius Caesar", ar: "يوليوس قيصر", de: "Gaius Julius Caesar", fr: "Jules César", es: "Julio César", it: "Giulio Cesare", zh: "尤利乌斯·凯撒" , hi: "जूलियस सीज़र", pt: "Júlio César", ru: "Юлий Цезарь", bn: "জুলিয়াস সিজার", id: "Yulius Kaisar"},
    summary: {
      en: "A Roman general and statesman who conquered Gaul, won a civil war and became dictator. He was assassinated by a group of senators on 15 March 44 BCE.",
      ar: "قائد وسياسي روماني فتح بلاد الغال وانتصر في حرب أهلية وصار ديكتاتورًا. اغتاله مجموعة من أعضاء مجلس الشيوخ في 15 مارس 44 ق.م.",
    },
    keywords: ["caesar", "قيصر", "ides of march", "gaul", "rubicon", "cleopatra"],
  },
  {
    id: "person-pericles", slug: "pericles", civIds: ["civ-ancient-greece"], role: "statesman", birthYear: -495, deathYear: -429, approx: true, status: "reviewed", sourceIds: ["src-cartledge-greece"],
    names: { en: "Pericles", ar: "بريكليس", de: "Perikles", fr: "Périclès", es: "Pericles", it: "Pericle", zh: "伯里克利" , hi: "पेरिक्लीज़", pt: "Péricles", ru: "Перикл", bn: "পেরিক্লেস", id: "Perikles"},
    summary: {
      en: "An Athenian statesman who led the city during much of its 5th-century golden age and sponsored the Parthenon building program. He died in 429 BCE during the plague of Athens.",
      ar: "رجل دولة أثيني قاد المدينة في معظم عصرها الذهبي في القرن الخامس ق.م ورعى برنامج بناء البارثينون. توفي عام 429 ق.م أثناء وباء أثينا.",
    },
    keywords: ["athens", "أثينا", "parthenon", "البارثينون", "peloponnesian war", "الحرب البيلوبونيسية", "golden age"],
  },
  {
    id: "person-cyrus-the-great", slug: "cyrus-the-great", civIds: ["civ-persian-empire"], role: "ruler", birthYear: null, deathYear: -530, status: "reviewed", sourceIds: ["src-briant-persia", "src-kuhrt-ane"],
    names: { en: "Cyrus the Great", ar: "قورش الكبير", de: "Kyros II.", fr: "Cyrus le Grand", es: "Ciro el Grande", it: "Ciro il Grande", zh: "居鲁士大帝" , hi: "महान साइरस", pt: "Ciro, o Grande", ru: "Кир Великий", bn: "মহান কুরুশ", id: "Koresh Agung"},
    summary: {
      en: "The founder of the Achaemenid Empire, who reigned from about 559 to 530 BCE. He conquered the Medes, Lydia and, in 539 BCE, Babylon.",
      ar: "مؤسس الإمبراطورية الأخمينية، حكم من نحو 559 إلى 530 ق.م. أخضع الميديين وليديا، وفي عام 539 ق.م بابل.",
    },
    keywords: ["cyrus", "قورش", "kyros", "achaemenid", "الأخمينية", "cyrus cylinder", "أسطوانة قورش"],
  },
  {
    id: "person-darius-i", slug: "darius-i", civIds: ["civ-persian-empire"], role: "ruler", birthYear: -550, deathYear: -486, approx: true, status: "reviewed", sourceIds: ["src-briant-persia"],
    names: { en: "Darius I", ar: "داريوس الأول", de: "Dareios I.", fr: "Darius Ier", es: "Darío I", it: "Dario I", zh: "大流士一世" , hi: "दारियस प्रथम", pt: "Dario I", ru: "Дарий I", bn: "প্রথম দারিয়াস", id: "Darius I"},
    summary: {
      en: "An Achaemenid king who ruled from 522 to 486 BCE. He organized the empire into provinces called satrapies, left the Behistun inscription, and began building Persepolis.",
      ar: "ملك أخميني حكم من 522 إلى 486 ق.م. نظّم الإمبراطورية في ولايات تسمى الساتراپيات، وترك نقش بيستون، وبدأ بناء برسيبوليس.",
    },
    keywords: ["darius", "داريوس", "dareios", "behistun", "بيستون", "satrap", "satrapies", "الساتراب"],
  },
  {
    id: "person-hammurabi", slug: "hammurabi", civIds: ["civ-mesopotamia"], role: "ruler", birthYear: null, deathYear: -1750, approx: true, status: "reviewed", sourceIds: ["src-kuhrt-ane", "src-roth-laws"],
    names: { en: "Hammurabi", ar: "حمورابي", de: "Hammurabi", fr: "Hammurabi", es: "Hammurabi", it: "Hammurabi", zh: "汉谟拉比" , hi: "हम्मुराबी", pt: "Hamurabi", ru: "Хаммурапи", bn: "হাম্মুরাবি", id: "Hammurabi"},
    summary: {
      en: "A king of Babylon who reigned from about 1792 to 1750 BCE (middle chronology). He is best known for the law stele that bears his name.",
      ar: "ملك بابل حكم من نحو 1792 إلى 1750 ق.م (حسب التسلسل الزمني الأوسط). اشتهر بمسلة القوانين التي تحمل اسمه.",
    },
    keywords: ["hammurabi code", "شريعة حمورابي", "قانون حمورابي", "babylon", "بابل", "laws", "stele"],
  },
  {
    id: "person-pakal", slug: "pakal-the-great", civIds: ["civ-maya"], role: "ruler", birthYear: 603, deathYear: 683, status: "reviewed", sourceIds: ["src-coe-maya"],
    names: { en: "K'inich Janaab' Pakal (Pakal the Great)", ar: "باكال العظيم", de: "Pakal der Große", fr: "Pakal le Grand", es: "Pakal el Grande", it: "Pakal il Grande", zh: "帕卡尔大帝" , hi: "पाकाल", pt: "Pacal", ru: "Пакаль", bn: "পাকাল", id: "Pakal"},
    summary: {
      en: "Ruler of the Maya city of Palenque from 615 to 683 CE. He was buried in the Temple of the Inscriptions, whose texts record much of his reign.",
      ar: "حاكم مدينة بالينكي المايانية من 615 إلى 683 م. دُفن في معبد النقوش الذي تسجل نصوصه جزءًا كبيرًا من فترة حكمه.",
    },
    keywords: ["pakal", "باكال", "palenque", "بالينكي", "k'inich janaab' pakal", "maya king"],
  },
  {
    id: "person-alexander-the-great", slug: "alexander-the-great", civIds: ["civ-ancient-greece", "civ-persian-empire"], role: "ruler", birthYear: -356, deathYear: -323, status: "reviewed", sourceIds: ["src-briant-persia", "src-cartledge-greece"],
    names: { en: "Alexander the Great", ar: "الإسكندر الأكبر", de: "Alexander der Große", fr: "Alexandre le Grand", es: "Alejandro Magno", it: "Alessandro Magno", zh: "亚历山大大帝" , hi: "महान सिकंदर", pt: "Alexandre, o Grande", ru: "Александр Македонский", bn: "মহান আলেকজান্ডার", id: "Aleksander Agung"},
    summary: {
      en: "King of Macedon who conquered the Achaemenid Empire between 334 and 330 BCE and pushed on to the Indus region. He died in Babylon in 323 BCE.",
      ar: "ملك مقدونيا الذي أخضع الإمبراطورية الأخمينية بين 334 و330 ق.م ومضى حتى منطقة السند. توفي في بابل عام 323 ق.م.",
    },
    keywords: ["alexander", "الإسكندر", "macedon", "مقدونيا", "iskandar", "alexandria", "hellenistic"],
  },
  {
    id: "person-narmer", slug: "narmer", civIds: ["civ-ancient-egypt"], role: "ruler", birthYear: null, deathYear: -3100, approx: true, status: "reviewed", sourceIds: ["src-shaw-egypt", "src-wilkinson-egypt"],
    names: { en: "Narmer", ar: "نارمر", de: "Narmer", fr: "Narmer", es: "Narmer", it: "Narmer", zh: "那尔迈", hi: "नार्मर", pt: "Narmer", ru: "Нармер", bn: "নারমের", id: "Narmer" },
    summary: {
      en: "An early pharaoh of around 3100 BCE, traditionally regarded as the unifier of Upper and Lower Egypt; the Narmer Palette shows him wearing the crowns of both lands.",
      ar: "فرعون مبكر من نحو 3100 ق.م، يُعتبر تقليديًا موحّد مصر العليا والسفلى؛ وتظهره لوحة نارمر مرتديًا تاجي البلدين.",
    },
    keywords: ["narmer", "نارمر", "menes", "مينا", "unification of egypt", "توحيد القطرين", "narmer palette"],
  },
  {
    id: "person-hatshepsut", slug: "hatshepsut", civIds: ["civ-ancient-egypt"], role: "ruler", birthYear: -1507, deathYear: -1458, approx: true, status: "reviewed", sourceIds: ["src-tyldesley-hatchepsut", "src-shaw-egypt"],
    names: { en: "Hatshepsut", ar: "حتشبسوت", de: "Hatschepsut", fr: "Hatchepsout", es: "Hatshepsut", it: "Hatshepsut", zh: "哈特谢普苏特", hi: "हात्शेपसुत", pt: "Hatshepsut", ru: "Хатшепсут", bn: "হাতশেপসুত", id: "Hatshepsut" },
    summary: {
      en: "A pharaoh of the 18th Dynasty who ruled from about 1479 to 1458 BCE, first as regent and then as king in her own right; her mortuary temple at Deir el-Bahari is among the finest of its age.",
      ar: "فرعون من الأسرة الثامنة عشرة حكمت من نحو 1479 إلى 1458 ق.م، وصيّة على العرش أولًا ثم ملكة بحق نفسها؛ ويعد معبدها الجنائزي في الدير البحري من أجمل آثار عصرها.",
    },
    keywords: ["hatshepsut", "حتشبسوت", "female pharaoh", "الفرعون المرأة", "deir el-bahari", "الدير البحري", "punt"],
  },
  {
    id: "person-akhenaten", slug: "akhenaten", civIds: ["civ-ancient-egypt"], role: "ruler", birthYear: null, deathYear: -1336, approx: true, status: "reviewed", sourceIds: ["src-aldred-akhenaten", "src-shaw-egypt"],
    names: { en: "Akhenaten", ar: "إخناتون", de: "Echnaton", fr: "Akhénaton", es: "Akenatón", it: "Akhenaton", zh: "阿肯那顿", hi: "अखेनातेन", pt: "Aquenáton", ru: "Эхнатон", bn: "আখেনাতেন", id: "Akhenaten" },
    summary: {
      en: "An 18th-Dynasty pharaoh who reigned about 1353-1336 BCE, moved the capital to Amarna and centered worship on the Aten; this religious upheaval was largely reversed after his death.",
      ar: "فرعون من الأسرة الثامنة عشرة حكم نحو 1353-1336 ق.م، ونقل العاصمة إلى أخيتاتون (العمارنة) وجعل العبادة تتمحور حول آتون؛ وأُلغيت هذه الثورة الدينية إلى حد كبير بعد وفاته.",
    },
    keywords: ["akhenaten", "إخناتون", "amarna", "العمارنة", "aten", "آتون", "nefertiti", "نفرتيتي"],
  },
  {
    id: "person-sargon-of-akkad", slug: "sargon-of-akkad", civIds: ["civ-mesopotamia"], role: "ruler", birthYear: null, deathYear: -2279, approx: true, status: "reviewed", sourceIds: ["src-kuhrt-ane"],
    names: { en: "Sargon of Akkad", ar: "سرجون الأكدي", de: "Sargon von Akkad", fr: "Sargon d'Akkad", es: "Sargón de Acad", it: "Sargon di Akkad", zh: "阿卡德的萨尔贡", hi: "अक्काद का सारगॉन", pt: "Sargão da Acádia", ru: "Саргон Аккадский", bn: "আক্কাদের সারগন", id: "Sargon dari Akkadia" },
    summary: {
      en: "Founder of the Akkadian dynasty, reigning roughly 2334-2279 BCE, credited with uniting Sumer and Akkad into the first known multi-city empire of Mesopotamia.",
      ar: "مؤسس الأسرة الأكدية، حكم نحو 2334-2279 ق.م، ويُنسب إليه توحيد سومر وأكد في أول إمبراطورية متعددة المدن معروفة في بلاد الرافدين.",
    },
    keywords: ["sargon", "سرجون", "akkad", "أكد", "first empire", "أول إمبراطورية"],
  },
  {
    id: "person-ashurbanipal", slug: "ashurbanipal", civIds: ["civ-mesopotamia"], role: "ruler", birthYear: -685, deathYear: -631, approx: true, status: "reviewed", sourceIds: ["src-kuhrt-ane"],
    names: { en: "Ashurbanipal", ar: "آشوربانيبال", de: "Assurbanipal", fr: "Assurbanipal", es: "Asurbanipal", it: "Assurbanipal", zh: "亚述巴尼拔", hi: "अश्शूरबानिपाल", pt: "Assurbanípal", ru: "Ашшурбанипал", bn: "আশুরবানিপাল", id: "Asyurbanipal" },
    summary: {
      en: "The last great king of the Neo-Assyrian Empire (about 668-631 BCE), patron of the library at Nineveh whose tablets preserved works such as the Epic of Gilgamesh.",
      ar: "آخر ملوك الإمبراطورية الآشورية الحديثة العظام (نحو 668-631 ق.م)، راعي مكتبة نينوى التي حفظت ألواحها أعمالًا مثل ملحمة جلجامش.",
    },
    keywords: ["ashurbanipal", "آشوربانيبال", "assyria", "آشور", "nineveh", "نينوى", "library", "مكتبة", "gilgamesh", "جلجامش"],
  },
  {
    id: "person-nebuchadnezzar-ii", slug: "nebuchadnezzar-ii", civIds: ["civ-mesopotamia"], role: "ruler", birthYear: null, deathYear: -562, status: "reviewed", sourceIds: ["src-wiseman-nebuchadrezzar", "src-kuhrt-ane"],
    names: { en: "Nebuchadnezzar II", ar: "نبوخذ نصر الثاني", de: "Nebukadnezar II.", fr: "Nabuchodonosor II", es: "Nabucodonosor II", it: "Nabucodonosor II", zh: "尼布甲尼撒二世", hi: "नबूकदनेस्सर द्वितीय", pt: "Nabucodonosor II", ru: "Навуходоносор II", bn: "দ্বিতীয় নেবুচাদনেজ্জার", id: "Nebukadnezar II" },
    summary: {
      en: "King of Babylon from 605 to 562 BCE. He took Jerusalem in 597 and again in 587/586 BCE and rebuilt Babylon on a grand scale, including works later tied to the Hanging Gardens tradition.",
      ar: "ملك بابل من 605 إلى 562 ق.م. استولى على أورشليم عام 597 ثم عام 587/586 ق.م، وأعاد بناء بابل على نطاق فخم، بما فيه أعمال ارتبطت لاحقًا بتقليد الجنائن المعلقة.",
    },
    keywords: ["nebuchadnezzar", "نبوخذ نصر", "babylon", "بابل", "ishtar gate", "بوابة عشتار", "hanging gardens", "الجنائن المعلقة", "jerusalem exile"],
  },
  {
    id: "person-qin-shi-huang", slug: "qin-shi-huang", civIds: ["civ-ancient-china"], role: "ruler", birthYear: -259, deathYear: -210, status: "reviewed", sourceIds: ["src-lewis-qin-han"],
    names: { en: "Qin Shi Huang", ar: "تشين شي هوانغ", de: "Qin Shi Huang", fr: "Qin Shi Huang", es: "Qin Shi Huang", it: "Qin Shi Huang", zh: "秦始皇", hi: "क़िन शी हुआंग", pt: "Qin Shihuang", ru: "Цинь Шихуанди", bn: "ছিন শি হুয়াং", id: "Qin Shi Huang" },
    summary: {
      en: "The First Emperor of China, who unified the Warring States in 221 BCE and standardized script, weights and measures. He was buried near Xi'an with the Terracotta Army.",
      ar: "الإمبراطور الأول للصين، وحّد الممالك المتحاربة عام 221 ق.م ووحّد الكتابة والأوزان والمقاييس. دُفن قرب شيان مع جيش الطين (التراكوتا).",
    },
    keywords: ["qin shi huang", "تشين شي هوانغ", "first emperor", "الإمبراطور الأول", "terracotta army", "جيش التراكوتا", "unification of china", "توحيد الصين"],
  },
  {
    id: "person-ashoka", slug: "ashoka", civIds: ["civ-ancient-india"], role: "ruler", birthYear: -304, deathYear: -232, approx: true, status: "reviewed", sourceIds: ["src-thapar-asoka", "src-thapar-india"],
    names: { en: "Ashoka", ar: "آشوكا", de: "Ashoka", fr: "Ashoka", es: "Aśoka", it: "Ashoka", zh: "阿育王", hi: "अशोक", pt: "Asoka", ru: "Ашока", bn: "অশোক", id: "Asoka" },
    summary: {
      en: "Mauryan emperor, reigning about 268-232 BCE. His edicts, carved on rocks and pillars across the subcontinent, record his turn toward Buddhist ethics after the bloody Kalinga war.",
      ar: "إمبراطور موريا، حكم نحو 268-232 ق.م. تسجل مراسيمه المنقوشة على الصخور والأعمدة في أنحاء شبه القارة تحوله إلى الأخلاق البوذية بعد حرب كالينغا الدامية.",
    },
    keywords: ["ashoka", "آشوكا", "maurya", "موريا", "edicts", "المراسيم", "kalinga", "كالينغا", "buddhism", "البوذية"],
  },
  {
    id: "person-constantine", slug: "constantine-the-great", civIds: ["civ-roman-empire", "civ-byzantine-empire"], role: "ruler", birthYear: 272, deathYear: 337, approx: true, status: "reviewed", sourceIds: ["src-herrin-byzantium", "src-eusebius"],
    names: { en: "Constantine the Great", ar: "قسطنطين الكبير", de: "Konstantin der Große", fr: "Constantin le Grand", es: "Constantino el Grande", it: "Costantino il Grande", zh: "君士坦丁大帝", hi: "कॉन्स्टेंटाइन महान", pt: "Constantino, o Grande", ru: "Константин Великий", bn: "মহান কনস্টান্টিন", id: "Konstantinus Agung" },
    summary: {
      en: "Roman emperor from 306 to 337. He ended the persecution of Christians with the 313 settlement at Milan, presided over the Council of Nicaea in 325, and dedicated Constantinople in 330.",
      ar: "إمبراطور روماني من 306 إلى 337. أنهى اضطهاد المسيحيين بتسوية ميلانو عام 313، وترأس مجمع نيقية عام 325، ودشّن القسطنطينية عام 330.",
    },
    keywords: ["constantine", "قسطنطين", "edict of milan", "مرسوم ميلانو", "nicaea", "نيقية", "constantinople", "القسطنطينية"],
  },
  {
    id: "person-justinian", slug: "justinian-i", civIds: ["civ-byzantine-empire"], role: "ruler", birthYear: 482, deathYear: 565, status: "reviewed", sourceIds: ["src-evans-justinian", "src-herrin-byzantium"],
    names: { en: "Justinian I", ar: "جستنيان الأول", de: "Justinian I.", fr: "Justinien Ier", es: "Justiniano I", it: "Giustiniano I", zh: "查士丁尼一世", hi: "जस्टिनियन प्रथम", pt: "Justiniano I", ru: "Юстиниан I", bn: "প্রথম জাস্টিনিয়ান", id: "Yustinianus I" },
    summary: {
      en: "Byzantine emperor from 527 to 565. He codified Roman law in the Corpus Juris Civilis, rebuilt Hagia Sophia after the Nika riots, and temporarily recovered parts of the western Mediterranean.",
      ar: "إمبراطور بيزنطي من 527 إلى 565. قنّن القانون الروماني في «المجموعة القانونية المدنية»، وأعاد بناء آيا صوفيا بعد انتفاضة نيكا، واستعاد مؤقتًا أجزاء من غرب المتوسط.",
    },
    keywords: ["justinian", "جستنيان", "corpus juris", "hagia sophia", "آيا صوفيا", "belisarius", "بليزاريوس", "theodora", "ثيودورا"],
  },
  {
    id: "person-charlemagne", slug: "charlemagne", civIds: [], role: "ruler", birthYear: 747, deathYear: 814, approx: true, status: "reviewed", sourceIds: ["src-mckitterick-charlemagne"],
    names: { en: "Charlemagne", ar: "شارلمان", de: "Karl der Große", fr: "Charlemagne", es: "Carlomagno", it: "Carlo Magno", zh: "查理曼", hi: "शार्लेमेन", pt: "Carlos Magno", ru: "Карл Великий", bn: "শার্লমাইন", id: "Charlemagne" },
    summary: {
      en: "King of the Franks from 768, crowned emperor in Rome on 25 December 800. His conquests and reforms created the Carolingian Empire and a revival of learning called the Carolingian Renaissance.",
      ar: "ملك الفرنجة منذ 768، توّجه البابا إمبراطورًا في روما في 25 ديسمبر 800. أسست فتوحاته وإصلاحاته الإمبراطورية الكارولنجية ونهضة علمية تُعرف بالنهضة الكارولنجية.",
    },
    keywords: ["charlemagne", "شارلمان", "karl der grosse", "carolingian", "الكارولنجيون", "holy roman emperor", "aachen"],
  },
  {
    id: "person-genghis-khan", slug: "genghis-khan", civIds: ["civ-mongol-empire"], role: "ruler", birthYear: 1162, deathYear: 1227, approx: true, status: "reviewed", sourceIds: ["src-weatherford-genghis", "src-morgan-mongols"],
    names: { en: "Genghis Khan", ar: "جنكيز خان", de: "Dschingis Khan", fr: "Gengis Khan", es: "Gengis Kan", it: "Gengis Khan", zh: "成吉思汗", hi: "चंगेज़ ख़ान", pt: "Gengis Cã", ru: "Чингисхан", bn: "চেঙ্গিস খান", id: "Genghis Khan" },
    summary: {
      en: "Born Temüjin around 1162, he unified the Mongol tribes and was proclaimed Genghis Khan in 1206. His campaigns, continued by his heirs, founded the largest contiguous land empire in history.",
      ar: "وُلد باسم تيموجين نحو 1162، ووحّد قبائل المغول وأُعلن جنكيز خان عام 1206. أسست حملاته، التي واصلها خلفاؤه، أكبر إمبراطورية برية متصلة في التاريخ.",
    },
    keywords: ["genghis khan", "جنكيز خان", "temujin", "تيموجين", "mongols", "المغول", "chinggis", "mongol empire"],
  },
  {
    id: "person-kublai-khan", slug: "kublai-khan", civIds: ["civ-mongol-empire", "civ-ancient-china"], role: "ruler", birthYear: 1215, deathYear: 1294, status: "reviewed", sourceIds: ["src-rossabi-khubilai", "src-morgan-mongols"],
    names: { en: "Kublai Khan", ar: "قبلاي خان", de: "Kublai Khan", fr: "Kubilai Khan", es: "Kublai Kan", it: "Kublai Khan", zh: "忽必烈", hi: "कुबलई ख़ान", pt: "Kublai Khan", ru: "Хубилай", bn: "কুবলাই খান", id: "Kublai Khan" },
    summary: {
      en: "Grandson of Genghis Khan and founder of the Yuan dynasty in 1271, he completed the conquest of the Song in 1279 and ruled China from Khanbaliq, modern Beijing.",
      ar: "حفيد جنكيز خان ومؤسس أسرة يوان عام 1271، أكمل فتح أسرة سونغ عام 1279 وحكم الصين من خانبالق، بكين الحالية.",
    },
    keywords: ["kublai", "قبلاي", "yuan dynasty", "أسرة يوان", "marco polo", "ماركو بولو", "khanbaliq", "خانبالق"],
  },
  {
    id: "person-saladin", slug: "saladin", civIds: ["civ-islamic-civilization"], role: "ruler", birthYear: 1137, deathYear: 1193, status: "reviewed", sourceIds: ["src-ehrenkreutz-saladin", "src-asbridge-crusades"],
    names: { en: "Saladin", ar: "صلاح الدين الأيوبي", de: "Saladin", fr: "Saladin", es: "Saladino", it: "Saladino", zh: "萨拉丁", hi: "सलाहुद्दीन", pt: "Saladino", ru: "Саладин", bn: "সালাহউদ্দিন", id: "Salahuddin" },
    summary: {
      en: "Founder of the Ayyubid dynasty. He united Egypt and Syria, defeated the crusader army at Hattin in 1187 and recovered Jerusalem, becoming a celebrated figure in both Islamic and European writing.",
      ar: "مؤسس الدولة الأيوبية. وحّد مصر والشام، وهزم جيش الصليبيين في حطين عام 1187 واسترد القدس، فصار شخصية محتفى بها في الكتابة الإسلامية والأوروبية على السواء.",
    },
    keywords: ["saladin", "صلاح الدين", "salah al-din", "hattin", "حطين", "jerusalem", "القدس", "ayyubid", "الأيوبيون", "crusades", "الحروب الصليبية"],
  },
  {
    id: "person-mehmed-ii", slug: "mehmed-ii", civIds: ["civ-ottoman-empire"], role: "ruler", birthYear: 1432, deathYear: 1481, status: "reviewed", sourceIds: ["src-babinger-mehmed", "src-finkel-ottomans"],
    names: { en: "Mehmed II (Mehmed the Conqueror)", ar: "محمد الفاتح", de: "Mehmed II.", fr: "Mehmed II", es: "Mehmed II", it: "Maometto II", zh: "穆罕默德二世", hi: "मुहम्मद द्वितीय (फ़ातिह)", pt: "Maomé II", ru: "Мехмед II Завоеватель", bn: "দ্বিতীয় মেহমেদ", id: "Mehmed II" },
    summary: {
      en: "Ottoman sultan who conquered Constantinople on 29 May 1453, ending the Byzantine Empire, and made the city his capital. His reign built the framework of an empire spanning two continents.",
      ar: "سلطان عثماني فتح القسطنطينية في 29 مايو 1453 منهيًا الإمبراطورية البيزنطية، واتخذ المدينة عاصمة له. وأسس عهده إطار إمبراطورية ممتدة على قارتين.",
    },
    keywords: ["mehmed", "محمد الفاتح", "the conqueror", "الفاتح", "constantinople", "القسطنطينية", "istanbul", "إسطنبول", "1453"],
  },
  {
    id: "person-suleiman", slug: "suleiman-the-magnificent", civIds: ["civ-ottoman-empire"], role: "ruler", birthYear: 1494, deathYear: 1566, status: "reviewed", sourceIds: ["src-sahin-suleiman", "src-finkel-ottomans"],
    names: { en: "Suleiman the Magnificent", ar: "سليمان القانوني", de: "Süleyman der Prächtige", fr: "Soliman le Magnifique", es: "Solimán el Magnífico", it: "Solimano il Magnifico", zh: "苏莱曼大帝", hi: "सुलेमान द मैग्निफ़िसेंट", pt: "Solimão, o Magnífico", ru: "Сулейман Великолепный", bn: "সুলেমান দ্য ম্যাগনিফিসেন্ট", id: "Sulaiman Al-Qanuni" },
    summary: {
      en: "Ottoman sultan from 1520 to 1566, at the height of the empire's power. Known in Europe as 'the Magnificent' and at home as 'the Lawgiver' (Kanuni) for his legal reforms and campaigns from Hungary to Iraq.",
      ar: "سلطان عثماني من 1520 إلى 1566، في ذروة قوة الدولة. عُرف في أوروبا بـ«العظيم» وفي بلاده بـ«القانوني» لإصلاحاته التشريعية وحملاته من المجر إلى العراق.",
    },
    keywords: ["suleiman", "سليمان القانوني", "kanuni", "القانوني", "magnificent", "mohacs", "rodes", "rhodes"],
  },
  {
    id: "person-akbar", slug: "akbar-the-great", civIds: ["civ-mughal-empire"], role: "ruler", birthYear: 1542, deathYear: 1605, status: "reviewed", sourceIds: ["src-richards-mughal"],
    names: { en: "Akbar the Great", ar: "أكبر الأكبر", de: "Akbar der Große", fr: "Akbar le Grand", es: "Akbar el Grande", it: "Akbar il Grande", zh: "阿克巴大帝", hi: "महान अकबर", pt: "Akbar, o Grande", ru: "Акбар Великий", bn: "মহান আকবর", id: "Akbar yang Agung" },
    summary: {
      en: "Third Mughal emperor, reigning 1556-1605. He expanded the empire across northern India and built an administration known for its revenue system and for debates on religious tolerance at his court.",
      ar: "ثالث أباطرة المغول الهنديين، حكم 1556-1605. وسّع الإمبراطورية في شمال الهند وأقام إدارة عُرفت بنظامها الضريبي وبمجالس التسامح الديني في بلاطه.",
    },
    keywords: ["akbar", "أكبر", "mughal", "المغول الهندية", "fatehpur sikri", "فتحبور سيكري", "din-i ilahi", "الدين الإلهي"],
  },
  {
    id: "person-mansa-musa", slug: "mansa-musa", civIds: ["civ-mali-empire"], role: "ruler", birthYear: null, deathYear: 1337, approx: true, status: "reviewed", sourceIds: ["src-levtzion-mali", "src-ajayi-west-africa"],
    names: { en: "Mansa Musa", ar: "مانسا موسى", de: "Mansa Musa", fr: "Mansa Moussa", es: "Mansa Musa", it: "Mansa Musa", zh: "曼萨·穆萨", hi: "मंसा मूसा", pt: "Mansa Musa", ru: "Манса Муса", bn: "মানসা মুসা", id: "Mansa Musa" },
    summary: {
      en: "Ruler of the Mali Empire, roughly 1312-1337. His 1324 pilgrimage to Mecca displayed so much gold that, according to later writers, it lowered the metal's price in Cairo for years.",
      ar: "حاكم إمبراطورية مالي نحو 1312-1337. أظهر حجه إلى مكة عام 1324 من الذهب الكثير حتى إن كُتّابًا لاحقين قالوا إنه خفّض سعر المعدن في القاهرة سنوات.",
    },
    keywords: ["mansa musa", "مانسا موسى", "mali", "مالي", "timbuktu", "تمبكتو", "hajj", "الحج", "gold", "الذهب"],
  },
  {
    id: "person-simon-bolivar", slug: "simon-bolivar", civIds: ["civ-gran-colombia"], role: "statesman", birthYear: 1783, deathYear: 1830, status: "reviewed", sourceIds: ["src-lynch-bolivar", "src-bushnell-colombia"],
    names: { en: "Simón Bolívar", ar: "سيمون بوليفار", de: "Simón Bolívar", fr: "Simón Bolívar", es: "Simón Bolívar", it: "Simón Bolívar", zh: "西蒙·玻利瓦尔", hi: "सिमोन बोलीवार", pt: "Simón Bolívar", ru: "Симон Боливар", bn: "সিমোন বলিভার", id: "Simón Bolívar" },
    summary: {
      en: "The Liberator of northern South America, born into a wealthy Caracas family and dead at forty-seven, penniless and on his way into exile. Bolivar turned a failing patriot cause around by crossing the Andes in 1819 to destroy Spanish power at Boyaca, then built the armies that won Carabobo, Pichincha and, through Sucre, Ayacucho, freeing Venezuela, Colombia, Ecuador, Peru and Bolivia. As president of Gran Colombia he tried to hold the new nations together through a strong, centralized republic, but regional caudillos, federalists and war debts pulled his union apart. He resigned and died at Santa Marta in 1830; within a year Gran Colombia had dissolved. His dream of Spanish American unity and his warnings about its fragility still shape the region's politics and its memory.",
      ar: "محرّر شمال أمريكا الجنوبية، وُلد في أسرة ثرية بكاراكاس ومات في السابعة والأربعين مفلسًا في طريقه إلى المنفى. قلب بوليفار مسار القضية الوطنية المترنحة بعبوره جبال الأنديز عام 1819 ليسحق القوة الإسبانية في بوياكا، ثم بنى الجيوش التي انتصرت في كارابوبو وبيتشينشا، وعبر سوكري في أياكوتشو، محررًا فنزويلا وكولومبيا والإكوادور وبيرو وبوليفيا. وحاول رئيسًا لكولومبيا الكبرى أن يمسك الأمم الوليدة معًا عبر جمهورية مركزية قوية، لكن الزعماء الإقليميين والفدراليين وديون الحرب مزّقوا اتحاده. استقال ومات في سانتا مارتا عام 1830، وفي غضون عام انحلّت كولومبيا الكبرى. وما زال حلمه بوحدة أمريكا الإسبانية وتحذيراته من هشاشتها يشكلان سياسة المنطقة وذاكرتها.",
    },
    keywords: ["bolivar", "بوليفار", "liberator", "المحرر", "gran colombia", "كولومبيا الكبرى", "boyaca", "بوياكا", "carabobo", "كارابوبو", "venezuela", "فنزويلا", "independence", "الاستقلال"],
  },
  {
    id: "person-pedro-ii-brazil", slug: "pedro-ii-of-brazil", civIds: ["civ-empire-of-brazil"], role: "ruler", birthYear: 1825, deathYear: 1891, status: "reviewed", sourceIds: ["src-barman-brazil", "src-schwarcz-pedro"],
    names: { en: "Pedro II of Brazil", ar: "بيدرو الثاني إمبراطور البرازيل", de: "Peter II. von Brasilien", fr: "Pierre II du Brésil", es: "Pedro II de Brasil", it: "Pietro II del Brasile", zh: "巴西皇帝佩德罗二世", hi: "ब्राज़ील के पेड्रो द्वितीय", pt: "Pedro II do Brasil", ru: "Педру II", bn: "ব্রাজিলের দ্বিতীয় পেড্রো", id: "Pedro II dari Brasil" },
    summary: {
      en: "The second and last emperor of Brazil, crowned at fourteen after his father Pedro I abdicated, and for nearly fifty years the calm center of South America's only monarchy. A genuine scholar who read Hebrew and Sanskrit and corresponded with scientists, Pedro II presided over coffee prosperity, railways, photography and a parliamentary system he refereed through his 'moderating power'. His reign's central contradiction was slavery: he personally loathed it, freed his own slaves and maneuvered toward gradual abolition, crowned by the Golden Law his daughter Isabel signed in 1888. The Paraguayan War's victory had meanwhile created a proud, politicized army, and in November 1889 it deposed him without a shot. He accepted exile quietly, dying in a Paris hotel in 1891, still revered by most Brazilians.",
      ar: "ثاني أباطرة البرازيل وآخرهم، توّج في الرابعة عشرة بعد تنازل أبيه بيدرو الأول، وظل نحو خمسين عامًا مركز الهدوء للملكية الوحيدة في أمريكا الجنوبية. كان عالمًا حقيقيًا يقرأ العبرية والسنسكريتية ويراسل العلماء، وأشرف على ازدهار البن والسكك الحديدية والتصوير ونظام برلماني كان يحكّمه عبر «سلطته المعدِّلة». كانت العبودية التناقض المركزي في عهده: كان يمقتها شخصيًا، وأعتق عبيده، ومناور نحو إلغاء تدريجي توّجه القانون الذهبي الذي وقعته ابنته إيزابيل عام 1888. وفي الأثناء خلق انتصار حرب باراغواي جيشًا مغرورًا مسيّسًا، وفي نوفمبر 1889 خلعه دون طلقة واحدة. قبل المنفى بهدوء ومات في فندق بباريس عام 1891، وما زال محل إجلال معظم البرازيليين.",
    },
    keywords: ["pedro ii", "بيدرو الثاني", "brazil emperor", "إمبراطور البرازيل", "golden law", "القانون الذهبي", "abolition", "إلغاء الرق", "1889", "1889", "isabel", "إيزابيل", "monarchy", "الملكية"],
  },
  {
    id: "person-prithvi-narayan-shah", slug: "prithvi-narayan-shah", civIds: ["civ-shah-nepal"], role: "ruler", birthYear: 1723, deathYear: 1775, status: "reviewed", sourceIds: ["src-whelpton-nepal", "src-stiller-gorkha"],
    names: { en: "Prithvi Narayan Shah", ar: "بريثفي نارايان شاه", de: "Prithvi Narayan Shah", fr: "Prithvi Narayan Shah", es: "Prithvi Narayan Shah", it: "Prithvi Narayan Shah", zh: "普利特维·纳拉扬·沙阿", hi: "पृथ्वीनारायण शाह", pt: "Prithvi Narayan Shah", ru: "Притхви Нараян Шах", bn: "পৃথ্বীনারায়ণ শাহ", id: "Prithvi Narayan Shah" },
    summary: {
      en: "The Gorkha king who made Nepal. Inheriting a small hill kingdom west of Kathmandu in 1743, Prithvi Narayan spent twenty-five years strangling the valley's trade routes, then stormed Kathmandu itself during a festival in 1768, taking Patan and Bhaktapur soon after. He called his new kingdom 'a yam between two boulders', the Qing and British empires, and his surviving counsel to his heirs, the Divya Upadesh, reads like a handbook of small-state survival: diversify the economy, keep both neighbors at arm's length, and keep the army loyal and paid. He moved his court into the conquered valley and welded dozens of rival hill principalities into one kingdom that his successors expanded until the Anglo-Nepalese War cut it back. Nepalis still debate him - unifier to most, conqueror to some - but the modern state begins with him.",
      ar: "ملك غوركها الذي صنع نيبال. ورث مملكة تلال صغيرة غرب كاتماندو عام 1743، فقضى بريثفي نارايان خمسة وعشرين عامًا يخنق طرق تجارة الوادي، ثم اقتحم كاتماندو نفسها أثناء مهرجان عام 1768، وآخذًا باتان وبهاكتابور بعدها بقليل. وصف مملكته الجديدة بأنها «ثمرة بطاطا بين صخرتين»، الإمبراطوريتين الصينية والبريطانية، ووصيته الباقية لورثته، الديفيا أوباديش، تُقرأ كدليل لبقاء الدول الصغيرة: نوّع الاقتصاد، وأبقِ الجارين على بُعد ذراع، واحفظ للجيش ولاءه ورزقه. نقل بلاطه إلى الوادي المفتوح ولحّم عشرات إمارات التلال المتنازعة في مملكة واحدة وسّعها خلفاؤه حتى قصّتها الحرب الأنجلو-نيبالية. ما زال النيباليون يتجادلون فيه، موحِّدًا عند الأغلبية وفاتحًا عند البعض، لكن الدولة الحديثة تبدأ عنده.",
    },
    keywords: ["prithvi narayan", "بريثفي نارايان", "gorkha", "غوركها", "nepal unification", "توحيد نيبال", "kathmandu 1768", "فتح كاتماندو", "divya upadesh", "ديفيا أوباديش", "shah dynasty", "سلالة شاه"],
  },
  {
    id: "person-stefan-dusan", slug: "stefan-dusan", civIds: ["civ-medieval-serbia"], role: "ruler", birthYear: 1308, deathYear: 1355, status: "reviewed", sourceIds: ["src-fine-late-balkans", "src-fine-balkans"],
    names: { en: "Stefan Dušan", ar: "ستيفان دوشان", de: "Stefan Dušan", fr: "Stefan Dušan", es: "Stefan Dušan", it: "Stefan Dušan", zh: "斯特凡·杜尚", hi: "स्टेफ़न दुशान", pt: "Stefan Dušan", ru: "Стефан Душан", bn: "স্তেফান দুশান", id: "Stefan Dušan" },
    summary: {
      en: "The Nemanjic king who turned Serbia into the strongest Balkan state of the fourteenth century and then into an empire. Crowned king in 1331 after deposing his father, Dusan exploited Byzantium's civil wars to absorb Macedonia, Albania, Epirus and Thessaly, and in 1346 had himself crowned 'Emperor of the Serbs and Greeks' at Skopje, raising the Serbian Church to a patriarchate. His Code of 1349-1354, a blend of Byzantine law, canon rules and Serbian custom, regulated courts, property and the duties of lords, and remained a legal reference under Ottoman rule. He was preparing a march on Constantinople when he died suddenly in 1355, probably in his late forties. His son Uros could not hold the magnates together, and within twenty years the empire was a memory - but 'Tsar Dusan the Mighty' became the fixed point of Serbian national imagination.",
      ar: "الملك النيمانيتشي الذي حوّل صربيا إلى أقوى دولة في البلقان في القرن الرابع عشر ثم إلى إمبراطورية. توّج ملكًا عام 1331 بعد خلعه أباه، واستغل دوشان حروب بيزنطة الأهلية ليضم مقدونيا وألبانيا وإبيروس وتيساليا، وفي 1346 توّج نفسه «إمبراطور الصرب واليونانيين» في سكوبيه، رافعًا الكنيسة الصربية إلى بطريركية. وقانونه لعامي 1349-1354، مزيج من القانون البيزنطي وقواعد الكنيسة والعرف الصربي، نظّم المحاكم والملكية وواجبات الأشراف، وظل مرجعًا قانونيًا تحت الحكم العثماني. كان يُعدّ لمسيرة على القسطنطينية حين مات فجأة عام 1355 في أواخر أربعينياته على الأرجح. عجز ابنه أوروش عن جمع كبار الأشراف، وفي عشرين عامًا صارت الإمبراطورية ذكرى، لكن «القيصر دوشان الجبار» صار نقطة الارتكاز في الخيال الوطني الصربي.",
    },
    keywords: ["dusan", "دوشان", "stefan dusan", "ستيفان دوشان", "serbian empire", "الإمبراطورية الصربية", "dusan code", "قانون دوشان", "skopje", "سكوبيه", "nemanjic", "نيمانيتش", "1346", "1346"],
  },
  {
    id: "person-saint-sava", slug: "saint-sava-of-serbia", civIds: ["civ-medieval-serbia"], role: "statesman", birthYear: 1174, deathYear: 1236, approx: true, status: "reviewed", sourceIds: ["src-fine-balkans", "src-fine-late-balkans"],
    names: { en: "Saint Sava", ar: "القديس سافا", de: "Heiliger Sava", fr: "Saint Sava", es: "San Sava", it: "San Sava", zh: "圣萨瓦", hi: "संत सावा", pt: "São Sava", ru: "Святой Савва", bn: "সন্ত সাভা", id: "Santo Sava" },
    summary: {
      en: "The youngest son of Stefan Nemanja who gave the Serbian kingdom its own church and its enduring national identity. Born Rastko, he fled the court for Mount Athos as a youth, persuaded his father to follow him into monastic life, and together they refounded Hilandar, which became the spiritual headquarters of Serbdom. In 1219 Sava won from the exiled Byzantine patriarch at Nicaea the autocephaly of the Serbian Church, becoming its first archbishop, crowning his brother Stefan as king, and organizing dioceses, law (the Zakonopravilo) and a Serbian literary language. His pilgrimage to the Holy Land and his death at Tarnovo in 1236 were followed almost at once by his cult as Serbia's greatest saint. Every later claim to Serbian statehood, medieval or modern, has leaned on the church he built.",
      ar: "الابن الأصغر لستيفان نيمانيا الذي أعطى المملكة الصربية كنيستها الخاصة وهويتها الوطنية الباقية. وُلد راستكو، وفرّ من البلاط إلى جبل آثوس شابًا، وأقنع أباه أن يتبعه إلى الحياة الرهبانية، وأعادا معًا تأسيس دير هيلاندار الذي صار المقر الروحي للشعب الصربي. عام 1219 نال سافا من البطريرك البيزنطي المنفي في نيقية استقلال الكنيسة الصربية، فصار أول رؤساء أساقفتها، وتوج أخاه ستيفان ملكًا، ونظّم الأبرشيات والقانون (الزاكونوبرافيلو) ولغة أدبية صربية. وتبعت حجه إلى الأرض المقدسة ووفاته في ترنوفو عام 1236 عبادته فورًا تقريبًا كأعظم قديسي صربيا. وكل ادعاء لاحق بالدولة الصربية، وسيطًا كان أو حديثًا، استند إلى الكنيسة التي بناها.",
    },
    keywords: ["saint sava", "القديس سافا", "serbian orthodox", "الكنيسة الصربية", "hilandar", "هيلاندار", "autocephaly", "الاستقلال الكنسي", "mount athos", "جبل آثوس", "1219", "1219", "serbia", "صربيا"],
  },
  {
    id: "person-ahmad-gran", slug: "ahmad-gran", civIds: ["civ-adal-sultanate"], role: "ruler", birthYear: 1506, deathYear: 1543, approx: true, status: "reviewed", sourceIds: ["src-abir-ethiopia", "src-newitt-portugal"],
    names: { en: "Imam Ahmad Gran", ar: "الإمام أحمد غران", de: "Imam Ahmad Gran", fr: "Imam Ahmad Gragn", es: "Imán Ahmad Gran", it: "Imam Ahmad Gragn", zh: "伊玛目艾哈迈德·格兰", hi: "इमाम अहमद ग्रान", pt: "Imame Ahmad Gran", ru: "Имам Ахмад Грань", bn: "ইমাম আহমদ গ্রান", id: "Imam Ahmad Gran" },
    summary: {
      en: "Ahmad ibn Ibrahim al-Ghazi, 'Ahmad the Left-Handed' to the Ethiopians who fought him, the imam who nearly ended the Christian kingdom of the Horn. Rising in the Adal Sultanate in the 1520s, he united Somali, Harari and Afar warriors around jihad, armed them early with Ottoman cannon and matchlocks, and from 1529 shattered the highland armies at Shimbra Kure and Amba Sel. For fourteen years his campaigns overran most of Ethiopia, burning churches and manuscripts and forcing Emperor Lebna Dengel into exile in the mountains. The turning point came when four hundred Portuguese musketeers landed to aid the emperor's son Gelawdewos; at Wayna Daga in February 1543 Ahmad was shot and killed, and his army dissolved within days. The war exhausted both sides and opened the way for the Oromo migrations that remade the Horn.",
      ar: "أحمد بن إبراهيم الغازي، «أحمد الأعسر» عند الإثيوبيين الذين حاربوه، الإمام الذي كاد يُنهي المملكة المسيحية في القرن الإفريقي. نهض في سلطنة عدل في عشرينيات القرن السادس عشر، وجمع المحاربين الصوماليين والهرريين والعفريين حول الجهاد، وسلّحهم مبكرًا بالمدافع والبنادق العثمانية، ومنذ 1529 حطّم جيوش المرتفعات في شمبرا كوريه وأمبا سل. أربعة عشر عامًا اجتاحت حملاته معظم إثيوبيا، حارقة الكنائس والمخطوطات وطاردة الإمبراطور لبنا دنغل إلى منفى الجبال. جاءت نقطة التحول حين نزل أربعمائة رامٍ برتغالي لنجدة ابن الإمبراطور غيلاوديوس؛ وفي واينا داغا في فبراير 1543 أصيب أحمد برصاصة قاتلة، وتبدد جيشه في أيام. استنزفت الحرب الطرفين وفتحت الطريق لهجرات الأورومو التي أعادت تشكيل القرن الإفريقي.",
    },
    keywords: ["ahmad gran", "أحمد غران", "imam ahmad", "الإمام أحمد", "adal", "عدل", "ethiopia", "إثيوبيا", "wayna daga", "واينا داغا", "harar", "هرر", "jihad", "الجهاد", "portuguese", "البرتغاليون"],
  },
  {
    id: "person-amara-dunqas", slug: "amara-dunqas", civIds: ["civ-funj-sultanate"], role: "ruler", birthYear: null, deathYear: 1534, approx: true, status: "reviewed", sourceIds: ["src-holt-sudan"],
    names: { en: "Amara Dunqas", ar: "عمارة دنقس", de: "Amara Dunqas", fr: "Amara Dunqas", es: "Amara Dunqas", it: "Amara Dunqas", zh: "阿玛拉·敦卡斯", hi: "अमारा दुनक़ास", pt: "Amara Dunqas", ru: "Амара Дункас", bn: "আমারা দুনকাস", id: "Amara Dunqas" },
    summary: {
      en: "The founder of the Funj Sultanate, the 'Black Sultanate' that ruled the Blue Nile for three centuries. Leading the Funj people down from the southern Gezira, Amara Dunqas defeated the Arbaji chiefs, took Sennar in 1504 and made it his capital, the first state to hold the Sudanese riverlands between Ethiopia and the cataracts. He and his immediate successors ruled as nominally Muslim kings over a federation of vassal chiefs and Arabized tribes, and the alliance with the Muslim holy men and Arab genealogists of the river valley gradually turned the sultanate Islamic in fact as well as name. Sennar grew under the early Funj into a walled trading city linking the Nile to Ethiopia and the Red Sea. Almost everything known of Amara himself comes from later Funj genealogies and travelers, so even his dates are approximate, but the state he founded lasted until the Egyptian conquest of 1821.",
      ar: "مؤسس السلطنة الفونجية، «السلطنة الزرقاء» التي حكمت النيل الأزرق ثلاثة قرون. قاد عمارة دنقس قومه الفونج نازحًا من الجزيرة الجنوبية، فهزم زعماء الأربجي وأخذ سنار عام 1504 وجعلها عاصمته، أول دولة تمسك أرض الأنهار السودانية بين إثيوبيا والشلالات. حكم هو وخلفاؤه الأوائل ملوكًا مسلمين اسمًا على اتحاد من الزعماء التابعين والقبائل المتعربة، وحوّل التحالف مع فقهاء وادي النيل وعلماء الأنساب العرب السلطنة إسلامية فعلًا لا اسمًا فحسب. نمت سنار في عهد الفونج الأوائل مدينة تجارية مسوَّرة تصل النيل بإثيوبيا والبحر الأحمر. كل ما يُعرف عن عمارة نفسه تقريبًا مصدره أنساب الفونج اللاحقة وكتابات الرحالة، فحتى تواريخه تقريبية، لكن الدولة التي أسسها بقيت حتى الفتح المصري عام 1821.",
    },
    keywords: ["amara dunqas", "عمارة دنقس", "funj", "الفونج", "sennar", "سنار", "sudan", "السودان", "black sultanate", "السلطنة الزرقاء", "blue nile", "النيل الأزرق", "1504", "1504"],
  },
  {
    id: "person-mahmud-gawan", slug: "mahmud-gawan", civIds: ["civ-bahmani-sultanate"], role: "statesman", birthYear: 1411, deathYear: 1481, approx: true, status: "reviewed", sourceIds: ["src-sherwani-bahmani", "src-jackson-delhi"],
    names: { en: "Mahmud Gawan", ar: "محمود جوان", de: "Mahmud Gawan", fr: "Mahmud Gawan", es: "Mahmud Gawan", it: "Mahmud Gawan", zh: "马哈茂德·加万", hi: "महमूद गावां", pt: "Mahmud Gawan", ru: "Махмуд Гаван", bn: "মাহমুদ গাওয়ান", id: "Mahmud Gawan" },
    summary: {
      en: "The Persian merchant who became the Bahmani Sultanate's greatest minister. Khwaja Mahmud Gilani arrived in the Deccan as a horse trader around 1453, rose through the civil service, and as Malik al-Tujjar - chief minister - served three sultans for nearly twenty years. Gawan reorganized the kingdom into four large provinces, reformed revenue assessment and army pay, and extended Bahmani power to both the Konkan and Coromandel coasts, including the capture of Goa. A scholar who corresponded with the poet Jami and stocked his own library, he endowed the great madrasa of Bidar in 1453, whose tilework still survives. His rise fed the rivalry between Persian 'foreigners' and Deccani nobles, who forged a treasonous letter and persuaded the aging Sultan Muhammad III to execute him in 1481 - the old man reportedly cried over the order, and the sultanate never fully recovered, splintering into successor states within a decade of his death.",
      ar: "التاجر الفارسي الذي صار أعظم وزراء سلطنة البهمنية. وصل الخواجة محمود الجيلاني إلى الدكن تاجر خيل نحو 1453، وترقّى في الخدمة المدنية، وخدم بصفته «ملك التجار»، أي الوزير الأول، ثلاثة سلاطين نحو عشرين عامًا. أعاد جوان تنظيم المملكة في أربع أقاليم كبرى، وأصلح تقدير الإيرادات وأرزاق الجيش، ومدّ سلطان البهمنية إلى ساحلي كونكان وكوروماندل، ومن ذلك فتح غوا. كان عالمًا يراسل الشاعر جامي ويملأ مكتبته، وأوقف مدرسة بيدر الكبرى عام 1453 التي ما زالت زخارفها الخزفية باقية. غذّت نهضته المنافسة بين «الأجانب» الفرس ونبلاء الدكن، فزوّروا رسالة خيانة وأقنعوا السلطان محمد الثالث المسنّ بإعدامه عام 1481، وقيل إن الشيخ بكى على الأمر، ولم تتعاف السلطنة قط، إذ تفككت إلى دول خلفة في عقد من وفاته.",
    },
    keywords: ["mahmud gawan", "محمود جوان", "bahmani", "البهمنية", "bidar madrasa", "مدرسة بيدر", "deccan", "الدكن", "vizier", "الوزير", "1481", "1481", "goa", "غوا"],
  },
  {
    id: "person-sukaphaa", slug: "sukaphaa", civIds: ["civ-ahom-kingdom"], role: "ruler", birthYear: 1189, deathYear: 1268, approx: true, status: "reviewed", sourceIds: ["src-baruah-assam"],
    names: { en: "Sukaphaa", ar: "سوكافا", de: "Sukaphaa", fr: "Sukaphaa", es: "Sukaphaa", it: "Sukaphaa", zh: "苏卡法", hi: "सुकाफ़ा", pt: "Sukaphaa", ru: "Сукафа", bn: "সুকাফা", id: "Sukaphaa" },
    summary: {
      en: "The Tai prince who walked out of upper Burma and founded the six-hundred-year Ahom kingdom of Assam. Around 1215 Sukaphaa left the Shan state of Mong Mao with some nine thousand followers, three elephants and a royal umbrella, crossed the Patkai hills in 1227-28, and entered the Brahmaputra valley. Rather than simply raiding, he settled: he pacified or absorbed the local Barahi and Moran peoples, established his first capital at Charaideo in 1253, and organized his followers into the wet-rice growing, labor-sharing communities that became the paik system, the backbone of Ahom power. Crucially, he left the valley's older peoples and their cults in place, intermarrying and absorbing rather than displacing - a policy his dynasty kept for centuries. He died in 1268, revered as the progenitor of a line that would repel seventeen Mughal invasions, and Assam still marks his arrival day as Asom Divas.",
      ar: "أمير التاي الذي خرج من أعالي بورما وأسس مملكة أهوم الآسامية التي دامت ستمائة عام. نحو 1215 غادر سوكافا دولة الشان في مونغ ماو مع نحو تسعة آلاف تابع وثلاثة فيلة ومظلة ملكية، وعبر تلال باتكاي عام 1227-28، ودخل وادي براهمابوترا. وبدل أن يكتفي بالغزو، استقر: روّض شعبي الباراهي والموران المحليين أو استوعبهما، وأسس عاصمته الأولى في تشارايديو عام 1253، ونظّم أتباعه في مجتمعات زراعة الأرز بالماء وتقاسم العمل التي صارت نظام «بايك»، العمود الفقري للقوة الأهومية. والأهم أنه أبقى شعوب الوادي الأقدم ومعتقداتها في مكانها، متزاوجًا ومستوعبًا لا مطرِدًا، وهي سياسة تمسكت بها سلالته قرونًا. مات عام 1268 مبجَّلاً جدًّا مؤسسًا لسلالة صدّت سبع عشرة غزوة مغولية، وما زالت آسام تحيي يوم وصوله باسم «يوم آسام».",
    },
    keywords: ["sukaphaa", "سوكافا", "ahom", "أهوم", "assam", "آسام", "charaideo", "تشارايديو", "tai", "التاي", "patkai", "باتكاي", "1228", "1228", "asom divas", "يوم آسام"],
  },
  {
    id: "person-dae-joyeong", slug: "dae-joyeong", civIds: ["civ-balhae"], role: "ruler", birthYear: null, deathYear: 719, status: "reviewed", sourceIds: ["src-seth-korea", "src-lee-korea"],
    names: { en: "Dae Joyeong", ar: "داي جويونغ", de: "Dae Joyeong", fr: "Dae Joyeong", es: "Dae Joyeong", it: "Dae Joyeong", zh: "大祚荣", hi: "दा जोयोंग", pt: "Dae Joyeong", ru: "Дэ Джоён", bn: "দ্যে জোয়েং", id: "Dae Joyeong" },
    summary: {
      en: "The Goguryeo general who founded Balhae, the kingdom Koreans remember as the 'Northern State'. After Goguryeo fell to the Tang-Silla alliance in 668, Dae Joyeong - son of a Goguryeo commander - led a band of Goguryeo and Mohe refugees east, defeated a pursuing Tang army at the Tianmenling pass in 698, and proclaimed himself king, first calling his state Jin, then accepting the Tang title for Bohai. From his mountain capital at Dongmo he built a kingdom between Tang China, Silla, the Khitan and the Mohe tribes, and sent his son to the Tang court to regularize relations. Within a generation Balhae had become a settled, literate state on the Tang model, trading with both China and Japan. Dae died in 719; the kingdom he founded lasted two centuries, and both Koreas today claim him as a national founder.",
      ar: "جنرال غوغوريو الذي أسس بالهاي، المملكة التي يتذكرها الكوريون باسم «الدولة الشمالية». بعد سقوط غوغوريو أمام تحالف تانغ وشيلا عام 668، قاد داي جويونغ، ابن أحد قادة غوغوريو، عصابة من لاجئي غوغوريو والموهي شرقًا، وهزم جيش تانغ المتعقب عند ممر تيانمنلينغ عام 698، وأعلن نفسه ملكًا، سمّى دولته أولًا جين، ثم قبل لقب تانغ لبوهاي. من عاصمته الجبلية دونغمو بنى مملكة بين الصين التانغية وشيلا والخيتان وقبائل الموهي، وأرسل ابنه إلى بلاط تانغ لتسوية العلاقات. وخلال جيل واحد صارت بالهاي دولة مستقرة متعلمة على النموذج التانغي، تتاجر مع الصين واليابان. مات داي عام 719؛ ودامت المملكة التي أسسها قرنين، ويزعم الكوريتان اليوم أنه مؤسسهما الوطني.",
    },
    keywords: ["dae joyeong", "داي جويونغ", "balhae", "بالهاي", "bohai", "بوهاي", "goguryeo", "غوغوريو", "698", "698", "tianmenling", "تيانمنلينغ", "korea", "كوريا", "northern state", "الدولة الشمالية"],
  },
  {
    id: "person-baybars", slug: "baybars", civIds: ["civ-mamluk-sultanate"], role: "ruler", birthYear: 1223, deathYear: 1277, approx: true, status: "reviewed", sourceIds: ["src-irwin-mamluks"],
    names: { en: "Baybars", ar: "الظاهر بيبرس", de: "Baibars", fr: "Baybars", es: "Baybars", it: "Baybars", zh: "拜巴尔一世", hi: "बायबर्स", pt: "Baibars", ru: "Бейбарс", bn: "বাইবার্স", id: "Baybars" },
    summary: {
      en: "The Kipchak slave-soldier who became the real founder of the Mamluk Sultanate. Sold as a boy from the steppe, Baybars rose through the Bahri regiment, helped destroy the Crusader army at Mansurah in 1250, and won immortality at Ain Jalut in 1260, where he and Qutuz broke the Mongol advance - the first lasting defeat the Mongols had suffered. Sultan from 1260, ruling from Cairo, he rebuilt the army around his own mamluks, drove the Mongols back across the Euphrates, and ground down the Crusader states, taking Arsuf, Safed, Jaffa and Antioch. He brought the Abbasid caliph's refugee heir to Cairo to legitimize his rule, ran a postal service fast enough to move him between Cairo and Damascus in days, and campaigned almost every year of his seventeen-year reign. He died in Damascus in 1277, leaving the sultanate the strongest Islamic power of its century.",
      ar: "الجندي المملوك القبجاقي الذي صار المؤسس الحقيقي لدولة المماليك. بيع صبيًا من السهوب، وترقّى بيبرس في الفوج البحري، وساعد في سحق جيش الصليبيين في المنصورة عام 1250، ونال خلوده في عين جالوت 1260، حيث كسر هو وقطز زحف المغول، أول هزيمة دائمة يلحقها المغول بهم. سلطانًا منذ 1260 حاكمًا من القاهرة، أعاد بناء الجيش حول مماليكه، وردّ المغول إلى وراء الفرات، وطحن الدول الصليبية آخذًا أرسوف وصفد ويافا وأنطاكية. استقدم وريث الخليفة العباسي اللاجئ إلى القاهرة ليشرعن حكمه، وأدار بريدًا سريعًا ينقله بين القاهرة ودمشق في أيام، وغزا كل عام تقريبًا من أعوام حكمه السبعة عشر. مات في دمشق عام 1277 تاركًا السلطنة أقوى قوة إسلامية في قرنها.",
    },
    keywords: ["baybars", "بيبرس", "mamluks", "المماليك", "ain jalut", "عين جالوت", "qutuz", "قطز", "cairo", "القاهرة", "crusades", "الحملات الصليبية", "antioch", "أنطاكية", "mongols", "المغول"],
  },
  {
    id: "person-lachit-barpukan", slug: "lachit-barpukan", civIds: ["civ-ahom-kingdom"], role: "statesman", birthYear: 1622, deathYear: 1672, approx: true, status: "reviewed", sourceIds: ["src-baruah-assam"],
    names: { en: "Lachit Barphukan", ar: "لاتشيت بارفوكان", de: "Lachit Barphukan", fr: "Lachit Barphukan", es: "Lachit Barphukan", it: "Lachit Barphukan", zh: "拉奇特·巴尔富坎", hi: "लाचित बारफूकन", pt: "Lachit Barphukan", ru: "Лачит Барпхукан", bn: "লাচিত বরফুকন", id: "Lachit Barphukan" },
    summary: {
      en: "The Ahom general who stopped the Mughals at Saraighat. Son of the kingdom's chief minister, Lachit was made Barphukan - viceroy of Lower Assam and commander-in-chief - in 1667, as Aurangzeb's governor Mir Jumla's conquests had humbled the kingdom and the Mughals held Guwahati. Lachit retook the city in 1667, then organized the Brahmaputra's defense: earthen ramparts on both banks, hidden gun emplacements, and a river fleet drilled to fight in the current. When Ram Singh's great Mughal armada came downriver in March 1671, Lachit, sick in bed, had himself carried to his war-boat and led the counterattack that annihilated it - Mughal power never again crossed into the valley. He died a year later at about fifty. Modern Assam remembers him as its greatest hero; India's navy awards a medal in his name.",
      ar: "الجنرال الأهومي الذي أوقف المغول عند سارايغات. ابن كبير وزراء المملكة، عُيّن لاتشيت بارفوكان، نائبًا لملك أسام السفلى وقائدًا عامًا، عام 1667، بعد أن أذلّت فتوحات مير جملة والي أورنغزيب المملكة واستولى المغول على غواهاتي. استرد لاتشيت المدينة عام 1667، ثم نظّم دفاع براهمابوترا: سواتر ترابية على الضفتين، ومدافع مخفية، وأسطولًا نهريًا مدرّبًا على القتال في التيار. وحين نزل أسطول رام سينغ المغولي العظيم مجرى النهر في مارس 1671، حُمل لاتشيت المريض من فراشه إلى زورقه الحربي وقاد الهجوم المضاد الذي أباده، فلم تعبر قوة مغولية الوادي بعدها أبدًا. مات بعد عام في الخمسين تقريبًا. تتذكره آسام الحديثة أعظم أبطالها، ويمنح سلاح البحرية الهندي وسامًا باسمه.",
    },
    keywords: ["lachit", "لاتشيت", "barphukan", "بارفوكان", "saraighat", "سارايغات", "ahom", "أهوم", "guwahati", "غواهاتي", "mughal", "المغول", "aurangzeb", "أورنغزيب", "1671", "1671"],
  },
];
