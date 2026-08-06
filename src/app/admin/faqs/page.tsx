import { readDb } from "@/lib/db";
import FaqCrud from "./FaqCrud";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const db = await readDb();

  return (
    <div className="space-y-6 font-sans">
      <div>
        <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Manage Help & FAQs</h1>
        <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">
          Add frequently asked questions, edit details, or remove entries in one place.
        </p>
      </div>

      <FaqCrud initialFaqs={db.faqs} />
    </div>
  );
}
