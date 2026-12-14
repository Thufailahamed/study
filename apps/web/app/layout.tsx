import type { Metadata } from "next";
import { brand } from "@study/config";
import { Providers } from "@/components/providers";
import { Shell } from "@/components/shell";
import "./globals.css";
import "./site.css";
import { fontVars } from "@/components/fonts";

const canonical = process.env.NEXT_PUBLIC_SITE_URL;
export const metadata: Metadata = {
  title: { default: `${brand} · Your A/L study space`, template: `%s · ${brand}` },
  description: "An independent learning workspace for Sri Lankan G.C.E. Advanced Level students.",
  ...(canonical ? { metadataBase: new URL(canonical), alternates: { canonical: "/" } } : {}),
  applicationName: brand,
  icons: { icon: "/mark.svg", apple: "/icon-192.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={fontVars} suppressHydrationWarning><body><Providers><Shell>{children}</Shell></Providers></body></html>;
}
