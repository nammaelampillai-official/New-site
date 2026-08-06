import Link from "next/link";
import Image from "next/image";
import { Calendar, Tag, ArrowRight } from "lucide-react";

interface Blog {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  tags: string[];
  isPublished: boolean;
  createdAt: string;
}

interface BlogsSectionProps {
  blogs: Blog[];
  limit?: number;
}

export default function BlogsSection({ blogs, limit = 3 }: BlogsSectionProps) {
  const published = blogs.filter((b) => b.isPublished).slice(0, limit);

  if (published.length === 0) return null;

  return (
    <section className="py-20 bg-silk/10 dark:bg-black/90 border-t border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase font-bold block mb-2">Stories & Insights</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white font-semibold">From Our Journal</h2>
            <div className="w-16 h-0.5 bg-primary mt-3"></div>
          </div>
          <Link href="/blogs"
            className="flex items-center gap-2 text-primary font-sans text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
            All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Blog Grid */}
        <div className={`grid gap-8 ${published.length === 1 ? "grid-cols-1 max-w-xl" : published.length === 2 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"}`}>
          {published.map((blog, idx) => (
            <Link key={blog.id} href={`/blogs/${blog.slug}`}
              className={`group bg-white dark:bg-neutral-900 rounded-2xl overflow-hidden border border-black/5 dark:border-white/10 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col ${idx === 0 && published.length >= 3 ? "md:col-span-1 lg:col-span-1" : ""}`}
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-neutral-800">
                <Image src={blog.image || "/hero-saree.png"} alt={blog.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                {blog.tags[0] && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-primary text-black text-[10px] font-bold uppercase tracking-widest rounded-full shadow">
                    {blog.tags[0]}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-[10px] text-neutral-400 dark:text-slate-950 dark:text-white dark:text-slate-200 font-sans mb-3">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(blog.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
                  <span>·</span>
                  <span>{blog.author}</span>
                </div>

                <h3 className="font-serif text-xl text-foreground dark:text-white font-bold leading-tight mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 text-sm font-sans leading-relaxed line-clamp-3 flex-1">
                  {blog.excerpt}
                </p>

                {blog.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {blog.tags.slice(0, 3).map((tag) => (
                      <span key={tag} className="flex items-center gap-1 px-2 py-0.5 bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-widest rounded-full">
                        <Tag className="w-2.5 h-2.5" />{tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-5 flex items-center gap-1.5 text-primary text-xs font-bold font-sans uppercase tracking-widest group-hover:gap-3 transition-all">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
