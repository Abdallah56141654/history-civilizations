import type { Civilization } from "@/lib/types";

// Seed data. Dates are approximate and conventionally cited. Every entry is `draft`:
// summaries are short orientation text; sources and review are added in the editorial workflow
// (research -> draft -> source verification -> human review -> publish).
const baseCivilizations: Civilization[] = [
  {
    id: "civ-ancient-egypt",
    slug: "ancient-egypt",
    region: "africa",
    startYear: -3100,
    endYear: -30,
    names: { en: "Ancient Egypt", ar: "مصر القديمة", de: "Das alte Ägypten", fr: "L'Égypte antique", es: "Antiguo Egipto", it: "Antico Egitto", zh: "古埃及" , hi: "प्राचीन मिस्र", pt: "Antigo Egito", ru: "Древний Египет", bn: "প্রাচীন মিশর", id: "Mesir Kuno"},
    summary: {
      en: "A civilization along the lower Nile that was unified under a single ruler around 3100 BCE and lasted about three millennia, known for its pharaohs, monumental tombs and temples, and hieroglyphic writing.",
      ar: "حضارة قامت على ضفاف النيل الأدنى وتوحدت تحت حاكم واحد نحو عام 3100 ق.م، واستمرت قرابة ثلاثة آلاف عام، وعُرفت بفراعنتها ومقابرها ومعابدها الضخمة وكتابتها الهيروغليفية.",
      de: "Eine Zivilisation am unteren Nil, die um 3100 v. Chr. unter einem Herrscher vereint wurde und etwa dreitausend Jahre bestand. Bekannt ist sie für Pharaonen, monumentale Gräber und Tempel sowie die Hieroglyphenschrift.",
      fr: "Une civilisation du bas Nil, unifiée sous un seul souverain vers 3100 av. J.-C. et qui dura près de trois millénaires, connue pour ses pharaons, ses tombeaux monumentaux, ses temples et son écriture hiéroglyphique.",
      es: "Una civilización del Bajo Nilo, unificada bajo un solo gobernante hacia 3100 a. C. y que duró casi tres milenios, conocida por sus faraones, sus tumbas monumentales, sus templos y su escritura jeroglífica.",
      it: "Una civiltà del Basso Nilo, unificata sotto un unico sovrano intorno al 3100 a.C. e durata quasi tre millenni, nota per i faraoni, le tombe monumentali, i templi e la scrittura geroglifica.",
      zh: "位于尼罗河下游的文明，约公元前3100年统一于单一统治者之下，延续近三千年，以法老、宏伟的陵墓与神庙以及象形文字著称。",
      hi: "नील नदी के निचले हिस्से की सभ्यता, जो लगभग 3100 ईसा पूर्व एक शासक के अधीन एकीकृत हुई और करीब तीन सहस्राब्दियों तक चली; फ़ैरो, भव्य क़ब्रों और मंदिरों तथा चित्रलिपि के लिए प्रसिद्ध।",
      pt: "Uma civilização do Baixo Nilo, unificada sob um único governante por volta de 3100 a.C. e que durou quase três milênios, conhecida pelos faraós, túmulos monumentais, templos e escrita hieroglífica.",
      ru: "Цивилизация в низовьях Нила, объединённая под властью одного правителя около 3100 г. до н. э. и просуществовавшая почти три тысячелетия; известна фараонами, монументальными гробницами, храмами и иероглифической письменностью.",
      bn: "নীল নদের নিম্ন অববাহিকার সভ্যতা, যা খ্রিষ্টপূর্ব ৩১০০ সালের দিকে এক শাসকের অধীনে একীভূত হয় এবং প্রায় তিন সহস্রাব্দ টিকে ছিল; ফারাও, বিশাল সমাধি ও মন্দির এবং চিত্রলিপির জন্য বিখ্যাত।",
      id: "Peradaban di hilir Sungai Nil yang bersatu di bawah satu penguasa sekitar 3100 SM dan bertahan hampir tiga milenium, dikenal karena para firaun, makam dan kuil monumental, serta tulisan hieroglif.",
    },
    keywords: ["egypt", "مصر", "ägypten", "égypte", "egipto", "egitto", "埃及", "pharaoh", "pharaohs", "فرعون", "الفراعنة", "فراعنة", "pyramids", "الاهرامات", "الأهرامات", "nile", "النيل", "hieroglyphs", "هيروغليفية", "kemet", "cleopatra", "كليوباترا"],
    status: "reviewed",
    sourceIds: ["src-shaw-egypt", "src-wilkinson-egypt"],
  },
  {
    id: "civ-mesopotamia",
    slug: "mesopotamia",
    region: "middleEast",
    startYear: -3500,
    endYear: -539,
    names: { en: "Mesopotamia", ar: "بلاد الرافدين", de: "Mesopotamien", fr: "Mésopotamie", es: "Mesopotamia", it: "Mesopotamia", zh: "美索不达米亚" , hi: "मेसोपोटामिया", pt: "Mesopotâmia", ru: "Месопотамия", bn: "মেসোপটেমিয়া", id: "Mesopotamia"},
    summary: {
      en: "The land between the Tigris and Euphrates, home to Sumer, Akkad, Babylon and Assyria, where early cities, cuneiform writing and some of the oldest known law codes developed.",
      ar: "الأرض الواقعة بين نهري دجلة والفرات، موطن سومر وأكاد وبابل وآشور، حيث نشأت المدن الأولى والكتابة المسمارية وبعض أقدم القوانين المعروفة.",
      de: "Das Land zwischen Euphrat und Tigris, Heimat von Sumer, Akkad, Babylon und Assyrien, in dem frühe Städte, die Keilschrift und einige der ältesten bekannten Gesetzessammlungen entstanden.",
      fr: "La terre entre le Tigre et l'Euphrate, patrie de Sumer, d'Akkad, de Babylone et d'Assyrie, où se développèrent les premières villes, l'écriture cunéiforme et certains des plus anciens codes de lois connus.",
      es: "La tierra entre el Tigris y el Éufrates, hogar de Sumer, Acad, Babilonia y Asiria, donde surgieron las primeras ciudades, la escritura cuneiforme y algunos de los códigos legales más antiguos conocidos.",
      it: "La terra tra il Tigri e l'Eufrate, patria di Sumer, Accad, Babilonia e Assiria, dove nacquero le prime città, la scrittura cuneiforme e alcuni dei più antichi codici di leggi conosciuti.",
      zh: "底格里斯河与幼发拉底河之间的土地，苏美尔、阿卡德、巴比伦和亚述的故乡，早期城市、楔形文字以及一些已知最古老的法典在此诞生。",
      hi: "टाइग्रिस और यूफ़्रेटीस के बीच की भूमि, सुमेर, अक्कद, बेबीलोन और असीरिया की जन्मभूमि, जहाँ आरंभिक नगर, कीलाक्षर लिपि और कुछ सबसे प्राचीन ज्ञात विधि-संहिताएँ विकसित हुईं।",
      pt: "A terra entre o Tigre e o Eufrates, lar da Suméria, Acad, Babilônia e Assíria, onde surgiram as primeiras cidades, a escrita cuneiforme e alguns dos mais antigos códigos de leis conhecidos.",
      ru: "Земля между Тигром и Евфратом, родина Шумера, Аккада, Вавилона и Ассирии, где возникли первые города, клинопись и одни из древнейших известных сводов законов.",
      bn: "টাইগ্রিস ও ইউফ্রেটিসের মধ্যবর্তী ভূমি, সুমের, আক্কাদ, ব্যাবিলন ও অ্যাসিরিয়ার জন্মভূমি, যেখানে আদি নগর, কিউনিফর্ম লিপি এবং কিছু প্রাচীনতম জ্ঞাত আইনসংহিতা গড়ে ওঠে।",
      id: "Tanah antara Tigris dan Efrat, rumah bagi Sumeria, Akkadia, Babel, dan Asyur, tempat kota-kota awal, tulisan paku, dan beberapa kitab hukum tertua yang dikenal berkembang.",
    },
    keywords: ["sumer", "سومر", "akkad", "أكد", "babylon", "بابل", "assyria", "آشور", "iraq", "العراق", "mesopotamie", "mesopotamien", "cuneiform", "المسمارية", "tigris", "euphrates", "دجلة", "الفرات", "mesopotamia"],
    status: "reviewed",
    sourceIds: ["src-kuhrt-ane", "src-roth-laws"],
  },
  {
    id: "civ-ancient-greece",
    slug: "ancient-greece",
    region: "europe",
    startYear: -800,
    endYear: -146,
    names: { en: "Ancient Greece", ar: "اليونان القديمة", de: "Das antike Griechenland", fr: "La Grèce antique", es: "Antigua Grecia", it: "Antica Grecia", zh: "古希腊" , hi: "प्राचीन यूनान", pt: "Grécia Antiga", ru: "Древняя Греция", bn: "প্রাচীন গ্রিস", id: "Yunani Kuno"},
    summary: {
      en: "A network of independent city-states, including Athens and Sparta, that shaped Western philosophy, drama, mathematics and political thought before coming under Roman control in the 2nd century BCE.",
      ar: "شبكة من دول المدن المستقلة، منها أثينا وإسبرطة، أسهمت في تشكيل الفلسفة والدراما والرياضيات والفكر السياسي في الغرب، قبل أن تخضع للسيطرة الرومانية في القرن الثاني قبل الميلاد.",
      de: "Ein Netz unabhängiger Stadtstaaten, darunter Athen und Sparta, das die westliche Philosophie, das Drama, die Mathematik und das politische Denken prägte, bevor es im 2. Jahrhundert v. Chr. unter römische Herrschaft kam.",
      fr: "Un réseau de cités-États indépendantes, dont Athènes et Sparte, qui façonna la philosophie, le théâtre, les mathématiques et la pensée politique occidentales avant de passer sous domination romaine au IIe siècle av. J.-C.",
      es: "Una red de ciudades-estado independientes, entre ellas Atenas y Esparta, que moldearon la filosofía, el teatro, las matemáticas y el pensamiento político occidentales antes de caer bajo dominio romano en el siglo II a. C.",
      it: "Una rete di città-stato indipendenti, tra cui Atene e Sparta, che plasmò la filosofia, il teatro, la matematica e il pensiero politico occidentali prima di passare sotto il dominio romano nel II secolo a.C.",
      zh: "由雅典、斯巴达等独立城邦组成的网络，塑造了西方的哲学、戏剧、数学和政治思想，直至公元前2世纪被罗马吞并。",
      hi: "एथेंस और स्पार्टा सहित स्वतंत्र नगर-राज्यों का जाल, जिसने पश्चिमी दर्शन, नाटक, गणित और राजनीतिक चिंतन को आकार दिया, इससे पहले कि वह ईसा पूर्व दूसरी शताब्दी में रोम के अधीन आ गया।",
      pt: "Uma rede de cidades-estado independentes, incluindo Atenas e Esparta, que moldou a filosofia, o teatro, a matemática e o pensamento político ocidentais antes de cair sob domínio romano no século II a.C.",
      ru: "Сеть независимых городов-государств, включая Афины и Спарту, сформировавшая западную философию, драму, математику и политическую мысль, прежде чем во II в. до н. э. подпала под власть Рима.",
      bn: "এথেন্স ও স্পার্টাসহ স্বাধীন নগর-রাষ্ট্রের জাল, যা পশ্চিমা দর্শন, নাটক, গণিত ও রাজনৈতিক চিন্তাকে গড়ে তুলেছিল, খ্রিষ্টপূর্ব দ্বিতীয় শতকে রোমের অধীনে আসার আগে।",
      id: "Jaringan kota-negara merdeka, termasuk Athena dan Sparta, yang membentuk filsafat, drama, matematika, dan pemikiran politik Barat sebelum jatuh ke bawah kekuasaan Romawi pada abad ke-2 SM.",
    },
    keywords: ["greece", "اليونان", "إغريق", "الاغريق", "griechenland", "grèce", "grecia", "希腊", "athens", "أثينا", "sparta", "إسبرطة", "hellenic", "hellenistic", "plato", "أفلاطون", "socrates", "سقراط", "aristotle", "أرسطو"],
    status: "reviewed",
    sourceIds: ["src-cartledge-greece"],
  },
  {
    id: "civ-roman-empire",
    slug: "roman-empire",
    region: "europe",
    startYear: -27,
    endYear: 476,
    names: { en: "Roman Empire", ar: "الإمبراطورية الرومانية", de: "Römisches Reich", fr: "Empire romain", es: "Imperio romano", it: "Impero romano", zh: "罗马帝国" , hi: "रोमन साम्राज्य", pt: "Império Romano", ru: "Римская империя", bn: "রোমান সাম্রাজ্য", id: "Kekaisaran Romawi"},
    summary: {
      en: "A Mediterranean empire that grew from the city of Rome. The imperial period began in 27 BCE under Augustus; the Western Empire ended in 476 CE, while the Eastern half continued as the Byzantine Empire.",
      ar: "إمبراطورية متوسطية نمت انطلاقًا من مدينة روما. بدأ العهد الإمبراطوري عام 27 ق.م في عهد أغسطس، وانتهت الإمبراطورية الغربية عام 476 م، بينما استمر شطرها الشرقي بوصفه الإمبراطورية البيزنطية.",
      de: "Ein Mittelmeerreich, das von der Stadt Rom ausging. Die Kaiserzeit begann 27 v. Chr. unter Augustus; das Westreich endete 476 n. Chr., während die östliche Hälfte als Byzantinisches Reich fortbestand.",
      fr: "Un empire méditerranéen né de la ville de Rome. La période impériale commence en 27 av. J.-C. sous Auguste ; l'Empire d'Occident s'achève en 476, tandis que la moitié orientale survit comme Empire byzantin.",
      es: "Un imperio mediterráneo surgido de la ciudad de Roma. El periodo imperial comenzó en 27 a. C. bajo Augusto; el Imperio de Occidente terminó en 476, mientras la mitad oriental continuó como Imperio bizantino.",
      it: "Un impero mediterraneo nato dalla città di Roma. L'età imperiale iniziò nel 27 a.C. sotto Augusto; l'Impero d'Occidente terminò nel 476, mentre la metà orientale proseguì come Impero bizantino.",
      zh: "发源于罗马城的地中海帝国。帝国时期始于公元前27年奥古斯都统治之下；西罗马帝国于公元476年灭亡，东半部则以拜占庭帝国的形式延续。",
      hi: "रोम नगर से उभरा भूमध्यसागरीय साम्राज्य। साम्राज्यकाल 27 ईसा पूर्व में ऑगस्टस के अधीन शुरू हुआ; पश्चिमी साम्राज्य 476 में समाप्त हुआ, जबकि पूर्वी आधा बाइज़ेंटाइन साम्राज्य के रूप में चलता रहा।",
      pt: "Um império mediterrâneo nascido da cidade de Roma. O período imperial começou em 27 a.C. sob Augusto; o Império do Ocidente terminou em 476, enquanto a metade oriental continuou como Império Bizantino.",
      ru: "Средиземноморская империя, выросшая из города Рима. Имперский период начался в 27 г. до н. э. при Августе; Западная империя пала в 476 г., а восточная половина продолжилась как Византия.",
      bn: "রোম নগর থেকে গড়ে ওঠা ভূমধ্যসাগরীয় সাম্রাজ্য। সাম্রাজ্যিক যুগ খ্রিষ্টপূর্ব ২৭ সালে অগাস্টাসের অধীনে শুরু হয়; পশ্চিমা সাম্রাজ্য ৪৭৬ সালে শেষ হয়, আর পূর্বাঞ্চল বাইজেন্টাইন সাম্রাজ্য হিসেবে টিকে থাকে।",
      id: "Kekaisaran Mediterania yang tumbuh dari kota Roma. Masa kekaisaran dimulai pada 27 SM di bawah Augustus; Kekaisaran Barat berakhir pada 476 M, sementara bagian timur berlanjut sebagai Kekaisaran Bizantium.",
    },
    keywords: ["rome", "روما", "rom", "roma", "罗马", "romans", "الرومان", "caesar", "قيصر", "augustus", "أغسطس", "byzantine", "بيزنطة", "latin", "italy"],
    status: "reviewed",
    sourceIds: ["src-beard-spqr"],
  },
  {
    id: "civ-persian-empire",
    slug: "persian-empire",
    region: "middleEast",
    startYear: -550,
    endYear: -330,
    names: { en: "Persian Empire (Achaemenid)", ar: "الإمبراطورية الفارسية (الأخمينية)", de: "Persisches Reich (Achämeniden)", fr: "Empire perse (Achéménides)", es: "Imperio persa (Aqueménida)", it: "Impero persiano (Achemenide)", zh: "波斯帝国（阿契美尼德）" , hi: "फ़ारसी साम्राज्य (हख़ामनी)", pt: "Império Persa (Aquemênida)", ru: "Персидская империя (Ахемениды)", bn: "পারস্য সাম্রাজ্য (হাখামানেশি)", id: "Kekaisaran Persia (Akemeniyah)"},
    summary: {
      en: "The Achaemenid Empire, founded by Cyrus the Great around 550 BCE, stretched from Anatolia and Egypt to the Indus valley until its conquest by Alexander the Great in the 330s BCE.",
      ar: "الإمبراطورية الأخمينية التي أسسها قورش الكبير نحو عام 550 ق.م، وامتدت من الأناضول ومصر إلى وادي السند حتى فتحها الإسكندر الأكبر في ثلاثينيات القرن الرابع قبل الميلاد.",
      de: "Das Reich der Achämeniden, um 550 v. Chr. von Kyros dem Großen gegründet, reichte von Anatolien und Ägypten bis zum Indus-Tal, bis Alexander der Große es in den 330er-Jahren v. Chr. eroberte.",
      fr: "L'Empire achéménide, fondé par Cyrus le Grand vers 550 av. J.-C., s'étendait de l'Anatolie et de l'Égypte à la vallée de l'Indus jusqu'à sa conquête par Alexandre le Grand dans les années 330 av. J.-C.",
      es: "El Imperio aqueménida, fundado por Ciro el Grande hacia 550 a. C., se extendía desde Anatolia y Egipto hasta el valle del Indo hasta su conquista por Alejandro Magno en la década de 330 a. C.",
      it: "L'Impero achemenide, fondato da Ciro il Grande intorno al 550 a.C., si estendeva dall'Anatolia e dall'Egitto alla valle dell'Indo fino alla conquista di Alessandro Magno negli anni 330 a.C.",
      zh: "居鲁士大帝约于公元前550年建立的阿契美尼德帝国，疆域从安纳托利亚和埃及延伸到印度河流域，直至公元前330年代被亚历山大大帝征服。",
      hi: "साइरस महान द्वारा लगभग 550 ईसा पूर्व स्थापित अचमेनिद साम्राज्य, अनातोलिया और मिस्र से सिंधु घाटी तक फैला था, जब तक 330 के दशक ईसा पूर्व में सिकंदर महान ने उसे नहीं जीता।",
      pt: "O Império Aquemênida, fundado por Ciro, o Grande, por volta de 550 a.C., estendia-se da Anatólia e do Egito ao vale do Indo até ser conquistado por Alexandre, o Grande, na década de 330 a.C.",
      ru: "Империя Ахеменидов, основанная Киром Великим около 550 г. до н. э., простиралась от Анатолии и Египта до долины Инда, пока в 330-х гг. до н. э. её не завоевал Александр Македонский.",
      bn: "মহান সাইরাসের দ্বারা আনুমানিক ৫৫০ খ্রিষ্টপূর্বে প্রতিষ্ঠিত অ্যাকিমেনিড সাম্রাজ্য আনাতোলিয়া ও মিসর থেকে সিন্ধু উপত্যকা পর্যন্ত বিস্তৃত ছিল, যতদিন না ৩৩০-এর দশকে আলেকজান্ডার দ্য গ্রেট তা জয় করেন।",
      id: "Kekaisaran Akhemeniyah, didirikan Koresh Agung sekitar 550 SM, membentang dari Anatolia dan Mesir hingga lembah Indus sampai ditaklukkan Aleksander Agung pada 330-an SM.",
    },
    keywords: ["persia", "فارس", "persien", "perse", "persia", "波斯", "iran", "إيران", "achaemenid", "الأخمينية", "cyrus", "قورش", "darius", "داريوس", "persepolis", "برسيبوليس"],
    status: "reviewed",
    sourceIds: ["src-briant-persia", "src-kuhrt-ane"],
  },
  {
    id: "civ-maya",
    slug: "maya",
    region: "americas",
    startYear: -2000,
    endYear: 1697,
    names: { en: "Maya Civilization", ar: "حضارة المايا", de: "Maya-Zivilisation", fr: "Civilisation maya", es: "Civilización maya", it: "Civiltà maya", zh: "玛雅文明" , hi: "माया सभ्यता", pt: "Civilização maia", ru: "Цивилизация майя", bn: "মায়া সভ্যতা", id: "Peradaban Maya"},
    summary: {
      en: "A Mesoamerican civilization of city-states in present-day Mexico, Guatemala, Belize and Honduras, known for hieroglyphic writing, a sophisticated calendar and astronomy. Its period spans from early villages to the last independent Maya city in 1697 CE.",
      ar: "حضارة من أمريكا الوسطى قامت على دول المدن في المكسيك وغواتيمالا وبليز وهندوراس الحالية، وعُرفت بالكتابة الهيروغليفية وتقويم متقدم وعلم الفلك. وتمتد فترتها من القرى الأولى إلى سقوط آخر مدينة مايا مستقلة عام 1697 م.",
      de: "Eine mesoamerikanische Zivilisation von Stadtstaaten im heutigen Mexiko, Guatemala, Belize und Honduras, bekannt für Hieroglyphenschrift, einen ausgefeilten Kalender und Astronomie. Ihr Zeitraum reicht von frühen Dörfern bis zur letzten unabhängigen Maya-Stadt 1697 n. Chr.",
      fr: "Une civilisation mésoaméricaine de cités-États dans l'actuel Mexique, Guatemala, Belize et Honduras, connue pour son écriture hiéroglyphique, son calendrier élaboré et son astronomie. Sa période va des premiers villages à la dernière cité maya indépendante en 1697.",
      es: "Una civilización mesoamericana de ciudades-estado en el actual México, Guatemala, Belice y Honduras, conocida por su escritura jeroglífica, su refinado calendario y su astronomía. Su periodo va de las primeras aldeas a la última ciudad maya independiente en 1697.",
      it: "Una civiltà mesoamericana di città-stato nell'attuale Messico, Guatemala, Belize e Honduras, nota per la scrittura geroglifica, un calendario sofisticato e l'astronomia. Il suo arco va dai primi villaggi all'ultima città maya indipendente nel 1697.",
      zh: "分布于今墨西哥、危地马拉、伯利兹和洪都拉斯的城邦式中美洲文明，以象形文字、精密历法和天文学著称。其历史从早期村落一直延续到1697年最后一座独立的玛雅城邦。",
      hi: "वर्तमान मेक्सिको, ग्वाटेमाला, बेलीज़ और होंडुरास में नगर-राज्यों की मेसोअमेरिकी सभ्यता, जो चित्रलिपि, परिष्कृत पंचांग और खगोल-विज्ञान के लिए प्रसिद्ध है। इसका काल आरंभिक गाँवों से 1697 में अंतिम स्वतंत्र माया नगर तक फैला है।",
      pt: "Uma civilização mesoamericana de cidades-estado no atual México, Guatemala, Belize e Honduras, conhecida pela escrita hieroglífica, um calendário sofisticado e a astronomia. Seu período vai das primeiras aldeias à última cidade maia independente, em 1697.",
      ru: "Мезоамериканская цивилизация городов-государств на территории современных Мексики, Гватемалы, Белиза и Гондураса, известная иероглифической письменностью, сложным календарём и астрономией. Её история идёт от первых деревень до последнего независимого города майя в 1697 г.",
      bn: "বর্তমান মেক্সিকো, গুয়াতেমালা, বেলিজ ও হন্ডুরাসে নগর-রাষ্ট্রভিত্তিক মেসোআমেরিকান সভ্যতা, চিত্রলিপি, উন্নত পঞ্জিকা ও জ্যোতির্বিজ্ঞানের জন্য বিখ্যাত। এর কাল প্রথম গ্রাম থেকে ১৬৯৭ সালের শেষ স্বাধীন মায়া নগর পর্যন্ত বিস্তৃত।",
      id: "Peradaban Mesoamerika berbasis kota-negara di wilayah Meksiko, Guatemala, Belize, dan Honduras saat ini, dikenal karena tulisan hieroglif, kalender yang canggih, dan astronomi. Rentang waktunya dari desa-desa awal hingga kota Maya independen terakhir pada 1697.",
    },
    keywords: ["maya", "المايا", "mayas", "玛雅", "mesoamerica", "tikal", "تيكال", "chichen itza", "yucatan", "guatemala", "mexico"],
    status: "reviewed",
    sourceIds: ["src-coe-maya", "src-coe-code"],
  },
];

import { extraCivilizations } from "./civilizations-extra.ts";
import { moreCivilizations } from "./civilizations-more.ts";
import { wave3Civilizations } from "./civilizations-wave3.ts";
import { wave4Civilizations } from "./civilizations-wave4.ts";
import { wave5Civilizations } from "./civilizations-wave5.ts";
import { wave6Civilizations } from "./civilizations-wave6.ts";
import { wave7Civilizations } from "./civilizations-wave7.ts";
import { wave8Civilizations } from "./civilizations-wave8.ts";
import { wave9Civilizations } from "./civilizations-wave9.ts";
import { wave10Civilizations } from "./civilizations-wave10.ts";
import { wave11Civilizations } from "./civilizations-wave11.ts";
// Normalise: records without sources get an empty list so every page can rely on `sourceIds` being an array.
export const civilizations: Civilization[] = [...baseCivilizations, ...extraCivilizations, ...moreCivilizations, ...wave3Civilizations, ...wave4Civilizations, ...wave5Civilizations, ...wave6Civilizations, ...wave7Civilizations, ...wave8Civilizations, ...wave9Civilizations, ...wave10Civilizations, ...wave11Civilizations].map((c) => ({ ...c, sourceIds: c.sourceIds ?? [] }));

export const regionKeys = ["africa", "middleEast", "europe", "asia", "americas"] as const;

export function getCivilization(slug: string) {
  return civilizations.find((c) => c.slug === slug);
}
