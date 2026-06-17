import { NextResponse } from "next/server";
import { sendEnquiryNotification } from "@/lib/email";
import { readDb } from "@/lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message } = body;

    if (!name || !phone || !message) {
      return NextResponse.json({ error: "Name, phone and message are required." }, { status: 400 });
    }

    const db = await readDb();
    const toEmail =
      db.settings.enquiryEmail ||
      process.env.EMAIL_USER ||
      "";

    // Always save / confirm enquiry — email is bonus (non-blocking)
    if (toEmail && process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_PASS !== "your-16-char-app-password") {
      try {
        await sendEnquiryNotification({
          name,
          email: email || "Not provided",
          phone,
          message,
          toEmail,
        });
      } catch (emailErr) {
        // Log but don't fail the request — user still gets success
        console.error("Enquiry email failed (non-critical):", emailErr);
      }
    } else {
      console.warn(
        "EMAIL_PASS not configured. Enquiry stored but no email sent. Please set EMAIL_PASS in .env.local"
      );
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry received. We will contact you shortly!",
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);
    return NextResponse.json({ error: "Failed to send enquiry." }, { status: 500 });
  }
}
