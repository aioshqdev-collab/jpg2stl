"use client";

import Image from "next/image";
import { AlertTriangle, CheckCircle2, Circle, Loader2 } from "lucide-react";

export type PipelineDiagnosticStage = {
  id: string;
  label: string;
  status: "waiting" | "active" | "complete";
  summary: string;
  exampleUrl?: string;
  exampleLabel?: string;
  warning?: string;
};

export type PipelineDiagnosticsData = {
  backendMode: "mock" | "real";
  realPipelineActive: boolean;
  photoCount: number;
  receivedAngles: string[];
  missingAngles: string[];
  objectUnderstanding: string;
  mainWarning: string;
  stages: PipelineDiagnosticStage[];
};

function StageIcon({ status }: { status: PipelineDiagnosticStage["status"] }) {
  if (status === "complete") {
    return <CheckCircle2 className="h-5 w-5 text-mint" />;
  }

  if (status === "active") {
    return <Loader2 className="h-5 w-5 animate-spin text-coral" />;
  }

  return <Circle className="h-5 w-5 text-slate-400" />;
}

export function PipelineDiagnostics({ diagnostics }: { diagnostics?: PipelineDiagnosticsData }) {
  if (!diagnostics) {
    return null;
  }

  return (
    <section className="mt-8 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft dark:border-white/10 dark:bg-white/10 sm:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-coral">Pipeline diagnostics</p>
          <h2 className="mt-2 text-2xl font-black">What the system understands</h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 dark:text-slate-300">
            {diagnostics.objectUnderstanding}
          </p>
        </div>
        <div className="rounded-2xl bg-coral/10 px-4 py-3 text-sm font-black text-coral">
          Backend: {diagnostics.backendMode === "real" ? "Real pipeline" : "Mock mode"}
        </div>
      </div>

      {!diagnostics.realPipelineActive ? (
        <div className="mt-5 flex gap-3 rounded-2xl border border-coral/25 bg-coral/10 p-4 text-sm leading-6 text-coral">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{diagnostics.mainWarning}</p>
        </div>
      ) : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Photos received
          </p>
          <p className="mt-2 text-2xl font-black">{diagnostics.photoCount}</p>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {diagnostics.receivedAngles.length ? diagnostics.receivedAngles.join(", ") : "No angles received yet."}
          </p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
          <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
            Missing optional angles
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            {diagnostics.missingAngles.length ? diagnostics.missingAngles.join(", ") : "All requested angles are present."}
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        {diagnostics.stages.map((stage) => (
          <article
            key={stage.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-white/10 dark:bg-ink/70"
          >
            <div className="flex items-start gap-3 border-b border-slate-100 p-4 dark:border-white/10">
              <StageIcon status={stage.status} />
              <div>
                <h3 className="font-black">{stage.label}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">{stage.summary}</p>
              </div>
            </div>

            {stage.exampleUrl ? (
              <div className="p-4">
                <p className="mb-2 text-xs font-black uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  {stage.exampleLabel || "Example"}
                </p>
                {stage.id === "background" ? (
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100 dark:bg-white/5">
                    <Image src={stage.exampleUrl} alt={stage.exampleLabel || stage.label} fill unoptimized className="scale-110 object-cover blur-md" />
                    <div className="absolute inset-0 bg-ink/30" />
                    <Image
                      src={stage.exampleUrl}
                      alt={`${stage.exampleLabel || stage.label} subject focus`}
                      width={280}
                      height={180}
                      unoptimized
                      className="absolute left-1/2 top-1/2 max-h-[82%] w-auto max-w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-xl object-contain shadow-soft ring-2 ring-white/80"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-100 dark:bg-white/5">
                    <Image src={stage.exampleUrl} alt={stage.exampleLabel || stage.label} fill unoptimized className="object-contain" />
                  </div>
                )}
              </div>
            ) : null}

            {stage.warning ? (
              <div className="mx-4 mb-4 rounded-xl bg-amber-100 px-3 py-2 text-xs font-bold leading-5 text-amber-800 dark:bg-amber-400/15 dark:text-amber-100">
                {stage.warning}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
