import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, BackHandler, FlatList, ScrollView, SectionList, StyleSheet, TextInput, useWindowDimensions, View } from "react-native";
import Animated, { FadeIn, FadeInDown, FadeInRight } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Banner, NativeAdCard } from "@/components/ads";
import { useConfirm } from "@/components/confirm-sheet";
import { Icon, type IconName } from "@/components/icons";
import { Sheet, SheetHeader, SheetOption } from "@/components/sheet";
import { SubjectIcon } from "@/components/subject-icon";
import { LanguageSheet, languages } from "@/components/language-sheet";
import { PaperCard } from "@/components/paper-card";
import { Backdrop, EmptyState, IconButton, Skeleton, Tap, Txt } from "@/components/ui";
import type { Medium, Paper } from "@/lib/api";
import { levelById } from "@/lib/levels";
import { usePrefs } from "@/lib/prefs";
import { usePaperFacets, usePapers } from "@/lib/queries";
import { accentFor, colors, fonts, radius, shadow } from "@/theme";

const kinds: { id: string | undefined; label: string; blurb: string; icon: IconName }[] = [
  { id: undefined, label: "All types", blurb: "Every paper for this subject", icon: "layers" },
  { id: "Question paper", label: "Question papers", blurb: "The exam paper on its own", icon: "papers" },
  { id: "Paper with answers", label: "With answers", blurb: "Paper and answers together", icon: "book" },
  { id: "Marking scheme", label: "Marking schemes", blurb: "Official answer guides", icon: "check" },
  { id: "Question paper listing", label: "Listings", blurb: "Indexes of published papers", icon: "menu" },
];

const core = ["Physics", "Chemistry", "Biology", "Combined Mathematics"];

/** A native ad after every AD_EVERY papers in a list, starting after the third. */
const AD_EVERY = 6;
const adAfter = (position: number) => position % AD_EVERY === 2;

/** Debounced search text, so typing does not fire a request per key. */
function useDebounced(text: string, delay = 300) {
  const [value, setValue] = useState(text.trim());
  useEffect(() => { const timer = setTimeout(() => setValue(text.trim()), delay); return () => clearTimeout(timer); }, [text, delay]);
  return value;
}

function SearchBar({ value, onChange, placeholder }: { value: string; onChange: (text: string) => void; placeholder: string }) {
  return (
    <View style={styles.searchWrap}>
      <Icon name="search" size={20} color={colors.muted} />
      <TextInput value={value} onChangeText={onChange} placeholder={placeholder} placeholderTextColor={colors.muted}
        style={styles.search} returnKeyType="search" autoCorrect={false} clearButtonMode="never" />
      {value ? (
        <Tap onPress={() => onChange("")} accessibilityLabel="Clear search" style={styles.clear}>
          <Icon name="close" size={14} color={colors.inkSoft} strokeWidth={2.2} />
        </Tap>
      ) : null}
    </View>
  );
}

/* ───────────────────────── Collections and subjects ───────────────────────── */

type CollectionId = "past" | "schemes" | "model" | "term";
interface Collection { id: CollectionId; title: string; blurb: string; icon: IconName; kind?: string; live: boolean }

/** Every kind of question paper Luma carries. Live ones read from the archive; the rest are on the way. */
const collections: Collection[] = [
  { id: "past", title: "Past papers", blurb: "National exams", icon: "papers", live: true },
  { id: "schemes", title: "Marking schemes", blurb: "Official answer guides", icon: "check", kind: "Marking scheme", live: true },
  { id: "model", title: "Model papers", blurb: "Practice sets", icon: "layers", live: false },
  { id: "term", title: "Term tests", blurb: "School & provincial", icon: "calendar", live: false },
];

function CollectionCard({ item, count, active, index, onPress }: { item: Collection; count?: number; active: boolean; index: number; onPress: () => void }) {
  return (
    <Animated.View entering={FadeInRight.delay(index * 60).duration(240)}>
      <Tap onPress={onPress} scaleTo={0.95} accessibilityRole="tab" accessibilityState={{ selected: active }}
        accessibilityLabel={`${item.title}${item.live ? `, ${count ?? ""} papers` : ", coming soon"}`}
        style={[styles.collection, active && styles.collectionOn]}>
        {active ? <LinearGradient colors={["#2E1F6B", colors.navy]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} /> : null}
        <View style={styles.collectionTop}>
          <View style={[styles.collectionIcon, active && { backgroundColor: "rgba(255,255,255,0.14)" }]}>
            <Icon name={item.icon} size={17} color={active ? "#fff" : colors.navy} strokeWidth={2} />
          </View>
          {item.live ? (
            <Txt weight="extrabold" size={20} color={active ? "#fff" : colors.navy}>{count ?? "–"}</Txt>
          ) : (
            <View style={styles.soon}><Txt weight="bold" size={10} color={colors.muted}>SOON</Txt></View>
          )}
        </View>
        <View>
          <Txt weight="bold" size={14.5} color={active ? "#fff" : colors.ink} numberOfLines={1}>{item.title}</Txt>
          <Txt size={11.5} color={active ? "rgba(255,255,255,0.62)" : colors.muted} numberOfLines={1}>{item.blurb}</Txt>
        </View>
      </Tap>
    </Animated.View>
  );
}

function CoreSubjectCard({ name, total, index, onPress }: { name: string; total: number; index: number; onPress: () => void }) {
  const accent = accentFor(name);
  return (
    <Animated.View entering={FadeInDown.delay(120 + index * 60).duration(240)} style={{ width: "48%" }}>
      <Tap onPress={onPress} scaleTo={0.96} accessibilityRole="button" accessibilityLabel={`${name}, ${total} papers`} style={styles.coreCard}>
        <View style={styles.coreTop}>
          <SubjectIcon subject={name} size={46} delay={index * 350} />
          <Icon name="arrowUpRight" size={18} color={colors.muted} strokeWidth={2} />
        </View>
        <View>
          <Txt weight="extrabold" size={34} color={colors.navy} style={{ letterSpacing: -1.2, lineHeight: 38 }}>{total}</Txt>
          <Txt weight="semibold" size={14.5} numberOfLines={1} style={{ marginTop: 2 }}>{shortName(name)}</Txt>
          <View style={styles.media}>
            {languages.map((language) => (
              <View key={language.id} style={[styles.mediaTag, { backgroundColor: accent.soft }]}>
                <Txt weight="bold" size={10} color={accent.tint}>{language.id.toUpperCase()}</Txt>
              </View>
            ))}
          </View>
        </View>
      </Tap>
    </Animated.View>
  );
}

function SubjectRow({ name, total, index, last, onPress }: { name: string; total: number; index: number; last: boolean; onPress: () => void }) {
  return (
    <Animated.View entering={FadeInDown.delay(80 + index * 40).duration(240)}>
      <Tap onPress={onPress} scaleTo={0.985} accessibilityRole="button" accessibilityLabel={`${name}, ${total} papers`} style={styles.row}>
        <SubjectIcon subject={name} size={46} delay={index * 350} />
        <View style={[styles.rowBody, !last && styles.rowRule]}>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt weight="bold" size={15.5} numberOfLines={1}>{shortName(name)}</Txt>
            <Txt size={12.5} color={colors.muted}>English · Sinhala · Tamil</Txt>
          </View>
          <Txt weight="extrabold" size={18} color={colors.navy} style={{ letterSpacing: -0.5 }}>{total}</Txt>
          <Icon name="chevronRight" size={16} color={colors.muted} strokeWidth={2.2} />
        </View>
      </Tap>
    </Animated.View>
  );
}

const shortNames: Record<string, string> = { "Combined Mathematics": "Combined Maths", "Information & Communication Technology": "ICT" };
const canonicalSubjects: Record<string, string> = { "Combined Maths": "Combined Mathematics", "ICT": "Information & Communication Technology" };
const shortName = (name: string) => shortNames[name] ?? name;
const canonicalSubject = (name: string) => canonicalSubjects[name] ?? name;

function SubjectHome({ onPick, collection, onCollection }:
  { onPick: (subject: string) => void; collection: CollectionId; onCollection: (id: CollectionId) => void }) {
  const insets = useSafeAreaInsets();
  const prefs = usePrefs();
  const ask = useConfirm();
  const facets = usePaperFacets();
  const [text, setText] = useState("");
  const q = useDebounced(text);
  const results = usePapers({ q: q || undefined }, 30);
  const searching = q.length > 0;
  const level = levelById(prefs.level);

  const subjects = facets.data?.subjects ?? [];
  const all = [
    ...core.map((name) => subjects.find((item) => item.value === name)).filter((item) => item !== undefined),
    ...subjects.filter((item) => !core.includes(item.value)).sort((a, b) => a.value.localeCompare(b.value)),
  ];
  const [view, setView] = useState<"list" | "grid">("list");
  const countFor = (item: Collection) => !facets.data ? undefined
    : facets.data.kinds.filter((kind) => (item.kind ? kind.value === item.kind : kind.value !== "Marking scheme")).reduce((sum, kind) => sum + kind.total, 0);

  const pickCollection = (item: Collection) => {
    if (item.live) return onCollection(item.id);
    ask({ title: `${item.title} are on the way`, body: `${item.blurb}. We're collecting them for every grade, in English, Sinhala and Tamil.`,
      icon: item.icon, confirm: "Got it", cancel: null });
  };

  const header = (
    <View>
      <View style={styles.titleRow}>
        <View style={{ flex: 1 }}>
          <Txt weight="semibold" size={13} color={colors.muted} style={{ letterSpacing: 0.4 }}>{level.exam ?? level.name} · Grade {prefs.grade}</Txt>
          <Txt weight="extrabold" size={32} color={colors.navy} style={{ letterSpacing: -1.1, lineHeight: 38, marginTop: 2 }}>Question Papers</Txt>
        </View>
      </View>
      <SearchBar value={text} onChange={setText} placeholder="Subject, year or paper type" />
      {searching ? (
        <View style={styles.resultRow}>
          <Txt weight="bold" size={20}>Results</Txt>
          {results.data ? <Txt weight="medium" size={13.5} color={colors.muted}>{results.data.pages[0]?.total ?? 0} found</Txt> : null}
        </View>
      ) : null}
    </View>
  );

  const items = searching ? results.data?.pages.flatMap((page) => page.items) ?? [] : [];

  const picker = facets.isError ? (
    <EmptyState icon="cloudOff" title="Can't load subjects" body={(facets.error as Error).message} action="Try again" onAction={() => facets.refetch()} />
  ) : !facets.data ? (
    view === "grid"
      ? <View style={styles.grid}>{[0, 1, 2, 3].map((key) => <Skeleton key={key} width="48%" height={172} round={26} />)}</View>
      : <Skeleton height={330} round={26} />
  ) : view === "grid" ? (
    <View style={styles.grid}>
      {all.map((item, index) => <CoreSubjectCard key={item.value} name={item.value} total={item.total} index={index} onPress={() => onPick(item.value)} />)}
    </View>
  ) : (
    <View style={styles.rowGroup}>
      {all.map((item, index) => (
        <SubjectRow key={item.value} name={item.value} total={item.total} index={index} last={index === all.length - 1} onPress={() => onPick(item.value)} />
      ))}
    </View>
  );

  // One list for both modes, so the search field stays mounted and keeps focus while results swap in.
  return (
    <FlatList
      bounces={false}
      overScrollMode="never"
      data={items}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <View>
          <PaperCard paper={item} index={index % 30} />
          {adAfter(index) ? <NativeAdCard /> : null}
        </View>
      )}
      ListHeaderComponent={
        <View>
          {header}
          {searching ? null : (
            <>
              <ScrollView bounces={false} overScrollMode="never" horizontal showsHorizontalScrollIndicator={false} style={styles.bleed} contentContainerStyle={styles.collections}>
                {collections.map((item, index) => (
                  <CollectionCard key={item.id} item={item} index={index} count={countFor(item)} active={collection === item.id} onPress={() => pickCollection(item)} />
                ))}
              </ScrollView>

              {prefs.level !== "al" ? (
                <Animated.View entering={FadeIn.delay(150)} style={styles.levelNote}>
                  <View style={[styles.levelNoteIcon, { backgroundColor: level.soft }]}><Icon name={level.icon} size={18} color={level.tint} strokeWidth={2} /></View>
                  <Txt size={13} color={colors.inkSoft} style={{ flex: 1, lineHeight: 18 }}>
                    <Txt weight="bold" size={13}>{level.short} papers are coming soon.</Txt> Meanwhile, browse the G.C.E. A/L archive below.
                  </Txt>
                </Animated.View>
              ) : null}

              <View style={styles.sectionTitle}>
                <Txt weight="bold" size={18}>{collection === "schemes" ? "Marking schemes by subject" : "Browse by subject"}</Txt>
                <View style={styles.viewToggle}>
                  {(["list", "grid"] as const).map((mode) => (
                    <Tap key={mode} onPress={() => setView(mode)} scaleTo={0.9} accessibilityRole="button" accessibilityState={{ selected: view === mode }}
                      accessibilityLabel={mode === "list" ? "List view" : "Grid view"} style={[styles.viewButton, view === mode && styles.viewButtonOn]}>
                      <Icon name={mode} size={16} color={view === mode ? "#fff" : colors.inkSoft} strokeWidth={2.2} />
                    </Tap>
                  ))}
                </View>
              </View>
              {picker}
              <Banner style={{ marginTop: 22 }} />
            </>
          )}
        </View>
      }
      contentContainerStyle={{ paddingTop: insets.top + 14, paddingHorizontal: 20, paddingBottom: 140 }}
      showsVerticalScrollIndicator={false}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      onEndReachedThreshold={0.4}
      onEndReached={() => { if (searching && results.hasNextPage && !results.isFetchingNextPage) results.fetchNextPage(); }}
      ListFooterComponent={results.isFetchingNextPage ? <ActivityIndicator color={colors.primary} style={{ marginVertical: 18 }} /> : undefined}
      ListEmptyComponent={!searching ? undefined : results.isLoading
        ? <View>{[0, 1, 2].map((key) => <Skeleton key={key} height={88} round={24} style={{ marginBottom: 12 }} />)}</View>
        : <EmptyState icon="search" title="Nothing found" body="Try a subject name, a year like 2022, or a word like “marking”." />}
    />
  );
}

/* ───────────────────────── Filters ───────────────────────── */

function Dropdown({ label, value, active, onPress, style }:
  { label: string; value: string; active: boolean; onPress: () => void; style?: object }) {
  return (
    <Tap onPress={onPress} scaleTo={0.97} accessibilityRole="button" accessibilityLabel={`${label}: ${value}. Change`}
      style={[styles.dropdown, active && styles.dropdownOn, style]}>
      <View style={{ flex: 1 }}>
        <Txt weight="semibold" size={11} color={active ? "rgba(255,255,255,0.6)" : colors.muted} style={{ letterSpacing: 0.6 }}>{label.toUpperCase()}</Txt>
        <Txt weight="bold" size={14.5} color={active ? "#fff" : colors.ink} numberOfLines={1}>{value}</Txt>
      </View>
      <Icon name="chevronDown" size={17} color={active ? "#fff" : colors.inkSoft} strokeWidth={2.2} />
    </Tap>
  );
}

function TypeSheet({ visible, kind, pdfOnly, tint, onPick, onPdf, onClose }:
  { visible: boolean; kind?: string; pdfOnly: boolean; tint: string; onPick: (kind?: string) => void; onPdf: (value: boolean) => void; onClose: () => void }) {
  return (
    <Sheet visible={visible} onClose={onClose}>
      <SheetHeader title="Paper type" onClose={onClose} />
      {kinds.map((item) => (
        <SheetOption key={item.label} title={item.label} subtitle={item.blurb} selected={kind === item.id} tint={tint} trailing="check"
          leading={<View style={[styles.optionIcon, kind === item.id && { backgroundColor: tint }]}>
            <Icon name={item.icon} size={18} color={kind === item.id ? "#fff" : colors.navy} strokeWidth={2} /></View>}
          onPress={() => { onPick(item.id); setTimeout(onClose, 140); }} style={styles.optionTight} />
      ))}
      <View style={styles.sheetRule} />
      <SheetOption title="PDF ready only" subtitle="Hide papers without a PDF" selected={pdfOnly} tint={tint} trailing="check"
        leading={<View style={[styles.optionIcon, pdfOnly && { backgroundColor: tint }]}>
          <Icon name="download" size={18} color={pdfOnly ? "#fff" : colors.navy} strokeWidth={2} /></View>}
        onPress={() => onPdf(!pdfOnly)} style={styles.optionTight} />
    </Sheet>
  );
}

function YearSheet({ visible, year, years, tint, onPick, onClose }:
  { visible: boolean; year?: number; years: { value: number; total: number }[]; tint: string; onPick: (year?: number) => void; onClose: () => void }) {
  const pick = (value?: number) => { onPick(value); setTimeout(onClose, 140); };
  const { width } = useWindowDimensions();
  // Sheet card is inset 10 each side with 18 padding; five tiles share the row with 8pt gaps.
  const tile = Math.floor((width - 20 - 36 - 4 * 8) / 5);
  const sorted = [...years].sort((a, b) => b.value - a.value);
  return (
    <Sheet visible={visible} onClose={onClose}>
      <SheetHeader title="Exam year" onClose={onClose} />
      <SheetOption title="All years" subtitle={sorted.length ? `${sorted[sorted.length - 1].value}–${sorted[0].value}` : undefined}
        selected={!year} tint={tint} trailing="check" onPress={() => pick(undefined)}
        leading={<View style={[styles.optionIcon, !year && { backgroundColor: tint }]}><Icon name="calendar" size={18} color={!year ? "#fff" : colors.navy} strokeWidth={2} /></View>}
        style={styles.optionTight} />
      <View style={styles.years}>
        {sorted.map((item) => {
          const on = item.value === year;
          return (
            <Tap key={item.value} onPress={() => pick(on ? undefined : item.value)} scaleTo={0.92} accessibilityRole="radio"
              accessibilityState={{ selected: on }} accessibilityLabel={String(item.value)}
              style={[styles.yearTile, { width: tile }, on && { backgroundColor: tint }]}>
              <Txt weight={on ? "bold" : "semibold"} size={14} color={on ? "#fff" : colors.ink}>{item.value}</Txt>
            </Tap>
          );
        })}
      </View>
    </Sheet>
  );
}

/* ───────────────────────── Step 3: papers ───────────────────────── */

function PaperBrowser({ subject, medium, initialKind, onBack, onLanguage }:
  { subject: string; medium: Medium; initialKind?: string; onBack: () => void; onLanguage: () => void }) {
  const insets = useSafeAreaInsets();
  const facets = usePaperFacets();
  const accent = accentFor(subject);
  const language = languages.find((item) => item.id === medium)!;
  const [text, setText] = useState("");
  const q = useDebounced(text);
  const [year, setYear] = useState<number>();
  const [kind, setKind] = useState<string | undefined>(initialKind);
  const [downloadable, setDownloadable] = useState(false);

  useEffect(() => { setText(""); setYear(undefined); setKind(initialKind); setDownloadable(false); }, [subject, medium, initialKind]);

  const filters = useMemo(() => ({ q: q || undefined, subject, medium, year, kind, downloadable }), [q, subject, medium, year, kind, downloadable]);
  const papers = usePapers(filters);
  const items = papers.data?.pages.flatMap((page) => page.items) ?? [];
  const total = papers.data?.pages[0]?.total;
  const filtered = Boolean(q || year || kind || downloadable);
  const reset = () => { setText(""); setYear(undefined); setKind(undefined); setDownloadable(false); };
  const [sheet, setSheet] = useState<"type" | "year" | null>(null);
  const kindLabel = kinds.find((item) => item.id === kind)?.label ?? "All types";

  const position = useMemo(() => new Map(items.map((paper, index) => [paper.id, index])), [items]);

  const sections = useMemo(() => {
    const groups = new Map<number, Paper[]>();
    for (const paper of items) groups.set(paper.year, [...(groups.get(paper.year) ?? []), paper]);
    return [...groups.entries()].sort((a, b) => b[0] - a[0]).map(([value, data]) => ({ title: value, data }));
  }, [items]);

  const header = (
    <View>
      <View style={styles.topBar}>
        <IconButton name="chevronLeft" label="Back to question papers" onPress={onBack} />
        <View style={{ flex: 1 }} />
        <Tap onPress={onLanguage} accessibilityRole="button" accessibilityLabel={`Language: ${language.english}. Change`} style={styles.langPill}>
          <Icon name="globe" size={16} color={colors.primaryDeep} />
          <Txt weight="semibold" size={14} color={colors.primaryDeep}>{language.native}</Txt>
          <Icon name="chevronRight" size={14} color={colors.primaryDeep} />
        </Tap>
      </View>

      <Animated.View entering={FadeIn.duration(250)} style={styles.hero}>
        <LinearGradient colors={accent.grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill} />
        <SubjectIcon subject={subject} size={52} />
        <View style={{ flex: 1, gap: 2 }}>
          <Txt weight="extrabold" size={22} numberOfLines={2}>{subject}</Txt>
          <Txt weight="semibold" size={13.5} color={accent.tint}>
            {total === undefined ? "Loading…" : `${total} ${total === 1 ? "paper" : "papers"}`} · {language.english}
          </Txt>
        </View>
      </Animated.View>

      <SearchBar value={text} onChange={setText} placeholder={`Search ${subject} papers`} />

      <View style={styles.filters}>
        <Dropdown label="Type" value={`${kindLabel}${downloadable ? " · PDF" : ""}`} active={Boolean(kind || downloadable)} onPress={() => setSheet("type")} style={{ flex: 1.25 }} />
        <Dropdown label="Year" value={year ? String(year) : "All years"} active={Boolean(year)} onPress={() => setSheet("year")} style={{ flex: 1 }} />
      </View>

      <Banner style={{ marginTop: 20 }} />

      <View style={styles.resultRow}>
        <Txt weight="bold" size={20}>{filtered ? "Results" : "All years"}</Txt>
        {filtered ? (
          <Tap onPress={reset} haptic={false} accessibilityLabel="Clear filters">
            <Txt weight="semibold" size={13.5} color={colors.primary}>Clear filters</Txt>
          </Tap>
        ) : total !== undefined ? <Txt weight="medium" size={13.5} color={colors.muted}>{total} found</Txt> : null}
      </View>
      {papers.isLoading ? [0, 1, 2, 3].map((key) => <Skeleton key={key} height={88} round={24} style={{ marginBottom: 12 }} />) : null}
    </View>
  );

  return (
    <>
    <SectionList
      bounces={false}
      overScrollMode="never"
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <View>
          <PaperCard paper={item} index={index % 30} />
          {adAfter(position.get(item.id) ?? 0) ? <NativeAdCard /> : null}
        </View>
      )}
      renderSectionHeader={({ section }) => (
        <Animated.View entering={FadeInRight.duration(220)} style={styles.yearHeader}>
          <View style={[styles.yearDot, { backgroundColor: accent.tint }]} />
          <Txt weight="extrabold" size={16}>{section.title}</Txt>
          <View style={styles.yearLine} />
          <Txt weight="medium" size={12.5} color={colors.muted}>{section.data.length}</Txt>
        </Animated.View>
      )}
      stickySectionHeadersEnabled={false}
      ListHeaderComponent={header}
      contentContainerStyle={{ paddingTop: insets.top + 8, paddingHorizontal: 20, paddingBottom: 140 }}
      showsVerticalScrollIndicator={false}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      onEndReachedThreshold={0.4}
      onEndReached={() => { if (papers.hasNextPage && !papers.isFetchingNextPage) papers.fetchNextPage(); }}
      ListFooterComponent={papers.isFetchingNextPage ? <ActivityIndicator color={colors.primary} style={{ marginVertical: 18 }} /> : undefined}
      ListEmptyComponent={papers.isLoading ? undefined : papers.isError
        ? <EmptyState icon="cloudOff" title="Can't load papers" body={(papers.error as Error).message} action="Try again" onAction={() => papers.refetch()} />
        : filtered
          ? <EmptyState icon="search" title="No papers match" body="Try another year or type, or clear the search." action="Clear filters" onAction={reset} />
          : <EmptyState icon="globe" title={`No ${language.english} papers yet`} body={`${subject} papers are not listed in ${language.english} yet. Try another language.`}
              action="Change language" onAction={onLanguage} />}
    />
    <TypeSheet visible={sheet === "type"} kind={kind} pdfOnly={downloadable} tint={accent.tint}
      onPick={setKind} onPdf={setDownloadable} onClose={() => setSheet(null)} />
    <YearSheet visible={sheet === "year"} year={year} years={facets.data?.years ?? []} tint={accent.tint}
      onPick={setYear} onClose={() => setSheet(null)} />
    </>
  );
}

/* ───────────────────────── Screen ───────────────────────── */

export default function Papers() {
  const prefs = usePrefs();
  const params = useLocalSearchParams<{ subject?: string }>();
  const [subject, setSubject] = useState<string>();
  const [medium, setMedium] = useState<Medium>();
  const [asking, setAsking] = useState<string>();
  const [collection, setCollection] = useState<CollectionId>("past");

  // Coming from a subject page: skip step 1 and ask for the language straight away.
  useEffect(() => { if (params.subject) setAsking(canonicalSubject(params.subject)); }, [params.subject]);

  const browsing = Boolean(subject && medium);
  const back = () => { setSubject(undefined); setMedium(undefined); };

  useEffect(() => {
    if (!browsing) return;
    const sub = BackHandler.addEventListener("hardwareBackPress", () => { back(); return true; });
    return () => sub.remove();
  }, [browsing]);

  return (
    <View style={{ flex: 1 }}>
      <Backdrop />
      {browsing ? (
        <Animated.View key={`${subject}-${medium}`} entering={FadeIn.duration(220)} style={{ flex: 1 }}>
          <PaperBrowser subject={subject!} medium={medium!} initialKind={collections.find((item) => item.id === collection)?.kind}
            onBack={back} onLanguage={() => setAsking(subject)} />
        </Animated.View>
      ) : (
        <Animated.View key="home" entering={FadeIn.duration(220)} style={{ flex: 1 }}>
          <SubjectHome onPick={setAsking} collection={collection} onCollection={setCollection} />
        </Animated.View>
      )}
      <LanguageSheet
        subject={asking}
        current={asking === subject ? medium : prefs.medium}
        onClose={() => setAsking(undefined)}
        onPick={(picked) => { setSubject(asking); setMedium(picked); setAsking(undefined); }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  searchWrap: { flexDirection: "row", alignItems: "center", gap: 10, height: 50, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.9)", paddingHorizontal: 16, marginTop: 16, borderWidth: 1, borderColor: "rgba(27,13,69,0.06)" },
  search: { flex: 1, fontFamily: fonts.medium, fontSize: 15, color: colors.ink, height: "100%" },
  clear: { width: 26, height: 26, borderRadius: 13, backgroundColor: colors.lavenderSoft, alignItems: "center", justifyContent: "center" },
  sectionTitle: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 26, marginBottom: 12 },
  viewToggle: { flexDirection: "row", gap: 2, padding: 3, borderRadius: 14, backgroundColor: "rgba(255,255,255,0.9)", borderWidth: 1, borderColor: "rgba(27,13,69,0.06)" },
  viewButton: { width: 34, height: 30, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  viewButtonOn: { backgroundColor: colors.navy },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between", rowGap: 12 },
  titleRow: { flexDirection: "row", alignItems: "flex-end" },
  collections: { paddingHorizontal: 20, gap: 10, paddingTop: 18, paddingBottom: 4 },
  collection: { width: 158, height: 124, borderRadius: 26, padding: 14, justifyContent: "space-between", backgroundColor: "#fff", overflow: "hidden", borderWidth: 1, borderColor: "rgba(27,13,69,0.06)" },
  collectionOn: { borderColor: colors.navy, ...shadow, shadowOpacity: 0.22 },
  collectionTop: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  collectionIcon: { width: 34, height: 34, borderRadius: 12, backgroundColor: "#F3F1F8", alignItems: "center", justifyContent: "center" },
  soon: { paddingHorizontal: 7, height: 20, borderRadius: 10, backgroundColor: "#F3F1F8", justifyContent: "center" },
  levelNote: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 16, padding: 14, borderRadius: 22, backgroundColor: "rgba(255,255,255,0.75)", borderWidth: 1, borderColor: "rgba(27,13,69,0.06)" },
  levelNoteIcon: { width: 38, height: 38, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  coreCard: { height: 172, borderRadius: 26, padding: 14, justifyContent: "space-between", backgroundColor: "#fff", borderWidth: 1, borderColor: "rgba(27,13,69,0.05)" },
  coreTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" },
  glyph: { width: 40, height: 40, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  glyphSmall: { width: 44, height: 44, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  media: { flexDirection: "row", gap: 4, marginTop: 10 },
  mediaTag: { paddingHorizontal: 6, height: 18, borderRadius: 6, justifyContent: "center" },
  rowGroup: { backgroundColor: "#fff", borderRadius: 26, paddingLeft: 14, borderWidth: 1, borderColor: "rgba(27,13,69,0.05)" },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowBody: { flex: 1, flexDirection: "row", alignItems: "center", gap: 10, paddingVertical: 16, paddingRight: 16 },
  rowRule: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: "#E7E4EF" },
  topBar: { flexDirection: "row", alignItems: "center", gap: 12 },
  langPill: { flexDirection: "row", alignItems: "center", gap: 6, height: 40, paddingHorizontal: 14, borderRadius: 20, backgroundColor: "#fff", ...shadow },
  hero: { flexDirection: "row", alignItems: "center", gap: 14, padding: 16, borderRadius: radius.xl, marginTop: 16, overflow: "hidden", backgroundColor: "#fff" },
  filters: { flexDirection: "row", gap: 10, marginTop: 12 },
  dropdown: { flexDirection: "row", alignItems: "center", gap: 8, height: 58, paddingHorizontal: 16, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.9)", borderWidth: 1, borderColor: "rgba(27,13,69,0.06)" },
  dropdownOn: { backgroundColor: colors.navy, borderColor: colors.navy },
  optionIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: "#fff", alignItems: "center", justifyContent: "center" },
  optionTight: { paddingVertical: 11, marginBottom: 8 },
  sheetRule: { height: StyleSheet.hairlineWidth, backgroundColor: "#E7E4EF", marginVertical: 6, marginHorizontal: 8 },
  years: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginTop: 4, marginBottom: 4 },
  yearTile: { height: 44, borderRadius: 14, backgroundColor: "#F6F5FA", alignItems: "center", justifyContent: "center" },
  bleed: { marginHorizontal: -20 },
  chips: { paddingHorizontal: 20, gap: 8, alignItems: "center" },
  divider: { width: 1, height: 22, backgroundColor: colors.hairline, marginHorizontal: 2 },
  resultRow: { flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", marginTop: 24, marginBottom: 6 },
  yearHeader: { flexDirection: "row", alignItems: "center", gap: 10, marginTop: 12, marginBottom: 12 },
  yearDot: { width: 8, height: 8, borderRadius: 4 },
  yearLine: { flex: 1, height: 1, backgroundColor: colors.hairline },
});
