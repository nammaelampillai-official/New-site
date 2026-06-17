"use server";

import { readDb, writeDb, Database } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { sendStatusUpdate, sendOrderConfirmation, sendNewOrderNotificationToOwner } from "@/lib/email";

// ─────────────────────────────────────────────
// 1. Settings
// ─────────────────────────────────────────────
export async function updateSettings(settingsData: Partial<Database["settings"]>) {
  try {
    const db = await readDb();
    db.settings = { ...db.settings, ...settingsData };
    await writeDb(db);
    revalidatePath("/");
    revalidatePath("/admin/settings");
    return { success: true, message: "Settings updated successfully" };
  } catch (error) {
    console.error("Failed to update settings", error);
    return { success: false, error: "Failed to update settings" };
  }
}

// ─────────────────────────────────────────────
// 2. Products
// ─────────────────────────────────────────────
export async function saveProduct(productData: {
  id?: number;
  name: string;
  price: number;
  image: string;
  category: string;
  badge: string;
  description: string;
  isLive: boolean;
  isTrending: boolean;
  isExclusive: boolean;
}) {
  try {
    const db = await readDb();
    if (productData.id) {
      const index = db.products.findIndex((p) => p.id === productData.id);
      if (index !== -1) {
        db.products[index] = { ...db.products[index], ...productData, id: productData.id };
      } else {
        return { success: false, error: "Product not found" };
      }
    } else {
      const newId = db.products.length > 0 ? Math.max(...db.products.map((p) => p.id)) + 1 : 1;
      db.products.push({
        id: newId,
        name: productData.name,
        price: Number(productData.price),
        image: productData.image || "/hero-saree.png",
        category: productData.category,
        badge: productData.badge || "",
        description: productData.description || "",
        isLive: Boolean(productData.isLive),
        isTrending: Boolean(productData.isTrending),
        isExclusive: Boolean(productData.isExclusive),
      });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/collections"); revalidatePath("/admin/products");
    return { success: true, message: "Product saved successfully" };
  } catch (error) {
    console.error("Failed to save product", error);
    return { success: false, error: "Failed to save product" };
  }
}

export async function deleteProduct(id: number) {
  try {
    const db = await readDb();
    db.products = db.products.filter((p) => p.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/collections"); revalidatePath("/admin/products");
    return { success: true, message: "Product deleted successfully" };
  } catch (error) {
    console.error("Failed to delete product", error);
    return { success: false, error: "Failed to delete product" };
  }
}

// ─────────────────────────────────────────────
// 3. FAQs
// ─────────────────────────────────────────────
export async function saveFaq(faqData: { id?: number; q: string; a: string }) {
  try {
    const db = await readDb();
    if (faqData.id) {
      const index = db.faqs.findIndex((f) => f.id === faqData.id);
      if (index !== -1) db.faqs[index] = { id: faqData.id, q: faqData.q, a: faqData.a };
      else return { success: false, error: "FAQ not found" };
    } else {
      const newId = db.faqs.length > 0 ? Math.max(...db.faqs.map((f) => f.id)) + 1 : 1;
      db.faqs.push({ id: newId, q: faqData.q, a: faqData.a });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/faq"); revalidatePath("/admin/faqs");
    return { success: true, message: "FAQ saved successfully" };
  } catch (error) {
    console.error("Failed to save FAQ", error);
    return { success: false, error: "Failed to save FAQ" };
  }
}

export async function deleteFaq(id: number) {
  try {
    const db = await readDb();
    db.faqs = db.faqs.filter((f) => f.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/faq"); revalidatePath("/admin/faqs");
    return { success: true, message: "FAQ deleted successfully" };
  } catch (error) {
    console.error("Failed to delete FAQ", error);
    return { success: false, error: "Failed to delete FAQ" };
  }
}

// ─────────────────────────────────────────────
// 4. Banners (unlimited add/edit/delete)
// ─────────────────────────────────────────────
export async function saveBanner(bannerData: {
  id?: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  theme: string;
  buttonColor: string;
  path?: string;
  isActive?: boolean;
}) {
  try {
    const db = await readDb();
    if (bannerData.id) {
      const index = db.banners.findIndex((b) => b.id === bannerData.id);
      if (index !== -1) {
        db.banners[index] = { ...db.banners[index], ...bannerData, id: bannerData.id };
      } else {
        return { success: false, error: "Banner not found" };
      }
    } else {
      const slug = bannerData.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
      const newId = `banner-${slug}-${Date.now()}`;
      db.banners.push({
        id: newId,
        title: bannerData.title,
        subtitle: bannerData.subtitle || "",
        desc: bannerData.desc || "",
        image: bannerData.image || "/hero-saree.png",
        theme: bannerData.theme || "from-[#4A0E1B] via-[#730F23] to-[#8C132E]",
        buttonColor: bannerData.buttonColor || "bg-[#D4AF37] hover:bg-[#C59B27] !text-slate-950 font-bold",
        path: bannerData.path || `/offers/${slug}`,
        isActive: bannerData.isActive !== false,
      });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/banners");
    return { success: true, message: "Banner saved successfully" };
  } catch (error) {
    console.error("Failed to save banner", error);
    return { success: false, error: "Failed to save banner" };
  }
}

export async function deleteBanner(id: string) {
  try {
    const db = await readDb();
    db.banners = db.banners.filter((b) => b.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/banners");
    return { success: true, message: "Banner deleted successfully" };
  } catch (error) {
    console.error("Failed to delete banner", error);
    return { success: false, error: "Failed to delete banner" };
  }
}

// ─────────────────────────────────────────────
// 5. Heritage
// ─────────────────────────────────────────────
export async function updateHeritage(data: { content: Database["heritageContent"]; stats: Database["heritageStats"] }) {
  try {
    const db = await readDb();
    db.heritageContent = data.content;
    db.heritageStats = data.stats;
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/heritage"); revalidatePath("/admin");
    return { success: true, message: "Heritage content updated successfully" };
  } catch (error) {
    console.error("Failed to update heritage content", error);
    return { success: false, error: "Failed to update heritage content" };
  }
}

// ─────────────────────────────────────────────
// 6. Categories
// ─────────────────────────────────────────────
export async function saveCategory(categoryData: { id?: number; name: string; color?: string; textColor?: string }) {
  try {
    const db = await readDb();
    if (categoryData.id) {
      const index = db.categories.findIndex((c) => c.id === categoryData.id);
      if (index !== -1) {
        db.categories[index] = {
          ...db.categories[index],
          name: categoryData.name,
          color: categoryData.color || db.categories[index].color,
          textColor: categoryData.textColor || db.categories[index].textColor,
        };
      }
    } else {
      const newId = db.categories.length > 0 ? Math.max(...db.categories.map((c) => c.id)) + 1 : 1;
      db.categories.push({
        id: newId,
        name: categoryData.name,
        color: categoryData.color || "bg-gradient-to-br from-neutral-800 to-neutral-900",
        textColor: categoryData.textColor || "text-white",
      });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/collections"); revalidatePath("/admin/settings"); revalidatePath("/admin/products");
    return { success: true, message: "Category saved successfully" };
  } catch (error) {
    console.error("Failed to save category", error);
    return { success: false, error: "Failed to save category" };
  }
}

export async function deleteCategory(id: number) {
  try {
    const db = await readDb();
    db.categories = db.categories.filter((c) => c.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/collections"); revalidatePath("/admin/settings"); revalidatePath("/admin/products");
    return { success: true, message: "Category deleted successfully" };
  } catch (error) {
    console.error("Failed to delete category", error);
    return { success: false, error: "Failed to delete category" };
  }
}

// ─────────────────────────────────────────────
// 7. Gallery Items
// ─────────────────────────────────────────────
export async function saveGalleryItem(galleryData: { id?: number; title: string; category: string; image: string; desc: string; gridSpan?: string }) {
  try {
    const db = await readDb();
    if (!db.galleryItems) db.galleryItems = [];
    if (galleryData.id) {
      const index = db.galleryItems.findIndex((g) => g.id === galleryData.id);
      if (index !== -1) {
        db.galleryItems[index] = { ...db.galleryItems[index], ...galleryData, id: galleryData.id, gridSpan: galleryData.gridSpan || db.galleryItems[index].gridSpan || "h-[240px]" };
      } else return { success: false, error: "Gallery item not found" };
    } else {
      const newId = db.galleryItems.length > 0 ? Math.max(...db.galleryItems.map((g) => g.id)) + 1 : 1;
      db.galleryItems.push({ id: newId, title: galleryData.title, category: galleryData.category, image: galleryData.image || "/hero-saree.png", desc: galleryData.desc || "", gridSpan: galleryData.gridSpan || "h-[240px]" });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/gallery");
    return { success: true, message: "Gallery item saved successfully" };
  } catch (error) {
    console.error("Failed to save gallery item", error);
    return { success: false, error: "Failed to save gallery item" };
  }
}

export async function deleteGalleryItem(id: number) {
  try {
    const db = await readDb();
    db.galleryItems = db.galleryItems.filter((g) => g.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/gallery");
    return { success: true, message: "Gallery item deleted successfully" };
  } catch (error) {
    console.error("Failed to delete gallery item", error);
    return { success: false, error: "Failed to delete gallery item" };
  }
}

// ─────────────────────────────────────────────
// 8. Orders
// ─────────────────────────────────────────────
export async function createOrder(orderData: Omit<Database["orders"][0], "id" | "createdAt" | "updatedAt">) {
  try {
    const db = await readDb();
    const newId = `NE-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const now = new Date().toISOString();
    const order = { ...orderData, id: newId, status: "confirmed", createdAt: now, updatedAt: now };
    db.orders.push(order);
    await writeDb(db);
    revalidatePath("/admin/orders");

    // Send order notifications (non-blocking)
    const toEmail = db.settings.enquiryEmail || process.env.EMAIL_USER || "";
    
    // Customer receipt
    if (order.customerEmail) {
      sendOrderConfirmation(order).catch((err) => {
        console.error("Order confirmation email failed (non-critical):", err);
      });
    }

    // Owner notification
    if (toEmail) {
      sendNewOrderNotificationToOwner(order, toEmail).catch((err) => {
        console.error("Owner order notification failed (non-critical):", err);
      });
    }

    return { success: true, orderId: newId };
  } catch (error) {
    console.error("Failed to create order", error);
    return { success: false, error: "Failed to create order" };
  }
}

export async function updateOrderStatus(orderId: string, newStatus: string) {
  try {
    const db = await readDb();
    const index = db.orders.findIndex((o) => o.id === orderId);
    if (index === -1) return { success: false, error: "Order not found" };

    db.orders[index].status = newStatus;
    db.orders[index].updatedAt = new Date().toISOString();
    await writeDb(db);
    revalidatePath("/admin/orders");

    // Send status email to the customer
    const order = db.orders[index];
    if (order.customerEmail) {
      try {
        await sendStatusUpdate(order, newStatus);
      } catch (emailErr) {
        console.error("Email send failed (non-critical):", emailErr);
      }
    }

    return { success: true, message: `Order status updated to ${newStatus}` };
  } catch (error) {
    console.error("Failed to update order status", error);
    return { success: false, error: "Failed to update order status" };
  }
}

// ─────────────────────────────────────────────
// 9. Blogs
// ─────────────────────────────────────────────
export async function saveBlog(blogData: {
  id?: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  author: string;
  tags: string[];
  isPublished: boolean;
}) {
  try {
    const db = await readDb();
    if (!db.blogs) db.blogs = [];

    const now = new Date().toISOString();
    if (blogData.id) {
      const index = db.blogs.findIndex((b) => b.id === blogData.id);
      if (index !== -1) {
        db.blogs[index] = { ...db.blogs[index], ...blogData, id: blogData.id };
      } else return { success: false, error: "Blog not found" };
    } else {
      const newId = db.blogs.length > 0 ? Math.max(...db.blogs.map((b) => b.id)) + 1 : 1;
      db.blogs.push({ id: newId, ...blogData, createdAt: now });
    }
    await writeDb(db);
    revalidatePath("/blogs"); revalidatePath("/admin/blogs"); revalidatePath("/");
    return { success: true, message: "Blog saved successfully" };
  } catch (error) {
    console.error("Failed to save blog", error);
    return { success: false, error: "Failed to save blog" };
  }
}

export async function deleteBlog(id: number) {
  try {
    const db = await readDb();
    db.blogs = db.blogs.filter((b) => b.id !== id);
    await writeDb(db);
    revalidatePath("/blogs"); revalidatePath("/admin/blogs"); revalidatePath("/");
    return { success: true, message: "Blog deleted successfully" };
  } catch (error) {
    console.error("Failed to delete blog", error);
    return { success: false, error: "Failed to delete blog" };
  }
}

// ─────────────────────────────────────────────
// 10. Reviews
// ─────────────────────────────────────────────
export async function saveReview(reviewData: { id?: number; name: string; location: string; text: string; rating: number }) {
  try {
    const db = await readDb();
    if (reviewData.id) {
      const index = db.reviews.findIndex((r) => r.id === reviewData.id);
      if (index !== -1) {
        db.reviews[index] = { id: reviewData.id, name: reviewData.name, location: reviewData.location, text: reviewData.text, rating: reviewData.rating };
      } else return { success: false, error: "Review not found" };
    } else {
      const newId = db.reviews.length > 0 ? Math.max(...db.reviews.map((r) => r.id)) + 1 : 1;
      db.reviews.push({ id: newId, name: reviewData.name, location: reviewData.location, text: reviewData.text, rating: reviewData.rating });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/reviews");
    return { success: true, message: "Review saved successfully" };
  } catch (error) {
    console.error("Failed to save review", error);
    return { success: false, error: "Failed to save review" };
  }
}

export async function deleteReview(id: number) {
  try {
    const db = await readDb();
    db.reviews = db.reviews.filter((r) => r.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/reviews");
    return { success: true, message: "Review deleted successfully" };
  } catch (error) {
    console.error("Failed to delete review", error);
    return { success: false, error: "Failed to delete review" };
  }
}

// ─────────────────────────────────────────────
// 11. Custom Pages
// ─────────────────────────────────────────────
export async function savePage(pageData: {
  id?: number;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  heroImage: string;
  isPublished: boolean;
  showInNav: boolean;
  metaTitle: string;
  metaDesc: string;
}) {
  try {
    const db = await readDb();
    if (!db.pages) db.pages = [];
    const now = new Date().toISOString();
    if (pageData.id) {
      const index = db.pages.findIndex((p) => p.id === pageData.id);
      if (index !== -1) {
        db.pages[index] = { ...db.pages[index], ...pageData, id: pageData.id };
      } else return { success: false, error: "Page not found" };
    } else {
      const newId = db.pages.length > 0 ? Math.max(...db.pages.map((p) => p.id)) + 1 : 1;
      db.pages.push({ id: newId, ...pageData, createdAt: now });
    }
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/pages"); revalidatePath(`/${pageData.slug}`);
    return { success: true, message: "Page saved successfully" };
  } catch (error) {
    console.error("Failed to save page", error);
    return { success: false, error: "Failed to save page" };
  }
}

export async function deletePage(id: number) {
  try {
    const db = await readDb();
    db.pages = db.pages.filter((p) => p.id !== id);
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/pages");
    return { success: true, message: "Page deleted successfully" };
  } catch (error) {
    console.error("Failed to delete page", error);
    return { success: false, error: "Failed to delete page" };
  }
}

// ─────────────────────────────────────────────
// 12. Newsletter Subscribers
// ─────────────────────────────────────────────
export async function deleteSubscriber(id: number) {
  try {
    const db = await readDb();
    db.subscribers = db.subscribers.filter((s) => s.id !== id);
    await writeDb(db);
    revalidatePath("/admin/subscribers");
    return { success: true, message: "Subscriber removed" };
  } catch (error) {
    console.error("Failed to delete subscriber", error);
    return { success: false, error: "Failed to delete subscriber" };
  }
}

// ─────────────────────────────────────────────
// 13. Resellers Content
// ─────────────────────────────────────────────
export async function updateResellersContent(data: Database["resellersContent"]) {
  try {
    const db = await readDb();
    db.resellersContent = data;
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/settings");
    return { success: true, message: "Resellers content updated" };
  } catch (error) {
    console.error("Failed to update resellers content", error);
    return { success: false, error: "Failed to update resellers content" };
  }
}

// ─────────────────────────────────────────────
// 14. Section Visibility
// ─────────────────────────────────────────────
export async function updateSectionVisibility(visibility: Database["settings"]["sectionVisibility"]) {
  try {
    const db = await readDb();
    db.settings.sectionVisibility = visibility;
    await writeDb(db);
    revalidatePath("/"); revalidatePath("/admin/settings");
    return { success: true, message: "Section visibility updated" };
  } catch (error) {
    console.error("Failed to update section visibility", error);
    return { success: false, error: "Failed to update section visibility" };
  }
}
