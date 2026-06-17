import { readDb } from "@/lib/db";
import { updateSettings, updateResellersContent } from "@/app/actions/db";
import CategoryManager from "./CategoryManager";
import { Mail, Settings as SettingsIcon, HelpCircle, Eye, EyeOff, LayoutGrid } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const db = await readDb();
  const settings = db.settings;
  const resellers = db.resellersContent;

  // Server Action handler to process settings form submissions
  async function handleSettingsSubmit(formData: FormData) {
    "use server";

    const logoText = formData.get("logoText") as string;
    const whatsAppNumber = formData.get("whatsAppNumber") as string;
    const copyrightText = formData.get("copyrightText") as string;
    const instagram = formData.get("instagram") as string;
    const facebook = formData.get("facebook") as string;
    const pinterest = formData.get("pinterest") as string;
    const youtube = formData.get("youtube") as string;
    const twitter = formData.get("twitter") as string;
    const enquiryEmail = formData.get("enquiryEmail") as string;

    const heroTitle = formData.get("heroTitle") as string;
    const heroTitleHighlight = formData.get("heroTitleHighlight") as string;
    const heroSubtitle = formData.get("heroSubtitle") as string;
    const heroDescription = formData.get("heroDescription") as string;
    const heroImage = formData.get("heroImage") as string;

    // Toggles for Section Visibility
    const showResellers = formData.get("showResellers") === "on";
    const showReviews = formData.get("showReviews") === "on";
    const showBlog = formData.get("showBlog") === "on";
    const showNewsletter = formData.get("showNewsletter") === "on";
    const showFAQ = formData.get("showFAQ") === "on";
    const showSocialHub = formData.get("showSocialHub") === "on";
    const showGallery = formData.get("showGallery") === "on";

    // Read marquee inputs
    const marquee1Label = formData.get("marquee1Label") as string;
    const marquee2Label = formData.get("marquee2Label") as string;
    const marquee3Label = formData.get("marquee3Label") as string;
    const marquee4Label = formData.get("marquee4Label") as string;

    const marqueeTexts = [
      { label: marquee1Label || "Seer Sarees", href: "#" },
      { label: marquee2Label || "Relatives Collection", href: "#" },
      { label: marquee3Label || "Free Shipping Orders Over ₹1000", href: "#" },
      { label: marquee4Label || "Today's Offers", href: "#" },
    ].filter((m) => m.label.trim() !== "");

    await updateSettings({
      logoText,
      whatsAppNumber,
      copyrightText,
      instagram,
      facebook,
      pinterest,
      youtube,
      twitter,
      enquiryEmail,
      heroTitle,
      heroTitleHighlight,
      heroSubtitle,
      heroDescription,
      heroImage: heroImage || "/hero-saree.png",
      marqueeTexts,
      sectionVisibility: {
        showResellers,
        showReviews,
        showBlog,
        showNewsletter,
        showFAQ,
        showSocialHub,
        showGallery,
      }
    });
  }

  // Server Action handler to process resellers content submissions
  async function handleResellersSubmit(formData: FormData) {
    "use server";

    const title = formData.get("resellerTitle") as string;
    const titleHighlight = formData.get("resellerTitleHighlight") as string;
    const subtitle = formData.get("resellerSubtitle") as string;
    const description = formData.get("resellerDescription") as string;

    const f1Icon = formData.get("f1Icon") as string;
    const f1Title = formData.get("f1Title") as string;
    const f1Desc = formData.get("f1Desc") as string;

    const f2Icon = formData.get("f2Icon") as string;
    const f2Title = formData.get("f2Title") as string;
    const f2Desc = formData.get("f2Desc") as string;

    const f3Icon = formData.get("f3Icon") as string;
    const f3Title = formData.get("f3Title") as string;
    const f3Desc = formData.get("f3Desc") as string;

    const f4Icon = formData.get("f4Icon") as string;
    const f4Title = formData.get("f4Title") as string;
    const f4Desc = formData.get("f4Desc") as string;

    const ctaText = formData.get("resellerCtaText") as string;
    const ctaNote = formData.get("resellerCtaNote") as string;

    await updateResellersContent({
      title,
      titleHighlight,
      subtitle,
      description,
      features: [
        { icon: f1Icon || "📦", title: f1Title || "Bulk Pricing", desc: f1Desc || "" },
        { icon: f2Icon || "🚚", title: f2Title || "Direct Dispatch", desc: f2Desc || "" },
        { icon: f3Icon || "🤝", title: f3Title || "Dedicated Support", desc: f3Desc || "" },
        { icon: f4Icon || "🏆", title: f4Title || "Authenticity", desc: f4Desc || "" },
      ],
      ctaText,
      ctaNote,
    });
  }

  const visibility = settings.sectionVisibility || {
    showResellers: true,
    showReviews: true,
    showBlog: true,
    showNewsletter: true,
    showFAQ: true,
    showSocialHub: true,
    showGallery: true
  };

  return (
    <div className="space-y-8 font-sans pb-16">
      <div>
        <h1 className="font-serif text-3xl text-slate-800 font-bold">Global Settings</h1>
        <p className="text-slate-500 text-sm mt-1">
          Configure announce marquees, contact support channels, website section visibility flags, social accounts, and SMTP email profiles.
        </p>
      </div>

      {/* SMTP Configuration Help Panel */}
      <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-xl p-6 flex flex-col md:flex-row items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0 text-amber-700">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div className="space-y-2 text-slate-700 text-xs">
          <h4 className="font-bold text-slate-800 text-sm">Gmail SMTP Server Integration Guidelines</h4>
          <p className="leading-relaxed">
            Transactional messages (enquiry notifications and order confirmations) use Google Mail. To permit transmission:
          </p>
          <ol className="list-decimal pl-4 space-y-1">
            <li>Ensure your target Gmail account has <strong className="text-amber-800">2-Step Verification</strong> enabled.</li>
            <li>Go to: <strong className="text-slate-800">Google Account → Security → 2-Step Verification → App Passwords</strong>.</li>
            <li>Generate a new App Password named <strong className="text-slate-800">"Mail"</strong>.</li>
            <li>Create or edit the file <strong className="font-mono text-slate-900 bg-slate-100 px-1 py-0.5 rounded">.env.local</strong> in the root folder, and set:
              <br />
              <code className="font-mono bg-slate-100 text-amber-850 px-1 py-0.5 rounded block my-1">
                EMAIL_USER=info.nammaelampillai@gmail.com
                <br />
                EMAIL_PASS=your-16-char-app-password
              </code>
            </li>
          </ol>
        </div>
      </div>

      <form action={handleSettingsSubmit} className="space-y-8">
        
        {/* Basic Brand & Enquiry Settings */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-primary" />
            <div>
              <h3 className="font-serif text-lg text-slate-800 font-bold">Brand & Contact Channels</h3>
              <p className="text-slate-400 text-xs mt-0.5">Essential parameters including logo labels, WhatsApp support and enquiry email routing.</p>
            </div>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Logo Brand Text</label>
              <input 
                type="text" 
                name="logoText"
                defaultValue={settings.logoText}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">WhatsApp Support Number</label>
              <input 
                type="text" 
                name="whatsAppNumber"
                defaultValue={settings.whatsAppNumber}
                placeholder="e.g. 919025816997"
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Include country code without symbols (e.g. 91 for India)</span>
            </div>
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Enquiry & Intimation Email</label>
              <input 
                type="email" 
                name="enquiryEmail"
                defaultValue={settings.enquiryEmail || "info.nammaelampillai@gmail.com"}
                placeholder="info.nammaelampillai@gmail.com"
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
              <span className="text-[10px] text-slate-400 mt-1 block">Receives notification of enquiries and purchases</span>
            </div>
          </div>
        </div>

        {/* Section Visibility Toggles */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center gap-2">
            <LayoutGrid className="w-5 h-5 text-primary" />
            <div>
              <h3 className="font-serif text-lg text-slate-800 font-bold">Homepage Section Visibility</h3>
              <p className="text-slate-400 text-xs mt-0.5">Toggle which blocks are displayed or hidden on the storefront landing page.</p>
            </div>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showResellers"
                defaultChecked={visibility.showResellers}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Resellers Section</span>
                <span className="text-[9px] text-slate-400">Wholesale corner block</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showReviews"
                defaultChecked={visibility.showReviews}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Reviews Block</span>
                <span className="text-[9px] text-slate-400">Words of Grace slider</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showBlog"
                defaultChecked={visibility.showBlog}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Journal Blogs</span>
                <span className="text-[9px] text-slate-400">Stories from Loom list</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showNewsletter"
                defaultChecked={visibility.showNewsletter}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Newsletter Banner</span>
                <span className="text-[9px] text-slate-400">Inner Circle subscriber block</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showFAQ"
                defaultChecked={visibility.showFAQ}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">FAQs Accordion</span>
                <span className="text-[9px] text-slate-400">Common customer questions</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showSocialHub"
                defaultChecked={visibility.showSocialHub}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Social Media Hub</span>
                <span className="text-[9px] text-slate-400">YouTube videoclips list</span>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100/60 transition-colors">
              <input 
                type="checkbox" 
                name="showGallery"
                defaultChecked={visibility.showGallery}
                className="w-4.5 h-4.5 text-primary focus:ring-primary border-slate-300 rounded"
              />
              <div>
                <span className="text-slate-800 text-xs font-bold uppercase tracking-wider block">Artisan Gallery</span>
                <span className="text-[9px] text-slate-400">Weaving gallery showcase</span>
              </div>
            </label>
          </div>
        </div>

        {/* Hero Section Banner CMS */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-serif text-lg text-slate-800 font-bold">Hero Slide Content</h3>
            <p className="text-slate-400 text-xs mt-1">Modify titles and text blocks displayed on the prime screen hero background.</p>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Hero Title Prefix</label>
                <input 
                  type="text" 
                  name="heroTitle"
                  defaultValue={settings.heroTitle}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Hero Title Highlight (Gold italicized)</label>
                <input 
                  type="text" 
                  name="heroTitleHighlight"
                  defaultValue={settings.heroTitleHighlight}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Hero Subtitle Badge</label>
                <input 
                  type="text" 
                  name="heroSubtitle"
                  defaultValue={settings.heroSubtitle}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Hero Narrative Description</label>
                <textarea 
                  name="heroDescription"
                  rows={2}
                  defaultValue={settings.heroDescription}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary resize-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Hero Saree Background Image URL</label>
              <input 
                type="text" 
                name="heroImage"
                defaultValue={settings.heroImage || "/hero-saree.png"}
                placeholder="e.g. /hero-saree.png"
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
              <span className="text-slate-400 text-[10px] mt-1 block">Default local asset path is `/hero-saree.png`</span>
            </div>
          </div>
        </div>

        {/* Announcement Marquee Editor */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-serif text-lg text-slate-800 font-bold">Announcements Scrolling Marquee</h3>
            <p className="text-slate-400 text-xs mt-1">Configure scrolling banners flashing across the top of the store marquee bar.</p>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Marquee Link 1</label>
              <input 
                type="text" 
                name="marquee1Label"
                defaultValue={settings.marqueeTexts[0]?.label}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Marquee Link 2</label>
              <input 
                type="text" 
                name="marquee2Label"
                defaultValue={settings.marqueeTexts[1]?.label}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Marquee Link 3</label>
              <input 
                type="text" 
                name="marquee3Label"
                defaultValue={settings.marqueeTexts[2]?.label}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Marquee Link 4</label>
              <input 
                type="text" 
                name="marquee4Label"
                defaultValue={settings.marqueeTexts[3]?.label}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
            </div>
          </div>
        </div>

        {/* Social Presence Settings */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-serif text-lg text-slate-800 font-bold">Social Accounts & Footer</h3>
            <p className="text-slate-400 text-xs mt-1">Configure active social accounts links and copy lines reflecting in the page footer.</p>
          </div>
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Instagram Handle Link</label>
                <input 
                  type="url" 
                  name="instagram"
                  defaultValue={settings.instagram}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Facebook Page Link</label>
                <input 
                  type="url" 
                  name="facebook"
                  defaultValue={settings.facebook}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Pinterest Handle Link</label>
                <input 
                  type="url" 
                  name="pinterest"
                  defaultValue={settings.pinterest}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">YouTube Channel URL</label>
                <input 
                  type="url" 
                  name="youtube"
                  defaultValue={settings.youtube || "https://youtube.com/@placeholder"}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Twitter/X Profile URL</label>
                <input 
                  type="url" 
                  name="twitter"
                  defaultValue={settings.twitter || "https://x.com/placeholder"}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Footer Copyright Line</label>
              <input 
                type="text" 
                name="copyrightText"
                defaultValue={settings.copyrightText}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                required
              />
            </div>
          </div>
        </div>

        {/* Form Submit Row */}
        <div className="flex justify-end pt-4 border-t border-slate-200">
          <button 
            type="submit" 
            className="px-8 py-4 bg-primary text-black font-sans uppercase tracking-widest text-xs font-bold hover:bg-primary-dark transition-all shadow rounded-sm"
          >
            Update Global Configurations
          </button>
        </div>

      </form>

      {/* Resellers Corner CMS Editor */}
      <div className="pt-8 border-t border-slate-200">
        <form action={handleResellersSubmit} className="space-y-8">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="font-serif text-lg text-slate-800 font-bold">Resellers Corner Content Editor</h3>
                <p className="text-slate-400 text-xs mt-0.5">Edit texts, call-to-actions, and wholesaler benefits for the reseller block.</p>
              </div>
              <button 
                type="submit"
                className="px-6 py-2.5 bg-primary text-black hover:bg-primary-dark font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
              >
                Save Resellers CMS
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Title prefix</label>
                  <input 
                    type="text" 
                    name="resellerTitle"
                    defaultValue={resellers.title || "Become a"}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Title Highlight (Gold italicized)</label>
                  <input 
                    type="text" 
                    name="resellerTitleHighlight"
                    defaultValue={resellers.titleHighlight || "Reseller Partner"}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Subtitle Badge</label>
                  <input 
                    type="text" 
                    name="resellerSubtitle"
                    defaultValue={resellers.subtitle || "Bulk & Wholesale"}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Resellers Narrative Description</label>
                <textarea 
                  name="resellerDescription"
                  rows={2}
                  defaultValue={resellers.description}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary resize-none"
                  required
                />
              </div>

              {/* Wholesale Features list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-6">
                <div className="space-y-4 p-4 bg-slate-50/50 rounded-lg border border-slate-200">
                  <span className="text-primary font-bold text-xs uppercase tracking-wider block">Benefit Feature 1</span>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-550 text-xs font-bold mb-1">Emoji Icon</label>
                      <input type="text" name="f1Icon" defaultValue={resellers.features[0]?.icon || "📦"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm text-center outline-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-slate-550 text-xs font-bold mb-1">Feature Title</label>
                      <input type="text" name="f1Title" defaultValue={resellers.features[0]?.title || "Bulk Pricing"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-550 text-xs font-bold mb-1">Short Description</label>
                    <input type="text" name="f1Desc" defaultValue={resellers.features[0]?.desc} className="w-full bg-white border border-slate-200 rounded p-2 text-xs outline-none" />
                  </div>
                </div>

                <div className="space-y-4 p-4 bg-slate-50/50 rounded-lg border border-slate-200">
                  <span className="text-primary font-bold text-xs uppercase tracking-wider block">Benefit Feature 2</span>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-550 text-xs font-bold mb-1">Emoji Icon</label>
                      <input type="text" name="f2Icon" defaultValue={resellers.features[1]?.icon || "🚚"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm text-center outline-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-slate-550 text-xs font-bold mb-1">Feature Title</label>
                      <input type="text" name="f2Title" defaultValue={resellers.features[1]?.title || "Direct Dispatch"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-550 text-xs font-bold mb-1">Short Description</label>
                    <input type="text" name="f2Desc" defaultValue={resellers.features[1]?.desc} className="w-full bg-white border border-slate-200 rounded p-2 text-xs outline-none" />
                  </div>
                </div>

                <div className="space-y-4 p-4 bg-slate-50/50 rounded-lg border border-slate-200">
                  <span className="text-primary font-bold text-xs uppercase tracking-wider block">Benefit Feature 3</span>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-550 text-xs font-bold mb-1">Emoji Icon</label>
                      <input type="text" name="f3Icon" defaultValue={resellers.features[2]?.icon || "🤝"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm text-center outline-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-slate-550 text-xs font-bold mb-1">Feature Title</label>
                      <input type="text" name="f3Title" defaultValue={resellers.features[2]?.title || "Dedicated Support"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-550 text-xs font-bold mb-1">Short Description</label>
                    <input type="text" name="f3Desc" defaultValue={resellers.features[2]?.desc} className="w-full bg-white border border-slate-200 rounded p-2 text-xs outline-none" />
                  </div>
                </div>

                <div className="space-y-4 p-4 bg-slate-50/50 rounded-lg border border-slate-200">
                  <span className="text-primary font-bold text-xs uppercase tracking-wider block">Benefit Feature 4</span>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="block text-slate-550 text-xs font-bold mb-1">Emoji Icon</label>
                      <input type="text" name="f4Icon" defaultValue={resellers.features[3]?.icon || "🏆"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm text-center outline-none" />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-slate-550 text-xs font-bold mb-1">Feature Title</label>
                      <input type="text" name="f4Title" defaultValue={resellers.features[3]?.title || "Authenticity"} className="w-full bg-white border border-slate-200 rounded p-2 text-sm outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-550 text-xs font-bold mb-1">Short Description</label>
                    <input type="text" name="f4Desc" defaultValue={resellers.features[3]?.desc} className="w-full bg-white border border-slate-200 rounded p-2 text-xs outline-none" />
                  </div>
                </div>
              </div>

              {/* CTA details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-slate-100 pt-6">
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">WhatsApp CTA Button Text</label>
                  <input 
                    type="text" 
                    name="resellerCtaText"
                    defaultValue={resellers.ctaText || "Enquire on WhatsApp"}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                    required
                  />
                </div>
                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">CTA Sub-note Text</label>
                  <input 
                    type="text" 
                    name="resellerCtaNote"
                    defaultValue={resellers.ctaNote || "Minimum order: 10 sarees. Custom branding available."}
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Categories Management Panel */}
      <div className="pt-8 border-t border-slate-200">
        <CategoryManager initialCategories={db.categories} />
      </div>
    </div>
  );
}
