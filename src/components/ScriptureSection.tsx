import { useMemo, useState } from 'react';
import { BookOpen, Check, Pin, Search } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { getLocalizedScriptures } from '../i18n/contentTranslations';
import { ScriptureVerse } from '../types/holdfirm';

interface ScriptureSectionProps {
  anchorVerseId: string;
  onPinVerse: (id: string) => void;
}

type ThemeFilter = 'all' | ScriptureVerse['theme'];

export function ScriptureSection({
  anchorVerseId,
  onPinVerse,
}: ScriptureSectionProps) {
  const { language, t } = useLanguage();
  const [filter, setFilter] = useState<ThemeFilter>('all');
  const [query, setQuery] = useState('');

  const localizedScriptures = useMemo(
    () => getLocalizedScriptures(language),
    [language]
  );

  const filters: { id: ThemeFilter; label: string }[] = [
    { id: 'all', label: t('allPassages') },
    { id: 'strength', label: t('themeStrength') },
    { id: 'focus', label: t('themeFocus') },
    { id: 'peace', label: t('themePeace') },
    { id: 'renewal', label: t('themeRenewal') },
  ];

  const themeLabels: Record<ScriptureVerse['theme'], string> = {
    strength: t('themeStrength'),
    focus: t('themeFocus'),
    peace: t('themePeace'),
    renewal: t('themeRenewal'),
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return localizedScriptures.filter((verse) => {
      const matchesTheme = filter === 'all' || verse.theme === filter;
      const matchesQuery =
        !q ||
        verse.text.toLowerCase().includes(q) ||
        verse.ref.toLowerCase().includes(q);
      return matchesTheme && matchesQuery;
    });
  }, [localizedScriptures, filter, query]);

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.06] pb-4">
        <h1 className="font-display text-2xl font-medium tracking-tight text-[#F4F5F7]">
          {t('scriptureTitle')}
        </h1>
        <p className="mt-1 text-xs text-[#9BA3B0]">
          {t('scriptureSubtitle')}
        </p>
      </div>

      {/* Controls Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label={t('scriptureTitle')}
          className="flex flex-wrap items-center gap-1 rounded-xl border border-white/[0.07] bg-[var(--hf-surface)] p-1"
        >
          {filters.map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                    : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-1/2 start-3 size-4 -translate-y-1/2 text-[#9BA3B0]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchScripturePlaceholder')}
            aria-label={t('searchScripturePlaceholder')}
            className="min-h-[42px] w-full rounded-xl border border-white/[0.08] bg-[var(--hf-surface)] py-2 pe-3 ps-9 text-sm text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-[#E07A2F] focus:outline-none"
          />
        </div>
      </div>

      {/* Passages Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-10 text-center">
          <BookOpen className="mx-auto size-6 text-[#9BA3B0]" />
          <p className="mt-3 text-sm font-medium text-[#F4F5F7]">
            {t('noPassagesFound')}
          </p>
          <p className="mt-1 text-xs text-[#9BA3B0]">
            {t('noPassagesHint')}
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-4 min-h-[40px] rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-4 py-2 text-xs font-medium text-[#F4F5F7] hover:bg-[var(--hf-surface-hover)]"
          >
            {t('resetFilters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((verse) => {
            const isPinned = verse.id === anchorVerseId;
            return (
              <article
                key={verse.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isPinned
                    ? 'border-[#E07A2F]/50 bg-[var(--hf-surface-elevated)]'
                    : 'border-white/[0.08] bg-[var(--hf-surface)]'
                }`}
              >
                <div>
                  <p className="text-xs font-medium text-[#9BA3B0]">
                    {themeLabels[verse.theme]} · {verse.ref}
                  </p>
                  <p className="font-display mt-3 text-base leading-relaxed text-[#F4F5F7] italic">
                    “{verse.text}”
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-end border-t border-white/[0.06] pt-3">
                  <button
                    type="button"
                    onClick={() => onPinVerse(verse.id)}
                    className={`flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      isPinned
                        ? 'text-[#E07A2F]'
                        : 'text-[#9BA3B0] hover:bg-white/[0.05] hover:text-[#F4F5F7]'
                    }`}
                  >
                    {isPinned ? (
                      <>
                        <Check className="size-3.5" />
                        <span>{t('pinnedToOverview')}</span>
                      </>
                    ) : (
                      <>
                        <Pin className="size-3.5" />
                        <span>{t('pinToOverview')}</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
