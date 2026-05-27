import { readFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getJob } from "@/lib/jobs";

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

  const stlPath = path.join(process.cwd(), "public", "generated", jobId, "model.stl");
  try {
    const file = await readFile(stlPath);
    return new Response(file, {
      headers: {
        "Content-Type": "model/stl",
        "Content-Disposition": `attachment; filename="${jobId}.stl"`
      }
    });
  } catch {
    return NextResponse.json({ error: "STL file is missing." }, { status: 404 });
  }
}
