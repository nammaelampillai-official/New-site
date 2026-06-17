import { readDb } from "@/lib/db";
import SubscribersList from "./SubscribersList";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const db = await readDb();
  return <SubscribersList initialSubscribers={db.subscribers || []} />;
}
