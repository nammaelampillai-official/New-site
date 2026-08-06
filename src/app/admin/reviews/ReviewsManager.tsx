"use client";

import { useState, useTransition } from "react";
import { saveReview, deleteReview } from "@/app/actions/db";
import { Star, Plus, Pencil, Trash2, X, Check } from "lucide-react";

interface Review {
  id: number;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export default function ReviewsManager({ initialReviews }: { initialReviews: Review[] }) {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [editing, setEditing] = useState<Review | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", location: "", text: "", rating: 5 });
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");

  const openNew = () => {
    setEditing(null);
    setForm({ name: "", location: "", text: "", rating: 5 });
    setShowForm(true);
  };

  const openEdit = (r: Review) => {
    setEditing(r);
    setForm({ name: r.name, location: r.location, text: r.text, rating: r.rating });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name || !form.text) return;
    startTransition(async () => {
      const payload = editing
        ? { id: editing.id, ...form }
        : { ...form };
      const res = await saveReview(payload);
      if (res.success) {
        setMsg(res.message || "Saved!");
        setShowForm(false);
        // Optimistic update
        if (editing) {
          setReviews((prev) => prev.map((r) => (r.id === editing.id ? { ...r, ...form } : r)));
        } else {
          setReviews((prev) => [...prev, { id: Date.now(), ...form }]);
        }
      } else {
        setMsg(res.error || "Error saving");
      }
      setTimeout(() => setMsg(""), 3000);
    });
  };

  const handleDelete = (id: number) => {
    if (!confirm("Delete this review?")) return;
    startTransition(async () => {
      const res = await deleteReview(id);
      if (res.success) {
        setReviews((prev) => prev.filter((r) => r.id !== id));
        setMsg("Review deleted");
      } else {
        setMsg(res.error || "Error deleting");
      }
      setTimeout(() => setMsg(""), 3000);
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Customer Reviews</h1>
          <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">Manage testimonials displayed in the "Words of Grace" section.</p>
        </div>
        <button onClick={openNew} className="flex items-center gap-2 px-5 py-2.5 bg-primary text-black font-bold text-xs uppercase tracking-widest rounded-sm shadow hover:bg-primary-dark transition-all">
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      {msg && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-sm">
          <Check className="w-4 h-4" /> {msg}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-slate-950 dark:text-white">{editing ? "Edit Review" : "New Review"}</h3>
              <button onClick={() => setShowForm(false)}><X className="w-5 h-5 text-slate-400 hover:text-slate-900 dark:text-slate-100" /></button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1">Customer Name *</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-sm text-slate-950 dark:text-white outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1">Location</label>
                <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Chennai"
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-sm text-slate-950 dark:text-white outline-none focus:border-primary" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button key={s} type="button" onClick={() => setForm({ ...form, rating: s })}>
                    <Star className={`w-6 h-6 ${s <= form.rating ? "fill-primary text-primary" : "text-slate-300"}`} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1">Review Text *</label>
              <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })}
                rows={4} placeholder="Customer's testimonial..."
                className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-sm text-slate-950 dark:text-white outline-none focus:border-primary resize-none" />
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={handleSave} disabled={isPending}
                className="flex-1 py-3 bg-primary text-black font-bold text-xs uppercase tracking-widest rounded shadow hover:bg-primary-dark transition-all disabled:opacity-60">
                {isPending ? "Saving..." : "Save Review"}
              </button>
              <button onClick={() => setShowForm(false)}
                className="px-5 py-3 border border-slate-200 text-slate-900 dark:text-slate-100 text-xs font-bold uppercase tracking-widest rounded hover:bg-slate-50 transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reviews Grid */}
      {reviews.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
          <Star className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">No reviews yet. Add your first customer testimonial.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-all group">
              <div className="flex gap-1 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-primary text-primary" />
                ))}
                {[...Array(5 - review.rating)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 text-slate-200" />
                ))}
              </div>
              <p className="text-slate-900 dark:text-slate-100 text-sm italic leading-relaxed mb-4 line-clamp-3">"{review.text}"</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-serif text-slate-950 dark:text-white font-semibold">{review.name}</p>
                  <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{review.location}</p>
                </div>
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button onClick={() => openEdit(review)} className="p-2 rounded hover:bg-slate-100 text-slate-950 dark:text-white dark:text-slate-200 hover:text-slate-950 dark:text-white transition-colors">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(review.id)} className="p-2 rounded hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
