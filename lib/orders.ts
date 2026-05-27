import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { PrintOrder } from "@/types/order";

const dataDir = path.join(process.cwd(), "data");
const ordersFile = path.join(dataDir, "orders.json");

async function ensureStore() {
  await mkdir(dataDir, { recursive: true });
  try {
    await readFile(ordersFile, "utf8");
  } catch {
    await writeFile(ordersFile, "[]", "utf8");
  }
}

export async function readOrders(): Promise<PrintOrder[]> {
  await ensureStore();
  const raw = await readFile(ordersFile, "utf8");
  return JSON.parse(raw) as PrintOrder[];
}

async function writeOrders(orders: PrintOrder[]) {
  await ensureStore();
  await writeFile(ordersFile, JSON.stringify(orders, null, 2), "utf8");
}

export async function createOrder(input: Omit<PrintOrder, "id" | "status" | "createdAt">) {
  const order: PrintOrder = {
    ...input,
    id: `order_${Date.now().toString(36)}`,
    status: "created",
    createdAt: new Date().toISOString()
  };
  const orders = await readOrders();
  await writeOrders([order, ...orders]);
  return order;
}

export async function getOrder(orderId: string) {
  const orders = await readOrders();
  return orders.find((order) => order.id === orderId) ?? null;
}
