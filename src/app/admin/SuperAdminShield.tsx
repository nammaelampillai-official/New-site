"use client";

import { useState, useEffect } from "react";
import { Lock, Unlock, Eye, EyeOff, ShieldCheck, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function SuperAdminShield({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Check authentication status on mount
  useEffect(() => {
    const isAuth = sessionStorage.getItem("super_admin_authenticated") === "true";
    setIsAuthenticated(isAuth);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    setTimeout(() => {
      // Premium Super Admin Password matching the founding year 1964!
      if (password === "elampillai1964") {
        sessionStorage.setItem("super_admin_authenticated", "true");
        setIsAuthenticated(true);
      } else {
        setError("Invalid Super Admin Decryption Key. Access Denied.");
        setLoading(false);
      }
    }, 800); // realistic premium delay for security feeling
  };

  const handleLogout = () => {
    sessionStorage.removeItem("super_admin_authenticated");
    setIsAuthenticated(false);
    setPassword("");
  };

  if (isAuthenticated === null) {
    // Elegant blank loading state while session is verified
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
        
        {/* Abstract background silk/smoke elements */}
        <div className="absolute top-[-20%] left-[-20%] w-[60%] h-[60%] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-20%] w-[60%] h-[60%] bg-amber-600/10 rounded-full blur-[150px] pointer-events-none"></div>

        {/* Lock Card Container */}
        <div className="max-w-md w-full bg-slate-50 border border-slate-200 p-8 md:p-10 rounded-2xl shadow-xl flex flex-col items-center text-center relative z-10 hover:shadow-primary/10 transition-shadow duration-500">
          
          {/* Logo Crest */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-primary-dark flex items-center justify-center text-slate-950 font-serif font-bold text-2xl mb-6 shadow-lg shadow-primary/20 animate-pulse">
            இ
          </div>

          <span className="text-[10px] text-primary-dark tracking-[0.4em] uppercase font-bold mb-2">
            Secure Crypt Shield
          </span>
          <h1 className="font-serif text-3xl text-slate-900 mb-2 font-bold tracking-wide">
            Super Admin Portal
          </h1>
          <p className="text-slate-500 text-xs leading-relaxed mb-8 max-w-xs mx-auto">
            This dashboard contains master configurations. Please input your secure decryption key to access weaving records.
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="w-full space-y-5">
            {error && (
              <div className="p-3.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-sm font-semibold flex items-center gap-2 text-left">
                <Lock className="w-4 h-4 text-red-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Super Admin Password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                className="w-full bg-white border border-slate-300 rounded-sm p-4 pr-12 text-slate-900 text-sm outline-none focus:border-primary placeholder:text-slate-400 transition-colors shadow-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                disabled={loading}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <button
              type="submit"
              disabled={loading || !password}
              className="w-full py-4 bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm flex items-center justify-center gap-2 luxury-click"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Decrypting Portal...
                </>
              ) : (
                <>
                  <Unlock className="w-4 h-4" /> Unlock Admin Center
                </>
              )}
            </button>
          </form>

          {/* Back link */}
          <Link 
            href="/" 
            className="mt-8 flex items-center gap-2 text-slate-500 hover:text-primary-dark text-xs uppercase tracking-widest transition-colors font-bold"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Storefront
          </Link>
        </div>

        {/* Hints footnote */}
        <p className="text-[10px] text-slate-400 mt-6 tracking-wide">
          Protected by Namma Elampillai Super Shield • Est. 1964
        </p>
      </div>
    );
  }

  // If authenticated, render children layout with logout floating badge in sidebar
  return (
    <>
      {children}
      {/* Floating dynamic status indicator */}
      <div className="fixed bottom-4 right-4 z-40 bg-white border border-slate-200 py-2 px-4 rounded-full shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
        <ShieldCheck className="w-4 h-4 text-primary" />
        <span className="text-[10px] text-slate-800 tracking-widest uppercase font-bold font-sans">
          Super Admin Active
        </span>
        <button
          onClick={handleLogout}
          className="ml-3 border-l border-slate-200 pl-3 text-[10px] text-red-500 hover:text-red-700 tracking-widest uppercase font-bold font-sans transition-colors"
        >
          Lock
        </button>
      </div>
    </>
  );
}
