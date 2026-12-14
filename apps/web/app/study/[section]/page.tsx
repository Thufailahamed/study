import { notFound } from "next/navigation";
import { StudySection, type Section } from "@/components/study";
import { physicsArchivePath, physicsArchiveYears } from "@/lib/physics-archive";
import paperIKeys from "../../../../../infrastructure/exam-archive/al-physics-en-paper-i.keys.json";
import paperIIRegions from "../../../../../infrastructure/exam-archive/al-physics-en-paper-ii.regions.json";

const sections: readonly string[] = ["subjects","syllabus","library","practice","tutor","exams","flashcards","notebook","planner","settings","help"];
export default async function Page({ params }: { params: Promise<{section: string}> }) {
  const { section } = await params;
  if (!sections.includes(section)) notFound();
  const earlierPapers = section === "practice" ? physicsArchiveYears
    .filter(({record}) => record.year < 2026)
    .map(({href,label,record}) => ({
      id:record.id,href,label,year:record.label_year,
      corpus:`al-physics-en-${record.year}${record.id === "physics-2020-en-old-scheme" ? "-old" : record.id === "physics-2020-en-new" ? "-new" : ""}`,
      paperI:Object.hasOwn(paperIKeys,record.id) ? `${physicsArchivePath}/${record.id}` : null,
      paperII:Object.hasOwn(paperIIRegions,record.id) && record.sha256 && record.pdf_url ? `${physicsArchivePath}/${record.id}?part=II` : null,
    })) : [];
  return <StudySection section={section as Section} earlierPapers={earlierPapers} />;
}
