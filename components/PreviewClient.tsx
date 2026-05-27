"use client";

import Link from "next/link";
import { Download, RotateCcw, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import { PipelineDiagnostics, type PipelineDiagnosticsData } from "@/components/PipelineDiagnostics";
import { STLViewer } from "@/components/STLViewer";

type PreviewData = {
  jobId: string;
  stlUrl: string;
  fileSize: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  type: string;
  imageCount: number;
  objectDescription: string;
  diagnostics: PipelineDiagnosticsData;
};

export function PreviewClient({ jobId }: { jobId: string }) {
  const [data, setData] = useState<PreviewData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`/api/convert/preview/${jobId}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) {
          throw new Error(body.error || "Preview is not ready.");
        }
        return body;
      })
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Preview is not ready."));
  }, [jobId]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Preview your model</p>
        <h1 className="mt-3 text-4xl font-black">Download and print</h1>
      </div>
      {error ? (
        <div className="rounded-3xl border border-coral/30 bg-coral/10 p-6 font-bold text-coral">{error}</div>
      ) : data ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div>
            <STLViewer stlUrl={data.stlUrl} />
            <PipelineDiagnostics diagnostics={data.diagnostics} />
          </div>
          <aside className="h-fit rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10">
            <h2 className="text-xl font-black">Model info</h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-300">File type</dt>
                <dd className="font-black">STL</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-300">Size</dt>
                <dd className="font-black">{data.fileSize}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-300">Dimensions</dt>
                <dd className="font-black">
                  {data.dimensions.width} x {data.dimensions.height} x {data.dimensions.depth} mm
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-300">Style</dt>
                <dd className="font-black">{data.type}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500 dark:text-slate-300">Photos used</dt>
                <dd className="font-black">{data.imageCount}</dd>
              </div>
            </dl>
            {data.objectDescription ? (
              <div className="mt-5 rounded-2xl bg-slate-50 p-4 dark:bg-white/5">
                <p className="text-xs font-black uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">
                  Description
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-200">{data.objectDescription}</p>
              </div>
            ) : null}
            <div className="mt-6 grid gap-3">
              <a
                href={`/api/convert/download/${jobId}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-black text-white shadow-soft hover:-translate-y-0.5 dark:bg-white dark:text-ink"
              >
                <Download className="h-4 w-4" />
                Download STL
              </a>
              <Link
                href="/convert"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-black text-ink dark:border-white/10 dark:bg-white/10 dark:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                Create another
              </Link>
              <Link
                href={`/order/${jobId}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-coral px-5 py-3 text-sm font-black text-white shadow-soft hover:-translate-y-0.5"
              >
                <ShoppingBag className="h-4 w-4" />
                Order 3D print
              </Link>
            </div>
          </aside>
        </div>
      ) : (
        <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10">
          Loading preview...
        </div>
      )}
    </section>
  );
}
