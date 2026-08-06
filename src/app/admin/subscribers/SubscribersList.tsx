"use client";

import { useState, useTransition } from "react";
import { deleteSubscriber } from "@/app/actions/db";
import { Mail, Trash2, Check, Search, Download } from "lucide-react";

interface Subscriber {
  id: number;
  email: string;
  createdAt: string;
}

export default function SubscribersList({ initialSubscribers }: { initialSubscribers: Subscriber[] }) {
  const [subscribers, setSubscribers] = useState<Subscriber[]>(initialSubscribers);
  const [searchTerm, setSearchTerm] = useState("");
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");

  const handleRemove = (id: number) => {
    if (!confirm("Are you sure you want to remove this email subscriber?")) return;
    startTransition(async () => {
      const res = await deleteSubscriber(id);
      if (res.success) {
        setSubscribers((prev) => prev.filter((s) => s.id !== id));
        setMsg("Subscriber removed successfully.");
      } else {
        alert(res.error || "Failed to remove subscriber");
      }
      setTimeout(() => setMsg(""), 3000);
    });
  };

  const filteredSubscribers = subscribers.filter((s) =>
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const exportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["ID,Email,SubscribedAt"].join(",") + "\n"
      + subscribers.map(s => `${s.id},${s.email},${s.createdAt}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `subscribers_list_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Newsletter Subscribers</h1>
          <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
            View and manage active email accounts signed up through the website newsletter block.
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white hover:bg-slate-700 font-bold text-xs uppercase tracking-widest rounded-sm shadow transition-all"
        >
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </div>

      {msg && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-sm">
          <Check className="w-4 h-4" /> {msg}
        </div>
      )}

      {/* Controls row */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search email subscribers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-slate-950 dark:text-white text-sm outline-none focus:border-primary transition-all"
          />
        </div>
        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest shrink-0">
          Total: {filteredSubscribers.length}
        </div>
      </div>

      {/* List */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
              <th className="p-4 pl-6">ID</th>
              <th className="p-4">Email Address</th>
              <th className="p-4">Subscribed Date</th>
              <th className="p-4 pr-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
            {filteredSubscribers.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-12 text-center text-slate-400 italic">
                  {searchTerm ? "No subscribers match your search term." : "No newsletter subscribers found."}
                </td>
              </tr>
            ) : (
              filteredSubscribers.map((s, idx) => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 pl-6 text-slate-400 text-xs font-mono">#{idx + 1}</td>
                  <td className="p-4 font-semibold text-slate-950 dark:text-white flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-450" />
                    <span>{s.email}</span>
                  </td>
                  <td className="p-4 text-xs text-slate-950 dark:text-white dark:text-slate-200">
                    {new Date(s.createdAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button
                      onClick={() => handleRemove(s.id)}
                      disabled={isPending}
                      className="p-1.5 bg-red-50 text-red-650 rounded hover:bg-red-100 transition-all disabled:opacity-50"
                      title="Remove Subscriber"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
