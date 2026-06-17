"use client";

import { useState, useTransition } from "react";
import { saveCategory, deleteCategory } from "@/app/actions/db";
import { Plus, Trash2, Tag, Loader2 } from "lucide-react";

interface Category {
  id: number;
  name: string;
}

interface CategoryManagerProps {
  initialCategories: Category[];
}

export default function CategoryManager({ initialCategories }: CategoryManagerProps) {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [isPending, startTransition] = useTransition();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) return;

    startTransition(async () => {
      const res = await saveCategory({ name: newCategoryName.trim() });
      if (res.success) {
        // Calculate new ID locally for instant UI response before server re-fetches
        const newId = categories.length > 0 ? Math.max(...categories.map((c) => c.id)) + 1 : 1;
        setCategories([...categories, { id: newId, name: newCategoryName.trim() }]);
        setNewCategoryName("");
      } else {
        alert(res.error || "Failed to add category");
      }
    });
  };

  const handleDeleteCategory = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete the category "${name}"? Sarees assigned to this category will still exist but will not filter correctly until updated.`)) {
      return;
    }

    setDeletingId(id);
    const res = await deleteCategory(id);
    setDeletingId(null);

    if (res.success) {
      setCategories(categories.filter((c) => c.id !== id));
    } else {
      alert(res.error || "Failed to delete category");
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg text-slate-800 font-bold flex items-center gap-2">
            <Tag className="w-5 h-5 text-primary" /> Store Categories
          </h3>
          <p className="text-slate-400 text-xs mt-1">Add, update, or remove saree category labels. Changes reflect instantly on your client filters.</p>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        
        {/* Add Category Form */}
        <form onSubmit={handleAddCategory} className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="e.g. Art Silk, Organza Sarees..."
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-800 text-sm outline-none focus:border-primary"
              disabled={isPending}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isPending || !newCategoryName.trim()}
            className="px-5 py-3 bg-primary hover:bg-primary-dark text-black text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all shadow rounded-sm disabled:opacity-50"
          >
            {isPending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Plus className="w-3.5 h-3.5" />
            )}
            Add Category
          </button>
        </form>

        {/* Categories List */}
        <div className="border border-slate-100 rounded-lg overflow-hidden">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-700 text-xs uppercase tracking-wider font-bold">
              <tr>
                <th className="p-4">Category Name</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {categories.length === 0 ? (
                <tr>
                  <td colSpan={2} className="p-8 text-center text-slate-400 italic">
                    No categories configured. Add one above!
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-medium text-slate-800">{cat.name}</td>
                    <td className="p-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteCategory(cat.id, cat.name)}
                        disabled={deletingId !== null}
                        className="p-2 text-red-500 hover:bg-red-50 text-xs rounded transition-colors inline-flex items-center gap-1 font-semibold"
                        title="Delete Category"
                      >
                        {deletingId === cat.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
