import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-coral">404</p>
      <h1 className="mt-3 text-4xl font-black">This page wandered off.</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        Head back home and start a fresh image-to-STL conversion.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-soft hover:-translate-y-0.5 dark:bg-white dark:text-ink"
      >
        Back home
      </Link>
    </section>
  );
}
