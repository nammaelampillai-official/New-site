import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required." }, { status: 400 });
    }

    const db = await readDb();
    if (!db.subscribers) db.subscribers = [];

    // Check if already subscribed
    const exists = db.subscribers.find((s) => s.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return NextResponse.json({ success: true, message: "Already subscribed!" });
    }

    const newId = db.subscribers.length > 0 ? Math.max(...db.subscribers.map((s) => s.id)) + 1 : 1;
    db.subscribers.push({ id: newId, email, createdAt: new Date().toISOString() });
    await writeDb(db);

    return NextResponse.json({ success: true, message: "Subscribed successfully!" });
  } catch (error) {
    console.error("Newsletter subscription error:", error);
    return NextResponse.json({ error: "Failed to subscribe." }, { status: 500 });
  }
}
