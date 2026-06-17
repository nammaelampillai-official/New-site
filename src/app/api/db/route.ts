import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");

  try {
    const db = await readDb();
    
    if (type === "faqs") {
      return NextResponse.json(db.faqs);
    }
    if (type === "products") {
      return NextResponse.json(db.products);
    }
    if (type === "settings") {
      return NextResponse.json(db.settings);
    }
    if (type === "banners") {
      return NextResponse.json(db.banners);
    }
    if (type === "categories") {
      return NextResponse.json(db.categories);
    }
    
    return NextResponse.json(db);
  } catch (error) {
    console.error("API Error fetching local database", error);
    return NextResponse.json({ error: "Failed to read database" }, { status: 500 });
  }
}
