import type { Metadata } from "next";
import { MapOverview } from "@/components/syllabus-map/pages";
import { physics } from "@/lib/physics";

export const metadata: Metadata = { title: "A/L Physics syllabus" };

export default function Page() {
  return <MapOverview subject={physics} />;
}
