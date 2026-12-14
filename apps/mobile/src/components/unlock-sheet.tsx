import { useEffect, useState } from "react";
import { StyleSheet, View } from "react-native";

import type { RewardStatus, WatchResult } from "@/lib/ads/provider";
import { colors } from "@/theme";
import { Icon } from "./icons";
import { coin, Sheet, SheetButton, SheetHeader, SheetHero, SheetNote, SheetOption, SheetTitle, useSticky } from "./sheet";
import { Tap, Txt } from "./ui";

interface Props {
  visible: boolean;
  title?: string;
  status: RewardStatus;
  perAd: number;
  points?: number;
  onWatch: () => Promise<WatchResult>;
  onRetry: () => void;
  onSkip: () => void;
  onClose: () => void;
  onUpgrade?: () => void;
}

/** Bottom sheet that offers a short rewarded ad in exchange for paper unlocks. */
export function UnlockSheet({ visible, title, status, perAd, points, onWatch, onRetry, onSkip, onClose, onUpgrade }: Props) {
  const [note, setNote] = useState<string>();
  const [failures, setFailures] = useState(0);

  useEffect(() => { if (visible) { setNote(undefined); setFailures(0); } }, [visible]);
  useEffect(() => { if (status === "failed") setFailures((count) => count + 1); }, [status]);

  const watch = async () => {
    setNote(undefined);
    const result = await onWatch();
    if (result === "dismissed") setNote("Watch the ad to the end to unlock your papers.");
    if (result === "unavailable") setNote("The ad couldn't start. Trying another one…");
  };

  const failed = status === "failed";
  const busy = status === "loading" || status === "showing" || status === "idle";
  const paper = useSticky(visible ? title ?? "" : undefined);

  return (
    <Sheet visible={visible} onClose={onClose} step={failed ? "failed" : "offer"}>
      <SheetHeader onClose={onClose} />
      <SheetHero coins={[
        coin(colors.primary, { icon: "lock" }), coin("#5B8DEF", { icon: "papers" }), coin("#F08A4B", { icon: "download" }),
        coin("#2FB37A", { icon: "check" }), coin("#EF6F8E", { icon: "star" }), coin("#F5A524", { icon: "sparkle" }),
      ]} />
      <SheetTitle title={failed ? "No ad right now" : `Unlock ${perAd} papers`}
        subtitle={failed ? "We couldn't load an ad. Check your connection and try again."
          : `Watch one short ad to unlock your next ${perAd} papers.${points ? ` You’ll also earn ${points} leaderboard points after verification.` : ""}`} />

      <View style={styles.steps}>
        {[{ icon: "eye" as const, label: "Watch one ad" }, { icon: "lock" as const, label: `${perAd} papers unlocked` }, { icon: "download" as const, label: "Save offline" }].map((item, index) => (
          <View key={item.label} style={styles.step}>
            <View style={styles.stepIcon}><Icon name={item.icon} size={17} color={colors.primaryDeep} strokeWidth={2} /></View>
            <Txt size={11.5} weight="medium" color={colors.inkSoft} style={{ textAlign: "center" }}>{item.label}</Txt>
            {index < 2 ? <View style={styles.stepLine} /> : null}
          </View>
        ))}
      </View>

      {paper ? (
        <SheetOption title={paper} subtitle="Next up" trailing="none"
          leading={<View style={styles.paperIcon}><Icon name="papers" size={19} color={colors.primaryDeep} /></View>} />
      ) : null}

      {note ? <SheetNote>{note}</SheetNote> : null}

      {failed ? (
        <>
          <SheetButton label="Try again" icon="sparkle" onPress={onRetry} />
          {failures >= 2 && paper ? (
            <Tap onPress={onSkip} haptic={false} style={{ alignSelf: "center", padding: 12 }} accessibilityLabel="Open this paper without an ad">
              <Txt weight="semibold" size={14} color={colors.primary}>No ads right now · open this paper</Txt>
            </Tap>
          ) : null}
        </>
      ) : (
        <SheetButton label={status === "ready" ? `Watch ad · unlock ${perAd}` : status === "showing" ? "Playing ad…" : "Getting an ad ready"}
          icon={status === "ready" ? "eye" : undefined} loading={busy && status !== "showing"} disabled={status === "showing"} onPress={watch} />
      )}
      {onUpgrade && status !== "showing" ? (
        <Tap onPress={onUpgrade} accessibilityRole="button" style={{ alignSelf: "center", padding: 12 }}>
          <Txt weight="semibold" size={14} color={colors.primaryDeep}>Skip ads with Premium</Txt>
        </Tap>
      ) : null}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  steps: { flexDirection: "row", marginBottom: 16, paddingHorizontal: 4 },
  step: { flex: 1, alignItems: "center", gap: 6 },
  stepIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
  stepLine: { position: "absolute", top: 20, left: "68%", right: "-32%", height: 1.5, backgroundColor: colors.lavender },
  paperIcon: { width: 44, height: 44, borderRadius: 22, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
});
