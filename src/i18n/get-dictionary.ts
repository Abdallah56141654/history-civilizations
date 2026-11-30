import en from "./dictionaries/en.json";
import ar from "./dictionaries/ar.json";
import de from "./dictionaries/de.json";
import fr from "./dictionaries/fr.json";
import es from "./dictionaries/es.json";
import it from "./dictionaries/it.json";
import zh from "./dictionaries/zh.json";
import hi from "./dictionaries/hi.json";
import pt from "./dictionaries/pt.json";
import ru from "./dictionaries/ru.json";
import bn from "./dictionaries/bn.json";
import id from "./dictionaries/id.json";
import type { Lang } from "./config";

export type Dictionary = typeof en;

const dictionaries: Record<Lang, Dictionary> = { en, ar, de, fr, es, it, zh, hi, pt, ru, bn, id };

export function getDictionary(lang: Lang): Dictionary {
  return dictionaries[lang];
}
