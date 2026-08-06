"use client";

import { useState, useTransition } from "react";
import { saveGalleryItem, deleteGalleryItem } from "@/app/actions/db";
import { Plus, Edit2, Trash2, X, Check, AlertCircle, Images } from "lucide-react";
import Image from "next/image";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
  gridSpan: string;
}

const GRID_SPAN_OPTIONS = [
  { label: "Normal (1 col, 240px)", value: "h-[240px]" },
  { label: "Wide (2 col, 240px)", value: "md:col-span-2 h-[240px]" },
  { label: "Tall (1 col, 400px)", value: "h-[400px]" },
  { label: "Feature (2 col + 2 row, 500px)", value: "md:col-span-2 md:row-span-2 h-[500px]" },
];

export default function GalleryCrud({ initialItems }: { initialItems: GalleryItem[] }) {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Form fields
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("/hero-saree.png");
  const [desc, setDesc] = useState("");
  const [gridSpan, setGridSpan] = useState("h-[240px]");

  const [isPending, startTransition] = useTransition();

  const openAdd = () => {
    setEditing(null);
    setTitle(""); setCategory(""); setImage("/hero-saree.png"); setDesc(""); setGridSpan("h-[240px]");
    setStatus(null);
    setIsOpen(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setTitle(item.title); setCategory(item.category); setImage(item.image);
    setDesc(item.desc); setGridSpan(item.gridSpan);
    setStatus(null);
    setIsOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setStatus({ type: "error", text: "Title is required." }); return; }
    if (!category.trim()) { setStatus({ type: "error", text: "Category is required." }); return; }

    startTransition(async () => {
      const res = await saveGalleryItem({
        id: editing?.id,
        title, category, image: image || "/hero-saree.png", desc, gridSpan,
      });

      if (res.success) {
        setStatus({ type: "success", text: res.message || "Saved!" });
        setTimeout(() => { setIsOpen(false); window.location.reload(); }, 700);
      } else {
        setStatus({ type: "error", text: res.error || "Failed to save." });
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this gallery item? This cannot be undone.")) return;
    const res = await deleteGalleryItem(id);
    if (res.success) {
      setItems((prev) => prev.filter((g) => g.id !== id));
    } else {
      alert(res.error || "Failed to delete.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <Images className="w-5 h-5 text-primary" />
          <span className="text-slate-900 dark:text-slate-100 text-sm font-medium">{items.length} gallery item{items.length !== 1 ? "s" : ""}</span>
        </div>
        <button
          onClick={openAdd}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
        >
          <Plus className="w-4 h-4" /> Add Gallery Image
        </button>
      </div>

      {/* Gallery Grid Preview */}
      {items.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-16 text-center text-slate-400">
          <Images className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-sm">No gallery items yet. Click &quot;Add Gallery Image&quot; to get started.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item) => (
            <div key={item.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden group">
              <div className="relative h-48 bg-slate-100">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                  <button
                    onClick={() => openEdit(item)}
                    className="p-2.5 bg-white rounded-full text-slate-700 hover:text-primary shadow transition-transform hover:scale-110"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2.5 bg-white rounded-full text-slate-700 hover:text-red-600 shadow transition-transform hover:scale-110"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">{item.category}</span>
                <h4 className="font-serif text-slate-950 dark:text-white font-bold text-sm line-clamp-1">{item.title}</h4>
                <p className="text-slate-400 text-[11px] line-clamp-2 leading-relaxed">{item.desc}</p>
                <span className="text-[9px] text-slate-300 font-mono block pt-1">{item.gridSpan}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide-over Form */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col">
              {/* Panel header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-serif text-xl text-slate-950 dark:text-white font-bold">
                  {editing ? "Edit Gallery Item" : "Add Gallery Image"}
                </h3>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-900 dark:text-slate-100">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                {status && (
                  <div className={`p-4 rounded border flex items-start gap-3 text-sm ${status.type === "success" ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                    {status.type === "success" ? <Check className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                    <span>{status.text}</span>
                  </div>
                )}

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Image Title *</label>
                  <input
                    type="text" value={title} onChange={(e) => setTitle(e.target.value)} required
                    placeholder="e.g. Pure Gold Zari Closeup"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Category *</label>
                  <input
                    type="text" value={category} onChange={(e) => setCategory(e.target.value)} required
                    placeholder="e.g. Material Craft, Heritage Process, Drape Artistry"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  />
                  <span className="text-slate-400 text-[10px] mt-1 block">This becomes a filter tab in the gallery slideshow.</span>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Image URL / Path</label>
                  <input
                    type="text" value={image} onChange={(e) => setImage(e.target.value)}
                    placeholder="e.g. /hero-saree.png or https://..."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  />
                  {image && (
                    <div className="mt-2 relative h-24 w-full rounded overflow-hidden border border-slate-200">
                      <Image src={image} alt="preview" fill className="object-cover" onError={() => {}} />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Description</label>
                  <textarea
                    rows={3} value={desc} onChange={(e) => setDesc(e.target.value)}
                    placeholder="Describe the craftsmanship, materials, or story behind this image."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Grid Layout Size</label>
                  <select
                    value={gridSpan} onChange={(e) => setGridSpan(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  >
                    {GRID_SPAN_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <span className="text-slate-400 text-[10px] mt-1 block">Controls how large the image appears in the gallery grid.</span>
                </div>
              </form>

              {/* Footer */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button
                  type="button" onClick={() => setIsOpen(false)}
                  className="flex-1 px-5 py-3 border border-slate-200 text-slate-700 bg-white font-sans uppercase tracking-widest text-xs font-bold hover:bg-slate-100 transition-all rounded-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit} disabled={isPending}
                  className="flex-1 px-5 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
                >
                  {isPending ? "Saving..." : "Save Image"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
