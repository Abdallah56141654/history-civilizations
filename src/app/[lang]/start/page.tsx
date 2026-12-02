import type { Metadata } from "next";
import Link from "next/link";
import { isLang, type Lang } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternatesFor } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { KAN_EZAY_CHANNEL } from "@/data/kanezay";

type P = { params: Promise<{ lang: string }> };

type Link_ = { href: string; title: string; desc: string };
type Strings = { name: string; intro: string; fromChannel: string; steps: Link_[]; note: string; channel: string };

const T: Record<string, Strings> = {
  ar: {
    name: "ابدأ من هنا",
    intro: "أول مرة هنا؟ هيستوريكا موسوعة رقمية للتاريخ الإنساني: حضارات وشخصيات وأحداث وأماكن، مكتوبة بشكل بسيط وموثّقة بالمصادر. الصفحة دي بتوصلك بأحسن بداية.",
    fromChannel: "جاي من قناة كان ازاي؟ هتلاقي تحت صفحة القناة وكل حلقة بملخصها ومصادرها، وبعدها تقدر تكمل قراءة عن نفس المواضيع هنا.",
    steps: [
      { href: "/civilizations/", title: "الحضارات", desc: "من مصر القديمة للإنكا: صفحة لكل حضارة بقصتها وأهم معالمها." },
      { href: "/timeline/", title: "الخط الزمني", desc: "التاريخ كله على خط واحد: شوف إيه حصل قبل إيه وإزاي الأحداث مترابطة." },
      { href: "/people/", title: "الشخصيات", desc: "اللي غيّروا التاريخ: ملوك وعلماء ومستكشفين وبناة." },
      { href: "/articles/", title: "المقالات", desc: "مواضيع أعمق عن الحياة اليومية والأفكار والاكتشافات." },
      { href: "/kan-ezay/", title: "قناة كان ازاي", desc: "شريكتنا بالفيديو: حلقات قصيرة بالمصري عن حياة الإنسان القديم، كل حلقة ليها صفحة هنا بالملخص والمصادر." },
      { href: "/quizzes/", title: "الاختبارات", desc: "جرّب معلوماتك بعد ما تقرأ: اختبارات قصيرة وممتعة." },
    ],
    note: "نصيحة: اختار حضارة واحدة تعجبك وابدأ بيها، ومع كل مقال هتلاقي روابط لمواضيع قريبة تكمل منها.",
    channel: "زيارة القناة",
  },
  en: {
    name: "Start here",
    intro: "First time here? Historica is a digital encyclopedia of human history: civilizations, people, events, and places, written simply and backed by sources. This page points you to the best starting points.",
    fromChannel: "Coming from the Kan Ezay channel? Below you will find the channel page and every episode with its summary and sources, and from there you can keep reading about the same topics here.",
    steps: [
      { href: "/civilizations/", title: "Civilizations", desc: "From ancient Egypt to the Inca: a page per civilization with its story and landmarks." },
      { href: "/timeline/", title: "Timeline", desc: "All of history on one line: see what happened before what and how events connect." },
      { href: "/people/", title: "People", desc: "Those who changed history: kings, scientists, explorers, and builders." },
      { href: "/articles/", title: "Articles", desc: "Deeper topics on daily life, ideas, and discoveries." },
      { href: "/kan-ezay/", title: "Kan Ezay channel", desc: "Our video companion: short Egyptian-Arabic episodes on early human life, each with a page here with summary and sources." },
      { href: "/quizzes/", title: "Quizzes", desc: "Test what you learned: short, fun quizzes." },
    ],
    note: "Tip: pick one civilization that interests you and start there; every article links to related topics so you can keep going.",
    channel: "Visit the channel",
  },
};

const SHORT: Record<string, string> = {
  de: "Neu hier? Historica ist eine digitale Enzyklopädie der Menschheitsgeschichte: Zivilisationen, Personen, Ereignisse und Orte, einfach geschrieben und mit Quellen. Unten findest du die besten Einstiege.",
  fr: "Première visite ? Historica est une encyclopédie numérique de l'histoire humaine : civilisations, personnages, événements et lieux, écrite simplement avec des sources. Voici les meilleurs points de départ.",
  es: "¿Primera vez aquí? Historica es una enciclopedia digital de la historia humana: civilizaciones, personas, eventos y lugares, escrita de forma sencilla y con fuentes. Estos son los mejores puntos de partida.",
  it: "Prima volta qui? Historica è un'enciclopedia digitale della storia umana: civiltà, personaggi, eventi e luoghi, scritta in modo semplice e con fonti. Ecco i migliori punti di partenza.",
  zh: "第一次来？Historica 是一部关于人类历史的数字百科全书：文明、人物、事件与地点，文字简洁并附有来源。以下是最好的入门入口。",
  hi: "पहली बार यहाँ? Historica मानव इतिहास का डिजिटल विश्वकोश है: सभ्यताएँ, व्यक्ति, घटनाएँ और स्थान, सरल भाषा में और स्रोतों के साथ। नीचे शुरुआत के लिए सबसे अच्छे रास्ते हैं।",
  pt: "Primeira vez aqui? Historica é uma enciclopédia digital da história humana: civilizações, pessoas, eventos e lugares, escrita de forma simples e com fontes. Estes são os melhores pontos de partida.",
  ru: "Впервые здесь? Historica — цифровая энциклопедия истории человечества: цивилизации, люди, события и места, написанная просто и с источниками. Вот лучшие точки для начала.",
  bn: "প্রথমবার এখানে? Historica মানব ইতিহাসের একটি ডিজিটাল বিশ্বকোষ: সভ্যতা, ব্যক্তি, ঘটনা ও স্থান, সহজ ভাষায় এবং উৎসসহ। নিচে শুরু করার সেরা পথগুলো দেওয়া হলো।",
  id: "Baru pertama kali di sini? Historica adalah ensiklopedia digital sejarah manusia: peradaban, tokoh, peristiwa, dan tempat, ditulis sederhana dan bersumber. Berikut titik awal terbaiknya.",
};

const SHORT_STEPS: Record<string, string[]> = {
  de: ["Zivilisationen: eine Seite pro Kultur mit ihrer Geschichte.", "Zeitleiste: die ganze Geschichte auf einer Linie.", "Personen: die Menschen, die Geschichte verändert haben.", "Kanal Kan Ezay: kurze Folgen über das Leben der frühen Menschen."],
  fr: ["Civilisations : une page par civilisation avec son histoire.", "Chronologie : toute l'histoire sur une seule ligne.", "Personnages : ceux qui ont changé l'histoire.", "Chaîne Kan Ezay : de courts épisodes sur la vie des premiers humains."],
  es: ["Civilizaciones: una página por civilización con su historia.", "Cronología: toda la historia en una sola línea.", "Personas: quienes cambiaron la historia.", "Canal Kan Ezay: episodios cortos sobre la vida de los primeros humanos."],
  it: ["Civiltà: una pagina per civiltà con la sua storia.", "Cronologia: tutta la storia su un'unica linea.", "Personaggi: chi ha cambiato la storia.", "Canale Kan Ezay: brevi episodi sulla vita dei primi umani."],
  zh: ["文明：每个文明一页，讲述它的故事。", "时间线：所有历史在一条线上。", "人物：改变历史的人。", "Kan Ezay 频道：关于早期人类生活的短剧集。"],
  hi: ["सभ्यताएँ: हर सभ्यता का अपना पेज और कहानी।", "समयरेखा: पूरा इतिहास एक ही रेखा पर।", "व्यक्ति: जिन्होंने इतिहास बदला।", "Kan Ezay चैनल: शुरुआती इंसानों के जीवन पर छोटे एपिसोड।"],
  pt: ["Civilizações: uma página por civilização com sua história.", "Linha do tempo: toda a história numa só linha.", "Pessoas: quem mudou a história.", "Canal Kan Ezay: episódios curtos sobre a vida dos primeiros humanos."],
  ru: ["Цивилизации: страница о каждой цивилизации и её истории.", "Хронология: вся история на одной линии.", "Люди: те, кто изменил историю.", "Канал Kan Ezay: короткие выпуски о жизни первых людей."],
  bn: ["সভ্যতা: প্রতিটি সভ্যতার নিজস্ব পাতা ও গল্প।", "সময়রেখা: পুরো ইতিহাস এক লাইনে।", "ব্যক্তি: যারা ইতিহাস বদলেছেন।", "Kan Ezay চ্যানেল: আদিম মানুষের জীবন নিয়ে ছোট পর্ব।"],
  id: ["Peradaban: satu halaman per peradaban dengan kisahnya.", "Lini masa: seluruh sejarah dalam satu garis.", "Tokoh: mereka yang mengubah sejarah.", "Kanal Kan Ezay: episode pendek tentang kehidupan manusia purba."],
};

const SHORT_HREFS = ["/civilizations/", "/timeline/", "/people/", "/kan-ezay/"];

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  const full = T[lang];
  const title = full ? full.name : "Start here";
  const description = full ? full.intro : (SHORT[lang] ?? T.en.intro);
  return { title, description, alternates: alternatesFor(lang as Lang, "/start") };
}

export default async function StartHere({ params }: P) {
  const { lang: raw } = await params;
  if (!isLang(raw)) return null;
  const lang = raw;
  const dict = getDictionary(lang);
  const full = T[lang];
  return (
    <>
      <Breadcrumbs label={dict.breadcrumb.label} items={[{ label: dict.breadcrumb.home, href: `/${lang}/` }, { label: full ? full.name : "Start here" }]} />
      {full ? (
        <>
          <h1 className="mt-4 font-display text-4xl font-bold">{full.name}</h1>
          <p className="prose-text mt-4 text-lg">{full.intro}</p>
          <p className="prose-text mt-4">{full.fromChannel}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {full.steps.map((s) => (
              <li key={s.href}>
                <Link href={`/${lang}${s.href}`} className="block h-full rounded-md border border-line bg-surface p-4 hover:border-lapis">
                  <span className="font-display text-lg font-bold">{s.title}</span>
                  <span className="mt-1 block text-sm text-muted">{s.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="prose-text mt-6">{full.note}</p>
          <p className="mt-5">
            <a href={KAN_EZAY_CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line bg-surface px-4 py-2 font-bold hover:border-lapis">{full.channel}</a>
          </p>
        </>
      ) : (
        <>
          <h1 className="mt-4 font-display text-4xl font-bold">Start here</h1>
          <p className="prose-text mt-4 text-lg">{SHORT[lang] ?? T.en.intro}</p>
          <ul className="mt-6 list-disc space-y-2 ps-6">
            {(SHORT_STEPS[lang] ?? SHORT_STEPS.en ?? []).map((s, i) => (
              <li key={i}><Link href={`/${lang}${SHORT_HREFS[i]}`} className="text-lapis underline underline-offset-4">{s.split(":")[0]}</Link>{s.includes(":") ? `:${s.split(":").slice(1).join(":")}` : ""}</li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}
