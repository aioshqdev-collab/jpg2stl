import Link from "next/link";
import { Box, CheckCircle2, ClipboardList, XCircle } from "lucide-react";
import { readJobs } from "@/lib/jobs";
import { readOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const [jobs, orders] = await Promise.all([readJobs(), readOrders()]);
  const cards = [
    { label: "Total jobs", value: jobs.length, icon: Box },
    { label: "Completed jobs", value: jobs.filter((job) => job.status === "done").length, icon: CheckCircle2 },
    { label: "Failed jobs", value: jobs.filter((job) => job.status === "failed").length, icon: XCircle },
    { label: "Orders", value: orders.length, icon: ClipboardList }
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Admin</p>
      <h1 className="mt-3 text-4xl font-black">Dashboard</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(({ label, value, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-soft dark:border-white/10 dark:bg-white/10">
            <Icon className="h-6 w-6 text-coral" />
            <p className="mt-5 text-3xl font-black">{value}</p>
            <p className="mt-1 text-sm font-semibold text-slate-600 dark:text-slate-300">{label}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/admin/jobs" className="rounded-full bg-ink px-6 py-3 text-center text-sm font-black text-white dark:bg-white dark:text-ink">
          View jobs
        </Link>
        <Link href="/admin/orders" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-center text-sm font-black dark:border-white/10 dark:bg-white/10">
          View orders
        </Link>
      </div>
    </section>
  );
}
