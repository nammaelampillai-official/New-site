"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Filter, SlidersHorizontal, Check, RefreshCw, ShoppingCart, MessageCircle } from "lucide-react";
import { useCurrency } from "@/components/CurrencyProvider";
import { useCart } from "@/components/CartContext";

interface Product {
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
}

interface Category {
  id: number;
  name: string;
}

interface CollectionsClientProps {
  products: Product[];
  categories: Category[];
  whatsAppNumber: string;
}

export default function CollectionsClient({ products, categories, whatsAppNumber }: CollectionsClientProps) {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  const searchParams = useSearchParams();

  // Active filters states
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");
  
  // Mobile drawer filter visibility
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Parse initial query params from URL (from homepage redirections!)
  useEffect(() => {
    const catQuery = searchParams.get("category");
    const priceQuery = searchParams.get("price");

    if (catQuery) {
      // Find matching category (case-insensitive)
      const found = categories.find(c => c.name.toLowerCase() === catQuery.toLowerCase());
      if (found) {
        setSelectedCategory(found.name);
      }
    }

    if (priceQuery) {
      setSelectedPriceRange(priceQuery);
    }
  }, [searchParams, categories]);

  // Reset all filters
  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedPriceRange("all");
    setSortBy("default");
  };

  // 1. Filter products by Category
  let filtered = products;
  if (selectedCategory !== "all") {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }

  // 2. Filter products by Price Range
  if (selectedPriceRange !== "all") {
    if (selectedPriceRange === "0-1000") {
      filtered = filtered.filter(p => p.price <= 1000);
    } else if (selectedPriceRange === "1001-5000") {
      filtered = filtered.filter(p => p.price > 1000 && p.price <= 5000);
    } else if (selectedPriceRange === "5001-10000") {
      filtered = filtered.filter(p => p.price > 5000 && p.price <= 10000);
    } else if (selectedPriceRange === "10001-999999") {
      filtered = filtered.filter(p => p.price > 10000);
    }
  }

  // 3. Sort products
  let sorted = [...filtered];
  if (sortBy === "price-low") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-high") {
    sorted.sort((a, b) => b.price - a.price);
  } else if (sortBy === "name-asc") {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  }

  // Count active items dynamically in each category for the filters list
  const getCategoryCount = (categoryName: string) => {
    return products.filter(p => p.category === categoryName).length;
  };

  return (
    <div className="font-sans">
      
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="font-serif text-5xl md:text-7xl text-foreground dark:text-white mb-2 leading-tight">
          Our Collections
        </h1>
        <div className="w-16 h-0.5 bg-primary mb-6"></div>
        <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 max-w-2xl text-base md:text-lg leading-relaxed">
          Step into our active digital showroom. Choose a category from the panel to filter, or browse our entire handloom catalog below.
        </p>
      </div>

      {/* Mobile Filters Toggle Button */}
      <button 
        onClick={() => setIsMobileFilterOpen(true)}
        className="w-full lg:hidden flex items-center justify-center gap-2 px-5 py-4 border border-black/10 dark:border-white/10 bg-silk/30 dark:bg-silk-light text-foreground dark:text-white font-sans uppercase tracking-widest text-xs font-bold mb-8 rounded-md"
      >
        <SlidersHorizontal className="w-4 h-4 text-primary" /> Filter & Sort Catalog
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 items-start">
        
        {/* LEFT SIDE FILTER PANEL (Sidebar - Desktop) */}
        <aside className="hidden lg:block lg:col-span-1 bg-silk/20 dark:bg-silk-light border border-black/5 dark:border-white/5 p-6 rounded-xl space-y-8 sticky top-28 shadow-sm">
          <div>
            <h3 className="font-serif text-lg text-foreground dark:text-white font-semibold mb-4 border-b border-black/5 dark:border-white/5 pb-2 flex items-center gap-2">
              <Filter className="w-4 h-4 text-primary" /> Categories
            </h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSelectedCategory("all")}
                className={`w-full flex justify-between items-center text-sm py-2 px-3 rounded transition-all text-left font-medium ${selectedCategory === "all" ? 'bg-primary text-black font-bold' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:bg-black/5 dark:hover:bg-white/5'}`}
              >
                <span>All Weaves</span>
                <span className="text-xs opacity-75">({products.length})</span>
              </button>
              {categories.map((cat) => (
                <button 
                  key={cat.id} 
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`w-full flex justify-between items-center text-sm py-2 px-3 rounded transition-all text-left font-medium ${selectedCategory === cat.name ? 'bg-primary text-black font-bold' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:bg-black/5 dark:hover:bg-white/5'}`}
                >
                  <span>{cat.name}</span>
                  <span className="text-xs opacity-75">({getCategoryCount(cat.name)})</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg text-foreground dark:text-white font-semibold mb-4 border-b border-black/5 dark:border-white/5 pb-2 flex items-center gap-2">
              💰 Price Ranges
            </h3>
            <div className="space-y-2">
              {[
                { label: "All Prices", value: "all" },
                { label: "Below ₹ 1,000", value: "0-1000" },
                { label: "₹ 1,001 - ₹ 5,000", value: "1001-5000" },
                { label: "₹ 5,001 - ₹ 10,000", value: "5001-10000" },
                { label: "Above ₹ 10,000", value: "10001-999999" }
              ].map((range) => (
                <button 
                  key={range.value} 
                  onClick={() => setSelectedPriceRange(range.value)}
                  className={`w-full flex items-center gap-3 text-sm py-2 px-3 rounded transition-all text-left font-medium ${selectedPriceRange === range.value ? 'bg-primary text-black font-bold shadow-sm' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:bg-black/5 dark:hover:bg-white/5'}`}
                >
                  {selectedPriceRange === range.value && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span>{range.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg text-foreground dark:text-white font-semibold mb-4 border-b border-black/5 dark:border-white/5 pb-2 flex items-center gap-2">
              ✨ Sort Options
            </h3>
            <div className="space-y-2">
              {[
                { label: "Featured Weaves", value: "default" },
                { label: "Price: Low to High", value: "price-low" },
                { label: "Price: High to Low", value: "price-high" },
                { label: "Alphabetical (A-Z)", value: "name-asc" }
              ].map((sortOption) => (
                <button 
                  key={sortOption.value} 
                  onClick={() => setSortBy(sortOption.value)}
                  className={`w-full flex items-center gap-3 text-sm py-2 px-3 rounded transition-all text-left font-medium ${sortBy === sortOption.value ? 'bg-primary text-black font-bold shadow-sm' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100 hover:bg-black/5 dark:hover:bg-white/5'}`}
                >
                  {sortBy === sortOption.value && <Check className="w-3.5 h-3.5 shrink-0" />}
                  <span>{sortOption.label}</span>
                </button>
              ))}
            </div>
          </div>

          <button 
            onClick={resetFilters}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-primary/40 hover:bg-primary/5 text-primary text-xs uppercase tracking-widest font-bold transition-all rounded"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Clear Filters
          </button>
        </aside>

        {/* RIGHT PRODUCTS GRID */}
        <div className="lg:col-span-3">
          {sorted.length === 0 ? (
            <div className="text-center py-24 bg-silk/10 border border-dashed border-black/10 dark:border-white/10 rounded-xl">
              <span className="text-4xl">🏷️</span>
              <h3 className="font-serif text-2xl font-bold text-foreground dark:text-white mt-4 mb-2">No Weaves Match Selection</h3>
              <p className="font-sans text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 text-sm max-w-sm mx-auto mb-6">
                We couldn&apos;t find any sarees matching your active price range or category filters. Try expanding your search.
              </p>
              <button 
                onClick={resetFilters}
                className="px-6 py-3 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sorted.map((product) => {
                const formattedPrice = formatPrice(product.price);
                const encodedText = encodeURIComponent(`Hi! I am highly interested in purchasing the premium saree: "${product.name}" listed at ${formattedPrice}. Is this design available to order?`);
                const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedText}`;

                return (
                  <div key={product.id} className="group flex flex-col bg-silk/15 dark:bg-silk-light border border-black/5 dark:border-white/5 hover:border-primary/40 dark:hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md rounded-md overflow-hidden">
                    <div className="relative h-[360px] w-full overflow-hidden image-hover-zoom">
                      {product.badge && (
                        <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-red-600 text-white text-[10px] font-sans tracking-widest uppercase rounded-sm font-bold shadow-sm">
                          {product.badge}
                        </div>
                      )}
                      <Image 
                        src={product.image} 
                        alt={product.name} 
                        fill 
                        className="object-cover object-center opacity-85 group-hover:opacity-100 transition-opacity"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-40 z-10"></div>
                    </div>
                    
                    <div className="p-5 flex flex-col flex-1">
                      <span className="text-[10px] text-primary tracking-widest font-sans uppercase font-bold mb-1">{product.category}</span>
                      <h3 className="font-sans text-sm text-slate-950 dark:text-white dark:text-gray-200 mb-2 leading-relaxed flex-1 group-hover:text-primary dark:group-hover:text-white transition-colors">
                        {product.name}
                      </h3>
                      
                      {product.description && (
                        <p className="text-xs text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 line-clamp-2 leading-relaxed mb-4">{product.description}</p>
                      )}

                      <div className="mt-4 flex flex-col gap-2">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-[10px] text-neutral-400 dark:text-slate-950 dark:text-white dark:text-slate-200 font-sans tracking-wide">Pure Handloom Price</span>
                          <span className="font-sans text-foreground dark:text-white font-black text-lg">
                            {formattedPrice}
                          </span>
                        </div>
                        
                        <div className="flex gap-2 w-full mt-1">
                          <button 
                            onClick={() => addToCart({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                              category: product.category
                            })}
                            className="flex-1 py-2 bg-primary hover:bg-primary-dark text-black font-sans text-xs uppercase tracking-widest font-bold transition-all rounded shadow-sm flex items-center justify-center gap-1.5"
                          >
                            Add to Bag
                          </button>
                          <a 
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 bg-green-500 hover:bg-green-600 text-white rounded transition-all flex items-center justify-center"
                            title="Inquire on WhatsApp"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.514 1.486 5.421 1.488 5.537 0 10.041-4.502 10.044-10.04.002-2.684-1.037-5.207-2.93-7.104C17.29 1.597 14.773.559 12.008.559c-5.539 0-10.043 4.502-10.046 10.04-.001 2.016.527 3.989 1.531 5.713l-.999 3.649 3.753-.984zm11.302-6.812c-.29-.145-1.716-.848-1.98-.944-.264-.096-.457-.145-.649.145-.192.29-.744.944-.912 1.137-.168.192-.336.216-.626.072-.29-.145-1.223-.45-2.33-1.439-.86-.767-1.44-1.716-1.608-2.005-.168-.29-.018-.446.126-.59.13-.13.29-.336.436-.505.145-.168.192-.288.29-.48.096-.192.048-.36-.024-.505-.072-.145-.649-1.564-.889-2.14-.233-.56-.47-.484-.649-.493-.168-.009-.36-.01-.552-.01-.192 0-.505.072-.769.36-.264.288-1.008.985-1.008 2.4 0 1.417 1.033 2.787 1.177 2.98.145.192 2.033 3.104 4.925 4.352.688.297 1.226.474 1.645.607.691.22 1.32.19 1.817.115.554-.083 1.716-.701 1.956-1.378.24-.677.24-1.258.168-1.378-.072-.12-.264-.192-.552-.336z"/></svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* MOBILE FILTER SIDE DRAWER */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden lg:hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" onClick={() => setIsMobileFilterOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-xs bg-white dark:bg-slate-950 shadow-2xl border-l border-black/5 dark:border-white/10 flex flex-col justify-between p-6 overflow-y-auto">
              
              <div className="flex justify-between items-center mb-8">
                <h3 className="font-serif text-xl text-foreground dark:text-white font-bold">Filters & Sorting</h3>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded text-neutral-400 hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-8 flex-1">
                <div>
                  <h4 className="font-serif text-base text-foreground dark:text-white font-semibold mb-3">Categories</h4>
                  <div className="space-y-1">
                    <button 
                      onClick={() => { setSelectedCategory("all"); setIsMobileFilterOpen(false); }}
                      className={`w-full text-left text-sm py-2 px-3 rounded ${selectedCategory === "all" ? 'bg-primary text-black font-bold' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100'}`}
                    >
                      All Weaves ({products.length})
                    </button>
                    {categories.map((cat) => (
                      <button 
                        key={cat.id} 
                        onClick={() => { setSelectedCategory(cat.name); setIsMobileFilterOpen(false); }}
                        className={`w-full text-left text-sm py-2 px-3 rounded ${selectedCategory === cat.name ? 'bg-primary text-black font-bold' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100'}`}
                      >
                        {cat.name} ({getCategoryCount(cat.name)})
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-base text-foreground dark:text-white font-semibold mb-3">Price Ranges</h4>
                  <div className="space-y-1">
                    {[
                      { label: "All Prices", value: "all" },
                      { label: "Below ₹ 1,000", value: "0-1000" },
                      { label: "₹ 1,001 - ₹ 5,000", value: "1001-5000" },
                      { label: "₹ 5,001 - ₹ 10,000", value: "5001-10000" },
                      { label: "Above ₹ 10,000", value: "10001-999999" }
                    ].map((range) => (
                      <button 
                        key={range.value} 
                        onClick={() => { setSelectedPriceRange(range.value); setIsMobileFilterOpen(false); }}
                        className={`w-full text-left text-sm py-2 px-3 rounded ${selectedPriceRange === range.value ? 'bg-primary text-black font-bold' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100'}`}
                      >
                        {range.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-base text-foreground dark:text-white font-semibold mb-3">Sort By</h4>
                  <div className="space-y-1">
                    {[
                      { label: "Featured Weaves", value: "default" },
                      { label: "Price: Low to High", value: "price-low" },
                      { label: "Price: High to Low", value: "price-high" },
                      { label: "Alphabetical", value: "name-asc" }
                    ].map((sortOption) => (
                      <button 
                        key={sortOption.value} 
                        onClick={() => { setSortBy(sortOption.value); setIsMobileFilterOpen(false); }}
                        className={`w-full text-left text-sm py-2 px-3 rounded ${sortBy === sortOption.value ? 'bg-primary text-black font-bold' : 'text-slate-900 dark:text-slate-100 dark:text-slate-100'}`}
                      >
                        {sortOption.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-black/5 dark:border-white/10 space-y-3">
                <button 
                  onClick={() => { resetFilters(); setIsMobileFilterOpen(false); }}
                  className="w-full py-3 border border-dashed border-primary text-primary text-xs uppercase tracking-widest font-bold rounded"
                >
                  Clear Filters
                </button>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs uppercase tracking-widest font-bold rounded"
                >
                  Close Panel
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Simple internal icon to avoid Lucide import bugs
function X(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-x"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  );
}
