"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useCurrency, CURRENCIES } from "./CurrencyProvider";
import { useCart } from "./CartContext";
import CartDrawer from "./CartDrawer";
import { Globe, ChevronDown, Menu, X } from "lucide-react";

interface CustomPage {
  title: string;
  slug: string;
  isPublished: boolean;
  showInNav: boolean;
}

interface MarqueeText {
  label: string;
  href: string;
}

interface Settings {
  logoText: string;
  whatsAppNumber: string;
  marqueeTexts: MarqueeText[];
}

export default function Navbar() {
  const { currency, setCurrency } = useCurrency();
  const { cart, setIsCartOpen } = useCart();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [navPages, setNavPages] = useState<CustomPage[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);

  useEffect(() => {
    fetch("/api/db")
      .then((res) => res.json())
      .then((data) => {
        if (data?.pages) {
          setNavPages(data.pages.filter((p: any) => p.isPublished && p.showInNav));
        }
        if (data?.settings) {
          setSettings(data.settings);
        }
      })
      .catch((err) => console.error("Failed to load nav settings:", err));
  }, []);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Logo text splitter
  const logoText = settings?.logoText || "Namma Elampillai";
  const logoParts = logoText.split(" ");
  const firstLogoPart = logoParts[0] || "Namma";
  const restLogoPart = logoParts.slice(1).join(" ") || "Elampillai";

  // Marquee texts
  const marqueeTexts = settings?.marqueeTexts && settings.marqueeTexts.length > 0
    ? settings.marqueeTexts
    : [
        { label: "Pure Traditional Handloom Silk", href: "#" },
        { label: "Free Silk Mark Certified Shipping Globally", href: "#" },
        { label: "Direct Weaver Prices - Save Up to 50%", href: "#" },
        { label: "24/7 Secure WhatsApp Ordering & Support Active", href: "#" }
      ];

  const marqueeColors = [
    "text-primary-dark dark:text-primary",
    "text-white/90",
    "text-[#D4AF37]",
    "text-green-405"
  ];

  return (
    <div className="absolute top-0 w-full z-50 flex flex-col font-sans">
      {/* High-Contrast Luxury Running Announcement Marquee */}
      <div className="w-full bg-[#111111] dark:bg-black py-2.5 border-b border-primary/20 overflow-hidden flex items-center relative shadow-sm">
        <div className="whitespace-nowrap animate-[marquee_25s_linear_infinite] flex items-center hover:[animation-play-state:paused] cursor-pointer">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="flex shrink-0">
              {marqueeTexts.map((item, idx) => {
                const colorClass = marqueeColors[idx % marqueeColors.length];
                return (
                  <span key={idx} className={`mx-8 text-[10px] font-bold tracking-widest uppercase flex items-center gap-1.5 transition-colors hover:text-white ${colorClass}`}>
                    <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping"></span> {item.label}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Main Navbar Navigation */}
      <nav className="w-full glass border-b border-white/5 shadow-lg shadow-black/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 md:gap-3 group shrink-0 max-w-[60%] sm:max-w-[70%] md:max-w-none">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full shrink-0 bg-gradient-to-tr from-primary to-primary-dark flex items-center justify-center text-slate-950 font-serif text-xl md:text-2xl shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              இ
            </div>
            <span className="font-[family-name:var(--font-cinzel)] text-[13px] sm:text-base md:text-2xl font-bold tracking-widest uppercase text-foreground group-hover:text-primary transition-colors truncate">
              {firstLogoPart} <span className="font-light opacity-90">{restLogoPart}</span>
            </span>
          </Link>

          {/* Desktop Links & Icons */}
          <div className="hidden md:flex items-center gap-6 text-sm uppercase tracking-widest font-bold">
            <Link href="/collections" className="text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:text-primary dark:hover:text-white transition-colors">
              Collections
            </Link>
            <Link href="/about" className="text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:text-primary dark:hover:text-white transition-colors">
              About Us
            </Link>
            <Link href="/heritage" className="text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:text-primary dark:hover:text-white transition-colors">
              Our Heritage
            </Link>
            <Link href="/faq" className="text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:text-primary dark:hover:text-white transition-colors">
              FAQ
            </Link>

            {/* Dynamic CMS Custom Pages */}
            {navPages.map((page) => (
              <Link 
                key={page.slug} 
                href={`/${page.slug}`} 
                className="text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:text-primary dark:hover:text-white transition-colors"
              >
                {page.title}
              </Link>
            ))}
            
            <div className="flex items-center gap-5 border-l border-black/10 dark:border-white/20 pl-6 ml-2">
              <ThemeToggle />
              
              {/* Dynamic Currency Selector Dropdown */}
              <div className="relative">
                <button 
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1.5 p-2 bg-slate-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded-md text-[11px] font-sans font-bold text-slate-950 dark:text-white dark:text-gray-200 hover:border-primary/40 transition-colors uppercase"
                >
                  <Globe className="w-3.5 h-3.5 text-primary" />
                  <span>{currency.code}</span>
                  <ChevronDown className="w-3 h-3 text-slate-950 dark:text-white dark:text-slate-200" />
                </button>

                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-white/10 rounded-md shadow-xl z-50 py-1 divide-y divide-neutral-100 dark:divide-white/5 animate-scale-up">
                      {Object.values(CURRENCIES).map((cur) => (
                        <button
                          key={cur.code}
                          onClick={() => {
                            setCurrency(cur.code);
                            setDropdownOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs font-semibold uppercase hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors flex items-center justify-between ${
                            currency.code === cur.code ? 'text-primary' : 'text-neutral-700 dark:text-slate-100'
                          }`}
                        >
                          <span>{cur.label}</span>
                          <span className="opacity-60 font-sans">{cur.symbol}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {/* Shopping Bag Icon */}
              <button 
                onClick={() => setIsCartOpen(true)}
                className="text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:text-primary transition-colors relative outline-none"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                </svg>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-primary text-black text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Actions */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            
            {/* Mobile Currency Selector */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-1 p-2 bg-slate-100 dark:bg-neutral-900 border border-neutral-200 dark:border-white/10 rounded text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200"
              >
                <Globe className="w-3.5 h-3.5 text-primary" />
                <span>{currency.code}</span>
              </button>
              {dropdownOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
                  <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-neutral-950 border border-neutral-100 dark:border-white/10 rounded shadow-xl z-50 py-1">
                    {Object.values(CURRENCIES).map((cur) => (
                      <button
                        key={cur.code}
                        onClick={() => {
                          setCurrency(cur.code);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 text-xs font-bold hover:bg-neutral-100 dark:hover:bg-white/5 flex justify-between uppercase ${
                          currency.code === cur.code ? 'text-primary' : 'text-neutral-700 dark:text-slate-100'
                        }`}
                      >
                        <span>{cur.code}</span>
                        <span>{cur.symbol}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Hamburger */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-950 dark:text-white dark:text-white"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-white/5 py-4 px-6 space-y-4 shadow-xl uppercase tracking-widest text-xs font-bold flex flex-col">
            <Link 
              href="/collections" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-950 dark:text-white dark:text-gray-200 hover:text-primary py-2 transition-colors"
            >
              Collections
            </Link>
            <Link 
              href="/about" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-950 dark:text-white dark:text-gray-200 hover:text-primary py-2 transition-colors"
            >
              About Us
            </Link>
            <Link 
              href="/heritage" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-950 dark:text-white dark:text-gray-200 hover:text-primary py-2 transition-colors"
            >
              Our Heritage
            </Link>
            <Link 
              href="/faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-slate-950 dark:text-white dark:text-gray-200 hover:text-primary py-2 transition-colors"
            >
              FAQ
            </Link>

            {/* Dynamic CMS Custom Pages */}
            {navPages.map((page) => (
              <Link 
                key={page.slug} 
                href={`/${page.slug}`} 
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-950 dark:text-white dark:text-gray-200 hover:text-primary py-2 transition-colors"
              >
                {page.title}
              </Link>
            ))}
          </div>
        )}
        {/* Cart Drawer Panel overlay */}
        <CartDrawer />
      </nav>
    </div>
  );
}
