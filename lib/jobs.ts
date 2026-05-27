import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { ConversionJob, ConversionSettings, JobStatus, ProductImage } from "@/types/job";

const dataDir = path.join(process.cwd(), "data");
const jobsFile = path.join(dataDir, "jobs.json");

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(jobsFile, "utf8");
  } catch {
    await writeFile(jobsFile, "[]", "utf8");
  }
}

export async function readJobs(): Promise<ConversionJob[]> {
  await ensureStore();
  const raw = await readFile(jobsFile, "utf8");
  return JSON.parse(raw) as ConversionJob[];
}

async function writeJobs(jobs: ConversionJob[]) {
  await ensureStore();
  await writeFile(jobsFile, JSON.stringify(jobs, null, 2), "utf8");
}

export async function createJob(input: {
  id: string;
  fileName: string;
  originalUrl: string;
  images: ProductImage[];
  stlUrl: string;
  settings: ConversionSettings;
  fileSize?: string;
}) {
  const now = new Date().toISOString();
  const job: ConversionJob = {
    ...input,
    status: "queued",
    progress: 8,
    step: "Uploading product photos",
    createdAt: now,
    updatedAt: now
  };
  const jobs = await readJobs();
  await writeJobs([job, ...jobs]);
  return job;
}

export async function getJob(jobId: string) {
  const jobs = await readJobs();
  return jobs.find((job) => job.id === jobId) ?? null;
}

export async function updateJob(jobId: string, patch: Partial<ConversionJob>) {
  const jobs = await readJobs();
  let updated: ConversionJob | null = null;
  const next = jobs.map((job) => {
    if (job.id !== jobId) {
      return job;
    }

    updated = {
      ...job,
      ...patch,
      updatedAt: new Date().toISOString()
    };
    return updated;
  });
  await writeJobs(next);
  return updated;
}

export async function simulatedStatus(jobId: string) {
  const job = await getJob(jobId);
  if (!job) {
    return null;
  }

  if (job.status === "done" || job.status === "failed") {
    return job;
  }

  const ageMs = Date.now() - new Date(job.createdAt).getTime();
  const checkpoints: Array<{ at: number; progress: number; step: string; status: JobStatus }> = [
    { at: 0, progress: 10, step: "Uploading product photos", status: "processing" },
    { at: 900, progress: 24, step: "Removing backgrounds", status: "processing" },
    { at: 1800, progress: 42, step: "Aligning camera angles", status: "processing" },
    { at: 2900, progress: 63, step: "Reconstructing mesh", status: "processing" },
    { at: 4100, progress: 80, step: "Texturing model", status: "processing" },
    { at: 5200, progress: 92, step: "Exporting STL", status: "processing" },
    { at: 6500, progress: 100, step: "Done", status: "done" }
  ];
  const current = checkpoints.reduce((match, checkpoint) => {
    return ageMs >= checkpoint.at ? checkpoint : match;
  }, checkpoints[0]);

  return updateJob(jobId, {
    status: current.status,
    progress: current.progress,
    step: current.step
  });
}
