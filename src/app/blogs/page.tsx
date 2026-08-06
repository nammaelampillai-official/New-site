import { readDb } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Calendar, Tag, ArrowLeft, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function BlogsListPage() {
  const db = await readDb();
  const blogs = (db.blogs || []).filter((b) => b.isPublished).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  const allTags = [...new Set(blogs.flatMap((b) => b.tags))];

  return (
    <main className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />

      {/* Hero */}
      <section className="pt-44 md:pt-52 pb-16 bg-gradient-to-b from-[#4A0E1B]/10 to-background relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase font-bold block mb-3">Stories & Heritage</span>
          <h1 className="font-serif text-5xl md:text-6xl text-foreground dark:text-white font-semibold mb-4">Our Journal</h1>
          <div className="w-16 h-0.5 bg-primary mx-auto mb-5"></div>
          <p className="text-slate-900 dark:text-slate-100 dark:text-slate-200 max-w-xl mx-auto font-sans text-sm md:text-base">
            Stories of silk, heritage, craft, and the artisans behind every masterpiece.
          </p>
        </div>
      </section>

      {/* Tag filters */}
      {allTags.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 pb-6 flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <span key={tag} className="flex items-center gap-1 px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full cursor-pointer hover:bg-primary/20 transition-colors">
              <Tag className="w-2.5 h-2.5" />{tag}
            </span>
          ))}
        </div>
      )}

      {/* Blog Grid */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        {blogs.length === 0 ? (
          <div className="text-center py-24 text-neutral-400">
            <p className="font-serif text-2xl">No articles published yet.</p>
            <p className="text-sm mt-2">Check back soon for stories from our weavers.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link key={blog.id} href={`/blogs/${blog.slug}`}
                className="group bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col"
              >
                <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-neutral-800">
                  <Image src={blog.image || "/hero-saree.png"} alt={blog.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  {blog.tags[0] && (
                    <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-black text-[10px] font-bold uppercase tracking-widest rounded-full">
                      {blog.tags[0]}
                    </span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[10px] text-neutral-400 mb-3">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(blog.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span>
                    <span>· {blog.author}</span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-foreground dark:text-white mb-3 group-hover:text-primary transition-colors line-clamp-2">{blog.title}</h2>
                  <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm leading-relaxed line-clamp-3 flex-1">{blog.excerpt}</p>
                  <div className="mt-5 flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-widest group-hover:gap-3 transition-all">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
