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
  isExclusive: boolean;
}

interface NammaElampillaiExclusivesProps {
  products: Product[];
  whatsAppNumber: string;
}

export default function NammaElampillaiExclusives({ products, whatsAppNumber }: NammaElampillaiExclusivesProps) {
  const { formatPrice } = useCurrency();
  const { addToCart } = useCart();
  
  // Filter products that are marked as isExclusive
  const exclusiveProducts = products.filter((product) => product.isExclusive);

  return (
    <section id="exclusives" className="py-32 relative bg-silk/25 dark:bg-black border-b border-primary/20 overflow-hidden transition-colors duration-300 scroll-mt-24">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <span className="text-slate-950 dark:text-white dark:text-slate-200 dark:text-white/50 font-sans tracking-[0.3em] uppercase text-xs mb-4 font-bold">Signature Weaves</span>
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl exclusive-title-gradient mb-4 font-black uppercase tracking-wide">
          Namma Elampillai <span className="text-primary italic font-light capitalize">Exclusives</span>
        </h2>
        <div className="w-16 h-0.5 bg-primary mx-auto mb-8"></div>
        <p className="font-sans text-slate-900 dark:text-slate-100 dark:text-slate-100 max-w-2xl text-lg mb-12">
          Each piece is marked with its unique weave number (e.g., &apos;1 of 50&apos;), signifying its rarity and value. These exclusive sarees are the culmination of our master weavers&apos; lifetimes of experience, featuring innovative motifs and unparalleled silk quality.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
          {exclusiveProducts.slice(0, 2).map((product) => {
            const formattedPrice = formatPrice(product.price);
            const encodedText = encodeURIComponent(`Hi! I am highly interested in requesting a private viewing for the exclusive: "${product.name}". Saree price is listed at ${formattedPrice}. Could we coordinate this?`);
            const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${encodedText}`;

            return (
              <div 
                key={product.id}
                className="relative h-[600px] bg-white dark:bg-silk-light border border-black/10 dark:border-primary/20 p-8 flex flex-col justify-between group overflow-hidden rounded-md shadow-lg"
              >
                {/* Product Image background */}
                <Image 
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover opacity-95 dark:opacity-85 group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Dynamic Vignette (prevents washed-out smoke look!) */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5 z-10 transition-opacity group-hover:opacity-90"></div>
                
                <div className="relative z-20 flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full border border-primary flex items-center justify-center text-primary font-serif font-bold text-lg bg-black/30 backdrop-blur-sm">இ</div>
                  <span className="text-primary tracking-widest text-xs uppercase font-sans border border-primary/30 px-3 py-1 rounded-full backdrop-blur-sm bg-black/40 font-bold">{product.badge || "Exclusive"}</span>
                </div>
                
                <div className="relative z-20 text-left space-y-4">
                  <div>
                    <h3 className="font-serif text-3xl text-white mb-1 font-semibold group-hover:text-primary transition-colors">{product.name}</h3>
                    <p className="font-sans text-primary font-bold text-lg">{formattedPrice}</p>
                  </div>
                  
                  <div className="flex gap-3 w-full">
                    <button 
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        category: "Signature Exclusive"
                      })}
                      className="flex-1 py-3 bg-[#D4AF37] hover:bg-[#C59B27] text-slate-950 font-sans text-xs uppercase tracking-widest font-bold transition-all rounded shadow-md flex items-center justify-center gap-1.5"
                    >
                      Request Weave ({formattedPrice})
                    </button>
                    <a 
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-green-500 hover:bg-green-600 text-white rounded transition-all flex items-center justify-center shadow-md"
                      title="WhatsApp Private Viewing"
                    >
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.514 1.486 5.421 1.488 5.537 0 10.041-4.502 10.044-10.04.002-2.684-1.037-5.207-2.93-7.104C17.29 1.597 14.773.559 12.008.559c-5.539 0-10.043 4.502-10.046 10.04-.001 2.016.527 3.989 1.531 5.713l-.999 3.649 3.753-.984zm11.302-6.812c-.29-.145-1.716-.848-1.98-.944-.264-.096-.457-.145-.649.145-.192.29-.744.944-.912 1.137-.168.192-.336.216-.626.072-.29-.145-1.223-.45-2.33-1.439-.86-.767-1.44-1.716-1.608-2.005-.168-.29-.018-.446.126-.59.13-.13.29-.336.436-.505.145-.168.192-.288.29-.48.096-.192.048-.36-.024-.505-.072-.145-.649-1.564-.889-2.14-.233-.56-.47-.484-.649-.493-.168-.009-.36-.01-.552-.01-.192 0-.505.072-.769.36-.264.288-1.008.985-1.008 2.4 0 1.417 1.033 2.787 1.177 2.98.145.192 2.033 3.104 4.925 4.352.688.297 1.226.474 1.645.607.691.22 1.32.19 1.817.115.554-.083 1.716-.701 1.956-1.378.24-.677.24-1.258.168-1.378-.072-.12-.264-.192-.552-.336z"/></svg>
                    </a>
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
