import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { readDb } from "@/lib/db";
import CollectionsClient from "./CollectionsClient";

export const dynamic = "force-dynamic";

export default async function CollectionsPage() {
  const db = await readDb();

  return (
    <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Navbar />
      
      <div className="pt-44 md:pt-48 pb-24 px-6 max-w-7xl mx-auto">
        <CollectionsClient 
          products={db.products} 
          categories={db.categories} 
          whatsAppNumber={db.settings.whatsAppNumber} 
        />
      </div>

      <Footer />
    </main>
  );
}
