import { Globe } from 'lucide-react';
import { LANGUAGES, LanguageCode } from '../i18n';
import { useLanguage } from '../contexts/LanguageContext';

interface LanguageSelectorProps {
  variant?: 'compact' | 'full';
}

export function LanguageSelector({ variant = 'compact' }: LanguageSelectorProps) {
  const { language, meta, setLanguage, t } = useLanguage();

  if (variant === 'full') {
    return (
      <div className="relative">
        <Globe className="pointer-events-none absolute top-1/2 start-3.5 size-4 -translate-y-1/2 text-[#E07A2F]" />
        <select
          aria-label={t('selectLanguageAria')}
          value={language}
          onChange={(e) => setLanguage(e.target.value as LanguageCode)}
          className="min-h-[44px] w-full rounded-xl border border-white/[0.1] bg-[var(--hf-bg)] py-2.5 ps-10 pe-4 text-xs font-medium text-[#F4F5F7] focus:border-[#E07A2F] focus:outline-none"
        >
          {LANGUAGES.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.nativeName} · {lang.englishName}
            </option>
          ))}
        </select>
      </div>
    );
  }

  return (
    <label className="relative flex items-center shrink-0">
      <Globe className="pointer-events-none absolute start-2.5 size-3.5 text-[#E07A2F]" />
      <select
        aria-label={t('selectLanguageAria')}
        title={`${t('languageLabel')}: ${meta.nativeName}`}
        value={language}
        onChange={(e) => setLanguage(e.target.value as LanguageCode)}
        className="min-h-[36px] max-w-[118px] cursor-pointer rounded-lg border border-white/[0.08] bg-[var(--hf-surface-elevated)] py-1.5 ps-7 pe-2 text-xs font-medium text-[#D0D5DD] whitespace-nowrap transition-colors hover:bg-[var(--hf-surface-hover)] hover:text-[#F4F5F7] focus:border-[#E07A2F] focus:outline-none sm:max-w-[145px]"
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.nativeName}
          </option>
        ))}
      </select>
    </label>
  );
}
