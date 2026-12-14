import { router } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import { skipNextAppOpen } from "@/lib/ads/app-open";
import { useAds } from "@/lib/ads/provider";
import type { Paper } from "@/lib/api";
import { downloadKey, useDownloads, type DownloadRequest } from "@/lib/downloads";
import { accentFor, colors, mediumLabel, radius, shadow } from "@/theme";
import { Icon } from "./icons";
import { ProgressRing, Tap, Txt } from "./ui";

export const paperRequest = (paper: Paper): DownloadRequest | null => paper.pdf_url ? {
  kind: "paper", id: paper.id, title: paperTitle(paper), subtitle: `${paper.label_year} · ${mediumLabel[paper.medium]} · ${paper.kind}`,
  subject: paper.subject, url: paper.pdf_url, hostedPaper: paper.stored,
} : null;

export const paperTitle = (paper: Paper) => {
  const parts = paper.parts.length ? ` · Paper ${paper.parts.join(" & ")}` : "";
  const syllabus = paper.syllabus_variant ? ` · ${paper.syllabus_variant}` : "";
  const partial = paper.title.includes("partial scan") ? " · Partial scan" : "";
  return `${paper.source_subject ?? paper.subject}${parts}${syllabus}${partial}`;
};

/** Opens a paper's source page in the in-app browser without an app open ad on the way back. */
export const openSource = (url: string) => { skipNextAppOpen(); return WebBrowser.openBrowserAsync(url); };

export const kindShort: Record<string, string> = {
  "Question paper": "Question paper", "Paper with answers": "With answers",
  "Marking scheme": "Marking scheme", "Question paper listing": "Paper",
};

/** Round action that downloads, shows progress, then turns into an open button. */
export function DownloadAction({ paper, request, fallbackUrl, size = 44 }:
  { paper?: Paper; request: DownloadRequest | null; fallbackUrl?: string; size?: number }) {
  const downloads = useDownloads();
  const ads = useAds();
  if (!request) {
    return (
      <Tap onPress={() => { if (!fallbackUrl) return; if (paper) ads.withPaper(paper.id, paperTitle(paper), () => openSource(fallbackUrl)); else openSource(fallbackUrl); }} accessibilityLabel="Open source page"
        style={[styles.action, { width: size, height: size, backgroundColor: colors.lavenderSoft }]}>
        <Icon name="external" size={18} color={colors.primaryDeep} />
      </Tap>
    );
  }
  const key = downloadKey(request.kind, request.id);
  const progress = downloads.progress[key];
  if (progress !== undefined) {
    return (
      <Tap onPress={() => downloads.cancel(key)} accessibilityLabel="Cancel download" style={{ width: size, height: size }}>
        <ProgressRing progress={Math.max(progress, 0.04)} size={size} stroke={3.2}>
          <View style={styles.stop} />
        </ProgressRing>
      </Tap>
    );
  }
  if (downloads.isSaved(key)) {
    return (
      <Tap onPress={() => downloads.open(key)} accessibilityLabel="Open downloaded file"
        style={[styles.action, { width: size, height: size, backgroundColor: colors.mintSoft }]}>
        <Icon name="check" size={20} color={colors.mint} strokeWidth={2.4} />
      </Tap>
    );
  }
  return (
    <Tap onPress={() => paper ? ads.withPaper(paper.id, request.title, () => downloads.start(request)) : downloads.start(request)} accessibilityLabel="Download" style={[styles.action, { width: size, height: size, backgroundColor: colors.navy }]}>
      <Icon name="download" size={19} color="#fff" strokeWidth={2.1} />
    </Tap>
  );
}

export function PaperCard({ paper, index = 0 }: { paper: Paper; index?: number }) {
  const accent = accentFor(paper.subject);
  const { errors } = useDownloads();
  const error = errors[downloadKey("paper", paper.id)];
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(240)}>
      <Tap onPress={() => router.push({ pathname: "/paper/[id]", params: { id: paper.id } })} style={styles.card} scaleTo={0.985}>
        <View style={[styles.year, { backgroundColor: accent.soft }]}>
          <Txt weight="extrabold" size={15} color={accent.tint}>{paper.label_year.slice(0, 4)}</Txt>
          <Txt weight="semibold" size={10} color={accent.tint} style={{ opacity: 0.8 }}>{paper.medium.toUpperCase()}</Txt>
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Txt weight="bold" size={15.5} numberOfLines={2}>{paperTitle(paper)}</Txt>
          <View style={styles.meta}>
            <Txt size={12.5} color={colors.muted}>{kindShort[paper.kind] ?? paper.kind}</Txt>
            <View style={styles.sep} />
            <Txt size={12.5} color={colors.muted}>{mediumLabel[paper.medium]}</Txt>
            {paper.questions ? <><View style={styles.sep} /><Txt size={12.5} color={colors.muted}>{paper.questions} Qs mapped</Txt></> : null}
          </View>
          {error ? <Txt size={12} color={colors.danger} numberOfLines={2}>{error}</Txt> : null}
        </View>
        <DownloadAction paper={paper} request={paperRequest(paper)} fallbackUrl={paper.source_url} />
      </Tap>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#fff", borderRadius: radius.lg, padding: 14, marginBottom: 12, ...shadow },
  year: { width: 56, height: 60, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  meta: { flexDirection: "row", alignItems: "center", flexWrap: "wrap", gap: 6 },
  sep: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.primarySoft },
  action: { borderRadius: 999, alignItems: "center", justifyContent: "center" },
  stop: { width: 11, height: 11, borderRadius: 3, backgroundColor: colors.primary },
});
