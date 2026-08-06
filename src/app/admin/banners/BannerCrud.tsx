"use client";

import { useState, useTransition } from "react";
import { saveBanner, deleteBanner } from "@/app/actions/db";
import { Plus, Edit2, Trash2, X, Check, AlertCircle, ExternalLink, ToggleLeft, ToggleRight } from "lucide-react";

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  theme: string;
  buttonColor: string;
  path?: string;
  isActive?: boolean;
}

const PRESET_THEMES = [
  { label: "Deep Maroon", value: "from-[#4A0E1B] via-[#730F23] to-[#8C132E]" },
  { label: "Royal Navy", value: "from-[#0B1D2A] via-[#103049] to-[#154668]" },
  { label: "Forest Green", value: "from-[#052618] via-[#0B442B] to-[#135A3B]" },
  { label: "Midnight Purple", value: "from-[#1a0533] via-[#2d0a52] to-[#3d1068]" },
  { label: "Burnt Orange", value: "from-[#7c2d12] via-[#c2410c] to-[#ea580c]" },
  { label: "Deep Teal", value: "from-[#042f2e] via-[#065f46] to-[#047857]" },
];

export default function BannerCrud({ initialBanners }: { initialBanners: Banner[] }) {
  const [banners, setBanners] = useState<Banner[]>(initialBanners);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Banner | null>(null);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Form
  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [desc, setDesc] = useState("");
  const [image, setImage] = useState("/hero-saree.png");
  const [theme, setTheme] = useState(PRESET_THEMES[0].value);
  const [buttonColor, setButtonColor] = useState("bg-[#D4AF37] hover:bg-[#C59B27] !text-slate-950 font-bold");
  const [path, setPath] = useState("");
  const [isActive, setIsActive] = useState(true);

  const openAdd = () => {
    setEditing(null);
    setTitle(""); setSubtitle(""); setDesc(""); setImage("/hero-saree.png");
    setTheme(PRESET_THEMES[0].value); setButtonColor("bg-[#D4AF37] hover:bg-[#C59B27] !text-slate-950 font-bold");
    setPath(""); setIsActive(true); setStatus(null); setIsOpen(true);
  };

  const openEdit = (b: Banner) => {
    setEditing(b);
    setTitle(b.title); setSubtitle(b.subtitle); setDesc(b.desc); setImage(b.image);
    setTheme(b.theme); setButtonColor(b.buttonColor);
    setPath(b.path || ""); setIsActive(b.isActive !== false); setStatus(null); setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setStatus({ type: "error", text: "Banner title is required." }); return; }

    startTransition(async () => {
      const res = await saveBanner({ id: editing?.id, title, subtitle, desc, image, theme, buttonColor, path: path || undefined, isActive });
      if (res.success) {
        setStatus({ type: "success", text: res.message || "Saved!" });
        setTimeout(() => { setIsOpen(false); window.location.reload(); }, 700);
      } else {
        setStatus({ type: "error", text: res.error || "Failed to save." });
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this banner? This cannot be undone.")) return;
    const res = await deleteBanner(id);
    if (res.success) setBanners((prev) => prev.filter((b) => b.id !== id));
    else alert(res.error || "Failed to delete.");
  };

  return (
    <div className="space-y-6">
      {/* Action bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <span className="text-slate-900 dark:text-slate-100 text-sm">{banners.length} banner{banners.length !== 1 ? "s" : ""} configured</span>
        <button onClick={openAdd}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm">
          <Plus className="w-4 h-4" /> Add Banner
        </button>
      </div>

      {/* Banners list */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {banners.map((banner) => (
          <div key={banner.id} className={`rounded-xl border overflow-hidden shadow-sm ${banner.isActive === false ? "opacity-60" : ""}`}>
            {/* Preview strip */}
            <div className={`bg-gradient-to-r ${banner.theme} p-5 flex items-center justify-between`}>
              <div>
                <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest">{banner.subtitle}</p>
                <h3 className="text-white font-serif text-lg font-bold">{banner.title}</h3>
              </div>
              <div className="flex items-center gap-2">
                {banner.isActive === false ? (
                  <span className="px-2 py-0.5 bg-white/20 text-white/70 text-[9px] rounded font-bold uppercase">Inactive</span>
                ) : (
                  <span className="px-2 py-0.5 bg-[#D4AF37]/30 text-[#D4AF37] text-[9px] rounded font-bold uppercase">Active</span>
                )}
              </div>
            </div>

            {/* Meta info */}
            <div className="bg-white p-4 flex flex-col gap-2">
              <p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs line-clamp-2">{banner.desc}</p>
              {banner.path && (
                <div className="flex items-center gap-1.5 text-[10px] text-primary font-mono">
                  <ExternalLink className="w-3 h-3" />
                  <span>{banner.path}</span>
                </div>
              )}
              <div className="flex items-center gap-2 pt-2">
                <button onClick={() => openEdit(banner)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded text-slate-700 text-xs font-bold uppercase tracking-wider transition-colors">
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </button>
                <button onClick={() => handleDelete(banner.id)}
                  className="flex items-center gap-1.5 px-4 py-2 bg-red-50 hover:bg-red-100 rounded text-red-600 text-xs font-bold uppercase tracking-wider transition-colors">
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Slide-over panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-lg bg-white shadow-2xl border-l border-slate-200 flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-serif text-xl text-slate-950 dark:text-white font-bold">{editing ? "Edit Banner" : "Add New Banner"}</h3>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-900 dark:text-slate-100"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                {status && (
                  <div className={`p-4 rounded border flex items-start gap-3 text-sm ${status.type === "success" ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                    {status.type === "success" ? <Check className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                    <span>{status.text}</span>
                  </div>
                )}

                {[
                  { label: "Banner Title *", val: title, set: setTitle, ph: "e.g. SUMMER BRIDAL SALE" },
                  { label: "Subtitle Badge", val: subtitle, set: setSubtitle, ph: "e.g. LIMITED TIME OFFER" },
                ].map(({ label, val, set, ph }) => (
                  <div key={label}>
                    <label className="block text-slate-700 text-sm font-bold mb-2">{label}</label>
                    <input type="text" value={val} onChange={(e) => set(e.target.value)} placeholder={ph}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary" />
                  </div>
                ))}

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Description</label>
                  <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)}
                    placeholder="Short promotional tagline for the banner..."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none" />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Image Path / URL</label>
                  <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="/hero-saree.png"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary" />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Page Path (Offer Zone URL)</label>
                  <input type="text" value={path} onChange={(e) => setPath(e.target.value)} placeholder="/offers/my-offer-name"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary font-mono" />
                  <span className="text-[10px] text-slate-400 mt-1 block">Clicking this banner will create a dedicated page at this path.</span>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Background Gradient Theme</label>
                  <div className="grid grid-cols-3 gap-2">
                    {PRESET_THEMES.map((t) => (
                      <button key={t.value} type="button" onClick={() => setTheme(t.value)}
                        className={`relative h-12 rounded-lg bg-gradient-to-br ${t.value} border-2 transition-all text-white text-[9px] font-bold ${theme === t.value ? "border-primary scale-105 shadow-md" : "border-transparent"}`}>
                        {t.label}
                        {theme === t.value && <Check className="w-3 h-3 absolute top-1 right-1" />}
                      </button>
                    ))}
                  </div>
                  <input type="text" value={theme} onChange={(e) => setTheme(e.target.value)}
                    className="mt-2 w-full bg-slate-50 border border-slate-200 rounded p-2 text-slate-950 dark:text-white text-xs outline-none focus:border-primary font-mono" />
                </div>

                <label className="flex items-center gap-3 cursor-pointer pt-2">
                  <button type="button" onClick={() => setIsActive(!isActive)} className="text-primary">
                    {isActive ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-400" />}
                  </button>
                  <span className="text-slate-700 text-sm font-bold">Banner is {isActive ? "Active" : "Inactive"}</span>
                </label>
              </form>

              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button type="button" onClick={() => setIsOpen(false)}
                  className="flex-1 px-5 py-3 border border-slate-200 text-slate-700 bg-white font-sans uppercase tracking-widest text-xs font-bold hover:bg-slate-100 transition-all rounded-sm">
                  Cancel
                </button>
                <button onClick={handleSubmit} disabled={isPending}
                  className="flex-1 px-5 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm">
                  {isPending ? "Saving..." : "Save Banner"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
