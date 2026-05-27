"use client";

import Link from "next/link";
import { Box, Download, Eye, UploadCloud } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedImageToSTL } from "@/components/AnimatedImageToSTL";
import { FeatureCard } from "@/components/FeatureCard";

const features = [
  {
    icon: UploadCloud,
    title: "Guided angle upload",
    text: "Capture front, sides, back, top, and lower views in clear slots."
  },
  {
    icon: Eye,
    title: "3D preview",
    text: "Spin, zoom, and check your model before downloading."
  },
  {
    icon: Download,
    title: "STL download",
    text: "Get a ready-to-save STL file from every generated job."
  },
  {
    icon: Box,
    title: "Product reconstruction",
    text: "Prepared for SAM/rembg cleanup and COLMAP to OpenMVS mesh generation."
  }
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
          <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Image2STL</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Turn product photos into 3D printable STL files
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Upload 8 or more product angles and generate a cleaner starter 3D model.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/convert"
              className="rounded-full bg-ink px-6 py-3 text-center text-sm font-black text-white shadow-soft hover:-translate-y-0.5 dark:bg-white dark:text-ink"
            >
              Start converting
            </Link>
            <a
              href="#how-it-works"
              className="rounded-full border border-slate-200 bg-white/80 px-6 py-3 text-center text-sm font-black text-ink shadow-sm hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white"
            >
              See how it works
            </a>
          </div>
        </motion.div>
        <div className="min-h-[320px]">
          <AnimatedImageToSTL />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10 sm:p-8">
          <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">How it works</p>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {["Upload 8+ angles", "Describe the object", "Generate mesh", "Preview and download"].map((step, index) => (
              <div key={step} className="rounded-2xl bg-slate-50 p-5 dark:bg-white/5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint text-sm font-black text-ink">
                  {index + 1}
                </span>
                <h3 className="mt-4 font-black">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
