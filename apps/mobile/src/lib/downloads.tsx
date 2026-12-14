import AsyncStorage from "@react-native-async-storage/async-storage";
import { Directory, File, Paths } from "expo-file-system";
import * as Haptics from "expo-haptics";
import * as Sharing from "expo-sharing";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";

import { skipNextAppOpen } from "./ads/app-open";
import { authClient, authHeaders } from "./auth";
import { API_BASE } from "./config";
import { accountHeaders, usePaperReward } from "./points";

export type DownloadKind = "paper" | "resource";

export interface DownloadItem {
  key: string;
  kind: DownloadKind;
  id: string;
  title: string;
  subtitle: string;
  subject: string;
  fileName: string;
  mimeType: string;
  size: number;
  savedAt: number;
}

export interface DownloadRequest {
  kind: DownloadKind;
  id: string;
  title: string;
  subtitle: string;
  subject: string;
  url: string;
  /** Send the signed-in session with the request (Luma's own resource files). */
  authenticated?: boolean;
  hostedPaper?: boolean;
}

interface Active { progress: number; controller: AbortController }

interface DownloadsValue {
  items: DownloadItem[];
  ready: boolean;
  progress: Record<string, number>;
  errors: Record<string, string>;
  totalBytes: number;
  isSaved: (key: string) => boolean;
  start: (request: DownloadRequest) => Promise<DownloadItem | null>;
  cancel: (key: string) => void;
  open: (key: string) => Promise<void>;
  share: (key: string) => Promise<void>;
  remove: (key: string) => Promise<void>;
  removeAll: () => Promise<void>;
}

const STORE = "luma.downloads.v1";
interface PendingReward { userId: string; paperId: string }
interface DownloadIndex { items: DownloadItem[]; pending: PendingReward[] }
const folder = () => {
  const directory = new Directory(Paths.document, "luma-downloads");
  if (!directory.exists) directory.create({ idempotent: true, intermediates: true });
  return directory;
};
export const downloadKey = (kind: DownloadKind, id: string) => `${kind}:${id}`;
const safe = (value: string) => value.replace(/[^a-zA-Z0-9_-]+/g, "-").slice(0, 80);

const Context = createContext<DownloadsValue | null>(null);

async function sniff(file: File) {
  const handle = file.open();
  try {
    const head = await handle.readBytes(8);
    const text = String.fromCharCode(...head);
    if (text.startsWith("%PDF")) return { ext: "pdf", mime: "application/pdf" };
    if (/^\s*</.test(text)) return null;
    return { ext: "txt", mime: "text/plain" };
  } finally {
    handle.close();
  }
}

export function DownloadsProvider({ children }: { children: ReactNode }) {
  const userId = authClient.useSession().data?.user.id;
  const [index, setIndex] = useState<DownloadIndex>({ items: [], pending: [] });
  const { items, pending } = index;
  const indexRef = useRef(index);
  const writes = useRef(Promise.resolve());
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const active = useRef(new Map<string, Active>());

  useEffect(() => {
    AsyncStorage.getItem(STORE).then((raw) => {
      const saved = raw ? (JSON.parse(raw) as DownloadItem[] | DownloadIndex) : [];
      const stored = Array.isArray(saved) ? { items: saved, pending: [] } : saved;
      const directory = folder();
      // Drop index entries whose file the system removed.
      const next = { ...stored, items: stored.items.filter((item) => new File(directory, item.fileName).exists) };
      indexRef.current = next;
      setIndex(next);
    }).catch(() => undefined).finally(() => setReady(true));
  }, []);

  const persist = useCallback((next: DownloadIndex) => {
    indexRef.current = next;
    setIndex(next);
    writes.current = writes.current.then(() => AsyncStorage.setItem(STORE, JSON.stringify(next))).catch(() => undefined);
    return writes.current;
  }, []);

  const acknowledge = useCallback((owner: string, paperId: string) => {
    const current = indexRef.current;
    void persist({ ...current, pending: current.pending.filter((reward) => reward.userId !== owner || reward.paperId !== paperId) });
  }, [persist]);
  usePaperReward(userId, pending.find((reward) => reward.userId === userId)?.paperId, acknowledge);

  const fileFor = (item: DownloadItem) => new File(folder(), item.fileName);

  const start = useCallback(async (request: DownloadRequest) => {
    const key = downloadKey(request.kind, request.id);
    if (active.current.has(key)) return null;
    const existing = indexRef.current.items.find((item) => item.key === key);
    if (existing) return existing;
    const controller = new AbortController();
    active.current.set(key, { progress: 0, controller });
    setProgress((current) => ({ ...current, [key]: 0 }));
    setErrors((current) => { const next = { ...current }; delete next[key]; return next; });
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => undefined);
    let partial: File | undefined;
    try {
      partial = new File(folder(), `${request.kind}-${safe(request.id)}.part`);
      const hostedUrl = `${API_BASE}/papers/${encodeURIComponent(request.id)}/file`;
      const rewardCandidate = request.kind === "paper" && request.hostedPaper && userId;
      const sessionHeaders = request.authenticated || rewardCandidate ? await authHeaders() : {};
      const rewardOwner = rewardCandidate && sessionHeaders.Cookie ? userId : undefined;
      const headers = rewardOwner ? { ...sessionHeaders, ...accountHeaders(rewardOwner) }
        : request.authenticated ? sessionHeaders : {};
      await File.downloadFileAsync(rewardOwner ? hostedUrl : request.url, partial, {
        headers, idempotent: true, signal: controller.signal,
        onProgress: ({ bytesWritten, totalBytes }) => {
          const value = totalBytes > 0 ? Math.min(0.99, bytesWritten / totalBytes) : Math.min(0.9, (active.current.get(key)?.progress ?? 0) + 0.04);
          const entry = active.current.get(key);
          if (entry) entry.progress = value;
          setProgress((current) => ({ ...current, [key]: value }));
        },
      });
      const type = await sniff(partial);
      if (!type || (request.hostedPaper && type.mime !== "application/pdf")) {
        partial.delete();
        throw new Error("The source did not send a supported file. Try opening the source page.");
      }
      if (controller.signal.aborted) {
        partial.delete();
        return null;
      }
      const fileName = `${request.kind}-${safe(request.id)}.${type.ext}`;
      const target = new File(folder(), fileName);
      if (target.exists) target.delete();
      partial.rename(fileName);
      const item: DownloadItem = {
        key, kind: request.kind, id: request.id, title: request.title, subtitle: request.subtitle, subject: request.subject,
        fileName, mimeType: type.mime, size: new File(folder(), fileName).size ?? 0, savedAt: Date.now(),
      };
      const current = indexRef.current;
      const alreadyPending = current.pending.some((reward) => reward.userId === rewardOwner && reward.paperId === request.id);
      await persist({
        items: [item, ...current.items.filter((entry) => entry.key !== key)],
        pending: rewardOwner && !alreadyPending
          ? [...current.pending, { userId: rewardOwner, paperId: request.id }]
          : current.pending,
      });
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
      return item;
    } catch (error) {
      if (partial?.exists) partial.delete();
      if (!controller.signal.aborted) {
        const message = error instanceof Error && error.message.startsWith("The source") ? error.message
          : /40[13]/.test(String(error)) ? "Sign in to download this file." : "The download didn't finish. Check your connection and try again.";
        setErrors((current) => ({ ...current, [key]: message }));
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => undefined);
      }
      return null;
    } finally {
      active.current.delete(key);
      setProgress((current) => { const next = { ...current }; delete next[key]; return next; });
    }
  }, [persist, userId]);

  const cancel = useCallback((key: string) => active.current.get(key)?.controller.abort(), []);

  const open = useCallback(async (key: string) => {
    const item = indexRef.current.items.find((entry) => entry.key === key);
    if (!item) return;
    const file = fileFor(item);
    skipNextAppOpen();
    try {
      if (typeof File.preview === "function" && await File.canPreview(file)) {
        await File.preview(file, { title: item.title, mimeType: item.mimeType });
        return;
      }
    } catch (error) {
      console.warn("Quick Look preview failed", error);
    }
    // Older runtimes without the native previewer hand the file to the system sheet instead.
    if (await Sharing.isAvailableAsync()) await Sharing.shareAsync(file.uri, { mimeType: item.mimeType, dialogTitle: item.title });
  }, []);

  const share = useCallback(async (key: string) => {
    const item = indexRef.current.items.find((entry) => entry.key === key);
    if (!item || !(await Sharing.isAvailableAsync())) return;
    skipNextAppOpen();
    await Sharing.shareAsync(fileFor(item).uri, { mimeType: item.mimeType, dialogTitle: item.title, UTI: item.mimeType === "application/pdf" ? "com.adobe.pdf" : "public.plain-text" });
  }, []);

  const remove = useCallback(async (key: string) => {
    const item = indexRef.current.items.find((entry) => entry.key === key);
    if (!item) return;
    const file = fileFor(item);
    if (file.exists) file.delete();
    await persist({ ...indexRef.current, items: indexRef.current.items.filter((entry) => entry.key !== key) });
  }, [persist]);

  const removeAll = useCallback(async () => {
    for (const item of indexRef.current.items) { const file = fileFor(item); if (file.exists) file.delete(); }
    await persist({ ...indexRef.current, items: [] });
  }, [persist]);

  const value = useMemo<DownloadsValue>(() => ({
    items, ready, progress, errors,
    totalBytes: items.reduce((sum, item) => sum + item.size, 0),
    isSaved: (key) => items.some((item) => item.key === key),
    start, cancel, open, share, remove, removeAll,
  }), [items, ready, progress, errors, start, cancel, open, share, remove, removeAll]);

  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function useDownloads() {
  const value = useContext(Context);
  if (!value) throw new Error("useDownloads must be used inside DownloadsProvider");
  return value;
}

export const formatBytes = (bytes: number) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
};
