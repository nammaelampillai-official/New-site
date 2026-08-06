import Image from "next/image";
import { readDb } from "@/lib/db";
 
export default async function AboutHistory() {
  const db = await readDb();
  const { title, titleHighlight, intro, paragraphs } = db.heritageContent;
  const stats = db.heritageStats;

  return (
    <section className="py-32 bg-background relative border-b border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <div className="w-full h-[700px] relative z-10 overflow-hidden rounded-md border border-black/10 dark:border-white/10 shadow-lg image-hover-zoom hover-glow bg-neutral-100 dark:bg-neutral-900 group">
            <Image 
              src="/heritage-weaving.png" 
              alt="Historical Weaving Heritage" 
              fill
              className="object-cover opacity-95 dark:opacity-85 transition-opacity"
            />
            {/* Sleek luxury gradient overlay for clean card caption contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-15"></div>
            
            <div className="absolute bottom-8 left-8 z-20 text-left">
               <span className="font-sans text-[10px] tracking-widest uppercase text-primary font-bold mb-1 block">Live Handloom Weaving</span>
               <h4 className="font-serif text-white text-xl font-bold tracking-wide">Historical Weaving Artistry</h4>
            </div>
          </div>
          {/* Decorative frame */}
          <div className="absolute top-8 -left-8 w-full h-full border border-primary/30 z-0 hidden md:block"></div>
        </div>

        <div>
          <span className="text-primary font-sans tracking-[0.2em] uppercase text-sm mb-4 block font-bold">Our Heritage</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white mb-4 leading-tight font-semibold">
            {title} <br/>
            <span className="italic text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200">{titleHighlight}</span>
          </h2>
          <div className="w-16 h-0.5 bg-primary mb-8"></div>
          
          <div className="space-y-6 font-sans text-slate-900 dark:text-slate-100 dark:text-slate-100 leading-relaxed text-lg">
            <p className="font-semibold text-slate-950 dark:text-white dark:text-white">
              {intro}
            </p>
            {paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 flex items-center gap-12 border-t border-black/5 dark:border-white/5 pt-8">
            {stats.map((stat) => (
              <div key={stat.id}>
                <h4 className="font-serif text-4xl text-primary mb-1 font-bold">{stat.value}</h4>
                <p className="font-sans text-xs uppercase tracking-widest text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
