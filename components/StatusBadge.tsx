import type { JobStatus } from "@/types/job";

export function StatusBadge({ status }: { status: JobStatus | string }) {
  const styles: Record<string, string> = {
    done: "bg-mint/20 text-emerald-700 dark:text-mint",
    processing: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200",
    queued: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200",
    failed: "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-200",
    created: "bg-mint/20 text-emerald-700 dark:text-mint",
    reviewing: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-200",
    quoted: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-200"
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-black capitalize ${styles[status] ?? styles.queued}`}>
      {status}
    </span>
  );
}
