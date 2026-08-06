import Link from "next/link";
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Image as ImageIcon, 
  Settings, 
  HelpCircle, 
  ArrowLeft, 
  Images, 
  Star, 
  FileText, 
  Mail, 
  BookOpen, 
  Receipt 
} from "lucide-react";
import SuperAdminShield from "./SuperAdminShield";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SuperAdminShield>
      <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col shrink-0 shadow-xl border-r border-slate-850">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <Link href="/admin" className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-primary-dark flex items-center justify-center text-slate-950 font-serif font-bold text-lg shadow-md shadow-primary/20">இ</div>
             <span className="font-serif text-lg tracking-wider">Admin Center</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-160px)]">
          <Link href="/admin" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <LayoutDashboard className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Dashboard</span>
          </Link>
          
          <Link href="/admin/products" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <ShoppingBag className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Manage Products</span>
          </Link>

          <Link href="/admin/orders" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <Receipt className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Orders & Carriage</span>
          </Link>
          
          <Link href="/admin/banners" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <ImageIcon className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Manage Banners</span>
          </Link>

          <Link href="/admin/pages" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <FileText className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Custom Pages</span>
          </Link>

          <Link href="/admin/reviews" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <Star className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Customer Reviews</span>
          </Link>

          <Link href="/admin/blogs" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <BookOpen className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Manage Blogs</span>
          </Link>

          <Link href="/admin/faqs" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <HelpCircle className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Manage FAQs</span>
          </Link>

          <Link href="/admin/gallery" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <Images className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Gallery Manager</span>
          </Link>

          <Link href="/admin/subscribers" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <Mail className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Subscribers</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800 space-y-1">
          <Link href="/admin/settings" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-800/60 hover:text-white transition-all text-slate-300 font-medium group">
            <Settings className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
            <span className="text-sm">Global Settings</span>
          </Link>
          
          <Link href="/" className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-red-950/20 hover:text-red-300 transition-all text-slate-400 font-medium group">
            <ArrowLeft className="w-4 h-4 text-red-500 group-hover:scale-110 transition-transform" />
            <span className="text-sm">Back to Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shadow-sm relative z-20">
          <h2 className="font-serif text-xl text-slate-950 dark:text-white font-semibold">Store Management</h2>
          <div className="flex items-center gap-6">
             <span className="text-sm text-slate-950 dark:text-white dark:text-slate-200 font-medium">Welcome, Master Weaver</span>
             <Link href="/" target="_blank" className="text-xs uppercase tracking-widest bg-primary text-black font-bold px-4 py-2 hover:bg-primary-dark transition-colors shadow-sm rounded-sm">View Storefront →</Link>
          </div>
        </header>
        <div className="p-8 flex-1 overflow-y-auto bg-slate-50/50">
          {children}
        </div>
      </main>
    </div>
    </SuperAdminShield>
  );
}
