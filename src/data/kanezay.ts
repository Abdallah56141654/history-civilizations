export const KAN_EZAY_CHANNEL = "https://www.youtube.com/@KanEzayAr";
export const KAN_EZAY_SUBSCRIBE = "https://www.youtube.com/@KanEzayAr?sub_confirmation=1";

export type KanEzaySource = { title: string; url: string };

export type KanEzayEpisode = {
  n: number;
  title: string;
  topicEn: string;
  topicAr: string;
  url?: string;
  summaryAr: string;
  summaryEn: string;
  sources: KanEzaySource[];
  chapters?: [string, string][];
};

export const kanEzayEpisodes: KanEzayEpisode[] = [
  {
    n: 1, title: "كان ازاي بينام؟", topicEn: "Sleep", topicAr: "النوم", url: "https://youtu.be/wwMCJ9I_uEE",
    summaryAr: "النوم عند الإنسان القديم مكانش زي النهارده: مفيش سراير ولا ساعات منبهة. الحلقة بتحكي ازاي كان بيختار مكان آمن للنوم، وازاي النار والجماعة كانوا بيحموه في الليل، وازاي نومه كان مرتبط بشروق الشمس وغروبها.",
    summaryEn: "Sleep for early humans looked nothing like today: no beds, no alarm clocks. The episode covers how a safe sleeping spot was chosen, how fire and the group kept sleepers safe at night, and how sleep followed sunrise and sunset.",
    sources: [
      { title: "أقدم فرش نوم معروف: كهف الحدود، جنوب أفريقيا - Wadley et al., Science 2020", url: "https://www.science.org/doi/10.1126/science.abc7239" },
      { title: "At Day's Close: Night in Times Past - A. Roger Ekirch (كتاب)", url: "https://wwnorton.com/books/9780393329018" },
      { title: "أسطورة النوم ثماني ساعات متواصلة - BBC News 2012", url: "https://www.bbc.com/news/magazine-16964783" },
    ],
  },
  {
    n: 2, title: "كان ازاي بياكل؟", topicEn: "Food", topicAr: "الأكل", url: "https://youtu.be/RwlI-mO0I4A",
    summaryAr: "من القطف والصيد لأول طبخة على النار. الحلقة بتتتبع أكل الإنسان القديم: إيه اللي كان بياكله، وازاي الطبخ غيّر جسمه ودماغه، وازاي مشاركة الأكل كانت أول مائدة اجتماعية في التاريخ.",
    summaryEn: "From gathering and hunting to the first cooked meal. The episode follows what early humans ate, how cooking changed their bodies and brains, and how sharing food became history's first social table.",
    sources: [
      { title: "أقدم جذور مطبوخة: كهف الحدود، جنوب أفريقيا - Wadley et al., Science 2020", url: "https://www.science.org/doi/10.1126/science.aaz5926" },
      { title: "صيد التحمل عند صيادي العصر الحجري - Liebenberg, Current Anthropology 2006", url: "https://www.journals.uchicago.edu/doi/10.1086/508695" },
      { title: "أول عيش معروف: شبيقا 1 في الأردن - Arranz-Otaegui et al., PNAS 2018", url: "https://www.pnas.org/doi/10.1073/pnas.1801071115" },
      { title: "Catching Fire: How Cooking Made Us Human - Richard Wrangham (كتاب)", url: "https://www.basicbooks.com/titles/richard-wrangham/catching-fire/9780465020416/" },
    ],
  },
  {
    n: 3, title: "كان ازاي بيتكلم؟", topicEn: "Language", topicAr: "اللغة", url: "https://youtu.be/bXyOqGOmlZQ",
    summaryAr: "مفيش حد يعرف بالظبط امتى الإنسان اتكلم أول مرة، لكن العلم ليه تخمينات قوية. الحلقة بتشرح ازاي اللغة ممكن تكون بدأت، وليه كانت أخطر اختراع في تاريخنا: أول مرة فكرة تنتقل من دماغ لدماغ.",
    summaryEn: "Nobody knows exactly when humans first spoke, but science has strong clues. The episode explains how language may have started and why it was our most powerful invention: the first time an idea moved from one mind to another.",
    sources: [
      { title: "جين FOXP2 والكلام - Enard et al., Nature 2002", url: "https://www.nature.com/articles/nature01025" },
      { title: "عظمة اللامي عند النياندرتال، كهف كبارة - Arensburg et al., Nature 1989", url: "https://www.nature.com/articles/338758a0" },
      { title: "لغة النياندرتال - Dediu and Levinson, Max Planck Institute 2018", url: "https://www.mpi.nl/publications/item2521815/neanderthal-language-revisited-not-only-us" },
      { title: "Grooming, Gossip, and the Evolution of Language - Robin Dunbar (كتاب)", url: "https://www.hup.harvard.edu/books/9780674363366" },
    ],
  },
  {
    n: 4, title: "كان ازاي بيلبس؟", topicEn: "Clothing", topicAr: "الملبس", url: "https://youtu.be/kvAu0-3FgFA",
    summaryAr: "من جلود الحيوانات لأول إبرة وخيط. الحلقة بتحكي ليه لبس الإنسان أصلا، وازاي الهدوم ساعدته يعيش في البرد ويسافر لأماكن جديدة، وازاي اللبس بقى شكل واسايل زينة وهوية مش بس دفا.",
    summaryEn: "From animal hides to the first needle and thread. The episode tells why humans dressed at all, how clothing let them survive the cold and reach new lands, and how dress became decoration and identity, not just warmth.",
    sources: [
      { title: "قمل الجسم وتاريخ اللبس - Toups et al., Molecular Biology and Evolution 2011", url: "https://academic.oup.com/mbe/article/28/1/29/984822" },
      { title: "أقدم خيط معروف، كهف أوبري دو مارا في فرنسا - Hardy et al., Scientific Reports 2020", url: "https://www.nature.com/articles/s41598-020-61839-w" },
      { title: "إبرة عظمية بعين من كهف دينيسوفا في سيبيريا - Archaeology Magazine 2016", url: "https://archaeology.org/news/2016/08/23/160823-denisova-cave-needle/" },
      { title: "ملابس أوتزي - متحف جنوب تيرول للآثار", url: "https://www.iceman.it/en/oetzi/clothing" },
      { title: "أقدم حذاء جلدي كامل، كهف أريني-1 في أرمينيا - Pinhasi et al., PLOS ONE 2010", url: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0010984" },
      { title: "خرز الصدف في العصر الحجري الأوسط - Vanhaeren et al., Science 2006", url: "https://www.science.org/doi/10.1126/science.1128139" },
    ],
  },
  {
    n: 5, title: "كان ازاي بيرسم على حيطة الكهف؟", topicEn: "Cave art", topicAr: "رسم الكهوف", url: "https://youtu.be/MI63OZCTHtM",
    summaryAr: "في عمايق الكهوف، من أكتر من 30 ألف سنة، ناس رسمت حيوانات وأيادي بالألوان. الحلقة بتنزل للكهف: إيه اللي رسمه، وإزاي رسمه في الضلمة، وليه ممكن يكون رسم أصلا.",
    summaryEn: "Deep inside caves, more than 30,000 years ago, people painted animals and hands. The episode goes underground: what they painted, how they worked in the dark, and why they may have painted at all.",
    sources: [
      { title: "فن الكهوف في سولاويسي، إندونيسيا - Aubert et al., Nature 2019", url: "https://www.nature.com/articles/s41586-019-1806-y" },
      { title: "أقدم فن كهوف معروف في سولاويسي - Brumm et al., Science Advances 2021", url: "https://www.science.org/doi/full/10.1126/sciadv.abd4648" },
      { title: "فينوس هوليفالس من العاج - Conard, Nature 2009", url: "https://www.nature.com/articles/nature07995" },
      { title: "مزامير من عظم الطيور - Conard et al., Nature 2009", url: "https://www.nature.com/articles/nature08169" },
    ],
  },
  {
    n: 6, title: "كان ازاي بيداوي نفسه؟", topicEn: "Medicine", topicAr: "الطب", url: "https://youtu.be/6kaAiFhGoms",
    summaryAr: "قبل الدكاترة والصيدليات كان في ناس بتعالج الناس بالنباتات والخبرة وحتى بعمليات في الجمجمة. الحلقة بتشرح أول خطوات الطب: إيه اللي عرفوه عن الأعشاب، وازاي اكتشفنا إنهم كانوا بيعالجوا بعض من آلاف السنين.",
    summaryEn: "Before doctors and pharmacies, people healed each other with plants, experience, and even skull surgery. The episode covers the first steps of medicine: what they knew about herbs, and how we know they treated each other thousands of years ago.",
    sources: [
      { title: "شانيدار 1 - Smithsonian Human Origins", url: "https://humanorigins.si.edu/evidence/human-fossils/fossils/shanidar-1" },
      { title: "نباتات طبية في جير أسنان النياندرتال - Weyrich et al., Nature 2017", url: "https://www.nature.com/articles/nature21674" },
      { title: "أقدم بتر جراحي معروف، بورنيو - Maloney et al., Nature 2022", url: "https://www.nature.com/articles/s41586-022-05160-8" },
      { title: "أوتزي و61 وشم - Smithsonian Magazine 2015", url: "https://www.smithsonianmag.com/smart-news/61-tattoos-otzi-5300-year-old-iceman-180954035/" },
    ],
  },
  {
    n: 7, title: "كان ازاي بنى أول بيت؟", topicEn: "The first houses", topicAr: "أول البيوت", url: "https://youtu.be/X5wbG6GbwOQ",
    summaryAr: "من خيام العظام والجلود لبيوت الطوب اللبن في أول القرى. الحلقة بتحكي ازاي الإنسان انتقل من مكان مؤقت لبيت ثابت، وليه البيت غيّر شكل العيلة والملكية والحياة اليومية كلها.",
    summaryEn: "From tents of bone and hide to mudbrick houses in the first villages. The episode tells how humans moved from temporary camps to permanent homes, and why the house changed family, property, and daily life itself.",
    sources: [
      { title: "تيراماتا في فرنسا، أقدم أثر لسكن مبني - Smithsonian Human Origins", url: "https://humanorigins.si.edu/evidence/behavior/hearths-shelters/terra-amata-shelter" },
      { title: "بيوت عظام الماموث في ميزهيريتش، أوكرانيا - تأريخ كربوني محدث (PMC)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12639289/" },
      { title: "برج أريحا - Wikipedia", url: "https://en.wikipedia.org/wiki/Tower_of_Jericho" },
      { title: "عمارة شاتالهيوك - Çatalhöyük Research Project", url: "https://catalhoyuk.ku.edu.tr/site/architecture" },
    ],
  },
  {
    n: 8, title: "كان ازاي خرج من أفريقيا؟", topicEn: "Migration out of Africa", topicAr: "الخروج من أفريقيا", url: "https://youtu.be/sjY740A0Kcw",
    summaryAr: "أجدادنا كلهم عاشوا في أفريقيا، وبعدين مشيوا. الحلقة بتتبع أعظم رحلة في التاريخ: امتى وإزاي خرج الإنسان من أفريقيا، ووصل لآسيا وأوروبا وأستراليا والأمريكتين، وإيه اللي خلى الرحلة ممكنة.",
    summaryEn: "All our ancestors lived in Africa, then they walked. The episode traces the greatest journey in history: when and how humans left Africa and reached Asia, Europe, Australia, and the Americas, and what made the trip possible.",
    sources: [
      { title: "أقدم بقايا الإنسان العاقل، جبل إيغود في المغرب - Hublin et al., Nature 2017", url: "https://www.nature.com/articles/nature22336" },
      { title: "وصول الإنسان لأستراليا - Clarkson et al., Nature 2017", url: "https://www.nature.com/articles/nature22968" },
      { title: "آثار أقدام في نيو ميكسيكو - Bennett et al., Science 2021", url: "https://www.science.org/doi/10.1126/science.abg7586" },
    ],
  },
  {
    n: 9, title: "كان ازاي بيدفن موتاه؟", topicEn: "Burial", topicAr: "دفن الموتى", url: "https://youtu.be/yNp0xbSpTsE",
    summaryAr: "لما الإنسان بدأ يدفن موتاه بالزينة والورد، ده كان يعني إنه بيفكر في الموت بشكل مختلف. الحلقة بتحكي عن أقدم المدافن، وإيه اللي بيقوله الدفن عن أول معتقدات عن اللي بعد الموت.",
    summaryEn: "When humans began burying their dead with ornaments and flowers, it meant they thought about death differently. The episode covers the oldest graves and what burial tells us about the first beliefs about what comes after.",
    sources: [
      { title: "حفرة العظام في أتابويركا، إسبانيا - Archaeology Magazine 2015", url: "https://archaeology.org/issues/online/collection/trenches-spain-homo-heidelbergensis/" },
      { title: "الحمض النووي لعظام أتابويركا - Meyer et al., Nature 2016", url: "https://www.nature.com/articles/nature17405" },
      { title: "دفنات سونغير في روسيا - Antiquity 2018", url: "https://www.cambridge.org/core/journals/antiquity/article/diversity-and-differential-disposal-of-the-dead-at-sunghir/B7672FB594E94A505A35E10C869F3808" },
    ],
  },
  {
    n: 10, title: "كان ازاي بيزرع؟", topicEn: "The first farming", topicAr: "أول زراعة", url: "https://youtu.be/Wx-4eU38uvI",
    summaryAr: "بعد ملايين السنين من الصيد والقطف، ناس قررت تزرع بدل ما تدور على الأكل. الحلقة بتشرح ازاي بدأت الزراعة في الهلال الخصيب وغيره، وليه كانت أهم تحوّل في تاريخ البشر، وإيه تمنها الحقيقي.",
    summaryEn: "After millions of years of hunting and gathering, people decided to grow food instead of searching for it. The episode explains how farming began in the Fertile Crescent and beyond, why it changed everything, and what it truly cost.",
    sources: [
      { title: "متى وأين اتزرع القمح أول مرة - Nature Plants 2023", url: "https://www.nature.com/articles/s41477-023-01467-0" },
      { title: "سرعة استئناس القمح البري - Science 2006", url: "https://www.science.org/doi/10.1126/science.1124635" },
      { title: "جينوم المزارعين الأوائل في الشرق الأدنى - Nature 2016", url: "https://www.nature.com/articles/nature19310" },
    ],
  },
  {
    n: 11, title: "كان ازاي بيربّي كلب؟", topicEn: "Dog domestication", topicAr: "تدجين الكلب", url: "https://youtu.be/ZlXZT1wME2Q",
    summaryAr: "الكلب أول صاحب للإنسان من قبل الزراعة نفسها. الحلقة بتحكي ازاي الذئاب قربت من مخيمات البشر، وازاي الصداقة دي بدأت، وإزاي الكلب ساعد في الصيد والحراسة من أكتر من 15 ألف سنة.",
    summaryEn: "The dog was humanity's first friend, before farming itself. The episode tells how wolves approached human camps, how the partnership began, and how dogs helped hunt and guard more than 15,000 years ago.",
    sources: [
      { title: "أصول الكلاب القديمة وأثرها الجيني - Science 2020", url: "https://www.science.org/doi/10.1126/science.aba9572" },
      { title: "أدلة على أصلين منفصلين للكلاب المستأنسة - Science 2016", url: "https://www.science.org/doi/10.1126/science.aaf3161" },
      { title: "الجينوم الميتوكوندري للكلاب القديمة وأصل الكلب الأوروبي - Thalmann et al., Science 2013", url: "https://www.science.org/doi/10.1126/science.1243650" },
    ],
  },
  {
    n: 12, title: "كان ازاي بيصطاد؟", topicEn: "Hunting", topicAr: "الصيد", url: "https://youtu.be/IoKsQwc0EVo",
    summaryAr: "الصيد كان درس في الصبر والتعاون وفهم الحيوان. الحلقة بتحكي عن أساليب الصيد القديمة من الرماح للمصايد والجرى الطويل، وازاي الصيد عمل فرق في شكل المجتمع البشري.",
    summaryEn: "Hunting was a lesson in patience, teamwork, and reading animals. The episode covers ancient hunting methods from spears to traps and long-distance running, and how hunting shaped human society.",
    sources: [
      { title: "رماح شونينجن الخشبية - Science Advances 2025", url: "https://www.science.org/doi/10.1126/sciadv.adv0752" },
      { title: "الأدوات الخشبية من أفق الرماح في شونينجن - PNAS 2024", url: "https://www.pnas.org/doi/10.1073/pnas.2320484121" },
      { title: "صيد من مسافة قريبة عند النياندرتال - Nature Ecology and Evolution 2018", url: "https://www.nature.com/articles/s41559-018-0596-1" },
    ],
  },
  {
    n: 13, title: "كان ازاي بيتاجر؟", topicEn: "Early trade", topicAr: "التجارة المبكرة", url: "https://youtu.be/LftfTIQbb7k",
    summaryAr: "قبل الفلوس، كانت البضاعة بتتحرك لمسافات مذهلة: أوبسيديان وملح وصدف وكهرمان. الحلقة بتتبع أول شبكات التبادل، وازاي التجارة نقلت معاها أفكار وتقنيات مش بس حاجات.",
    summaryEn: "Before money, goods traveled astonishing distances: obsidian, salt, shells, and amber. The episode traces the first exchange networks and how trade carried ideas and techniques, not just things.",
    sources: [
      { title: "الأوبسيديان الأناضولي في تشاتال هويوك - Antiquity 2015", url: "https://www.cambridge.org/core/journals/antiquity/article/abs/eastern-anatolian-obsidians-at-catalhoyuk-and-the-reconfiguration-of-regional-interaction-in-the-early-ceramic-neolithic/F43C84ED4CE5A0910FE5938905D06BC5" },
      { title: "شبكات التبادل في بداية العصر الحجري الحديث - PMC 2015", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4590507/" },
      { title: "تجارة الأوبسيديان في الشرق الأدنى - ArchAtlas", url: "https://www.archatlas.org/journal/asherratt/obsidianroutes/" },
    ],
  },
  {
    n: 14, title: "كان ازاي بيعد ويكتب؟", topicEn: "Counting and writing", topicAr: "العد والكتابة", url: "https://youtu.be/sjrKoI0REFA",
    summaryAr: "من عضم محفور بخطوط لرموز الطين لأول حروف. الحلقة بتحكي ازاي الحاجة لحساب الغنم والقمح قادت لأعظم اختراع: الكتابة، اللي خلّت المعرفة تعيش أكتر من صاحبها.",
    summaryEn: "From notched bones to clay tokens to the first letters. The episode tells how the need to count sheep and grain led to the greatest invention of all, writing, which let knowledge outlive its owner.",
    chapters: [
      ["0:00", "كان ازاي بيعد ويكتب؟"],
      ["0:34", "كان ازاي بيعد ويكتب؟ (السؤال)"],
      ["1:08", "القطيع كامل؟"],
      ["1:29", "إيدك أول آلة حاسبة"],
      ["2:01", "عظمة إيشانجو"],
      ["2:30", "رموز الطين"],
      ["3:02", "الصرة الطينية"],
      ["3:32", "الكتابة المسمارية"],
      ["4:01", "الهيروغليفية"],
      ["4:22", "اتخترعت أكتر من مرة"],
      ["4:54", "المبدأ الصوتي"],
      ["5:25", "ملحمة جلجامش"],
      ["5:51", "البردي"],
      ["6:18", "الكتابة والسلطة"],
      ["6:51", "الستين دقيقة"],
      ["7:20", "الأرقام الهندية والخوارزمي"],
      ["7:44", "القانون والعلم والأدب"],
      ["8:11", "أول طبعة"],
    ],
    sources: [
      { title: "تطور الكتابة وأصل رموز الطين - Denise Schmandt-Besserat", url: "https://sites.utexas.edu/dsb/tokens/the-evolution-of-writing/" },
      { title: "اختراع الرموز الطينية - Denise Schmandt-Besserat", url: "https://sites.utexas.edu/dsb/tokens/the-invention-of-tokens/" },
      { title: "أصول الكتابة - The Metropolitan Museum of Art", url: "https://www.metmuseum.org/essays/the-origins-of-writing" },
    ],
  },
  {
        n: 15, title: "كان ازاي بيحفر البير؟", topicEn: "Digging wells", topicAr: "حفر البير", url: "https://youtu.be/i_x45pvqBWQ",
    summaryAr: "الميّة أصل الحياة، والإنسان من أول يوم بيدوّر عليها. من أولاد سيدنا آدم عليه السلام اللي سكنوا جنب الأنهار والعيون، لحد الناس اللي حفروا الأرض بإيديهم عشان يلاقوا الميّة. الحلقة دي عن البير: إزاي اتحفر واتبنى، وقصصه في زمزم ومدين وحكاية سيدنا يوسف، والشادوف والساقية في مصر، وبير يوسف في قلعة صلاح الدين، وبير رومة، والأسبلة.",
    summaryEn: "Water is the source of life, and humans have searched for it from the very first day. From the children of Prophet Adam, peace be upon him, who settled beside rivers and springs, to the people who dug the earth with their own hands to find water. The episode covers how a well is dug and lined, the stories of Zamzam and Midian and the story of Prophet Yusuf, the shaduf and the saqiya in Egypt, Joseph's Well in the Cairo Citadel, the well of Rumah, and the public water fountains (asbila).",
    chapters: [
      ["0:00", "كان ازاي بيحفر البير؟"],
      ["0:37", "الميّة أصل الحياة"],
      ["1:11", "الميّة تحت الأرض"],
      ["1:38", "إزاي عرفوا مكان الميّة"],
      ["2:09", "حفر البير"],
      ["2:48", "بطانة البير وغطاه"],
      ["3:15", "بير زمزم"],
      ["3:47", "بير مدين"],
      ["4:23", "قصة يوسف والجب"],
      ["4:52", "الشادوف"],
      ["5:22", "الساقية"],
      ["5:48", "الواحات والقنوات"],
      ["6:14", "بير يوسف في قلعة صلاح الدين"],
      ["6:42", "كرم السقاية"],
      ["7:05", "سقي الماء صدقة"],
      ["7:29", "بير رومة"],
      ["7:57", "الأسبلة"],
    ],
    sources: [
      { title: "بئر يوسف، قلعة القاهرة - وزارة السياحة والآثار المصرية", url: "https://egymonuments.gov.eg/en/monuments/josephs-well/" },
      { title: "Cairo Citadel - Wikipedia", url: "https://en.wikipedia.org/wiki/Cairo_Citadel" },
      { title: "شراء عثمان بن عفان لبئر رومة - عمدة القاري (إسلام ويب)", url: "https://www.islamweb.net/ar/library/content/303/9760/" },
    ],
  },
  {
    n: 16, title: "كان ازاي بيبني بيته؟", topicEn: "Building a house", topicAr: "بناء البيت", url: "https://youtu.be/gbndDNV3fOk",
    summaryAr: "البيت أول حاجة الإنسان احتاجها: سقف يحميه من الشمس والبرد. الحلقة بتحكي حكاية البيت من الخيمة وبيت الشعر، لطين النيل واللبن والطوب الني في مصر، وقرية دير المدينة، وبيوت أرض الرافدين حوالين الفناء، وبيوت ثمود المنحوتة في الجبل، والمشربية والملقف في بيوت القاهرة القديمة، وبناء الكعبة ومسجد المدينة، وبيوت النوبة والصعيد، وأدب دخول البيوت.",
    summaryEn: "Shelter came first: a roof against the sun, the cold and the wind. The episode tells the story of the house, from the tent and the Bedouin goat-hair house to Nile mud and mudbrick in Egypt, the workers' village of Deir el-Medina, Mesopotamian houses built around a courtyard, the rock-cut dwellings of Thamud at Hegra, the mashrabiya and wind catcher (malqaf) of old Cairo houses, the building of the Kaaba and the Prophet's Mosque in Medina, Nubian and Upper Egyptian houses, and the etiquette of entering a home.",
    chapters: [
      ["0:00", "كان ازاي بيبني بيته؟"],
      ["0:29", "البيت نعمة"],
      ["0:56", "الخيمة"],
      ["1:21", "بيت الشعر"],
      ["1:44", "طين النيل"],
      ["2:02", "اللبن، الطوب الني"],
      ["2:28", "قرية دير المدينة"],
      ["2:50", "بيوت أرض الرافدين وفناء البيت"],
      ["3:08", "بيوت ثمود المنحوتة في الجبل"],
      ["3:34", "ليه الطين وليه الحجر"],
      ["3:54", "المشربية"],
      ["4:18", "الملقف"],
      ["4:38", "الكعبة المشرفة"],
      ["4:59", "مسجد المدينة"],
      ["5:18", "بيوت النوبة والصعيد"],
      ["5:41", "أدب دخول البيوت"],
      ["6:03", "الحمد لله"],
    ],
    sources: [
      { title: "القرآن الكريم - سورة النحل 80، الشعراء 149، البقرة 127-128، النور 27", url: "https://quran.com/16/80" },
      { title: "دير المدينة، الأقصر - وزارة السياحة والآثار المصرية", url: "https://egymonuments.gov.eg/" },
      { title: "الحِجر (مدائن صالح) - اليونسكو", url: "https://whc.unesco.org/en/list/1293" },
    ],
  },
  {
    n: 17, title: "كان ازاي الإنسان القديم بيصنع عدّته؟", topicEn: "Making tools", topicAr: "صناعة الأدوات",
    summaryAr: "من أحجار لوميكوي الأقدم من جنسنا نفسه، لغراء قطران البتولا ورماح شونينجن وفأس نحاس. الحلقة بتحكي ازاي صناعة الأدوات كانت أول تقنية، وازاي بتقول لنا عن دماغ اللي صنعها.",
    summaryEn: "From Lomekwi stones older than our own genus to birch-tar glue, the Schoeningen spears, and the copper axe. The episode shows how toolmaking was the first technology and what it says about the minds that made it.",
    sources: [{ title: "3.3-million-year-old stone tools from Lomekwi 3 - Nature", url: "https://www.nature.com/articles/nature14464" }],
  },
  {
    n: 18, title: "كان ازاي الإنسان القديم بيعرف الوقت والاتجاه؟", topicEn: "Time and direction", topicAr: "الوقت والاتجاه",
    summaryAr: "من عضمة ليبومبو اللي بتعد لمحطة نبطة بلايا وستونهنج اللي بتراقب الشمس، لملاحين بولينيزيا اللي عبروا المحيط من غير بوصلة. الحلقة عن ازاي البشر قاسوا الوقت وعرفوا الطريق قبل أي أجهزة.",
    summaryEn: "From the tally marks of the Lebombo bone to Nabta Playa and Stonehenge tracking the sun, to Polynesian navigators crossing the ocean with no compass. The episode covers how humans measured time and found their way before any instruments.",
    sources: [
      { title: "Lebombo bone - Wikipedia", url: "https://en.wikipedia.org/wiki/Lebombo_bone" },
      { title: "Megaliths and Neolithic astronomy in southern Egypt - Nature", url: "https://www.nature.com/articles/33131" },
    ],
  },
  {
    n: 19, title: "كان ازاي الإنسان القديم بيحب ويتجوز؟", topicEn: "Love and marriage", topicAr: "الحب والجواز",
    summaryAr: "الحب مش اختراع حديث: الارتباط الزوجي موجود في أعماق تاريخنا. الحلقة بتحكي إيه اللي يعرفه العلم عن الحب والجواز عند البشر الأوائل، وازاي الشراكة كانت جزء من بقاء النوع.",
    summaryEn: "Love is no modern invention: pair bonding runs deep in our past. The episode covers what science knows about love and marriage among early humans, and how partnership helped our species survive.",
    sources: [{ title: "Pair bond - Wikipedia", url: "https://en.wikipedia.org/wiki/Pair_bond" }],
  },
  {
    n: 20, title: "كان ازاي الإنسان القديم بيربّي أولاده؟", topicEn: "Raising children", topicAr: "تربية الأطفال",
    summaryAr: "تربية طفل بشري محتاجة قرية فعلا: أمهات وأجداد وخالات وأباء. الحلقة عن ازاي البشر الأوائل ربّوا أطفالهم بالتعاون، وليه طفولتنا الطويلة هي سر ذكائنا.",
    summaryEn: "Raising a human child really took a village: mothers, grandmothers, aunts, and fathers. The episode covers how early humans raised children cooperatively, and why our long childhood is the secret of our intelligence.",
    sources: [{ title: "Alloparenting - Wikipedia", url: "https://en.wikipedia.org/wiki/Alloparenting" }],
  },
  {
    n: 21, title: "كان ازاي الإنسان القديم بيتقاتل؟", topicEn: "Conflict and war", topicAr: "الصراع والحرب",
    summaryAr: "الحرب أقدم من الحضارة: مقبرة جبل السهبة من 13 ألف سنة بتحكي عن صراع دموي بين صيادين. الحلقة عن أقدم أدلة العنف الجماعي، وليه البشر اتقاتلوا قبل ما يكون في ممالك أصلا.",
    summaryEn: "War is older than civilization: the 13,000-year-old Jebel Sahaba cemetery tells of deadly conflict among hunter-gatherers. The episode covers the earliest evidence of group violence and why humans fought before kingdoms existed.",
    sources: [{ title: "Jebel Sahaba - Wikipedia", url: "https://en.wikipedia.org/wiki/Jebel_Sahaba" }],
  },
  {
    n: 22, title: "كان ازاي الإنسان القديم بيعالج سنانه؟", topicEn: "Teeth and dentistry", topicAr: "علاج الأسنان",
    summaryAr: "وجع السنان قديم قد الإنسان، والعلاج قديم برضه: حفر للأسنان من آلاف السنين وحشوات بدائية. الحلقة عن أقدم محاولات طب الأسنان وإزاي الناس اتعاملت مع وجع مفيش منه هروب.",
    summaryEn: "Tooth pain is as old as humanity, and so is treatment: drilled teeth thousands of years old and primitive fillings. The episode covers the earliest dentistry and how people dealt with pain they could not escape.",
    sources: [{ title: "History of dental treatments - Wikipedia", url: "https://en.wikipedia.org/wiki/History_of_dentistry" }],
  },
  {
    n: 23, title: "كان ازاي الإنسان القديم بيعمل العيش والبيرة؟", topicEn: "Baking and fermenting", topicAr: "الخبز والتخمير",
    summaryAr: "العيش والبيرة اتولدوا في بلاد الرافدين ومصر القديمة، وممكن يكونوا سبب الزراعة نفسها. الحلقة عن أقدم رغيف وأقدم جعة، وازاي التخمير غيّر أكل البشر للأبد.",
    summaryEn: "Bread and beer were born in Mesopotamia and ancient Egypt, and they may be the reason farming started at all. The episode covers the oldest loaf and the oldest brew, and how fermentation changed human food forever.",
    sources: [{ title: "History of bread - Wikipedia", url: "https://en.wikipedia.org/wiki/History_of_bread" }],
  },
  {
    n: 24, title: "كان ازاي الإنسان القديم بيزيّن جسمه؟", topicEn: "Body decoration", topicAr: "زينة الجسم",
    summaryAr: "من وشم أوتزي رجل الجليد للخرز والأصباغ والحُلي، جسم الإنسان كان أول لوحة فنية. الحلقة عن ازاي البشر زيّنوا أجسامهم وليه: هوية، جمال، طقوس، ومكانة.",
    summaryEn: "From the tattoos of Ötzi the Iceman to beads, pigments, and jewelry, the human body was the first canvas. The episode covers how people decorated themselves and why: identity, beauty, ritual, and status.",
    sources: [{ title: "Ötzi - Wikipedia", url: "https://en.wikipedia.org/wiki/%C3%96tzi" }],
  },
  {
    n: 25, title: "كان ازاي الإنسان القديم بيصنع الفخار؟", topicEn: "Pottery", topicAr: "الفخار",
    summaryAr: "الفخار أقدم من الزراعة: أواني جومون في اليابان من أكتر من 14 ألف سنة. الحلقة عن ازاي الطين ونار بس عملوا أول أوعية في التاريخ، وازاي الفخار غيّر الأكل والتخزين.",
    summaryEn: "Pottery is older than farming: Japan's Jomon pots are more than 14,000 years old. The episode covers how clay and simple fire made history's first containers, and how pottery changed cooking and storage.",
    sources: [{ title: "Jōmon pottery - Wikipedia", url: "https://en.wikipedia.org/wiki/J%C5%8Dmon_pottery" }],
  },
  {
    n: 26, title: "كان ازاي الإنسان القديم اكتشف المعادن؟", topicEn: "Discovering metals", topicAr: "اكتشاف المعادن",
    summaryAr: "من أول قطعة نحاس لعصر البرونز: اكتشاف إن الحجر ممكن يتحول لمعدن غيّر ميزان القوى في العالم. الحلقة عن بدايات التعدين والصهر، وازاي المعادن صنعت أدوات وأسلحة وثروة.",
    summaryEn: "From the first piece of copper to the Bronze Age: discovering that stone could turn into metal shifted the balance of power. The episode covers the beginnings of mining and smelting, and how metals made tools, weapons, and wealth.",
    sources: [{ title: "Chalcolithic - Wikipedia", url: "https://en.wikipedia.org/wiki/Copper_Age" }],
  },
  {
    n: 27, title: "كان ازاي الإنسان القديم بيفكر في الموت والمعنى؟", topicEn: "Meaning, death and belief", topicAr: "الموت والمعنى",
    summaryAr: "في مرحلة ما، البشر بدأوا يسألوا الأسئلة الكبيرة: ليه بنعيش وإيه بعد الموت؟ الحلقة عن أقدم أدلة الإيمان والطقوس، من الدفن المزخرف لأول المعابد، وازاي المعنى بقى جزء من حياتنا.",
    summaryEn: "At some point, humans began asking the big questions: why do we live and what comes after death? The episode covers the earliest evidence of belief and ritual, from decorated burials to the first temples, and how meaning became part of life.",
    sources: [{ title: "Paleolithic religion - Wikipedia", url: "https://en.wikipedia.org/wiki/Paleolithic_religion" }],
  },
  {
    n: 28, title: "كان ازاي الإنسان القديم بيحكي الحكايات؟", topicEn: "Storytelling", topicAr: "الحكايات",
    summaryAr: "قبل الكتابة بعشرات الآلاف من السنين، كانت الحكايات هي مكتبة البشر. الحلقة عن التراث الشفهي: ازاي الأجيال حفظت التاريخ والدروس والخرائط في حكايات بتتحكي حوالين النار.",
    summaryEn: "Tens of thousands of years before writing, stories were humanity's library. The episode covers oral tradition: how generations preserved history, lessons, and maps in tales told around the fire.",
    sources: [{ title: "Oral tradition - Wikipedia", url: "https://en.wikipedia.org/wiki/Oral_tradition" }],
  },
  {
    n: 29, title: "كان ازاي الإنسان القديم بيبحر في البحر؟", topicEn: "Sailing the sea", topicAr: "الإبحار",
    summaryAr: "البحر مشافش حدود قبل الإنسان: من وصول أستراليا بالمراكب لملاحي بولينيزيا اللي قروا النجوم والموج. الحلقة عن أقدم رحلات بحرية في التاريخ وازاي البشر غلبوا المحيط.",
    summaryEn: "The sea saw no borders before humans: from boats reaching Australia to Polynesian navigators reading stars and waves. The episode covers the oldest sea voyages and how people conquered the ocean.",
    sources: [{ title: "Polynesian navigation - Wikipedia", url: "https://en.wikipedia.org/wiki/Polynesian_navigation" }],
  },
  {
    n: 30, title: "كان ازاي الإنسان القديم بيعيش في أول مدينة؟", topicEn: "Living in a city", topicAr: "الحياة في أول مدينة",
    summaryAr: "أوروك في بلاد الرافدين كانت أول مدينة حقيقية: أسواق ومعابد وأسوار وعشرات الآلاف من الناس. الحلقة الختامية عن يوم كامل في أول مدينة في التاريخ، وازاي كل اللي فات قاد للحضارة.",
    summaryEn: "Uruk in Mesopotamia was the first true city: markets, temples, walls, and tens of thousands of people. The finale spends a full day in history's first city and shows how everything before led to civilization.",
    sources: [{ title: "Uruk - Wikipedia", url: "https://en.wikipedia.org/wiki/Uruk" }],
  },
  {
    n: 31, title: "كان ازاي الإنسان القديم بيغزل وينسج؟", topicEn: "Spinning and weaving", topicAr: "الغزل والنسيج",
    summaryAr: "من ألياف الكتان لأول نول: الغزل والنسيج حوّلوا النبات لقماش. الحلقة عن أقدم أدلة المنسوجات، وازاي النسيج بقى واحدة من أهم صناعات العالم القديم.",
    summaryEn: "From flax fibers to the first loom: spinning and weaving turned plants into cloth. The episode covers the earliest evidence of textiles and how weaving became one of the ancient world's key industries.",
    sources: [{ title: "History of clothing and textiles - Wikipedia", url: "https://en.wikipedia.org/wiki/History_of_clothing_and_textiles" }],
  },
  {
    n: 32, title: "كان ازاي الإنسان القديم اخترع الفلوس؟", topicEn: "The origin of money", topicAr: "اختراع الفلوس",
    summaryAr: "من المقايضة للصدف والشيكل للأول عملة معدنية في ليديا. الحلقة عن ازاي البشر اخترعوا حاجة الكل يوافق عليها عشان يشتروا بيها، وازاي الفلوس غيّرت كل حاجة بعدها.",
    summaryEn: "From barter to shells and the shekel to the first minted coins in Lydia. The episode covers how humans invented something everyone agreed to trade with, and how money changed everything after.",
    sources: [{ title: "History of money - Wikipedia", url: "https://en.wikipedia.org/wiki/History_of_money" }],
  },
  {
    n: 33, title: "كان ازاي الإنسان القديم بيوصّل للمياه؟", topicEn: "Wells and water", topicAr: "الآبار والمياه",
    summaryAr: "المياه أول مدينة وأول حضارة: آبار محفورة من 8 آلاف سنة وقنوات القناة تحت الصحراء. الحلقة عن ازاي البشر حفروا وخزنوا ونقلوا المياه، وليه اللي يملك الميه يملك الحياة.",
    summaryEn: "Water made the first city and the first civilization: wells dug 8,000 years ago and qanat tunnels under the desert. The episode covers how people dug, stored, and moved water, and why whoever held water held life.",
    sources: [{ title: "Qanat - Wikipedia", url: "https://en.wikipedia.org/wiki/Qanat" }],
  },
  {
    n: 34, title: "كان ازاي الإنسان القديم بيستخرج الملح؟", topicEn: "Salt", topicAr: "الملح",
    summaryAr: "الملح كان يساوي ذهب: حافظ للأكل، وقود للتجارة، ومرتبات للجنود. الحلقة عن ازاي البشر استخرجوا الملح من البحر والمناجم، وازاي حبة الملح الصغيرة بنت إمبراطوريات.",
    summaryEn: "Salt was worth gold: it preserved food, fueled trade, and paid soldiers. The episode covers how people harvested salt from sea and mine, and how a tiny grain built empires.",
    sources: [{ title: "History of salt - Wikipedia", url: "https://en.wikipedia.org/wiki/History_of_salt" }],
  },
];

// Only episodes that have a published video URL appear on the site.
export const kanEzayPublished = kanEzayEpisodes.filter((e) => Boolean(e.url));
