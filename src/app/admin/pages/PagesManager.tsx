"use client";

import { useState, useTransition } from "react";
import { savePage, deletePage } from "@/app/actions/db";
import { Plus, Pencil, Trash2, X, Check, Eye, HelpCircle } from "lucide-react";
import Link from "next/link";

interface CustomPage {
  id: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  heroImage: string;
  isPublished: boolean;
  showInNav: boolean;
  metaTitle: string;
  metaDesc: string;
  createdAt: string;
}

export default function PagesManager({ initialPages }: { initialPages: CustomPage[] }) {
  const [pages, setPages] = useState<CustomPage[]>(initialPages);
  const [editing, setEditing] = useState<CustomPage | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    content: "",
    excerpt: "",
    heroImage: "/hero-saree.png",
    isPublished: true,
    showInNav: true,
    metaTitle: "",
    metaDesc: "",
  });
  const [isPending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");

  const handleTitleChange = (val: string) => {
    const slug = val
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: prev.slug ? prev.slug : slug, // Only auto-set if slug is not edited yet
      metaTitle: prev.metaTitle ? prev.metaTitle : `${val} | Namma Elampillai`,
    }));
  };

  const openNew = () => {
    setEditing(null);
    setForm({
      title: "",
      slug: "",
      content: "",
      excerpt: "",
      heroImage: "/hero-saree.png",
      isPublished: true,
      showInNav: true,
      metaTitle: "",
      metaDesc: "",
    });
    setShowForm(true);
  };

  const openEdit = (p: CustomPage) => {
    setEditing(p);
    setForm({
      title: p.title,
      slug: p.slug,
      content: p.content,
      excerpt: p.excerpt,
      heroImage: p.heroImage,
      isPublished: p.isPublished,
      showInNav: p.showInNav,
      metaTitle: p.metaTitle,
      metaDesc: p.metaDesc,
    });
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.title || !form.slug || !form.content) {
      alert("Title, Slug and Content are required.");
      return;
    }
    startTransition(async () => {
      const payload = editing ? { id: editing.id, ...form } : { ...form };
      const res = await savePage(payload);
      if (res.success) {
        setMsg(res.message || "Page saved!");
        setShowForm(false);
        // Refresh pages state
        if (editing) {
          setPages((prev) =>
            prev.map((p) => (p.id === editing.id ? { ...p, ...form } : p))
          );
        } else {
          setPages((prev) => [
            ...prev,
            { id: Date.now(), createdAt: new Date().toISOString(), ...form },
          ]);
        }
      } else {
        alert(res.error || "Failed to save page");
      }
      setTimeout(() => setMsg(""), 3000);
    });
  };

  const handleDelete = (id: number) => {
    if (!confirm("Are you sure you want to delete this custom page?")) return;
    startTransition(async () => {
      const res = await deletePage(id);
      if (res.success) {
        setPages((prev) => prev.filter((p) => p.id !== id));
        setMsg("Page deleted successfully.");
      } else {
        alert(res.error || "Failed to delete page");
      }
      setTimeout(() => setMsg(""), 3000);
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Custom Pages CMS</h1>
          <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
            Create and publish custom information pages (e.g. Terms, Privacy, Custom Events) to the storefront.
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-5 py-2.5 bg-primary text-black font-bold text-xs uppercase tracking-widest rounded-sm shadow hover:bg-primary-dark transition-all"
        >
          <Plus className="w-4 h-4" /> Create Custom Page
        </button>
      </div>

      {msg && (
        <div className="flex items-center gap-2 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded text-sm animate-fade-in">
          <Check className="w-4 h-4" /> {msg}
        </div>
      )}

      {/* Pages List Grid/Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 text-[10px] font-bold uppercase tracking-wider">
              <th className="p-4 pl-6">Page Title</th>
              <th className="p-4">Slug / Route</th>
              <th className="p-4">Navigation Menu</th>
              <th className="p-4">Visibility</th>
              <th className="p-4">Created Date</th>
              <th className="p-4 pr-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700 text-sm">
            {pages.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-12 text-center text-slate-400 italic">
                  No custom pages created yet. Click "Create Custom Page" to add your first page.
                </td>
              </tr>
            ) : (
              pages.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 pl-6 font-semibold text-slate-950 dark:text-white">{p.title}</td>
                  <td className="p-4 font-mono text-xs text-slate-950 dark:text-white dark:text-slate-200">/{p.slug}</td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        p.showInNav
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-slate-100 text-slate-400 border border-slate-200"
                      }`}
                    >
                      {p.showInNav ? "In Navbar" : "Hidden"}
                    </span>
                  </td>
                  <td className="p-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        p.isPublished
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-orange-50 text-orange-700"
                      }`}
                    >
                      {p.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-slate-400">
                    {new Date(p.createdAt || Date.now()).toLocaleDateString("en-IN")}
                  </td>
                  <td className="p-4 pr-6 text-right space-x-2">
                    <Link
                      href={`/${p.slug}`}
                      target="_blank"
                      className="inline-flex items-center justify-center p-1.5 bg-slate-100 text-slate-900 dark:text-slate-100 rounded hover:bg-slate-200 hover:text-slate-950 dark:text-white transition-all"
                      title="View Page"
                    >
                      <Eye className="w-4 h-4" />
                    </Link>
                    <button
                      onClick={() => openEdit(p)}
                      className="p-1.5 bg-blue-50 text-blue-600 rounded hover:bg-blue-100 transition-all"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="p-1.5 bg-red-50 text-red-600 rounded hover:bg-red-100 transition-all"
                      title="Delete"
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

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl p-6 space-y-4 my-8 relative max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-serif text-xl font-bold text-slate-950 dark:text-white">
                {editing ? "Edit Custom Page" : "Create Custom Page"}
              </h3>
              <button onClick={() => setShowForm(false)}>
                <X className="w-5 h-5 text-slate-400 hover:text-slate-900 dark:text-slate-100" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Left Column - Meta */}
              <div className="space-y-4">
                <div>
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Page Title
                  </label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => handleTitleChange(e.target.value)}
                    placeholder="e.g. Terms of Service"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-850 text-sm outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Slug Route (URL path)
                  </label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        slug: e.target.value
                          .toLowerCase()
                          .replace(/\s+/g, "-")
                          .replace(/[^a-z0-9-]/g, ""),
                      }))
                    }
                    placeholder="e.g. terms-of-service"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-850 text-sm font-mono outline-none focus:border-primary"
                    required
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Your page will live at: <strong className="text-slate-950 dark:text-white dark:text-slate-200">nammaelampillai.com/{form.slug || "your-slug"}</strong>
                  </span>
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Short Excerpt / Description
                  </label>
                  <textarea
                    value={form.excerpt}
                    onChange={(e) => setForm((prev) => ({ ...prev, excerpt: e.target.value }))}
                    placeholder="Brief description summarizing this page for listings or previews..."
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-850 text-sm outline-none focus:border-primary resize-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Hero Header Background Image URL
                  </label>
                  <input
                    type="text"
                    value={form.heroImage}
                    onChange={(e) => setForm((prev) => ({ ...prev, heroImage: e.target.value }))}
                    placeholder="/hero-saree.png"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-850 text-sm outline-none focus:border-primary"
                  />
                </div>

                {/* Toggles */}
                <div className="flex gap-6 pt-2">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) => setForm((prev) => ({ ...prev, isPublished: e.target.checked }))}
                      className="w-4 h-4 text-primary focus:ring-primary border-slate-350 rounded"
                    />
                    <div>
                      <span className="text-slate-950 dark:text-white text-xs font-bold uppercase tracking-wider block">
                        Publish Immediately
                      </span>
                      <span className="text-[10px] text-slate-400">Make it visible on the website right away</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.showInNav}
                      onChange={(e) => setForm((prev) => ({ ...prev, showInNav: e.target.checked }))}
                      className="w-4 h-4 text-primary focus:ring-primary border-slate-350 rounded"
                    />
                    <div>
                      <span className="text-slate-950 dark:text-white text-xs font-bold uppercase tracking-wider block">
                        Display in Navbar
                      </span>
                      <span className="text-[10px] text-slate-400">Add link dynamically to top navigation bar</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Right Column - SEO & Tips */}
              <div className="space-y-4 border-l border-slate-100 pl-0 md:pl-4">
                <div className="p-3 bg-amber-50/75 border border-amber-200 rounded-lg text-xs text-amber-800 space-y-1.5">
                  <div className="font-bold flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" /> Styling Custom Pages Content
                  </div>
                  <p>
                    You can use standard HTML markup inside the content field to add structure, headings, bold tags, paragraphs or tables:
                  </p>
                  <ul className="list-disc pl-4 space-y-0.5 font-mono text-[10px]">
                    <li>&lt;h2 class="text-xl font-bold mt-4"&gt;Section Title&lt;/h2&gt;</li>
                    <li>&lt;p class="my-2 leading-relaxed"&gt;Paragraph body text...&lt;/p&gt;</li>
                    <li>&lt;strong&gt;Bold Text&lt;/strong&gt;</li>
                    <li>&lt;ul class="list-disc pl-5 my-2"&gt; &lt;li&gt;List Item&lt;/li&gt; &lt;/ul&gt;</li>
                  </ul>
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Meta Search Title (SEO)
                  </label>
                  <input
                    type="text"
                    value={form.metaTitle}
                    onChange={(e) => setForm((prev) => ({ ...prev, metaTitle: e.target.value }))}
                    placeholder="Page Title - Namma Elampillai"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-850 text-sm outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                    Meta Description (SEO)
                  </label>
                  <textarea
                    value={form.metaDesc}
                    onChange={(e) => setForm((prev) => ({ ...prev, metaDesc: e.target.value }))}
                    placeholder="Search engine meta description..."
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 text-slate-850 text-sm outline-none focus:border-primary resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Content Textarea (Full Width) */}
            <div className="pt-2">
              <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1.5">
                Page Content (HTML/Rich-Text Supported)
              </label>
              <textarea
                value={form.content}
                onChange={(e) => setForm((prev) => ({ ...prev, content: e.target.value }))}
                placeholder="Write your custom page markup here..."
                rows={12}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-850 text-sm font-mono outline-none focus:border-primary"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-5 py-2.5 border border-slate-200 rounded-sm text-slate-950 dark:text-white dark:text-slate-200 font-bold text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={isPending}
                className="px-6 py-2.5 bg-primary text-black font-bold text-xs uppercase tracking-widest rounded-sm shadow hover:bg-primary-dark transition-all disabled:opacity-50"
              >
                {isPending ? "Saving..." : "Save Page Settings"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
