import { useQueryClient } from "@tanstack/react-query";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import * as WebBrowser from "expo-web-browser";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner } from "@/components/ads";
import { useConfirm } from "@/components/confirm-sheet";
import { LevelSheet } from "@/components/level-sheet";
import { Icon, type IconName } from "@/components/icons";
import { Backdrop, Chip, PillButton, Tap, Txt } from "@/components/ui";
import type { Medium } from "@/lib/api";
import { authClient } from "@/lib/auth";
import { WEB_URL } from "@/lib/config";
import { formatBytes, useDownloads } from "@/lib/downloads";
import { levelById, levelLine } from "@/lib/levels";
import { dismissPointsCache, usePoints } from "@/lib/points";
import { usePrefs } from "@/lib/prefs";
import { usePremium } from "@/lib/premium";
import { useStudent } from "@/lib/queries";
import { colors, mediumLabel, radius, shadow } from "@/theme";

function Row({ icon, label, value, onPress, tint = colors.primary, danger }:
  { icon: IconName; label: string; value?: string; onPress?: () => void; tint?: string; danger?: boolean }) {
  return (
    <Tap onPress={onPress} style={styles.row} scaleTo={0.985} haptic={Boolean(onPress)}>
      <View style={[styles.rowIcon, { backgroundColor: danger ? colors.coralSoft : colors.lavenderSoft }]}><Icon name={icon} size={19} color={danger ? colors.coral : tint} /></View>
      <Txt weight="semibold" size={15} color={danger ? colors.danger : colors.ink} style={{ flex: 1 }}>{label}</Txt>
      {value ? <Txt size={13.5} color={colors.muted}>{value}</Txt> : null}
      {onPress ? <Icon name="chevronRight" size={18} color={colors.muted} /> : null}
    </Tap>
  );
}

export default function Profile() {
  const insets = useSafeAreaInsets();
  const prefs = usePrefs();
  const premium = usePremium();
  const downloads = useDownloads();
  const client = useQueryClient();
  const { user, student } = useStudent();
  const points = usePoints(user?.id);
  const name = user?.name || "Guest learner";
  const initials = name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase()).join("");
  const practice = student.data?.practice;
  const [sheet, setSheet] = useState(false);
  const level = levelById(prefs.level);

  const ask = useConfirm();
  const signOut = async () => {
    if (!(await ask({ title: "Sign out of Luma?", body: "Your downloads stay on this device.", confirm: "Sign out", destructive: true, icon: "logout" }))) return;
    await authClient.signOut();
    client.removeQueries({ queryKey: ["student"] });
    dismissPointsCache(client);
  };

  return (
    <View style={{ flex: 1 }}>
      <Backdrop variant="hero" />
      <ScrollView bounces={false} overScrollMode="never" contentContainerStyle={{ paddingTop: insets.top + 18, paddingHorizontal: 20, paddingBottom: 140 }} showsVerticalScrollIndicator={false}>
        <Txt weight="bold" size={19} style={{ textAlign: "center", height: 46, lineHeight: 46 }}>Profile</Txt>
        <Animated.View entering={FadeInDown.duration(500)} style={styles.hero}>
          <LinearGradient colors={["#A891FF", "#6A47F0"]} style={styles.avatar}><Txt weight="extrabold" size={30} color="#fff">{initials}</Txt></LinearGradient>
          <Txt weight="bold" size={22} style={{ marginTop: 14 }}>{name}</Txt>
          <Txt size={14} color={colors.muted}>{user?.email ?? "Sign in to sync with the Luma web app"}</Txt>
          {!user ? <PillButton label="Sign in or create account" icon="user" compact onPress={() => router.push("/sign-in")} style={{ marginTop: 16 }} /> : null}
        </Animated.View>

        <View style={styles.stats}>
          {[
            { value: String(downloads.items.length), label: "Saved files" },
            { value: String(student.data?.completed.length ?? 0), label: "Lessons done" },
            { value: practice?.total ? `${Math.round((practice.correct / practice.total) * 100)}%` : "–", label: "Practice score" },
          ].map((item, index) => (
            <Animated.View key={item.label} entering={FadeInDown.delay(100 + index * 60).duration(240)} style={styles.stat}>
              <Txt weight="bold" size={22}>{item.value}</Txt>
              <Txt size={12} color={colors.muted}>{item.label}</Txt>
            </Animated.View>
          ))}
        </View>

        {premium.available ? (
          <View style={[styles.list, { marginTop: 22 }]}>
            <Row icon="sparkle" label="Luma Premium" value={premium.status === "active" ? "Active" : "View plans"}
              onPress={() => router.push("/premium")} />
          </View>
        ) : null}

        <Txt weight="bold" size={13} color={colors.muted} style={styles.group}>STUDY POINTS</Txt>
        <View style={styles.list}>
          <Row icon="trophy" label="Leaderboard" value={points.data ? `${points.data.total.toLocaleString("en-LK")} pts` : undefined}
            onPress={() => router.push("/leaderboard")} />
        </View>

        <Txt weight="bold" size={13} color={colors.muted} style={styles.group}>YOUR CLASS</Txt>
        <View style={styles.list}>
          <Row icon={level.icon} tint={level.tint} label={levelLine(prefs.level, prefs.grade)} value="Change" onPress={() => setSheet(true)} />
        </View>

        <Txt weight="bold" size={13} color={colors.muted} style={styles.group}>STUDY MEDIUM</Txt>
        <View style={{ flexDirection: "row", gap: 8 }}>
          {(["en", "si", "ta"] as Medium[]).map((item) => (
            <Chip key={item} label={mediumLabel[item]} active={prefs.medium === item} onPress={() => prefs.update({ medium: item })} />
          ))}
        </View>

        <Txt weight="bold" size={13} color={colors.muted} style={styles.group}>DOWNLOADS</Txt>
        <View style={styles.list}>
          <Row icon="folder" label="Saved offline" value={formatBytes(downloads.totalBytes)} onPress={() => router.navigate("/library")} />
          <Row icon="trash" label="Clear all downloads" danger onPress={async () => {
            if (downloads.items.length && await ask({ title: "Remove all downloads?", body: "Every saved file will be removed from this device.", confirm: "Remove all", destructive: true })) downloads.removeAll();
          }} />
        </View>

        <Banner kind="mrec" style={{ marginTop: 26 }} />

        <Txt weight="bold" size={13} color={colors.muted} style={styles.group}>ABOUT</Txt>
        <View style={styles.list}>
          <Row icon="shield" label="Paper sources" onPress={() => WebBrowser.openBrowserAsync("https://doenets.lk/pastpapers")} value="doenets.lk" />
          <Row icon="globe" label="Open Luma on the web" onPress={() => WebBrowser.openBrowserAsync(WEB_URL)} />
          <Row icon="sparkle" label="Show welcome again" onPress={() => prefs.update({ onboarded: false })} />
          {user ? <Row icon="logout" label="Sign out" danger onPress={signOut} /> : null}
        </View>
        <Txt size={12} color={colors.muted} style={{ textAlign: "center", marginTop: 22, lineHeight: 18 }}>
          Past papers belong to the Department of Examinations and the Ministry of Education.{"\n"}Luma links to their published copies.
        </Txt>
      </ScrollView>
      <LevelSheet visible={sheet} onClose={() => setSheet(false)} />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: "center", marginTop: 10 },
  avatar: { width: 96, height: 96, borderRadius: 48, alignItems: "center", justifyContent: "center", borderWidth: 4, borderColor: "#fff" },
  stats: { flexDirection: "row", gap: 10, marginTop: 24 },
  stat: { flex: 1, backgroundColor: "#fff", borderRadius: radius.md, paddingVertical: 16, alignItems: "center", gap: 2, ...shadow },
  group: { marginTop: 26, marginBottom: 10, letterSpacing: 0.8 },
  list: { backgroundColor: "#fff", borderRadius: radius.lg, padding: 6, ...shadow },
  row: { flexDirection: "row", alignItems: "center", gap: 12, padding: 12 },
  rowIcon: { width: 38, height: 38, borderRadius: 13, alignItems: "center", justifyContent: "center" },
});
