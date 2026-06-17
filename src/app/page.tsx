import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatsAppButton from "@/components/WhatsAppButton";
import Footer from "@/components/Footer";
import { readDb } from "@/lib/db";
import SpecialCollections from "@/components/sections/SpecialCollections";
import ShopByCategory from "@/components/sections/ShopByCategory";
import ShopByPrice from "@/components/sections/ShopByPrice";
import LiveCollections from "@/components/sections/LiveCollections";
import TrendingSarees from "@/components/sections/TrendingSarees";
import NammaElampillaiExclusives from "@/components/sections/NammaElampillaiExclusives";
import LookbookGallery from "@/components/sections/LookbookGallery";
import ResellersCorner from "@/components/sections/ResellersCorner";
import AboutHistory from "@/components/sections/AboutHistory";
import CustomerReviews from "@/components/sections/CustomerReviews";
import FAQ from "@/components/sections/FAQ";
import Newsletter from "@/components/sections/Newsletter";
import EnquiryForm from "@/components/sections/EnquiryForm";
import SocialMediaHub from "@/components/sections/SocialMediaHub";
import BlogsSection from "@/components/sections/BlogsSection";

export const dynamic = "force-dynamic";

export default async function Home() {
  const db = await readDb();
  const s = db.settings;
  
  const v = s.sectionVisibility || {
    showResellers: true,
    showReviews: true,
    showBlog: true,
    showNewsletter: true,
    showFAQ: true,
    showSocialHub: true,
    showGallery: true
  };

  return (
    <main className="min-h-screen bg-background selection:bg-primary/30 selection:text-white transition-colors duration-300">
      <Navbar />
      <Hero />
      <SpecialCollections />

      {/* Dynamic Product Sections */}
      <ShopByCategory />
      <ShopByPrice />

      <LiveCollections products={db.products} whatsAppNumber={s.whatsAppNumber} />
      <TrendingSarees products={db.products} whatsAppNumber={s.whatsAppNumber} />
      <NammaElampillaiExclusives products={db.products} whatsAppNumber={s.whatsAppNumber} />

      {v.showGallery && <LookbookGallery items={db.galleryItems || []} />}
      {v.showResellers && <ResellersCorner />}
      <AboutHistory />
      {v.showReviews && <CustomerReviews />}

      {/* Enquiry Form */}
      <EnquiryForm whatsAppNumber={s.whatsAppNumber} />

      {/* Blog Posts Section */}
      {v.showBlog && <BlogsSection blogs={db.blogs || []} limit={3} />}

      {/* Social Media Hub + YouTube */}
      {v.showSocialHub && (
        <SocialMediaHub
          instagram={s.instagram || "#"}
          facebook={s.facebook || "#"}
          youtube={s.youtube || "#"}
          twitter={s.twitter || "#"}
          youtubeVideoIds={s.youtubeVideoIds || []}
        />
      )}

      {v.showFAQ && <FAQ />}
      {v.showNewsletter && <Newsletter />}

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
