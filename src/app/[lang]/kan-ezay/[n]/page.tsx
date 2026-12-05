import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, isLang, type Lang } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import Breadcrumbs from "@/components/Breadcrumbs";
import { KAN_EZAY_CHANNEL, KAN_EZAY_SUBSCRIBE, kanEzayEpisodes, kanEzayPublished } from "@/data/kanezay";
import { detailMetadata } from "@/lib/seo";

type P = { params: Promise<{ lang: string; n: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.flatMap((lang) => kanEzayPublished.map((e) => ({ lang, n: String(e.n) })));
}

type Strings = { watch: string; sub: string; visit: string; sources: string; next: string; prev: string; all: string; soon: string; summary: string; section: string };

const T: Record<string, Strings> = {
  ar: { watch: "شاهد الحلقة", sub: "اشترك في القناة", visit: "زيارة القناة", sources: "المصادر", next: "الحلقة التالية", prev: "الحلقة السابقة", all: "كل الحلقات", soon: "الحلقة دي لسه هتنزل على القناة، تابعنا علشان توصلك أول ما تنشر.", summary: "الملخص", section: "قناة كان ازاي" },
  en: { watch: "Watch the episode", sub: "Subscribe", visit: "Visit the channel", sources: "Sources", next: "Next episode", prev: "Previous episode", all: "All episodes", soon: "This episode is coming soon to the channel; subscribe to catch it when it drops.", summary: "Summary", section: "Kan Ezay channel" },
  de: { watch: "Folge ansehen", sub: "Abonnieren", visit: "Kanal besuchen", sources: "Quellen", next: "Nächste Folge", prev: "Vorherige Folge", all: "Alle Folgen", soon: "Diese Folge erscheint in Kürze auf dem Kanal.", summary: "Zusammenfassung", section: "Kanal Kan Ezay" },
  fr: { watch: "Regarder l'épisode", sub: "S'abonner", visit: "Voir la chaîne", sources: "Sources", next: "Épisode suivant", prev: "Épisode précédent", all: "Tous les épisodes", soon: "Cet épisode arrive bientôt sur la chaîne.", summary: "Résumé", section: "Chaîne Kan Ezay" },
  es: { watch: "Ver el episodio", sub: "Suscribirse", visit: "Ver el canal", sources: "Fuentes", next: "Episodio siguiente", prev: "Episodio anterior", all: "Todos los episodios", soon: "Este episodio llegará pronto al canal.", summary: "Resumen", section: "Canal Kan Ezay" },
  it: { watch: "Guarda l'episodio", sub: "Iscriviti", visit: "Vai al canale", sources: "Fonti", next: "Episodio successivo", prev: "Episodio precedente", all: "Tutti gli episodi", soon: "Questo episodio arriverà presto sul canale.", summary: "Riassunto", section: "Canale Kan Ezay" },
  zh: { watch: "观看本集", sub: "订阅", visit: "访问频道", sources: "来源", next: "下一集", prev: "上一集", all: "全部剧集", soon: "本集即将在频道上线。", summary: "摘要", section: "Kan Ezay 频道" },
  hi: { watch: "एपिसोड देखें", sub: "सब्सक्राइब करें", visit: "चैनल देखें", sources: "स्रोत", next: "अगला एपिसोड", prev: "पिछला एपिसोड", all: "सभी एपिसोड", soon: "यह एपिसोड जल्द ही चैनल पर आएगा।", summary: "सारांश", section: "Kan Ezay चैनल" },
  pt: { watch: "Assistir ao episódio", sub: "Inscrever-se", visit: "Ver o canal", sources: "Fontes", next: "Próximo episódio", prev: "Episódio anterior", all: "Todos os episódios", soon: "Este episódio chega em breve ao canal.", summary: "Resumo", section: "Canal Kan Ezay" },
  ru: { watch: "Смотреть выпуск", sub: "Подписаться", visit: "Открыть канал", sources: "Источники", next: "Следующий выпуск", prev: "Предыдущий выпуск", all: "Все выпуски", soon: "Этот выпуск скоро выйдет на канале.", summary: "Кратко", section: "Канал Kan Ezay" },
  bn: { watch: "পর্বটি দেখুন", sub: "সাবস্ক্রাইব", visit: "চ্যানেল দেখুন", sources: "উৎস", next: "পরের পর্ব", prev: "আগের পর্ব", all: "সব পর্ব", soon: "এই পর্বটি শীঘ্রই চ্যানেলে আসছে।", summary: "সারসংক্ষেপ", section: "Kan Ezay চ্যানেল" },
  id: { watch: "Tonton episode", sub: "Berlangganan", visit: "Kunjungi kanal", sources: "Sumber", next: "Episode berikutnya", prev: "Episode sebelumnya", all: "Semua episode", soon: "Episode ini segera hadir di kanal.", summary: "Ringkasan", section: "Kanal Kan Ezay" },
};

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang, n } = await params;
  const ep = kanEzayEpisodes.find((e) => e.n === Number(n));
  if (!ep || !ep.url || !isLang(lang)) return {};
  const t = T[lang] ?? T.en;
  const description = lang === "ar" ? ep.summaryAr : ep.summaryEn;
  return detailMetadata({ lang, path: `/kan-ezay/${ep.n}`, title: `${ep.title} | ${t.section}`, description, draft: false });
}

export default async function KanEzayEpisode({ params }: P) {
  const { lang: raw, n } = await params;
  if (!isLang(raw)) notFound();
  const ep = kanEzayEpisodes.find((e) => e.n === Number(n));
  if (!ep || !ep.url) notFound();
  const lang: Lang = raw;
  const dict = getDictionary(lang);
  const t = T[lang] ?? T.en;
  const summary = lang === "ar" ? ep.summaryAr : ep.summaryEn;
  const prev = [...kanEzayPublished].reverse().find((e) => e.n < ep.n);
  const next = kanEzayPublished.find((e) => e.n > ep.n);
  return (
    <>
      <Breadcrumbs label={dict.breadcrumb.label} items={[{ label: dict.breadcrumb.home, href: `/${lang}/` }, { label: t.section, href: `/${lang}/kan-ezay/` }, { label: `${ep.n}. ${lang === "ar" ? ep.topicAr : ep.topicEn}` }]} />
      <article className="mt-4">
        <p className="text-sm text-muted">#{ep.n} · {lang === "ar" ? ep.topicAr : ep.topicEn}</p>
        <h1 lang="ar" dir="rtl" className="mt-1 font-display text-3xl font-bold sm:text-4xl">{ep.title}</h1>
        <p className="mt-5 flex flex-wrap gap-3">
          {ep.url ? (
            <a href={ep.url} target="_blank" rel="noopener noreferrer" className="rounded-md bg-lapis px-4 py-2 font-bold text-white hover:opacity-90">{t.watch}</a>
          ) : (
            <span className="rounded-md border border-line bg-surface px-4 py-2 text-sm text-muted">{t.soon}</span>
          )}
          <a href={KAN_EZAY_CHANNEL} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line bg-surface px-4 py-2 font-bold hover:border-lapis">{t.visit}</a>
          <a href={KAN_EZAY_SUBSCRIBE} target="_blank" rel="noopener noreferrer" className="rounded-md border border-line bg-surface px-4 py-2 font-bold hover:border-lapis">{t.sub}</a>
        </p>
        <h2 className="mt-8 font-display text-xl font-bold">{t.summary}</h2>
        <p className="prose-text mt-3">{summary}</p>
        {ep.chapters ? (
          <>
            <h2 className="mt-8 font-display text-xl font-bold">{lang === "ar" ? "محتوى الحلقة" : "Chapters"}</h2>
            <ol lang="ar" dir="rtl" className="mt-3 space-y-1">
              {ep.chapters.map(([time, label]) => (
                <li key={time}><span className="text-muted" dir="ltr">{time}</span> {label}</li>
              ))}
            </ol>
          </>
        ) : null}
        <h2 className="mt-8 font-display text-xl font-bold">{t.sources}</h2>
        <ul className="mt-3 list-disc space-y-1 ps-6">
          {ep.sources.map((s) => (
            <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-lapis underline underline-offset-4">{s.title}</a></li>
          ))}
        </ul>
        <nav className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-5 text-sm">
          {prev ? <Link href={`/${lang}/kan-ezay/${prev.n}/`} className="rounded-md border border-line px-3 py-2 hover:border-lapis">← {t.prev}: {lang === "ar" ? prev.topicAr : prev.topicEn}</Link> : null}
          <Link href={`/${lang}/kan-ezay/`} className="rounded-md border border-line px-3 py-2 hover:border-lapis">{t.all}</Link>
          {next ? <Link href={`/${lang}/kan-ezay/${next.n}/`} className="rounded-md border border-line px-3 py-2 hover:border-lapis">{t.next}: {lang === "ar" ? next.topicAr : next.topicEn} →</Link> : null}
        </nav>
      </article>
    </>
  );
}
