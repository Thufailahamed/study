import { PaperPractice } from "@/components/paper-exercise";

export default async function Page({params}:{params:Promise<{id:string}>}) {
  const {id} = await params;
  return <PaperPractice id={id} />;
}
