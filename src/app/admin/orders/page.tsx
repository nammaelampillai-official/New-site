import { readDb } from "@/lib/db";
import OrderManager from "./OrderManager";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const db = await readDb();
  const orders = (db.orders || []).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Order Management</h1>
        <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
          View all customer orders. Update status to automatically send branded email notifications to customers.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Orders", value: orders.length, color: "text-slate-950 dark:text-white" },
          { label: "Confirmed", value: orders.filter(o => o.status === "confirmed" || o.status === "pending").length, color: "text-emerald-600" },
          { label: "In Transit", value: orders.filter(o => ["dispatched","shipped","out_for_delivery"].includes(o.status)).length, color: "text-blue-600" },
          { label: "Delivered", value: orders.filter(o => o.status === "delivered").length, color: "text-green-600" },
        ].map(card => (
          <div key={card.label} className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">{card.label}</p>
            <p className={`font-serif text-3xl font-bold mt-1 ${card.color}`}>{card.value}</p>
          </div>
        ))}
      </div>

      <OrderManager initialOrders={orders} />
    </div>
  );
}
