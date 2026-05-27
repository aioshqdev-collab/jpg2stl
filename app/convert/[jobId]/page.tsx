import { ProcessingClient } from "@/components/ProcessingClient";

export default async function ProcessingPage({
  params
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  return <ProcessingClient jobId={jobId} />;
}
