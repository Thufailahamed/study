import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import Animated, { FadeInDown, FadeOut, LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner, NativeAdCard } from "@/components/ads";
import { useConfirm } from "@/components/confirm-sheet";
import { Icon } from "@/components/icons";
import { Backdrop, Chip, EmptyState, ProgressRing, Tap, Txt } from "@/components/ui";
import { formatBytes, useDownloads, type DownloadItem } from "@/lib/downloads";
import { accentFor, colors, radius, shadow } from "@/theme";

const when = (time: number) => {
  const days = Math.floor((Date.now() - time) / 86400000);
  if (days <= 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return new Date(time).toLocaleDateString(undefined, { day: "numeric", month: "short" });
};

function SavedRow({ item, index }: { item: DownloadItem; index: number }) {
  const downloads = useDownloads();
  const accent = accentFor(item.subject);
  const ask = useConfirm();
  const confirm = async () => {
    if (await ask({ title: "Remove download?", body: `${item.title} will be removed from this device. You can download it again later.`, confirm: "Remove", destructive: true })) {
      downloads.remove(item.key);
    }
  };
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(240)} exiting={FadeOut.duration(180)} layout={LinearTransition.duration(200)}>
      <Tap onPress={() => downloads.open(item.key)} style={styles.row} scaleTo={0.985}>
        <View style={[styles.fileIcon, { backgroundColor: accent.soft }]}>
          <Icon name={item.kind === "paper" ? "papers" : "book"} size={22} color={accent.tint} />
          <Txt weight="bold" size={9} color={accent.tint} style={{ marginTop: 2 }}>{item.mimeType === "application/pdf" ? "PDF" : "TXT"}</Txt>
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <Txt weight="bold" size={15} numberOfLines={2}>{item.title}</Txt>
          <Txt size={12.5} color={colors.muted} numberOfLines={1}>{item.subtitle}</Txt>
          <Txt size={12} color={colors.primary} weight="medium">{formatBytes(item.size)} · {when(item.savedAt)}</Txt>
        </View>
        <View style={{ gap: 8 }}>
          <Tap onPress={() => downloads.share(item.key)} accessibilityLabel="Share" style={styles.small}><Icon name="share" size={17} color={colors.ink} /></Tap>
          <Tap onPress={confirm} accessibilityLabel="Remove download" style={[styles.small, { backgroundColor: colors.coralSoft }]}><Icon name="trash" size={17} color={colors.coral} /></Tap>
        </View>
      </Tap>
    </Animated.View>
  );
}

export default function Library() {
  const ask = useConfirm();
  const insets = useSafeAreaInsets();
  const downloads = useDownloads();
  const [filter, setFilter] = useState<"all" | "paper" | "resource">("all");
  const items = downloads.items.filter((item) => filter === "all" || item.kind === filter);
  const papers = downloads.items.filter((item) => item.kind === "paper").length;
  const active = Object.values(downloads.progress);
  const subjects = new Set(downloads.items.map((item) => item.subject)).size;

  const header = (
    <View>
      <View style={styles.titleRow}>
        <Txt weight="bold" size={19} style={{ flex: 1, textAlign: "center" }}>Saved Offline</Txt>
      </View>
      <Animated.View entering={FadeInDown.duration(500)}>
        <LinearGradient colors={[colors.navySoft, colors.navy]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.storage}>
          <ProgressRing progress={active.length ? active.reduce((sum, value) => sum + value, 0) / active.length : downloads.items.length ? 1 : 0}
            size={86} stroke={8} color="#B9A6FF" track="rgba(255,255,255,0.12)">
            <Txt weight="bold" size={20} color="#fff">{downloads.items.length}</Txt>
            <Txt size={10} color="rgba(255,255,255,0.7)">files</Txt>
          </ProgressRing>
          <View style={{ flex: 1, gap: 4 }}>
            <Txt weight="bold" size={18} color="#fff">{active.length ? `Downloading ${active.length}…` : "Ready without internet"}</Txt>
            <Txt size={13} color="rgba(255,255,255,0.72)" style={{ lineHeight: 19 }}>
              {formatBytes(downloads.totalBytes)} on this device · {subjects} subject{subjects === 1 ? "" : "s"}
            </Txt>
          </View>
        </LinearGradient>
      </Animated.View>
      <View style={styles.chips}>
        <Chip label="All" count={downloads.items.length} active={filter === "all"} onPress={() => setFilter("all")} />
        <Chip label="Papers" count={papers} active={filter === "paper"} onPress={() => setFilter("paper")} />
        <Chip label="Study notes" count={downloads.items.length - papers} active={filter === "resource"} onPress={() => setFilter("resource")} />
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      <FlatList
        bounces={false}
        overScrollMode="never"
        data={items}
        keyExtractor={(item) => item.key}
        renderItem={({ item, index }) => (
          <View>
            <SavedRow item={item} index={index} />
            {index % 6 === 2 ? <NativeAdCard /> : null}
          </View>
        )}
        ListHeaderComponent={header}
        contentContainerStyle={{ paddingTop: insets.top + 18, paddingHorizontal: 20, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={<EmptyState icon="download" title="Nothing saved yet"
          body="Download question papers and study notes to read them anywhere, even without data." action="Find papers"
          onAction={() => router.navigate("/papers")} />}
        ListFooterComponent={<>
          <Banner style={{ marginTop: 4, marginBottom: 8 }} />
          {downloads.items.length > 1 ? (
          <Tap haptic={false} style={{ alignSelf: "center", padding: 12, marginTop: 6 }} onPress={async () => {
            if (await ask({ title: "Remove all downloads?", body: "Every saved file will be removed from this device.", confirm: "Remove all", destructive: true })) downloads.removeAll();
          }}>
            <Txt weight="semibold" size={14} color={colors.danger}>Remove all downloads</Txt>
          </Tap>
          ) : null}
        </>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  titleRow: { height: 46, flexDirection: "row", alignItems: "center" },
  storage: { marginTop: 14, borderRadius: radius.lg, padding: 18, flexDirection: "row", alignItems: "center", gap: 18 },
  chips: { flexDirection: "row", gap: 8, marginTop: 18, marginBottom: 16 },
  row: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#fff", borderRadius: radius.lg, padding: 14, marginBottom: 12, ...shadow },
  fileIcon: { width: 54, height: 64, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  small: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
});
