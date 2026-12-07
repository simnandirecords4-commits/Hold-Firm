# HOLDFIRM — Google Play Store & Apple App Store Release Guide

This project is pre-configured with Capacitor native Android (`android/`) and iOS (`ios/`) projects, store icons (`store-assets/`), native microphone/privacy permissions, in-app + web account deletion, and policy endpoints (`/privacy`, `/terms`, `/delete-account`).

Because signed `.aab` (Android App Bundle) and `.ipa` (iOS Archive) binaries must be built and cryptographically signed with your own Play Console / Apple Developer certificates in Android Studio / Xcode, run the final signing and upload steps below from your workstation (macOS with Xcode for iOS; macOS/Windows/Linux with Android Studio for Android).

---

## 1. Environment & Sync Before Building Native Binaries

1. Deploy your Express + Cloud SQL backend (`server.ts`) to your HTTPS production host (for example, Cloud Run).
2. Point the mobile web bundle at your live backend URL:
   ```bash
   VITE_API_BASE_URL="https://your-production-backend.example" npm run cap:sync
   ```
   This compiles `dist/` and syncs it into `android/app/src/main/assets/public` and `ios/App/App/public`.

3. In Firebase Console (**Authentication → Settings → Authorized domains**), make sure your production backend domain, `localhost`, and Capacitor origins are authorized, and add your Android SHA-1 / SHA-256 signing fingerprints plus iOS bundle ID (`app.holdfirm.focus`) in Firebase Project Settings if you enable native Google Sign-In.

---

## 2. Google Play Store Submission (`android/`)

- **Application ID**: `app.holdfirm.focus`
- **Play Store 512×512 Icon**: `store-assets/play-store-icon-512.png`
- **Adaptive Launcher Icons**: `android/app/src/main/res/mipmap-*`
- **Permissions Configured**: `INTERNET`, `RECORD_AUDIO`, `MODIFY_AUDIO_SETTINGS`

### Build Signed App Bundle (`.aab`)
```bash
npx cap open android
```
Or build from CLI with Android SDK / Gradle installed:
```bash
cd android && ./gradlew bundleRelease
```
Upload `android/app/build/outputs/bundle/release/app-release.aab` in **Google Play Console**.

### Play Console Required URLs & Declarations
- **Privacy Policy URL**: `https://<your-backend-host>/privacy`
- **Account Deletion URL**: `https://<your-backend-host>/delete-account`
- **App Access**: Core tracking works without login; note in Play Console **App Access** instructions that reviewers can test signed-in features using a standard Google account (and in-app **Account → Delete account** deletes Firebase Auth, Cloud SQL profile, trigger logs, and any active subscription immediately).
- **Data Safety Form**:
  - Personal info (Email, User ID via Firebase Auth) — *Collected, App functionality & Account management, Encrypted in transit, User can request deletion.*
  - Audio (Microphone during live Voice of Jesus sessions) — *Processed transiently in real time, not retained as audio files.*

---

## 3. Apple App Store Submission (`ios/`)

- **Bundle Identifier**: `app.holdfirm.focus`
- **App Store 1024×1024 Icon**: `store-assets/app-store-icon-1024.png` (and `ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png`)
- **Privacy Strings Configured (`ios/App/App/Info.plist`)**:
  - `NSMicrophoneUsageDescription`
  - `ITSAppUsesNonExemptEncryption` = `false`

### Build & Archive in Xcode (macOS)
```bash
npx cap open ios
```
1. In Xcode, select **App → Signing & Capabilities**, choose your Apple Developer **Team**, and ensure bundle identifier is `app.holdfirm.focus`.
2. Select **Any iOS Device (arm64)** → **Product → Archive** → **Distribute App → App Store Connect**.

### App Store Connect Checklist
- **Privacy Policy URL**: `https://<your-backend-host>/privacy`
- **Support / Terms URL**: `https://<your-backend-host>/terms`
- **In-App Account Deletion (Guideline 5.1.1(v))**: Already built into **Account → Delete account & server data**.
- **In-App Payments (Guideline 3.1.1)**: Inside Capacitor native binaries, external web Stripe Checkout buttons are hidden automatically to stay compliant with Apple Guideline 3.1.1. If you wish to sell subscriptions directly inside the iOS/Android binaries instead of web-synced memberships, attach Apple StoreKit / Google Play Billing (for example via `@revenuecat/purchases-capacitor`) and sync entitlements to `/api/profile`.
