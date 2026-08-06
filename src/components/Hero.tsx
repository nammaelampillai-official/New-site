import Image from "next/image";
import { readDb } from "@/lib/db";

export default async function Hero() {
  const db = await readDb();
  const { heroTitle, heroTitleHighlight, heroSubtitle, heroDescription } = db.settings;

  return (
    <section className="relative w-full h-screen flex flex-col justify-center overflow-hidden bg-background transition-colors duration-500">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        {/* Animated smoky silk background in light mode, deep black in dark mode */}
        <div className="absolute inset-0 smoky-silk-light-bg z-0 transition-colors duration-500" />
        
        {/* Float Saree background image */}
        <Image
          src={db.settings.heroImage || "/hero-saree.png"}
          alt="Luxurious Silk Saree"
          fill
          priority
          className="object-cover object-center transform scale-105 animate-slow-zoom opacity-35 dark:opacity-75 mix-blend-overlay dark:mix-blend-normal transition-opacity duration-500"
        />
        
        {/* Dark Mode Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/40 to-background z-10 dark:block hidden transition-all" />
        
        {/* Light Mode Soft Smoky Silk fade overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent z-10 dark:hidden block transition-all" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 dark:hidden block transition-all" />
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 flex flex-col items-start mt-32 md:mt-36">
        <span className="text-primary dark:text-primary font-sans tracking-[0.35em] text-xs md:text-sm uppercase mb-6 animate-fade-in-up font-bold bg-primary/10 dark:bg-primary/5 px-4 py-2 border border-primary/20 backdrop-blur-sm rounded-sm">
          ✨ {heroSubtitle}
        </span>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-foreground dark:text-white leading-tight mb-8 max-w-4xl animate-fade-in-up font-semibold">
          {heroTitle} <br />
          <span className="text-gold-gradient italic pr-4">{heroTitleHighlight}</span>
        </h1>
        <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-100 max-w-xl text-lg md:text-xl leading-relaxed mb-12 animate-fade-in-up">
          {heroDescription}
        </p>
      </div>
    </section>
  );
}
