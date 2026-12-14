import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AppState, Linking, NativeModules, Platform } from "react-native";
import type { CustomerInfo, PurchasesError, PurchasesPackage } from "react-native-purchases";

import { skipNextAppOpen } from "./ads/app-open";
import { authClient } from "./auth";

const ENTITLEMENT = "premium";
const REFRESH_INTERVAL = 5 * 60_000;
const apiKey = Platform.select({
  ios: process.env.EXPO_PUBLIC_REVENUECAT_IOS_API_KEY,
  android: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_API_KEY,
});
const configuredTestKey = process.env.EXPO_PUBLIC_REVENUECAT_TEST_API_KEY?.trim();
const testKey = __DEV__ && configuredTestKey?.startsWith("test_") ? configuredTestKey : undefined;
const sdkKey = (testKey || apiKey)?.trim();

type PurchasesSdk = typeof import("react-native-purchases").default;
type Plan = { period: "month" | "3 months"; item: PurchasesPackage };
type CheckoutResult = "active" | "cancelled" | "pending" | "inactive";
type Status = "checking" | "free" | "active" | "error" | "unavailable";

interface PremiumValue {
  available: boolean;
  testStore: boolean;
  userId?: string;
  status: Status;
  busy: "purchase" | "restore" | "manage" | null;
  canShowAds: boolean;
  canManage: boolean;
  refresh: () => Promise<void>;
  loadPlans: () => Promise<Plan[]>;
  purchase: (item: PurchasesPackage) => Promise<CheckoutResult>;
  restore: () => Promise<CheckoutResult>;
  manage: () => Promise<void>;
}

const Context = createContext<PremiumValue | null>(null);

function getPurchases(): PurchasesSdk | null {
  if (!sdkKey || (!__DEV__ && sdkKey.startsWith("test_")) || !NativeModules.RNPurchases
    || (Platform.OS !== "ios" && Platform.OS !== "android")) return null;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  return (require("react-native-purchases") as typeof import("react-native-purchases")).default;
}

function verificationFailed(info: CustomerInfo) {
  return info.entitlements.verification === "FAILED" || info.entitlements.active[ENTITLEMENT]?.verification === "FAILED";
}

function hasPremium(info: CustomerInfo) {
  return Boolean(info.entitlements.active[ENTITLEMENT]?.isActive && !verificationFailed(info));
}

function restoreBelongsToAnotherAccount(purchases: PurchasesSdk, code: PurchasesError["code"] | undefined) {
  return code !== undefined && (code === purchases.PURCHASES_ERROR_CODE.RECEIPT_ALREADY_IN_USE_ERROR
    || code === purchases.PURCHASES_ERROR_CODE.RECEIPT_IN_USE_BY_OTHER_SUBSCRIBER_ERROR);
}

export function PremiumProvider({ children }: { children: ReactNode }) {
  const { data, isPending } = authClient.useSession();
  const userId = data?.user.id;
  const [sdk] = useState(getPurchases);
  const [account, setAccount] = useState<{ id: string; info: CustomerInfo | null }>();
  const [busy, setBusy] = useState<PremiumValue["busy"]>(null);
  const action = useRef<PremiumValue["busy"]>(null);
  const currentUser = useRef(userId);
  currentUser.current = userId;
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  // Serialize store calls and account switches. A checkout always belongs to the
  // Luma account that started it, even if the session changes before it finishes.
  const run = useCallback(<T,>(operation: (purchases: PurchasesSdk, owner: string) => Promise<T>) => {
    const owner = userId;
    const task = queue.current.then(async () => {
      if (!sdk || !sdkKey || !owner || owner !== currentUser.current) throw new Error("Sign in to your Luma account and try again.");
      if (!(await sdk.isConfigured())) {
        sdk.configure({
          apiKey: sdkKey, appUserID: owner,
          entitlementVerificationMode: sdk.ENTITLEMENT_VERIFICATION_MODE.INFORMATIONAL,
        });
      }
      if (await sdk.getAppUserID() !== owner) await sdk.logIn(owner);
      if (owner !== currentUser.current) throw new Error("Your Luma account changed. Try again.");
      return operation(sdk, owner);
    });
    queue.current = task.catch(() => undefined);
    return task;
  }, [sdk, userId]);

  const save = useCallback((id: string, info: CustomerInfo) => {
    if (currentUser.current === id) setAccount({ id, info });
  }, []);

  const refresh = useCallback(async () => {
    if (!sdk || !userId) return;
    try {
      await run(async (purchases, owner) => save(owner, await purchases.getCustomerInfo()));
    } catch {
      if (currentUser.current === userId) {
        setAccount((previous) => previous?.id === userId && previous.info ? previous : { id: userId, info: null });
      }
    }
  }, [run, save, sdk, userId]);

  useEffect(() => {
    if (!userId) setAccount(undefined);
    if (!sdk || !userId) return;
    void refresh();
    const refreshInForeground = () => { if (AppState.currentState === "active" && !action.current) void refresh(); };
    const listener = AppState.addEventListener("change", refreshInForeground);
    const interval = setInterval(refreshInForeground, REFRESH_INTERVAL);
    return () => { listener.remove(); clearInterval(interval); };
  }, [refresh, sdk, userId]);

  const loadPlans = useCallback(() => run(async (purchases) => {
    const { current } = await purchases.getOfferings();
    const plans: Plan[] = [];
    if (current?.monthly) plans.push({ period: "month", item: current.monthly });
    if (current?.threeMonth) plans.push({ period: "3 months", item: current.threeMonth });
    return plans;
  }), [run]);

  const runAction = useCallback(async <T,>(kind: NonNullable<PremiumValue["busy"]>, operation: (purchases: PurchasesSdk, owner: string) => Promise<T>) => {
    if (action.current) throw new Error("A store action is already in progress.");
    action.current = kind;
    setBusy(kind);
    skipNextAppOpen();
    try {
      return await run(operation);
    } finally {
      action.current = null;
      setBusy(null);
      void refresh();
    }
  }, [refresh, run]);

  const purchase = useCallback((item: PurchasesPackage) => runAction("purchase", async (purchases, owner): Promise<CheckoutResult> => {
    try {
      const { customerInfo } = await purchases.purchasePackage(item);
      save(owner, customerInfo);
      return hasPremium(customerInfo) ? "active" : "inactive";
    } catch (error) {
      const purchaseError = error as Partial<PurchasesError>;
      if (purchaseError?.userCancelled || purchaseError?.code === purchases.PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return "cancelled";
      if (purchaseError?.code === purchases.PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR) return "pending";
      if (restoreBelongsToAnotherAccount(purchases, purchaseError?.code)) {
        throw new Error("This subscription belongs to another Luma account. Sign in to that account to restore it.");
      }
      if (purchaseError?.code === purchases.PURCHASES_ERROR_CODE.PRODUCT_ALREADY_PURCHASED_ERROR) {
        throw new Error("This store account already owns a subscription. Try Restore purchases.");
      }
      throw new Error("The store couldn’t complete your purchase. Try again or restore purchases.");
    }
  }), [runAction, save]);

  const restore = useCallback(() => runAction("restore", async (purchases, owner): Promise<CheckoutResult> => {
    try {
      const info = await purchases.restorePurchases();
      save(owner, info);
      return hasPremium(info) ? "active" : "inactive";
    } catch (error) {
      const code = (error as Partial<PurchasesError>)?.code;
      if (code === purchases.PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR) return "cancelled";
      if (restoreBelongsToAnotherAccount(purchases, code)) {
        throw new Error("This subscription belongs to another Luma account. Sign in to that account to restore it.");
      }
      throw new Error("The store couldn’t restore your purchases. Check your connection and try again.");
    }
  }), [runAction, save]);

  const info = account?.id === userId ? account?.info : undefined;
  let status: Status = "unavailable";
  if (sdk) {
    if (info) status = verificationFailed(info) ? "error" : hasPremium(info) ? "active" : "free";
    else if (info === null) status = "error";
    else status = userId || isPending ? "checking" : "free";
  }
  const managementUrl = info?.managementURL;
  const manage = useCallback(() => runAction("manage", async () => {
    if (!managementUrl) throw new Error("Open subscriptions in the store where you purchased Premium.");
    await Linking.openURL(managementUrl);
  }), [managementUrl, runAction]);

  return (
    <Context.Provider value={{
      available: Boolean(sdk), testStore: Boolean(testKey), userId, status, busy, canManage: Boolean(managementUrl),
      canShowAds: !busy && (status === "free" || status === "unavailable"),
      refresh, loadPlans, purchase, restore, manage,
    }}>
      {children}
    </Context.Provider>
  );
}

export function usePremium() {
  const value = useContext(Context);
  if (!value) throw new Error("usePremium must be used inside PremiumProvider");
  return value;
}
