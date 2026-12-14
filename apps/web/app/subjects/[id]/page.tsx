import { SubjectWorkspace } from "@/components/subject";

export default async function Page({ params }: { params: Promise<{id: string}> }) {
  const {id} = await params;
  return <SubjectWorkspace id={id} />;
}
