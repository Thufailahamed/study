import type { Metadata } from "next";
import { MapOverview } from "@/components/syllabus-map/pages";
import { biology } from "@/lib/biology";

export const metadata: Metadata = { title: "A/L Biology syllabus" };

export default function Page() {
  return <MapOverview subject={biology} />;
}
