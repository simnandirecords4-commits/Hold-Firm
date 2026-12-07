import { TranslationDict, LanguageCode } from './types';
import { TRANSLATIONS_PART_1 } from './translations/part1';
import { TRANSLATIONS_PART_2 } from './translations/part2';
import { TRANSLATIONS_PART_3 } from './translations/part3';
import { TRANSLATIONS_PART_4 } from './translations/part4';

export * from './types';
export * from './languages';

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  ...TRANSLATIONS_PART_1,
  ...TRANSLATIONS_PART_2,
  ...TRANSLATIONS_PART_3,
  ...TRANSLATIONS_PART_4,
};

export function translate(
  lang: LanguageCode,
  key: keyof TranslationDict,
  vars?: Record<string, string | number>
): string {
  const dict = TRANSLATIONS[lang] ?? TRANSLATIONS.en;
  let template = dict[key] ?? TRANSLATIONS.en[key] ?? String(key);
  if (!vars) return template;
  for (const [k, v] of Object.entries(vars)) {
    template = template.split(`{${k}}`).join(String(v));
  }
  return template;
}
