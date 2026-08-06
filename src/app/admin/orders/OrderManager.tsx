"use client";

import { useState, useTransition } from "react";
import { updateOrderStatus } from "@/app/actions/db";
import { Package, Truck, CheckCircle2, XCircle, Clock, MapPin, Mail, Phone, ChevronDown } from "lucide-react";

interface OrderItem { name: string; quantity: number; price: number; image: string; }
interface Order {
  id: string; customerName: string; customerEmail: string; customerPhone: string;
  address: string; city?: string; zip?: string; items: OrderItem[];
  total: number; status: string; shippingMethod: string; paymentMethod: string;
  createdAt: string; updatedAt: string;
}

const STATUS_OPTIONS = [
  { value: "pending",          label: "Pending",          color: "bg-gray-100 text-gray-700",    icon: <Clock className="w-3.5 h-3.5" /> },
  { value: "confirmed",        label: "Confirmed",        color: "bg-emerald-50 text-emerald-700", icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  { value: "dispatched",       label: "Dispatched",       color: "bg-amber-50 text-amber-700",   icon: <Package className="w-3.5 h-3.5" /> },
  { value: "shipped",          label: "Shipped",          color: "bg-blue-50 text-blue-700",     icon: <Truck className="w-3.5 h-3.5" /> },
  { value: "out_for_delivery", label: "Out for Delivery", color: "bg-purple-50 text-purple-700", icon: <MapPin className="w-3.5 h-3.5" /> },
  { value: "delivered",        label: "Delivered",        color: "bg-green-50 text-green-700",   icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  { value: "cancelled",        label: "Cancelled",        color: "bg-red-50 text-red-700",       icon: <XCircle className="w-3.5 h-3.5" /> },
];

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_OPTIONS.find((o) => o.value === status) || STATUS_OPTIONS[0];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${s.color}`}>
      {s.icon} {s.label}
    </span>
  );
}

function OrderRow({ order, onUpdate }: { order: Order; onUpdate: (id: string, status: string) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [localStatus, setLocalStatus] = useState(order.status);
  const [msg, setMsg] = useState("");

  const handleStatusChange = (newStatus: string) => {
    startTransition(async () => {
      const res = await updateOrderStatus(order.id, newStatus);
      if (res.success) {
        setLocalStatus(newStatus);
        setMsg("✅ Status updated! Email sent to customer.");
        onUpdate(order.id, newStatus);
        setTimeout(() => setMsg(""), 3000);
      } else {
        setMsg("❌ " + (res.error || "Failed to update."));
      }
    });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
      {/* Row header */}
      <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
            <Package className="w-5 h-5 text-primary" />
          </div>
          <div>
            <p className="font-serif font-bold text-slate-950 dark:text-white text-sm">{order.customerName}</p>
            <p className="text-slate-400 text-xs font-mono">{order.id}</p>
            <p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-0.5">{new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-bold text-slate-900 text-sm">₹{order.total.toLocaleString("en-IN")}</p>
            <p className="text-slate-400 text-xs">{order.items.length} item{order.items.length !== 1 ? "s" : ""}</p>
          </div>
          <StatusBadge status={localStatus} />
          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${expanded ? "rotate-180" : ""}`} />
        </div>
      </div>

      {/* Expanded detail */}
      {expanded && (
        <div className="border-t border-slate-100 p-5 space-y-5">
          {/* Customer info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-2 text-sm">
              <Mail className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div><p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs">Email</p><p className="text-slate-950 dark:text-white font-medium">{order.customerEmail || "—"}</p></div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <Phone className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div><p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs">Phone</p><p className="text-slate-950 dark:text-white font-medium">{order.customerPhone}</p></div>
            </div>
            <div className="flex items-start gap-2 text-sm">
              <MapPin className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
              <div><p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs">Address</p><p className="text-slate-950 dark:text-white font-medium">{order.address}{order.city ? `, ${order.city}` : ""}</p></div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-slate-50 rounded-lg overflow-hidden border border-slate-200">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-2.5 border-b border-slate-200 last:border-0">
                <span className="text-slate-700 text-sm">{item.name} <span className="text-slate-400">×{item.quantity}</span></span>
                <span className="font-bold text-slate-950 dark:text-white text-sm">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
            <div className="flex justify-between px-4 py-3 bg-white border-t-2 border-primary/30">
              <span className="font-bold text-slate-700 text-sm">Total</span>
              <span className="font-bold text-primary text-base">₹{order.total.toLocaleString("en-IN")}</span>
            </div>
          </div>

          {/* Status update */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
            <span className="text-slate-900 dark:text-slate-100 text-sm font-bold whitespace-nowrap">Update Status:</span>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((opt) => (
                <button key={opt.value} disabled={isPending || localStatus === opt.value} onClick={() => handleStatusChange(opt.value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all disabled:opacity-50 ${localStatus === opt.value ? "border-primary bg-primary/10 text-primary" : "border-slate-200 hover:border-primary hover:text-primary text-slate-900 dark:text-slate-100"}`}>
                  {opt.icon} {opt.label}
                </button>
              ))}
            </div>
          </div>
          {msg && <p className="text-xs font-sans text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded">{msg}</p>}
        </div>
      )}
    </div>
  );
}

export default function OrderManager({ initialOrders }: { initialOrders: Order[] }) {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [filter, setFilter] = useState("all");

  const handleUpdate = (id: string, status: string) => {
    setOrders((prev) => prev.map((o) => o.id === id ? { ...o, status } : o));
  };

  const filtered = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="space-y-5">
      {/* Filter bar */}
      <div className="flex flex-wrap gap-2 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        {([{ value: "all", label: "All Orders" }, ...STATUS_OPTIONS] as Array<{ value: string; label: string; color?: string; icon?: React.ReactNode }>).map((opt) => (
          <button key={opt.value} onClick={() => setFilter(opt.value)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${filter === opt.value ? "bg-primary text-black shadow" : "bg-slate-100 text-slate-900 dark:text-slate-100 hover:bg-slate-200"}`}>
            {opt.label}
            {opt.value !== "all" && <span className="ml-1.5 opacity-60">({orders.filter(o => o.status === opt.value).length})</span>}
            {opt.value === "all" && <span className="ml-1.5 opacity-60">({orders.length})</span>}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-slate-400 bg-white rounded-xl border border-slate-200">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p className="font-serif text-xl">No orders {filter !== "all" ? `with status "${filter}"` : "yet"}</p>
          <p className="text-sm mt-1">Orders placed from checkout will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => <OrderRow key={order.id} order={order} onUpdate={handleUpdate} />)}
        </div>
      )}
    </div>
  );
}
