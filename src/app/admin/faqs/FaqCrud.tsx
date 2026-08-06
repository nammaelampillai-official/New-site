"use client";

import { useState, useTransition } from "react";
import { saveFaq, deleteFaq } from "@/app/actions/db";
import { Plus, Search, Edit2, Trash2, X, Check, AlertCircle } from "lucide-react";

interface Faq {
  id: number;
  q: string;
  a: string;
}

interface FaqCrudProps {
  initialFaqs: Faq[];
}

export default function FaqCrud({ initialFaqs }: FaqCrudProps) {
  const [faqs, setFaqs] = useState<Faq[]>(initialFaqs);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<Faq | null>(null);

  // Form State
  const [q, setQ] = useState("");
  const [a, setA] = useState("");

  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const openAddForm = () => {
    setEditingFaq(null);
    setQ("");
    setA("");
    setStatusMessage(null);
    setIsOpen(true);
  };

  const openEditForm = (faq: Faq) => {
    setEditingFaq(faq);
    setQ(faq.q);
    setA(faq.a);
    setStatusMessage(null);
    setIsOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!q.trim() || !a.trim()) {
      setStatusMessage({ type: "error", text: "Both Question and Answer are required." });
      return;
    }

    startTransition(async () => {
      const payload = {
        id: editingFaq?.id,
        q,
        a,
      };

      const res = await saveFaq(payload);

      if (res.success) {
        setStatusMessage({ type: "success", text: res.message || "FAQ saved successfully!" });
        
        // Update local state dynamically
        if (editingFaq) {
          setFaqs((prev) =>
            prev.map((f) => (f.id === editingFaq.id ? { ...f, ...payload, id: f.id } : f))
          );
        } else {
          // Re-load to capture new dynamic ID
          window.location.reload();
        }

        setTimeout(() => setIsOpen(false), 800);
      } else {
        setStatusMessage({ type: "error", text: res.error || "Failed to save FAQ." });
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this FAQ? This will remove it from the FAQ page immediately.")) return;

    const res = await deleteFaq(id);
    if (res.success) {
      setFaqs((prev) => prev.filter((f) => f.id !== id));
    } else {
      alert(res.error || "Failed to delete FAQ.");
    }
  };

  const filteredFaqs = faqs.filter(
    (f) =>
      f.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Search and Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions or answers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 pl-10 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
          />
        </div>
        <button
          onClick={openAddForm}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
        >
          <Plus className="w-4 h-4" /> Add FAQ Question
        </button>
      </div>

      {/* FAQs Table Grid */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-xs border-b border-slate-200">
                <th className="p-4 pl-6 w-1/3">Question</th>
                <th className="p-4">Detailed Answer</th>
                <th className="p-4 text-center w-24">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFaqs.length === 0 ? (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-slate-400 text-sm">
                    No FAQs found matching your query.
                  </td>
                </tr>
              ) : (
                filteredFaqs.map((faq) => (
                  <tr key={faq.id} className="hover:bg-slate-50/50 transition-colors text-slate-700">
                    <td className="p-4 pl-6 font-serif font-bold text-slate-950 dark:text-white align-top">
                      {faq.q}
                    </td>
                    
                    <td className="p-4 text-slate-950 dark:text-white dark:text-slate-200 text-sm leading-relaxed align-top">
                      {faq.a}
                    </td>

                    <td className="p-4 align-top">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEditForm(faq)}
                          className="p-2 hover:bg-slate-100 hover:text-slate-900 rounded text-slate-400 transition-colors"
                          title="Edit FAQ"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(faq.id)}
                          className="p-2 hover:bg-red-50 hover:text-red-600 rounded text-slate-400 transition-colors"
                          title="Delete FAQ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Form Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between">
              
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-serif text-xl text-slate-950 dark:text-white font-bold">
                  {editingFaq ? "Edit FAQ Details" : "Add FAQ Question"}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-900 dark:text-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {statusMessage && (
                  <div
                    className={`p-4 rounded border flex items-start gap-3 text-sm ${
                      statusMessage.type === "success"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-red-50 text-red-800 border-red-200"
                    }`}
                  >
                    {statusMessage.type === "success" ? (
                      <Check className="w-5 h-5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Help Question</label>
                  <input
                    type="text"
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="e.g. Do you offer international shipping?"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Detailed Answer</label>
                  <textarea
                    rows={8}
                    value={a}
                    onChange={(e) => setA(e.target.value)}
                    placeholder="Explain the process, timelines, certification guarantees, and instructions clearly."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none"
                    required
                  />
                </div>

              </form>

              {/* Footer Actions */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-5 py-3 border border-slate-200 text-slate-700 bg-white font-sans uppercase tracking-widest text-xs font-bold hover:bg-slate-100 transition-all rounded-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFormSubmit}
                  disabled={isPending}
                  className="flex-1 px-5 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
                >
                  {isPending ? "Saving..." : "Save FAQ"}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
