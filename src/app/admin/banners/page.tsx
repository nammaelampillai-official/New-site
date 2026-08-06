import { readDb } from "@/lib/db";
import BannerCrud from "./BannerCrud";

export const dynamic = "force-dynamic";

export default async function AdminBannersPage() {
  const db = await readDb();
  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Manage Occasion Banners</h1>
        <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
          Add unlimited promotional banners. Each banner can have its own offer page path — clicking the banner will take customers to a dedicated offer zone page.
        </p>
      </div>
      <BannerCrud initialBanners={db.banners} />
    </div>
  );
}
