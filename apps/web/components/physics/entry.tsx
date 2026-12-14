import Link from "next/link";
import { ArrowRight, Atom, Dna, FlaskConical, Sigma } from "lucide-react";
import "@/app/study/syllabus/physics/physics.css";

export function PhysicsEntry() {
  return <Link className="px-entry" href="/study/syllabus/physics">
    <span><Atom size={28} aria-hidden /></span>
    <span><strong>Study Physics unit by unit</strong><small>11 units and 62 sub-units with topics, outcomes, practicals and your notes.</small></span>
    <ArrowRight size={22} aria-hidden />
  </Link>;
}

export function ChemistryEntry() {
  return <Link className="px-entry chem" href="/study/syllabus/chemistry">
    <span><FlaskConical size={28} aria-hidden /></span>
    <span><strong>Study Chemistry unit by unit</strong><small>14 units and 69 sub-units with topics, outcomes, practicals and your notes.</small></span>
    <ArrowRight size={22} aria-hidden />
  </Link>;
}

export function MathsEntry() {
  return <Link className="px-entry maths" href="/study/syllabus/combined-mathematics">
    <span><Sigma size={28} aria-hidden /></span>
    <span><strong>Study Combined Maths unit by unit</strong><small>Pure and Applied: 32 units and 144 sub-units with topics, outcomes and your notes.</small></span>
    <ArrowRight size={22} aria-hidden />
  </Link>;
}

export function BiologyEntry() {
  return <Link className="px-entry bio" href="/study/syllabus/biology">
    <span><Dna size={28} aria-hidden /></span>
    <span><strong>Study Biology unit by unit</strong><small>10 units and 96 sub-units with topics, outcomes, practicals and your notes.</small></span>
    <ArrowRight size={22} aria-hidden />
  </Link>;
}
