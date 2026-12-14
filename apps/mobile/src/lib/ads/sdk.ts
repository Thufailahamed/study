import { Platform, TurboModuleRegistry } from "react-native";

type AdsLib = typeof import("react-native-google-mobile-ads");

let cached: AdsLib | null | undefined;

/**
 * The Google Mobile Ads library, or null when this binary has no native ads module
 * (Expo Go, web, or a build made before the library was added). The library looks
 * its native module up eagerly on import, so it is only required once that module exists.
 */
export function adsSdk(): AdsLib | null {
  if (cached !== undefined) return cached;
  cached = null;
  if (Platform.OS !== "ios" && Platform.OS !== "android") return cached;
  try {
    // A static import would crash builds without the native module, so this one is lazy.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    if (TurboModuleRegistry.get("RNGoogleMobileAdsModule")) cached = require("react-native-google-mobile-ads") as AdsLib;
  } catch (error) {
    console.warn("Google Mobile Ads is not available in this build", error);
  }
  return cached;
}

export type AdKind = "banner" | "native" | "rewarded" | "appOpen";

/**
 * Production ad unit ids come from EXPO_PUBLIC_ADMOB_* variables (see .env.example).
 * Development builds always use Google's test units, so tapping our own ads never
 * counts as invalid traffic.
 */
const production: Record<AdKind, string | undefined> = Platform.OS === "ios"
  ? {
      banner: process.env.EXPO_PUBLIC_ADMOB_IOS_BANNER,
      native: process.env.EXPO_PUBLIC_ADMOB_IOS_NATIVE,
      rewarded: process.env.EXPO_PUBLIC_ADMOB_IOS_REWARDED,
      appOpen: process.env.EXPO_PUBLIC_ADMOB_IOS_APP_OPEN,
    }
  : {
      banner: process.env.EXPO_PUBLIC_ADMOB_ANDROID_BANNER,
      native: process.env.EXPO_PUBLIC_ADMOB_ANDROID_NATIVE,
      rewarded: process.env.EXPO_PUBLIC_ADMOB_ANDROID_REWARDED,
      appOpen: process.env.EXPO_PUBLIC_ADMOB_ANDROID_APP_OPEN,
    };

let warned = false;

export function adUnit(kind: AdKind): string | null {
  const sdk = adsSdk();
  if (!sdk) return null;
  const test = { banner: sdk.TestIds.ADAPTIVE_BANNER, native: sdk.TestIds.NATIVE, rewarded: sdk.TestIds.REWARDED, appOpen: sdk.TestIds.APP_OPEN }[kind];
  if (__DEV__) return test;
  const real = production[kind];
  if (!real && !warned) {
    warned = true;
    console.warn("AdMob unit ids are not set; serving Google test ads. Set EXPO_PUBLIC_ADMOB_* before release.");
  }
  return real || test;
}

/** Keywords help AdMob match education advertisers, which pay more for this audience. */
export const requestOptions = { keywords: ["education", "exam", "study", "A/L", "O/L", "grade 5 scholarship", "past papers", "school"] };
