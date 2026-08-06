"use client";

import { useCart } from "./CartContext";
import { useCurrency } from "./CurrencyProvider";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, CreditCard, MessageSquare } from "lucide-react";
import { readDb } from "@/lib/db";
import { useEffect, useState } from "react";

export default function CartDrawer() {
  const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, getCartSubtotal } = useCart();
  const { formatPrice, currency } = useCurrency();
  const [whatsAppNumber, setWhatsAppNumber] = useState("919000000000"); // fallback

  // Fetch settings dynamically for WhatsApp Number
  useEffect(() => {
    fetch("/api/db")
      .then((res) => res.json())
      .then((data) => {
        if (data?.settings?.whatsAppNumber) {
          setWhatsAppNumber(data.settings.whatsAppNumber);
        }
      })
      .catch((err) => console.error("Failed to load WhatsApp number in cart drawer", err));
  }, []);

  if (!isCartOpen) return null;

  const subtotal = getCartSubtotal();
  const formattedSubtotal = formatPrice(subtotal);

  // Generate WhatsApp text summarizing all items in the cart
  const generateWhatsAppMessage = () => {
    let text = `🌟 *NEW ORDER FROM NAMMA ELAMPILLAI* 🌟\n\n`;
    text += `Hello! I would like to purchase the following handloom sarees:\n\n`;
    
    cart.forEach((item, index) => {
      const itemPrice = formatPrice(item.price);
      const totalItemPrice = formatPrice(item.price * item.quantity);
      text += `${index + 1}. *${item.name}* (Category: ${item.category})\n`;
      text += `   Quantity: ${item.quantity} x ${itemPrice} = *${totalItemPrice}*\n\n`;
    });

    text += `-----------------------------------\n`;
    text += `💰 *Subtotal: ${formattedSubtotal}* (${currency.code})\n`;
    text += `-----------------------------------\n\n`;
    text += `Please verify availability and let me know the delivery processing steps! Thank you.`;
    return encodeURIComponent(text);
  };

  const whatsappUrl = `https://wa.me/${whatsAppNumber}?text=${generateWhatsAppMessage()}`;

  return (
    <>
      {/* Dark backdrop blur */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Slide-out Sidebar Drawer */}
      <aside className="fixed inset-y-0 right-0 w-full max-w-md bg-white dark:bg-neutral-950 shadow-2xl border-l border-neutral-100 dark:border-white/10 z-50 flex flex-col justify-between overflow-hidden animate-slide-in font-sans">
        
        {/* Cart Header */}
        <header className="p-6 border-b border-neutral-100 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-primary animate-bounce" />
            <h2 className="font-serif text-xl text-neutral-900 dark:text-white font-bold">Shopping Cart</h2>
            <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">
              {cart.reduce((t, item) => t + item.quantity, 0)}
            </span>
          </div>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 hover:bg-neutral-100 dark:hover:bg-white/5 rounded-full text-neutral-400 hover:text-slate-950 dark:text-white dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-neutral-900 flex items-center justify-center border border-dashed border-neutral-200 dark:border-white/10">
                <ShoppingBag className="w-8 h-8 text-neutral-300" />
              </div>
              <h3 className="font-serif text-lg text-neutral-700 dark:text-slate-100 font-semibold">Your Cart is Empty</h3>
              <p className="text-xs text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 max-w-xs leading-relaxed">
                Explore our rich traditional handlooms and add some masterpiece sarees to your personal registry!
              </p>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="mt-2 px-6 py-2.5 bg-primary text-black font-sans uppercase tracking-widest text-xs font-bold hover:bg-primary-dark transition-colors rounded-sm"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 bg-neutral-50/50 dark:bg-neutral-900/35 border border-neutral-100 dark:border-white/5 rounded-lg group">
                {/* Thumbnail */}
                <div className="relative w-20 h-24 rounded overflow-hidden shrink-0 border border-neutral-200 dark:border-white/10">
                  <Image 
                    src={item.image} 
                    alt={item.name} 
                    fill 
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between py-0.5">
                  <div>
                    <span className="text-[9px] text-primary tracking-widest uppercase font-bold">{item.category}</span>
                    <h4 className="text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200 line-clamp-1 leading-snug group-hover:text-primary transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-xs font-bold text-neutral-900 dark:text-white mt-1 block">
                      {formatPrice(item.price)}
                    </span>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-neutral-200 dark:border-white/10 rounded-sm bg-white dark:bg-black">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 hover:bg-neutral-50 dark:hover:bg-white/5 text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 hover:bg-neutral-50 dark:hover:bg-white/5 text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Delete Item */}
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 text-neutral-400 hover:text-red-500 rounded transition-colors"
                      title="Remove Item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Cart Footer */}
        {cart.length > 0 && (
          <footer className="p-6 border-t border-neutral-100 dark:border-white/10 bg-neutral-50/50 dark:bg-neutral-950 space-y-4">
            
            {/* Calculation */}
            <div className="flex justify-between items-center text-sm font-semibold text-slate-950 dark:text-white dark:text-gray-200">
              <span className="font-serif">Subtotal:</span>
              <span className="text-lg font-bold text-neutral-950 dark:text-white">{formattedSubtotal}</span>
            </div>
            
            <p className="text-[10px] text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 leading-relaxed font-sans">
              * Delivery fees and local conversion rates are automatically calculated securely during checkouts.
            </p>

            {/* Checkouts Choices */}
            <div className="grid grid-cols-1 gap-2.5 pt-2">
              
              {/* Checkout online Route */}
              <Link 
                href="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="w-full py-3.5 bg-primary hover:bg-primary-dark text-black text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 rounded-sm shadow-md"
              >
                <CreditCard className="w-4 h-4" /> Proceed to Secure Checkout
              </Link>
              
              {/* Checkout via WhatsApp Route */}
              <a 
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-green-600 hover:bg-green-700 text-white text-xs font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 rounded-sm shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> Order via WhatsApp Fallback
              </a>

            </div>
          </footer>
        )}
      </aside>
    </>
  );
}
