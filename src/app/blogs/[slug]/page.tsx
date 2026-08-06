import { readDb } from "@/lib/db";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, ArrowLeft, Tag } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await readDb();
  const blog = (db.blogs || []).find((b) => b.slug === slug && b.isPublished);
  if (!blog) notFound();

  const related = (db.blogs || [])
    .filter((b) => b.id !== blog.id && b.isPublished && b.tags.some((t) => blog.tags.includes(t)))
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[50vh] md:h-[60vh] bg-black mt-20 md:mt-24">
        <Image src={blog.image || "/hero-saree.png"} alt={blog.title} fill className="object-cover opacity-70" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 max-w-4xl mx-auto">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {blog.tags.map((tag) => (
              <span key={tag} className="flex items-center gap-1 px-2.5 py-1 bg-primary text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                <Tag className="w-2.5 h-2.5" />{tag}
              </span>
            ))}
          </div>
          <h1 className="font-serif text-3xl md:text-5xl text-white font-bold leading-tight mb-4">{blog.title}</h1>
          <div className="flex items-center gap-3 text-white/60 text-xs font-sans">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(blog.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
            <span>·</span>
            <span>By {blog.author}</span>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/blogs" className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-widest mb-8 hover:gap-3 transition-all">
          <ArrowLeft className="w-4 h-4" /> Back to Journal
        </Link>

        <p className="font-serif text-lg text-neutral-700 dark:text-slate-100 leading-relaxed mb-8 font-medium italic border-l-4 border-primary pl-5">
          {blog.excerpt}
        </p>

        <div className="prose prose-lg dark:prose-invert max-w-none font-sans leading-relaxed text-neutral-700 dark:text-slate-100 space-y-4">
          {blog.content.split("\n\n").map((para, idx) => (
            <p key={idx} className="text-base leading-[1.8] text-slate-900 dark:text-slate-100 dark:text-slate-200">{para}</p>
          ))}
        </div>

        {/* Tags footer */}
        {blog.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-black/10 dark:border-white/10 flex flex-wrap gap-2">
            <span className="text-xs text-neutral-400 font-bold uppercase tracking-widest mr-2 self-center">Tags:</span>
            {blog.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-primary/20">
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="pb-24 max-w-7xl mx-auto px-6">
          <h3 className="font-serif text-2xl text-foreground dark:text-white font-semibold mb-8">Related Articles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link key={r.id} href={`/blogs/${r.slug}`}
                className="group bg-white dark:bg-neutral-900 rounded-xl overflow-hidden border border-black/5 dark:border-white/10 shadow-sm hover:shadow-lg transition-all">
                <div className="relative h-40 overflow-hidden bg-slate-100">
                  <Image src={r.image || "/hero-saree.png"} alt={r.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h4 className="font-serif text-lg font-bold text-foreground dark:text-white group-hover:text-primary transition-colors line-clamp-2">{r.title}</h4>
                  <p className="text-neutral-400 text-xs mt-1">{new Date(r.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
