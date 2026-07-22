import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";

export async function GET() {
  try {
    const db = await getDb();
    await db.command({ ping: 1 });

    return NextResponse.json({
      success: true,
      message: "MongoDB Connected!"
    });
  } catch (err) {
    console.error("FULL ERROR:", err);

    return NextResponse.json({
      success: false,
      error: err
    });
  }
}