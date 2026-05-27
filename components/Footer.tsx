import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/50 bg-white/50 py-8 text-sm text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>Image2STL converts images into friendly starter STL files.</p>
        <div className="flex gap-4 font-semibold">
          <Link href="/convert" className="hover:text-coral">
            Convert
          </Link>
          <Link href="/admin/jobs" className="hover:text-coral">
            Jobs
          </Link>
          <Link href="/admin/orders" className="hover:text-coral">
            Orders
          </Link>
        </div>
      </div>
    </footer>
  );
}
