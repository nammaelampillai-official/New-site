import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import { readDb } from "@/lib/db";

export default async function HeritagePage() {
  const db = await readDb();
  const { title, titleHighlight, intro, paragraphs } = db.heritageContent;
  const stats = db.heritageStats;

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <div className="pt-44 md:pt-48 pb-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-sans tracking-[0.3em] uppercase text-xs mb-4 inline-block font-bold">Established 1964</span>
            <h1 className="font-serif text-5xl md:text-7xl text-foreground dark:text-white mb-8 leading-tight">
              {title} <br />
              <span className="italic text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200">{titleHighlight}</span>
            </h1>
            <div className="space-y-6 font-sans text-slate-900 dark:text-slate-100 dark:text-slate-100 text-lg leading-relaxed">
              <p className="font-semibold text-slate-950 dark:text-white dark:text-white">
                {intro}
              </p>
              {paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
          <div className="relative h-[600px] rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 shadow-xl">
            <Image 
              src="/hero-saree.png" 
              alt="Heritage weaving"
              fill
              className="object-cover opacity-80 dark:opacity-70"
            />
          </div>
        </div>

        <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-t border-black/10 dark:border-white/10 pt-16">
          {stats.map((stat) => (
            <div key={stat.id}>
              <h3 className="font-serif text-5xl text-primary mb-2 font-bold">{stat.value}</h3>
              <p className="font-sans text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 uppercase tracking-widest text-sm font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
