import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

import { colors } from "@/theme";
import type { IconName } from "./icons";
import { coin, Sheet, SheetButton, SheetHeader, SheetHero, SheetTitle } from "./sheet";

export interface ConfirmOptions {
  title: string;
  body: string;
  icon?: IconName;
  tint?: string;
  /** Label of the main button. */
  confirm?: string;
  /** Label of the secondary button; pass null for a single-button notice. */
  cancel?: string | null;
  destructive?: boolean;
}

type Ask = (options: ConfirmOptions) => Promise<boolean>;
const Context = createContext<Ask | null>(null);

/** App-wide confirmation sheet, used in place of system alerts so every prompt matches the sheet design. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const [visible, setVisible] = useState(false);
  const resolver = useRef<((value: boolean) => void) | null>(null);

  const settle = useCallback((value: boolean) => {
    resolver.current?.(value);
    resolver.current = null;
    setVisible(false);
  }, []);

  const ask = useCallback<Ask>((next) => {
    resolver.current?.(false);
    setOptions(next);
    setVisible(true);
    return new Promise<boolean>((resolve) => { resolver.current = resolve; });
  }, []);

  const tint = options?.tint ?? (options?.destructive ? colors.coral : colors.primary);
  const icon = options?.icon ?? (options?.destructive ? "trash" : "info");
  return (
    <Context.Provider value={ask}>
      {children}
      <Sheet visible={visible} onClose={() => settle(false)}>
        {options ? <>
          <SheetHeader onClose={() => settle(false)} />
          <SheetHero size={68} height={112} coins={[coin(tint, { icon }), coin(colors.primary, { icon: "papers" }), coin(tint, { icon }), coin("#5B8DEF", { icon: "book" })]} />
          <SheetTitle title={options.title} subtitle={options.body} />
          <SheetButton label={options.confirm ?? "OK"} variant={options.destructive ? "danger" : "dark"} onPress={() => settle(true)} />
          {options.cancel !== null ? <SheetButton label={options.cancel ?? "Cancel"} variant="soft" onPress={() => settle(false)} /> : null}
        </> : null}
      </Sheet>
    </Context.Provider>
  );
}

export function useConfirm() {
  const value = useContext(Context);
  if (!value) throw new Error("useConfirm must be used inside ConfirmProvider");
  return value;
}
