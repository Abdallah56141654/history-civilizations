import type { Metadata } from "next";
import Link from "next/link";
import { isLang, type Lang } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternatesFor } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { KAN_EZAY_CHANNEL, KAN_EZAY_SUBSCRIBE, kanEzayPublished } from "@/data/kanezay";

type P = { params: Promise<{ lang: string }> };

type Strings = { name: string; intro: string; who: string; format: string; visit: string; sub: string; eps: string; watch: string };

const T: Record<string, Strings> = {
  ar: {
    name: "قناة كان ازاي",
    intro: "كان ازاي قناة يوتيوب باللهجة المصرية بتحكي كان ازاي الإنسان القديم عاش يومه: نام ازاي، أكل إيه، اتكلم إزاي، وازاي زرع وبنى واتاجر. القناة رفيقة هيستوريكا بالصوت والصورة: اللي بتقرأه هنا، بتشوفه هناك وهو بيترسم قدامك.",
    who: "القناة لأي حد فضولي عن التاريخ، من غير أي خلفية أكاديمية. اللغة بسيطة وبالعامية المصرية، ومناسبة للكبار والصغيرين اللي بيحبوا يفهموا الحكاية من الأول.",
    format: "كل حلقة قصيرة، بيترسم فيها الموضوع باليد على سبورة بيضاء خطوة بخطوة، فبتشوف الفكرة وهي بتتبني قدامك. وحلقات جديدة بتنزل بشكل دوري.",
    visit: "زيارة القناة", sub: "اشترك في القناة", eps: "الحلقات", watch: "شاهد",
  },
  en: {
    name: "Kan Ezay channel",
    intro: "Kan Ezay (How was it?) is a YouTube channel in Egyptian Arabic about how early humans actually lived: how they slept, what they ate, how they spoke, and how they farmed, built and traded. It is Historica's video companion: what you read here, you watch being drawn there.",
    who: "The channel is for anyone curious about history, no academic background needed. The language is simple everyday Egyptian Arabic, friendly for adults and kids alike.",
    format: "Every episode is short and hand-drawn on a whiteboard step by step, so you watch each idea take shape. New episodes come out regularly.",
    visit: "Visit the channel", sub: "Subscribe", eps: "Episodes", watch: "Watch",
  },
  de: {
    name: "Kanal Kan Ezay",
    intro: "Kan Ezay ist ein YouTube-Kanal auf ägyptischem Arabisch darüber, wie die frühen Menschen lebten: Schlafen, Essen, Sprechen, Ackerbau und Handel. Er ist der Video-Begleiter zu Historica.",
    who: "Der Kanal richtet sich an alle, die neugierig auf Geschichte sind, ganz ohne Vorwissen. Die Sprache ist einfaches ägyptisches Alltagsarabisch, für Erwachsene und Kinder.",
    format: "Jede Folge ist kurz und wird Schritt für Schritt von Hand auf einem Whiteboard gezeichnet. Neue Folgen erscheinen regelmäßig.",
    visit: "Kanal besuchen", sub: "Abonnieren", eps: "Folgen", watch: "Ansehen",
  },
  fr: {
    name: "Chaîne Kan Ezay",
    intro: "Kan Ezay est une chaîne YouTube en arabe égyptien sur la vie quotidienne des premiers humains : dormir, manger, parler, cultiver et échanger. C'est le compagnon vidéo de Historica.",
    who: "La chaîne s'adresse à tous les curieux d'histoire, sans bagage académique. La langue est l'arabe égyptien simple de tous les jours, pour les grands comme pour les enfants.",
    format: "Chaque épisode est court et dessiné à la main sur un tableau blanc, étape par étape. De nouveaux épisodes paraissent régulièrement.",
    visit: "Voir la chaîne", sub: "S'abonner", eps: "Épisodes", watch: "Regarder",
  },
  es: {
    name: "Canal Kan Ezay",
    intro: "Kan Ezay es un canal de YouTube en árabe egipcio sobre cómo vivían los primeros humanos: dormir, comer, hablar, cultivar y comerciar. Es el compañero en video de Historica.",
    who: "El canal es para cualquier curioso de la historia, sin conocimientos previos. El idioma es árabe egipcio sencillo y cotidiano, apto para adultos y niños.",
    format: "Cada episodio es corto y se dibuja a mano en una pizarra, paso a paso. Salen episodios nuevos con regularidad.",
    visit: "Ver el canal", sub: "Suscribirse", eps: "Episodios", watch: "Ver",
  },
  it: {
    name: "Canale Kan Ezay",
    intro: "Kan Ezay è un canale YouTube in arabo egiziano su come vivevano i primi esseri umani: dormire, mangiare, parlare, coltivare e commerciare. È il compagno video di Historica.",
    who: "Il canale è per chiunque sia curioso di storia, senza bisogno di preparazione. La lingua è l'arabo egiziano semplice di tutti i giorni, adatto a grandi e bambini.",
    format: "Ogni episodio è breve e disegnato a mano su una lavagna, passo dopo passo. Nuovi episodi escono regolarmente.",
    visit: "Vai al canale", sub: "Iscriviti", eps: "Episodi", watch: "Guarda",
  },
  zh: {
    name: "Kan Ezay 频道",
    intro: "Kan Ezay 是一个用埃及阿拉伯语讲述早期人类日常生活的 YouTube 频道：睡觉、吃饭、说话、耕种与贸易。它是 Historica 的视频伙伴。",
    who: "频道面向所有对历史好奇的人，不需要任何专业背景。语言是简单的埃及日常阿拉伯语，大人孩子都适合。",
    format: "每集都很短，在白板上手绘，一步一步呈现内容。新剧集定期更新。",
    visit: "访问频道", sub: "订阅", eps: "剧集", watch: "观看",
  },
  hi: {
    name: "Kan Ezay चैनल",
    intro: "Kan Ezay मिस्री अरबी में एक YouTube चैनल है जो बताता है कि शुरुआती इंसान कैसे जीते थे: सोना, खाना, बोलना, खेती और व्यापार। यह Historica का वीडियो साथी है।",
    who: "चैनल इतिहास में दिलचस्पी रखने वाले हर व्यक्ति के लिए है, किसी पृष्ठभूमि की ज़रूरत नहीं। भाषा सरल रोज़मर्रा की मिस्री अरबी है, बड़ों और बच्चों दोनों के लिए।",
    format: "हर एपिसोड छोटा होता है और व्हाइटबोर्ड पर हाथ से कदम-दर-कदम बनाया जाता है। नए एपिसोड नियमित रूप से आते हैं।",
    visit: "चैनल देखें", sub: "सब्सक्राइब करें", eps: "एपिसोड", watch: "देखें",
  },
  pt: {
    name: "Canal Kan Ezay",
    intro: "Kan Ezay é um canal do YouTube em árabe egípcio sobre como viviam os primeiros humanos: dormir, comer, falar, cultivar e comerciar. É o companheiro em vídeo de Historica.",
    who: "O canal é para qualquer pessoa curiosa sobre história, sem precisar de conhecimento prévio. A língua é o árabe egípcio simples do dia a dia, para adultos e crianças.",
    format: "Cada episódio é curto e desenhado à mão num quadro branco, passo a passo. Novos episódios saem regularmente.",
    visit: "Ver o canal", sub: "Inscrever-se", eps: "Episódios", watch: "Assistir",
  },
  ru: {
    name: "Канал Kan Ezay",
    intro: "Kan Ezay — канал на YouTube на египетском арабском о повседневной жизни первых людей: сон, еда, речь, земледелие и обмен. Это видео-спутник Historica.",
    who: "Канал для всех, кто интересуется историей, без подготовки. Язык — простой разговорный египетский арабский, подходит взрослым и детям.",
    format: "Каждый выпуск короткий и рисуется от руки на белой доске, шаг за шагом. Новые выпуски выходят регулярно.",
    visit: "Открыть канал", sub: "Подписаться", eps: "Выпуски", watch: "Смотреть",
  },
  bn: {
    name: "Kan Ezay চ্যানেল",
    intro: "Kan Ezay মিশরীয় আরবিতে একটি ইউটিউব চ্যানেল, যা বলে আদিম মানুষ কীভাবে বাঁচত: ঘুম, খাবার, কথা, চাষ ও বাণিজ্য। এটি Historica-র ভিডিও সঙ্গী।",
    who: "ইতিহাসে কৌতূহলী সবার জন্য চ্যানেলটি, কোনো পূর্বজ্ঞান লাগে না। ভাষা সহজ দৈনন্দিন মিশরীয় আরবি, বড় ও ছোট সবার উপযোগী।",
    format: "প্রতিটি পর্ব ছোট এবং হোয়াইটবোর্ডে হাতে আঁকা, ধাপে ধাপে। নতুন পর্ব নিয়মিত আসে।",
    visit: "চ্যানেল দেখুন", sub: "সাবস্ক্রাইব", eps: "পর্ব", watch: "দেখুন",
  },
  id: {
    name: "Kanal Kan Ezay",
    intro: "Kan Ezay adalah kanal YouTube berbahasa Arab Mesir tentang kehidupan sehari-hari manusia purba: tidur, makan, berbicara, bercocok tanam, dan berdagang. Kanal ini pendamping video Historica.",
    who: "Kanal ini untuk siapa saja yang penasaran dengan sejarah, tanpa perlu latar belakang khusus. Bahasanya Arab Mesir sederhana sehari-hari, cocok untuk dewasa dan anak-anak.",
    format: "Setiap episode pendek dan digambar tangan di papan tulis, langkah demi langkah. Episode baru terbit secara berkala.",
    visit: "Kunjungi kanal", sub: "Berlangganan", eps: "Episode", watch: "Tonton",
  },
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  const t = T[lang] ?? T.en;
  return { title: t.name, description: t.intro, alternates: alternatesFor(lang as Lang, "/kan-ezay") };
}

export default async function KanEzay({ params }: P) {
  const { lang: raw } = await params;
  if (!isLang(raw)) return null;
  const lang = raw;
  const dict = getDictionary(lang);
  const t = T[lang] ?? T.en;
  return (
    <>
      <Breadcrumbs label={dict.breadcrumb.label} items={[{ label: dict.breadcrumb.home, href: `/${lang}/` }, { label: t.name }]} />
      <h1 className="mt-4 font-display text-4xl font-bold">{t.name}</h1>
      <p className="prose-text mt-4 text-lg">{t.intro}</p>
      <p className="prose-text mt-4">{t.who}</p>
      <p className="prose-text mt-4">{t.format}</p>
      <p className="mt-5 flex flex-wrap gap-3">
        <a href={KAN_EZAY_CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line bg-surface px-4 py-2 font-bold hover:border-lapis">{t.visit}</a>
        <a href={KAN_EZAY_SUBSCRIBE} target="_blank" rel="noopener noreferrer" className="rounded-md bg-lapis px-4 py-2 font-bold text-white hover:opacity-90">{t.sub}</a>
      </p>
      <h2 className="mt-10 font-display text-2xl font-bold">{t.eps}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {kanEzayPublished.map((e) => (
          <li key={e.n} className="rounded-md border border-line bg-surface p-4">
            <p className="text-sm text-muted">{e.n} · {lang === "ar" ? e.topicAr : e.topicEn}</p>
            <Link href={`/${lang}/kan-ezay/${e.n}/`} lang="ar" dir="rtl" className="mt-1 block font-display text-lg font-bold hover:text-lapis">{e.title}</Link>
            {e.url ? (
              <a href={e.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-lapis underline underline-offset-4">{t.watch}</a>
            ) : null}
          </li>
        ))}
      </ul>
    </>
  );
}
