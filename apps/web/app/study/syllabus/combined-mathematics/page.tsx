import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Sigma, Spline } from "lucide-react";
import { appliedMaths, pureMaths } from "@/lib/maths";
import { levelsOf, type SubjectMap } from "@/lib/syllabus-map";
import "@/app/study/syllabus/physics/physics.css";

export const metadata: Metadata = { title: "A/L Combined Mathematics syllabus" };

const count = (part: SubjectMap) => `${part.units.length} units and ${part.units.reduce((sum, unit) => sum + levelsOf(unit).length, 0)} sub-units`;

export default function Page() {
  const parts = [
    { map: pureMaths, title: "Combined Maths I: Pure", about: "algebra, trigonometry, calculus and coordinate geometry", icon: Sigma },
    { map: appliedMaths, title: "Combined Maths II: Applied", about: "vectors, statics, dynamics, probability and statistics", icon: Spline },
  ];
  return <div className="px">
    <Link className="back-link" href="/study/syllabus"><ArrowLeft size={15} />All syllabuses</Link>
    <div className="px-entries">{parts.map(({ map, title, about, icon: Icon }) =>
      <Link className="px-entry maths" key={map.slug} href={map.base}>
        <span><Icon size={28} aria-hidden /></span>
        <span><strong>{title}</strong><small>{count(map)}: {about}.</small></span>
        <ArrowRight size={22} aria-hidden />
      </Link>)}
    </div>
  </div>;
}
