import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";

import type { Resource } from "@/lib/api";
import { API_BASE } from "@/lib/config";
import { downloadKey, useDownloads } from "@/lib/downloads";
import { accentFor, colors, radius, shadow } from "@/theme";
import { Icon } from "./icons";
import { DownloadAction } from "./paper-card";
import { Badge, Txt } from "./ui";

const kindLabel = (kind: string) => kind.replace(/[-_]+/g, " ").replace(/^\w/, (letter) => letter.toUpperCase());

export function ResourceCard({ resource, index = 0, signedIn }: { resource: Resource; index?: number; signedIn: boolean }) {
  const accent = accentFor(resource.subject);
  const { errors } = useDownloads();
  const locked = resource.access === "registered" && !signedIn;
  const error = errors[downloadKey("resource", resource.id)];
  return (
    <Animated.View entering={FadeInDown.delay(Math.min(index, 8) * 45).duration(240)} style={styles.card}>
      <View style={[styles.icon, { backgroundColor: accent.soft }]}><Icon name="book" size={22} color={accent.tint} /></View>
      <View style={{ flex: 1, gap: 5 }}>
        <Txt weight="bold" size={15} numberOfLines={2}>{resource.title}</Txt>
        <View style={{ flexDirection: "row", gap: 6, flexWrap: "wrap" }}>
          <Badge label={resource.subject} tint={accent.tint} background={accent.soft} />
          <Badge label={kindLabel(resource.kind)} />
          {resource.access === "registered" ? <Badge label="Members" icon="lock" tint={colors.amber} background={colors.amberSoft} /> : null}
        </View>
        <Txt size={11.5} color={colors.muted} numberOfLines={1}>{resource.owner} · {resource.license}</Txt>
        {error ? <Txt size={12} color={colors.danger}>{error}</Txt> : null}
      </View>
      {locked ? (
        <View style={{ alignItems: "center" }}>
          <DownloadActionLocked />
        </View>
      ) : (
        <DownloadAction request={{
          kind: "resource", id: resource.id, title: resource.title, subtitle: `${kindLabel(resource.kind)} · ${resource.owner}`,
          subject: resource.subject, url: `${API_BASE}/resources/${encodeURIComponent(resource.id)}/file`, authenticated: resource.access === "registered",
        }} />
      )}
    </Animated.View>
  );
}

function DownloadActionLocked() {
  return (
    <View style={styles.lockWrap}>
      <Txt weight="semibold" size={12} color={colors.primaryDeep} onPress={() => router.push("/sign-in")}>Sign in</Txt>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", alignItems: "center", gap: 14, backgroundColor: "#fff", borderRadius: radius.lg, padding: 14, marginBottom: 12, ...shadow },
  icon: { width: 50, height: 58, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  lockWrap: { height: 36, paddingHorizontal: 12, borderRadius: 18, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
});
