"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { resolveTheme } from "@/components/theme";

export function Providers({ children }: {children: ReactNode}) {
  const [client] = useState(() => new QueryClient({ defaultOptions: { queries: { retry: false, staleTime: 30_000 } } }));
  useEffect(() => {
    document.documentElement.dataset.theme = resolveTheme();
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(console.error);
    }
  }, []);
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
