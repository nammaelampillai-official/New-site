"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSuccess(true);
        setMessage(data.message || "Thank you for subscribing!");
        setEmail("");
      } else {
        setMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setMessage("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 bg-silk/15 dark:bg-silk-light relative border-b border-primary/10 overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 to-transparent pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <h2 className="font-serif text-3xl md:text-5xl text-foreground dark:text-white mb-6 font-semibold">Join Our Inner Circle</h2>
        <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 mb-10 text-sm md:text-base max-w-xl mx-auto">
          Subscribe to our newsletter to receive early access to new collections, exclusive private viewings, and stories from the looms of Elampillai.
        </p>
        
        {success ? (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-250 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded text-sm max-w-md mx-auto animate-fade-in font-semibold">
            ✨ {message}
          </div>
        ) : (
          <form className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto" onSubmit={handleSubscribe}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 bg-white dark:bg-black/50 border border-black/10 dark:border-white/20 text-neutral-900 dark:text-white px-6 py-4 font-sans text-sm outline-none focus:border-primary transition-all placeholder:text-neutral-400 dark:placeholder:text-slate-900 dark:text-slate-100 rounded-sm shadow-sm"
              required
              disabled={loading}
            />
            <button 
              type="submit" 
              disabled={loading}
              className="px-8 py-4 bg-primary text-black font-sans uppercase tracking-widest text-sm font-bold hover:bg-primary-dark transition-colors luxury-click rounded-sm disabled:opacity-50"
            >
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </form>
        )}

        {!success && message && (
          <p className="text-red-500 text-xs mt-3 font-semibold animate-fade-in">{message}</p>
        )}
      </div>
    </section>
  );
}
