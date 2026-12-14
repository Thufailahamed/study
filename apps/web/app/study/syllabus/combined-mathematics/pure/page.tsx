import type { Metadata } from "next";
import { MapOverview } from "@/components/syllabus-map/pages";
import { pureMaths } from "@/lib/maths";

export const metadata: Metadata = { title: "A/L Combined Mathematics: pure syllabus" };

export default function Page() {
  return <MapOverview subject={pureMaths} />;
}
