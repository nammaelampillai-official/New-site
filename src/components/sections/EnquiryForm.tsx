"use client";

import { useState } from "react";
import { Send, MessageSquare, CheckCircle2, Loader2 } from "lucide-react";

interface EnquiryFormProps {
  whatsAppNumber: string;
  compact?: boolean;
}

export default function EnquiryForm({ whatsAppNumber, compact = false }: EnquiryFormProps) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.message) {
      setError("Please fill in Name, Phone, and Message.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSuccess(true);
        setForm({ name: "", email: "", phone: "", message: "" });
      } else {
        setError(data.error || "Failed to send. Please try WhatsApp instead.");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const waText = encodeURIComponent(`Hi! I have an enquiry from ${form.name || "your website"}. ${form.message}`);
  const waUrl = `https://wa.me/${whatsAppNumber}?text=${waText}`;

  return (
    <section className={`${compact ? "py-12" : "py-20"} bg-background transition-colors duration-300 relative overflow-hidden`}>
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div className={`relative z-10 ${compact ? "max-w-3xl" : "max-w-4xl"} mx-auto px-6`}>
        {/* Section Header */}
        {!compact && (
          <div className="text-center mb-12">
            <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase font-bold block mb-2">Get In Touch</span>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white font-semibold mb-3">Enquire Now</h2>
            <div className="w-16 h-0.5 bg-primary mx-auto mb-4"></div>
            <p className="text-slate-900 dark:text-slate-100 dark:text-slate-200 text-sm max-w-md mx-auto font-sans">
              Get in touch with us for bulk orders, custom designs, or any enquiries.
            </p>
          </div>
        )}

        <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl border border-black/5 dark:border-white/10 overflow-hidden">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-[#4A0E1B] to-[#8C132E] px-8 py-6">
            <h3 className="font-serif text-2xl text-[#D4AF37] font-bold">Send us an Enquiry</h3>
            <p className="text-white/70 text-sm font-sans mt-1">We typically respond within 2 hours during business hours.</p>
          </div>

          <div className="p-6 md:p-8">
            {success ? (
              <div className="text-center py-10 space-y-4 animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-green-100 border-2 border-green-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h4 className="font-serif text-2xl text-foreground dark:text-white font-bold">Enquiry Received!</h4>
                <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm max-w-xs mx-auto">We will get back to you shortly. You can also reach us instantly on WhatsApp.</p>
                <div className="flex gap-3 justify-center pt-2">
                  <a href={waUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-white font-sans text-xs font-bold uppercase tracking-widest rounded shadow">
                    <MessageSquare className="w-4 h-4" /> Chat on WhatsApp
                  </a>
                  <button onClick={() => setSuccess(false)}
                    className="px-5 py-2.5 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-slate-100 dark:text-slate-100 font-sans text-xs font-bold uppercase tracking-widest rounded hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 dark:text-slate-200 uppercase tracking-widest mb-1.5">Your Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange}
                      placeholder="Full Name"
                      className="w-full bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 dark:text-slate-200 uppercase tracking-widest mb-1.5">Email Address</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange}
                      placeholder="email@example.com"
                      className="w-full bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 dark:text-slate-200 uppercase tracking-widest mb-1.5">Phone Number (WhatsApp preferred) *</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors" />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 dark:text-slate-100 dark:text-slate-200 uppercase tracking-widest mb-1.5">Message / Enquiry Details *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                    placeholder="Tell us what you are looking for — saree type, quantity, occasion, budget..."
                    className="w-full bg-slate-50 dark:bg-black/30 border border-slate-200 dark:border-white/10 rounded px-4 py-3 text-sm text-slate-900 dark:text-white outline-none focus:border-primary transition-colors resize-none" />
                </div>

                {error && <p className="text-red-500 text-xs font-sans">{error}</p>}

                <div className="flex flex-col md:flex-row gap-3 pt-2">
                  <button type="submit" disabled={loading}
                    className="flex-1 py-4 bg-[#8C132E] hover:bg-[#6B0E22] text-white font-sans font-bold text-xs uppercase tracking-widest transition-all rounded flex items-center justify-center gap-2 disabled:opacity-60">
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    {loading ? "Sending..." : "Submit Enquiry"}
                  </button>
                  <a href={waUrl} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-sans font-bold text-xs uppercase tracking-widest transition-all rounded shadow">
                    <MessageSquare className="w-4 h-4" /> WhatsApp Instead
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
