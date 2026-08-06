import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { readDb } from "@/lib/db";

export default async function FAQPage() {
  const db = await readDb();
  const faqs = db.faqs;

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      <div className="pt-44 md:pt-48 pb-24 px-6 max-w-4xl mx-auto">
        <h1 className="font-serif text-5xl md:text-7xl text-foreground dark:text-white mb-12 text-center">Frequently Asked Questions</h1>
        
        <div className="space-y-8">
          {faqs.map((faq) => (
            <div key={faq.id} className="p-8 bg-silk/30 dark:bg-silk-light border border-black/10 dark:border-white/10 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300">
              <h3 className="font-serif text-2xl text-foreground dark:text-white mb-4 font-semibold">{faq.q}</h3>
              <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 leading-relaxed text-base">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
