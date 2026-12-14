import type { Metadata } from "next";
import { EditorialWorkspace } from "@/components/editorial";
export const metadata:Metadata = {title:"Editorial workspace",robots:{index:false,follow:false}};
export default function Page() { return <EditorialWorkspace />; }
