import { Contrast } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { TranslationDict } from '../i18n';
import { ActiveView, ThemePalette } from '../types/holdfirm';
import { LanguageSelector } from './LanguageSelector';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  activeView: ActiveView;
  palette: ThemePalette;
  onTogglePalette: () => void;
  onSelectView: (view: ActiveView) => void;
  onOpenUrgeSurf: () => void;
}

const NAV_ITEMS: { id: ActiveView; labelKey: keyof TranslationDict }[] = [
  { id: 'overview', labelKey: 'navOverview' },
  { id: 'patterns', labelKey: 'navPatterns' },
  { id: 'scripture', labelKey: 'navScripture' },
  { id: 'pricing', labelKey: 'navPricing' },
  { id: 'backup', labelKey: 'navBackup' },
  { id: 'account', labelKey: 'navAccount' },
];

export function TopBar({
  activeView,
  palette,
  onTogglePalette,
  onSelectView,
  onOpenUrgeSurf,
}: TopBarProps) {
  const { t } = useLanguage();
  const paletteLabel =
    palette === 'midnight' ? t('themeMidnight') : t('themeCharcoal');
  const nextLabel =
    palette === 'midnight' ? t('themeCharcoal') : t('themeMidnight');

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[var(--hf-header-bg)] pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-5 lg:gap-8 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onSelectView('overview')}
          className="font-display text-lg font-semibold tracking-tight text-[#F4F5F7] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E07A2F]"
        >
          HOLDFIRM
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E07A2F] ${
                  isActive
                    ? 'text-[#F4F5F7]'
                    : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
                }`}
              >
                {t(item.labelKey)}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#E07A2F]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language + PWA Install + Theme Switcher + Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSelector variant="compact" />
          <PWAInstallButton />

          <button
            type="button"
            onClick={onTogglePalette}
            aria-label={t('switchThemeAria', { next: nextLabel })}
            title={t('switchThemeAria', { next: nextLabel })}
            className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[var(--hf-surface-elevated)] px-2.5 sm:px-3 py-1.5 text-xs font-medium text-[#D0D5DD] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--hf-surface-hover)] hover:text-[#F4F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07A2F]"
          >
            <Contrast className="size-3.5 text-[#E07A2F]" />
            <span className="hidden sm:inline">{paletteLabel}</span>
          </button>

          <button
            type="button"
            onClick={onOpenUrgeSurf}
            className="ember-gradient rounded-lg px-3.5 sm:px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07A2F]"
          >
            {t('urgeSurfCta')}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile navigation"
        className="flex md:hidden items-center justify-between border-t border-white/[0.05] px-3 py-1.5 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`min-h-[36px] px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-[#E07A2F]'
                  : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
              }`}
            >
              {t(item.labelKey)}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
