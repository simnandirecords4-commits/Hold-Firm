import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  getLanguageMeta,
  LanguageCode,
  LanguageMeta,
  loadLanguage,
  saveLanguage,
  translate,
  TRANSLATIONS,
  TranslationDict,
} from '../i18n';

interface LanguageContextValue {
  language: LanguageCode;
  meta: LanguageMeta;
  setLanguage: (code: LanguageCode) => void;
  t: (key: keyof TranslationDict, vars?: Record<string, string | number>) => string;
  dict: TranslationDict;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(() =>
    loadLanguage()
  );

  const meta = useMemo(() => getLanguageMeta(language), [language]);

  useEffect(() => {
    document.documentElement.lang = meta.code;
    document.documentElement.dir = meta.dir;
    saveLanguage(language);
  }, [language, meta]);

  const setLanguage = useCallback((code: LanguageCode) => {
    setLanguageState(code);
  }, []);

  const t = useCallback(
    (key: keyof TranslationDict, vars?: Record<string, string | number>) =>
      translate(language, key, vars),
    [language]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      meta,
      setLanguage,
      t,
      dict: TRANSLATIONS[language] ?? TRANSLATIONS.en,
    }),
    [language, meta, setLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
