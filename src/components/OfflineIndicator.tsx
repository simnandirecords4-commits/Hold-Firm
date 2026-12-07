import { WifiOff } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();
  const { t } = useLanguage();

  if (isOnline) {
    return null;
  }

  return (
    <div
      role="status"
      className="fixed bottom-20 start-5 z-40 flex items-center gap-2 rounded-xl border border-amber-500/40 bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-amber-200 shadow-lg shadow-black/40"
    >
      <WifiOff className="size-3.5 shrink-0 text-[#E07A2F]" />
      <span>{t('offlineBanner')}</span>
    </div>
  );
}
