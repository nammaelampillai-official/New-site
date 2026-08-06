import fs from "fs/promises";
import path from "path";

const dbPath = path.join(process.cwd(), "src", "data", "db.json");

export interface Database {
  settings: {
    whatsAppNumber: string;
    logoText: string;
    heroTitle: string;
    heroTitleHighlight: string;
    heroSubtitle: string;
    heroDescription: string;
    heroImage?: string;
    marqueeTexts: Array<{ label: string; href: string }>;
    copyrightText: string;
    instagram: string;
    facebook: string;
    pinterest: string;
    youtube?: string;
    twitter?: string;
    youtubeVideoIds?: string[];
    enquiryEmail?: string;
    sectionVisibility?: {
      showResellers: boolean;
      showReviews: boolean;
      showBlog: boolean;
      showNewsletter: boolean;
      showFAQ: boolean;
      showSocialHub: boolean;
      showGallery: boolean;
    };
    emailCustomization?: {
      headerTitle?: string;
      headerSubtitle?: string;
      primaryColor?: string;
      headerBgStart?: string;
      headerBgEnd?: string;
      orderEmailSubject?: string;
      statusEmailSubject?: string;
      enquiryEmailSubject?: string;
      emailLogoUrl?: string;
    };
    themeCustomization?: {
      primaryColor?: string;
      primaryDarkColor?: string;
      lightBgColor?: string;
      darkBgColor?: string;
      customPageColors?: Record<string, { primary?: string; bg?: string }>;
    };
  };
  products: Array<{
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    badge: string;
    description: string;
    isLive: boolean;
    isTrending: boolean;
    isExclusive: boolean;
  }>;
  categories: Array<{ id: number; name: string; color: string; textColor: string }>;
  banners: Array<{
    id: string;
    title: string;
    subtitle: string;
    desc: string;
    image: string;
    theme: string;
    buttonColor: string;
    path?: string;
    isActive?: boolean;
  }>;
  orders: Array<{
    id: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    address: string;
    city: string;
    zip: string;
    items: Array<{ name: string; quantity: number; price: number; image: string }>;
    total: number;
    status: string;
    shippingMethod: string;
    paymentMethod: string;
    createdAt: string;
    updatedAt: string;
  }>;
  faqs: Array<{ id: number; q: string; a: string }>;
  reviews: Array<{ id: number; name: string; location: string; text: string; rating: number }>;
  heritageStats: Array<{ id: number; value: string; label: string }>;
  heritageContent: {
    title: string;
    titleHighlight: string;
    intro: string;
    paragraphs: string[];
  };
  galleryItems: Array<{
    id: number;
    title: string;
    category: string;
    image: string;
    desc: string;
    gridSpan: string;
  }>;
  blogs: Array<{
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    image: string;
    author: string;
    tags: string[];
    isPublished: boolean;
    createdAt: string;
  }>;
  pages: Array<{
    id: number;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    heroImage: string;
    isPublished: boolean;
    showInNav: boolean;
    metaTitle: string;
    metaDesc: string;
    createdAt: string;
  }>;
  subscribers: Array<{
    id: number;
    email: string;
    createdAt: string;
  }>;
  resellersContent: {
    title: string;
    titleHighlight: string;
    subtitle: string;
    description: string;
    features: Array<{ icon: string; title: string; desc: string }>;
    ctaText: string;
    ctaNote: string;
  };
}

const DEFAULT_SECTION_VISIBILITY = {
  showResellers: true,
  showReviews: true,
  showBlog: true,
  showNewsletter: true,
  showFAQ: true,
  showSocialHub: true,
  showGallery: true,
};

const DEFAULT_RESELLERS_CONTENT = {
  title: "Become a",
  titleHighlight: "Reseller Partner",
  subtitle: "Bulk & Wholesale",
  description:
    "Join our exclusive reseller network and bring the heritage of Elampillai silk to your city. We offer competitive wholesale pricing, authentic quality, and dedicated support.",
  features: [
    { icon: "📦", title: "Bulk Pricing", desc: "Special wholesale rates for orders above 10 sarees" },
    { icon: "🚚", title: "Direct Dispatch", desc: "Factory-to-door shipping across India" },
    { icon: "🤝", title: "Dedicated Support", desc: "Personal account manager on WhatsApp" },
    { icon: "🏆", title: "Authenticity", desc: "Silk Mark certified, 100% genuine products" },
  ],
  ctaText: "Enquire on WhatsApp",
  ctaNote: "Minimum order: 10 sarees. Custom branding available.",
};

export async function readDb(): Promise<Database> {
  try {
    const fileContent = await fs.readFile(dbPath, "utf-8");
    const data = JSON.parse(fileContent) as Database;
    // Ensure optional arrays / objects exist
    if (!data.orders) data.orders = [];
    if (!data.blogs) data.blogs = [];
    if (!data.galleryItems) data.galleryItems = [];
    if (!data.pages) data.pages = [];
    if (!data.subscribers) data.subscribers = [];
    if (!data.resellersContent) data.resellersContent = DEFAULT_RESELLERS_CONTENT;
    if (!data.settings.sectionVisibility) data.settings.sectionVisibility = DEFAULT_SECTION_VISIBILITY;
    return data;
  } catch (error) {
    console.error("Error reading database file", error);
    throw new Error("Could not read local JSON database.");
  }
}

export async function writeDb(data: Database): Promise<void> {
  try {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), "utf-8");
  } catch (error) {
    console.error("Error writing to database file", error);
    throw new Error("Could not write to local JSON database.");
  }
}
