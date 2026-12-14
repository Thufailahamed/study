import type { Metadata } from "next";
import { MapOverview } from "@/components/syllabus-map/pages";
import { appliedMaths } from "@/lib/maths";

export const metadata: Metadata = { title: "A/L Combined Mathematics: applied syllabus" };

export default function Page() {
  return <MapOverview subject={appliedMaths} />;
}
