"use client";

import Image from "next/image";
import Link from "next/link";
import { useCurrency } from "@/components/CurrencyProvider";
import { useCart } from "@/components/CartContext";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  badge: string;
  isLive: boolean;
}

interface LiveCollectionsProps {
  products: Product[];
  whatsAppNumber: string;
}

export default function LiveCollections({ products, whatsAppNumber }: LiveCollectionsProps) {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  
  // Filter products that are marked as isLive
  const liveProducts = products.filter((product) => product.isLive);

  return (
    <section id="collections" className="py-24 bg-background relative border-t border-black/5 dark:border-white/5 transition-colors duration-300 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div>
            <div className="flex items-center gap-3 mb-2 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span className="text-red-500 font-sans tracking-widest text-sm uppercase font-bold">LIVE TODAY&apos;S COLLECTION</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl text-slate-900 dark:text-white font-semibold">
              Fresh from the <span className="text-primary italic font-light">Looms</span>
            </h2>
            <div className="w-16 h-0.5 bg-primary mt-3"></div>
          </div>
          <Link href="/collections" className="text-primary hover:text-primary-dark mt-6 md:mt-0 font-sans uppercase tracking-widest text-xs border-b border-primary hover:border-primary-dark pb-1 transition-all font-semibold">
            View All Collections
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {liveProducts.map((product) => {
            const formattedPrice = formatPrice(product.price);
            const encodedText = encodeURIComponent(`Hi! I am interested in purchasing the "${product.name}" for ${formattedPrice}. Is it available?`);
            const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedText}`;

            return (
              <div key={product.id} className="group flex flex-col bg-silk/25 dark:bg-silk-light border border-black/5 dark:border-white/5 hover:border-primary/40 dark:hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md rounded-md overflow-hidden">
                <div className="relative h-[350px] w-full overflow-hidden image-hover-zoom">
                  {product.badge && (
                    <div className="absolute top-3 left-3 z-20 px-2 py-1 bg-red-600 text-white text-[10px] font-sans tracking-widest uppercase rounded-sm font-bold shadow-sm">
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
                  <h3 className="font-sans text-sm text-neutral-700 dark:text-slate-100 mb-2 leading-relaxed flex-1 group-hover:text-primary dark:group-hover:text-white transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="mt-4 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-neutral-400 dark:text-slate-950 dark:text-white dark:text-slate-200 font-sans tracking-wide">Single Weave Price</span>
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
                          category: "Live Weaves"
                        })}
                        className="flex-1 py-2 bg-primary hover:bg-primary-dark text-black font-sans text-xs uppercase tracking-widest font-bold transition-all rounded-sm shadow-sm flex items-center justify-center gap-1.5"
                      >
                        Add to Bag
                      </button>
                      <a 
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-green-500 hover:bg-green-600 text-white rounded-sm transition-all flex items-center justify-center"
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
      </div>
    </section>
  );
}
