import { EULA_URL, SUPPORT_EMAIL } from "../config";
import type { Dictionary, Language } from "./types";
import { de } from "./de";
import { en } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { nl } from "./nl";
import { ptBR } from "./ptBR";
import { tr } from "./tr";
import { zhHans } from "./zhHans";

const TOKENS: Record<string, string> = { email: SUPPORT_EMAIL, eula: EULA_URL };

/** Replaces `{email}` and `{eula}` in every string of a dictionary. */
function fill<T>(value: T): T {
  if (typeof value === "string") return value.replace(/\{(email|eula)\}/g, (_m, key: string) => TOKENS[key]) as T;
  if (Array.isArray(value)) return value.map(fill) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, fill(entry)])) as T;
  }
  return value;
}

/** No React, no browser APIs: the build (vite.config.ts) reads these too, to write each language's page titles and descriptions. */
export const DICTIONARIES: Record<Language, Dictionary> = {
  en: fill(en),
  tr: fill(tr),
  de: fill(de),
  fr: fill(fr),
  es: fill(es),
  it: fill(it),
  "pt-BR": fill(ptBR),
  nl: fill(nl),
  ja: fill(ja),
  ko: fill(ko),
  "zh-Hans": fill(zhHans),
};
