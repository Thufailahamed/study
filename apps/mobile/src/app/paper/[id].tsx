import { router, useLocalSearchParams } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { GlassRing } from "@/components/glass";
import { Icon, type IconName } from "@/components/icons";
import { Banner, NativeAdCard } from "@/components/ads";
import { kindShort, openSource, paperRequest, paperTitle } from "@/components/paper-card";
import { Backdrop, Badge, EmptyState, IconButton, PillButton, ProgressRing, Skeleton, Txt } from "@/components/ui";
import { useAds } from "@/lib/ads/provider";
import { downloadKey, formatBytes, useDownloads } from "@/lib/downloads";
import { usePaper } from "@/lib/queries";
import { accentFor, colors, mediumLabel, radius, shadow } from "@/theme";

function Fact({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <View style={styles.fact}>
      <View style={styles.factIcon}><Icon name={icon} size={18} color={colors.primary} /></View>
      <View style={{ flex: 1 }}>
        <Txt size={12} color={colors.muted}>{label}</Txt>
        <Txt weight="semibold" size={14.5}>{value}</Txt>
      </View>
    </View>
  );
}

export default function PaperDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const paper = usePaper(id);
  const downloads = useDownloads();
  const ads = useAds();
  const data = paper.data;
  const key = downloadKey("paper", id);
  const saved = downloads.items.find((item) => item.key === key);
  const progress = downloads.progress[key];
  const error = downloads.errors[key];
  const accent = data ? accentFor(data.subject) : accentFor("physics");
  const request = data ? paperRequest(data) : null;

  return (
    <View style={{ flex: 1 }}>
      <Backdrop variant="hero" />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: insets.bottom + 130 }} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <IconButton name="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace("/papers"))} />
          <Txt weight="bold" size={18} style={{ flex: 1, textAlign: "center" }}>Paper</Txt>
          <IconButton name="share" label="Share" onPress={() => saved && downloads.share(key)} tint={saved ? colors.ink : colors.muted} />
        </View>

        {paper.isLoading ? <View style={{ gap: 14, marginTop: 24 }}><Skeleton height={210} round={28} /><Skeleton height={60} /><Skeleton height={60} /></View> : null}
        {paper.isError ? <EmptyState icon="cloudOff" title="Can't load this paper" body={(paper.error as Error).message} action="Try again" onAction={() => paper.refetch()} /> : null}

        {data ? (
          <>
            <Animated.View entering={FadeInDown.duration(500)}>
              <LinearGradient colors={["#FFFFFF", accent.grad[0], "#D9CCFC"]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
                <View style={styles.heroRing}><GlassRing size={200} /></View>
                <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
                  <Badge label={kindShort[data.kind] ?? data.kind} tint={accent.tint} background="rgba(255,255,255,0.85)" />
                  <Badge label={data.evidence} icon="shield" background="rgba(255,255,255,0.85)" />
                </View>
                <Txt weight="extrabold" size={46} color={colors.navy} style={{ marginTop: 22, letterSpacing: -1.5 }}>{data.label_year}</Txt>
                <Txt weight="bold" size={22} style={{ lineHeight: 28, marginTop: 2 }}>{paperTitle(data)}</Txt>
                <Txt size={14} color={colors.inkSoft} style={{ marginTop: 6 }}>{data.title}</Txt>
              </LinearGradient>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.facts}>
              <Fact icon="globe" label="Medium" value={mediumLabel[data.medium]} />
              <Fact icon="layers" label="Parts" value={data.parts.length ? `Paper ${data.parts.join(", ")}` : "Not specified"} />
              {data.questions ? <Fact icon="check" label="Question locator" value={`${data.questions} questions mapped`} /> : null}
              {data.syllabus_variant ? <Fact icon="calendar" label="Syllabus" value={data.syllabus_variant} /> : null}
              {data.pages ? <Fact icon="papers" label="File" value={`${data.pages} pages${data.file_size ? ` · ${(data.file_size / 1048576).toFixed(1)} MB` : ""}`} /> : null}
              <Fact icon="folder" label="Source" value={data.stored ? `${data.source_name} · saved on Luma` : data.source_name} />
            </Animated.View>

            <Banner kind="mrec" inset={40} style={{ marginTop: 16 }} />

            {data.section ? (
              <View style={styles.note}><Icon name="info" size={18} color={colors.primary} /><Txt size={13.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 19 }}>{data.section}</Txt></View>
            ) : null}
            <View style={styles.note}>
              <Icon name="shield" size={18} color={colors.primary} />
              <Txt size={12.5} color={colors.inkSoft} style={{ flex: 1, lineHeight: 18 }}>
                {data.rights ?? "Publisher's rights apply"}. {data.stored
                  ? `Luma hosts this copy from ${data.source_name} for your study.`
                  : `Luma fetches this copy from ${data.source_name} for your study.`}
              </Txt>
            </View>
            {error ? <View style={[styles.note, { backgroundColor: "#FDECEC" }]}><Icon name="info" size={18} color={colors.danger} /><Txt size={13.5} color={colors.danger} style={{ flex: 1 }}>{error}</Txt></View> : null}
            <NativeAdCard variant="media" style={{ marginTop: 16 }} />
          </>
        ) : null}
      </ScrollView>

      {data ? (
        <View style={[styles.bar, { paddingBottom: insets.bottom + 14 }]}>
          {progress !== undefined ? (
            <View style={styles.progress}>
              <ProgressRing progress={Math.max(progress, 0.04)} size={46} stroke={4}><Txt weight="bold" size={11} color={colors.primaryDeep}>{Math.round(progress * 100)}</Txt></ProgressRing>
              <Txt weight="semibold" size={15} style={{ flex: 1 }}>Downloading…</Txt>
              <PillButton label="Cancel" variant="ghost" compact onPress={() => downloads.cancel(key)} />
            </View>
          ) : saved ? (
            <View style={{ flexDirection: "row", gap: 10 }}>
              <PillButton label={`Open · ${formatBytes(saved.size)}`} icon="eye" onPress={() => downloads.open(key)} style={{ flex: 1 }} />
              <PillButton label="" icon="trash" variant="ghost" onPress={() => downloads.remove(key)} style={{ width: 56, paddingHorizontal: 0 }} />
            </View>
          ) : request ? (
            <View style={{ gap: 10 }}>
            {ads.enabled ? (
              <View style={styles.unlock}>
                <Icon name={ads.isUnlocked(data.id) || ads.credits > 0 ? "check" : "lock"} size={15} color={colors.primaryDeep} strokeWidth={2.2} />
                <Txt weight="semibold" size={12.5} color={colors.primaryDeep}>
                  {ads.isUnlocked(data.id) ? "Unlocked" : ads.credits > 0
                    ? `${ads.credits} free unlock${ads.credits === 1 ? "" : "s"} left`
                    : "Watch a short ad to unlock 3 papers"}
                </Txt>
              </View>
            ) : null}
            <View style={{ flexDirection: "row", gap: 10 }}>
              <PillButton label="Download PDF" icon="download" onPress={() => ads.withPaper(data.id, request.title, () => downloads.start(request))} style={{ flex: 1 }} />
              <PillButton label="" icon="external" variant="ghost" onPress={() => ads.withPaper(data.id, request.title, () => openSource(data.source_url))} style={{ width: 56, paddingHorizontal: 0 }} />
            </View>
            </View>
          ) : (
            <PillButton label="Open source page" icon="external" onPress={() => ads.withPaper(data.id, paperTitle(data), () => openSource(data.source_url))} />
          )}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: "row", alignItems: "center", gap: 12 },
  hero: { marginTop: 20, borderRadius: 30, padding: 22, minHeight: 230, overflow: "hidden", borderWidth: 1, borderColor: "rgba(255,255,255,0.9)" },
  heroRing: { position: "absolute", right: -50, top: -30, opacity: 0.9 },
  facts: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 8, marginTop: 16, ...shadow },
  fact: { flexDirection: "row", alignItems: "center", gap: 12, padding: 10 },
  factIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
  note: { flexDirection: "row", gap: 10, alignItems: "flex-start", backgroundColor: "rgba(255,255,255,0.8)", borderRadius: radius.md, padding: 14, marginTop: 12 },
  bar: { position: "absolute", left: 0, right: 0, bottom: 0, paddingHorizontal: 20, paddingTop: 14, backgroundColor: "rgba(255,255,255,0.96)", borderTopLeftRadius: 28, borderTopRightRadius: 28, ...shadow },
  unlock: { flexDirection: "row", alignItems: "center", gap: 6, alignSelf: "center", paddingHorizontal: 12, height: 28, borderRadius: 14, backgroundColor: colors.lavenderSoft },
  progress: { flexDirection: "row", alignItems: "center", gap: 12, height: 56 },
});
