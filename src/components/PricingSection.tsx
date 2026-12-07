import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  Check,
  CreditCard,
  ExternalLink,
  Globe,
  History,
  KeyRound,
  LogIn,
  ShieldAlert,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import {
  formatCurrencyAmount,
  getCurrencySpec,
  SUPPORTED_CURRENCIES,
} from '../data/currencies';
import { apiUrl, isNativeCapacitor, safeFetchJson } from '../lib/api';

interface PricingSectionProps {
  checkoutBanner: 'success' | 'cancelled' | null;
  checkoutSessionId?: string | null;
  onDismissBanner: () => void;
}

type BillingInterval = 'month' | 'year';

export function PricingSection({
  checkoutBanner,
  checkoutSessionId,
  onDismissBanner,
}: PricingSectionProps) {
  const { t } = useLanguage();
  const {
    user,
    profile,
    subscriptionStatus,
    signInWithGoogle,
    getIdToken,
    refreshProfile,
  } = useAuth();
  const unlockedFeatures = [
    {
      icon: History,
      title: t('premFeat1Title'),
      detail: t('premFeat1Detail'),
    },
    {
      icon: ShieldAlert,
      title: t('premFeat2Title'),
      detail: t('premFeat2Detail'),
    },
    {
      icon: BarChart3,
      title: t('premFeat3Title'),
      detail: t('premFeat3Detail'),
    },
  ];
  const [currencyCode, setCurrencyCode] = useState<string>('ZAR');
  const [billingInterval, setBillingInterval] =
    useState<BillingInterval>('month');
  const [busy, setBusy] = useState(false);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string | null>(null);
  const [verifiedNotice, setVerifiedNotice] = useState(false);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [ownerPasscode, setOwnerPasscode] = useState('');
  const [ownerBusy, setOwnerBusy] = useState(false);
  const [ownerFeedback, setOwnerFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const isPremium = subscriptionStatus === 'premium';
  const isOwnerComped = Boolean(profile?.is_owner_comped);
  const nativeApp = isNativeCapacitor();
  const currencySpec = getCurrencySpec(currencyCode);
  const freePriceDisplay = formatCurrencyAmount(0, currencySpec);
  const activeMajor =
    billingInterval === 'year'
      ? currencySpec.yearlyMajor
      : currencySpec.monthlyMajor;
  const priceDisplay = formatCurrencyAmount(activeMajor, currencySpec);
  const annualSavingsMajor = Math.max(
    0,
    currencySpec.monthlyMajor * 12 - currencySpec.yearlyMajor
  );
  const annualSavingsDisplay = formatCurrencyAmount(
    annualSavingsMajor,
    currencySpec
  );

  const periodSuffix =
    billingInterval === 'year' ? t('perYear') : t('perMonth');
  const shortCadence =
    billingInterval === 'year' ? t('perYrShort') : t('perMoShort');

  useEffect(() => {
    if (!checkoutSessionId || !user || isPremium) return;

    let cancelled = false;
    (async () => {
      try {
        const token = await getIdToken();
        if (!token) return;
        const result = await safeFetchJson<{ verified?: boolean }>(
          apiUrl('/api/checkout/verify'),
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ sessionId: checkoutSessionId }),
          }
        );
        if (!result.ok || !result.data) return;
        if (result.data.verified && !cancelled) {
          setVerifiedNotice(true);
          await refreshProfile();
        }
      } catch {
        // Webhook handles async confirmation
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [checkoutSessionId, user, isPremium, getIdToken, refreshProfile]);

  const navigateToStripe = (url: string) => {
    setCheckoutUrl(url);
    try {
      if (window.top && window.top !== window.self) {
        window.top.location.href = url;
        return;
      }
    } catch {
      return;
    }
    window.location.assign(url);
  };

  const handleCheckout = async () => {
    setStatusNote(null);
    setCheckoutUrl(null);
    if (!user) {
      await signInWithGoogle();
      return;
    }

    setBusy(true);
    try {
      const token = await getIdToken();
      if (!token) {
        setStatusNote('Please sign in first to continue to checkout.');
        return;
      }

      const result = await safeFetchJson<{
        url?: string;
        code?: string;
        error?: string;
      }>(apiUrl('/api/checkout'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          currency: currencySpec.code,
          interval: billingInterval,
        }),
      });

      if (!result.ok) {
        setStatusNote(
          result.error ?? 'Could not start checkout. Please try again.'
        );
        return;
      }

      if (result.data?.url) {
        navigateToStripe(result.data.url);
      }
    } catch {
      setStatusNote('Network error while starting checkout.');
    } finally {
      setBusy(false);
    }
  };

  const handleManageBilling = async () => {
    setStatusNote(null);
    setBusy(true);
    try {
      const token = await getIdToken();
      if (!token) return;
      const result = await safeFetchJson<{ url?: string; error?: string }>(
        apiUrl('/api/billing/portal'),
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (!result.ok) {
        setStatusNote(result.error ?? 'Could not open billing portal.');
        return;
      }
      if (result.data?.url) {
        navigateToStripe(result.data.url);
      }
    } catch {
      setStatusNote('Unable to connect to billing portal.');
    } finally {
      setBusy(false);
    }
  };

  const handleOwnerUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setOwnerFeedback(null);
    if (!user) {
      await signInWithGoogle();
      return;
    }
    if (!ownerPasscode.trim()) {
      setOwnerFeedback({
        type: 'error',
        text: 'Enter your owner secret passcode first.',
      });
      return;
    }

    setOwnerBusy(true);
    try {
      const token = await getIdToken();
      if (!token) {
        setOwnerFeedback({
          type: 'error',
          text: 'Please sign in first to verify owner access.',
        });
        return;
      }
      const result = await safeFetchJson<{ error?: string }>(
        apiUrl('/api/owner/unlock'),
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ passcode: ownerPasscode }),
        }
      );
      if (!result.ok) {
        setOwnerFeedback({
          type: 'error',
          text: result.error ?? 'Could not verify owner passcode.',
        });
        return;
      }

      setOwnerPasscode('');
      await refreshProfile();
      setOwnerFeedback({
        type: 'success',
        text: 'Owner access verified. Premium Focus is now unlocked for free on your account.',
      });
    } catch {
      setOwnerFeedback({
        type: 'error',
        text: 'Network error while verifying passcode.',
      });
    } finally {
      setOwnerBusy(false);
    }
  };

  const handleOwnerRevoke = async () => {
    setOwnerFeedback(null);
    setOwnerBusy(true);
    try {
      const token = await getIdToken();
      if (!token) return;
      const res = await fetch(apiUrl('/api/owner/revoke'), {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.ok) {
        await refreshProfile();
        setOwnerFeedback({
          type: 'success',
          text: 'Switched back to Free tier preview.',
        });
      }
    } finally {
      setOwnerBusy(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.06] pb-5">
        <div>
          <h1 className="font-display text-3xl font-medium tracking-tight text-[#F4F5F7] text-balance">
            {t('pricingTitle')}
          </h1>
          <p className="mt-1.5 text-sm text-[#9BA3B0]">
            {t('pricingSubtitle', { count: SUPPORTED_CURRENCIES.length })}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#9BA3B0]">
          <span>
            {t('accountStatusLabel')}{' '}
            <strong className="font-semibold text-[#F4F5F7]">
              {isPremium ? t('statusPremiumActive') : t('statusFreeCore')}
            </strong>
          </span>
          {user && (
            <button
              type="button"
              onClick={() => void refreshProfile()}
              className="text-[#E07A2F] hover:underline"
            >
              {t('refreshStatus')}
            </button>
          )}
        </div>
      </div>

      {checkoutBanner === 'success' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-sm text-emerald-200">
          <span>
            {verifiedNotice || isPremium
              ? t('checkoutSuccessVerified')
              : t('checkoutSuccessPending')}
          </span>
          <button
            type="button"
            onClick={() => {
              void refreshProfile();
              onDismissBanner();
            }}
            className="text-xs font-semibold text-emerald-300 underline-offset-4 hover:underline"
          >
            {t('refreshDismiss')}
          </button>
        </div>
      )}

      {checkoutBanner === 'cancelled' && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-5 py-4 text-sm text-[#9BA3B0]">
          <span>{t('checkoutCancelledMsg')}</span>
          <button
            type="button"
            onClick={onDismissBanner}
            className="text-xs font-medium text-[#F4F5F7] hover:underline"
          >
            {t('dismiss')}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Free Tier Reference */}
        <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] p-7 lg:col-span-5">
          <p className="text-xs font-medium text-[#9BA3B0]">
            {t('coreCardKicker')}
          </p>
          <h2 className="font-display mt-1 text-2xl font-medium text-[#F4F5F7]">
            {t('coreCardTitle')}
          </h2>
          <p className="font-mono mt-4 text-3xl font-semibold text-[#F4F5F7] tabular-nums">
            {freePriceDisplay}{' '}
            <span className="font-sans text-xs font-normal text-[#9BA3B0]">
              {t('perForever')}
            </span>
          </p>

          <ul className="mt-6 space-y-3 border-t border-white/[0.06] pt-6 text-sm text-[#9BA3B0]">
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#9BA3B0]" />
              <span>{t('coreFeat1')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#9BA3B0]" />
              <span>{t('coreFeat2')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#9BA3B0]" />
              <span>{t('coreFeat3')}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-[#9BA3B0]" />
              <span>{t('coreFeat4')}</span>
            </li>
          </ul>
        </section>

        {/* Premium Focus Subscription Card */}
        <section className="rounded-2xl border border-[#E07A2F]/45 bg-[var(--hf-surface)] p-7 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#E07A2F]">
                {t('premiumCardKicker')}
              </p>
              <h2 className="font-display mt-1 text-2xl font-medium text-[#F4F5F7]">
                {t('premiumCardTitle')}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Billing Cadence Toggle */}
              <div
                role="group"
                aria-label={t('monthly')}
                className="flex items-center gap-1 rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] p-1"
              >
                <button
                  type="button"
                  onClick={() => setBillingInterval('month')}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                    billingInterval === 'month'
                      ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                      : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
                  }`}
                >
                  {t('monthly')}
                </button>
                <button
                  type="button"
                  onClick={() => setBillingInterval('year')}
                  className={`min-h-[34px] rounded-lg px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                    billingInterval === 'year'
                      ? 'bg-[var(--hf-surface-active)] text-[#F4F5F7]'
                      : 'text-[#9BA3B0] hover:text-[#F4F5F7]'
                  }`}
                >
                  {t('yearly')}
                </button>
              </div>

              {/* Global Currency Selector */}
              <label className="relative flex items-center">
                <Globe className="pointer-events-none absolute start-3 size-3.5 text-[#E07A2F]" />
                <select
                  aria-label="Select billing currency"
                  value={currencyCode}
                  onChange={(e) => setCurrencyCode(e.target.value)}
                  className="min-h-[42px] max-w-[210px] rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] py-2 pe-3 ps-8 text-xs font-medium text-[#F4F5F7] focus:border-[#E07A2F] focus:outline-none"
                >
                  {SUPPORTED_CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} · {c.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono text-4xl font-semibold text-[#F4F5F7] tabular-nums">
              {priceDisplay}
            </span>
            <span className="text-sm text-[#9BA3B0]">{periodSuffix}</span>
            {billingInterval === 'year' && annualSavingsMajor > 0 && (
              <span className="text-xs font-medium text-emerald-300">
                · {t('saveAnnualPrefix')} {annualSavingsDisplay}{' '}
                {t('saveAnnualSuffix')}
              </span>
            )}
          </div>

          <div className="mt-6 space-y-4 border-t border-white/[0.06] pt-6">
            {unlockedFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="flex items-start gap-3.5">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
                    <Icon className="size-4 text-[#E07A2F]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#F4F5F7]">
                      {feat.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#9BA3B0]">
                      {feat.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 border-t border-white/[0.06] pt-6">
            {isPremium ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-emerald-300">
                    {t('premiumActiveLabel')}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9BA3B0]">
                    {t('signedInAsPrefix', {
                      email: profile?.email ?? user?.email ?? '',
                    })}
                  </p>
                </div>
                {profile?.has_billing_customer && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleManageBilling()}
                    className="flex min-h-[44px] items-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-4 py-2.5 text-sm font-medium text-[#F4F5F7] transition-colors hover:bg-[var(--hf-surface-hover)] disabled:opacity-60"
                  >
                    <CreditCard className="size-4 text-[#E07A2F]" />
                    <span>{busy ? t('opening') : t('manageSubscription')}</span>
                  </button>
                )}
              </div>
            ) : nativeApp ? (
              <div className="space-y-3 rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)] p-4">
                <p className="text-xs leading-relaxed text-[#D0D5DD]">
                  {user
                    ? t('nativeSignedInSyncNote', { email: user.email ?? '' })
                    : t('nativeSignInPrompt')}
                </p>
                {!user ? (
                  <button
                    type="button"
                    onClick={() => void signInWithGoogle()}
                    className="ember-gradient flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white"
                  >
                    <LogIn className="size-4" />
                    <span>{t('signInToSyncMembership')}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void refreshProfile()}
                    className="flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl border border-white/[0.1] bg-[var(--hf-bg)] px-4 py-2 text-xs font-medium text-[#F4F5F7] hover:bg-[var(--hf-surface-hover)]"
                  >
                    <span>{t('refreshMembershipStatus')}</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleCheckout()}
                  className="ember-gradient flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-95 active:scale-[0.99] disabled:opacity-60"
                >
                  {!user ? (
                    <>
                      <LogIn className="size-4" />
                      <span>{t('signInGoogleToUpgrade')}</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {busy
                          ? t('connectingCheckout')
                          : t('subscribeCtaPrefix', {
                              price: `${priceDisplay}${shortCadence}`,
                            })}
                      </span>
                      <ArrowRight className="size-4 rtl:rotate-180" />
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-[#9BA3B0]">
                  {user
                    ? t('billedViaStripeSuffix', {
                        email: user.email ?? '',
                        code: currencySpec.code,
                        name: currencySpec.name,
                      })
                    : t('googleLinksAccountNote')}
                </p>
              </div>
            )}

            {checkoutUrl && (
              <a
                href={checkoutUrl}
                target="_top"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#E07A2F]/50 bg-[var(--hf-surface-elevated)] px-4 py-2.5 text-sm font-semibold text-[#F7B277] hover:bg-[var(--hf-surface-hover)]"
              >
                <span>{t('openStripeCheckout')}</span>
                <ExternalLink className="size-4" />
              </a>
            )}

            {statusNote && (
              <p
                role="status"
                className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-200"
              >
                {statusNote}
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Owner Access Free Unlock */}
      <section className="rounded-2xl border border-white/[0.08] bg-[var(--hf-surface)] px-6 py-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[var(--hf-surface-elevated)]">
              <KeyRound className="size-4 text-[#E07A2F]" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#F4F5F7]">
                {t('ownerAccessTitle')}
              </h3>
              <p className="text-xs text-[#9BA3B0]">
                {isOwnerComped ? t('ownerActiveDesc') : t('ownerPromptDesc')}
              </p>
            </div>
          </div>

          {!isOwnerComped ? (
            <button
              type="button"
              onClick={() => setOwnerOpen((prev) => !prev)}
              className="min-h-[38px] rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#F4F5F7] whitespace-nowrap transition-colors hover:bg-[var(--hf-surface-hover)]"
            >
              {ownerOpen ? t('hidePasscodeBox') : t('enterOwnerPasscode')}
            </button>
          ) : (
            <button
              type="button"
              disabled={ownerBusy}
              onClick={() => void handleOwnerRevoke()}
              className="min-h-[38px] rounded-xl border border-white/[0.1] bg-[var(--hf-surface-elevated)] px-3.5 py-2 text-xs font-medium text-[#9BA3B0] whitespace-nowrap transition-colors hover:text-[#F4F5F7] disabled:opacity-50"
            >
              {ownerBusy ? t('switching') : t('previewFreeTier')}
            </button>
          )}
        </div>

        {ownerOpen && !isOwnerComped && (
          <form
            onSubmit={(e) => void handleOwnerUnlock(e)}
            className="mt-4 flex flex-col gap-3 border-t border-white/[0.06] pt-4 sm:flex-row"
          >
            <input
              type="password"
              value={ownerPasscode}
              onChange={(e) => setOwnerPasscode(e.target.value)}
              placeholder={t('ownerPasscodePlaceholder')}
              aria-label={t('ownerPasscodePlaceholder')}
              autoComplete="current-password"
              className="min-h-[44px] flex-1 rounded-xl border border-white/[0.08] bg-[var(--hf-bg)] px-3.5 py-2 text-sm text-[#F4F5F7] placeholder-[#9BA3B0]/60 focus:border-[#E07A2F] focus:outline-none"
            />
            <button
              type="submit"
              disabled={ownerBusy}
              className="ember-gradient min-h-[44px] rounded-xl px-5 py-2.5 text-xs font-semibold text-white whitespace-nowrap transition-opacity hover:opacity-95 disabled:opacity-60"
            >
              {!user
                ? t('signInGoogleFirst')
                : ownerBusy
                  ? t('verifying')
                  : t('unlockFreeAccess')}
            </button>
          </form>
        )}

        {ownerFeedback && (
          <p
            role="status"
            className={`mt-4 rounded-xl border px-4 py-2.5 text-xs ${
              ownerFeedback.type === 'success'
                ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-200'
            }`}
          >
            {ownerFeedback.text}
          </p>
        )}
      </section>
    </div>
  );
}
