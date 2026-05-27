"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PipelineDiagnostics, type PipelineDiagnosticsData } from "@/components/PipelineDiagnostics";
import { ProgressSteps } from "@/components/ProgressSteps";

type StatusResponse = {
  jobId: string;
  status: string;
  progress: number;
  step: string;
  diagnostics?: PipelineDiagnosticsData;
};

export function ProcessingClient({ jobId }: { jobId: string }) {
  const [status, setStatus] = useState<StatusResponse>({
    jobId,
    status: "queued",
    progress: 0,
    step: "Uploading product photos"
  });
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    const poll = async () => {
      try {
        const response = await fetch(`/api/convert/status/${jobId}`);
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Job not found");
        }
        if (!cancelled) {
          setStatus(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Could not load job status.");
        }
      }
    };

    poll();
    const interval = window.setInterval(poll, 900);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
  }, [jobId]);

  return (
    <section className="mx-auto grid min-h-[70vh] max-w-4xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="w-full">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Processing</p>
        <h1 className="mt-3 text-4xl font-black">Creating your model</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Hang tight. Your STL is taking shape.</p>
        <div className="mt-8">
          <ProgressSteps step={status.step} progress={status.progress} />
        </div>
        <PipelineDiagnostics diagnostics={status.diagnostics} />
        {error ? <p className="mt-4 text-sm font-bold text-coral">{error}</p> : null}
        {status.status === "done" ? (
          <Link
            href={`/preview/${jobId}`}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-black text-white shadow-soft hover:-translate-y-0.5 dark:bg-white dark:text-ink"
          >
            Preview model
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : null}
      </motion.div>
    </section>
  );
}
