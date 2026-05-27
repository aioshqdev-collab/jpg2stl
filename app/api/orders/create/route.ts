import { NextResponse } from "next/server";
import { getJob } from "@/lib/jobs";
import { createOrder } from "@/lib/orders";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = await request.json();
  const required = ["jobId", "name", "phone", "email", "address", "material", "color"];

  for (const field of required) {
    if (!body[field]) {
      return NextResponse.json({ error: "Please fill in the required details." }, { status: 400 });
    }
  }

  const job = await getJob(String(body.jobId));
  if (!job) {
    return NextResponse.json({ error: "Model job not found." }, { status: 404 });
  }

  const order = await createOrder({
    jobId: String(body.jobId),
    name: String(body.name),
    phone: String(body.phone),
    email: String(body.email),
    address: String(body.address),
    material: String(body.material),
    color: String(body.color),
    quantity: Math.max(Number(body.quantity) || 1, 1)
  });

  return NextResponse.json({ orderId: order.id, status: order.status });
}
