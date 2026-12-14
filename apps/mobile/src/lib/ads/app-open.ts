import { AppState, type AppStateStatus } from "react-native";
import type { AppOpenAd } from "react-native-google-mobile-ads";

import { adsSdk, adUnit, requestOptions } from "./sdk";

/**
 * App open ads: one on a cold start (after the first session) and one when the student
 * comes back to Luma after a while away. Returns from places Luma itself sent them
 * (a PDF viewer, the share sheet, a source web page, an ad they tapped) are skipped.
 */

const FRESH_FOR = 4 * 60 * 60 * 1000; // Google expires app open ads after four hours.
const MIN_AWAY = 30 * 1000;
const MIN_GAP = 3 * 60 * 1000;
const COLD_START_WINDOW = 6000;

let ad: AppOpenAd | null = null;
let loadedAt = 0;
let loading = false;
let showing = false;
let lastShown = 0;
let skipUntil = 0;
let wentAway = 0;
let coldStartUntil = 0;
let subscription: ReturnType<typeof AppState.addEventListener> | undefined;
let canShow = () => false;
let fullscreenBusy = () => false;

/** Call before Luma hands the student to another app or screen, so the return is not met with an ad. */
export function skipNextAppOpen(forMs = 30 * 60 * 1000) {
  skipUntil = Date.now() + forMs;
}

function load() {
  const sdk = adsSdk();
  const unit = adUnit("appOpen");
  if (!sdk || !unit || !canShow() || loading || showing) return;
  ad?.destroy();
  loading = true;
  loadedAt = 0;
  const next = sdk.AppOpenAd.createForAdRequest(unit, requestOptions);
  next.addAdEventListener(sdk.AdEventType.LOADED, () => {
    loading = false;
    loadedAt = Date.now();
    if (Date.now() < coldStartUntil) { coldStartUntil = 0; show(); }
  });
  next.addAdEventListener(sdk.AdEventType.ERROR, () => {
    loading = false;
    if (showing) { showing = false; load(); }
  });
  next.addAdEventListener(sdk.AdEventType.CLOSED, () => {
    showing = false;
    skipNextAppOpen(MIN_AWAY);
    load();
  });
  ad = next;
  next.load();
}

function show() {
  if (!ad || !canShow() || showing || fullscreenBusy()) return;
  if (Date.now() < skipUntil) return;
  if (!loadedAt || Date.now() - loadedAt > FRESH_FOR) { load(); return; }
  if (Date.now() - lastShown < MIN_GAP) return;
  showing = true;
  lastShown = Date.now();
  ad.show().catch(() => { showing = false; load(); });
}

function onAppState(state: AppStateStatus) {
  if (state === "background") { wentAway = Date.now(); return; }
  if (state !== "active" || !wentAway) return;
  const away = Date.now() - wentAway;
  wentAway = 0;
  if (Date.now() < skipUntil) { skipUntil = 0; return; }
  if (away >= MIN_AWAY) show();
}

/**
 * Starts the app open ad cycle once consent and SDK set-up are done.
 * `coldStart` shows the first ad as soon as it loads, if that happens within a few seconds.
 */
export function startAppOpenAds({ coldStart, isBusy, isAllowed }: { coldStart: boolean; isBusy: () => boolean; isAllowed: () => boolean }) {
  if (subscription || !adsSdk()) return;
  canShow = isAllowed;
  fullscreenBusy = isBusy;
  if (coldStart) coldStartUntil = Date.now() + COLD_START_WINDOW;
  subscription = AppState.addEventListener("change", onAppState);
  load();
  return () => {
    subscription?.remove();
    subscription = undefined;
    canShow = () => false;
    wentAway = 0;
    coldStartUntil = 0;
    if (!showing) {
      ad?.destroy();
      ad = null;
      loading = false;
      loadedAt = 0;
    }
  };
}

export const appOpenShowing = () => showing;
