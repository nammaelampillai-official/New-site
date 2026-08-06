import Link from "next/link";

export default function ShopByPrice() {
  const ranges = [
    { id: 1, name: "Below ₹ 1,000", desc: "Everyday elegance", href: "/collections?price=0-1000", color: "from-slate-800 to-slate-900" },
    { id: 2, name: "₹ 1,001 - ₹ 5,000", desc: "Premium cottons & soft silks", href: "/collections?price=1001-5000", color: "from-blue-900 to-slate-900" },
    { id: 3, name: "₹ 5,001 - ₹ 10,000", desc: "Exquisite pure silks", href: "/collections?price=5001-10000", color: "from-emerald-900 to-slate-900" },
    { id: 4, name: "Above ₹ 10,000", desc: "Bridal & heirloom collections", href: "/collections?price=10001-999999", color: "from-[#4A0E1B] to-slate-900" },
  ];

  return (
    <section className="py-24 bg-silk/25 dark:bg-silk-light relative transition-colors duration-300 border-t border-black/5 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground dark:text-white mb-2 font-semibold">Shop By Range</h2>
          <div className="w-16 h-0.5 bg-primary mx-auto mb-4"></div>
          <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200">Find the perfect masterpiece within your budget.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ranges.map((range) => (
            <Link 
              key={range.id} 
              href={range.href}
              className={`block p-8 bg-gradient-to-br ${range.color} border border-white/5 hover:border-primary/50 transition-all luxury-click rounded-xl group relative overflow-hidden shadow-lg hover:shadow-primary/5`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <svg className="w-16 h-16 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z"/></svg>
              </div>
              <h3 className="font-sans font-bold text-xl text-white mb-2 relative z-10">{range.name}</h3>
              <p className="font-serif text-gray-300 text-sm relative z-10 opacity-80">{range.desc}</p>
              
              <div className="mt-8 flex items-center text-primary font-sans text-xs tracking-widest uppercase font-bold">
                Explore Range 
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path></svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
