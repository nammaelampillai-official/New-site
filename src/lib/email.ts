import nodemailer from "nodemailer";
import { readDb } from "@/lib/db";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
  image: string;
}

interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  city?: string;
  zip?: string;
  items: OrderItem[];
  total: number;
  status: string;
  shippingMethod: string;
  paymentMethod: string;
  createdAt: string;
}

const STATUS_LABELS: Record<string, { label: string; icon: string; color: string }> = {
  pending:          { label: "Order Received",     icon: "📋", color: "#6B7280" },
  confirmed:        { label: "Order Confirmed",     icon: "✅", color: "#059669" },
  dispatched:       { label: "Dispatched",          icon: "📦", color: "#D97706" },
  shipped:          { label: "Shipped",             icon: "🚚", color: "#2563EB" },
  out_for_delivery: { label: "Out for Delivery",    icon: "🛵", color: "#7C3AED" },
  delivered:        { label: "Delivered",           icon: "🎉", color: "#16A34A" },
  cancelled:        { label: "Cancelled",           icon: "❌", color: "#DC2626" },
};

const TIMELINE_STEPS = ["confirmed", "dispatched", "shipped", "out_for_delivery", "delivered"];

async function getEmailConfig() {
  try {
    const db = await readDb();
    return db.settings?.emailCustomization || {};
  } catch {
    return {};
  }
}

async function brandHeader() {
  const cfg = await getEmailConfig();
  const title = cfg.headerTitle || "Namma Elampillai";
  const subtitle = cfg.headerSubtitle || "Heritage Woven in Silk";
  const primary = cfg.primaryColor || "#D4AF37";
  const bgStart = cfg.headerBgStart || "#4A0E1B";
  const bgEnd = cfg.headerBgEnd || "#8C132E";
  const logo = cfg.emailLogoUrl || "";
  const logoHtml = logo ? `<img src="${logo}" alt="${title}" style="height:48px;margin-bottom:12px;display:inline-block;" />` : "";

  return `
    <div style="background:linear-gradient(135deg,${bgStart},${bgEnd});padding:32px 24px;text-align:center;border-radius:12px 12px 0 0;">
      ${logoHtml}
      <h1 style="color:${primary};font-family:Georgia,serif;font-size:28px;margin:0;letter-spacing:2px;">${title}</h1>
      <p style="color:${primary};opacity:0.8;margin:6px 0 0;font-size:12px;letter-spacing:3px;font-family:Arial,sans-serif;text-transform:uppercase;">${subtitle}</p>
    </div>`;
}

function timelineHtml(status: string) {
  if (status === "cancelled" || status === "pending") return "";
  const currentIdx = TIMELINE_STEPS.indexOf(status);
  return `
    <div style="padding:20px 24px;background:#fffbf5;border-bottom:1px solid #f0e6d3;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
        ${TIMELINE_STEPS.map((step, i) => {
          const done = i <= currentIdx;
          const info = STATUS_LABELS[step];
          return `<div style="text-align:center;flex:1;">
            <div style="width:28px;height:28px;border-radius:50%;margin:0 auto 4px;display:flex;align-items:center;justify-content:center;font-size:12px;background:${done ? "#D4AF37" : "#e5e7eb"};color:${done ? "#fff" : "#9ca3af"};">
              ${done ? "✓" : i + 1}
            </div>
            <div style="font-size:9px;color:${done ? "#4A0E1B" : "#9ca3af"};font-weight:${done ? "bold" : "normal"};font-family:Arial,sans-serif;">${info.label}</div>
          </div>`;
        }).join('<div style="flex:0 0 8px;height:2px;background:#e5e7eb;margin-top:14px;"></div>')}
      </div>
    </div>`;
}

function itemsTable(items: OrderItem[], total: number) {
  return `
    <table style="width:100%;border-collapse:collapse;">
      <thead>
        <tr style="background:#f9fafb;">
          <th style="text-align:left;padding:8px 12px;font-size:11px;color:#6b7280;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Saree</th>
          <th style="text-align:center;padding:8px;font-size:11px;color:#6b7280;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Qty</th>
          <th style="text-align:right;padding:8px 12px;font-size:11px;color:#6b7280;font-family:Arial,sans-serif;text-transform:uppercase;letter-spacing:1px;">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${items.map(item => `
          <tr style="border-top:1px solid #f3f4f6;">
            <td style="padding:10px 12px;font-family:Arial,sans-serif;font-size:13px;color:#1f2937;">${item.name}</td>
            <td style="padding:10px;text-align:center;font-family:Arial,sans-serif;font-size:13px;color:#4b5563;">×${item.quantity}</td>
            <td style="padding:10px 12px;text-align:right;font-family:Arial,sans-serif;font-size:13px;font-weight:bold;color:#1f2937;">₹${(item.price * item.quantity).toLocaleString("en-IN")}</td>
          </tr>`).join("")}
        <tr style="border-top:2px solid #D4AF37;background:#fffbf5;">
          <td colspan="2" style="padding:12px;font-family:Georgia,serif;font-size:14px;font-weight:bold;color:#4A0E1B;">Total Paid</td>
          <td style="padding:12px;text-align:right;font-family:Georgia,serif;font-size:16px;font-weight:bold;color:#4A0E1B;">₹${total.toLocaleString("en-IN")}</td>
        </tr>
      </tbody>
    </table>`;
}

export async function sendOrderConfirmation(order: Order) {
  if (!process.env.EMAIL_USER || !order.customerEmail) return;

  const cfg = await getEmailConfig();
  const header = await brandHeader();
  const subjectTemplate = cfg.orderEmailSubject || "Order Confirmed: {orderId} — Namma Elampillai";
  const subject = subjectTemplate.replace("{orderId}", order.id).replace("{customerName}", order.customerName);

  const html = `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
      ${header}
      <div style="padding:28px 24px 8px;">
        <h2 style="font-family:Georgia,serif;color:#4A0E1B;font-size:22px;margin:0 0 6px;">Order Confirmed! 🎉</h2>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px;">Thank you, <strong>${order.customerName}</strong>! Your order has been placed successfully.</p>
        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:14px 16px;margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span style="color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Order ID</span>
            <span style="color:#4A0E1B;font-weight:bold;font-size:13px;">${order.id}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span style="color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Delivery To</span>
            <span style="color:#1f2937;font-size:13px;">${order.address}${order.city ? ", " + order.city : ""}</span>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span style="color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:1px;">Payment</span>
            <span style="color:#1f2937;font-size:13px;text-transform:uppercase;">${order.paymentMethod}</span>
          </div>
        </div>
      </div>
      ${itemsTable(order.items, order.total)}
      <div style="padding:20px 24px;">
        <p style="color:#6b7280;font-size:13px;text-align:center;">
          Questions? Contact us on 
          <a href="https://wa.me/${process.env.WHATSAPP_NUMBER || "919000000000"}" style="color:#D4AF37;font-weight:bold;">WhatsApp</a>
        </p>
      </div>
      <div style="background:#4A0E1B;padding:16px;text-align:center;">
        <p style="color:rgba(255,255,255,0.5);font-size:11px;margin:0;font-family:Arial,sans-serif;">© 2026 Namma Elampillai · Elampillai, Salem District, Tamil Nadu</p>
      </div>
    </div>`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || `"Namma Elampillai" <${process.env.EMAIL_USER}>`,
    to: order.customerEmail,
    subject,
    html,
  });
}

export async function sendStatusUpdate(order: Order, newStatus: string) {
  if (!process.env.EMAIL_USER || !order.customerEmail) return;

  const statusInfo = STATUS_LABELS[newStatus] || { label: newStatus, icon: "📋", color: "#4A0E1B" };
  const cfg = await getEmailConfig();
  const header = await brandHeader();
  const subjectTemplate = cfg.statusEmailSubject || "{statusIcon} Order {statusLabel}: {orderId} — Namma Elampillai";
  const subject = subjectTemplate
    .replace("{orderId}", order.id)
    .replace("{statusLabel}", statusInfo.label)
    .replace("{statusIcon}", statusInfo.icon);

  const html = `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
      ${header}
      ${timelineHtml(newStatus)}
      <div style="padding:28px 24px 8px;">
        <div style="text-align:center;margin-bottom:20px;">
          <div style="font-size:48px;margin-bottom:8px;">${statusInfo.icon}</div>
          <h2 style="font-family:Georgia,serif;color:#4A0E1B;font-size:24px;margin:0 0 8px;">${statusInfo.label}</h2>
          <p style="color:#6b7280;font-size:14px;margin:0;">Hi <strong>${order.customerName}</strong>, your order status has been updated.</p>
        </div>
        <div style="background:#fffbf5;border:2px solid #D4AF37;border-radius:8px;padding:16px;text-align:center;margin-bottom:20px;">
          <p style="color:#4A0E1B;font-size:13px;margin:0 0 4px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;">Order Reference</p>
          <p style="color:#4A0E1B;font-family:Georgia,serif;font-size:20px;font-weight:bold;margin:0;">${order.id}</p>
        </div>
        ${newStatus === "cancelled" ? `
          <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:14px;margin-bottom:20px;">
            <p style="color:#991b1b;font-size:13px;margin:0;">Your order has been cancelled. If this was unexpected, please contact us immediately on WhatsApp.</p>
          </div>` : ""}
        ${newStatus === "delivered" ? `
          <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;padding:14px;margin-bottom:20px;">
            <p style="color:#166534;font-size:13px;margin:0;">🙏 Thank you for shopping with us! We hope you love your saree. Please share your experience on Instagram and tag us <strong>@NammaElampillai</strong></p>
          </div>` : ""}
      </div>
      ${itemsTable(order.items, order.total)}
      <div style="padding:20px 24px;">
        <p style="color:#6b7280;font-size:13px;text-align:center;">
          Need help? <a href="https://wa.me/${process.env.WHATSAPP_NUMBER || "919000000000"}" style="color:#D4AF37;font-weight:bold;">Chat on WhatsApp</a>
        </p>
      </div>
      <div style="background:#4A0E1B;padding:16px;text-align:center;">
        <p style="color:rgba(255,255,255,0.5);font-size:11px;margin:0;">© 2026 Namma Elampillai · Elampillai, Salem District, Tamil Nadu</p>
      </div>
    </div>`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || `"Namma Elampillai" <${process.env.EMAIL_USER}>`,
    to: order.customerEmail,
    subject,
    html,
  });
}

export async function sendEnquiryNotification(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
  toEmail: string;
}) {
  if (!process.env.EMAIL_USER) return;

  const cfg = await getEmailConfig();
  const header = await brandHeader();
  const subjectTemplate = cfg.enquiryEmailSubject || "New Enquiry from {name} — Namma Elampillai";
  const subject = subjectTemplate.replace("{name}", data.name).replace("{email}", data.email);

  const html = `
    <div style="max-width:560px;margin:0 auto;font-family:Arial,sans-serif;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
      ${header}
      <div style="padding:24px;">
        <h2 style="font-family:Georgia,serif;color:#4A0E1B;margin:0 0 16px;">New Enquiry Received 📩</h2>
        <table style="width:100%;">
          ${[
            ["Name", data.name],
            ["Email", data.email],
            ["Phone", data.phone],
          ].map(([k, v]) => `<tr><td style="padding:6px 0;color:#6b7280;font-size:12px;text-transform:uppercase;letter-spacing:1px;width:90px;">${k}</td><td style="padding:6px 0;color:#1f2937;font-size:14px;font-weight:bold;">${v}</td></tr>`).join("")}
        </table>
        <div style="margin-top:16px;padding:14px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;">
          <p style="color:#374151;font-size:14px;margin:0;line-height:1.6;">${data.message}</p>
        </div>
        <p style="color:#9ca3af;font-size:11px;margin-top:16px;">Received on ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} IST</p>
      </div>
    </div>`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || `"Namma Elampillai" <${process.env.EMAIL_USER}>`,
    to: data.toEmail,
    replyTo: data.email,
    subject,
    html,
  });
}

export async function sendNewOrderNotificationToOwner(order: Order, toEmail: string) {
  if (!process.env.EMAIL_USER) return;

  const header = await brandHeader();

  const html = `
    <div style="max-width:600px;margin:0 auto;font-family:Arial,sans-serif;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);">
      ${header}
      <div style="padding:28px 24px 8px;">
        <h2 style="font-family:Georgia,serif;color:#4A0E1B;font-size:22px;margin:0 0 6px;">New Saree Order Received! 🛍️</h2>
        <p style="color:#6b7280;font-size:14px;margin:0 0 20px;">Master Weaver, a new order has been authorized on the website.</p>
        <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:14px 16px;margin-bottom:20px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;border-bottom:1px solid #eee;padding-bottom:6px;">
            <span style="color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-family:Arial,sans-serif;">Order ID</span>
            <span style="color:#4A0E1B;font-weight:bold;font-size:13px;font-family:Arial,sans-serif;">${order.id}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;border-bottom:1px solid #eee;padding-bottom:6px;">
            <span style="color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-family:Arial,sans-serif;">Customer</span>
            <span style="color:#1f2937;font-size:13px;font-family:Arial,sans-serif;"><strong>${order.customerName}</strong> (${order.customerPhone})</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;border-bottom:1px solid #eee;padding-bottom:6px;">
            <span style="color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-family:Arial,sans-serif;">Email</span>
            <span style="color:#1f2937;font-size:13px;font-family:Arial,sans-serif;">${order.customerEmail || "Not provided"}</span>
          </div>
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;border-bottom:1px solid #eee;padding-bottom:6px;">
            <span style="color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-family:Arial,sans-serif;">Delivery To</span>
            <span style="color:#1f2937;font-size:13px;font-family:Arial,sans-serif;">${order.address}${order.city ? ", " + order.city : ""} - ${order.zip || ""}</span>
          </div>
          <div style="display:flex;justify-content:space-between;padding-bottom:4px;">
            <span style="color:#6b7280;font-size:11px;text-transform:uppercase;letter-spacing:1px;font-family:Arial,sans-serif;">Payment & Shipping</span>
            <span style="color:#1f2937;font-size:13px;font-family:Arial,sans-serif;text-transform:uppercase;">${order.paymentMethod} / ${order.shippingMethod}</span>
          </div>
        </div>
      </div>
      ${itemsTable(order.items, order.total)}
      <div style="background:#4A0E1B;padding:16px;text-align:center;">
        <p style="color:rgba(255,255,255,0.5);font-size:11px;margin:0;font-family:Arial,sans-serif;">Namma Elampillai Store Order Notification</p>
      </div>
    </div>`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM || `"Namma Elampillai" <${process.env.EMAIL_USER}>`,
    to: toEmail,
    subject: `🚨 NEW ORDER RECEIVED: ${order.id} (₹${order.total.toLocaleString("en-IN")})`,
    html,
  });
}
