import { LanguageCode, LanguageMeta } from './types';

export const LANGUAGE_STORAGE_KEY = 'holdfirm:language:v1';

export const LANGUAGES: LanguageMeta[] = [
  {
    code: 'en',
    nativeName: 'English',
    englishName: 'English',
    locale: 'en-US',
    dir: 'ltr',
  },
  {
    code: 'es',
    nativeName: 'Español',
    englishName: 'Spanish',
    locale: 'es-ES',
    dir: 'ltr',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    englishName: 'French',
    locale: 'fr-FR',
    dir: 'ltr',
  },
  {
    code: 'pt',
    nativeName: 'Português',
    englishName: 'Portuguese',
    locale: 'pt-BR',
    dir: 'ltr',
  },
  {
    code: 'de',
    nativeName: 'Deutsch',
    englishName: 'German',
    locale: 'de-DE',
    dir: 'ltr',
  },
  {
    code: 'it',
    nativeName: 'Italiano',
    englishName: 'Italian',
    locale: 'it-IT',
    dir: 'ltr',
  },
  {
    code: 'nl',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    locale: 'nl-NL',
    dir: 'ltr',
  },
  {
    code: 'pl',
    nativeName: 'Polski',
    englishName: 'Polish',
    locale: 'pl-PL',
    dir: 'ltr',
  },
  {
    code: 'ru',
    nativeName: 'Русский',
    englishName: 'Russian',
    locale: 'ru-RU',
    dir: 'ltr',
  },
  {
    code: 'tr',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    locale: 'tr-TR',
    dir: 'ltr',
  },
  {
    code: 'ar',
    nativeName: 'العربية',
    englishName: 'Arabic',
    locale: 'ar-SA',
    dir: 'rtl',
  },
  {
    code: 'hi',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    locale: 'hi-IN',
    dir: 'ltr',
  },
  {
    code: 'zh',
    nativeName: '中文',
    englishName: 'Chinese',
    locale: 'zh-CN',
    dir: 'ltr',
  },
  {
    code: 'ja',
    nativeName: '日本語',
    englishName: 'Japanese',
    locale: 'ja-JP',
    dir: 'ltr',
  },
  {
    code: 'ko',
    nativeName: '한국어',
    englishName: 'Korean',
    locale: 'ko-KR',
    dir: 'ltr',
  },
  {
    code: 'id',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    locale: 'id-ID',
    dir: 'ltr',
  },
  {
    code: 'vi',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    locale: 'vi-VN',
    dir: 'ltr',
  },
  {
    code: 'af',
    nativeName: 'Afrikaans',
    englishName: 'Afrikaans',
    locale: 'af-ZA',
    dir: 'ltr',
  },
  {
    code: 'zu',
    nativeName: 'isiZulu',
    englishName: 'Zulu',
    locale: 'zu-ZA',
    dir: 'ltr',
  },
  {
    code: 'sw',
    nativeName: 'Kiswahili',
    englishName: 'Swahili',
    locale: 'sw-KE',
    dir: 'ltr',
  },
];

const SUPPORTED_SET = new Set<string>(LANGUAGES.map((l) => l.code));

export function isSupportedLanguage(code: string | null | undefined): code is LanguageCode {
  return Boolean(code && SUPPORTED_SET.has(code));
}

export function getLanguageMeta(code: LanguageCode): LanguageMeta {
  return LANGUAGES.find((l) => l.code === code) ?? LANGUAGES[0];
}

export function detectBrowserLanguage(): LanguageCode {
  if (typeof navigator === 'undefined') return 'en';
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language];

  for (const raw of candidates) {
    if (!raw) continue;
    const normalized = raw.toLowerCase();
    const base = normalized.split('-')[0];
    if (isSupportedLanguage(normalized)) return normalized;
    if (isSupportedLanguage(base)) return base;
  }
  return 'en';
}

export function loadLanguage(): LanguageCode {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isSupportedLanguage(stored)) return stored;
  } catch {
    // Ignore storage errors
  }
  return detectBrowserLanguage();
}

export function saveLanguage(code: LanguageCode): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, code);
  } catch {
    // Ignore storage errors
  }
}
