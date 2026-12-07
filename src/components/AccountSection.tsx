import { useState } from 'react';
import {
  AlertTriangle,
  CreditCard,
  FileText,
  Globe,
  LogIn,
  LogOut,
  RefreshCw,
  Shield,
  Smartphone,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import {
  apiUrl,
  getApiBaseUrl,
  isNativeCapacitor,
  safeFetchJson,
} from '../lib/api';
import { ActiveView, HoldfirmData } from '../types/holdfirm';
import { LanguageSelector } from './LanguageSelector';

interface AccountSectionProps {
  data: HoldfirmData;
  onNavigate: (view: ActiveView) => void;
  onResetLocalData: () => void;
}

export function AccountSection({
  data,
  onNavigate,
  onResetLocalData,
}: AccountSectionProps) {
  const { meta, t } = useLanguage();
  const {
    user,
    profile,
    subscriptionStatus,
    loading,
    authError,
    signInWithGoogle,
    signOut,
    deleteAccount,
    refreshProfile,
    getIdToken,
  } = useAuth();

  const [refreshing, setRefreshing] = useState(false);
  const [portalBusy, setPortalBusy] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  const [showDeleteFlow, setShowDeleteFlow] = useState(false);
  const [confirmText, setConfirmText] = useState('');
  const [eraseLocalToo, setEraseLocalToo] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletedMessage, setDeletedMessage] = useState<string | null>(null);
  const [legalPanel, setLegalPanel] = useState<'privacy' | 'terms' | null>(
    null
  );

  const nativeRuntime = isNativeCapacitor();
  const configuredApiBase = getApiBaseUrl();

  const planLabel =
    subscriptionStatus === 'premium'
      ? profile?.is_owner_comped
        ? `${t('planPremium')} (${t('ownerAccessTitle')})`
        : t('planPremium')
      : t('statusFreeCore');

  const handleRefresh = async () => {
    setStatusFeedback(null);
    setRefreshing(true);
    try {
      await refreshProfile();
      setStatusFeedback({
        type: 'success',
        message: t('profileRefreshedMsg'),
      });
    } catch {
      setStatusFeedback({
        type: 'error',
        message: t('profileRefreshError'),
      });
    } finally {
      setRefreshing(false);
    }
  };

  const handleOpenBillingPortal = async () => {
    setStatusFeedback(null);
    setPortalBusy(true);
    try {
      const token = await getIdToken();
      if (!token) {
        setStatusFeedback({
          type: 'error',
          message: t('signInToCheckStatus'),
        });
        return;
      }
      const result = await safeFetchJson<{ url?: string; error?: string }>(
        apiUrl('/api/billing/portal'),
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!result.ok || !result.data?.url) {
        setStatusFeedback({
          type: 'error',
          message: result.error ?? t('profileRefreshError'),
        });
        return;
      }
      window.location.assign(result.data.url);
    } catch {
      setStatusFeedback({
        type: 'error',
        message: t('profileRefreshError'),
      });
    } finally {
      setPortalBusy(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (confirmText.trim().toUpperCase() !== 'DELETE') return;
    setDeleteError(null);
    setDeleting(true);
    try {
      await deleteAccount();
      if (eraseLocalToo) {
        onResetLocalData();
      }
      setShowDeleteFlow(false);
      setConfirmText('');
      setDeletedMessage(
        eraseLocalToo
          ? t('deletedAllSuccess')
          : t('deletedCloudOnlySuccess')
      );
    } catch (error) {
      setDeleteError(
        error instanceof Error ? error.message : t('profileRefreshError')
      );
    } finally {
      setDeleting(false);
    }
  };

  const loggedDaysCount = Object.keys(data.log).length;
  const checkInCount = Object.keys(data.dailyCheckIns ?? {}).length;

  return (
    <div className="space-y-6">
      <div className="border-b border-white/[0.06] pb-4">
        <h1 className="font-display text-2xl font-medium tracking-tight text-[#F4F5F7]">
          {t('accountTitle')}
        </h1>
        <p className="mt-1 text-xs text-[#9BA3B0]">
          {t('accountSubtitle')}
        </p>
      </div>

      {deletedMessage && (
        <div
          role="status"
          className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-200"
        >
          {deletedMessage}
        </div>
      )}

      {authError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-200"
        >
          {authError}
        </div>
      )}

      {/* Language & Region Preferences */}
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
              <Globe className="size-4 text-[#E07A2F]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('languageSettingsTitle')}
              </h2>
              <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#9BA3B0]">
                {t('languageSettingsDesc')}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-72 shrink-0">
            <LanguageSelector variant="full" />
            <p className="mt-1.5 text-end font-mono text-[11px] text-[#9BA3B0]">
              {meta.locale} · {meta.dir.toUpperCase()}
            </p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Identity & Plan */}
        <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
          <div>
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
                <UserCheck className="size-4 text-[#E07A2F]" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#F4F5F7]">
                  {t('authMembershipTitle')}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#9BA3B0]">
                  {t('authMembershipDesc')}
                </p>
              </div>
            </div>

            {loading ? (
              <p className="mt-6 text-xs text-[#9BA3B0]">
                {t('checkingAuthState')}
              </p>
            ) : user ? (
              <dl className="mt-5 divide-y divide-white/[0.06] text-xs">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#9BA3B0]">{t('emailLabel')}</dt>
                  <dd className="truncate font-medium text-[#F4F5F7]">
                    {profile?.email || user.email || '—'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#9BA3B0]">{t('accountUidLabel')}</dt>
                  <dd className="truncate font-mono text-[11px] text-[#D0D5DD]">
                    {user.uid}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#9BA3B0]">
                    {t('signInProviderLabel')}
                  </dt>
                  <dd className="text-[#F4F5F7]">Google</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#9BA3B0]">{t('activePlanLabel')}</dt>
                  <dd
                    className={`font-semibold ${
                      subscriptionStatus === 'premium'
                        ? 'text-[#E07A2F]'
                        : 'text-[#F4F5F7]'
                    }`}
                  >
                    {planLabel}
                  </dd>
                </div>
              </dl>
            ) : (
              <div className="mt-5 rounded-xl border border-white/[0.06] bg-[var(--hf-surface-elevated)] p-4">
                <p className="text-xs leading-relaxed text-[#D0D5DD]">
                  {t('anonAccountNote')}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3 border-t border-white/[0.06] pt-4">
            {user ? (
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => void handleRefresh()}
                  disabled={refreshing}
                  className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] disabled:opacity-60 whitespace-nowrap shrink-0"
                >
                  <RefreshCw
                    className={`size-3.5 text-[#E07A2F] ${
                      refreshing ? 'animate-spin' : ''
                    }`}
                  />
                  <span>
                    {refreshing
                      ? t('refreshingBtn')
                      : t('refreshProfileBtn')}
                  </span>
                </button>

                {profile?.has_billing_customer ? (
                  <button
                    type="button"
                    onClick={() => void handleOpenBillingPortal()}
                    disabled={portalBusy}
                    className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    <CreditCard className="size-3.5 text-[#E07A2F]" />
                    <span>
                      {portalBusy ? t('opening') : t('manageBillingBtn')}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate('pricing')}
                    className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] whitespace-nowrap shrink-0"
                  >
                    <CreditCard className="size-3.5 text-[#E07A2F]" />
                    <span>{t('viewPlansBtn')}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#D0D5DD] transition-colors hover:bg-[var(--hf-surface-hover)] hover:text-[#F4F5F7] whitespace-nowrap shrink-0"
                >
                  <LogOut className="size-3.5" />
                  <span>{t('signOut')}</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setDeletedMessage(null);
                  void signInWithGoogle();
                }}
                className="ember-gradient flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <LogIn className="size-4" />
                <span>{t('signInWithGoogle')}</span>
              </button>
            )}

            {statusFeedback && (
              <p
                role="status"
                className={`text-xs font-medium ${
                  statusFeedback.type === 'success'
                    ? 'text-emerald-400'
                    : 'text-red-400'
                }`}
              >
                {statusFeedback.message}
              </p>
            )}
          </div>
        </section>

        {/* Runtime & Capacitor Sync Bridge */}
        <section className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
          <div>
            <div className="flex items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
                <Smartphone className="size-4 text-[#E07A2F]" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#F4F5F7]">
                  {t('runtimeReadinessTitle')}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#9BA3B0]">
                  {t('runtimeReadinessDesc')}
                </p>
              </div>
            </div>

            <dl className="mt-5 divide-y divide-white/[0.06] text-xs">
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-[#9BA3B0]">
                  {t('executionRuntimeLabel')}
                </dt>
                <dd className="font-medium text-[#F4F5F7]">
                  {nativeRuntime
                    ? t('nativeWrapperLabel')
                    : t('webBrowserLabel')}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-[#9BA3B0]">{t('apiEndpointLabel')}</dt>
                <dd className="truncate font-mono text-[11px] text-[#D0D5DD]">
                  {configuredApiBase || 'Same-origin (/api, /ws/live)'}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-[#9BA3B0]">
                  {t('onDeviceHistoryLabel')}
                </dt>
                <dd className="font-mono text-[#F4F5F7] tabular-nums">
                  {loggedDaysCount} {t('daysWord')} · {checkInCount}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
            <p className="text-[11px] text-[#9BA3B0]">
              {t('localBackupDesc')}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('backup')}
              className="flex min-h-[38px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] whitespace-nowrap shrink-0"
            >
              <Shield className="size-3.5 text-[#E07A2F]" />
              <span>{t('openBackupBtn')}</span>
            </button>
          </div>
        </section>
      </div>

      {/* Store-compliant Permanent Account Deletion */}
      <section className="rounded-2xl border border-red-500/20 bg-[var(--hf-surface)] p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10">
              <AlertTriangle className="size-4 text-red-400" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('deleteAccountTitle')}
              </h2>
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#9BA3B0]">
                {t('deleteAccountDesc')}
              </p>
            </div>
          </div>

          {user && !showDeleteFlow && (
            <button
              type="button"
              onClick={() => {
                setDeleteError(null);
                setConfirmText('');
                setShowDeleteFlow(true);
              }}
              className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl border border-red-500/35 bg-red-500/10 px-4 py-2 text-xs font-semibold text-red-300 transition-colors hover:bg-red-500/20 whitespace-nowrap shrink-0"
            >
              <Trash2 className="size-3.5" />
              <span>{t('deleteAccountBtn')}</span>
            </button>
          )}
        </div>

        {!user && (
          <p className="mt-4 text-xs text-[#9BA3B0]">
            {t('deleteAnonNotePrefix')}{' '}
            <button
              type="button"
              onClick={() => onNavigate('backup')}
              className="font-medium text-[#E07A2F] underline-offset-2 hover:underline"
            >
              {t('deleteAnonNoteLink')}
            </button>
            .
          </p>
        )}

        {user && showDeleteFlow && (
          <div className="mt-5 space-y-4 rounded-xl border border-red-500/25 bg-[var(--hf-surface-elevated)] p-4">
            <label className="flex cursor-pointer items-center gap-2.5 text-xs text-[#D0D5DD]">
              <input
                type="checkbox"
                checked={eraseLocalToo}
                onChange={(e) => setEraseLocalToo(e.target.checked)}
                className="size-4 rounded border-white/20 bg-[var(--hf-bg)] accent-[#E07A2F]"
              />
              <span>{t('eraseLocalCheckLabel')}</span>
            </label>

            <div>
              <label
                htmlFor="confirm-delete-input"
                className="block text-xs font-medium text-[#D0D5DD]"
              >
                {t('typeDeleteLabel')}
              </label>
              <input
                id="confirm-delete-input"
                type="text"
                value={confirmText}
                onChange={(e) => setConfirmText(e.target.value)}
                placeholder={t('typeDeletePlaceholder')}
                autoComplete="off"
                className="mt-2 w-full max-w-xs rounded-xl border border-white/[0.1] bg-[var(--hf-bg)] px-3.5 py-2.5 font-mono text-xs text-[#F4F5F7] placeholder:text-[#6B7280] focus:border-red-400 focus:outline-none"
              />
            </div>

            {deleteError && (
              <p role="alert" className="text-xs font-medium text-red-400">
                {deleteError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={
                  deleting || confirmText.trim().toUpperCase() !== 'DELETE'
                }
                onClick={() => void handleConfirmDelete()}
                className="flex min-h-[40px] items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-500 disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <Trash2 className="size-3.5" />
                <span>
                  {deleting
                    ? t('deletingAccountBtn')
                    : t('confirmPermanentDelete')}
                </span>
              </button>

              <button
                type="button"
                disabled={deleting}
                onClick={() => {
                  setShowDeleteFlow(false);
                  setConfirmText('');
                  setDeleteError(null);
                }}
                className="min-h-[40px] rounded-xl border border-white/[0.1] px-4 py-2 text-xs font-medium text-[#D0D5DD] transition-colors hover:bg-[var(--hf-surface-hover)] disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                {t('cancel')}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Store-Required Legal & Policy Disclosures */}
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
              <FileText className="size-4 text-[#E07A2F]" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-[#F4F5F7]">
                {t('legalTitle')}
              </h2>
              <p className="mt-1 text-xs text-[#9BA3B0]">
                {t('legalSubtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setLegalPanel((prev) => (prev === 'privacy' ? null : 'privacy'))
              }
              className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                legalPanel === 'privacy'
                  ? 'border-[#E07A2F]/50 bg-[#E07A2F]/15 text-[#F4F5F7]'
                  : 'border-white/[0.08] bg-[var(--hf-surface-elevated)] text-[#D0D5DD] hover:text-[#F4F5F7]'
              }`}
            >
              {t('privacySummaryBtn')}
            </button>
            <button
              type="button"
              onClick={() =>
                setLegalPanel((prev) => (prev === 'terms' ? null : 'terms'))
              }
              className={`min-h-[36px] rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                legalPanel === 'terms'
                  ? 'border-[#E07A2F]/50 bg-[#E07A2F]/15 text-[#F4F5F7]'
                  : 'border-white/[0.08] bg-[var(--hf-surface-elevated)] text-[#D0D5DD] hover:text-[#F4F5F7]'
              }`}
            >
              {t('termsSummaryBtn')}
            </button>
          </div>
        </div>

        {legalPanel === 'privacy' && (
          <div className="mt-4 space-y-2 rounded-xl border border-white/[0.06] bg-[var(--hf-surface-elevated)] p-4 text-xs leading-relaxed text-[#D0D5DD]">
            <p className="font-semibold text-[#F4F5F7]">
              {t('privacySummaryTitle')}
            </p>
            <p>{t('privacySummaryP1')}</p>
            <p>{t('privacySummaryP2')}</p>
          </div>
        )}

        {legalPanel === 'terms' && (
          <div className="mt-4 space-y-2 rounded-xl border border-white/[0.06] bg-[var(--hf-surface-elevated)] p-4 text-xs leading-relaxed text-[#D0D5DD]">
            <p className="font-semibold text-[#F4F5F7]">
              {t('termsSummaryTitle')}
            </p>
            <p>{t('termsSummaryP1')}</p>
            <p>{t('termsSummaryP2')}</p>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-4 border-t border-white/[0.06] pt-3 text-xs">
          <a
            href={apiUrl('/privacy')}
            className="text-[#E07A2F] hover:underline"
          >
            {t('fullPrivacyLink')}
          </a>
          <a
            href={apiUrl('/terms')}
            className="text-[#E07A2F] hover:underline"
          >
            {t('termsOfServiceLink')}
          </a>
          <a
            href={apiUrl('/delete-account')}
            className="text-[#E07A2F] hover:underline"
          >
            {t('publicDeletionLink')}
          </a>
        </div>
      </section>
    </div>
  );
}
