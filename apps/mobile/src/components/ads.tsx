import { useEffect, useState } from "react";
import { Image, StyleSheet, Text, useWindowDimensions, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { skipNextAppOpen } from "@/lib/ads/app-open";
import { useAds } from "@/lib/ads/provider";
import { adsSdk, adUnit, requestOptions } from "@/lib/ads/sdk";
import { colors, fonts, radius, shadow } from "@/theme";
import { Txt } from "./ui";

type Sdk = NonNullable<ReturnType<typeof adsSdk>>;

function AdLabel({ tint = colors.amber, background = colors.amberSoft }: { tint?: string; background?: string }) {
  return (
    <View style={[styles.label, { backgroundColor: background }]}>
      <Txt weight="bold" size={10} color={tint}>AD</Txt>
    </View>
  );
}

/* ───────────────────────── Banner ───────────────────────── */

export type BannerKind = "inline" | "anchored" | "mrec";

/**
 * A banner that takes no space until an ad has loaded and disappears if none comes.
 * `inline` sits in scrolling content, `anchored` pins to a screen edge, `mrec` is the
 * 300×250 rectangle for detail pages, which earns the most of the banner sizes.
 */
export function Banner({ kind = "inline", inset = 40, style }: { kind?: BannerKind; inset?: number; style?: StyleProp<ViewStyle> }) {
  const { enabled } = useAds();
  const sdk = adsSdk();
  if (!enabled || !sdk) return null;
  return <BannerInner sdk={sdk} kind={kind} inset={inset} style={style} />;
}

function BannerInner({ sdk, kind, inset, style }: { sdk: Sdk; kind: BannerKind; inset: number; style?: StyleProp<ViewStyle> }) {
  const { width } = useWindowDimensions();
  const [shown, setShown] = useState(false);
  const [failed, setFailed] = useState(false);
  const unit = adUnit("banner");
  if (!unit || failed) return null;
  const size = kind === "mrec" ? sdk.BannerAdSize.MEDIUM_RECTANGLE
    : kind === "anchored" ? sdk.BannerAdSize.ANCHORED_ADAPTIVE_BANNER : sdk.BannerAdSize.INLINE_ADAPTIVE_BANNER;
  return (
    <View style={[shown ? (kind === "anchored" ? styles.anchored : styles.bannerCard) : styles.hidden, style]}>
      {shown && kind !== "anchored" ? <View style={styles.bannerHead}><AdLabel /><Txt size={11} color={colors.muted}>Sponsored</Txt></View> : null}
      <View style={{ alignItems: "center" }}>
        <sdk.BannerAd
          unitId={unit}
          size={size}
          width={kind === "anchored" ? width : width - inset - (kind === "inline" ? 20 : 0)}
          maxHeight={kind === "inline" ? 120 : undefined}
          requestOptions={requestOptions}
          onAdLoaded={() => setShown(true)}
          onAdFailedToLoad={() => setFailed(true)}
          onAdClicked={() => skipNextAppOpen()}
          onAdOpened={() => skipNextAppOpen()}
        />
      </View>
    </View>
  );
}

/* ───────────────────────── Native ───────────────────────── */

/**
 * A native ad styled like Luma's own cards. `compact` matches the paper rows in lists,
 * `media` adds the advertiser's image or video for open spots between sections.
 */
export function NativeAdCard({ variant = "compact", style }: { variant?: "compact" | "media"; style?: StyleProp<ViewStyle> }) {
  const { enabled } = useAds();
  const sdk = adsSdk();
  if (!enabled || !sdk) return null;
  return <NativeInner sdk={sdk} variant={variant} style={style} />;
}

function NativeInner({ sdk, variant, style }: { sdk: Sdk; variant: "compact" | "media"; style?: StyleProp<ViewStyle> }) {
  const { nativeAd } = sdk.useNativeAd({ adUnitId: adUnit("native"), requestOptions: { ...requestOptions, startVideoMuted: true } });

  useEffect(() => {
    if (!nativeAd) return;
    const listener = nativeAd.addAdEventListener(sdk.NativeAdEventType.CLICKED, () => skipNextAppOpen());
    return () => listener.remove();
  }, [nativeAd, sdk]);

  if (!nativeAd) return null;
  const { NativeAdView, NativeAsset, NativeAssetType, NativeMediaView } = sdk;
  const ratio = nativeAd.mediaContent?.aspectRatio || 16 / 9;

  return (
    <Animated.View entering={FadeIn.duration(300)} style={style}>
      <NativeAdView nativeAd={nativeAd} style={styles.native}>
        <View style={styles.nativeTop}>
          {nativeAd.icon ? (
            <NativeAsset assetType={NativeAssetType.ICON}>
              <Image source={{ uri: nativeAd.icon.url }} style={styles.icon} />
            </NativeAsset>
          ) : <View style={[styles.icon, { backgroundColor: colors.amberSoft }]} />}
          <View style={{ flex: 1, gap: 3 }}>
            <View style={styles.row}>
              <AdLabel />
              {nativeAd.advertiser ? (
                <NativeAsset assetType={NativeAssetType.ADVERTISER}>
                  <Text style={styles.advertiser} numberOfLines={1}>{nativeAd.advertiser}</Text>
                </NativeAsset>
              ) : null}
            </View>
            <NativeAsset assetType={NativeAssetType.HEADLINE}>
              <Text style={styles.headline} numberOfLines={2}>{nativeAd.headline}</Text>
            </NativeAsset>
            {variant === "compact" && nativeAd.body ? (
              <NativeAsset assetType={NativeAssetType.BODY}>
                <Text style={styles.body} numberOfLines={2}>{nativeAd.body}</Text>
              </NativeAsset>
            ) : null}
          </View>
        </View>
        {variant === "media" ? (
          <>
            {nativeAd.body ? (
              <NativeAsset assetType={NativeAssetType.BODY}>
                <Text style={[styles.body, { marginTop: 10 }]} numberOfLines={3}>{nativeAd.body}</Text>
              </NativeAsset>
            ) : null}
            <NativeMediaView resizeMode="cover" style={[styles.media, { aspectRatio: Math.max(ratio, 1.2) }]} />
          </>
        ) : null}
        {nativeAd.callToAction ? (
          <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
            <Text style={styles.cta}>{nativeAd.callToAction}</Text>
          </NativeAsset>
        ) : null}
      </NativeAdView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  hidden: { height: 0, overflow: "hidden" },
  bannerCard: { backgroundColor: "#fff", borderRadius: radius.lg, paddingVertical: 10, paddingHorizontal: 10, overflow: "hidden", gap: 8, ...shadow },
  bannerHead: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 4 },
  anchored: { backgroundColor: "#fff", borderTopWidth: 1, borderColor: colors.hairline },
  label: { paddingHorizontal: 6, height: 18, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  native: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 14, marginBottom: 12, ...shadow },
  nativeTop: { flexDirection: "row", gap: 14, alignItems: "center" },
  row: { flexDirection: "row", alignItems: "center", gap: 6 },
  icon: { width: 56, height: 56, borderRadius: 16 },
  advertiser: { fontFamily: fonts.medium, fontSize: 12, color: colors.muted, flexShrink: 1 },
  headline: { fontFamily: fonts.bold, fontSize: 15.5, color: colors.ink, letterSpacing: -0.1 },
  body: { fontFamily: fonts.regular, fontSize: 12.5, color: colors.inkSoft, lineHeight: 17 },
  media: { width: "100%", borderRadius: radius.md, marginTop: 12, overflow: "hidden", backgroundColor: colors.lavenderSoft },
  cta: {
    marginTop: 12, height: 44, lineHeight: 44, borderRadius: radius.pill, backgroundColor: colors.navy, color: "#fff",
    textAlign: "center", fontFamily: fonts.semibold, fontSize: 14.5, overflow: "hidden",
  },
});
