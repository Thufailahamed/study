import { useQueries } from "@tanstack/react-query";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { api, query, type Medium, type PaperPage } from "@/lib/api";
import { accentFor, colors } from "@/theme";
import { coin, Sheet, SheetHeader, SheetHero, SheetOption, SheetTitle, useSticky } from "./sheet";
import { Skeleton, Txt } from "./ui";

export const languages: { id: Medium; native: string; english: string; mark: string }[] = [
  { id: "en", native: "English", english: "English medium", mark: "Aa" },
  { id: "si", native: "සිංහල", english: "Sinhala medium", mark: "අ" },
  { id: "ta", native: "தமிழ்", english: "Tamil medium", mark: "அ" },
];

/** Paper totals for one subject in each medium, read from the list endpoint with limit=1. */
export function useMediumCounts(subject?: string) {
  const results = useQueries({
    queries: languages.map((language) => ({
      queryKey: ["papers", "count", subject, language.id],
      queryFn: () => api<PaperPage>(`/papers${query({ subject, medium: language.id, limit: 1 })}`),
      enabled: Boolean(subject),
      staleTime: 30 * 60 * 1000,
    })),
  });
  return Object.fromEntries(languages.map((language, index) => [language.id, results[index].data?.total])) as Partial<Record<Medium, number>>;
}

interface Props {
  subject?: string;
  current?: Medium;
  onPick: (medium: Medium) => void;
  onClose: () => void;
}

const languageTint: Record<Medium, string> = { en: "#5B8DEF", si: "#F08A4B", ta: "#2FB37A" };

/** Sheet that asks which medium to browse a subject's papers in. */
export function LanguageSheet({ subject: open, current, onPick, onClose }: Props) {
  const subject = useSticky(open);
  const counts = useMediumCounts(subject);
  const accent = accentFor(subject ?? "");
  return (
    <Sheet visible={Boolean(open)} onClose={onClose}>
      <SheetHeader title={subject} onClose={onClose} />
      <SheetHero coins={[
        ...languages.map((language) => coin(languageTint[language.id], { label: language.mark })),
        coin(accent.tint, { icon: "papers" }),
      ]} />
      <SheetTitle title="Choose a language" subtitle="Question papers are published separately in each medium." />
      {languages.map((language, index) => {
        const count = counts[language.id];
        const empty = count === 0;
        const active = current === language.id;
        return (
          <Animated.View key={language.id} entering={FadeIn.delay(80 + index * 50)}>
            <SheetOption title={language.native} disabled={empty} selected={active} tint={languageTint[language.id]}
              subtitle={language.english}
              leading={<View style={[styles.mark, { backgroundColor: active ? languageTint[language.id] : "#fff" }]}>
                <Txt weight="bold" size={18} color={active ? "#fff" : languageTint[language.id]}>{language.mark}</Txt></View>}
              trailing={count === undefined ? <Skeleton width={62} height={26} round={13} />
                : <View style={[styles.count, active && { backgroundColor: "#F3F1F8" }, empty && { backgroundColor: "transparent" }]}>
                    <Txt weight="bold" size={12.5} color={empty ? colors.muted : colors.navy}>{empty ? "None yet" : `${count} papers`}</Txt>
                  </View>}
              onPress={() => onPick(language.id)} />
          </Animated.View>
        );
      })}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  mark: { width: 46, height: 46, borderRadius: 23, alignItems: "center", justifyContent: "center" },
  count: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: 999, backgroundColor: "#fff" },
});
