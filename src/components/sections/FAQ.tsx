"use client";

import { useState, useEffect } from "react";

interface Faq {
  id: number;
  q: string;
  a: string;
}

export default function FAQ() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Fetch FAQs client-side (since FAQ utilizes client state)
  useEffect(() => {
    fetch("/api/db?type=faqs")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) {
          setFaqs(data);
        }
      })
      .catch((err) => console.error("Error loading FAQs in FAQ component", err));
  }, []);

  // Fallback if client-side fetch is pending
  const listToRender = faqs.length > 0 ? faqs : [
    { id: 1, q: "How do I know the silk is pure?", a: "Every pure silk saree from Namma Elampillai comes with a Silk Mark Certification, ensuring 100% authenticity of the silk and zari used." },
    { id: 2, q: "Do you offer international shipping?", a: "Yes, we ship globally via premium courier partners. Shipping costs and timelines vary by destination." },
    { id: 3, q: "Can I customize a saree?", a: "We offer bespoke weaving services for bridal and bulk orders. Please contact our support team via WhatsApp." }
  ];

  return (
    <section className="py-32 bg-background relative border-b border-black/5 dark:border-white/5 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white mb-4 font-semibold">Frequently Asked Questions</h2>
          <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200">Everything you need to know about our heritage weaves.</p>
        </div>

        <div className="space-y-4">
          {listToRender.map((faq, index) => (
            <div key={faq.id || index} className="border border-black/5 dark:border-white/10 bg-silk/15 dark:bg-black/40 overflow-hidden luxury-click shadow-sm rounded-md">
              <button 
                className="w-full text-left p-6 flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h3 className={`font-serif text-xl font-medium ${openIndex === index ? 'text-primary' : 'text-foreground dark:text-white'}`}>{faq.q}</h3>
                <span className={`text-primary transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>
              <div 
                className={`transition-all duration-500 ease-in-out ${openIndex === index ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <p className="p-6 pt-0 font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 text-sm leading-relaxed border-t border-black/5 dark:border-white/5 mx-6">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
