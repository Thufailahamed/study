import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

import type { Medium } from "./api";
import type { LevelId } from "./levels";

interface Prefs { onboarded: boolean; medium: Medium; guestName: string; level: LevelId; grade: number }
interface PrefsValue extends Prefs {
  ready: boolean;
  update: (patch: Partial<Prefs>) => void;
}

const STORE = "luma.prefs.v1";
// Students who onboarded before levels existed were all A/L, so A/L stays the fallback.
const defaults: Prefs = { onboarded: false, medium: "en", guestName: "", level: "al", grade: 12 };
const Context = createContext<PrefsValue | null>(null);

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Prefs>(defaults);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORE)
      .then((raw) => raw && setPrefs({ ...defaults, ...(JSON.parse(raw) as Partial<Prefs>) }))
      .catch(() => undefined)
      .finally(() => setReady(true));
  }, []);

  const update = useCallback((patch: Partial<Prefs>) => {
    setPrefs((current) => {
      const next = { ...current, ...patch };
      AsyncStorage.setItem(STORE, JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ ...prefs, ready, update }), [prefs, ready, update]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

export function usePrefs() {
  const value = useContext(Context);
  if (!value) throw new Error("usePrefs must be used inside PrefsProvider");
  return value;
}
