import { useQuery } from "@tanstack/react-query";
import { router } from "expo-router";
import { useState } from "react";
import { Linking, Platform, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Icon } from "@/components/icons";
import { Backdrop, IconButton, PillButton, Tap, Txt } from "@/components/ui";
import { skipNextAppOpen } from "@/lib/ads/app-open";
import { usePremium } from "@/lib/premium";
import { colors, radius, shadow } from "@/theme";

const privacyUrl = process.env.EXPO_PUBLIC_PRIVACY_POLICY_URL;
const termsUrl = process.env.EXPO_PUBLIC_TERMS_OF_USE_URL
  || (Platform.OS === "ios" ? "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" : undefined);
const store = Platform.OS === "ios" ? "App Store" : "Google Play";
const benefits = [
  { icon: "sparkle", label: "Ad-free across Luma" },
  { icon: "download", label: "Unlimited offline downloads" },
  { icon: "papers", label: "Instant access to every available paper and study material" },
] as const;

export default function Premium() {
  const insets = useSafeAreaInsets();
  const premium = usePremium();
  const canPurchase = premium.testStore || Boolean(privacyUrl && termsUrl);
  const [selected, setSelected] = useState<"month" | "3 months">("month");
  const [message, setMessage] = useState("");
  const active = premium.status === "active";
  const plans = useQuery({
    queryKey: ["premium-plans", premium.userId],
    queryFn: premium.loadPlans,
    enabled: premium.available && Boolean(premium.userId) && !active,
    retry: false,
  });
  const plan = plans.data?.find((option) => option.period === selected) ?? plans.data?.[0];

  const close = () => router.canGoBack() ? router.back() : router.replace("/profile");
  const perform = async (work: () => Promise<string>) => {
    setMessage("");
    try {
      setMessage(await work());
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Try again.");
    }
  };
  const openLink = (url: string) => perform(async () => {
    skipNextAppOpen();
    await Linking.openURL(url);
    return "";
  });

  return (
    <View style={{ flex: 1 }}>
      <Backdrop variant="hero" />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={[styles.content, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 28 }]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.close}><IconButton name="close" label="Close" onPress={close} /></View>
        <View style={styles.hero}>
          <View style={styles.mark}><Icon name="sparkle" size={32} color={colors.primaryDeep} /></View>
          <Txt weight="extrabold" size={33} color={colors.navy}>Luma Premium</Txt>
          {active ? <Txt weight="semibold" color={colors.primaryDeep}>Your subscription is active</Txt> : null}
        </View>

        <View style={styles.benefits}>
          {benefits.map(({ icon, label }) => (
            <View key={label} style={styles.benefit}>
              <Icon name={icon} size={21} color={colors.primaryDeep} />
              <Txt weight="semibold" size={14.5} style={{ flex: 1 }}>{label}</Txt>
            </View>
          ))}
        </View>

        {active ? (
          <>
            <PillButton label="Continue studying" onPress={close} />
            {premium.canManage ? (
              <PillButton label="Manage subscription" variant="ghost" disabled={Boolean(premium.busy)} loading={premium.busy === "manage"}
                onPress={() => void perform(async () => { await premium.manage(); return ""; })} />
            ) : null}
          </>
        ) : !premium.available ? (
          <Txt color={colors.muted} style={styles.center}>Subscriptions are unavailable in this build.</Txt>
        ) : !premium.userId ? (
          premium.status === "checking" ? <Txt color={colors.muted} style={styles.center}>Checking your account…</Txt> : (
            <>
              <Txt color={colors.muted} style={styles.center}>Sign in to view plans, subscribe, or restore a purchase.</Txt>
              <PillButton label="Sign in or create an account" icon="user" onPress={() => router.push("/sign-in")} />
            </>
          )
        ) : (
          <>
            {plans.isPending || premium.status === "checking" ? (
              <Txt color={colors.muted} style={styles.center}>Checking your subscription and store prices…</Txt>
            ) : plans.isError || !plan || premium.status === "error" ? (
              <>
                <Txt color={colors.muted} style={styles.center}>We couldn’t load your subscription or plans. Check your connection and try again.</Txt>
                <PillButton label="Try again" variant="ghost" onPress={() => { void premium.refresh(); void plans.refetch(); }} />
              </>
            ) : (
              <>
                <View style={styles.plans} accessibilityRole="radiogroup">
                  {plans.data?.map((option) => {
                    const checked = option === plan;
                    return (
                      <Tap key={option.period} onPress={() => setSelected(option.period)} accessibilityRole="radio"
                        accessibilityState={{ checked, disabled: Boolean(premium.busy) }} disabled={Boolean(premium.busy)}
                        style={[styles.plan, checked && styles.selected]}>
                        <Txt weight="bold" size={15}>{option.period === "month" ? "Monthly" : "3 months"}</Txt>
                        <Txt weight="extrabold" size={21} color={colors.navy}>{option.item.product.priceString}</Txt>
                        <Txt size={12} color={colors.muted}>per {option.period}</Txt>
                      </Tap>
                    );
                  })}
                </View>
                <PillButton label={`Subscribe · ${plan.item.product.priceString}`} disabled={Boolean(premium.busy) || !canPurchase}
                  loading={premium.busy === "purchase"} onPress={() => void perform(async () => {
                    const result = await premium.purchase(plan.item);
                    if (result === "pending") return "Your payment is pending. Premium will activate when the store confirms it.";
                    if (result === "inactive") return "Premium is still syncing. If it doesn’t activate soon, tap Restore purchases.";
                    return "";
                  })} />
                <Txt size={12.5} color={colors.muted} style={styles.center}>
                  {premium.testStore ? "RevenueCat Test Store purchases are simulated. No payment is collected."
                    : `Renews at ${plan.item.product.priceString} per ${plan.period} until cancelled. Manage or cancel in your ${store} account.`}
                </Txt>
                {!canPurchase ? (
                  <Txt size={12.5} color={colors.muted} style={styles.center}>
                    Purchases are unavailable until the subscription policy links are configured.
                  </Txt>
                ) : null}
              </>
            )}
            <PillButton label="Restore purchases" variant="ghost" disabled={Boolean(premium.busy)} loading={premium.busy === "restore"}
              onPress={() => void perform(async () => {
                const result = await premium.restore();
                return result === "inactive" ? "No active Luma Premium subscription was found for this account." : "";
              })} />
          </>
        )}

        {message ? <View accessibilityLiveRegion="polite"><Txt size={14} color={colors.inkSoft} style={styles.center}>{message}</Txt></View> : null}

        <View style={styles.links}>
          {termsUrl ? <Tap onPress={() => void openLink(termsUrl)} accessibilityRole="link">
            <Txt weight="semibold" size={12.5} color={colors.primaryDeep}>Terms of Use</Txt>
          </Tap> : null}
          {privacyUrl ? <Tap onPress={() => void openLink(privacyUrl)} accessibilityRole="link">
            <Txt weight="semibold" size={12.5} color={colors.primaryDeep}>Privacy Policy</Txt>
          </Tap> : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, gap: 14, width: "100%", maxWidth: 520, alignSelf: "center" },
  close: { alignItems: "flex-end" },
  hero: { alignItems: "center", gap: 10, marginBottom: 6 },
  mark: { width: 64, height: 64, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: colors.lavender },
  benefits: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 16, gap: 12, ...shadow },
  benefit: { flexDirection: "row", gap: 12, alignItems: "center" },
  plans: { flexDirection: "row", gap: 10 },
  plan: { flex: 1, gap: 3, borderRadius: radius.md, borderWidth: 1.5, borderColor: colors.hairline, backgroundColor: "#fff", padding: 14 },
  selected: { borderColor: colors.primary, backgroundColor: colors.lavenderSoft },
  center: { textAlign: "center", lineHeight: 20 },
  links: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 18, marginTop: 8 },
});
