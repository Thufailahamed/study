import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import type { Material } from "@/lib/materials";

export function MaterialList({ items }: { items: Material[] }) {
  return <ul className="px-materials">{items.map((item) => <li key={item.href}>
    <Link href={item.href}><span><strong>{item.title}</strong>{item.detail && <small>{item.detail}</small>}</span><ArrowRight size={16} aria-hidden /></Link>
  </li>)}</ul>;
}

export function Empty({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) {
  return <div className="px-empty"><span><Icon size={22} aria-hidden /></span><h3>{title}</h3><p>{children}</p></div>;
}
