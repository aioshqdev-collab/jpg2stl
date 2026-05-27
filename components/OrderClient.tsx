"use client";

import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type PreviewData = {
  stlUrl: string;
  fileSize: string;
  dimensions: {
    width: number;
    height: number;
    depth: number;
  };
  type: string;
};

export function OrderClient({ jobId }: { jobId: string }) {
  const router = useRouter();
  const [preview, setPreview] = useState<PreviewData | null>(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch(`/api/convert/preview/${jobId}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) {
          throw new Error(body.error || "Model preview is unavailable.");
        }
        return body;
      })
      .then(setPreview)
      .catch((err) => setError(err instanceof Error ? err.message : "Model preview is unavailable."));
  }, [jobId]);

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/orders/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jobId,
        name: formData.get("name"),
        phone: formData.get("phone"),
        email: formData.get("email"),
        address: formData.get("address"),
        material: formData.get("material"),
        color: formData.get("color"),
        quantity: Number(formData.get("quantity") || 1)
      })
    });
    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Could not create your request.");
      setSubmitting(false);
      return;
    }
    router.push(`/success/${data.orderId}`);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Print quote</p>
        <h1 className="mt-3 text-4xl font-black">Request a 3D print</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">Share the essentials and we will prepare a simple quote.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <form
          onSubmit={submitOrder}
          className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["name", "Name", "text"],
              ["phone", "Phone", "tel"],
              ["email", "Email", "email"],
              ["quantity", "Quantity", "number"]
            ].map(([name, label, type]) => (
              <label key={name} className="space-y-2 text-sm font-semibold">
                {label}
                <input
                  name={name}
                  type={type}
                  min={name === "quantity" ? 1 : undefined}
                  defaultValue={name === "quantity" ? 1 : undefined}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
                />
              </label>
            ))}
            <label className="space-y-2 text-sm font-semibold sm:col-span-2">
              Address
              <textarea
                name="address"
                required
                rows={4}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80"
              />
            </label>
            <label className="space-y-2 text-sm font-semibold">
              Material
              <select name="material" defaultValue="PLA" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80">
                <option>PLA</option>
                <option>PETG</option>
                <option>ABS</option>
                <option>Resin</option>
              </select>
            </label>
            <label className="space-y-2 text-sm font-semibold">
              Color
              <select name="color" defaultValue="Black" className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 dark:border-white/10 dark:bg-ink/80">
                <option>Black</option>
                <option>White</option>
                <option>Gray</option>
                <option>Red</option>
                <option>Blue</option>
              </select>
            </label>
          </div>
          {error ? <p className="mt-4 text-sm font-bold text-coral">{error}</p> : null}
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-black text-white shadow-soft hover:-translate-y-0.5 disabled:opacity-60 dark:bg-white dark:text-ink"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Request print quote
          </button>
        </form>
        <aside className="h-fit rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10">
          <h2 className="text-xl font-black">Uploaded model</h2>
          {preview ? (
            <div className="mt-4 space-y-3 text-sm">
              <p className="rounded-2xl bg-slate-50 p-4 font-bold dark:bg-white/5">{preview.type}</p>
              <p className="text-slate-600 dark:text-slate-300">
                {preview.dimensions.width} x {preview.dimensions.height} x {preview.dimensions.depth} mm
              </p>
              <p className="text-slate-600 dark:text-slate-300">{preview.fileSize}</p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300">Loading model card...</p>
          )}
        </aside>
      </div>
    </section>
  );
}
