import { readDb } from "@/lib/db";
import ReviewsManager from "./ReviewsManager";

export const dynamic = "force-dynamic";

export default async function AdminReviewsPage() {
  const db = await readDb();
  return <ReviewsManager initialReviews={db.reviews} />;
}
