import type { Metadata } from "next";
import { MapOverview } from "@/components/syllabus-map/pages";
import { chemistry } from "@/lib/chemistry";

export const metadata: Metadata = { title: "A/L Chemistry syllabus" };

export default function Page() {
  return <MapOverview subject={chemistry} />;
}
