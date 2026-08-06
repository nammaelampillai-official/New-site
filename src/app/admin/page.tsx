import { readDb } from "@/lib/db";
import { updateHeritage } from "@/app/actions/db";
import { revalidatePath } from "next/cache";

export default async function AdminDashboard() {
  const db = await readDb();
  
  const totalProducts = db.products.length;
  const liveProducts = db.products.filter((p) => p.isLive).length;
  const trendingProducts = db.products.filter((p) => p.isTrending).length;
  const exclusiveProducts = db.products.filter((p) => p.isExclusive).length;

  // Server action handler to process heritage updates directly from the form
  async function handleHeritageSubmit(formData: FormData) {
    "use server";
    
    const title = formData.get("title") as string;
    const titleHighlight = formData.get("titleHighlight") as string;
    const intro = formData.get("intro") as string;
    const paragraph1 = formData.get("paragraph1") as string;
    const paragraph2 = formData.get("paragraph2") as string;

    const stat1Value = formData.get("stat1Value") as string;
    const stat1Label = formData.get("stat1Label") as string;
    const stat2Value = formData.get("stat2Value") as string;
    const stat2Label = formData.get("stat2Label") as string;
    const stat3Value = formData.get("stat3Value") as string;
    const stat3Label = formData.get("stat3Label") as string;

    const payload = {
      content: {
        title,
        titleHighlight,
        intro,
        paragraphs: [paragraph1, paragraph2].filter(Boolean),
      },
      stats: [
        { id: 1, value: stat1Value, label: stat1Label },
        { id: 2, value: stat2Value, label: stat2Label },
        { id: 3, value: stat3Value, label: stat3Label },
      ],
    };

    await updateHeritage(payload);
  }

  return (
    <div className="space-y-8 font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-serif text-3xl text-slate-950 dark:text-white font-bold">Dashboard</h1>
          <p className="text-slate-950 dark:text-white dark:text-slate-200 text-sm mt-1">Real-time statistics and overview of your luxury showroom.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Total Catalog</span>
          <h3 className="font-serif text-4xl text-slate-950 dark:text-white font-bold mt-2">{totalProducts}</h3>
          <span className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-2 font-medium">Saree designs on record</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Live & Dispatching</span>
          <h3 className="font-serif text-4xl text-emerald-600 font-bold mt-2">{liveProducts}</h3>
          <span className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-2 font-medium">Active on the storefront</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Trending Masterpieces</span>
          <h3 className="font-serif text-4xl text-primary font-bold mt-2">{trendingProducts}</h3>
          <span className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-2 font-medium">Highlight-rich designs</span>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">Exclusive Signatures</span>
          <h3 className="font-serif text-4xl text-[#4A0E1B] dark:text-rose-800 font-bold mt-2">{exclusiveProducts}</h3>
          <span className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-2 font-medium">Limited signature weaving</span>
        </div>
      </div>

      {/* CMS Editors */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        
        {/* Heritage Section Editor */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-serif text-xl text-slate-950 dark:text-white font-bold">Heritage & History Page Editor</h3>
            <p className="text-slate-950 dark:text-white dark:text-slate-200 text-xs mt-1">Directly control all introductory text, stories, and counters displayed on the &quot;Our Heritage&quot; page and the homepage background segment.</p>
          </div>
          
          <form action={handleHeritageSubmit} className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Heritage Title Prefix</label>
                <input 
                  type="text" 
                  name="title"
                  defaultValue={db.heritageContent.title}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Title Highlight Word</label>
                <input 
                  type="text" 
                  name="titleHighlight"
                  defaultValue={db.heritageContent.titleHighlight}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-700 text-sm font-bold mb-2">Introductory Paragraph (Bold Highlight)</label>
              <textarea 
                name="intro"
                rows={3}
                defaultValue={db.heritageContent.intro}
                className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Story Paragraph 1</label>
                <textarea 
                  name="paragraph1"
                  rows={4}
                  defaultValue={db.heritageContent.paragraphs[0]}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-bold mb-2">Story Paragraph 2</label>
                <textarea 
                  name="paragraph2"
                  rows={4}
                  defaultValue={db.heritageContent.paragraphs[1]}
                  className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none"
                />
              </div>
            </div>

            {/* Stat Counters Editor */}
            <div className="border-t border-slate-100 pt-6">
              <h4 className="font-serif text-base text-slate-700 font-bold mb-4">Stat Counters</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-50 p-4 rounded border border-slate-100">
                  <span className="text-xs text-slate-400 font-bold uppercase">Stat 1</span>
                  <input 
                    type="text" 
                    name="stat1Value"
                    placeholder="e.g. 500+" 
                    defaultValue={db.heritageStats[0]?.value}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-950 dark:text-white text-sm outline-none mt-2 focus:border-primary"
                  />
                  <input 
                    type="text" 
                    name="stat1Label"
                    placeholder="e.g. Master Weavers" 
                    defaultValue={db.heritageStats[0]?.label}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-900 dark:text-slate-100 text-xs outline-none mt-2 focus:border-primary"
                  />
                </div>

                <div className="bg-slate-50 p-4 rounded border border-slate-100">
                  <span className="text-xs text-slate-400 font-bold uppercase">Stat 2</span>
                  <input 
                    type="text" 
                    name="stat2Value"
                    placeholder="e.g. 10k+" 
                    defaultValue={db.heritageStats[1]?.value}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-950 dark:text-white text-sm outline-none mt-2 focus:border-primary"
                  />
                  <input 
                    type="text" 
                    name="stat2Label"
                    placeholder="e.g. Happy Brides" 
                    defaultValue={db.heritageStats[1]?.label}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-900 dark:text-slate-100 text-xs outline-none mt-2 focus:border-primary"
                  />
                </div>

                <div className="bg-slate-50 p-4 rounded border border-slate-100">
                  <span className="text-xs text-slate-400 font-bold uppercase">Stat 3</span>
                  <input 
                    type="text" 
                    name="stat3Value"
                    placeholder="e.g. 1964" 
                    defaultValue={db.heritageStats[2]?.value}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-950 dark:text-white text-sm outline-none mt-2 focus:border-primary"
                  />
                  <input 
                    type="text" 
                    name="stat3Label"
                    placeholder="e.g. Established" 
                    defaultValue={db.heritageStats[2]?.label}
                    className="w-full bg-white border border-slate-200 rounded px-2 py-1 text-slate-900 dark:text-slate-100 text-xs outline-none mt-2 focus:border-primary"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button 
                type="submit" 
                className="px-6 py-3 bg-primary text-black font-sans uppercase tracking-widest text-xs font-bold hover:bg-primary-dark transition-all shadow rounded-sm"
              >
                Save Heritage Story
              </button>
            </div>
          </form>
        </div>

        {/* Quick Actions Side Card */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-fit">
          <h3 className="font-serif text-lg text-slate-950 dark:text-white font-bold mb-4">Quick Management Actions</h3>
          <ul className="space-y-3">
            <li>
              <a href="/admin/products" className="flex justify-between items-center p-3 bg-slate-50 hover:bg-primary/5 rounded border border-slate-100 hover:border-primary/20 text-slate-700 hover:text-slate-950 dark:text-white transition-all font-semibold text-sm">
                <span>➕ Add a New Saree</span>
                <span>→</span>
              </a>
            </li>
            <li>
              <a href="/admin/banners" className="flex justify-between items-center p-3 bg-slate-50 hover:bg-primary/5 rounded border border-slate-100 hover:border-primary/20 text-slate-700 hover:text-slate-950 dark:text-white transition-all font-semibold text-sm">
                <span>🎨 Edit Slideshow Banners</span>
                <span>→</span>
              </a>
            </li>
            <li>
              <a href="/admin/faqs" className="flex justify-between items-center p-3 bg-slate-50 hover:bg-primary/5 rounded border border-slate-100 hover:border-primary/20 text-slate-700 hover:text-slate-950 dark:text-white transition-all font-semibold text-sm">
                <span>💬 Edit Help & FAQs</span>
                <span>→</span>
              </a>
            </li>
            <li>
              <a href="/admin/settings" className="flex justify-between items-center p-3 bg-slate-50 hover:bg-primary/5 rounded border border-slate-100 hover:border-primary/20 text-slate-700 hover:text-slate-950 dark:text-white transition-all font-semibold text-sm">
                <span>⚙️ Store & Social Links Settings</span>
                <span>→</span>
              </a>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
