import { readDb } from "@/lib/db";
import PagesManager from "./PagesManager";

export const dynamic = "force-dynamic";

export default async function AdminPagesPage() {
  const db = await readDb();
  return <PagesManager initialPages={db.pages || []} />;
}
