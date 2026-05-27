"use client";

import { Check, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { STATUS_STEPS } from "@/lib/constants";

export function ProgressSteps({ step, progress }: { step: string; progress: number }) {
  const activeIndex = Math.max(0, STATUS_STEPS.findIndex((item) => item === step));

  return (
    <div className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft dark:border-white/10 dark:bg-white/10">
      <div className="h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-mint to-coral"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>
      <p className="mt-4 text-sm font-black text-coral">{progress}%</p>
      <div className="mt-5 space-y-3">
        {STATUS_STEPS.map((item, index) => {
          const complete = progress === 100 || index < activeIndex;
          const active = index === activeIndex && progress < 100;
          return (
            <motion.div
              key={item}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 px-3 py-3 dark:bg-white/5"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  complete ? "bg-mint text-ink" : active ? "bg-coral text-white" : "bg-slate-200 text-slate-500 dark:bg-white/10"
                }`}
              >
                {complete ? <Check className="h-4 w-4" /> : active ? <Loader2 className="h-4 w-4 animate-spin" /> : index + 1}
              </span>
              <span className="text-sm font-bold">{item}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
