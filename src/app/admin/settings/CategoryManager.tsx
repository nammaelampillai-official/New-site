"use client";

import { useState } from "react";
import { saveCategory, deleteCategory } from "@/app/actions/db";
import { Plus, Trash2, Tag, Loader2, Pencil, Check, X } from "lucide-react";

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
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  // Editing state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newCategoryName.trim();
    if (!name) return;

    setLoading(true);
    try {
      const res = await saveCategory({ name });
      if (res.success) {
        const newId = categories.length > 0 ? Math.max(...categories.map((c) => c.id)) + 1 : 1;
        setCategories((prev) => [...prev, { id: newId, name }]);
        setNewCategoryName("");
      } else {
        alert(res.error || "Failed to add category");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save category");
    } finally {
      setLoading(false);
    }
  };

  const handleStartEdit = (cat: Category) => {
    setEditingId(cat.id);
    setEditingName(cat.name);
  };

  const handleSaveEdit = async (id: number) => {
    const name = editingName.trim();
    if (!name) return;

    setLoading(true);
    try {
      const res = await saveCategory({ id, name });
      if (res.success) {
        setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, name } : c)));
        setEditingId(null);
      } else {
        alert(res.error || "Failed to update category");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update category");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (id: number, name: string) => {
    if (!confirm(`Are you sure you want to delete the category "${name}"? Sarees assigned to this category will still exist.`)) {
      return;
    }

    setDeletingId(id);
    try {
      const res = await deleteCategory(id);
      if (res.success) {
        setCategories((prev) => prev.filter((c) => c.id !== id));
      } else {
        alert(res.error || "Failed to delete category");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to delete category");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden font-sans">
      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-serif text-lg text-slate-950 dark:text-white font-bold flex items-center gap-2">
            <Tag className="w-5 h-5 text-primary" /> Store Categories
          </h3>
          <p className="text-slate-400 text-xs mt-1">Add, update, or remove saree category labels. Changes reflect instantly across product forms and storefront filters.</p>
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        
        {/* Add Category Form */}
        <form onSubmit={handleAddCategory} className="flex gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="e.g. Art Silk, Organza Sarees, Wedding Collections..."
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded p-3 text-slate-950 dark:text-white text-sm outline-none focus:border-primary"
              disabled={loading}
              required
            />
          </div>
          <button
            type="submit"
            disabled={loading || !newCategoryName.trim()}
            className="px-5 py-3 bg-primary hover:bg-primary-dark text-black text-xs uppercase tracking-widest font-bold flex items-center gap-1.5 transition-all shadow rounded-sm disabled:opacity-50"
          >
            {loading ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Plus className="w-3.5 h-3.5" />
            )}
            Add Category
          </button>
        </form>

        {/* Categories List */}
        <div className="border border-slate-100 rounded-lg overflow-hidden">
          <table className="w-full text-left text-sm text-slate-900 dark:text-slate-100">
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
                    No categories configured. Type a category name above and click "Add Category"!
                  </td>
                </tr>
              ) : (
                categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4 font-medium text-slate-950 dark:text-white">
                      {editingId === cat.id ? (
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          className="bg-slate-50 border border-slate-300 rounded px-2 py-1 text-sm text-slate-950 dark:text-white outline-none focus:border-primary"
                          autoFocus
                        />
                      ) : (
                        cat.name
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {editingId === cat.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleSaveEdit(cat.id)}
                            disabled={loading}
                            className="p-1.5 text-emerald-600 hover:bg-emerald-50 text-xs rounded transition-colors inline-flex items-center gap-1 font-semibold"
                            title="Save"
                          >
                            <Check className="w-4 h-4" /> Save
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="p-1.5 text-slate-400 hover:bg-slate-100 text-xs rounded transition-colors inline-flex items-center gap-1 font-semibold"
                            title="Cancel"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => handleStartEdit(cat)}
                            className="p-1.5 text-blue-600 hover:bg-blue-50 text-xs rounded transition-colors inline-flex items-center gap-1 font-semibold"
                            title="Edit Category"
                          >
                            <Pencil className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteCategory(cat.id, cat.name)}
                            disabled={deletingId !== null}
                            className="p-1.5 text-red-500 hover:bg-red-50 text-xs rounded transition-colors inline-flex items-center gap-1 font-semibold"
                            title="Delete Category"
                          >
                            {deletingId === cat.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                            Delete
                          </button>
                        </>
                      )}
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
