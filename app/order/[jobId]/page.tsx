import { OrderClient } from "@/components/OrderClient";

export default async function OrderPage({
  params
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = await params;
  return <OrderClient jobId={jobId} />;
}
