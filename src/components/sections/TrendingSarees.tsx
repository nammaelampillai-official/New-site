"use client";

import Image from "next/image";
import { useCurrency } from "@/components/CurrencyProvider";
import { useCart } from "@/components/CartContext";

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  badge: string;
  category: string;
  isTrending: boolean;
}

interface TrendingSareesProps {
  products: Product[];
  whatsAppNumber: string;
}

export default function TrendingSarees({ products, whatsAppNumber }: TrendingSareesProps) {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  
  // Filter products that are marked as isTrending
  const trendingProducts = products.filter((product) => product.isTrending);

  return (
    <section id="trending" className="py-24 px-6 max-w-7xl mx-auto w-full bg-background relative transition-colors duration-300 scroll-mt-24">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>
      
      <div className="text-center mb-16 relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl text-slate-900 dark:text-white mb-4 font-semibold">
          Trending <span className="text-primary italic font-light">Masterpieces</span>
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-6"></div>
        <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-200 max-w-xl mx-auto">The most coveted designs currently capturing the hearts of our patrons.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {trendingProducts.map((product) => {
          const formattedPrice = formatPrice(product.price);
          const encodedText = encodeURIComponent(`Hi! I'm interested in the trending saree: "${product.name}" for ${formattedPrice}. Could you show me some more details?`);
          const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedText}`;

          return (
            <div 
              key={product.id} 
              className="group flex flex-col"
            >
              <div className="relative h-[450px] w-full overflow-hidden rounded-sm bg-silk/20 dark:bg-silk-light mb-4 border border-black/5 dark:border-white/5 image-hover-zoom hover-glow shadow-sm">
                <Image 
                  src={product.image} 
                  alt={product.name} 
                  fill 
                  className="object-cover object-center opacity-85 group-hover:opacity-100 transition-opacity"
                />
                {/* Fake gradient overlay for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-40 group-hover:opacity-20 transition-opacity"></div>
                
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 left-4 z-20 px-3 py-1 bg-black/60 backdrop-blur-md border border-white/10 text-primary text-xs font-sans tracking-widest uppercase font-bold">
                    {product.badge}
                  </div>
                )}
              </div>
              
              <div className="px-2 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-primary tracking-widest uppercase font-bold mb-1 block">{product.category}</span>
                  <h3 className="font-serif text-xl text-foreground dark:text-white mb-2 group-hover:text-primary transition-colors font-semibold">
                    {product.name}
                  </h3>
                  <p className="font-sans text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 text-xs mb-4">Handwoven • Authentic Zari Borders</p>
                </div>
                
                <div className="mt-auto pt-4 border-t border-black/5 dark:border-white/5">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[11px] text-neutral-400 dark:text-slate-950 dark:text-white dark:text-slate-200 uppercase tracking-widest font-bold">Showroom Price</span>
                    <span className="font-sans text-foreground dark:text-white font-black text-lg">
                      {formattedPrice}
                    </span>
                  </div>
                  
                  <div className="flex gap-2 w-full">
                    <button 
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        category: product.category
                      })}
                      className="flex-1 py-2.5 bg-primary hover:bg-primary-dark text-black font-sans text-xs uppercase tracking-widest font-bold transition-all rounded-sm shadow-sm flex items-center justify-center gap-1.5"
                    >
                      Add to Bag
                    </button>
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-green-500 hover:bg-green-600 text-white rounded-sm transition-all flex items-center justify-center"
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
    </section>
  );
}
