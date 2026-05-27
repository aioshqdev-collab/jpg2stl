"use client";

import { useRouter } from "next/navigation";
import { Loader2, Sparkles } from "lucide-react";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { AnimatedImageToSTL } from "@/components/AnimatedImageToSTL";
import { ConversionSettings } from "@/components/ConversionSettings";
import { ProductImageSlots } from "@/components/ProductImageSlots";
import { MIN_PRODUCT_IMAGES } from "@/lib/constants";

export default function ConvertPage() {
  const router = useRouter();
  const [files, setFiles] = useState<Record<string, File>>({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (Object.keys(files).length < MIN_PRODUCT_IMAGES) {
      setError(`Please upload at least ${MIN_PRODUCT_IMAGES} product photos.`);
      return;
    }

    setSubmitting(true);
    setError("");
    const formData = new FormData(event.currentTarget);
    for (const [slotId, file] of Object.entries(files)) {
      formData.set(`image_${slotId}`, file);
    }

    const response = await fetch("/api/convert/upload", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (!response.ok) {
      setError(data.error || "Something went wrong. Try again.");
      setSubmitting(false);
      return;
    }

    router.push(`/convert/${data.jobId}`);
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Upload</p>
          <h1 className="mt-3 text-4xl font-black">Capture your product</h1>
          <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
            Upload photos from each angle, describe the object, and generate a cleaner starter 3D model.
          </p>
        </motion.div>
        <div className="hidden h-56 lg:block">
          <AnimatedImageToSTL />
        </div>
      </div>

      <motion.form
        onSubmit={onSubmit}
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6"
      >
        <ProductImageSlots files={files} onFiles={setFiles} error={error} onError={setError} />
        <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft dark:border-white/10 dark:bg-white/10 sm:p-6">
          <ConversionSettings />
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-black text-white shadow-soft hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-ink"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            Generate STL
          </button>
        </div>
      </motion.form>
    </section>
  );
}
