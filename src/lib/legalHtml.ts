interface LegalPageOptions {
  title: string;
  subtitle: string;
  bodyHtml: string;
}

function renderLegalPage({ title, subtitle, bodyHtml }: LegalPageOptions): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title} — HOLDFIRM</title>
    <style>
      :root {
        color-scheme: dark;
      }
      body {
        margin: 0;
        background: #070a12;
        color: #f4f5f7;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        line-height: 1.65;
        padding: 40px 20px 64px;
      }
      main {
        max-width: 760px;
        margin: 0 auto;
        background: #0d1220;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        padding: 32px 28px;
      }
      header {
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        padding-bottom: 18px;
        margin-bottom: 24px;
      }
      .brand {
        font-size: 13px;
        letter-spacing: 0.12em;
        font-weight: 700;
        color: #e07a2f;
        text-transform: uppercase;
        margin-bottom: 6px;
      }
      h1 {
        margin: 0;
        font-size: 26px;
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      .subtitle {
        margin: 6px 0 0;
        font-size: 13px;
        color: #9ba3b0;
      }
      h2 {
        margin: 26px 0 8px;
        font-size: 16px;
        font-weight: 600;
        color: #f4f5f7;
      }
      p, li {
        font-size: 14px;
        color: #d0d5dd;
      }
      ul {
        padding-left: 20px;
      }
      a {
        color: #e07a2f;
      }
      footer {
        margin-top: 28px;
        padding-top: 18px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 12px;
        color: #9ba3b0;
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
      }
    </style>
  </head>
  <body>
    <main>
      <header>
        <div class="brand">HOLDFIRM — Reclaim Your Focus</div>
        <h1>${title}</h1>
        <p class="subtitle">${subtitle}</p>
      </header>
      ${bodyHtml}
      <footer>
        <a href="/">Return to App</a>
        <a href="/privacy">Privacy Policy</a>
        <a href="/terms">Terms of Service</a>
        <a href="/delete-account">Account Deletion</a>
      </footer>
    </main>
  </body>
</html>`;
}

export function getPrivacyPolicyHtml(): string {
  return renderLegalPage({
    title: 'Privacy Policy',
    subtitle: 'Effective Date: November 13, 2026',
    bodyHtml: `
      <p>HOLDFIRM is designed with privacy first. Core streak tracking, calendar status, daily check-ins, and personal notes stay locally on your device unless you sign in to use cloud account features.</p>
      <h2>1. Data Stored Locally on Your Device</h2>
      <ul>
        <li>Streak start date, clean/slip day calendar logs, slip timestamps, daily intention text, optional daily check-in reflections, pinned Scripture verse, theme selection, and lockdown timer state are stored in your device's local browser storage.</li>
        <li>You can export or permanently clear local data at any time from the <strong>Backup</strong> tab inside the app.</li>
      </ul>
      <h2>2. Optional Account & Cloud Data</h2>
      <ul>
        <li><strong>Google Sign-In (Firebase Authentication):</strong> If you choose to sign in, HOLDFIRM receives your Firebase UID and email address to authenticate your session.</li>
        <li><strong>Membership & Trigger Logs (PostgreSQL on Google Cloud SQL):</strong> Account records store your UID, email, subscription tier, billing currency, and (for Premium members) trigger logs you explicitly submit.</li>
      </ul>
      <h2>3. Live Voice Guidance (Microphone Access)</h2>
      <ul>
        <li>Microphone access is strictly optional and used only when you actively start a live Voice of Jesus encouragement session in the Overview or Urge Surf screen.</li>
        <li>Real-time audio is streamed over an encrypted WebSocket connection exclusively to fulfill the live voice guidance session and is not retained by HOLDFIRM as recordings.</li>
      </ul>
      <h2>4. Payments</h2>
      <ul>
        <li>Web subscriptions are processed securely by Stripe. HOLDFIRM never stores credit card numbers.</li>
      </ul>
      <h2>5. Account & Data Deletion</h2>
      <p>You can permanently delete your cloud account, authentication login, active subscription, and trigger logs directly inside the app under <strong>Account &rarr; Delete account & server data</strong>, or review instructions at <a href="/delete-account">/delete-account</a>.</p>
    `,
  });
}

export function getTermsOfServiceHtml(): string {
  return renderLegalPage({
    title: 'Terms of Service',
    subtitle: 'Effective Date: November 13, 2026',
    bodyHtml: `
      <h2>1. Purpose & Non-Medical Disclaimer</h2>
      <p>HOLDFIRM is a personal habit-tracking, focus, breathing, and faith-based encouragement tool. It does not provide medical, psychological, psychiatric, or clinical therapy and is not a substitute for professional healthcare.</p>
      <h2>2. Accounts & Acceptable Use</h2>
      <ul>
        <li>You are responsible for keeping your Google login credentials secure.</li>
        <li>You agree not to abuse, reverse-engineer, or disrupt HOLDFIRM servers, WebSocket streams, or payment endpoints.</li>
      </ul>
      <h2>3. Subscriptions & Cancellation</h2>
      <ul>
        <li>Core streak tracking, breathing exercises, Scripture anchors, and local JSON backup are available free of charge.</li>
        <li>Paid memberships unlock persistent trigger history, guided emergency routines, weekly progress summaries, and live Voice of Jesus sessions.</li>
        <li>You may cancel recurring web subscriptions anytime through the Billing Portal in the Pricing or Account tabs, or by deleting your account.</li>
      </ul>
      <h2>4. Account Termination</h2>
      <p>You may permanently delete your HOLDFIRM account at any time in the in-app <strong>Account</strong> tab.</p>
    `,
  });
}

export function getAccountDeletionHtml(): string {
  return renderLegalPage({
    title: 'Account & Data Deletion',
    subtitle: 'Google Play & Apple App Store Data Deletion Instructions',
    bodyHtml: `
      <h2>How to Delete Your HOLDFIRM Account Immediately</h2>
      <ol>
        <li>Open <strong>HOLDFIRM</strong> on your device or at <a href="/">the web app</a>.</li>
        <li>Open the <strong>Account</strong> tab in the top navigation bar and ensure you are signed in with your Google account.</li>
        <li>Select <strong>Delete account</strong>, choose whether to also erase on-device local logs, type <strong>DELETE</strong>, and click <strong>Confirm permanent deletion</strong>.</li>
      </ol>
      <h2>What Data Is Deleted Immediately</h2>
      <ul>
        <li>Your Firebase Authentication account login.</li>
        <li>Your Cloud SQL user profile (UID, email, subscription status, billing reference).</li>
        <li>All server-stored trigger log entries linked to your account.</li>
        <li>Any active recurring Stripe subscription is cancelled immediately upon deletion.</li>
      </ul>
      <h2>On-Device Data</h2>
      <p>Local streak logs and daily check-in reflections stored solely on your device can also be wiped automatically during account deletion or manually anytime under <strong>Backup &rarr; Clear all data on this device</strong>.</p>
    `,
  });
}
