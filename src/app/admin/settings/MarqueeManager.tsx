"use client";

import { useState } from "react";
import { updateSettings } from "@/app/actions/db";
import { Plus, Trash2, Megaphone, Loader2, Save } from "lucide-react";

interface MarqueeText {
  label: string;
  href: string;
}

export default function MarqueeManager({ initialMarquees }: { initialMarquees: MarqueeText[] }) {
  const [marquees, setMarquees] = useState<MarqueeText[]>(
    initialMarquees && initialMarquees.length > 0
      ? initialMarquees
      : [
          { label: "Pure Traditional Handloom Silk", href: "#" },
          { label: "Free Silk Mark Certified Shipping Globally", href: "#" },
          { label: "Direct Weaver Prices - Save Up to 50%", href: "#" },
          { label: "24/7 Secure WhatsApp Ordering & Support Active", href: "#" }
        ]
  );
  const [newLabel, setNewLabel] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleAdd = () => {
    if (!newLabel.trim()) return;
    setMarquees([...marquees, { label: newLabel.trim(), href: "#" }]);
    setNewLabel("");
  };

  const handleRemove = (index: number) => {
    setMarquees(marquees.filter((_, i) => i !== index));
  };

  const handleTextChange = (index: number, val: string) => {
    setMarquees(marquees.map((m, i) => (i === index ? { ...m, label: val } : m)));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const res = await updateSettings({ marqueeTexts: marquees });
      if (res.success) {
        setMsg("✅ Scrolling marquees updated!");
        setTimeout(() => setMsg(""), 3000);
      } else {
        alert(res.error || "Failed to save marquees");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save marquees");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg text-slate-950 dark:text-white font-bold flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-primary" /> Scrolling Marquee Banners
          </h3>
          <p className="text-slate-400 text-xs mt-1">Configure announcement banners flitting across the top header marquee. Add as many items as you want!</p>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={loading}
          className="px-5 py-2.5 bg-primary hover:bg-primary-dark text-black text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all shadow rounded-sm disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Marquees
        </button>
      </div>

      <div className="p-6 space-y-6">
        {msg && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-xs font-semibold">
            {msg}
          </div>
        )}

        {/* Existing Marquees List */}
        <div className="space-y-3">
          {marquees.map((m, idx) => (
            <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs font-bold text-slate-400 font-mono w-6">#{idx + 1}</span>
              <input
                type="text"
                value={m.label}
                onChange={(e) => handleTextChange(idx, e.target.value)}
                placeholder="Enter marquee announcement..."
                className="flex-1 bg-white border border-slate-200 rounded px-3 py-2 text-sm text-slate-950 dark:text-white outline-none focus:border-primary"
              />
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="p-2 text-red-500 hover:bg-red-50 rounded transition-colors"
                title="Remove Marquee"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Add New Marquee */}
        <div className="flex gap-3 pt-2">
          <input
            type="text"
            placeholder="Type a new scrolling announcement banner..."
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAdd(); } }}
            className="flex-1 bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
          />
          <button
            type="button"
            onClick={handleAdd}
            disabled={!newLabel.trim()}
            className="px-5 py-3 bg-slate-800 hover:bg-slate-900 text-white text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all rounded shadow disabled:opacity-50"
          >
            <Plus className="w-4 h-4" /> Add Marquee
          </button>
        </div>
      </div>
    </div>
  );
}
