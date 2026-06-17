import { NextResponse } from "next/server";
import { readDb } from "@/lib/db";
import { createOrder } from "@/app/actions/db";
import { sendOrderConfirmation } from "@/lib/email";

export async function GET() {
  try {
    const db = await readDb();
    return NextResponse.json(db.orders || []);
  } catch {
    return NextResponse.json({ error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await createOrder(body);

    if (result.success && result.orderId) {
      // Fire confirmation email (non-blocking)
      const db = await readDb();
      const order = db.orders.find((o) => o.id === result.orderId);
      if (order && order.customerEmail) {
        sendOrderConfirmation(order).catch((err) =>
          console.error("Order confirmation email failed:", err)
        );
      }
    }
    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
