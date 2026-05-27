import { PreviewClient } from "@/components/PreviewClient";

export default async function PreviewPage({
  params
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  return <PreviewClient jobId={jobId} />;
}
