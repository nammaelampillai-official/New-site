"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";

import Link from "next/link";
 
interface Banner {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  theme: string;
  buttonColor: string;
}

interface SpecialCollectionsClientProps {
  banners: Banner[];
  whatsAppNumber: string;
}

export default function SpecialCollectionsClient({ banners, whatsAppNumber }: SpecialCollectionsClientProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
  }, [banners.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (banners.length <= 1) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide, banners.length]);

  if (!banners || banners.length === 0) return null;

  return (
    <section className="py-24 bg-background relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white mb-4 font-semibold">Occasions & Offers</h2>
        <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200">Exclusive limited-time banners for your special moments.</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Slider Container */}
        <div className="relative w-full h-[500px] md:h-[600px] rounded-2xl overflow-hidden group shadow-xl shadow-black/5 dark:shadow-primary/5 border border-black/5 dark:border-white/5">
          
          {banners.map((slide, index) => {
            let positionClass = "translate-x-full opacity-0 pointer-events-none"; // Next slide
            if (index === currentSlide) {
              positionClass = "translate-x-0 opacity-100 z-10"; // Current
            } else if (index === currentSlide - 1 || (currentSlide === 0 && index === banners.length - 1)) {
              positionClass = "-translate-x-full opacity-0 pointer-events-none"; // Previous slide
            }

            const encodedText = encodeURIComponent(`Hi! I want to know more about the offer: "${slide.title}" - ${slide.subtitle}. Can you help me?`);
            const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedText}`;

            return (
              <div 
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out transform ${positionClass}`}
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${slide.theme} opacity-95`}></div>
                
                {/* Image Placeholder */}
                <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-55 mix-blend-overlay">
                  <Image 
                    src={slide.image} 
                    alt={slide.title} 
                    fill 
                    className="object-cover object-left-top"
                  />
                </div>

                {/* Decorative Pattern overlay */}
                <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wLDBMMTAsMTBMMjAsMEwyMCw0MEwxMCwzMEwwLDQwWiIgZmlsbD0iI2ZmZiIvPgo8L3N2Zz4=')] mix-blend-overlay"></div>

                {/* Content */}
                <div className="relative z-20 h-full flex flex-col justify-center items-start p-10 md:p-20 max-w-2xl">
                  <div className="inline-block px-4 py-1 bg-black/40 backdrop-blur-md text-white font-sans font-bold tracking-widest text-sm uppercase rounded-sm mb-6 border border-white/20 transform -skew-x-12">
                    {slide.subtitle}
                  </div>
                  
                  <h3 className="font-sans font-black text-5xl md:text-7xl text-white leading-none mb-6 drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)] italic tracking-tighter uppercase">
                    {slide.title.split(' ').map((word, i) => (
                      <span key={i} className={i % 2 !== 0 ? "text-yellow-300 drop-shadow-[0_0_15px_rgba(255,255,0,0.5)]" : ""}>
                        {word}{" "}
                      </span>
                    ))}
                  </h3>
                  
                  <p className="font-serif text-white/95 text-lg md:text-xl mb-10 max-w-lg drop-shadow-md">
                    {slide.desc}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <Link 
                      href="/collections"
                      className={`px-8 py-3.5 ${slide.buttonColor || "bg-primary text-black"} text-white font-sans font-bold uppercase tracking-widest text-xs transition-transform hover:scale-105 shadow-lg rounded-full flex items-center justify-center gap-2`}
                    >
                      Shop Collection
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </Link>
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white font-sans font-bold uppercase tracking-widest text-xs transition-transform hover:scale-105 shadow-lg rounded-full flex items-center justify-center gap-2"
                    >
                      Inquire on WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Controls */}
          {banners.length > 1 && (
            <>
              <button 
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg opacity-0 group-hover:opacity-100"
                aria-label="Previous slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
              </button>
              
              <button 
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-30 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-all hover:scale-110 shadow-lg opacity-0 group-hover:opacity-100"
                aria-label="Next slide"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
              </button>

              {/* Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
                {banners.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentSlide ? "bg-white scale-125" : "bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </>
          )}

        </div>
      </div>
    </section>
  );
}
