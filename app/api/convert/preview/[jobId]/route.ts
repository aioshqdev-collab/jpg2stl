import { NextResponse } from "next/server";
import { getJob } from "@/lib/jobs";
import { getPipelineDiagnostics } from "@/lib/reconstructionPipeline";

export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const job = await getJob(jobId);

  if (!job) {
    return NextResponse.json({ error: "Job not found." }, { status: 404 });
  }

  if (job.status !== "done") {
    return NextResponse.json({ error: "Preview is still being prepared." }, { status: 409 });
  }

  return NextResponse.json({
    jobId: job.id,
    stlUrl: job.stlUrl,
    fileSize: job.fileSize || "Ready",
    dimensions: {
      width: job.settings.width,
      height: job.settings.height,
      depth: job.settings.depth
    },
    type: job.settings.type,
    imageCount: job.images?.length || 0,
    objectDescription: job.settings.objectDescription,
    images: job.images || [],
    diagnostics: getPipelineDiagnostics(job)
  });
}
