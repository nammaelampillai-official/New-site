import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const db = await readDb();
  const customPage = db.pages?.find((p) => p.slug === slug && p.isPublished);
  
  if (!customPage) {
    return {
      title: "Page Not Found | Namma Elampillai",
    };
  }

  return {
    title: customPage.metaTitle || `${customPage.title} | Namma Elampillai`,
    description: customPage.metaDesc || customPage.excerpt || "Custom page from Namma Elampillai",
  };
}

export default async function DynamicCustomPage({ params }: PageProps) {
  const { slug } = await params;
  const db = await readDb();
  
  // Find the custom page
  const customPage = db.pages?.find((p) => p.slug === slug && p.isPublished);
  
  if (!customPage) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />

      {/* Hero Header Section */}
      <section className="relative pt-52 md:pt-60 pb-28 px-6 overflow-hidden bg-gradient-to-b from-[#1a050a] to-background text-white">
        <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
          <Image 
            src={customPage.heroImage || "/hero-saree.png"} 
            alt={customPage.title}
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/85 to-transparent z-0"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <span className="text-primary font-sans text-xs tracking-[0.4em] uppercase font-bold">Namma Elampillai</span>
          <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight tracking-wide">
            {customPage.title}
          </h1>
          <div className="w-24 h-0.5 bg-primary mx-auto my-6"></div>
          {customPage.excerpt && (
            <p className="font-sans text-neutral-300 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
              {customPage.excerpt}
            </p>
          )}
        </div>
      </section>

      {/* Content Container */}
      <section className="py-20 px-6 max-w-4xl mx-auto w-full prose dark:prose-invert">
        <div 
          className="text-neutral-750 dark:text-gray-250 text-sm md:text-base leading-relaxed space-y-6 custom-page-html"
          dangerouslySetInnerHTML={{ __html: customPage.content }} 
        />
      </section>

      <Footer />
    </main>
  );
}
