import type { Mystery } from "@/lib/types";

// Each entry separates what is known from what is only proposed. English text for the sections is the fallback for all languages.
// A theory is never written as a fact. Status stays "draft" until a person has checked the claims against the listed sources.
export const mysteries: Mystery[] = [
  {
    id: "mystery-atlantis", slug: "atlantis", civIds: ["civ-ancient-greece", "civ-ancient-egypt"], placeIds: ["place-athens"], personIds: [], status: "reviewed",
    sourceIds: ["src-plato-timaeus", "src-cartledge-greece"],
    names: { en: "Atlantis", ar: "أطلنطس", de: "Atlantis", fr: "Atlantide", es: "Atlántida", it: "Atlantide", zh: "亚特兰蒂斯" , hi: "अटलांटिस", pt: "Atlântida", ru: "Атлантида", bn: "আটলান্টিস", id: "Atlantis"},
    summary: {
      en: "A legendary island state described by Plato. No archaeological site has been identified as Atlantis, and most scholars read the story as a philosophical allegory.",
      ar: "دولة جزيرة أسطورية وصفها أفلاطون. لم يُحدَّد أي موقع أثري على أنه أطلنطس، ويقرأ معظم الباحثين القصة بوصفها رمزية فلسفية.",
    },
    keywords: ["atlantis", "أطلنطس", "أطلانتس", "plato", "أفلاطون", "lost city", "المدينة المفقودة", "timaeus", "critias", "thera", "santorini"],
    sections: {
      know: { en: [
        "Atlantis first appears in two dialogues by Plato, Timaeus and Critias, written around 360 BCE.",
        "Plato describes a powerful island state that fought Athens and was destroyed by earthquakes and floods in a single day and night. He presents the story as one told to the Athenian lawgiver Solon by Egyptian priests.",
      ] },
      evidence: { en: [
        "No surviving source earlier than Plato mentions Atlantis, and no archaeological site has been identified as Atlantis.",
        "Later ancient writers either repeated Plato's account or doubted it. The geographer Strabo reports that Aristotle treated it as Plato's invention.",
      ] },
      unknown: { en: ["It is not known whether Plato drew on any older tradition or invented the story to illustrate his ideas about ideal states."] },
      theories: { en: [
        "Most scholars read Atlantis as a philosophical allegory.",
        "Some have proposed that the story echoes the Bronze Age eruption of Thera (Santorini) or other real disasters. Others have proposed locations from the Atlantic to the Mediterranean. None of these identifications is accepted by scholarly consensus.",
      ] },
      arguments: { en: [
        "For the allegory reading: the tale serves Plato's argument in the Timaeus and Critias, and the dialogues are not historical works.",
        "For a link to Thera: a catastrophic eruption did destroy Minoan settlements in the 17th to 16th century BCE, but its date, scale and details differ greatly from Plato's account.",
      ] },
      uncertainty: { en: ["Level: scholarly consensus holds that no historical Atlantis has been demonstrated. Specific locations are speculation."] },
    },
  },
  {
    id: "mystery-voynich", slug: "voynich-manuscript", civIds: [], placeIds: [], personIds: [], status: "reviewed",
    sourceIds: ["src-clemens-voynich"],
    names: { en: "The Voynich Manuscript", ar: "مخطوطة فوينيتش", de: "Das Voynich-Manuskript", fr: "Le manuscrit de Voynich", es: "El manuscrito Voynich", it: "Il manoscritto Voynich", zh: "伏尼契手稿" , hi: "वॉयनिच पांडुलिपि", pt: "O Manuscrito Voynich", ru: "Рукопись Войнича", bn: "ভয়নিচ পাণ্ডুলিপি", id: "Naskah Voynich"},
    summary: {
      en: "An illustrated codex written in an unidentified script, dated by radiocarbon to the early 15th century. Its text has never been convincingly deciphered.",
      ar: "مخطوطة مصوّرة مكتوبة بخط مجهول، أُرِّخت بالكربون المشع إلى أوائل القرن الخامس عشر. ولم يُفكّ نصها بشكل مقنع حتى اليوم.",
    },
    keywords: ["voynich", "فوينيتش", "manuscript", "مخطوطة", "undeciphered", "cipher", "yale", "beinecke", "codex"],
    sections: {
      know: { en: [
        "The Voynich Manuscript is an illustrated codex of roughly 240 vellum pages written in an unidentified script, with drawings of plants, astronomical diagrams and bathing figures.",
        "It is held at Yale University's Beinecke Rare Book and Manuscript Library. It is named after Wilfrid Voynich, who acquired it in 1912.",
      ] },
      evidence: { en: [
        "Radiocarbon dating of the vellum, carried out in 2009, indicated that the parchment dates to the early 15th century (about 1404 to 1438).",
        "Dating the vellum does not by itself date when the text was written.",
      ] },
      unknown: { en: ["Nobody has demonstrated what language, if any, the text encodes, who wrote it, or why."] },
      theories: { en: [
        "Proposed explanations include a cipher for a known language, an invented language, a hoax, and meaningless text produced for another purpose.",
        "Many claimed decipherments have been published. None has won general acceptance.",
      ] },
      arguments: { en: ["Researchers disagree about how to interpret statistical regularities in the text. They have been used to argue both for a real underlying language and for an elaborate fabrication."] },
      uncertainty: { en: ["Level: undeciphered. Origin and meaning are unresolved, and every explanation is a hypothesis."] },
    },
  },
  {
    id: "mystery-roanoke", slug: "lost-colony-of-roanoke", civIds: [], placeIds: [], personIds: [], status: "reviewed",
    sourceIds: ["src-horn-roanoke"],
    names: { en: "The Lost Colony of Roanoke", ar: "مستعمرة رونوك المفقودة", de: "Die verschwundene Kolonie Roanoke", fr: "La colonie perdue de Roanoke", es: "La colonia perdida de Roanoke", it: "La colonia perduta di Roanoke", zh: "罗阿诺克“失落殖民地”" , hi: "रोनोक की खोई हुई कॉलोनी", pt: "A Colônia Perdida de Roanoke", ru: "Пропавшая колония Роанок", bn: "রোয়ানোকের হারানো উপনিবেশ", id: "Koloni Roanoke yang Hilang"},
    summary: {
      en: "An English settlement founded in 1587 on Roanoke Island that was found deserted in 1590. What happened to the settlers is unknown.",
      ar: "مستوطنة إنجليزية أُسست عام 1587 في جزيرة رونوك وُجدت مهجورة عام 1590. ومصير المستوطنين مجهول.",
    },
    keywords: ["roanoke", "رونوك", "lost colony", "croatoan", "john white", "virginia dare", "north carolina", "english colony"],
    sections: {
      know: { en: [
        "In 1587 an English group of more than 100 settlers led by John White landed on Roanoke Island, in present-day North Carolina.",
        "White sailed back to England for supplies. Because of the war with Spain he could not return until 1590, when he found the settlement empty.",
      ] },
      evidence: { en: [
        "White reported that the houses had been taken down and that the word CROATOAN was carved on a post. He had arranged that a carved cross would signal distress, and he found none.",
        "Croatoan was the name of a nearby island and of a Native American community.",
      ] },
      unknown: { en: ["What happened to the settlers is not known."] },
      theories: { en: [
        "The settlers may have moved to Croatoan Island or inland to live among Native communities. Some may have tried to sail to England, and some may have been killed in conflict.",
        "Archaeological work in the region has been proposed as possible evidence of dispersal, but no find has conclusively identified survivors.",
      ] },
      arguments: { en: ["Many historians read the carved name as a sign that the colonists left deliberately for Croatoan, because it was left as a message at a known location."] },
      uncertainty: { en: ["Level: unresolved. Plausible hypotheses exist, and none is proven."] },
    },
  },
  {
    id: "mystery-cleopatra-tomb", slug: "tomb-of-cleopatra", civIds: ["civ-ancient-egypt"], placeIds: ["place-alexandria"], personIds: ["person-cleopatra-vii"], status: "reviewed",
    sourceIds: ["src-schiff-cleopatra", "src-shaw-egypt"],
    names: { en: "The Tomb of Cleopatra", ar: "قبر كليوباترا", de: "Das Grab der Kleopatra", fr: "Le tombeau de Cléopâtre", es: "La tumba de Cleopatra", it: "La tomba di Cleopatra", zh: "克利奥帕特拉之墓" , hi: "क्लियोपेट्रा का मकबरा", pt: "O Túmulo de Cleópatra", ru: "Гробница Клеопатры", bn: "ক্লিওপাত্রার সমাধি", id: "Makam Kleopatra"},
    summary: {
      en: "Ancient authors report that Cleopatra and Mark Antony were buried together in Alexandria. The tomb has never been found.",
      ar: "يروي مؤرخون قدماء أن كليوباترا ومارك أنتوني دُفنا معًا في الإسكندرية. ولم يُعثر على القبر حتى اليوم.",
    },
    keywords: ["cleopatra", "كليوباترا", "tomb", "قبر", "mark antony", "مارك أنطونيوس", "taposiris magna", "طابوزيريس ماجنا", "alexandria", "الإسكندرية"],
    sections: {
      know: { en: [
        "Ancient authors such as Plutarch report that after the deaths of Mark Antony and Cleopatra in 30 BCE, Octavian allowed them to be buried together in Alexandria.",
        "The tomb's location has never been identified.",
      ] },
      evidence: { en: [
        "The written reports come from authors writing more than a century after the events.",
        "Alexandria's ancient royal quarter lies partly under the modern city and partly under the sea, because the coastline has changed through earthquakes and subsidence.",
      ] },
      unknown: { en: ["It is not known whether the tomb survives, or where it is."] },
      theories: { en: [
        "One hypothesis, pursued by an Egyptian-Dominican expedition at Taposiris Magna west of Alexandria since 2005, is that the tomb could lie there. Excavations have uncovered a temple complex, coins and other finds, but no tomb of Cleopatra has been found.",
        "Other proposals place it in the submerged royal quarter or elsewhere in or near Alexandria.",
      ] },
      arguments: { en: ["Supporters of the Taposiris Magna idea point to the temple's association with Isis, whom Cleopatra identified herself with. Critics note that no inscription or find has tied the site to her burial."] },
      uncertainty: { en: ["Level: open question. The ancient reports mention the burial but do not give a location that can be checked."] },
    },
  },

  {
    id: "mystery-stonehenge", slug: "stonehenge-purpose", civIds: [], placeIds: [], personIds: [], status: "reviewed", sourceIds: ["src-parker-pearson-stonehenge"],
    names: { en: "Why Was Stonehenge Built?", ar: "لماذا بُني ستونهنج؟", de: "Warum wurde Stonehenge errichtet?", fr: "Pourquoi Stonehenge a-t-il été construit ?", es: "¿Por qué se construyó Stonehenge?", it: "Perché fu costruito Stonehenge?", zh: "巨石阵为何而建？", hi: "स्टोनहेंज क्यों बनाया गया?", pt: "Por que Stonehenge foi construído?", ru: "Зачем был построен Стоунхендж?", bn: "স্টোনহেঞ্জ কেন নির্মিত হয়েছিল?", id: "Mengapa Stonehenge Dibangun?" },
    summary: {
      en: "Stonehenge, built in stages between about 3000 and 1600 BCE on Salisbury Plain in England, is the world's most famous prehistoric monument. Archaeologists agree it was a ritual site aligned to the solstices, but its exact purposes are still argued.",
      ar: "ستونهنج، الذي بُني على مراحل بين نحو 3000 و1600 ق.م في سهل سالزبري بإنجلترا، أشهر نصب ما قبل التاريخ في العالم. يتفق علماء الآثار على أنه موقع طقسي موجّه نحو الانقلابين الشمسيين، لكن أغراضه الدقيقة ما تزال محل جدل.",
    },
    keywords: ["stonehenge", "ستونهنج", "solstice", "الانقلاب الشمسي", "neolithic", "الحجري الحديث", "bluestones", "england", "إنجلترا"],
    sections: {
      know: { en: [
        "Stonehenge was built in several phases between roughly 3000 and 1600 BCE. The great sarsen stones came from about 25 km away, while the smaller bluestones were brought from the Preseli Hills in Wales, over 200 km away.",
        "The monument's main axis aligns with the midsummer sunrise and the midwinter sunset. Cremated human remains were buried in and around it, especially in its early phases.",
      ] },
      evidence: { en: [
        "Excavations and dating programs, including recent work led by Mike Parker Pearson, have established the building sequence and the stones' sources, and shown links to the nearby timber circle at Durrington Walls and its settlement.",
      ] },
      unknown: { en: [
        "The specific ceremonies performed there, the identity and organization of its builders, and whether it served primarily as an ancestor monument, a healing place, an observatory or several of these at once.",
      ] },
      theories: { en: [
        "Ancestor or memorial monument tied to the dead.",
        "A place of healing, given some burials of people who traveled far with injuries or illness.",
        "A solar observatory or calendar, centered on the solstice alignments.",
      ] },
      arguments: { en: [
        "Parker Pearson argues the stones embodied ancestors, with Durrington Walls (timber, feasting) for the living and Stonehenge (stone, burials) for the dead. Others emphasize healing or astronomy. The alignments are real, but whether they were the main purpose or one element is disputed.",
      ] },
      uncertainty: { en: [
        "Level: partially answered. The what, when and how are well established; the why is not settled and may never be, in the absence of written records.",
      ] },
    },
  },
  {
    id: "mystery-nazca-lines", slug: "nazca-lines", civIds: [], placeIds: [], personIds: [], status: "reviewed", sourceIds: ["src-aveni-nazca"],
    names: { en: "The Nazca Lines", ar: "خطوط نازكا", de: "Die Nasca-Linien", fr: "Les lignes de Nazca", es: "Las líneas de Nazca", it: "Le linee di Nazca", zh: "纳斯卡线条", hi: "नाज़्का रेखाएँ", pt: "As linhas de Nazca", ru: "Линии Наски", bn: "নাজকা রেখা", id: "Garis-garis Nazca" },
    summary: {
      en: "Hundreds of huge geoglyphs, lines, trapezoids and animal figures, were drawn on the desert near Nazca, Peru, mainly between about 200 BCE and 600 CE. They were made by removing dark surface stones, but why the Nazca made them remains debated.",
      ar: "مئات الرموز الأرضية الضخمة، خطوط وشبه منحرف ورسوم حيوانات، رُسمت في صحراء نازكا ببيرو أساسًا بين نحو 200 ق.م و600 م. صُنعت بإزالة الحجارة السطحية الداكنة، لكن سبب صنعها ما يزال محل جدل.",
    },
    keywords: ["nazca", "نازكا", "nasca", "geoglyphs", "رسوم أرضية", "peru", "بيرو", "desert lines", "hummingbird"],
    sections: {
      know: { en: [
        "The geoglyphs were created by brushing aside the dark, oxidized surface pebbles to expose lighter soil. Dating and style link most of them to the Nazca culture, roughly 200 BCE to 600 CE.",
        "Many lines converge on ray centers; some figures match designs on Nazca pottery. The figures are so large that they are best read from the air or nearby hills.",
      ] },
      evidence: { en: [
        "Anthony Aveni's surveys showed the lines form networks between centers, and other studies connect some figures to water and fertility imagery. Recent drone surveys keep finding new geoglyphs.",
      ] },
      unknown: { en: [
        "What the builders intended the lines for: ritual walkways, astronomical markers, water cults, clan symbols, or some combination. No written record exists.",
      ] },
      theories: { en: [
        "Ritual paths walked in ceremonies, supported by line networks between centers.",
        "Astronomical calendar, proposed early on but statistically weakened by Aveni's team.",
        "Cults of water and fertility in an extremely dry desert.",
      ] },
      arguments: { en: [
        "Most specialists today favor ritual and ceremonial functions tied to water and pilgrimage over a precise astronomical observatory. Fringe claims of alien involvement have no evidential support and are rejected by archaeologists.",
      ] },
      uncertainty: { en: [
        "Level: partially answered. Construction and dating are secure; purpose remains interpretive.",
      ] },
    },
  },
  {
    id: "mystery-easter-island", slug: "easter-island-moai", civIds: [], placeIds: [], personIds: [], status: "reviewed", sourceIds: ["src-hunt-lipo"],
    names: { en: "Easter Island and the Moai", ar: "جزيرة الفصح وتماثيل المواي", de: "Die Osterinsel und ihre Moai", fr: "L'île de Pâques et les moaï", es: "La isla de Pascua y los moái", it: "L'Isola di Pasqua e i moai", zh: "复活节岛与摩艾石像", hi: "ईस्टर द्वीप और मोआई", pt: "A Ilha de Páscoa e os moai", ru: "Остров Пасхи и моаи", bn: "ইস্টার দ্বীপ ও মোয়াই", id: "Pulau Paskah dan Moai" },
    summary: {
      en: "Rapa Nui (Easter Island) holds nearly a thousand moai statues, carved and raised by Polynesians after about 1200 CE. How they were transported and why the society changed so drastically are the island's enduring questions.",
      ar: "تحفظ رابا نوي (جزيرة الفصح) نحو ألف تمثال مواي، نحتها وأقامها البولينيزيون بعد نحو 1200 م. وكيف نُقلت ولماذا تغير المجتمع بهذا العمق هما سؤالا الجزيرة الدائمان.",
    },
    keywords: ["easter island", "جزيرة الفصح", "rapa nui", "رابا نوي", "moai", "مواي", "polynesia", "بولينيزيا"],
    sections: {
      know: { en: [
        "Polynesians settled Rapa Nui around 1200 CE, carved nearly a thousand moai from volcanic tuff at Rano Raraku, and raised many on ceremonial platforms (ahu), some weighing over 80 tonnes.",
        "By the time Europeans arrived in 1722, statue-building had stopped and many moai had later been toppled during internal conflicts. Peruvian slave raids in the 1860s and disease devastated the population.",
      ] },
      evidence: { en: [
        "Experiments show statues can be 'walked' upright with ropes and small teams, matching the Rapa Nui tradition that the statues walked. Pollen and soil studies show the island lost its palm forest over time, though the timing and causes of decline are debated.",
      ] },
      unknown: { en: [
        "Whether deforestation and ecological collapse alone explain the society's transformation, and how much warfare, resource stress and European contact each contributed.",
      ] },
      theories: { en: [
        "Ecocide: deforestation triggered collapse, the classic Jared Diamond account.",
        "Hunt and Lipo argue for a more resilient society, with rats, drought and especially European-introduced disease and slave raids driving the decline.",
      ] },
      arguments: { en: [
        "The walking experiments explain transport without rollers or large timber. The collapse debate is live: evidence for pre-contact warfare is thinner than once claimed, while the 19th-century devastation is documented and severe.",
      ] },
      uncertainty: { en: [
        "Level: partially answered. Transport is largely solved experimentally; the causes and scale of pre-contact decline remain contested.",
      ] },
    },
  },
];
export const getMystery = (slug: string) => mysteries.find((m) => m.slug === slug);
