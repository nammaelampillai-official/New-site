import { readDb } from "@/lib/db";
import GalleryCrud from "./GalleryCrud";

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const db = await readDb();
  const items = db.galleryItems || [];

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Gallery Manager</h1>
        <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
          Add, edit, and arrange images in the Weaving Art Gallery section on the homepage. Each category becomes a filter tab in the slideshow.
        </p>
      </div>

      <GalleryCrud initialItems={items} />
    </div>
  );
}
