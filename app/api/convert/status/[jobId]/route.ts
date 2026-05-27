import { NextResponse } from "next/server";
import { simulatedStatus } from "@/lib/jobs";
import { getPipelineDiagnostics } from "@/lib/reconstructionPipeline";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const job = await simulatedStatus(jobId);

  if (!job) {
    return NextResponse.json({ error: "Job not found." }, { status: 404 });
  }

  return NextResponse.json({
    jobId: job.id,
    status: job.status,
    progress: job.progress,
    step: job.step,
    diagnostics: getPipelineDiagnostics(job)
  });
}
