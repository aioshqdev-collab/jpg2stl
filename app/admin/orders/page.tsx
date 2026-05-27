import { AdminTable } from "@/components/AdminTable";
import { StatusBadge } from "@/components/StatusBadge";
import { readOrders } from "@/lib/orders";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await readOrders();

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <p className="text-sm font-black uppercase tracking-[0.22em] text-coral">Admin</p>
      <h1 className="mt-3 text-4xl font-black">Print quote requests</h1>
      <div className="mt-8">
        <AdminTable headers={["Order ID", "Customer", "Material", "Quantity", "Status", "Created date"]}>
          {orders.length ? (
            orders.map((order) => (
              <tr key={order.id}>
                <td className="whitespace-nowrap px-4 py-4 font-bold">{order.id}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <div className="font-bold">{order.name}</div>
                  <div className="text-xs text-slate-500">{order.email}</div>
                </td>
                <td className="whitespace-nowrap px-4 py-4">{order.material}</td>
                <td className="whitespace-nowrap px-4 py-4">{order.quantity}</td>
                <td className="whitespace-nowrap px-4 py-4"><StatusBadge status={order.status} /></td>
                <td className="whitespace-nowrap px-4 py-4">{new Date(order.createdAt).toLocaleString()}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                No orders yet.
              </td>
            </tr>
          )}
        </AdminTable>
      </div>
    </section>
  );
}
