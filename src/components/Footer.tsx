"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Settings {
  logoText?: string;
  copyrightText?: string;
  whatsAppNumber?: string;
  instagram?: string;
  facebook?: string;
  pinterest?: string;
  youtube?: string;
  twitter?: string;
}

export default function Footer() {
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    fetch("/api/db?type=settings")
      .then((res) => res.json())
      .then((data) => {
        if (data) setSettings(data);
      })
      .catch((err) => console.error("Failed to load footer settings:", err));
  }, []);

  const logoText = settings?.logoText || "Namma Elampillai";
  const logoParts = logoText.split(" ");
  const firstLogoPart = logoParts[0] || "Namma";
  const restLogoPart = logoParts.slice(1).join(" ") || "Elampillai";

  const whatsAppNumber = settings?.whatsAppNumber || "919025816997";
  const copyrightText = settings?.copyrightText || `© ${new Date().getFullYear()} Namma Elampillai. All rights reserved.`;

  // Dynamic social links
  const socialLinks = [
    { label: "Instagram", href: settings?.instagram },
    { label: "Facebook", href: settings?.facebook },
    { label: "Pinterest", href: settings?.pinterest },
    { label: "YouTube", href: settings?.youtube },
    { label: "Twitter", href: settings?.twitter },
  ].filter(s => s.href && s.href !== "#" && !s.href.includes("placeholder"));

  // Default fallback if no socials configured
  const activeSocials = socialLinks.length > 0 ? socialLinks : [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Pinterest", href: "https://pinterest.com" }
  ];

  return (
    <footer className="bg-background pt-24 pb-12 border-t border-primary/20 relative">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 mb-16 border-b border-black/10 dark:border-white/10">
          <div className="flex flex-col items-center text-center">
            <svg className="w-10 h-10 text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h4 className="font-sans font-bold text-foreground dark:text-white text-sm uppercase tracking-widest mb-2">World Wide Delivery</h4>
            <p className="font-serif text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 text-xs">Offering world wide delivery with lowest pricing.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <svg className="w-10 h-10 text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <h4 className="font-sans font-bold text-foreground dark:text-white text-sm uppercase tracking-widest mb-2">100% Assurance</h4>
            <p className="font-serif text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 text-xs">We assure 100% customer satisfaction.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <svg className="w-10 h-10 text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            <h4 className="font-sans font-bold text-foreground dark:text-white text-sm uppercase tracking-widest mb-2">Top-notch Support</h4>
            <p className="font-serif text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 text-xs">We give support via Email and WhatsApp.</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <svg className="w-10 h-10 text-primary mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
            <h4 className="font-sans font-bold text-foreground dark:text-white text-sm uppercase tracking-widest mb-2">Secure Payments</h4>
            <p className="font-serif text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 text-xs">We accept all Cards, Netbanking, UPI.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 group mb-6 inline-flex luxury-click">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-primary-dark flex items-center justify-center text-silk font-serif text-2xl shadow-lg shadow-primary/20">
                இ
              </div>
              <span className="font-serif text-xl tracking-wider text-foreground dark:text-white">
                {firstLogoPart} <span className="font-sans font-light opacity-90">{restLogoPart}</span>
              </span>
            </Link>
            <p className="font-sans text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 text-sm leading-relaxed mb-6">
              Preserving the sacred art of silk weaving from the heart of Tamil Nadu. Luxury heritage sarees for the modern connoisseur.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-sans text-foreground dark:text-white uppercase tracking-widest text-sm mb-6">Explore</h4>
            <ul className="space-y-4 font-sans text-sm text-slate-900 dark:text-slate-100 dark:text-slate-200">
              <li><Link href="/collections" className="hover:text-primary transition-colors luxury-click inline-block">Collections</Link></li>
              <li><Link href="/#trending" className="hover:text-primary transition-colors luxury-click inline-block">Trending</Link></li>
              <li><Link href="/#exclusives" className="hover:text-primary transition-colors luxury-click inline-block">Exclusives</Link></li>
              <li><Link href="/heritage" className="hover:text-primary transition-colors luxury-click inline-block">Our Heritage</Link></li>
            </ul>
          </div>
  
          {/* Support */}
          <div>
            <h4 className="font-sans text-foreground dark:text-white uppercase tracking-widest text-sm mb-6">Support</h4>
            <ul className="space-y-4 font-sans text-sm text-slate-900 dark:text-slate-100 dark:text-slate-200">
              <li><Link href="/faq" className="hover:text-primary transition-colors luxury-click inline-block">FAQ</Link></li>
              <li><Link href="/collections" className="hover:text-primary transition-colors luxury-click inline-block">Track Order</Link></li>
              <li>
                <a 
                  href={`https://wa.me/${whatsAppNumber}?text=${encodeURIComponent("Hi! I would like to get in touch with Namma Elampillai support.")}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-primary transition-colors luxury-click inline-block"
                >
                  Contact Us
                </a>
              </li>
              <li><Link href="/about" className="hover:text-primary transition-colors luxury-click inline-block">Store Locator</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h4 className="font-sans text-foreground dark:text-white uppercase tracking-widest text-sm mb-6">Policies</h4>
            <ul className="space-y-4 font-sans text-sm text-slate-900 dark:text-slate-100 dark:text-slate-200">
              <li><Link href="#" className="hover:text-primary transition-colors luxury-click inline-block">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors luxury-click inline-block">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors luxury-click inline-block">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors luxury-click inline-block">Terms of Service</Link></li>
            </ul>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-900 dark:text-slate-100 font-sans text-xs uppercase tracking-widest">
          {copyrightText}
        </div>
        <div className="flex gap-4">
          {activeSocials.map((social) => (
            <a 
              key={social.label} 
              href={social.href} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-950 dark:text-white dark:text-slate-200 hover:text-primary transition-colors text-xs uppercase tracking-widest luxury-click"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
