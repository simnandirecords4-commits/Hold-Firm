import crypto from 'crypto';
import http from 'http';
import dotenv from 'dotenv';
import { sql } from 'drizzle-orm';
import express from 'express';
import path from 'path';
import Stripe from 'stripe';
import { createServer as createViteServer } from 'vite';
import { db } from './src/db/index.ts';
import {
  createTriggerLogForUser,
  deleteTriggerLogForUser,
  deleteUserAccountById,
  listTriggerLogsForUser,
  updateSubscriptionStatusByCustomer,
  updateSubscriptionStatusByUid,
} from './src/db/users.ts';
import { getCurrencySpec, toMinorUnits } from './src/data/currencies.ts';
import { adminAuth } from './src/lib/firebase-admin.ts';
import { attachLiveVoiceWebSocket } from './src/lib/gemini.ts';
import {
  getAccountDeletionHtml,
  getPrivacyPolicyHtml,
  getTermsOfServiceHtml,
} from './src/lib/legalHtml.ts';
import { AuthRequest, requireAuth } from './src/middleware/auth.ts';

dotenv.config();

const PORT = 3000;
const app = express();
app.set('trust proxy', 1);

function getStripeClient(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key) return null;
  return new Stripe(key);
}

function resolveRequestOrigin(req: express.Request): string {
  const headerOrigin =
    typeof req.headers.origin === 'string' ? req.headers.origin.trim() : '';
  if (/^https?:\/\/[^/]+$/.test(headerOrigin)) {
    return headerOrigin;
  }
  const forwardedHost =
    typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : '';
  const forwardedProto =
    typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : 'https';
  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }
  return (
    process.env.APP_URL?.trim() ||
    `${req.protocol}://${req.get('host') || 'localhost:3000'}`
  );
}

// Stripe Webhook MUST receive raw body before express.json()
app.post(
  '/api/webhooks/stripe',
  express.raw({ type: 'application/json' }),
  async (req, res) => {
    const stripe = getStripeClient();
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
    const signature = req.headers['stripe-signature'];

    if (!stripe || !webhookSecret) {
      return res
        .status(503)
        .json({ error: 'Stripe webhook is not configured on this server.' });
    }

    if (typeof signature !== 'string') {
      return res.status(400).json({ error: 'Missing Stripe signature.' });
    }

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return res.status(400).json({ error: 'Invalid webhook signature.' });
    }

    try {
      switch (event.type) {
        case 'checkout.session.completed': {
          const session = event.data.object as Stripe.Checkout.Session;
          const uid =
            session.metadata?.firebaseUid ?? session.client_reference_id;
          const customerId =
            typeof session.customer === 'string'
              ? session.customer
              : session.customer?.id ?? null;
          const subscriptionId =
            typeof session.subscription === 'string'
              ? session.subscription
              : session.subscription?.id ?? null;
          const currency = session.currency?.toUpperCase() ?? 'ZAR';

          if (uid) {
            await updateSubscriptionStatusByUid({
              uid,
              subscriptionStatus: 'premium',
              stripeCustomerId: customerId,
              stripeSubscriptionId: subscriptionId,
              subscriptionCurrency: currency,
            });
          } else if (customerId) {
            await updateSubscriptionStatusByCustomer({
              stripeCustomerId: customerId,
              subscriptionStatus: 'premium',
              stripeSubscriptionId: subscriptionId,
            });
          }
          break;
        }

        case 'customer.subscription.created':
        case 'customer.subscription.updated': {
          const subscription = event.data.object as Stripe.Subscription;
          const customerId =
            typeof subscription.customer === 'string'
              ? subscription.customer
              : subscription.customer.id;
          const uid = subscription.metadata?.firebaseUid;
          const isActive =
            subscription.status === 'active' ||
            subscription.status === 'trialing';
          const nextStatus = isActive ? 'premium' : 'free';

          const updated = await updateSubscriptionStatusByCustomer({
            stripeCustomerId: customerId,
            subscriptionStatus: nextStatus,
            stripeSubscriptionId: subscription.id,
          });
          if (!updated && uid) {
            await updateSubscriptionStatusByUid({
              uid,
              subscriptionStatus: nextStatus,
              stripeCustomerId: customerId,
              stripeSubscriptionId: subscription.id,
            });
          }
          break;
        }

        case 'customer.subscription.deleted': {
          const subscription = event.data.object as Stripe.Subscription;
          const customerId =
            typeof subscription.customer === 'string'
              ? subscription.customer
              : subscription.customer.id;
          const uid = subscription.metadata?.firebaseUid;

          const updated = await updateSubscriptionStatusByCustomer({
            stripeCustomerId: customerId,
            subscriptionStatus: 'free',
            stripeSubscriptionId: null,
          });
          if (!updated && uid) {
            await updateSubscriptionStatusByUid({
              uid,
              subscriptionStatus: 'free',
              stripeCustomerId: customerId,
              stripeSubscriptionId: null,
            });
          }
          break;
        }

        default:
          break;
      }

      return res.json({ received: true });
    } catch (error) {
      console.error('Webhook processing error:', error);
      return res.status(500).json({ error: 'Webhook handler failed.' });
    }
  }
);

app.use(express.json());

// Allow Capacitor iOS/Android WebView and hosted origins to reach /api/*
app.use('/api', (req, res, next) => {
  const origin = req.headers.origin;
  const appOrigin = process.env.APP_URL?.trim();
  const requestHostOrigin = req.get('host')
    ? `${req.protocol}://${req.get('host')}`
    : '';
  const isAllowedOrigin =
    !origin ||
    origin === requestHostOrigin ||
    origin === 'capacitor://localhost' ||
    origin === 'ionic://localhost' ||
    origin === 'http://localhost' ||
    origin === 'https://localhost' ||
    origin.startsWith('http://localhost:') ||
    origin.startsWith('https://localhost:') ||
    (appOrigin && origin === appOrigin) ||
    origin.endsWith('.run.app');

  if (origin && isAllowedOrigin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader(
      'Access-Control-Allow-Methods',
      'GET,POST,PUT,PATCH,DELETE,OPTIONS'
    );
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Authorization,Content-Type'
    );
  }
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  next();
});

// Authenticated profile endpoint exposing subscription_status
app.get('/api/profile', requireAuth, async (req: AuthRequest, res) => {
  if (!req.dbUser) {
    return res.status(404).json({ error: 'Profile not found.' });
  }
  return res.json({
    uid: req.dbUser.uid,
    email: req.dbUser.email,
    subscription_status:
      req.dbUser.subscriptionStatus === 'premium' ? 'premium' : 'free',
    subscription_currency: req.dbUser.subscriptionCurrency ?? 'ZAR',
    has_billing_customer: Boolean(req.dbUser.stripeCustomerId),
    is_owner_comped: req.dbUser.stripeSubscriptionId === 'owner_comped',
  });
});

// In-app permanent account deletion (Apple App Store & Google Play compliant)
app.delete('/api/account', requireAuth, async (req: AuthRequest, res) => {
  if (!req.user || !req.dbUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const stripe = getStripeClient();
    if (
      stripe &&
      req.dbUser.stripeSubscriptionId &&
      req.dbUser.stripeSubscriptionId !== 'owner_comped'
    ) {
      try {
        await stripe.subscriptions.cancel(req.dbUser.stripeSubscriptionId);
      } catch (stripeErr) {
        console.warn('Stripe cancellation warning during account delete:', stripeErr);
      }
    }

    await deleteUserAccountById(req.dbUser.id);

    try {
      await adminAuth.deleteUser(req.user.uid);
    } catch (authErr) {
      const code = (authErr as { code?: string })?.code;
      if (code !== 'auth/user-not-found') {
        throw authErr;
      }
    }

    return res.json({ deleted: true });
  } catch (error) {
    console.error('Account deletion failed:', error);
    return res
      .status(500)
      .json({ error: 'Could not permanently delete account. Please try again.' });
  }
});

// Owner secret passcode unlock for free lifetime Premium Focus access
app.post('/api/owner/unlock', requireAuth, async (req: AuthRequest, res) => {
  if (!req.user || !req.dbUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const expectedCode = process.env.OWNER_ACCESS_CODE?.trim();
  if (!expectedCode) {
    return res.status(503).json({
      code: 'OWNER_CODE_NOT_CONFIGURED',
      error:
        'OWNER_ACCESS_CODE is not set yet. Add OWNER_ACCESS_CODE in Settings > Secrets and restart the server.',
    });
  }

  const submitted =
    typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
  if (!submitted) {
    return res.status(400).json({ error: 'Please enter your owner passcode.' });
  }

  const expectedBuf = Buffer.from(expectedCode, 'utf8');
  const submittedBuf = Buffer.from(submitted, 'utf8');
  const matches =
    expectedBuf.length === submittedBuf.length &&
    crypto.timingSafeEqual(expectedBuf, submittedBuf);

  if (!matches) {
    return res.status(403).json({ error: 'Incorrect owner passcode.' });
  }

  try {
    await updateSubscriptionStatusByUid({
      uid: req.user.uid,
      subscriptionStatus: 'premium',
      stripeSubscriptionId: 'owner_comped',
    });

    return res.json({
      subscription_status: 'premium',
      is_owner_comped: true,
    });
  } catch (error) {
    console.error('Owner unlock failed:', error);
    return res.status(500).json({ error: 'Unable to activate owner access.' });
  }
});

// Optional: allow owner to return to Free tier preview for testing
app.post('/api/owner/revoke', requireAuth, async (req: AuthRequest, res) => {
  if (!req.user || !req.dbUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.dbUser.stripeSubscriptionId !== 'owner_comped') {
    return res
      .status(400)
      .json({ error: 'Only owner-comped access can be reset here.' });
  }

  try {
    await updateSubscriptionStatusByUid({
      uid: req.user.uid,
      subscriptionStatus: 'free',
      stripeSubscriptionId: null,
    });
    return res.json({
      subscription_status: 'free',
      is_owner_comped: false,
    });
  } catch (error) {
    console.error('Owner reset failed:', error);
    return res.status(500).json({ error: 'Unable to reset owner access.' });
  }
});

// Create Stripe Checkout Session for "Premium Focus"
app.post('/api/checkout', requireAuth, async (req: AuthRequest, res) => {
  const stripe = getStripeClient();
  if (!stripe) {
    return res.status(503).json({
      code: 'STRIPE_NOT_CONFIGURED',
      error:
        'Stripe checkout requires STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET in your environment secrets. Restart the server after adding secrets.',
    });
  }

  if (!req.user || !req.dbUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const requestedCode =
    typeof req.body?.currency === 'string' ? req.body.currency : 'ZAR';
  const currencySpec = getCurrencySpec(requestedCode);
  const interval: 'month' | 'year' =
    req.body?.interval === 'year' ? 'year' : 'month';
  const majorAmount =
    interval === 'year'
      ? currencySpec.yearlyMajor
      : currencySpec.monthlyMajor;
  const unitAmount = toMinorUnits(
    majorAmount,
    currencySpec.decimals,
    currencySpec.stripeHundredMultiplier
  );
  const origin = resolveRequestOrigin(req);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      client_reference_id: req.user.uid,
      ...(req.dbUser.stripeCustomerId
        ? { customer: req.dbUser.stripeCustomerId }
        : { customer_email: req.user.email || undefined }),
      metadata: {
        firebaseUid: req.user.uid,
        plan: 'premium_focus',
        interval,
        currency: currencySpec.code,
      },
      subscription_data: {
        metadata: {
          firebaseUid: req.user.uid,
          plan: 'premium_focus',
          interval,
          currency: currencySpec.code,
        },
      },
      line_items: [
        {
          price_data: {
            currency: currencySpec.code.toLowerCase(),
            product_data: {
              name:
                interval === 'year'
                  ? 'Premium Focus (Annual)'
                  : 'Premium Focus (Monthly)',
              description:
                'Full Trigger Logging History, Emergency Panic Routines, and Weekly Progress Reports.',
            },
            unit_amount: unitAmount,
            recurring: {
              interval,
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?checkout=cancelled`,
    });

    return res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe checkout creation failed:', error);
    return res
      .status(500)
      .json({ error: 'Unable to initiate Stripe checkout session.' });
  }
});

// Verify completed Stripe Checkout Session on redirect return
app.post(
  '/api/checkout/verify',
  requireAuth,
  async (req: AuthRequest, res) => {
    const stripe = getStripeClient();
    if (!stripe) {
      return res.status(503).json({ error: 'Stripe is not configured.' });
    }
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const sessionId =
      typeof req.body?.sessionId === 'string' ? req.body.sessionId.trim() : '';
    if (!sessionId) {
      return res.status(400).json({ error: 'Missing sessionId.' });
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      const ownerUid =
        session.metadata?.firebaseUid ?? session.client_reference_id;

      if (ownerUid !== req.user.uid) {
        return res
          .status(403)
          .json({ error: 'Checkout session does not belong to this user.' });
      }

      const paid =
        session.payment_status === 'paid' || session.status === 'complete';
      if (!paid) {
        return res.json({ subscription_status: 'free', verified: false });
      }

      const customerId =
        typeof session.customer === 'string'
          ? session.customer
          : session.customer?.id ?? null;
      const subscriptionId =
        typeof session.subscription === 'string'
          ? session.subscription
          : session.subscription?.id ?? null;

      await updateSubscriptionStatusByUid({
        uid: req.user.uid,
        subscriptionStatus: 'premium',
        stripeCustomerId: customerId,
        stripeSubscriptionId: subscriptionId,
        subscriptionCurrency: session.currency?.toUpperCase() ?? 'ZAR',
      });

      return res.json({ subscription_status: 'premium', verified: true });
    } catch (error) {
      console.error('Checkout verification failed:', error);
      return res
        .status(500)
        .json({ error: 'Could not verify checkout session.' });
    }
  }
);

// Stripe Billing Portal for managing or cancelling subscription
app.post('/api/billing/portal', requireAuth, async (req: AuthRequest, res) => {
  const stripe = getStripeClient();
  if (!stripe) {
    return res.status(503).json({
      code: 'STRIPE_NOT_CONFIGURED',
      error: 'Stripe is not configured in environment secrets.',
    });
  }

  if (!req.dbUser?.stripeCustomerId) {
    return res
      .status(400)
      .json({ error: 'No active billing customer record found.' });
  }

  const origin = resolveRequestOrigin(req);

  try {
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: req.dbUser.stripeCustomerId,
      return_url: `${origin}/`,
    });
    return res.json({ url: portalSession.url });
  } catch (error) {
    console.error('Billing portal creation failed:', error);
    return res
      .status(500)
      .json({ error: 'Could not open billing management portal.' });
  }
});

// Premium Feature API: Trigger Logging History (gated by subscription_status === 'premium')
app.get('/api/triggers', requireAuth, async (req: AuthRequest, res) => {
  if (!req.dbUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.dbUser.subscriptionStatus !== 'premium') {
    return res
      .status(403)
      .json({ error: 'Premium Focus subscription required.' });
  }
  try {
    const logs = await listTriggerLogsForUser(req.dbUser.id);
    return res.json({ logs });
  } catch (error) {
    console.error('Failed to list triggers:', error);
    return res.status(500).json({ error: 'Failed to load trigger history.' });
  }
});

app.post('/api/triggers', requireAuth, async (req: AuthRequest, res) => {
  if (!req.dbUser) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (req.dbUser.subscriptionStatus !== 'premium') {
    return res
      .status(403)
      .json({ error: 'Premium Focus subscription required.' });
  }

  const triggerType =
    typeof req.body?.triggerType === 'string'
      ? req.body.triggerType.trim().slice(0, 40)
      : '';
  const intensity = Number(req.body?.intensity);
  const notes =
    typeof req.body?.notes === 'string'
      ? req.body.notes.trim().slice(0, 500)
      : '';
  const outcome =
    req.body?.outcome === 'surfed' || req.body?.outcome === 'slipped'
      ? req.body.outcome
      : 'held';

  if (
    !triggerType ||
    !Number.isInteger(intensity) ||
    intensity < 1 ||
    intensity > 5
  ) {
    return res
      .status(400)
      .json({ error: 'Trigger type and intensity (1-5) are required.' });
  }

  try {
    const entry = await createTriggerLogForUser({
      userId: req.dbUser.id,
      triggerType,
      intensity,
      notes,
      outcome,
    });
    return res.status(201).json({ entry });
  } catch (error) {
    console.error('Failed to create trigger entry:', error);
    return res.status(500).json({ error: 'Failed to save trigger entry.' });
  }
});

app.delete(
  '/api/triggers/:id',
  requireAuth,
  async (req: AuthRequest, res) => {
    if (!req.dbUser) {
      return res.status(401).json({ error: 'Authentication required.' });
    }
    if (req.dbUser.subscriptionStatus !== 'premium') {
      return res
        .status(403)
        .json({ error: 'Premium Focus subscription required.' });
    }
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: 'Invalid trigger log ID.' });
    }
    try {
      const deleted = await deleteTriggerLogForUser(id, req.dbUser.id);
      if (!deleted) {
        return res.status(404).json({ error: 'Trigger entry not found.' });
      }
      return res.json({ deletedId: id });
    } catch (error) {
      console.error('Failed to delete trigger entry:', error);
      return res.status(500).json({ error: 'Failed to delete trigger entry.' });
    }
  }
);

// Ensure any unmatched or errored /api/* requests always return JSON, never HTML fallback
app.use('/api', (_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use(
  '/api',
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error('Unhandled API error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Internal server error.' });
    }
  }
);

// Public legal & Play Console / App Store required policy pages
app.get('/privacy', (_req, res) => {
  res.type('html').send(getPrivacyPolicyHtml());
});

app.get('/terms', (_req, res) => {
  res.type('html').send(getTermsOfServiceHtml());
});

app.get('/delete-account', (_req, res) => {
  res.type('html').send(getAccountDeletionHtml());
});

async function startServer() {
  const server = http.createServer(app);

  if (process.env.NODE_ENV !== 'production') {
    const disableHmr = process.env.DISABLE_HMR === 'true';
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
        ws: disableHmr ? false : undefined,
        hmr: disableHmr ? false : { server, path: '/__vite_hmr' },
      },
      appType: 'spa',
      plugins: disableHmr
        ? [
            {
              name: 'disable-vite-hmr-client-ws',
              enforce: 'post',
              transform(code, id) {
                const cleanId = id.split('?')[0].replace(/\\/g, '/');
                if (cleanId.endsWith('/vite/dist/client/client.mjs')) {
                  return {
                    code: code.replace(
                      /const transport = normalizeModuleRunnerTransport\(\(\(\) => \{[\s\S]*?\}\)\(\)\);/,
                      'const transport = normalizeModuleRunnerTransport({ async connect() {}, async disconnect() {}, send() {} });'
                    ),
                    map: null,
                  };
                }
              },
            },
          ]
        : [],
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  attachLiveVoiceWebSocket(server);

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`HOLDFIRM server running on port ${PORT}`);
    void db.execute(sql`SELECT 1`).catch(() => undefined);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
