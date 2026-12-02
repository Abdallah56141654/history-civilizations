import type { Metadata } from "next";
import { isLang, type Lang } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternatesFor } from "@/lib/site";
import Breadcrumbs from "@/components/Breadcrumbs";
import { KAN_EZAY_CHANNEL, KAN_EZAY_SUBSCRIBE, kanEzayEpisodes } from "@/data/kanezay";

type P = { params: Promise<{ lang: string }> };

const T: Record<string, { name: string; intro: string; visit: string; sub: string; eps: string; watch: string }> = {
  ar: { name: "قناة كان ازاي", intro: "قناة يوتيوب بالمصري بتحكي كان ازاي الإنسان القديم بيعيش: ينام ويأكل ويتكلم ويزرع ويتاجر. كل حلقة قصيرة وبالسبورة واليد.", visit: "زيارة القناة", sub: "اشترك", eps: "الحلقات", watch: "شاهد" },
  en: { name: "Kan Ezay channel", intro: "An Egyptian Arabic YouTube channel on how early humans lived: sleeping, eating, speaking, farming and trading. Each episode is short and drawn on a whiteboard.", visit: "Visit the channel", sub: "Subscribe", eps: "Episodes", watch: "Watch" },
  de: { name: "Kanal Kan Ezay", intro: "YouTube-Kanal auf ägyptischem Arabisch über das Leben der frühen Menschen. Kurze Folgen, gezeichnet auf einem Whiteboard.", visit: "Kanal besuchen", sub: "Abonnieren", eps: "Folgen", watch: "Ansehen" },
  fr: { name: "Chaîne Kan Ezay", intro: "Chaîne YouTube en arabe égyptien sur la vie des premiers humains. Épisodes courts dessinés sur un tableau blanc.", visit: "Voir la chaîne", sub: "S'abonner", eps: "Épisodes", watch: "Regarder" },
  es: { name: "Canal Kan Ezay", intro: "Canal de YouTube en árabe egipcio sobre cómo vivían los primeros humanos. Episodios cortos dibujados en una pizarra.", visit: "Ver el canal", sub: "Suscribirse", eps: "Episodios", watch: "Ver" },
  it: { name: "Canale Kan Ezay", intro: "Canale YouTube in arabo egiziano su come vivevano i primi esseri umani. Episodi brevi disegnati su una lavagna.", visit: "Vai al canale", sub: "Iscriviti", eps: "Episodi", watch: "Guarda" },
  zh: { name: "Kan Ezay 频道", intro: "用埃及阿拉伯语讲述早期人类生活的 YouTube 频道。每集很短，在白板上手绘。", visit: "访问频道", sub: "订阅", eps: "剧集", watch: "观看" },
  hi: { name: "Kan Ezay चैनल", intro: "मिस्री अरबी में शुरुआती इंसानों के जीवन पर YouTube चैनल। हर एपिसोड छोटा है और व्हाइटबोर्ड पर बना है।", visit: "चैनल देखें", sub: "सब्सक्राइब करें", eps: "एपिसोड", watch: "देखें" },
  pt: { name: "Canal Kan Ezay", intro: "Canal do YouTube em árabe egípcio sobre como viviam os primeiros humanos. Episódios curtos desenhados num quadro branco.", visit: "Ver o canal", sub: "Inscrever-se", eps: "Episódios", watch: "Assistir" },
  ru: { name: "Канал Kan Ezay", intro: "Канал на YouTube на египетском арабском о жизни первых людей. Короткие выпуски, нарисованные на доске.", visit: "Открыть канал", sub: "Подписаться", eps: "Выпуски", watch: "Смотреть" },
  bn: { name: "Kan Ezay চ্যানেল", intro: "মিশরীয় আরবিতে আদিম মানুষের জীবন নিয়ে ইউটিউব চ্যানেল। প্রতিটি পর্ব ছোট ও হোয়াইটবোর্ডে আঁকা।", visit: "চ্যানেল দেখুন", sub: "সাবস্ক্রাইব", eps: "পর্ব", watch: "দেখুন" },
  id: { name: "Kanal Kan Ezay", intro: "Kanal YouTube berbahasa Arab Mesir tentang kehidupan manusia purba. Episode pendek yang digambar di papan tulis.", visit: "Kunjungi kanal", sub: "Berlangganan", eps: "Episode", watch: "Tonton" },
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
      <p className="mt-5 flex flex-wrap gap-3">
        <a href={KAN_EZAY_CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line bg-surface px-4 py-2 font-bold hover:border-lapis">{t.visit}</a>
        <a href={KAN_EZAY_SUBSCRIBE} target="_blank" rel="noopener noreferrer" className="rounded-md bg-lapis px-4 py-2 font-bold text-white hover:opacity-90">{t.sub}</a>
      </p>
      <h2 className="mt-10 font-display text-2xl font-bold">{t.eps}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {kanEzayEpisodes.map((e) => (
          <li key={e.n} className="rounded-md border border-line bg-surface p-4">
            <p className="text-sm text-muted">{e.n} · {lang === "ar" ? e.topicAr : e.topicEn}</p>
            <a href={e.url} target="_blank" rel="noopener noreferrer" lang="ar" dir="rtl" className="mt-1 block font-display text-lg font-bold hover:text-lapis">{e.title}</a>
            <a href={e.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-lapis underline underline-offset-4">{t.watch}</a>
          </li>
        ))}
      </ul>
    </>
  );
}
