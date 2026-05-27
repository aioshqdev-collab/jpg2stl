"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

export function FeatureCard({
  icon: Icon,
  title,
  text
}: {
  icon: LucideIcon;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-soft dark:border-white/10 dark:bg-white/10"
    >
      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-skyglass text-ink dark:bg-white/10 dark:text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-lg font-black">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{text}</p>
    </motion.div>
  );
}
