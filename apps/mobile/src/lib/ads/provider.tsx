import { useQuery, useQueryClient } from "@tanstack/react-query";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Haptics from "expo-haptics";
import { router } from "expo-router";
import type { RewardedAd } from "react-native-google-mobile-ads";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { api } from "@/lib/api";
import { authClient } from "@/lib/auth";
import { accountHeaders, refreshPoints, usePoints } from "@/lib/points";
import { usePremium } from "@/lib/premium";
import { UnlockSheet } from "@/components/unlock-sheet";
import { appOpenShowing, skipNextAppOpen, startAppOpenAds } from "./app-open";
import { adsSdk, adUnit, requestOptions } from "./sdk";

/** Papers one rewarded ad unlocks. */
export const PAPERS_PER_AD = 3;
const STORE = "luma.ads.v1";
const MAX_REMEMBERED = 400;

export type RewardStatus = "idle" | "loading" | "ready" | "showing" | "failed";
export type WatchResult = "earned" | "dismissed" | "unavailable";

interface Saved { credits: number; unlocked: string[]; launches: number }

type Pending = { kind: "paper"; paperId: string; title: string; run: () => void } | { kind: "credits" };

interface AdsValue {
  /** The ads SDK is in this build and consent allows requests. */
  enabled: boolean;
  credits: number;
  confirmingReward: boolean;
  supportsAdRewards: boolean;
  offerPaperCredits: () => void;
  isUnlocked: (paperId: string) => boolean;
  /**
   * Runs `run` for a paper the student may open: one already unlocked, or one a credit
   * pays for. With no credits left it asks them to watch a rewarded ad first.
   */
  withPaper: (paperId: string, title: string, run: () => void) => void;
}

const Context = createContext<AdsValue | null>(null);

type Rewarded = RewardedAd;
interface RewardTicket { id: string; owner: string }
interface RewardCheck extends RewardTicket { until: number }
interface RewardResult { status: "pending" | "verified" | "expired"; points: number }
const AD_MAX_AGE = 55 * 60_000;

export function AdsProvider({ children, onboarded }: { children: ReactNode; onboarded: boolean }) {
  const sdk = adsSdk();
  const { available: premiumAvailable, canShowAds } = usePremium();
  const adsAllowed = useRef(canShowAds);
  adsAllowed.current = canShowAds;
  const userId = authClient.useSession().data?.user.id;
  const userRef = useRef(userId);
  userRef.current = userId;
  const client = useQueryClient();
  const points = usePoints(userId);
  const [rewardCheck, setRewardCheck] = useState<RewardCheck>();
  const checking = rewardCheck?.owner === userId && Boolean(rewardCheck);
  const verification = useQuery({
    queryKey: ["ad-reward-check", userId, rewardCheck?.id],
    enabled: checking,
    queryFn: ({ signal }) => api<RewardResult>(`/points/rewarded-ads/${rewardCheck!.id}`, {
      headers: accountHeaders(userId!), signal,
    }),
    retry: false,
    refetchInterval: ({ state }) => rewardCheck && Date.now() < rewardCheck.until
      && (!state.data || state.data.status === "pending") ? 2500 : false,
  });
  useEffect(() => {
    if (userId && verification.data?.status === "verified") void refreshPoints(client, userId);
  }, [client, userId, verification.data]);
  const [saved, setSaved] = useState<Saved>({ credits: 0, unlocked: [], launches: 0 });
  const [loaded, setLoaded] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const enabled = initialized && canShowAds;
  // Consent refused or the SDK failed to start: no ad can be shown, so nothing is gated.
  const [off, setOff] = useState(false);
  const [pending, setPending] = useState<Pending | null>(null);
  const [status, setStatus] = useState<RewardStatus>("idle");
  const savedRef = useRef(saved);
  savedRef.current = saved;

  const persist = useCallback((next: Saved) => {
    savedRef.current = next;
    setSaved(next);
    AsyncStorage.setItem(STORE, JSON.stringify(next)).catch(() => undefined);
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(STORE).then((raw) => {
      const value: Saved = { credits: 0, unlocked: [], launches: 0, ...(raw ? JSON.parse(raw) as Partial<Saved> : {}) };
      persist({ ...value, launches: value.launches + 1 });
    }).catch(() => undefined).finally(() => setLoaded(true));
  }, [persist]);

  /* ── SDK set-up: consent first, then initialise ── */
  useEffect(() => {
    if (!sdk || !canShowAds || initialized || off) return;
    let cancelled = false;
    (async () => {
      let canRequest = true;
      try {
        const info = await sdk.AdsConsent.gatherConsent();
        canRequest = info.canRequestAds;
      } catch (error) {
        // A consent form that fails to load must not lock the student out of papers.
        console.warn("Ad consent could not be gathered", error);
        canRequest = await sdk.AdsConsent.getConsentInfo().then((info) => info.canRequestAds).catch(() => true);
      }
      if (cancelled) return;
      if (!canRequest) { setOff(true); return; }
      await sdk.default().setRequestConfiguration({ maxAdContentRating: sdk.MaxAdContentRating.T });
      await sdk.default().initialize();
      if (!cancelled) setInitialized(true);
    })().catch((error) => {
      if (!cancelled) { console.warn("Ads failed to start", error); setOff(true); }
    });
    return () => { cancelled = true; };
  }, [sdk, canShowAds, initialized, off]);

  /* ── Rewarded ad: kept preloaded so the unlock is instant ── */
  const rewarded = useRef<Rewarded | null>(null);
  const ticket = useRef<RewardTicket | null>(null);
  const loadedFor = useRef<string | undefined>(undefined);
  const loadedAt = useRef(0);
  const loadingRequest = useRef<AbortController | null>(null);
  const earned = useRef(false);
  const resolver = useRef<((result: WatchResult) => void) | null>(null);
  const statusRef = useRef<RewardStatus>("idle");
  const setReward = useCallback((next: RewardStatus) => { statusRef.current = next; setStatus(next); }, []);

  const discardAd = useCallback(() => {
    loadingRequest.current?.abort();
    loadingRequest.current = null;
    rewarded.current?.destroy();
    rewarded.current = null;
    ticket.current = null;
    setReward("idle");
  }, [setReward]);

  const loadRewarded = useCallback(async () => {
    if (!adsAllowed.current) return;
    const unit = adUnit("rewarded");
    if (!sdk || !unit || ["loading", "showing", "ready"].includes(statusRef.current)) return;
    rewarded.current?.destroy();
    rewarded.current = null;
    setReward("loading");
    const owner = userRef.current;
    const request = new AbortController();
    loadingRequest.current = request;
    let tracked: RewardTicket | null = null;
    if (owner && unit !== sdk.TestIds.REWARDED) {
      const deadline = setTimeout(() => request.abort(), 3000);
      try {
        const result = await api<{ ticket: string | null }>("/points/rewarded-ads", {
          method: "POST", headers: accountHeaders(owner), body: JSON.stringify({ adUnit: unit }), signal: request.signal,
        });
        if (result.ticket) tracked = { owner, id: result.ticket };
      } catch {
        // The paper unlock still uses the native reward when leaderboard verification is unavailable.
      } finally {
        clearTimeout(deadline);
      }
    }
    if (loadingRequest.current !== request || owner !== userRef.current || !adsAllowed.current) return;
    loadingRequest.current = null;
    loadedFor.current = owner;
    loadedAt.current = Date.now();
    ticket.current = tracked;
    let ad: Rewarded;
    try {
      ad = sdk.RewardedAd.createForAdRequest(unit, tracked ? {
        ...requestOptions, serverSideVerificationOptions: { customData: tracked.id },
      } : requestOptions);
    } catch {
      setReward("failed");
      return;
    }
    const finish = (result: WatchResult) => {
      const resolve = resolver.current;
      resolver.current = null;
      resolve?.(result);
    };
    ad.addAdEventListener(sdk.RewardedAdEventType.LOADED, () => setReward("ready"));
    ad.addAdEventListener(sdk.RewardedAdEventType.EARNED_REWARD, () => { earned.current = true; });
    ad.addAdEventListener(sdk.AdEventType.ERROR, () => {
      const wasShowing = statusRef.current === "showing";
      setReward("failed");
      if (wasShowing) finish("unavailable");
    });
    ad.addAdEventListener(sdk.AdEventType.CLOSED, () => {
      skipNextAppOpen(60 * 1000);
      if (earned.current && tracked) {
        setRewardCheck({ ...tracked, until: Date.now() + 45_000 });
      }
      discardAd();
      finish(earned.current ? "earned" : "dismissed");
    });
    ad.addAdEventListener(sdk.AdEventType.CLICKED, () => skipNextAppOpen());
    rewarded.current = ad;
    try { ad.load(); } catch { setReward("failed"); }
  }, [sdk, discardAd, setReward]);

  useEffect(() => {
    if (statusRef.current !== "showing") discardAd();
    if (!canShowAds) setPending(null);
  }, [userId, canShowAds, discardAd]);

  useEffect(() => {
    if (enabled && status === "idle") void loadRewarded();
  }, [enabled, status, userId, loadRewarded]);

  useEffect(() => () => {
    loadingRequest.current?.abort();
    loadingRequest.current = null;
    rewarded.current?.destroy();
    rewarded.current = null;
    statusRef.current = "idle";
  }, []);

  /* ── App open ads: not on the very first launch, nor before onboarding ── */
  const appOpenStarted = useRef(false);
  useEffect(() => {
    if (enabled && loaded && onboarded) {
      const stop = startAppOpenAds({
        coldStart: !appOpenStarted.current && savedRef.current.launches > 1,
        isBusy: () => statusRef.current === "showing" || resolver.current !== null,
        isAllowed: () => adsAllowed.current,
      });
      appOpenStarted.current = true;
      return stop;
    }
  }, [enabled, loaded, onboarded]);

  const watch = useCallback(() => new Promise<WatchResult>((resolve) => {
    const ad = rewarded.current;
    if (!adsAllowed.current || !ad || statusRef.current !== "ready" || appOpenShowing()) { resolve("unavailable"); return; }
    if (loadedFor.current !== userRef.current || Date.now() - loadedAt.current >= AD_MAX_AGE) {
      discardAd();
      resolve("unavailable");
      return;
    }
    earned.current = false;
    resolver.current = resolve;
    setReward("showing");
    ad.show().catch(() => { setReward("failed"); resolver.current = null; resolve("unavailable"); });
  }), [discardAd, setReward]);

  /* ── Credits ── */
  const isUnlocked = useCallback((paperId: string) => saved.unlocked.includes(paperId), [saved.unlocked]);

  const spend = useCallback((paperId: string, extraCredits = 0) => {
    const current = savedRef.current;
    const credits = current.credits + extraCredits;
    if (current.unlocked.includes(paperId)) {
      if (extraCredits) persist({ ...current, credits });
      return true;
    }
    if (credits <= 0) return false;
    persist({ ...current, credits: credits - 1, unlocked: [paperId, ...current.unlocked].slice(0, MAX_REMEMBERED) });
    return true;
  }, [persist]);

  const withPaper = useCallback((paperId: string, title: string, run: () => void) => {
    // Builds without the ads SDK (Expo Go, web) cannot show the ad, so papers stay open there.
    if (!adsAllowed.current || !sdk || off || spend(paperId)) { run(); return; }
    if (enabled && (statusRef.current === "failed" || statusRef.current === "idle")) void loadRewarded();
    setPending({ kind: "paper", paperId, title, run });
  }, [sdk, off, enabled, spend, loadRewarded]);

  const offerPaperCredits = useCallback(() => {
    if (!enabled || !adsAllowed.current) return;
    if (statusRef.current === "failed" || statusRef.current === "idle") void loadRewarded();
    setPending({ kind: "credits" });
  }, [enabled, loadRewarded]);

  const onWatch = useCallback(async () => {
    const owner = userRef.current;
    const result = await watch();
    if (owner !== userRef.current || !adsAllowed.current) return result;
    if (result === "unavailable") { void loadRewarded(); return result; }
    if (result === "earned" && pending) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
      setPending(null);
      if (pending.kind === "paper") {
        spend(pending.paperId, PAPERS_PER_AD);
        // Let the ad's own screen finish closing before the download or browser opens.
        setTimeout(pending.run, 350);
      } else {
        const current = savedRef.current;
        persist({ ...current, credits: current.credits + PAPERS_PER_AD });
      }
    }
    return result;
  }, [watch, loadRewarded, pending, spend, persist]);

  /** When no ad can be served, the student still gets this one paper rather than a dead end. */
  const onSkip = useCallback(() => {
    if (!adsAllowed.current || pending?.kind !== "paper") return;
    const current = savedRef.current;
    persist({ ...current, unlocked: [pending.paperId, ...current.unlocked].slice(0, MAX_REMEMBERED) });
    const run = pending.run;
    setPending(null);
    setTimeout(run, 250);
  }, [pending, persist]);

  const confirmingReward = checking && Date.now() < rewardCheck!.until
    && (!verification.data || verification.data.status === "pending");
  const adRule = points.data?.rules.find((rule) => rule.action === "rewarded_ad");
  const offerPoints = status === "ready" && ticket.current?.owner === userId ? adRule?.points : undefined;
  const supportsAdRewards = Boolean(enabled && sdk && adUnit("rewarded") !== sdk.TestIds.REWARDED && points.data?.adRewards?.enabled);
  const value = useMemo<AdsValue>(() => ({ enabled, credits: saved.credits, confirmingReward, supportsAdRewards, offerPaperCredits, isUnlocked, withPaper }),
    [enabled, saved.credits, confirmingReward, supportsAdRewards, offerPaperCredits, isUnlocked, withPaper]);

  return (
    <Context.Provider value={value}>
      {children}
      <UnlockSheet
        visible={canShowAds && pending !== null}
        title={pending?.kind === "paper" ? pending.title : undefined}
        status={enabled ? status : "loading"}
        perAd={PAPERS_PER_AD}
        points={offerPoints}
        onWatch={onWatch}
        onRetry={loadRewarded}
        onSkip={onSkip}
        onClose={() => setPending(null)}
        onUpgrade={premiumAvailable ? () => {
          setPending(null);
          router.push("/premium");
        } : undefined}
      />
    </Context.Provider>
  );
}

export function useAds() {
  const value = useContext(Context);
  if (!value) throw new Error("useAds must be used inside AdsProvider");
  return value;
}
