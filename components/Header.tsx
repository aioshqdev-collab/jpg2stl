import Link from "next/link";
import { Box } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const nav = [
  { href: "/convert", label: "Convert" },
  { href: "/admin", label: "Admin" }
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/75 backdrop-blur-xl dark:border-white/10 dark:bg-ink/70">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white shadow-soft dark:bg-white dark:text-ink">
            <Box className="h-5 w-5" />
          </span>
          <span className="text-lg">Image2STL</span>
        </Link>
        <nav className="hidden items-center gap-2 sm:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-white hover:text-ink dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/convert"
            className="rounded-full bg-coral px-4 py-2 text-sm font-bold text-white shadow-soft hover:-translate-y-0.5"
          >
            Start
          </Link>
        </div>
      </div>
    </header>
  );
}
