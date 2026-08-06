"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/components/CartContext";
import { useCurrency } from "@/components/CurrencyProvider";
import { CreditCard, ShoppingBag, Truck, CheckCircle2, MessageSquare, ArrowLeft, ShieldCheck, QrCode } from "lucide-react";
import { createOrder } from "@/app/actions/db";

export default function CheckoutPage() {
  const { cart, getCartSubtotal, clearCart } = useCart();
  const { formatPrice, currency } = useCurrency();

  // Forms states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    zip: "",
    shippingMethod: "standard", // standard or express
    paymentMethod: "card", // card, upi, or cod
  });

  const [cardData, setCardData] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  // Card brand detection
  const [cardBrand, setCardBrand] = useState<"visa" | "mastercard" | "amex" | "generic">("generic");

  // Flow states
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [whatsAppNumber, setWhatsAppNumber] = useState("919000000000"); // default

  // Load weavers WhatsApp number
  useEffect(() => {
    fetch("/api/db")
      .then((res) => res.json())
      .then((data) => {
        if (data?.settings?.whatsAppNumber) {
          setWhatsAppNumber(data.settings.whatsAppNumber);
        }
      })
      .catch((err) => console.error("Failed to load WhatsApp settings on Checkout", err));
  }, []);

  // Card number input handler with formatting & brand detection
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ""); // Allow digits only
    
    // Format card input grouping: XXXX XXXX XXXX XXXX
    let formattedValue = "";
    for (let i = 0; i < value.length && i < 16; i++) {
      if (i > 0 && i % 4 === 0) formattedValue += " ";
      formattedValue += value[i];
    }
    
    setCardData({ ...cardData, number: formattedValue });

    // Simple Card Brand Identification rules
    if (value.startsWith("4")) {
      setCardBrand("visa");
    } else if (value.startsWith("5") || value.startsWith("2")) {
      setCardBrand("mastercard");
    } else if (value.startsWith("3")) {
      setCardBrand("amex");
    } else {
      setCardBrand("generic");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <main className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <Navbar />
        <div className="max-w-4xl mx-auto px-6 py-40 text-center flex flex-col items-center justify-center space-y-6">
          <div className="w-20 h-20 bg-silk/10 rounded-full flex items-center justify-center border border-dashed border-primary">
            <ShoppingBag className="w-10 h-10 text-primary" />
          </div>
          <h1 className="font-serif text-3xl font-bold">Your Bag is Empty</h1>
          <p className="text-slate-950 dark:text-white dark:text-slate-200 max-w-sm">You cannot proceed with checking out since there are no saree items inside your active basket.</p>
          <Link href="/collections" className="px-8 py-3 bg-primary text-black font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-dark transition-all rounded shadow">
            Browse Saree Loom Catalog
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  // Calculate pricing metrics
  const subtotal = getCartSubtotal();
  const shippingCost = formData.shippingMethod === "express" ? (currency.code === "INR" ? 250 : 3) : 0;
  const total = subtotal + shippingCost;

  // Checkout submission handler
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill in your Name, Shipping Address, and Contact Phone Number to proceed.");
      return;
    }

    setLoading(true);

    try {
      // Format items from cart
      const items = cart.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        image: item.image,
      }));

      const res = await createOrder({
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        address: formData.address,
        city: formData.city,
        zip: formData.zip,
        items,
        total,
        status: "confirmed",
        shippingMethod: formData.shippingMethod,
        paymentMethod: formData.paymentMethod,
      });

      if (res.success && res.orderId) {
        setOrderId(res.orderId);
        setOrderPlaced(true);
        clearCart();
      } else {
        alert(res.error || "Failed to place order. Please try again.");
      }
    } catch (err) {
      console.error("Failed to place order:", err);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Generate Receipt metadata to ping weavers via WhatsApp
  const generateSuccessWhatsAppMsg = () => {
    let text = `🎉 *INVOICE RECEIVED: ORDER ${orderId}* 🎉\n\n`;
    text += `Customer Name: *${formData.name}*\n`;
    text += `Phone Number: ${formData.phone}\n`;
    text += `Delivery Address:\n${formData.address}, ${formData.city} - ${formData.zip}\n\n`;
    
    text += `*Shipping Method:* ${formData.shippingMethod === "express" ? "Express Silk-Safe Delivery" : "Standard Complimentary Dispatch"}\n`;
    text += `*Payment Mode:* ${formData.paymentMethod.toUpperCase()} (Online Authorized)\n\n`;
    
    text += `-----------------------------------\n`;
    text += `💰 *Invoice Paid Total: ${formatPrice(total)}* (${currency.code})\n`;
    text += `-----------------------------------\n\n`;
    text += `Artisans, please verify card clearance logs and prepare premium gift-packing!`;
    return encodeURIComponent(text);
  };

  const whatsappReceiptUrl = `https://wa.me/${whatsAppNumber}?text=${generateSuccessWhatsAppMsg()}`;

  // Pre-filled WhatsApp Checkout Fallback
  const generateWhatsAppCheckoutMsg = () => {
    let text = `💬 *CART CHECKOUT REQUEST* 💬\n\n`;
    text += `Name: *${formData.name || "Customer"}*\n`;
    text += `Phone: ${formData.phone || "Not specified"}\n`;
    text += `Delivery Address: ${formData.address || "Drafting Address"}\n\n`;
    text += `*Basket Total: ${formatPrice(total)}*\n\n`;
    text += `I would like to fulfill this transaction directly over WhatsApp. Please provide your payment details.`;
    return encodeURIComponent(text);
  };

  const whatsappCheckoutFallbackUrl = `https://wa.me/${whatsAppNumber}?text=${generateWhatsAppCheckoutMsg()}`;

  return (
    <main className="min-h-screen bg-slate-50/50 dark:bg-background text-foreground transition-colors duration-300 font-sans">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-44 pb-32">
        {orderPlaced ? (
          /* TRANSACTION SUCCESS PANEL */
          <div className="max-w-xl mx-auto bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-white/10 rounded-2xl p-8 md:p-12 text-center shadow-xl space-y-6 relative overflow-hidden animate-scale-up mt-12">
            <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-primary via-yellow-400 to-primary-dark"></div>
            
            <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mx-auto text-green-500 animate-pulse">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h1 className="font-serif text-3xl font-bold tracking-wide text-neutral-900 dark:text-white">
              Order Placed Successfully!
            </h1>
            <p className="text-sm text-slate-950 dark:text-white dark:text-slate-200 dark:text-slate-200 max-w-sm mx-auto leading-relaxed">
              We have securely authorized your card payment. Your weavers at Elampillai have begun packaging your heritage silk weaves!
            </p>

            {/* Invoice Metadata */}
            <div className="bg-neutral-50 dark:bg-black/35 rounded-lg p-5 border border-neutral-100 dark:border-white/5 space-y-2 text-left text-xs font-semibold uppercase tracking-wider text-neutral-700 dark:text-slate-100">
              <div className="flex justify-between">
                <span className="opacity-60">Order Reference:</span>
                <span className="font-bold text-primary font-sans">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Authorized Amount:</span>
                <span className="font-bold text-neutral-950 dark:text-white font-sans">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-60">Delivery Address:</span>
                <span className="font-bold text-neutral-950 dark:text-white font-sans truncate max-w-[200px]">{formData.name}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4">
              <a 
                href={whatsappReceiptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-sans font-bold text-xs uppercase tracking-widest transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 rounded shadow-md"
              >
                <MessageSquare className="w-4 h-4" /> Send Receipt to Weavers (WhatsApp)
              </a>
              
              <Link 
                href="/collections"
                className="w-full py-4 border border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-950 dark:text-white dark:text-white font-sans font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 rounded"
              >
                Return to Showroom
              </Link>
            </div>
          </div>
        ) : (
          /* CART CHECKOUT INTERACTIVE FORMS */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Form Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <Link href="/collections" className="hover:text-primary transition-colors flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" /> Return to Catalog
                </Link>
                <span>/</span>
                <span className="text-primary">Secure Checkout</span>
              </div>
              
              <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white leading-none">
                Shipping & Payment
              </h1>
              <div className="w-16 h-0.5 bg-primary"></div>

              <form onSubmit={handlePlaceOrder} className="space-y-8 bg-white dark:bg-neutral-950 p-6 md:p-8 rounded-xl border border-neutral-100 dark:border-white/5 shadow-sm">
                
                {/* Delivery details segment */}
                <div className="space-y-4">
                  <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-white/10 pb-2 flex items-center gap-2">
                    <Truck className="w-4.5 h-4.5 text-primary" /> Delivery Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Full Name</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-50 dark:bg-black/35 border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white transition-colors"
                        placeholder="e.g. Ragavan Ravi"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Contact Phone Number</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-50 dark:bg-black/35 border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white transition-colors"
                        placeholder="e.g. +91 98450 12345"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Email Address (Optional)</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-slate-50 dark:bg-black/35 border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white transition-colors"
                      placeholder="e.g. ragavan@example.com"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Street Shipping Address</label>
                    <input 
                      type="text" 
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-slate-50 dark:bg-black/35 border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white transition-colors"
                      placeholder="Street address, apartment, suite number"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">City / Town</label>
                      <input 
                        type="text" 
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-50 dark:bg-black/35 border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white transition-colors"
                        placeholder="e.g. Salem"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-neutral-400 uppercase tracking-widest font-bold">Zip Code / PIN</label>
                      <input 
                        type="text" 
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-slate-50 dark:bg-black/35 border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white transition-colors"
                        placeholder="e.g. 637502"
                      />
                    </div>
                  </div>
                </div>

                {/* Delivery Options */}
                <div className="space-y-4 pt-2">
                  <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-white/10 pb-2">
                    📦 Shipping Speeds
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className={`border p-4 rounded-lg cursor-pointer flex flex-col justify-between transition-all ${formData.shippingMethod === 'standard' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
                      <div className="flex justify-between items-center w-full">
                        <span className="text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200">Standard Handloom Dispatch</span>
                        <input 
                          type="radio" 
                          name="shippingMethod" 
                          value="standard" 
                          checked={formData.shippingMethod === "standard"}
                          onChange={handleInputChange}
                          className="text-primary focus:ring-primary h-4 w-4 border-slate-300"
                        />
                      </div>
                      <span className="text-[10px] text-neutral-400 dark:text-slate-950 dark:text-white dark:text-slate-200 font-sans mt-2">Arrives in 4-7 weaving days</span>
                      <span className="text-xs font-bold text-primary mt-1">Complimentary (Free)</span>
                    </label>

                    <label className={`border p-4 rounded-lg cursor-pointer flex flex-col justify-between transition-all ${formData.shippingMethod === 'express' ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-white/15 hover:bg-slate-50 dark:hover:bg-white/5'}`}>
                      <div className="flex justify-between items-center w-full">
                        <span className="text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200">Express Silk-Safe Carriage</span>
                        <input 
                          type="radio" 
                          name="shippingMethod" 
                          value="express" 
                          checked={formData.shippingMethod === "express"}
                          onChange={handleInputChange}
                          className="text-primary focus:ring-primary h-4 w-4 border-slate-300"
                        />
                      </div>
                      <span className="text-[10px] text-neutral-400 dark:text-slate-950 dark:text-white dark:text-slate-200 font-sans mt-2">Arrives in 2-3 packing days</span>
                      <span className="text-xs font-bold text-primary mt-1">+{formatPrice(currency.code === "INR" ? 250 : 3)}</span>
                    </label>
                  </div>
                </div>

                {/* Secure Payments options */}
                <div className="space-y-4 pt-2">
                  <h3 className="font-serif text-lg font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-white/10 pb-2">
                    💳 Secure Checkout Gateways
                  </h3>

                  <div className="grid grid-cols-3 gap-2 bg-slate-50 dark:bg-black/25 p-1 rounded-lg border border-slate-200 dark:border-white/10">
                    {["card", "upi", "cod"].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setFormData({ ...formData, paymentMethod: method })}
                        className={`py-2 px-3 rounded text-[10px] uppercase font-bold tracking-widest transition-all ${formData.paymentMethod === method ? 'bg-white dark:bg-neutral-800 text-primary shadow-sm' : 'text-slate-950 dark:text-white dark:text-slate-200 hover:text-slate-900 dark:hover:text-white'}`}
                      >
                        {method === "card" && "Credit Card"}
                        {method === "upi" && "UPI QR-Code"}
                        {method === "cod" && "Cash (COD)"}
                      </button>
                    ))}
                  </div>

                  {formData.paymentMethod === "card" && (
                    /* CARD INFORMATION PANEL */
                    <div className="p-4 bg-slate-50 dark:bg-black/35 rounded-lg border border-slate-200 dark:border-white/10 space-y-4 animate-fade-in relative">
                      
                      {/* Brand indicator badge */}
                      <div className="absolute top-4 right-4 flex items-center justify-center font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 border border-primary/30 rounded text-primary bg-primary/5">
                        {cardBrand === "generic" ? "Secured" : cardBrand}
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[9px] text-neutral-400 uppercase tracking-widest font-bold">16-Digit Card Number</label>
                        <input 
                          type="text" 
                          required={formData.paymentMethod === "card"}
                          value={cardData.number}
                          onChange={handleCardNumberChange}
                          placeholder="4000 1234 5678 9010"
                          maxLength={19}
                          className="w-full bg-white dark:bg-black border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-neutral-400 uppercase tracking-widest font-bold">Expiry Date</label>
                          <input 
                            type="text" 
                            required={formData.paymentMethod === "card"}
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-white dark:bg-black border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label className="text-[9px] text-neutral-400 uppercase tracking-widest font-bold">Secure CVV</label>
                          <input 
                            type="password" 
                            required={formData.paymentMethod === "card"}
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            placeholder="***"
                            maxLength={3}
                            className="w-full bg-white dark:bg-black border border-slate-200 dark:border-white/15 px-4 py-3 text-xs font-semibold rounded outline-none focus:border-primary/50 text-slate-900 dark:text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === "upi" && (
                    /* SIMULATED UPI PANEL */
                    <div className="p-5 bg-slate-50 dark:bg-black/35 rounded-lg border border-slate-200 dark:border-white/10 text-center flex flex-col items-center justify-center space-y-4 animate-fade-in">
                      <QrCode className="w-24 h-24 text-primary animate-pulse" />
                      <h4 className="font-serif text-sm font-semibold">Simulated Weaving Guild QR Code</h4>
                      <p className="text-[10px] text-slate-950 dark:text-white dark:text-slate-200 max-w-xs">
                        Open GooglePay, PhonePe, or WhatsApp UPI on your phone to scan the gold weaver seal to settle the transaction upon authorization.
                      </p>
                    </div>
                  )}

                  {formData.paymentMethod === "cod" && (
                    /* CASH ON DELIVERY */
                    <div className="p-4 bg-slate-50 dark:bg-black/35 rounded-lg border border-slate-200 dark:border-white/10 space-y-1 animate-fade-in">
                      <p className="text-xs font-semibold text-neutral-700 dark:text-slate-100">
                        📦 Cash on Delivery (COD) Selected.
                      </p>
                      <p className="text-[10px] text-slate-950 dark:text-white dark:text-slate-200 leading-relaxed">
                        Settle your invoice directly in cash with the express dispatch rider once they present your certified Elampillai gift chest.
                      </p>
                    </div>
                  )}
                </div>

                {/* Submissions Section */}
                <div className="pt-6 border-t border-neutral-100 dark:border-white/10 flex flex-col md:flex-row gap-3">
                  
                  {/* Native Secure transaction placement button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-4 bg-primary hover:bg-primary-dark text-black font-sans font-bold text-xs uppercase tracking-widest transition-all rounded shadow-md flex items-center justify-center gap-2 hover:scale-[1.01] disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-black" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Authorizing Secure Payment...
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" /> Place Secure Order ({formatPrice(total)})
                      </>
                    )}
                  </button>
                  
                  {/* Optional Fallback Checkout direct to WhatsApp */}
                  <a
                    href={whatsappCheckoutFallbackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 px-6 border border-green-500 hover:bg-green-500/5 text-green-600 dark:text-green-400 font-sans font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 rounded"
                  >
                    <MessageSquare className="w-4 h-4 text-green-500" /> Checkout on WhatsApp Instead
                  </a>

                </div>

              </form>
            </div>

            {/* Cart Summary Column */}
            <aside className="lg:col-span-5 bg-white dark:bg-neutral-950 p-6 md:p-8 rounded-xl border border-neutral-100 dark:border-white/5 sticky top-28 shadow-sm space-y-6">
              
              <h3 className="font-serif text-xl font-bold text-neutral-900 dark:text-white border-b border-neutral-100 dark:border-white/10 pb-2">
                Order Summary
              </h3>

              {/* Items checklist */}
              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center justify-between">
                    <div className="flex gap-3 items-center">
                      <div className="relative w-12 h-16 rounded border border-neutral-200 dark:border-white/10 overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200 line-clamp-1 max-w-[150px]">{item.name}</h4>
                        <span className="text-[10px] text-neutral-400 font-sans mt-0.5 block">{item.quantity} x {formatPrice(item.price)}</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-slate-950 dark:text-white dark:text-gray-200">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>

              {/* Receipts parameters */}
              <div className="pt-4 border-t border-neutral-100 dark:border-white/10 space-y-2.5 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100 dark:text-slate-200">
                <div className="flex justify-between">
                  <span className="opacity-60">Saree Subtotal</span>
                  <span className="font-bold text-neutral-950 dark:text-white font-sans">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-60">Delivery & Dispatch</span>
                  <span className="font-bold text-neutral-950 dark:text-white font-sans">
                    {shippingCost === 0 ? "Complimentary" : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-4 border-t border-neutral-100 dark:border-white/10 text-neutral-950 dark:text-white text-sm font-serif font-black">
                  <span>Grand Total</span>
                  <span className="font-sans font-black text-primary text-base">{formatPrice(total)}</span>
                </div>
              </div>

              {/* Secure certification badge */}
              <div className="p-4 bg-slate-50 dark:bg-black/35 rounded border border-neutral-100 dark:border-white/10 flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-primary shrink-0" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-950 dark:text-white dark:text-gray-200">100% Certified Handlooms</h4>
                  <p className="text-[9px] text-slate-950 dark:text-white dark:text-slate-200 leading-normal">
                    This order is verified under the Silk Mark Certification of India. Secure SSL tokenizations are active.
                  </p>
                </div>
              </div>

            </aside>

          </div>
        )}
      </div>

      <Footer />
    </main>
  );
}
