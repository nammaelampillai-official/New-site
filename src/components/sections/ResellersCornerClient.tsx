"use client";

import { useState } from "react";
import { Database } from "@/lib/db";

interface ResellersCornerProps {
  whatsAppNumber: string;
  resellersContent?: Database["resellersContent"];
}

const WHOLESALE_PASSWORD = "elampillai2024"; // Simple password gate

export default function ResellersCornerClient({ whatsAppNumber, resellersContent }: ResellersCornerProps) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [inputPassword, setInputPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const content = resellersContent || {
    title: "Become a",
    titleHighlight: "Reseller Partner",
    subtitle: "Bulk & Wholesale",
    description:
      "Join our exclusive reseller network and bring the heritage of Elampillai silk to your city. We offer competitive wholesale pricing, authentic quality, and dedicated support.",
    features: [
      { icon: "📦", title: "Bulk Pricing", desc: "Special wholesale rates for orders above 10 sarees" },
      { icon: "🚚", title: "Direct Dispatch", desc: "Factory-to-door shipping across India" },
      { icon: "🤝", title: "Dedicated Support", desc: "Personal account manager on WhatsApp" },
      { icon: "🏆", title: "Authenticity", desc: "Silk Mark certified, 100% genuine products" },
    ],
    ctaText: "Enquire on WhatsApp",
    ctaNote: "Minimum order: 10 sarees. Custom branding available.",
  };

  const encodedText = encodeURIComponent(
    `Hi! I'm interested in partnering as a saree reseller. Can you please share your wholesale terms and product catalog?`
  );
  const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedText}`;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputPassword === WHOLESALE_PASSWORD) {
      setIsLoggedIn(true);
      setLoginOpen(false);
      setLoginError("");
      setInputPassword("");
    } else {
      setLoginError("Incorrect password. Please contact us on WhatsApp to get access.");
    }
  };

  return (
    <section className="py-24 bg-background relative overflow-hidden border-y border-black/5 dark:border-white/10 transition-colors duration-300">
      {/* Background styling */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-primary/10 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <h2 className="font-serif text-4xl md:text-5xl text-slate-900 dark:text-white mb-3 font-semibold">
              {content.title} <span className="text-primary italic font-light">{content.titleHighlight}</span>
            </h2>
            <p className="font-sans text-xs md:text-sm text-neutral-450 dark:text-slate-200 mb-8 tracking-widest uppercase font-bold">
              {content.subtitle}
            </p>
            <p className="font-serif text-slate-900 dark:text-slate-100 dark:text-slate-100 text-sm leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              {content.description}
            </p>

            <div className="space-y-8 mb-10 text-left max-w-xl mx-auto lg:mx-0">
              {content.features.map((item, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center shrink-0 border border-black/10 dark:border-white/20 shadow-sm text-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-foreground dark:text-white font-sans font-bold text-lg mb-1">{item.title}</h4>
                    <p className="text-slate-900 dark:text-slate-100 dark:text-slate-200 font-serif text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-sans font-bold uppercase tracking-widest text-sm transition-all shadow-lg rounded-sm"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                {content.ctaText}
              </a>
              {content.ctaNote && (
                <p className="text-[10px] text-neutral-400 mt-1.5 block">{content.ctaNote}</p>
              )}
            </div>
          </div>

          {/* Right Panel: Login Gate or Wholesale Info */}
          <div className="flex-1 w-full lg:w-auto h-auto lg:h-[500px] bg-silk/25 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl relative overflow-hidden hidden md:flex shadow-md flex-col items-center justify-center p-10 text-center gap-6">
            {isLoggedIn ? (
              /* Logged-in wholesale pricing panel */
              <div className="space-y-6 w-full animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center mx-auto">
                  <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-foreground dark:text-white font-semibold">Welcome, Partner!</h3>
                <p className="font-sans text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 text-sm">You now have access to our exclusive wholesale rates.</p>

                <div className="space-y-3 text-left bg-white/60 dark:bg-black/30 rounded-xl p-5 border border-black/5 dark:border-white/10">
                  {[
                    { label: "Pure Silk (Min 10 pcs)", price: "₹9,500 / piece" },
                    { label: "Soft Silk (Min 20 pcs)", price: "₹5,200 / piece" },
                    { label: "Art Silk (Min 50 pcs)", price: "₹1,800 / piece" },
                    { label: "Cotton Silk (Min 30 pcs)", price: "₹2,400 / piece" },
                  ].map((item) => (
                    <div key={item.label} className="flex justify-between items-center text-sm font-sans border-b border-black/5 dark:border-white/5 pb-2 last:border-0 last:pb-0">
                      <span className="text-neutral-700 dark:text-slate-100 font-medium">{item.label}</span>
                      <span className="text-primary font-bold">{item.price}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="text-xs text-neutral-400 hover:text-primary transition-colors underline underline-offset-2"
                >
                  Logout
                </button>
              </div>
            ) : (
              /* Login prompt panel */
              <div className="space-y-4">
                <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center mx-auto mb-2">
                  <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="font-serif text-3xl text-foreground dark:text-white font-semibold">Wholesale Portal</h3>
                <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 text-sm max-w-xs mx-auto">
                  Login to view exclusive bulk pricing, minimum order quantities, and partner terms.
                </p>
                <button
                  onClick={() => setLoginOpen(true)}
                  className="mt-4 px-8 py-3.5 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded flex items-center gap-2 mx-auto"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                  </svg>
                  Login to View Pricing
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {loginOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md p-4 animate-fade-in"
          onClick={() => setLoginOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl p-8 border border-black/10 dark:border-white/10 animate-scale-up"
          >
            <div className="text-center mb-6">
              <div className="w-14 h-14 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center mx-auto mb-3">
                <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-serif text-2xl text-neutral-900 dark:text-white font-bold">Partner Login</h3>
              <p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-1 font-sans">Enter your wholesale access password</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 dark:text-slate-200 uppercase tracking-widest mb-1.5">Password</label>
                <input
                  type="password"
                  value={inputPassword}
                  onChange={(e) => { setInputPassword(e.target.value); setLoginError(""); }}
                  placeholder="Enter partner password"
                  className="w-full bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors"
                  autoFocus
                />
              </div>

              {loginError && (
                <p className="text-red-500 text-xs font-sans leading-relaxed">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded"
              >
                Access Wholesale Portal
              </button>

              <p className="text-center text-[10px] text-neutral-400 font-sans">
                Don&apos;t have a password?{" "}
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  Contact us on WhatsApp
                </a>
              </p>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
