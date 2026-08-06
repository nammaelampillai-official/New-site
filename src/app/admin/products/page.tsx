import { readDb } from "@/lib/db";
import ProductCrud from "./ProductCrud";

// Prevent Next.js from aggressively caching this page so database additions show instantly
export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const db = await readDb();
  
  // Extract category names for the input selector
  const categoriesList = db.categories.map((c) => c.name);

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Manage Saree Designs</h1>
        <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
          Add new catalog products, edit details, or change section visibilities in one place.
        </p>
      </div>

      <ProductCrud 
        initialProducts={db.products} 
        categories={categoriesList} 
      />
    </div>
  );
}
