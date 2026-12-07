import { useCallback, useEffect, useState } from 'react';
import { Wind } from 'lucide-react';
import { AccountSection } from './components/AccountSection';
import { BackupSection } from './components/BackupSection';
import { LockdownOverlay } from './components/LockdownOverlay';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OverviewSection } from './components/OverviewSection';
import { PatternSection } from './components/PatternSection';
import { PricingSection } from './components/PricingSection';
import { ScriptureSection } from './components/ScriptureSection';
import { SlipConfirmModal } from './components/SlipConfirmModal';
import { TopBar } from './components/TopBar';
import { UrgeSurfModal } from './components/UrgeSurfModal';
import { useAuth } from './contexts/AuthContext';
import { useLanguage } from './contexts/LanguageContext';
import { getLocalizedScriptures } from './i18n/contentTranslations';
import {
  createInitialData,
  getCurrentStreak,
  loadAnchorVerseId,
  loadHoldfirmData,
  loadLockdownEnd,
  loadThemePalette,
  recordCleanDay,
  recordSlip,
  saveAcknowledgedMilestones,
  saveAnchorVerseId,
  saveDailyCheckIn,
  saveDailyIntention,
  saveHoldfirmData,
  saveLockdownEnd,
  saveThemePalette,
} from './lib/storage';
import { ActiveView, HoldfirmData, ThemePalette } from './types/holdfirm';

export default function App() {
  const { subscriptionStatus } = useAuth();
  const { language, t } = useLanguage();
  const [data, setData] = useState<HoldfirmData>(() => loadHoldfirmData());
  const [activeView, setActiveView] = useState<ActiveView>('overview');
  const [anchorVerseId, setAnchorVerseId] = useState<string>(() =>
    loadAnchorVerseId()
  );
  const [urgeSurfOpen, setUrgeSurfOpen] = useState(false);
  const [urgeSurfInitialMode, setUrgeSurfInitialMode] = useState<
    'timer' | 'breathing' | 'routine' | 'voice'
  >('timer');
  const [slipModalOpen, setSlipModalOpen] = useState(false);
  const [lockdownEnd, setLockdownEnd] = useState<number | null>(() =>
    loadLockdownEnd()
  );
  const [checkoutBanner, setCheckoutBanner] = useState<
    'success' | 'cancelled' | null
  >(null);
  const [checkoutSessionId, setCheckoutSessionId] = useState<string | null>(
    null
  );
  const [palette, setPalette] = useState<ThemePalette>(() =>
    loadThemePalette()
  );

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
    saveThemePalette(palette);
  }, [palette]);

  const handleTogglePalette = useCallback(() => {
    setPalette((prev) => (prev === 'midnight' ? 'charcoal' : 'midnight'));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkout = params.get('checkout');
    const sessionId = params.get('session_id');
    if (checkout === 'success' || checkout === 'cancelled') {
      setCheckoutBanner(checkout);
      if (sessionId) {
        setCheckoutSessionId(sessionId);
      }
      setActiveView('pricing');
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  useEffect(() => {
    saveHoldfirmData(data);
  }, [data]);

  const handleMarkCleanToday = useCallback(() => {
    setData((prev) => recordCleanDay(prev, new Date()));
  }, []);

  const handleStartLockdown = useCallback((minutes: number) => {
    const end = Date.now() + minutes * 60 * 1000;
    saveLockdownEnd(end);
    setLockdownEnd(end);
  }, []);

  const handleLockdownExpire = useCallback(() => {
    saveLockdownEnd(null);
    setLockdownEnd(null);
  }, []);

  const handleConfirmSlip = useCallback((checkInNote?: string) => {
    setData((prev) => recordSlip(prev, new Date(), checkInNote));
    setSlipModalOpen(false);
  }, []);

  const handleSaveCheckIn = useCallback((note: string) => {
    setData((prev) => saveDailyCheckIn(prev, note, new Date()));
  }, []);

  const handlePinVerse = useCallback((id: string) => {
    saveAnchorVerseId(id);
    setAnchorVerseId(id);
  }, []);

  const openUrgeSurf = useCallback(
    (mode: 'timer' | 'breathing' | 'routine' | 'voice' = 'timer') => {
      setUrgeSurfInitialMode(mode);
      setUrgeSurfOpen(true);
    },
    []
  );

  const isLocked = lockdownEnd !== null && lockdownEnd > Date.now();
  const currentStreak = getCurrentStreak(data, new Date());
  const localizedScriptures = getLocalizedScriptures(language);
  const anchorVerse =
    localizedScriptures.find((v) => v.id === anchorVerseId) ??
    localizedScriptures[0];

  return (
    <div className="min-h-screen bg-[var(--hf-bg)] text-[#F4F5F7] transition-colors">
      <TopBar
        activeView={activeView}
        palette={palette}
        onTogglePalette={handleTogglePalette}
        onSelectView={setActiveView}
        onOpenUrgeSurf={() => openUrgeSurf('timer')}
      />

      <main className="mx-auto max-w-7xl px-5 pt-7 pb-28 lg:px-10">
        {activeView === 'overview' && (
          <OverviewSection
            data={data}
            anchorVerseId={anchorVerseId}
            onMarkCleanToday={handleMarkCleanToday}
            onSaveCheckIn={handleSaveCheckIn}
            onStartLockdown={handleStartLockdown}
            onRequestSlip={() => setSlipModalOpen(true)}
            onNavigate={setActiveView}
            onOpenEmergencyRoutine={() => openUrgeSurf('routine')}
          />
        )}

        {activeView === 'patterns' && <PatternSection data={data} />}

        {activeView === 'scripture' && (
          <ScriptureSection
            anchorVerseId={anchorVerseId}
            onPinVerse={handlePinVerse}
          />
        )}

        {activeView === 'pricing' && (
          <PricingSection
            checkoutBanner={checkoutBanner}
            checkoutSessionId={checkoutSessionId}
            onDismissBanner={() => {
              setCheckoutBanner(null);
              setCheckoutSessionId(null);
            }}
          />
        )}

        {activeView === 'backup' && (
          <BackupSection data={data} onUpdateData={setData} />
        )}

        {activeView === 'account' && (
          <AccountSection
            data={data}
            onNavigate={setActiveView}
            onResetLocalData={() => {
              const fresh = createInitialData(new Date());
              setData(fresh);
              saveLockdownEnd(null);
              setLockdownEnd(null);
              saveAcknowledgedMilestones([]);
              saveDailyIntention({
                dateKey: fresh.streakStart,
                goal: '',
                completed: false,
              });
            }}
          />
        )}
      </main>

      {/* Fixed Bottom Panic Action Bar */}
      {!isLocked && !urgeSurfOpen && (
        <div className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[var(--hf-bg)] via-[var(--hf-bg)]/95 to-transparent px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="mx-auto max-w-2xl">
            <button
              type="button"
              onClick={() => openUrgeSurf('timer')}
              className="ember-gradient flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/40 transition-transform hover:opacity-95 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07A2F]"
            >
              <Wind className="size-4" />
              <span>{t('panicButtonCta')}</span>
            </button>
          </div>
        </div>
      )}

      {urgeSurfOpen && !isLocked && (
        <UrgeSurfModal
          subscriptionStatus={subscriptionStatus}
          currentStreak={currentStreak}
          anchorVerse={anchorVerse}
          initialMode={urgeSurfInitialMode}
          onOpenPricing={() => setActiveView('pricing')}
          onClose={() => setUrgeSurfOpen(false)}
        />
      )}

      {slipModalOpen && !isLocked && (
        <SlipConfirmModal
          currentStreak={currentStreak}
          onConfirm={handleConfirmSlip}
          onCancel={() => setSlipModalOpen(false)}
        />
      )}

      <OfflineIndicator />

      {isLocked && lockdownEnd !== null && (
        <LockdownOverlay
          endTimestamp={lockdownEnd}
          onExpire={handleLockdownExpire}
        />
      )}
    </div>
  );
}
