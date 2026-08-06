import Link from "next/link";
import { readDb } from "@/lib/db";

export default async function ShopByCategory() {
  const db = await readDb();
  const categories = db.categories;

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto w-full transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16">
        <div>
          <span className="text-primary font-sans tracking-widest text-sm uppercase mb-2 block animate-fade-in-up font-bold">The Essence</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white font-semibold">Shop by Category</h2>
          <div className="w-16 h-0.5 bg-primary mt-3"></div>
        </div>
        <Link href="/collections" className="luxury-click text-slate-950 dark:text-white dark:text-slate-200 hover:text-primary dark:text-slate-200 dark:hover:text-primary mt-6 md:mt-0 font-sans uppercase tracking-widest text-xs border-b border-black/10 dark:border-gray-800 hover:border-primary pb-1 transition-all font-semibold">
          View All Categories
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <Link 
            key={cat.id} 
            href={`/collections?category=${encodeURIComponent(cat.name)}`}
            className={`group relative h-[400px] luxury-click overflow-hidden rounded-md ${cat.color || "bg-neutral-800"} cursor-pointer shadow-md shadow-black/5 hover:shadow-primary/10`}
          >
             <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 silk-gradient z-0"></div>
             <div className="absolute inset-0 border border-white/5 group-hover:border-primary/30 transition-colors z-10 m-4"></div>
             
             <div className="absolute bottom-8 left-8 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
               <h3 className={`font-serif text-3xl mb-2 ${cat.textColor || "text-white"}`}>{cat.name}</h3>
               <p className="font-sans text-white/60 text-xs tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 font-bold">Explore Collection</p>
             </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
