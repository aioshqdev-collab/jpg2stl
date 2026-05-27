import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { getOrder } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function SuccessPage({
  params
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const order = await getOrder(orderId);

  return (
    <section className="mx-auto grid min-h-[70vh] max-w-3xl place-items-center px-4 py-12 text-center sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-white/70 bg-white/80 p-8 shadow-soft dark:border-white/10 dark:bg-white/10">
        <CheckCircle2 className="mx-auto h-14 w-14 text-mint" />
        <h1 className="mt-5 text-4xl font-black">Request received</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Thanks{order ? `, ${order.name}` : ""}. We will review your model and get back to you.
        </p>
        <p className="mt-5 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-black dark:bg-white/5">
          Order ID: {orderId}
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="rounded-full bg-ink px-6 py-3 text-sm font-black text-white dark:bg-white dark:text-ink">
            Back home
          </Link>
          <Link href="/convert" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-black dark:border-white/10 dark:bg-white/10">
            Start another conversion
          </Link>
        </div>
      </div>
    </section>
  );
}
