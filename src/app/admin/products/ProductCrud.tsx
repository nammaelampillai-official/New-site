"use client";

import { useState, useTransition } from "react";
import { saveProduct, deleteProduct } from "@/app/actions/db";
import { Plus, Search, Edit2, Trash2, X, Check, AlertCircle } from "lucide-react";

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

interface ProductCrudProps {
  initialProducts: Product[];
  categories: string[];
}

export default function ProductCrud({ initialProducts, categories }: ProductCrudProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form State
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(categories[0] || "Pure Silk");
  const [badge, setBadge] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [isLive, setIsLive] = useState(true);
  const [isTrending, setIsTrending] = useState(false);
  const [isExclusive, setIsExclusive] = useState(false);

  const [isPending, startTransition] = useTransition();
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const openAddForm = () => {
    setEditingProduct(null);
    setName("");
    setPrice("");
    setCategory(categories[0] || "Pure Silk");
    setBadge("");
    setImage("/hero-saree.png");
    setDescription("");
    setIsLive(true);
    setIsTrending(false);
    setIsExclusive(false);
    setStatusMessage(null);
    setIsOpen(true);
  };

  const openEditForm = (p: Product) => {
    setEditingProduct(p);
    setName(p.name);
    setPrice(String(p.price));
    setCategory(p.category);
    setBadge(p.badge || "");
    setImage(p.image);
    setDescription(p.description || "");
    setIsLive(p.isLive);
    setIsTrending(p.isTrending);
    setIsExclusive(p.isExclusive);
    setStatusMessage(null);
    setIsOpen(true);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!name.trim()) {
      setStatusMessage({ type: "error", text: "Saree name is required." });
      return;
    }

    if (!price || Number(price) <= 0) {
      setStatusMessage({ type: "error", text: "Price must be a positive number." });
      return;
    }

    startTransition(async () => {
      const payload = {
        id: editingProduct?.id,
        name,
        price: Number(price),
        image: image || "/hero-saree.png",
        category,
        badge,
        description,
        isLive,
        isTrending,
        isExclusive,
      };

      const res = await saveProduct(payload);
      
      if (res.success) {
        setStatusMessage({ type: "success", text: res.message || "Product saved successfully!" });
        
        // Update local client state dynamically
        if (editingProduct) {
          setProducts((prev) =>
            prev.map((p) => (p.id === editingProduct.id ? { ...p, ...payload, id: p.id } : p))
          );
        } else {
          // Force a full location reload or simulate push to list (revalidatePath will handle sync)
          window.location.reload();
        }
        
        setTimeout(() => setIsOpen(false), 800);
      } else {
        setStatusMessage({ type: "error", text: res.error || "Failed to save product." });
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this saree? This action cannot be undone.")) return;

    const res = await deleteProduct(id);
    if (res.success) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } else {
      alert(res.error || "Failed to delete saree.");
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Search and Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search sarees by name or category..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded p-2.5 pl-10 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
          />
        </div>
        <button
          onClick={openAddForm}
          className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-3 bg-primary hover:bg-primary-dark text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
        >
          <Plus className="w-4 h-4" /> Add Saree Design
        </button>
      </div>

      {/* Products Table Grid */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-slate-400 font-bold uppercase tracking-wider text-xs border-b border-slate-200">
                <th className="p-4 pl-6">Design Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Badges / Highlights</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-400 text-sm">
                    No sarees found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-slate-50/50 transition-colors text-slate-700">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-16 relative bg-slate-100 border rounded overflow-hidden flex-shrink-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div>
                          <h4 className="font-serif font-bold text-slate-950 dark:text-white">{product.name}</h4>
                          <p className="text-slate-400 text-xs mt-1 truncate max-w-sm">{product.description || "No description provided."}</p>
                        </div>
                      </div>
                    </td>
                    
                    <td className="p-4">
                      <span className="text-sm font-semibold">{product.category}</span>
                    </td>
                    
                    <td className="p-4 font-bold font-sans text-slate-900">
                      {product.price.toLocaleString("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      })}
                    </td>
                    
                    <td className="p-4 space-x-1.5 space-y-1">
                      {product.isLive && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          Live Page
                        </span>
                      )}
                      {product.isTrending && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                          Trending
                        </span>
                      )}
                      {product.isExclusive && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                          Signature Exclusive
                        </span>
                      )}
                      {product.badge && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
                          🏷️ {product.badge}
                        </span>
                      )}
                    </td>
                    
                    <td className="p-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => openEditForm(product)}
                          className="p-2 hover:bg-slate-100 hover:text-slate-900 rounded text-slate-400 transition-colors"
                          title="Edit Saree"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(product.id)}
                          className="p-2 hover:bg-red-50 hover:text-red-600 rounded text-slate-400 transition-colors"
                          title="Delete Saree"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Slide-over Form Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden font-sans">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={() => setIsOpen(false)} />
          
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col justify-between">
              
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-serif text-xl text-slate-950 dark:text-white font-bold">
                  {editingProduct ? "Edit Saree Design" : "Add Saree Design"}
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-900 dark:text-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleFormSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {statusMessage && (
                  <div
                    className={`p-4 rounded border flex items-start gap-3 text-sm ${
                      statusMessage.type === "success"
                        ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                        : "bg-red-50 text-red-800 border-red-200"
                    }`}
                  >
                    {statusMessage.type === "success" ? (
                      <Check className="w-5 h-5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-5 h-5 shrink-0" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Saree Name / Code</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Varanasi Rust Orange Checked Saree VN90"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Price (INR)</label>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="e.g. 15200"
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-700 text-sm font-bold mb-2">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                    >
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Price Range Slider */}
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-slate-900 dark:text-slate-100 text-xs font-bold uppercase tracking-widest">Price Slider (₹500 – ₹1,00,000)</label>
                    <span className="text-primary font-bold text-sm font-sans">
                      {Number(price) > 0
                        ? Number(price).toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 })
                        : "—"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={500}
                    max={100000}
                    step={500}
                    value={Number(price) || 500}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer accent-primary bg-slate-200"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 font-sans">
                    <span>₹500</span>
                    <span>₹25,000</span>
                    <span>₹50,000</span>
                    <span>₹75,000</span>
                    <span>₹1,00,000</span>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Image URL / Path</label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="e.g. /hero-saree.png"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  />
                  <span className="text-slate-400 text-[10px] mt-1 block">Default local asset path is `/hero-saree.png`</span>
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Promotional Badge (Optional)</label>
                  <input
                    type="text"
                    value={badge}
                    onChange={(e) => setBadge(e.target.value)}
                    placeholder="e.g. LIVE, Today Dispatch, 1 of 50"
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 text-sm font-bold mb-2">Description / Fabric Details</label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Provide details about the thread work, weave style, zari type, weight, and delivery timeline."
                    className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary resize-none"
                  />
                </div>

                {/* Section Visibility Toggles */}
                <div className="border-t border-slate-100 pt-6 space-y-4">
                  <h4 className="font-serif text-sm text-slate-700 font-bold mb-2">Section Visibility</h4>
                  
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isLive}
                      onChange={(e) => setIsLive(e.target.checked)}
                      className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary"
                    />
                    <div>
                      <span className="text-slate-700 text-sm font-bold">Publish to &apos;Live Collection&apos;</span>
                      <p className="text-slate-400 text-[11px]">Display this saree on the immediate storefront row.</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isTrending}
                      onChange={(e) => setIsTrending(e.target.checked)}
                      className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary"
                    />
                    <div>
                      <span className="text-slate-700 text-sm font-bold">Publish to &apos;Trending Masterpieces&apos;</span>
                      <p className="text-slate-400 text-[11px]">Feature this saree under the hot-topic trending section.</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isExclusive}
                      onChange={(e) => setIsExclusive(e.target.checked)}
                      className="w-4 h-4 rounded text-primary focus:ring-primary accent-primary"
                    />
                    <div>
                      <span className="text-slate-700 text-sm font-bold">Publish to &apos;Signature Exclusives&apos;</span>
                      <p className="text-slate-400 text-[11px]">Showcase this in the private bridal signature rows.</p>
                    </div>
                  </label>
                </div>

              </form>

              {/* Footer Actions */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-5 py-3 border border-slate-200 text-slate-700 bg-white font-sans uppercase tracking-widest text-xs font-bold hover:bg-slate-100 transition-all rounded-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleFormSubmit}
                  disabled={isPending}
                  className="flex-1 px-5 py-3 bg-primary hover:bg-primary-dark disabled:opacity-50 text-black font-sans uppercase tracking-widest text-xs font-bold transition-all shadow rounded-sm"
                >
                  {isPending ? "Saving..." : "Save Design"}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
