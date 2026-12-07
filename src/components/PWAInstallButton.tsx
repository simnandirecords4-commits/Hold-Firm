import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { t } = useLanguage();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        aria-label={t('installAppAria')}
        className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E07A2F]/40 bg-[var(--hf-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[#F7B277] whitespace-nowrap shrink-0 transition-colors hover:border-[#E07A2F] hover:bg-[var(--hf-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07A2F]"
      >
        <Download className="size-3.5 text-[#E07A2F]" />
        <span>{t('installApp')}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label={t('installAppAria')}
          className="flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E07A2F]/40 bg-[var(--hf-surface-elevated)] px-3 py-1.5 text-xs font-medium text-[#F7B277] whitespace-nowrap shrink-0 transition-colors hover:border-[#E07A2F] hover:bg-[var(--hf-surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07A2F]"
        >
          <Download className="size-3.5 text-[#E07A2F]" />
          <span>{t('installShort')}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-pwa-guide-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-sm"
          >
            <div className="w-full max-w-sm rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-pwa-guide-title"
                  className="font-display text-lg font-medium text-[#F4F5F7]"
                >
                  {t('iosGuideTitle')}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t('gotIt')}
                  className="flex size-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[var(--hf-surface-elevated)] text-[#9BA3B0] hover:text-[#F4F5F7]"
                >
                  <X className="size-4" />
                </button>
              </div>

              <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#D0D5DD]">
                <li className="flex items-start gap-2">
                  <span className="font-mono font-semibold text-[#E07A2F]">1.</span>
                  <span>
                    {t('iosStep1Prefix')}{' '}
                    <strong className="inline-flex items-center gap-1 text-[#F4F5F7]">
                      <Share className="inline size-3 text-[#E07A2F]" />
                    </strong>{' '}
                    {t('iosStep1Suffix')}
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-semibold text-[#E07A2F]">2.</span>
                  <span>
                    {t('iosStep2Prefix')}{' '}
                    <strong className="text-[#F4F5F7]">{t('iosStep2Highlight')}</strong>
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-mono font-semibold text-[#E07A2F]">3.</span>
                  <span>{t('iosStep3')}</span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="ember-gradient mt-5 min-h-[42px] w-full rounded-xl px-4 py-2 text-xs font-semibold text-white"
              >
                {t('gotIt')}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
