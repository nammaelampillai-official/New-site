import { readDb } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function OfferZonePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const db = await readDb();

  // Find banner matching the slug
  const banner = db.banners.find(
    (b) => b.path === `/offers/${slug}` || b.id === slug || b.id.includes(slug)
  );
  if (!banner) notFound();

  // Collect products that match any category hints in the banner title
  const relatedProducts = db.products.filter((p) => p.isLive).slice(0, 8);

  return (
    <main className="min-h-screen bg-background transition-colors duration-300">
      <Navbar />

      {/* Banner Hero */}
      <section className={`relative pt-44 md:pt-52 pb-20 bg-gradient-to-br ${banner.theme} overflow-hidden`}>
        <div className="absolute inset-0">
          <Image src={banner.image || "/hero-saree.png"} alt={banner.title} fill className="object-cover opacity-20" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="text-[#D4AF37]/80 font-sans tracking-[0.4em] text-xs uppercase font-bold block mb-4 animate-fade-in">
            {banner.subtitle}
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-white font-bold mb-6 leading-tight">{banner.title}</h1>
          <div className="w-20 h-0.5 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-white/80 text-lg max-w-xl mx-auto font-sans leading-relaxed">{banner.desc}</p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a href={`https://wa.me/${db.settings.whatsAppNumber}?text=${encodeURIComponent(`Hi! I'm interested in the ${banner.title} offer.`)}`}
              target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 bg-[#25D366] text-white font-sans font-bold text-sm uppercase tracking-widest rounded shadow-lg hover:scale-105 transition-all">
              Order on WhatsApp
            </a>
            <Link href="/collections"
              className="px-8 py-4 border-2 border-white/40 text-white font-sans font-bold text-sm uppercase tracking-widest rounded hover:bg-white/10 transition-all">
              Browse Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Products from collection */}
      {relatedProducts.length > 0 && (
        <section className="py-20 max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-primary font-sans tracking-[0.3em] text-xs uppercase font-bold block mb-2">Featured In This Offer</span>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground dark:text-white font-semibold">Offer Collection</h2>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((product) => (
              <div key={product.id} className="group bg-white dark:bg-neutral-900 rounded-xl overflow-hidden border border-black/5 dark:border-white/10 shadow-sm hover:shadow-lg transition-all">
                <div className="relative h-52 bg-slate-100 dark:bg-neutral-800 overflow-hidden">
                  <Image src={product.image || "/hero-saree.png"} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  {product.badge && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-primary text-black text-[9px] font-bold uppercase tracking-widest rounded">{product.badge}</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-sm font-bold text-foreground dark:text-white line-clamp-1 mb-1">{product.name}</h3>
                  <p className="text-primary font-bold text-sm">₹{product.price.toLocaleString("en-IN")}</p>
                  <a href={`https://wa.me/${db.settings.whatsAppNumber}?text=${encodeURIComponent(`Hi! I want to enquire about ${product.name} priced at ₹${product.price}.`)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="mt-3 block w-full text-center py-2 bg-primary hover:bg-primary-dark text-black text-[10px] font-bold uppercase tracking-widest rounded transition-all">
                    Enquire Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
