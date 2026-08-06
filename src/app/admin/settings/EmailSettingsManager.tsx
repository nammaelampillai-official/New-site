"use client";

import { useState } from "react";
import { updateSettings } from "@/app/actions/db";
import { Mail, Save, Loader2, Palette } from "lucide-react";

interface EmailCustomization {
  headerTitle?: string;
  headerSubtitle?: string;
  primaryColor?: string;
  headerBgStart?: string;
  headerBgEnd?: string;
  orderEmailSubject?: string;
  statusEmailSubject?: string;
  enquiryEmailSubject?: string;
  emailLogoUrl?: string;
}

export default function EmailSettingsManager({ initialConfig }: { initialConfig?: EmailCustomization }) {
  const [form, setForm] = useState<EmailCustomization>({
    headerTitle: initialConfig?.headerTitle || "Namma Elampillai",
    headerSubtitle: initialConfig?.headerSubtitle || "Heritage Woven in Silk",
    primaryColor: initialConfig?.primaryColor || "#D4AF37",
    headerBgStart: initialConfig?.headerBgStart || "#4A0E1B",
    headerBgEnd: initialConfig?.headerBgEnd || "#8C132E",
    orderEmailSubject: initialConfig?.orderEmailSubject || "Order Confirmed: {orderId} — Namma Elampillai",
    statusEmailSubject: initialConfig?.statusEmailSubject || "{statusIcon} Order {statusLabel}: {orderId} — Namma Elampillai",
    enquiryEmailSubject: initialConfig?.enquiryEmailSubject || "New Enquiry from {name} — Namma Elampillai",
    emailLogoUrl: initialConfig?.emailLogoUrl || "",
  });

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await updateSettings({ emailCustomization: form });
      if (res.success) {
        setMsg("✅ Email design & subjects updated successfully!");
        setTimeout(() => setMsg(""), 3000);
      } else {
        alert(res.error || "Failed to save email settings");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save email settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg text-slate-950 dark:text-white font-bold flex items-center gap-2">
            <Mail className="w-5 h-5 text-primary" /> Email Design & Template Settings
          </h3>
          <p className="text-slate-400 text-xs mt-1">Customize the visual header banner, subjects, and color themes of automated emails sent to customers and admins.</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="p-6 space-y-6">
        {msg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-xs font-semibold">
            {msg}
          </div>
        )}

        {/* Live Email Header Preview */}
        <div className="space-y-2">
          <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider">
            Live Email Header Preview
          </label>
          <div
            style={{
              background: `linear-gradient(135deg, ${form.headerBgStart}, ${form.headerBgEnd})`,
            }}
            className="p-8 text-center rounded-xl shadow-md border border-slate-200 transition-all"
          >
            {form.emailLogoUrl && (
              <img src={form.emailLogoUrl} alt="Logo" className="h-12 mx-auto mb-3 object-contain" />
            )}
            <h1 style={{ color: form.primaryColor }} className="font-serif text-2xl font-bold tracking-wider">
              {form.headerTitle || "Namma Elampillai"}
            </h1>
            <p style={{ color: form.primaryColor, opacity: 0.8 }} className="font-sans text-xs tracking-widest uppercase mt-1">
              {form.headerSubtitle || "Heritage Woven in Silk"}
            </p>
          </div>
        </div>

        {/* Brand & Colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-4">
          <div className="col-span-1 md:col-span-2">
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
              Email Logo Image URL (Optional)
            </label>
            <input
              type="url"
              placeholder="https://yourwebsite.com/logo.png"
              value={form.emailLogoUrl}
              onChange={(e) => setForm({ ...form, emailLogoUrl: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary placeholder:text-slate-400"
            />
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
              Email Header Title
            </label>
            <input
              type="text"
              value={form.headerTitle}
              onChange={(e) => setForm({ ...form, headerTitle: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2">
              Email Header Subtitle
            </label>
            <input
              type="text"
              value={form.headerSubtitle}
              onChange={(e) => setForm({ ...form, headerSubtitle: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
              required
            />
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-primary" /> Header Gradient Start Color
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={form.headerBgStart}
                onChange={(e) => setForm({ ...form, headerBgStart: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer border border-slate-200"
              />
              <input
                type="text"
                value={form.headerBgStart}
                onChange={(e) => setForm({ ...form, headerBgStart: e.target.value })}
                className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-950 dark:text-white text-sm font-mono outline-none focus:border-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-primary" /> Header Gradient End Color
            </label>
            <div className="flex gap-2">
              <input
                type="color"
                value={form.headerBgEnd}
                onChange={(e) => setForm({ ...form, headerBgEnd: e.target.value })}
                className="w-10 h-10 rounded cursor-pointer border border-slate-200"
              />
              <input
                type="text"
                value={form.headerBgEnd}
                onChange={(e) => setForm({ ...form, headerBgEnd: e.target.value })}
                className="flex-1 bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-950 dark:text-white text-sm font-mono outline-none focus:border-primary"
              />
            </div>
          </div>
        </div>

        {/* Email Subjects Templates */}
        <div className="space-y-4 border-t border-slate-100 pt-4">
          <h4 className="font-serif text-sm font-bold text-slate-950 dark:text-white">Email Subject Line Templates</h4>

          <div>
            <label className="block text-slate-700 text-xs font-bold mb-1">
              Order Confirmed Subject Template
            </label>
            <input
              type="text"
              value={form.orderEmailSubject}
              onChange={(e) => setForm({ ...form, orderEmailSubject: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
            />
            <span className="text-[10px] text-slate-400">Placeholder tags available: <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;orderId&#125;</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;customerName&#125;</code></span>
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold mb-1">
              Order Status Update Subject Template
            </label>
            <input
              type="text"
              value={form.statusEmailSubject}
              onChange={(e) => setForm({ ...form, statusEmailSubject: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
            />
            <span className="text-[10px] text-slate-400">Placeholder tags available: <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;orderId&#125;</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;statusLabel&#125;</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;statusIcon&#125;</code></span>
          </div>

          <div>
            <label className="block text-slate-700 text-xs font-bold mb-1">
              Customer Enquiry Subject Template
            </label>
            <input
              type="text"
              value={form.enquiryEmailSubject}
              onChange={(e) => setForm({ ...form, enquiryEmailSubject: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
            />
            <span className="text-[10px] text-slate-400">Placeholder tags available: <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;name&#125;</code>, <code className="text-slate-900 dark:text-slate-100 font-mono">&#123;email&#125;</code></span>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-primary hover:bg-primary-dark text-black text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all shadow rounded-sm disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Email Design Settings
          </button>
        </div>
      </form>
    </div>
  );
}
