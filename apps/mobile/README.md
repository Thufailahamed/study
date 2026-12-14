# Luma mobile

The Luma student app for iOS and Android, built with Expo (SDK 58) and Expo Router. It uses the same Hono Worker API, Cloudflare D1 database and Better Auth accounts as the web app, so a student signs in with one account everywhere.

## What it does

- **Past papers**: browse the A/L archive (1997–2026) by year, medium, paper type and subject, then download PDFs for offline use.
- **Leaderboard** — Earn 10 points for your first signed-in visit each day, 5 per new Luma-hosted paper saved offline, and 15 per new study note completed. Up to five paper downloads and five notes earn points each day, using Sri Lanka time. Weekly rankings reset Monday. Join or leave rankings under a generated alias from Home or Profile. Existing downloads and completed notes keep their status, with points awarded for new activity after launch.
- **Saved offline**: every download lives on the device with open (Quick Look on iOS), share and remove.
- **Study materials**: subject syllabus maps, study notes per topic in English, Sinhala or Tamil, and downloadable notes from `/resources`.
- **Accounts**: sign in or register with the web app's Better Auth instance. Members-only resource files download with the session cookie.

## API it uses

All calls go to `${EXPO_PUBLIC_API_URL}/api/v1`:

| Route | Use |
| --- | --- |
| `GET /papers`, `/papers/facets`, `/papers/{id}` | Past paper archive (new, read-only, backed by `infrastructure/exam-archive/al-1997-2026.json`) |
| `GET /catalogue`, `/subjects/{id}?locale=` | Subjects, topics and study notes |
| `GET /resources`, `/resources/{id}/file` | Downloadable study materials |
| `GET /student` | Signed-in student summary |
| `/auth/*` | Better Auth, with the `@better-auth/expo` server plugin and `luma://` as a trusted origin |

## Run locally

From the repository root, start the API (`pnpm dev`, or `pnpm --filter @study/api dev`), then:

```sh
cp apps/mobile/.env.example apps/mobile/.env
pnpm --filter @study/mobile start
```

Press `i` for the iOS simulator or `a` for the Android emulator, or scan the QR code with Expo Go. On a physical phone, set `EXPO_PUBLIC_API_URL` to your computer's LAN address and run the Worker with `--ip 0.0.0.0`.

A local-only test account was created while building the app: `mobile-test@luma.local` / `Luma-5V-D39vS2p0j`. It exists only in the local D1 database.

## Checks

```sh
pnpm --filter @study/mobile typecheck
pnpm --filter @study/mobile lint
```

## Release builds

Use EAS: `npx eas-cli@latest build --platform all`. Set `EXPO_PUBLIC_API_URL` to the production API origin in the EAS environment. The production API must keep `luma://` in Better Auth's `trustedOrigins` (see `packages/auth/index.ts`).


### Rewarded-ad points

Each completed rewarded ad unlocks three papers and earns a signed-in learner 5 leaderboard points after verification. Learners can watch another ad from the leaderboard at any time to earn more paper unlocks and points. The paper unlock is granted immediately by the native ad SDK. Leaderboard points appear after the API receives a signed AdMob callback.

Configure the real iOS and Android rewarded ad units in the mobile release environment and set the API Worker variable `ADMOB_REWARDED_AD_UNITS` to the same full unit IDs, separated by commas. In AdMob, set server-side verification on each of those units to the API's HTTPS `/api/v1/ads/admob/reward` URL. Apply the D1 migrations before deploying the API. Google's sample ad units do not earn leaderboard points.

### Luma Premium

Premium applies to the iOS and Android app. A signed-in learner’s Luma account ID is their RevenueCat App User ID on both platforms. The active `premium` entitlement removes banner, native, app-open and rewarded ads and bypasses paper unlock credits for opening and downloading papers. Signed-in Premium learners also have access to all currently published members’ study materials. Saved files stay on the device.

1. The [Luma RevenueCat project](https://app.revenuecat.com/projects/ab19f2e0/overview) has app records for `lk.luma.study`. Connect the store accounts by configuring the [Apple in-app purchase key](https://www.revenuecat.com/docs/service-credentials/itunesconnect-app-specific-shared-secret/in-app-purchase-key-configuration), [Google Play service credentials](https://www.revenuecat.com/docs/service-credentials/creating-play-service-credentials), and the [store event notifications](https://www.revenuecat.com/docs/platform-resources/server-notifications).
2. Create these auto-renewing products. Put both Apple products in the same subscription group and use auto-renewing Google Play base plans.

   | Plan | Sri Lanka target price | Apple product ID | Play base plan in `luma_premium` | RevenueCat package |
   | --- | --- | --- | --- | --- |
   | Monthly | LKR 290 | `luma_premium_monthly` | `monthly` | `$rc_monthly` |
   | Every three months | LKR 790 | `luma_premium_quarterly` | `quarterly` | `$rc_three_month` |

   Set the prices in the store consoles. Apple lists Sri Lanka in USD, so confirm the closest supported USD price points before publishing there. Confirm the final Sri Lanka prices in Play Console, too. The paywall displays the localized store prices. [Apple subscription price points](https://developer.apple.com/help/app-store-connect/manage-subscriptions/manage-pricing-for-auto-renewable-subscriptions) · [Apple storefront currency](https://developer.apple.com/help/app-store-connect/reference/in-app-purchases-and-subscriptions/auto-renewable-subscription-price-increase-thresholds)
3. The products are already mapped to the current `default` offering and `premium` entitlement in RevenueCat. The project allows transfers only when there are no active subscriptions, so a learner cannot move another Luma account’s active subscription by restoring on a shared device.
4. Set the iOS and Android public SDK keys from RevenueCat and the published Privacy Policy and Terms of Use URLs in the EAS build environments. See [the mobile environment example](.env.example). iOS uses Apple’s standard EULA if no custom Terms of Use URL is provided. Use RevenueCat React Native SDK 11 with this app’s CocoaPods build.
5. Rebuild the native apps. Luma’s RevenueCat Test Store offers simulated USD 0.99 monthly and USD 2.49 quarterly plans. Use `EXPO_PUBLIC_REVENUECAT_TEST_API_KEY` in a development build to test them. For Apple Sandbox and Play testing, use the respective platform keys and clear the Test Store override. From Profile, open Luma Premium, sign in, and exercise both plans, a cancelled or pending checkout, restore on the same Luma account, account switching, and subscription management. Verify that active Premium skips the paper gate and all ad placements and that expiry returns the account to the free tier. [RevenueCat Expo setup](https://www.revenuecat.com/docs/getting-started/installation/expo)
