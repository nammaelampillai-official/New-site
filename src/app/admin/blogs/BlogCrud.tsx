"use client";

import { useState, useTransition } from "react";
import { saveBlog, deleteBlog } from "@/app/actions/db";
import { Plus, Edit2, Trash2, X, Check, AlertCircle, FileText, Eye, EyeOff } from "lucide-react";
import Image from "next/image";

interface Blog {
  id: number; title: string; slug: string; excerpt: string; content: string;
  image: string; author: string; tags: string[]; isPublished: boolean; createdAt: string;
}

function slugify(text: string) {
  return text.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "").slice(0, 80);
}

export default function BlogCrud({ initialBlogs }: { initialBlogs: Blog[] }) {
  const [blogs, setBlogs] = useState<Blog[]>(initialBlogs);
  const [isOpen, setIsOpen] = useState(false);
  const [editing, setEditing] = useState<Blog | null>(null);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("/hero-saree.png");
  const [author, setAuthor] = useState("Namma Elampillai Team");
  const [tags, setTags] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const openAdd = () => {
    setEditing(null);
    setTitle(""); setSlug(""); setExcerpt(""); setContent(""); setImage("/hero-saree.png");
    setAuthor("Namma Elampillai Team"); setTags(""); setIsPublished(true);
    setStatus(null); setIsOpen(true);
  };

  const openEdit = (b: Blog) => {
    setEditing(b); setTitle(b.title); setSlug(b.slug); setExcerpt(b.excerpt);
    setContent(b.content); setImage(b.image); setAuthor(b.author);
    setTags(b.tags.join(", ")); setIsPublished(b.isPublished);
    setStatus(null); setIsOpen(true);
  };

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!editing) setSlug(slugify(val));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) { setStatus({ type: "error", text: "Title is required." }); return; }
    if (!slug.trim()) { setStatus({ type: "error", text: "Slug is required." }); return; }

    startTransition(async () => {
      const res = await saveBlog({
        id: editing?.id,
        title, slug, excerpt, content, image: image || "/hero-saree.png", author,
        tags: tags.split(",").map(t => t.trim()).filter(Boolean),
        isPublished,
      });
      if (res.success) {
        setStatus({ type: "success", text: res.message || "Saved!" });
        setTimeout(() => { setIsOpen(false); window.location.reload(); }, 700);
      } else {
        setStatus({ type: "error", text: res.error || "Failed." });
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this blog post? This cannot be undone.")) return;
    const res = await deleteBlog(id);
    if (res.success) setBlogs(prev => prev.filter(b => b.id !== id));
    else alert(res.error || "Failed to delete.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <span className="text-slate-900 dark:text-slate-100 text-sm">{blogs.length} blog post{blogs.length !== 1 ? "s" : ""} · {blogs.filter(b => b.isPublished).length} published</span>
        <button onClick={openAdd} className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm">
          <Plus className="w-4 h-4" /> New Blog Post
        </button>
      </div>

      {blogs.length === 0 ? (
        <div className="bg-white rounded-xl border border-dashed border-slate-300 p-16 text-center text-slate-400">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p className="text-sm">No blog posts yet. Click &quot;New Blog Post&quot; to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {blogs.map(blog => (
            <div key={blog.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex items-stretch group">
              <div className="relative w-24 shrink-0 bg-slate-100">
                <Image src={blog.image || "/hero-saree.png"} alt={blog.title} fill className="object-cover" />
              </div>
              <div className="flex-1 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {blog.isPublished
                      ? <span className="flex items-center gap-1 text-[9px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-bold uppercase"><Eye className="w-2.5 h-2.5" /> Published</span>
                      : <span className="flex items-center gap-1 text-[9px] bg-slate-100 text-slate-950 dark:text-white dark:text-slate-200 border border-slate-200 px-2 py-0.5 rounded-full font-bold uppercase"><EyeOff className="w-2.5 h-2.5" /> Draft</span>}
                    {blog.tags.slice(0, 2).map(t => <span key={t} className="text-[9px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">{t}</span>)}
                  </div>
                  <h4 className="font-serif font-bold text-slate-950 dark:text-white line-clamp-1">{blog.title}</h4>
                  <p className="text-slate-400 text-xs mt-0.5 line-clamp-1">{blog.excerpt}</p>
                  <p className="text-slate-300 text-[10px] mt-1 font-mono">/blogs/{blog.slug}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => openEdit(blog)} className="p-2 hover:bg-slate-100 rounded text-slate-400 hover:text-primary transition-colors" title="Edit"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => handleDelete(blog.id)} className="p-2 hover:bg-red-50 rounded text-slate-400 hover:text-red-600 transition-colors" title="Delete"><Trash2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Slide-over panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setIsOpen(false)} />
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-lg bg-white shadow-2xl border-l border-slate-200 flex flex-col">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-serif text-xl text-slate-950 dark:text-white font-bold">{editing ? "Edit Blog Post" : "New Blog Post"}</h3>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-100 rounded text-slate-400"><X className="w-5 h-5" /></button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5">
                {status && (
                  <div className={`p-4 rounded border flex items-start gap-3 text-sm ${status.type === "success" ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-red-50 text-red-800 border-red-200"}`}>
                    {status.type === "success" ? <Check className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                    <span>{status.text}</span>
                  </div>
                )}

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Post Title *</label>
                  <input type="text" value={title} onChange={e => handleTitleChange(e.target.value)} required placeholder="e.g. The Art of Kanchipuram Silk Weaving"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary" />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">URL Slug *</label>
                  <input type="text" value={slug} onChange={e => setSlug(e.target.value)} required placeholder="art-of-kanchipuram-silk-weaving"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-700 text-sm outline-none focus:border-primary font-mono" />
                  <span className="text-slate-400 text-[10px] mt-1 block">/blogs/{slug || "your-slug"}</span>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Short Excerpt</label>
                  <textarea rows={2} value={excerpt} onChange={e => setExcerpt(e.target.value)} placeholder="Brief description shown on blog cards..."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none" />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Full Content</label>
                  <textarea rows={8} value={content} onChange={e => setContent(e.target.value)} placeholder="Write the full blog article here. Use double line breaks (Enter twice) to separate paragraphs."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-y font-sans leading-relaxed" />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Cover Image Path</label>
                  <input type="text" value={image} onChange={e => setImage(e.target.value)} placeholder="/hero-saree.png"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary" />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Author</label>
                    <input type="text" value={author} onChange={e => setAuthor(e.target.value)} placeholder="Author name"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Tags (comma-separated)</label>
                    <input type="text" value={tags} onChange={e => setTags(e.target.value)} placeholder="Silk, Heritage, Bridal"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary" />
                  </div>
                </div>

                <label className="flex items-center gap-3 cursor-pointer pt-1">
                  <input type="checkbox" checked={isPublished} onChange={e => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded accent-primary" />
                  <span className="text-slate-700 text-sm font-bold">Publish immediately (visible on website)</span>
                </label>
              </form>

              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button type="button" onClick={() => setIsOpen(false)} className="flex-1 px-5 py-3 border border-slate-200 text-slate-700 bg-white font-sans uppercase tracking-widest text-xs font-bold hover:bg-slate-100 transition-all rounded-sm">Cancel</button>
                <button onClick={handleSubmit} disabled={isPending} className="flex-1 px-5 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm">
                  {isPending ? "Saving..." : "Save Post"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
