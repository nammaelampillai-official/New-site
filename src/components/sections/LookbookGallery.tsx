"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { X, ZoomIn, ChevronLeft, ChevronRight, Images } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
  desc: string;
  gridSpan: string;
}

interface LookbookGalleryProps {
  items?: GalleryItem[];
}

export default function LookbookGallery({ items = [] }: LookbookGalleryProps) {
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [isSlidePortalOpen, setIsSlidePortalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [slideIndex, setSlideIndex] = useState(0);

  const categories = useMemo(() => {
    const cats = new Set(items.map((item) => item.category));
    return ["All", ...Array.from(cats)];
  }, [items]);

  const filteredSlideItems = useMemo(() => {
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const handlePrevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev === 0 ? filteredSlideItems.length - 1 : prev - 1));
  };

  const handleNextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSlideIndex((prev) => (prev === filteredSlideItems.length - 1 ? 0 : prev + 1));
  };

  const openSlidePortal = (selectedItem: GalleryItem) => {
    setActiveCategory("All");
    const idx = items.findIndex((item) => item.id === selectedItem.id);
    setSlideIndex(idx >= 0 ? idx : 0);
    setIsSlidePortalOpen(true);
    setActiveItem(null);
  };

  return (
    <section className="py-24 bg-silk/15 dark:bg-black/95 relative border-b border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase mb-2 block font-bold">The Lookbook</span>
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white mb-2 font-semibold">Weaving Art Gallery</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mb-4"></div>
          <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 max-w-xl mx-auto text-sm md:text-base">
            Take a closer look at the intricate thread work, hand-crafted looms, and timeless drapes that define Namma Elampillai.
          </p>
        </div>

        {/* Gallery Grid */}
        {items.length === 0 ? (
          <div className="py-24 text-center text-neutral-400 text-sm">
            No gallery images yet. Add items from the Admin Panel → Gallery Manager.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className={`${item.gridSpan || "h-[240px]"} relative group overflow-hidden rounded-md border border-black/10 dark:border-white/10 bg-white dark:bg-silk-light shadow-sm hover:shadow-lg cursor-pointer luxury-click`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-all duration-300 z-10"></div>
                <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 z-20 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500 text-left">
                  <span className="text-primary font-sans text-[10px] tracking-widest uppercase font-bold mb-1 block">{item.category}</span>
                  <h3 className="font-serif text-white text-xl md:text-2xl mb-1 font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="font-sans text-white/70 text-xs leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 line-clamp-2">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Detail Closeup Card Modal */}
      {activeItem && (
        <div
          onClick={() => setActiveItem(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-6 font-sans cursor-zoom-out animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row gap-0 items-stretch bg-white dark:bg-neutral-900 border border-black/10 dark:border-white/10 rounded-xl overflow-hidden shadow-2xl relative cursor-default animate-scale-up"
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 p-2 bg-black/10 dark:bg-white/5 hover:bg-black/20 dark:hover:bg-white/10 text-slate-950 dark:text-white dark:text-white rounded-full transition-colors z-40 border border-black/5 dark:border-white/5 shadow-sm"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full md:w-3/5 h-[300px] md:h-[500px] bg-neutral-100 dark:bg-black shrink-0">
              <Image src={activeItem.image} alt={activeItem.title} fill className="object-cover" />
            </div>

            <div className="w-full md:w-2/5 p-6 md:p-10 text-left flex flex-col justify-center space-y-4">
              <div>
                <span className="text-primary font-sans tracking-[0.2em] uppercase text-[10px] font-bold bg-primary/10 border border-primary/20 px-2.5 py-1 rounded-sm inline-block">
                  {activeItem.category}
                </span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-neutral-900 dark:text-white font-bold leading-tight pt-1">{activeItem.title}</h3>
              <div className="w-12 h-0.5 bg-primary"></div>
              <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-100 text-xs md:text-sm leading-relaxed pt-2">{activeItem.desc}</p>

              <div className="pt-4">
                <button
                  onClick={() => openSlidePortal(activeItem)}
                  className="w-full md:w-auto px-8 py-3.5 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-[10px] font-bold transition-all shadow rounded flex items-center justify-center gap-2 hover:scale-[1.02]"
                >
                  <Images className="w-4 h-4" /> Open Gallery
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-Screen Immersive Slideshow Portal */}
      {isSlidePortalOpen && filteredSlideItems.length > 0 && (
        <div
          onClick={() => setIsSlidePortalOpen(false)}
          className="fixed inset-0 z-[100] flex flex-col bg-neutral-950/98 backdrop-blur-xl font-sans animate-fade-in"
        >
          {/* Top Bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 px-6 py-4 border-b border-white/10 z-20 shrink-0">
            <div className="text-left">
              <span className="text-[10px] text-primary tracking-widest uppercase font-bold block">Authentic Weave Gallery</span>
              <h3 className="font-serif text-xl text-white font-bold">Category Slideshow</h3>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex items-center gap-1.5 overflow-x-auto max-w-full py-1 scrollbar-none"
              onClick={(e) => e.stopPropagation()}
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setSlideIndex(0); }}
                  className={`py-1.5 px-4 rounded-full text-[10px] uppercase font-bold tracking-widest whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-primary text-black shadow"
                      : "bg-white/10 hover:bg-white/20 text-white/80"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              onClick={() => setIsSlidePortalOpen(false)}
              className="flex items-center gap-1.5 py-2 px-4 bg-white/5 hover:bg-white/10 text-white rounded-full border border-white/10 text-xs font-bold uppercase tracking-wider transition-all shrink-0"
            >
              <X className="w-4 h-4" /> Exit
            </button>
          </div>

          {/* Slide Image Stage */}
          <div className="flex-1 flex items-center justify-center relative px-12 py-4 min-h-0">
            <button
              onClick={handlePrevSlide}
              className="absolute left-3 md:left-6 z-20 p-3 bg-black/60 hover:bg-black/85 border border-white/10 rounded-full transition-all text-white hover:scale-105"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full h-full max-h-[60vh] rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl cursor-default"
            >
              <Image
                src={filteredSlideItems[slideIndex]?.image}
                alt={filteredSlideItems[slideIndex]?.title}
                fill
                className="object-contain"
                priority
              />
              {/* Overlay text footer */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/75 to-transparent p-6 md:p-8 z-10">
                <span className="text-primary font-sans text-[10px] tracking-widest uppercase font-bold mb-1.5 block">
                  {filteredSlideItems[slideIndex]?.category}
                </span>
                <h4 className="font-serif text-white text-xl md:text-3xl mb-2 font-bold">
                  {filteredSlideItems[slideIndex]?.title}
                </h4>
                <p className="font-sans text-white/70 text-xs md:text-sm max-w-2xl leading-relaxed">
                  {filteredSlideItems[slideIndex]?.desc}
                </p>
              </div>
            </div>

            <button
              onClick={handleNextSlide}
              className="absolute right-3 md:right-6 z-20 p-3 bg-black/60 hover:bg-black/85 border border-white/10 rounded-full transition-all text-white hover:scale-105"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="shrink-0 text-center py-4 z-20" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-center items-center gap-1.5 mb-1.5">
              {filteredSlideItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSlideIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    slideIndex === idx ? "w-8 bg-primary" : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] text-white/40 tracking-widest uppercase font-bold">
              {slideIndex + 1} / {filteredSlideItems.length}
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
